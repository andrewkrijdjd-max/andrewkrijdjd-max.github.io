/**
 * Kreta ARCA-Concilia — Core Reconciliation Engine (100% Client-Side / Zero Cloud)
 * Parses ARCA "Mis Comprobantes" CSV, Mercado Pago movements/retenciones CSV,
 * and supplier invoice text (from PDF.js), detects SIRCUPA/IIBB/IVA discrepancies,
 * calculates true post-fee net margin, and exports accountant-ready CSV/Excel.
 */

export function parseNumberAR(raw) {
  if (typeof raw === "number") return Number.isFinite(raw) ? raw : 0;
  let s = String(raw || "").trim().replace(/\$/g, "").replace(/ARS/gi, "").replace(/\s+/g, "");
  if (!s) return 0;
  // Detect Argentine format: 1.234.567,89 vs US format: 1,234,567.89
  const lastComma = s.lastIndexOf(",");
  const lastDot = s.lastIndexOf(".");
  if (lastComma > lastDot) {
    s = s.replace(/\./g, "").replace(",", ".");
  } else if (lastDot > lastComma && lastComma !== -1) {
    s = s.replace(/,/g, "");
  }
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : 0;
}

export function parseCSV(text) {
  const clean = String(text || "").replace(/^\uFEFF/, "").trim();
  if (!clean) return [];
  const firstLine = clean.split(/\r?\n/)[0] || "";
  const sep = (firstLine.match(/;/g) || []).length >= (firstLine.match(/,/g) || []).length ? ";" : ",";

  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];
    if (ch === '"') {
      if (inQuotes && next === '"') {
        cell += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === sep && !inQuotes) {
      row.push(cell.trim());
      cell = "";
    } else if ((ch === "\n" || ch === "\r") && !inQuotes) {
      if (ch === "\r" && next === "\n") i++;
      row.push(cell.trim());
      if (row.some((v) => v !== "")) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += ch;
    }
  }
  row.push(cell.trim());
  if (row.some((v) => v !== "")) rows.push(row);
  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((cols) => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = cols[idx] !== undefined ? cols[idx] : "";
    });
    return obj;
  });
}

function pickField(obj, candidates) {
  const keys = Object.keys(obj);
  for (const cand of candidates) {
    const exact = keys.find((k) => k.toLowerCase() === cand.toLowerCase());
    if (exact && obj[exact] !== "") return obj[exact];
  }
  for (const cand of candidates) {
    const partial = keys.find((k) => k.toLowerCase().includes(cand.toLowerCase()));
    if (partial && obj[partial] !== "") return obj[partial];
  }
  return "";
}

export function normalizeArcaRows(rawRows) {
  return rawRows.map((r, idx) => {
    const fecha = pickField(r, ["Fecha", "Fecha de Emisión", "Date"]);
    const tipo = pickField(r, ["Tipo", "Tipo Comprobante", "Comprobante"]) || "Factura";
    const ptoVta = pickField(r, ["Punto de Venta", "Pto Vta", "PV"]).padStart(4, "0");
    const numero = pickField(r, ["Número Desde", "Numero", "Nro"]).padStart(8, "0");
    const cuit = pickField(r, ["Nro. Doc. Emisor", "Nro. Doc. Receptor", "CUIT", "Documento"]).replace(/\D/g, "");
    const razon = pickField(r, ["Denominación Emisor", "Denominación Receptor", "Razon Social", "Cliente", "Proveedor"]) || `Comprobante #${idx + 1}`;
    const neto = parseNumberAR(pickField(r, ["Imp. Neto Gravado", "Neto", "Subtotal"]));
    const iva = parseNumberAR(pickField(r, ["IVA", "Imp. IVA"]));
    const total = parseNumberAR(pickField(r, ["Imp. Total", "Total", "Importe"])) || +(neto + iva).toFixed(2);
    const isNotaCredito = /nota de cr[eé]dito|nc\b/i.test(tipo);
    const sign = isNotaCredito ? -1 : 1;

    return {
      id: `ARCA-${idx + 1}`,
      fecha,
      tipo,
      comprobante: ptoVta !== "0000" ? `${ptoVta}-${numero}` : numero,
      cuit,
      razon,
      neto: +(neto * sign).toFixed(2),
      iva: +(iva * sign).toFixed(2),
      total: +(total * sign).toFixed(2),
    };
  });
}

