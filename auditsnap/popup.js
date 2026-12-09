import {
  evaluatePageSnapshot,
  extractSnapshotFromDocument,
  buildWhiteLabelReportHTML,
  exportAuditCSV,
  DEMO_SNAPSHOT,
  DEMO_CLEAN_SNAPSHOT,
} from "./auditor.js";
import { getStoredLicense, saveLicense } from "./license_engine.js";

const state = {
  result: null,
  catFilter: "ALL",
  license: getStoredLicense("AS"),
};

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function setGauge(circleId, textId, score) {
  const c = document.getElementById(circleId);
  const t = document.getElementById(textId);
  const s = Math.max(0, Math.min(100, Number(score || 0)));
  const circ = 220;
  c.style.strokeDashoffset = String(circ - (circ * s) / 100);
  c.style.stroke = s >= 80 ? "#0d6e6e" : s >= 50 ? "#d97706" : "#be123c";
  t.textContent = `${s}`;
  t.style.color = s >= 80 ? "#0d6e6e" : s >= 50 ? "#b45309" : "#be123c";
}

function updateBadge() {
  const b = document.getElementById("planBadge");
  if (state.license?.valid) {
    b.textContent = `Pro ${state.license.plan} (${state.license.expiresAt})`;
    b.className = "pill pro";
  } else {
    b.textContent = "Gratis (Auditoría + Fixes)";
    b.className = "pill";
  }
}

function renderIssues() {
  const res = state.result;
  if (!res) return;
  const filtered = state.catFilter === "ALL" ? res.issues : res.issues.filter((i) => i.category === state.catFilter);
  document.getElementById("issueCount").textContent = `${filtered.length} de ${res.issues.length} hallazgos`;

  const list = document.getElementById("issuesList");
  if (!res.issues.length) {
    list.innerHTML = `<div class="alert-box OK"><strong>¡Impecable! 100/100 — 0 errores detectados.</strong><div>Cumple con SEO técnico, accesibilidad WCAG 2.1 y Schema JSON-LD.</div></div>`;
    return;
  }
  if (!filtered.length) {
    list.innerHTML = `<div class="alert-box OK"><strong>0 errores en la categoría ${esc(state.catFilter)}.</strong></div>`;
    return;
  }

  list.innerHTML = filtered
    .map(
      (i, idx) => `<div class="alert-box ${esc(i.severity)}">
        <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;">
          <strong>[${esc(i.severity)} · ${esc(i.category)}] ${esc(i.title)}</strong>
        </div>
        <div style="margin-top:3px;">${esc(i.fix)}</div>
        ${
          i.codeFix
            ? `<div class="code-fix mono"><code>${esc(i.codeFix)}</code><button class="btn sm" data-copy="${idx}" style="flex-shrink:0;background:#1e293b;color:#fff;border-color:#334155;">Copiar fix</button></div>`
            : ""
        }
      </div>`
    )
    .join("");

  list.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const item = filtered[Number(btn.dataset.copy)];
      if (!item?.codeFix) return;
      try {
        await navigator.clipboard.writeText(item.codeFix);
        btn.textContent = "¡Copiado!";
        setTimeout(() => { btn.textContent = "Copiar fix"; }, 1400);
      } catch {
        btn.textContent = "Listo";
      }
    });
  });
}

function renderAudit(res) {
  state.result = res;
  ["btnExportHtml", "btnPrintPdf", "btnExportCsv"].forEach((id) => {
    document.getElementById(id).disabled = false;
  });

  setGauge("gOverall", "scOverall", res.scores.overall);
  setGauge("gSeo", "scSeo", res.scores.seo);
  setGauge("gWcag", "scWcag", res.scores.wcag);
  setGauge("gSchema", "scSchema", res.scores.schema);

  document.getElementById("auditUrl").textContent = res.url;
  document.getElementById("scSchemasList").textContent = res.detectedSchemas.length
    ? res.detectedSchemas.join(", ")
    : "0 JSON-LD detectados";

  renderIssues();
}

