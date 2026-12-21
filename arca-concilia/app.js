import {
  parseCSV,
  normalizeArcaRows,
  normalizeMercadoPagoRows,
  parseSupplierInvoiceText,
  reconcileOperations,
  exportReconciliationCSV,
  exportReconciliationExcelXML,
  DEMO_ARCA_CSV,
  DEMO_MP_CSV,
  DEMO_SUPPLIER_INVOICES,
} from "./engine.js";
import { getStoredLicense, saveLicense } from "./license_engine.js";

const FREE_LIMIT = 15;
const state = {
  arcaRows: [],
  mpRows: [],
  supplierInvoices: [],
  lastReport: null,
  filter: "ALL",
  search: "",
  license: getStoredLicense("ARCA"),
};

const fmtARS = (n) =>
  "$ " + Number(n || 0).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function updatePlanBadge() {
  const badge = document.getElementById("planBadge");
  if (state.license?.valid) {
    badge.textContent = `Plan ${state.license.plan} (${state.license.expiresAt})`;
    badge.className = "pill pro";
  } else {
    badge.textContent = `Gratis (${FREE_LIMIT} operaciones)`;
    badge.className = "pill";
  }
}

function updateSimulator() {
  const pct = parseFloat(document.getElementById("simRange").value || "2.5");
  document.getElementById("simPctLabel").textContent = `${pct.toFixed(1)}%`;
  const base = state.lastReport?.kpis.totalCobradoBrutoMP || 0;
  const monthly = +(base * (pct / 100)).toFixed(2);
  const annual = +(monthly * 12).toFixed(2);
  document.getElementById("simMonthly").textContent = fmtARS(monthly);
  document.getElementById("simAnnual").textContent = fmtARS(annual);
  const roi = monthly >= 16500 ? "Cubre el Plan PyME y sobra caja desde el 1.º mes" : "Ahorro directo desde el primer cierre mensual";
  document.getElementById("simRoi").textContent = roi;
}

function renderDrainChart(k) {
  const el = document.getElementById("drainChart");
  const gross = k.totalCobradoBrutoMP || 0;
  if (gross <= 0) {
    el.innerHTML = `<div class="empty-state">Sin cobros de Mercado Pago para graficar.</div>`;
    return;
  }
  const items = [
    { label: "Neto Real Acreditado", val: k.totalNetoAcreditado, color: "#0d6e6e" },
    { label: "Comisiones Mercado Pago / ML", val: k.totalComisionesMP, color: "#be123c" },
    { label: "Retenciones IIBB (ARBA / AGIP)", val: k.totalIibb, color: "#d97706" },
    { label: "Retenciones SIRCUPA", val: k.totalSircupa, color: "#ea580c" },
    { label: "Retenciones IVA", val: k.totalIvaRet, color: "#4f46e5" },
  ];
  document.getElementById("chartEffRate").textContent = `${k.tasaEfectivaDescuento}% costo total`;
  el.innerHTML = items
    .map((it) => {
      const pct = Math.min(100, +((it.val / gross) * 100).toFixed(1));
      return `<div class="bar-row">
        <div class="bar-meta"><span>${it.label}</span><span class="mono">${fmtARS(it.val)} (${pct}%)</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${it.color};"></div></div>
      </div>`;
    })
    .join("");
}