export function normalizeMercadoPagoRows(rawRows) {
  return rawRows.map((r, idx) => {
    const fecha = pickField(r, ["FECHA", "RELEASE_DATE", "Fecha de creación", "Date"]);
    const opId = pickField(r, ["SOURCE_ID", "ID de operación", "Operacion", "ID"]) || `MP-${idx + 1}`;
    const detalle = pickField(r, ["TRANSACTION_TYPE", "Descripción", "Detalle", "Concepto"]) || "Cobro Mercado Pago";
    const bruto = parseNumberAR(pickField(r, ["TRANSACTION_AMOUNT", "Importe bruto", "Bruto", "Monto"]));
    const comision = Math.abs(parseNumberAR(pickField(r, ["FEE_AMOUNT", "Comisión MP", "Comision", "Tarifa"])));
    const sircupa = Math.abs(parseNumberAR(pickField(r, ["SIRCUPA", "Retención SIRCUPA"])));
    const iibb = Math.abs(parseNumberAR(pickField(r, ["IIBB", "Retención IIBB", "ARBA", "AGIP", "Percepción IIBB"])));
    const ivaRet = Math.abs(parseNumberAR(pickField(r, ["Retención IVA", "IVA Retenido"])));
    const jurisdiccion = pickField(r, ["Jurisdicción", "Jurisdiccion", "Provincia"]) || (sircupa > 0 ? "SIRCUPA" : iibb > 0 ? "ARBA/AGIP" : "Nacional");
    const netoCsv = parseNumberAR(pickField(r, ["NET_CREDIT_AMOUNT", "Neto acreditado", "Neto"]));
    const neto = netoCsv || +(bruto - comision - sircupa - iibb - ivaRet).toFixed(2);

    return {
      id: opId,
      fecha,
      detalle,
      jurisdiccion,
      bruto: +bruto.toFixed(2),
      comision: +comision.toFixed(2),
      sircupa: +sircupa.toFixed(2),
      iibb: +iibb.toFixed(2),
      ivaRet: +ivaRet.toFixed(2),
      totalRetenciones: +(sircupa + iibb + ivaRet).toFixed(2),
      neto: +neto.toFixed(2),
    };
  });
}

export function parseSupplierInvoiceText(text, filename = "factura.pdf") {
  const clean = String(text || "").replace(/\s+/g, " ");
  const cuitMatch = clean.match(/\b(20|23|24|27|30|33|34)[- ]?\d{8}[- ]?\d\b/);
  const fechaMatch = clean.match(/\b(\d{2}[\/\-]\d{2}[\/\-]\d{4})\b/);
  const compMatch = clean.match(/\b(\d{4,5}[-]\d{8})\b/);
  const totalMatch = clean.match(/(?:importe\s+total|total\s+a\s+pagar|total)\s*[:$]?\s*\$?\s*([\d.,]+)/i);
  const ivaMatch = clean.match(/(?:iva\s*21%|iva\s*10[.,]5%|importe\s+iva|iva)\s*[:$]?\s*\$?\s*([\d.,]+)/i);
  const percepMatch = clean.match(/(?:percepci[oó]n\s*(?:iibb|iva)?|retenci[oó]n)\s*[:$]?\s*\$?\s*([\d.,]+)/i);

  const total = totalMatch ? parseNumberAR(totalMatch[1]) : 0;
  const iva = ivaMatch ? parseNumberAR(ivaMatch[1]) : +(total - total / 1.21).toFixed(2);
  const percepciones = percepMatch ? parseNumberAR(percepMatch[1]) : 0;
  const neto = total > 0 ? +(total - iva - percepciones).toFixed(2) : 0;

  return {
    archivo: filename,
    cuit: cuitMatch ? cuitMatch[0].replace(/\D/g, "") : "No detectado",
    fecha: fechaMatch ? fechaMatch[1] : "",
    comprobante: compMatch ? compMatch[1] : filename.replace(/\.pdf$/i, ""),
    neto,
    iva: +iva.toFixed(2),
    percepciones: +percepciones.toFixed(2),
    total: +total.toFixed(2),
  };
}

