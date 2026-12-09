import {
  extractRawTextFromPdfBytes,
  parseDocumentText,
  exportRowsToCSV,
  exportRowsToExcelXML,
  exportQuickBooksCSV,
  groupTotalsByCurrency,
  DEMO_DOCUMENTS,
} from "./parser.js";
import { getStoredLicense, saveLicense } from "../shared/license_engine.js";

const FREE_LIMIT = 5;
const state = {
  lang: "es",
  rows: [],
  curFilter: "ALL",
  license: getStoredLicense("VP"),
};

const I18N = {
  es: {
    brandSub: "PARSER OFFLINE",
    privacy: "0 bytes enviados a la nube · 100% Offline",
    eyebrow: "Privacidad Total · Funciona incluso sin internet",
    heroTitle: "Pasá facturas y recibos PDF a Excel sin subir nada a la nube.",
    heroSub: "Procesamiento 100% local en memoria. Extrae Proveedor, CUIT/VAT/EIN, Fecha, Nº Comprobante, Moneda, Impuestos y Total. Exportá directo a Excel, CSV, QuickBooks o JSON.",
    btnDemo: "Cargar 6 facturas de ejemplo",
    btnXls: "Excel (.xls)",
    btnQb: "QuickBooks CSV",
    btnUpgrade: "Activar Pro",
    dropTitle: "1. Arrastrá facturas (.pdf o .txt) desde tu PC",
    dropSub: "Tus archivos nunca salen de tu equipo. Soporta múltiples monedas (ARS, USD, EUR, GBP) en un mismo lote.",
    pasteTitle: "2. O pegá texto de una factura / mail y extraé al instante",
    btnPaste: "Extraer y sumar a la tabla",
    lblFiles: "Documentos procesados",
    subZero: "0 bytes subidos",
    lblTotals: "Totales separados por moneda (sin mezclar)",
    lblConf: "Confianza promedio",
    subEdit: "100% editable en tabla",
    tableTitle: "Tabla de Extracción Editable",
    fAll: "Todas",
    btnClear: "Limpiar",
    thFile: "Archivo",
    thVendor: "Proveedor",
    thTaxId: "CUIT / Tax ID",
    thDate: "Fecha",
    thNum: "Nº Comp.",
    thCur: "Moneda",
    thSub: "Subtotal",
    thTax: "Impuesto",
    thTot: "Total",
    emptyTable: "Cargá facturas o hacé clic en el botón de ejemplo.",
    pricingTitle: "Suscripción simple — ARS (Mercado Pago) o USD (Lemon Squeezy)",
    pricingSub: "Validado con 100 contadores y freelancers. Sin cobro por usuario ni letras chicas.",
    p1Name: "Gratis",
    perMo: "/ mes",
    p1f1: "Hasta 5 facturas por lote",
    p1f2: "Procesamiento 100% local sin registro",
    p1f3: "Exportación CSV y JSON",
    badgePop: "Mejor relación valor",
    p2Name: "Pro Mensual",
    p2f1: "Lotes ilimitados de facturas PDF/TXT",
    p2f2: "Excel (.xls) + QuickBooks CSV + JSON",
    p2f3: "Multi-moneda automática (ARS, USD, EUR, GBP)",
    p3Name: "Pro Anual (Ahorrá 25%)",
    p3f1: "Todo lo de Pro Mensual sin límites",
    p3f2: "Precio congelado por 12 meses (3 meses gratis)",
    p3f3: "Prioridad para nuevos templates contables",
    licTitle: "¿Ya tenés tu clave de licencia?",
    btnAct: "Activar",
    pMonth: "$16.500 <span>ARS / mes</span>",
    pYear: "$148.500 <span>ARS / año</span>",
    ctaMonth: "Suscribirme por Mercado Pago",
    ctaYear: "Elegir Plan Anual (ARS)",
  },
  en: {
    brandSub: "OFFLINE PARSER",
    privacy: "0 bytes uploaded · 100% Offline",
    eyebrow: "Zero Cloud Privacy · Works completely air-gapped",
    heroTitle: "Convert PDF invoices & receipts to Excel 100% offline.",
    heroSub: "Runs strictly inside your browser memory. Extracts Vendor, Tax ID/VAT/EIN, Date, Invoice #, Currency, Tax, and Total. Export cleanly to Excel, CSV, QuickBooks, or JSON.",
    btnDemo: "Load 6 sample invoices",
    btnXls: "Excel (.xls)",
    btnQb: "QuickBooks CSV",
    btnUpgrade: "Upgrade to Pro",
    dropTitle: "1. Drop invoice files (.pdf or .txt) from your computer",
    dropSub: "Files never leave your device. Automatically separates ARS, USD, EUR, and GBP in mixed batches.",
    pasteTitle: "2. Or paste raw invoice / email text to parse instantly",
    btnPaste: "Parse & append row",
    lblFiles: "Documents parsed",
    subZero: "0 bytes uploaded",
    lblTotals: "Totals grouped by currency (never mixed)",
    lblConf: "Average confidence",
    subEdit: "Inline editable cells",
    tableTitle: "Editable Extraction Table",
    fAll: "All",
    btnClear: "Clear",
    thFile: "File",
    thVendor: "Vendor",
    thTaxId: "Tax ID / VAT",
    thDate: "Date",
    thNum: "Invoice #",
    thCur: "Currency",
    thSub: "Subtotal",
    thTax: "Tax",
    thTot: "Total",
    emptyTable: "Drop invoices above or click Load 6 sample invoices.",
    pricingTitle: "Simple transparent pricing — Zero per-seat bloat",
    pricingSub: "Validated with 100 independent accountants & freelancers. Cancel anytime.",
    p1Name: "Free",
    perMo: "/ mo",
    p1f1: "Up to 5 invoices per batch",
    p1f2: "100% local processing, no signup",
    p1f3: "CSV & JSON exports included",
    badgePop: "Most popular",
    p2Name: "Pro Monthly",
    p2f1: "Unlimited PDF/TXT invoice batches",
    p2f2: "Direct Excel (.xls) + QuickBooks CSV + JSON",
    p2f3: "Multi-currency totals (USD, EUR, GBP, ARS)",
    p3Name: "Pro Annual (Save 25%)",
    p3f1: "Everything in Pro Monthly unlimited",
    p3f2: "Locked price for 12 months (3 months free)",
    p3f3: "Priority custom accounting templates",
    licTitle: "Already have a license key?",
    btnAct: "Activate",
    pMonth: "$9.99 <span>USD / mo</span>",
    pYear: "$89.90 <span>USD / yr</span>",
    ctaMonth: "Subscribe via Lemon Squeezy",
    ctaYear: "Choose Annual Plan (USD)",
  },
};