function renderOpsTable() {
  const report = state.lastReport;
  if (!report) return;
  const q = state.search.trim().toLowerCase();
  const rows = [];

  for (const m of report.matched) {
    rows.push({
      kind: "CONCILIADO",
      fecha: m.mp.fecha,
      ref: m.arca.comprobante,
      concepto: m.arca.razon,
      bruto: m.mp.bruto,
      comision: m.mp.comision,
      ret: m.mp.totalRetenciones,
      neto: m.mp.neto,
      badge: `<span class="tag ok">Conciliado</span>`,
    });
  }
  for (const mp of report.sinFacturaArca) {
    rows.push({
      kind: "SIN_FACTURA",
      fecha: mp.fecha,
      ref: mp.id,
      concepto: mp.detalle,
      bruto: mp.bruto,
      comision: mp.comision,
      ret: mp.totalRetenciones,
      neto: mp.neto,
      badge: `<span class="tag err">Sin Factura ARCA</span>`,
    });
  }
  for (const a of report.sinCobroMP) {
    rows.push({
      kind: "SIN_COBRO",
      fecha: a.fecha,
      ref: a.comprobante,
      concepto: a.razon,
      bruto: a.total,
      comision: 0,
      ret: 0,
      neto: a.total,
      badge: `<span class="tag warn">Sin Cobro MP</span>`,
    });
  }

  const filtered = rows.filter((r) => {
    if (state.filter !== "ALL" && r.kind !== state.filter) return false;
    if (q && !`${r.fecha} ${r.ref} ${r.concepto}`.toLowerCase().includes(q)) return false;
    return true;
  });

  document.getElementById("opsCountPill").textContent = `${filtered.length} de ${rows.length} filas`;
  document.getElementById("opsBody").innerHTML = filtered.length
    ? filtered
        .map(
          (r) => `<tr>
            <td class="mono">${r.fecha}</td>
            <td class="mono">${r.ref}</td>
            <td>${r.concepto}</td>
            <td class="num mono">${fmtARS(r.bruto)}</td>
            <td class="num mono">${fmtARS(r.comision)}</td>
            <td class="num mono">${fmtARS(r.ret)}</td>
            <td class="num mono"><strong>${fmtARS(r.neto)}</strong></td>
            <td>${r.badge}</td>
          </tr>`
        )
        .join("")
    : `<tr><td colspan="8" class="empty-state">No hay operaciones que coincidan con el filtro.</td></tr>`;
}

function renderReport() {
  if (!state.arcaRows.length && !state.mpRows.length) return;
  const report = reconcileOperations(state.arcaRows, state.mpRows, state.supplierInvoices, {
    isPro: Boolean(state.license?.valid),
    freeLimit: FREE_LIMIT,
  });
  state.lastReport = report;
  document.getElementById("btnExportXls").disabled = false;
  document.getElementById("btnExportCsv").disabled = false;
  document.getElementById("btnPrintPdf").disabled = false;

  const banner = document.getElementById("limitBanner");
  if (report.truncated) {
    banner.style.display = "flex";
    document.getElementById("limitBannerText").textContent =
      `Mostrando las primeras ${report.processedRows} de ${report.totalOriginalRows} operaciones (Plan Gratis). Activá Plan PyME para procesar todo el mes.`;
  } else {
    banner.style.display = "none";
  }

  const k = report.kpis;
  document.getElementById("kpiArca").textContent = fmtARS(k.totalFacturadoArca);
  document.getElementById("kpiArcaSub").textContent = `${state.arcaRows.length} comprobantes cargados`;
  document.getElementById("kpiNeto").textContent = fmtARS(k.totalNetoAcreditado);
  document.getElementById("kpiBrutoSub").textContent = `Bruto MP: ${fmtARS(k.totalCobradoBrutoMP)}`;
  document.getElementById("kpiCosto").textContent = fmtARS(k.totalComisionesMP + k.totalRetenciones);
  document.getElementById("kpiTasaSub").textContent = `${k.tasaEfectivaDescuento}% de descuento efectivo`;
  document.getElementById("kpiIva").textContent = fmtARS(k.saldoIvaEstimado);
  document.getElementById("kpiConcSub").textContent = `${k.conciliadosCount} conciliados · ${report.alertas.length} alertas`;

  renderDrainChart(k);
  updateSimulator();

  document.getElementById("alertCountPill").textContent = `${report.alertas.length} alertas`;
  const alertsEl = document.getElementById("alertsList");
  alertsEl.innerHTML = report.alertas.length
    ? report.alertas
        .map((a) => `<div class="alert-box ${a.severidad}"><strong>[${a.severidad}] ${a.tipo}</strong><div>${a.detalle}</div></div>`)
        .join("")
    : `<div class="alert-box OK"><strong>Todo conciliado sin alertas</strong><div>No se detectaron cobros sin facturar ni alícuotas anómalas.</div></div>`;

  const jurisBody = document.getElementById("jurisBody");
  jurisBody.innerHTML = report.porJurisdiccion.length
    ? report.porJurisdiccion
        .map(
          (j) =>
            `<tr><td>${j.jurisdiccion}</td><td class="num mono">${fmtARS(j.sircupa)}</td><td class="num mono">${fmtARS(j.iibb)}</td><td class="num mono">${fmtARS(j.ivaRet)}</td><td class="num mono"><strong>${fmtARS(j.total)}</strong></td></tr>`
        )
        .join("")
    : `<tr><td colspan="5" class="empty-state">Sin retenciones registradas.</td></tr>`;

  renderOpsTable();
}