export function reconcileOperations(arcaRows, mpRows, supplierInvoices = [], opts = {}) {
  const maxFreeRows = opts.isPro ? Infinity : (opts.freeLimit || 10);
  const limitedArca = arcaRows.slice(0, maxFreeRows);
  const limitedMp = mpRows.slice(0, maxFreeRows);
  const truncated = arcaRows.length > maxFreeRows || mpRows.length > maxFreeRows;

  const totalFacturadoArca = +limitedArca.reduce((s, r) => s + r.total, 0).toFixed(2);
  const totalIvaDebito = +limitedArca.reduce((s, r) => s + r.iva, 0).toFixed(2);
  const totalCobradoBrutoMP = +limitedMp.reduce((s, r) => s + r.bruto, 0).toFixed(2);
  const totalComisionesMP = +limitedMp.reduce((s, r) => s + r.comision, 0).toFixed(2);
  const totalSircupa = +limitedMp.reduce((s, r) => s + r.sircupa, 0).toFixed(2);
  const totalIibb = +limitedMp.reduce((s, r) => s + r.iibb, 0).toFixed(2);
  const totalIvaRet = +limitedMp.reduce((s, r) => s + r.ivaRet, 0).toFixed(2);
  const totalRetenciones = +(totalSircupa + totalIibb + totalIvaRet).toFixed(2);
  const totalNetoAcreditado = +limitedMp.reduce((s, r) => s + r.neto, 0).toFixed(2);
  const totalComprasProveedores = +supplierInvoices.reduce((s, r) => s + r.total, 0).toFixed(2);
  const totalIvaCredito = +supplierInvoices.reduce((s, r) => s + r.iva, 0).toFixed(2);

  // Match MP cobros against ARCA facturas by amount (±$5 tolerance)
  const usedArca = new Set();
  const matched = [];
  const sinFacturaArca = [];
  const alertas = [];

  for (const mp of limitedMp) {
    const idx = limitedArca.findIndex((a, i) => !usedArca.has(i) && Math.abs(a.total - mp.bruto) <= 5);
    if (idx !== -1) {
      usedArca.add(idx);
      matched.push({ mp, arca: limitedArca[idx], status: "CONCILIADO" });
    } else {
      sinFacturaArca.push(mp);
    }
    // Check excessive SIRCUPA/IIBB (> 4.5% of gross amount)
    if (mp.bruto > 0 && mp.totalRetenciones / mp.bruto > 0.045) {
      const pct = ((mp.totalRetenciones / mp.bruto) * 100).toFixed(2);
      alertas.push({
        severidad: "ALTA",
        tipo: "Alícuota SIRCUPA/IIBB elevada",
        detalle: `Operación ${mp.id} (${mp.fecha}): te retuvieron ${pct}% ($${mp.totalRetenciones.toLocaleString("es-AR")}) en ${mp.jurisdiccion}. Revisar padrón con contador.`,
      });
    }
    // Check excessive MP commission (> 7.5%)
    if (mp.bruto > 0 && mp.comision / mp.bruto > 0.075) {
      const pct = ((mp.comision / mp.bruto) * 100).toFixed(2);
      alertas.push({
        severidad: "MEDIA",
        tipo: "Comisión Mercado Pago alta",
        detalle: `Operación ${mp.id}: comisión efectiva de ${pct}% ($${mp.comision.toLocaleString("es-AR")}). Evaluar plazo de acreditación.`,
      });
    }
  }

  const sinCobroMP = limitedArca.filter((_, i) => !usedArca.has(i));
  if (sinFacturaArca.length > 0) {
    alertas.unshift({
      severidad: "ALTA",
      tipo: "Cobros MP sin Factura ARCA",
      detalle: `${sinFacturaArca.length} cobro(s) en Mercado Pago no tienen comprobante coincidente en ARCA (riesgo de exclusión/intimación).`,
    });
  }
  if (sinCobroMP.length > 0) {
    alertas.push({
      severidad: "MEDIA",
      tipo: "Facturas ARCA sin cobro MP",
      detalle: `${sinCobroMP.length} factura(s) emitidas en ARCA no aparecen cobradas en Mercado Pago (verificar transferencia/efectivo o impagas).`,
    });
  }

  // Group retenciones by jurisdiccion
  const porJurisdiccion = {};
  for (const mp of limitedMp) {
    const j = mp.jurisdiccion || "Sin especificar";
    if (!porJurisdiccion[j]) porJurisdiccion[j] = { jurisdiccion: j, sircupa: 0, iibb: 0, ivaRet: 0, total: 0 };
    porJurisdiccion[j].sircupa = +(porJurisdiccion[j].sircupa + mp.sircupa).toFixed(2);
    porJurisdiccion[j].iibb = +(porJurisdiccion[j].iibb + mp.iibb).toFixed(2);
    porJurisdiccion[j].ivaRet = +(porJurisdiccion[j].ivaRet + mp.ivaRet).toFixed(2);
    porJurisdiccion[j].total = +(porJurisdiccion[j].total + mp.totalRetenciones).toFixed(2);
  }

  const tasaEfectivaDescuento = totalCobradoBrutoMP > 0
    ? +(((totalComisionesMP + totalRetenciones) / totalCobradoBrutoMP) * 100).toFixed(2)
    : 0;

  return {
    truncated,
    totalOriginalRows: Math.max(arcaRows.length, mpRows.length),
    processedRows: Math.max(limitedArca.length, limitedMp.length),
    kpis: {
      totalFacturadoArca,
      totalCobradoBrutoMP,
      totalComisionesMP,
      totalRetenciones,
      totalSircupa,
      totalIibb,
      totalIvaRet,
      totalNetoAcreditado,
      tasaEfectivaDescuento,
      saldoIvaEstimado: +(totalIvaDebito - totalIvaCredito - totalIvaRet).toFixed(2),
      totalComprasProveedores,
      conciliadosCount: matched.length,
      sinFacturaCount: sinFacturaArca.length,
      sinCobroCount: sinCobroMP.length,
    },
    matched,
    sinFacturaArca,
    sinCobroMP,
    porJurisdiccion: Object.values(porJurisdiccion).sort((a, b) => b.total - a.total),
    supplierInvoices,
    alertas,
  };
}