async function runActiveOrDemoAudit() {
  if (typeof chrome !== "undefined" && chrome.tabs && chrome.scripting) {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab?.id) {
      const [{ result }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
          const d = document;
          const imgs = Array.from(d.querySelectorAll("img"));
          const inputs = Array.from(d.querySelectorAll("input:not([type='hidden']):not([type='submit']):not([type='button']), select, textarea"));
          const buttons = Array.from(d.querySelectorAll("button"));
          const jsonLdTypes = [];
          let invalidJsonLdCount = 0;
          d.querySelectorAll('script[type="application/ld+json"]').forEach((sc) => {
            try {
              const p = JSON.parse(sc.textContent || "{}");
              const items = Array.isArray(p) ? p : p["@graph"] ? p["@graph"] : [p];
              items.forEach((it) => { if (it && it["@type"]) jsonLdTypes.push(String(it["@type"])); });
            } catch { invalidJsonLdCount++; }
          });
          return {
            url: location.href,
            title: d.title || "",
            metaDescription: d.querySelector('meta[name="description"]')?.getAttribute("content") || "",
            canonical: d.querySelector('link[rel="canonical"]')?.getAttribute("href") || "",
            ogTitle: d.querySelector('meta[property="og:title"]')?.getAttribute("content") || "",
            ogImage: d.querySelector('meta[property="og:image"]')?.getAttribute("content") || "",
            hasViewport: Boolean(d.querySelector('meta[name="viewport"]')),
            htmlLang: d.documentElement?.getAttribute("lang") || "",
            h1Count: d.querySelectorAll("h1").length,
            imagesTotal: imgs.length,
            imagesMissingAlt: imgs.filter((i) => !i.hasAttribute("alt")).length,
            inputsMissingLabel: inputs.filter((el) => !el.getAttribute("aria-label") && !(el.id && d.querySelector(`label[for="${el.id}"]`)) && !el.closest("label")).length,
            emptyButtons: buttons.filter((b) => !(b.textContent || "").trim() && !b.getAttribute("aria-label")).length,
            hasMainLandmark: Boolean(d.querySelector("main, [role='main']")),
            linksTotal: d.querySelectorAll("a[href]").length,
            jsonLdTypes,
            invalidJsonLdCount,
          };
        },
      });
      renderAudit(evaluatePageSnapshot(result));
      return;
    }
  }
  renderAudit(evaluatePageSnapshot(DEMO_SNAPSHOT));
}

document.getElementById("btnRunAudit").addEventListener("click", runActiveOrDemoAudit);
document.getElementById("btnRunClean").addEventListener("click", () => renderAudit(evaluatePageSnapshot(DEMO_CLEAN_SNAPSHOT)));

document.getElementById("btnAuditHtml").addEventListener("click", () => {
  const raw = document.getElementById("htmlPaste").value.trim();
  if (!raw) return;
  const doc = new DOMParser().parseFromString(raw, "text/html");
  renderAudit(evaluatePageSnapshot(extractSnapshotFromDocument(doc, "custom-pasted-html")));
});

document.getElementById("catFilters").addEventListener("click", (e) => {
  const b = e.target.closest(".fpill");
  if (!b) return;
  document.querySelectorAll("#catFilters .fpill").forEach((x) => x.classList.remove("active"));
  b.classList.add("active");
  state.catFilter = b.dataset.cat;
  renderIssues();
});

document.getElementById("btnExportHtml").addEventListener("click", () => {
  if (!state.result) return;
  const agency = document.getElementById("agencyInput").value.trim() || "Kreta Digital Studio";
  const color = document.getElementById("brandColor").value || "#0d6e6e";
  const html = buildWhiteLabelReportHTML(state.result, agency, color);
  const blob = new Blob([html], { type: "text/html;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `audit_report_${agency.toLowerCase().replace(/\W+/g, "_")}.html`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("btnPrintPdf").addEventListener("click", () => window.print());

document.getElementById("btnExportCsv").addEventListener("click", () => {
  if (!state.result) return;
  const blob = new Blob([exportAuditCSV(state.result)], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "auditsnap_findings.csv";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("btnActivate").addEventListener("click", () => {
  const res = saveLicense("AS", document.getElementById("licenseInput").value);
  const msg = document.getElementById("licenseMsg");
  if (res.valid) {
    state.license = res;
    msg.style.color = "var(--accent)";
    msg.textContent = `Pro ${res.plan} activado (${res.expiresAt}).`;
    updateBadge();
  } else {
    msg.style.color = "var(--danger)";
    msg.textContent = res.reason;
  }
});

updateBadge();