function downloadBlob(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

document.getElementById("btnLoadDemo").addEventListener("click", () => {
  state.arcaRows = normalizeArcaRows(parseCSV(DEMO_ARCA_CSV));
  state.mpRows = normalizeMercadoPagoRows(parseCSV(DEMO_MP_CSV));
  state.supplierInvoices = DEMO_SUPPLIER_INVOICES;
  document.getElementById("statusArca").textContent = `Demo cargada (${state.arcaRows.length} facturas)`;
  document.getElementById("statusMp").textContent = `Demo cargada (${state.mpRows.length} cobros)`;
  document.getElementById("statusProv").textContent = `Demo cargada (${state.supplierInvoices.length} proveedores)`;
  renderReport();
});

document.getElementById("fileArca").addEventListener("change", async (e) => {
  const f = e.target.files?.[0];
  if (!f) return;
  state.arcaRows = normalizeArcaRows(parseCSV(await f.text()));
  document.getElementById("statusArca").textContent = `${f.name} (${state.arcaRows.length} filas)`;
  renderReport();
});

document.getElementById("fileMp").addEventListener("change", async (e) => {
  const f = e.target.files?.[0];
  if (!f) return;
  state.mpRows = normalizeMercadoPagoRows(parseCSV(await f.text()));
  document.getElementById("statusMp").textContent = `${f.name} (${state.mpRows.length} filas)`;
  renderReport();
});

document.getElementById("fileProv").addEventListener("change", async (e) => {
  const files = Array.from(e.target.files || []);
  const parsed = [];
  for (const f of files) parsed.push(parseSupplierInvoiceText(await f.text(), f.name));
  state.supplierInvoices = parsed;
  document.getElementById("statusProv").textContent = `${parsed.length} factura(s) procesadas`;
  renderReport();
});

document.getElementById("btnExportXls").addEventListener("click", () => {
  if (!state.lastReport) return;
  if (!state.license?.valid) {
    document.getElementById("limitBannerText").textContent = "Excel 3 hojas incluido en Plan PyME / Estudio. Activá tu suscripción Mercado Pago para desbloquearlo.";
    document.getElementById("planes").scrollIntoView({ behavior: "smooth" });
    return;
  }
  const cuit = document.getElementById("cuitProfile").value;
  downloadBlob(
    exportReconciliationExcelXML(state.lastReport, cuit),
    `conciliacion_arca_mp_${new Date().toISOString().slice(0, 10)}.xls`,
    "application/vnd.ms-excel"
  );
});

document.getElementById("btnExportCsv").addEventListener("click", () => {
  if (!state.lastReport) return;
  const csv = exportReconciliationCSV(state.lastReport);
  const finalCsv = state.license?.valid ? csv : `${csv}\n# Conciliado gratis con ARCA-Concilia\n`;
  downloadBlob(
    finalCsv,
    `conciliacion_arca_mp_${new Date().toISOString().slice(0, 10)}.csv`,
    "text/csv;charset=utf-8;"
  );
});

document.getElementById("btnPrintPdf").addEventListener("click", () => {
  if (!state.license?.valid) {
    document.body.setAttribute("data-watermark", "Conciliado gratis con ARCA-Concilia — Upgrade a Pro para PDF sin marca");
  } else {
    document.body.removeAttribute("data-watermark");
  }
  window.print();
});
document.getElementById("simRange").addEventListener("input", updateSimulator);

document.getElementById("filterPills").addEventListener("click", (e) => {
  const btn = e.target.closest(".fpill");
  if (!btn) return;
  document.querySelectorAll("#filterPills .fpill").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  state.filter = btn.dataset.filter;
  renderOpsTable();
});

document.getElementById("searchOps").addEventListener("input", (e) => {
  state.search = e.target.value;
  renderOpsTable();
});

document.getElementById("btnActivateLicense").addEventListener("click", () => {
  const res = saveLicense("ARCA", document.getElementById("licenseInput").value);
  const msg = document.getElementById("licenseMsg");
  if (res.valid) {
    state.license = res;
    msg.style.color = "var(--accent)";
    msg.textContent = `Licencia ${res.plan} activada hasta ${res.expiresAt}.`;
    updatePlanBadge();
    renderReport();
  } else {
    msg.style.color = "var(--danger)";
    msg.textContent = res.reason;
  }
});

updatePlanBadge();