export function exportReconciliationCSV(report) {
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [
    ["SECCION", "FECHA", "COMPROBANTE_O_ID", "DETALLE_O_RAZON", "JURISDICCION", "BRUTO_ARS", "COMISION_MP", "SIRCUPA", "IIBB", "IVA_RET", "NETO_ARS", "ESTADO"].map(esc).join(";"),
  ];
  for (const m of report.matched) {
    lines.push([
      "CONCILIADO", m.mp.fecha, `${m.arca.comprobante} / ${m.mp.id}`, m.arca.razon,
      m.mp.jurisdiccion, m.mp.bruto, m.mp.comision, m.mp.sircupa, m.mp.iibb, m.mp.ivaRet, m.mp.neto, "OK",
    ].map(esc).join(";"));
  }
  for (const mp of report.sinFacturaArca) {
    lines.push([
      "SIN_FACTURA_ARCA", mp.fecha, mp.id, mp.detalle,
      mp.jurisdiccion, mp.bruto, mp.comision, mp.sircupa, mp.iibb, mp.ivaRet, mp.neto, "REVISAR_ARCA",
    ].map(esc).join(";"));
  }
  for (const a of report.sinCobroMP) {
    lines.push([
      "SIN_COBRO_MP", a.fecha, a.comprobante, a.razon,
      "ARCA", a.total, 0, 0, 0, 0, a.total, "VERIFICAR_COBRO",
    ].map(esc).join(";"));
  }
  for (const s of report.supplierInvoices) {
    lines.push([
      "COMPRA_PROVEEDOR", s.fecha, s.comprobante, `${s.archivo} (CUIT ${s.cuit})`,
      "PROVEEDOR", s.total, 0, 0, s.percepciones, s.iva, s.neto, "CREDITO_FISCAL",
    ].map(esc).join(";"));
  }
  return "\uFEFF" + lines.join("\r\n");
}

export function exportReconciliationExcelXML(report, cuitLabel = "Mi PyME") {
  const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const row = (cells) =>
    "<Row>" +
    cells
      .map((c) =>
        typeof c === "number"
          ? `<Cell><Data ss:Type="Number">${Number.isFinite(c) ? c : 0}</Data></Cell>`
          : `<Cell><Data ss:Type="String">${esc(c)}</Data></Cell>`
      )
      .join("") +
    "</Row>";

  const k = report.kpis;
  const s1 = [
    row(["Kreta ARCA-Concilia — Resumen Fiscal", cuitLabel]),
    row(["Indicador", "Importe ARS"]),
    row(["Total Facturado ARCA", k.totalFacturadoArca]),
    row(["Total Cobrado Bruto MP", k.totalCobradoBrutoMP]),
    row(["Comisiones Mercado Pago / ML", k.totalComisionesMP]),
    row(["Retenciones SIRCUPA", k.totalSircupa]),
    row(["Retenciones IIBB (ARBA/AGIP)", k.totalIibb]),
    row(["Retenciones IVA", k.totalIvaRet]),
    row(["Neto Real Acreditado", k.totalNetoAcreditado]),
    row(["Saldo IVA Estimado", k.saldoIvaEstimado]),
    row(["Compras Proveedores", k.totalComprasProveedores]),
  ].join("");

  const s2 = [
    row(["Jurisdicción", "SIRCUPA", "IIBB", "IVA Retenido", "Total Retenciones"]),
    ...report.porJurisdiccion.map((j) => row([j.jurisdiccion, j.sircupa, j.iibb, j.ivaRet, j.total])),
  ].join("");

  const s3 = [
    row(["Estado", "Fecha", "Comprobante / ID", "Cliente / Concepto", "Jurisdicción", "Bruto", "Comisión", "Retenciones", "Neto"]),
    ...report.matched.map((m) => row(["CONCILIADO", m.mp.fecha, m.arca.comprobante, m.arca.razon, m.mp.jurisdiccion, m.mp.bruto, m.mp.comision, m.mp.totalRetenciones, m.mp.neto])),
    ...report.sinFacturaArca.map((mp) => row(["SIN_FACTURA_ARCA", mp.fecha, mp.id, mp.detalle, mp.jurisdiccion, mp.bruto, mp.comision, mp.totalRetenciones, mp.neto])),
    ...report.sinCobroMP.map((a) => row(["SIN_COBRO_MP", a.fecha, a.comprobante, a.razon, "ARCA", a.total, 0, 0, a.total])),
  ].join("");

  return `<?xml version="1.0"?><?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
<Worksheet ss:Name="Resumen_Fiscal"><Table>${s1}</Table></Worksheet>
<Worksheet ss:Name="Retenciones_Jurisdiccion"><Table>${s2}</Table></Worksheet>
<Worksheet ss:Name="Detalle_Operaciones"><Table>${s3}</Table></Worksheet>
</Workbook>`;
}