function applyLang() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key]) el.textContent = t[key];
  });
  document.getElementById("pMonth").innerHTML = t.pMonth;
  document.getElementById("pYear").innerHTML = t.pYear;
  document.getElementById("ctaMonth").textContent = t.ctaMonth;
  document.getElementById("ctaYear").textContent = t.ctaYear;
  document.getElementById("btnEs").className = state.lang === "es" ? "active" : "";
  document.getElementById("btnEn").className = state.lang === "en" ? "active" : "";
  updateBadge();
}

function updateBadge() {
  const badge = document.getElementById("planBadge");
  if (state.license?.valid) {
    badge.textContent = `Pro ${state.license.plan} (${state.license.expiresAt})`;
    badge.className = "pill pro";
  } else {
    badge.textContent = state.lang === "es" ? `Gratis (${FREE_LIMIT} archivos/lote)` : `Free (${FREE_LIMIT} files/batch)`;
    badge.className = "pill";
  }
}

function render() {
  const isPro = Boolean(state.license?.valid);
  const capped = isPro ? state.rows : state.rows.slice(0, FREE_LIMIT);
  const visible = state.curFilter === "ALL" ? capped : capped.filter((r) => r.currency === state.curFilter);
  const truncated = !isPro && state.rows.length > FREE_LIMIT;

  const banner = document.getElementById("limitBanner");
  if (truncated) {
    banner.style.display = "flex";
    document.getElementById("limitText").textContent =
      state.lang === "es"
        ? `Mostrando ${FREE_LIMIT} de ${state.rows.length} facturas (Plan Gratis). Activá Pro ($16.500 ARS/mes) para lotes ilimitados.`
        : `Showing ${FREE_LIMIT} of ${state.rows.length} invoices (Free tier). Upgrade to Pro ($9.99/mo) for unlimited batches.`;
  } else {
    banner.style.display = "none";
  }

  const hasRows = capped.length > 0;
  ["btnExportCsv", "btnExportJson", "btnExportXls", "btnExportQb"].forEach((id) => {
    document.getElementById(id).disabled = !hasRows;
  });

  document.getElementById("kpiCount").textContent = String(capped.length);
  const groups = groupTotalsByCurrency(capped);
  document.getElementById("kpiCurrencies").innerHTML = groups.length
    ? groups
        .map(
          (g) =>
            `<span class="cur-pill">${g.currency} ${g.total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <small style="font-weight:500;opacity:.8;">(${g.count})</small></span>`
        )
        .join("")
    : `<span style="color:var(--muted);font-size:13px;">—</span>`;

  const conf = hasRows ? Math.round(capped.reduce((s, r) => s + r.confidence, 0) / capped.length) : 0;
  document.getElementById("kpiConf").textContent = hasRows ? `${conf}%` : "—";

  const tbody = document.getElementById("rowsBody");
  if (!visible.length) {
    tbody.innerHTML = `<tr><td colspan="11" class="empty-state">${I18N[state.lang].emptyTable}</td></tr>`;
    return;
  }

  tbody.innerHTML = visible
    .map((r) => {
      const realIdx = state.rows.indexOf(r);
      return `<tr>
        <td class="mono" style="font-size:12px;">${r.file}</td>
        <td><input class="cell-input" data-idx="${realIdx}" data-field="vendor" value="${r.vendor.replace(/"/g, "&quot;")}" /></td>
        <td class="mono"><input class="cell-input mono" data-idx="${realIdx}" data-field="taxId" value="${r.taxId}" /></td>
        <td class="mono"><input class="cell-input mono" data-idx="${realIdx}" data-field="date" value="${r.date}" /></td>
        <td class="mono"><input class="cell-input mono" data-idx="${realIdx}" data-field="invoiceNumber" value="${r.invoiceNumber}" /></td>
        <td><span class="tag blue">${r.currency}</span></td>
        <td class="num mono">${Number(r.subtotal).toFixed(2)}</td>
        <td class="num mono">${Number(r.tax).toFixed(2)}</td>
        <td class="num mono"><strong>${Number(r.total).toFixed(2)}</strong></td>
        <td><span class="tag ${r.confidence >= 80 ? "ok" : "warn"}">${r.confidence}%</span></td>
        <td><button class="btn sm" data-del="${realIdx}" title="Remove">×</button></td>
      </tr>`;
    })
    .join("");

  tbody.querySelectorAll(".cell-input").forEach((inp) => {
    inp.addEventListener("change", (e) => {
      const i = Number(e.target.dataset.idx);
      const f = e.target.dataset.field;
      if (state.rows[i]) state.rows[i][f] = e.target.value;
    });
  });

  tbody.querySelectorAll("[data-del]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const i = Number(e.target.dataset.del);
      state.rows.splice(i, 1);
      render();
    });
  });
}

