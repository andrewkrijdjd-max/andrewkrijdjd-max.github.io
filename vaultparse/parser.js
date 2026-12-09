/**
 * Kreta VaultParse — 100% Local/Offline Invoice & Receipt Parser (ES / EN)
 * Zero external APIs, zero cloud uploads. Extracts structured fields from
 * PDF text streams or plain text invoices and exports CSV, JSON, and Excel (.xls).
 */

export function parseMoney(raw) {
  let s = String(raw || "").trim().replace(/[^\d.,\-]/g, "");
  if (!s) return 0;
  const lastComma = s.lastIndexOf(",");
  const lastDot = s.lastIndexOf(".");
  if (lastComma > lastDot) {
    s = s.replace(/\./g, "").replace(",", ".");
  } else if (lastDot > lastComma && lastComma !== -1) {
    s = s.replace(/,/g, "");
  }
  const n = parseFloat(s);
  return Number.isFinite(n) ? +n.toFixed(2) : 0;
}

export function extractRawTextFromPdfBytes(uint8Array) {
  // Lightweight pure-JS PDF text extractor (extracts uncompressed BT..ET Tj/TJ strings)
  // Works 100% offline with zero external libraries; falls back cleanly to printable ASCII/Latin1.
  const decoder = new TextDecoder("latin1");
  const raw = decoder.decode(uint8Array);
  const chunks = [];
  const tjMatches = raw.match(/\(([^()\\]*(?:\\.[^()\\]*)*)\)\s*Tj/g) || [];
  for (const m of tjMatches) {
    const inner = m.slice(1, m.lastIndexOf(")")).replace(/\\([()\\])/g, "$1");
    if (inner.trim()) chunks.push(inner.trim());
  }
  if (chunks.length >= 3) return chunks.join(" ");
  // Fallback for plain text files or simple PDFs
  return raw.replace(/[^\x20-\x7E\xA0-\xFF\n]/g, " ").replace(/\s+/g, " ").trim();
}