export const DEMO_ARCA_CSV = `Fecha;Tipo;Punto de Venta;Número Desde;Nro. Doc. Receptor;Denominación Receptor;Imp. Neto Gravado;IVA;Imp. Total
02/12/2026;Factura B;0003;00001421;20345678901;Distribuidora Centro SRL;123966,94;26033,06;150000,00
03/12/2026;Factura A;0003;00001422;30714523698;Ferretería San Martín SA;206611,57;43388,43;250000,00
05/12/2026;Factura B;0003;00001423;27289012345;Estudio Gráfico Sur;73553,72;15446,28;89000,00
06/12/2026;Factura A;0003;00001424;30716889912;Logística Córdoba SRL;347107,44;72892,56;420000,00
08/12/2026;Factura B;0003;00001425;20391122334;Comercial Belgrano;152892,56;32107,44;185000,00
09/12/2026;Factura A;0003;00001426;30712004567;Industrias del Norte SA;256198,35;53801,65;310000,00`;

export const DEMO_MP_CSV = `FECHA;SOURCE_ID;TRANSACTION_TYPE;Jurisdicción;TRANSACTION_AMOUNT;FEE_AMOUNT;SIRCUPA;IIBB;Retención IVA;NET_CREDIT_AMOUNT
02/12/2026;MP-9841201;Cobro QR / Link;Córdoba;150000,00;-9150,00;-2250,00;-3750,00;0,00;134850,00
03/12/2026;MP-9841289;Venta Mercado Libre;ARBA Buenos Aires;250000,00;-21250,00;-5000,00;-8750,00;-2500,00;212500,00
05/12/2026;MP-9841355;Cobro Point;CABA AGIP;89000,00;-5429,00;-1335,00;-1780,00;0,00;80456,00
06/12/2026;MP-9841410;Venta Mercado Libre;Córdoba;420000,00;-33600,00;-12600,00;-10500,00;0,00;363300,00
07/12/2026;MP-9841499;Cobro Link sin facturar;Santa Fe;96500,00;-5886,50;-1930,00;-2895,00;0,00;85788,50
08/12/2026;MP-9841542;Cobro QR;Córdoba;185000,00;-11285,00;-2775,00;-4625,00;0,00;166315,00`;

export const DEMO_SUPPLIER_INVOICES = [
  parseSupplierInvoiceText(
    "FACTURA A 0004-00018842 Fecha: 04/12/2026 CUIT: 30-71543210-9 Proveedor Insumos Mayoristas SA Subtotal $ 180.000,00 IVA 21%: $ 37.800,00 Percepción IIBB: $ 5.400,00 Importe Total: $ 223.200,00",
    "factura_insumos_mayoristas_dic.pdf"
  ),
  parseSupplierInvoiceText(
    "FACTURA A 0002-00009123 Fecha: 07/12/2026 CUIT: 30-70987654-3 Papelera y Embalajes Córdoba SRL IVA 21%: $ 17.850,00 Percepción IIBB: $ 2.550,00 Total a pagar: $ 105.400,00",
    "factura_embalajes_cba.pdf"
  ),
];