function downloadFile(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

document.getElementById("btnDemo").addEventListener("click", () => {
  state.rows = DEMO_DOCUMENTS.map((d) => parseDocumentText(d.text, d.name));
  document.getElementById("fileStatus").textContent = `${state.rows.length} demo files loaded`;
  render();
});

document.getElementById("fileInput").addEventListener("change", async (e) => {
  const files = Array.from(e.target.files || []);
  for (const f of files) {
    if (f.name.toLowerCase().endsWith(".pdf")) {
      const txt = extractRawTextFromPdfBytes(new Uint8Array(await f.arrayBuffer()));
      state.rows.push(parseDocumentText(txt, f.name));
    } else {
      state.rows.push(parseDocumentText(await f.text(), f.name));
    }
  }
  document.getElementById("fileStatus").textContent = `${state.rows.length} files loaded`;
  render();
});

document.getElementById("btnParsePaste").addEventListener("click", () => {
  const raw = document.getElementById("pasteInput").value.trim();
  if (!raw) return;
  state.rows.unshift(parseDocumentText(raw, `pasted_invoice_${state.rows.length + 1}.txt`));
  document.getElementById("pasteInput").value = "";
  render();
});

document.getElementById("btnClear").addEventListener("click", () => {
  state.rows = [];
  render();
});

document.getElementById("curFilters").addEventListener("click", (e) => {
  const b = e.target.closest(".fpill");
  if (!b) return;
  document.querySelectorAll("#curFilters .fpill").forEach((x) => x.classList.remove("active"));
  b.classList.add("active");
  state.curFilter = b.dataset.cur;
  render();
});

document.getElementById("btnExportCsv").addEventListener("click", () => {
  const rows = state.license?.valid ? state.rows : state.rows.slice(0, FREE_LIMIT);
  downloadFile(exportRowsToCSV(rows), "vaultparse_export.csv", "text/csv;charset=utf-8;");
});
document.getElementById("btnExportQb").addEventListener("click", () => {
  const rows = state.license?.valid ? state.rows : state.rows.slice(0, FREE_LIMIT);
  downloadFile(exportQuickBooksCSV(rows), "vaultparse_quickbooks.csv", "text/csv;charset=utf-8;");
});
document.getElementById("btnExportJson").addEventListener("click", () => {
  const rows = state.license?.valid ? state.rows : state.rows.slice(0, FREE_LIMIT);
  downloadFile(JSON.stringify(rows, null, 2), "vaultparse_export.json", "application/json");
});
document.getElementById("btnExportXls").addEventListener("click", () => {
  const rows = state.license?.valid ? state.rows : state.rows.slice(0, FREE_LIMIT);
  downloadFile(exportRowsToExcelXML(rows), "vaultparse_export.xls", "application/vnd.ms-excel");
});

document.getElementById("btnEs").addEventListener("click", () => { state.lang = "es"; applyLang(); render(); });
document.getElementById("btnEn").addEventListener("click", () => { state.lang = "en"; applyLang(); render(); });

document.getElementById("btnActivate").addEventListener("click", () => {
  const res = saveLicense("VP", document.getElementById("licenseInput").value);
  const msg = document.getElementById("licenseMsg");
  if (res.valid) {
    state.license = res;
    msg.style.color = "var(--accent)";
    msg.textContent = `Pro ${res.plan} (${res.expiresAt})`;
    updateBadge();
    render();
  } else {
    msg.style.color = "var(--danger)";
    msg.textContent = res.reason;
  }
});

applyLang();
render();