export function parseDocumentText(text, filename = "document.pdf") {
  const clean = String(text || "").replace(/\r/g, "\n");
  const flat = clean.replace(/\s+/g, " ").trim();

  // Currency detection
  let currency = "USD";
  if (/\bARS\b|CUIT|ARCA|AFIP|IVA\s*21%/i.test(flat)) currency = "ARS";
  else if (/€|\bEUR\b|\bNIF\b|\bCIF\b/i.test(flat)) currency = "EUR";
  else if (/£|\bGBP\b/i.test(flat)) currency = "GBP";
  else if (/USD|\$/i.test(flat)) currency = "USD";

  // Tax ID (CUIT AR, NIF/CIF ES, EIN US, VAT EU)
  const taxIdMatch =
    flat.match(/(?:CUIT|CUIL)\s*[:#]?\s*((?:20|23|24|27|30|33|34)[- ]?\d{8}[- ]?\d)/i) ||
    flat.match(/(?:VAT|TIN|EIN|NIF|CIF|Tax\s*ID)\s*[:#]?\s*([A-Z0-9\-]{6,16})/i) ||
    flat.match(/\b((?:20|23|24|27|30|33|34)-\d{8}-\d)\b/);

  // Date (DD/MM/YYYY, YYYY-MM-DD, Month DD YYYY)
  const dateMatch =
    flat.match(/\b(\d{4}-\d{2}-\d{2})\b/) ||
    flat.match(/\b(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})\b/) ||
    flat.match(/\b((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2},?\s+\d{4})\b/i);

  // Invoice number
  const invMatch =
    flat.match(/(?:Invoice|Factura|Comprobante|Receipt|Order)\s*(?:No\.?|N[°º]?|#)?\s*[:#]?\s*([A-Z0-9]{2,6}[-/][A-Z0-9\-]{3,14}|#?[A-Z0-9\-]{4,16})/i) ||
    flat.match(/\b(\d{4,5}-\d{8})\b/);

  // Amounts (avoid matching "Subtotal" when extracting Grand/Final Total)
  const totalMatch =
    flat.match(/(?:Amount\s+Due|Grand\s+Total|Total\s+a\s+Pagar|Importe\s+Total|(?<!Sub)(?<!Sub-)\bTotal)\s*[:$]?\s*(?:USD|ARS|EUR|GBP)?\s*[$€£]?\s*([\d.,]+)/i);
  const taxMatch =
    flat.match(/(?:IVA\s*21%|IVA\s*10[.,]5%|Sales\s+Tax|VAT\s*\d*%|Tax|IVA)\s*[:$]?\s*(?:USD|ARS|EUR|GBP)?\s*[$€£]?\s*([\d.,]+)/i);
  const subMatch =
    flat.match(/(?:Subtotal|Sub-Total|Neto\s+Gravado|Net\s+Amount)\s*[:$]?\s*(?:USD|ARS|EUR|GBP)?\s*[$€£]?\s*([\d.,]+)/i);

  const total = totalMatch ? parseMoney(totalMatch[1]) : 0;
  const tax = taxMatch ? parseMoney(taxMatch[1]) : 0;
  let subtotal = subMatch ? parseMoney(subMatch[1]) : 0;
  if (!subtotal && total > 0) subtotal = +(total - tax).toFixed(2);

  // Vendor (match on newline-preserving `clean` so we never bleed into the next line)
  const vendorExplicit = clean.match(/(?:Vendor|Supplier|Emisor|Proveedor|From)\s*:\s*([^\n]{3,60})/i);
  let vendor = vendorExplicit ? vendorExplicit[1].trim() : "";
  if (!vendor) {
    const lines = clean.split("\n").map((l) => l.trim()).filter((l) => l.length >= 3 && !/^(invoice|factura|receipt|date|fecha|cuit)/i.test(l));
    vendor = (lines[0] || filename.replace(/\.(pdf|txt)$/i, "")).slice(0, 48);
  }

  let score = 30;
  if (total > 0) score += 30;
  if (dateMatch) score += 15;
  if (invMatch) score += 15;
  if (taxIdMatch) score += 10;

  return {
    file: filename,
    vendor,
    taxId: taxIdMatch ? taxIdMatch[1].trim() : "",
    date: dateMatch ? dateMatch[1].trim() : "",
    invoiceNumber: invMatch ? invMatch[1].trim() : "",
    currency,
    subtotal,
    tax,
    total,
    confidence: Math.min(100, score),
  };
}

export function exportRowsToCSV(rows) {
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const headers = ["File", "Vendor", "Tax_ID", "Date", "Invoice_Number", "Currency", "Subtotal", "Tax", "Total", "Confidence_%"];
  const lines = [headers.map(esc).join(",")];
  for (const r of rows) {
    lines.push([r.file, r.vendor, r.taxId, r.date, r.invoiceNumber, r.currency, r.subtotal, r.tax, r.total, r.confidence].map(esc).join(","));
  }
  return "\uFEFF" + lines.join("\r\n");
}

export function groupTotalsByCurrency(rows) {
  const map = {};
  for (const r of rows) {
    const cur = r.currency || "USD";
    if (!map[cur]) map[cur] = { currency: cur, count: 0, total: 0, tax: 0 };
    map[cur].count += 1;
    map[cur].total = +(map[cur].total + Number(r.total || 0)).toFixed(2);
    map[cur].tax = +(map[cur].tax + Number(r.tax || 0)).toFixed(2);
  }
  return Object.values(map).sort((a, b) => b.total - a.total);
}

export function exportQuickBooksCSV(rows) {
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [["Date", "Description", "Amount", "Tax", "Currency", "Invoice_No"].map(esc).join(",")];
  for (const r of rows) {
    lines.push([r.date, `${r.vendor} (${r.taxId || r.file})`, -Math.abs(Number(r.total || 0)), Number(r.tax || 0), r.currency, r.invoiceNumber].map(esc).join(","));
  }
  return "\uFEFF" + lines.join("\r\n");
}

export function exportRowsToExcelXML(rows) {
  const xmlEsc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const headerCells = ["File", "Vendor", "Tax ID", "Date", "Invoice #", "Currency", "Subtotal", "Tax", "Total"]
    .map((h) => `<Cell><Data ss:Type="String">${h}</Data></Cell>`)
    .join("");
  const bodyRows = rows
    .map(
      (r) =>
        `<Row>` +
        `<Cell><Data ss:Type="String">${xmlEsc(r.file)}</Data></Cell>` +
        `<Cell><Data ss:Type="String">${xmlEsc(r.vendor)}</Data></Cell>` +
        `<Cell><Data ss:Type="String">${xmlEsc(r.taxId)}</Data></Cell>` +
        `<Cell><Data ss:Type="String">${xmlEsc(r.date)}</Data></Cell>` +
        `<Cell><Data ss:Type="String">${xmlEsc(r.invoiceNumber)}</Data></Cell>` +
        `<Cell><Data ss:Type="String">${xmlEsc(r.currency)}</Data></Cell>` +
        `<Cell><Data ss:Type="Number">${Number(r.subtotal || 0)}</Data></Cell>` +
        `<Cell><Data ss:Type="Number">${Number(r.tax || 0)}</Data></Cell>` +
        `<Cell><Data ss:Type="Number">${Number(r.total || 0)}</Data></Cell>` +
        `</Row>`
    )
    .join("");

  return `<?xml version="1.0"?><?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
<Worksheet ss:Name="VaultParse_Export"><Table><Row>${headerCells}</Row>${bodyRows}</Table></Worksheet></Workbook>`;
}

export const DEMO_DOCUMENTS = [
  {
    name: "factura_distribuidora_sur_dic2026.pdf",
    text: "Vendor: Distribuidora Sur SRL\nFactura A 0004-00018291\nFecha: 03/12/2026\nCUIT: 30-71548892-4\nSubtotal: $ 185.000,00\nIVA 21%: $ 38.850,00\nImporte Total: $ 223.850,00 ARS",
  },
  {
    name: "aws_hosting_invoice_dec2026.pdf",
    text: "Vendor: Amazon Web Services EMEA\nInvoice No: INV-2026-88412\nDate: 2026-12-01\nVAT: EU372009098\nSubtotal: $142.50\nVAT 0%: $0.00\nAmount Due: $142.50 USD",
  },
  {
    name: "estudio_juridico_mendez_hon.pdf",
    text: "Vendor: Estudio Mendez & Asociados\nFactura C 0001-00000492\nFecha: 05/12/2026\nCUIT: 20-31445566-8\nImporte Total: $ 95.000,00 ARS",
  },
  {
    name: "acme_metal_supply_4092.pdf",
    text: "Vendor: Acme Metal Fabrication LLC\nInvoice # AMF-4092\nDate: Dec 4, 2026\nEIN: 84-2910442\nSubtotal: $1,240.00\nSales Tax: $99.20\nGrand Total: $1,339.20 USD",
  },
  {
    name: "papelera_cordoba_remito.pdf",
    text: "Vendor: Papelera Cordoba SA\nFactura A 0002-00051120\nFecha: 06/12/2026\nCUIT: 30-70112233-9\nNeto Gravado: $ 62.000,00\nIVA 21%: $ 13.020,00\nTotal a Pagar: $ 75.020,00 ARS",
  },
  {
    name: "brighton_design_studio_eu.pdf",
    text: "Vendor: Brighton Print Co\nInvoice No: BP-2026-119\nDate: 2026-12-07\nVAT: GB884120934\nSubtotal: £320.00\nVAT 20%: £64.00\nTotal: £384.00 GBP",
  },
];
