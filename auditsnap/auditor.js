/**
 * Kreta AuditSnap v2 — Technical SEO + WCAG 2.1 + JSON-LD Schema Audit Engine
 * Returns prioritized findings WITH exact copy-paste code fixes for agencies.
 */

export function evaluatePageSnapshot(snap) {
  const issues = [];
  let seoScore = 100;
  let a11yScore = 100;
  let schemaScore = 100;

  const addIssue = (category, severity, title, fix, codeFix, penalty) => {
    issues.push({ category, severity, title, fix, codeFix });
    if (category === "SEO") seoScore = Math.max(0, seoScore - penalty);
    if (category === "WCAG") a11yScore = Math.max(0, a11yScore - penalty);
    if (category === "SCHEMA") schemaScore = Math.max(0, schemaScore - penalty);
  };

  const titleLen = (snap.title || "").trim().length;
  if (titleLen === 0) {
    addIssue(
      "SEO", "CRITICAL", "Missing <title> tag",
      "Add a unique 50–60 character <title> targeting the page's primary keyword.",
      `<title>Primary Service & City | Brand Name</title>`, 25
    );
  } else if (titleLen < 25 || titleLen > 65) {
    addIssue(
      "SEO", "MEDIUM", `Suboptimal <title> length (${titleLen} chars)`,
      "Aim for 30–60 characters so Google doesn't truncate or rewrite it.",
      `<title>Family Dental Clinic in Austin — Book Online | Acme Dental</title>`, 10
    );
  }

  const descLen = (snap.metaDescription || "").trim().length;
  if (descLen === 0) {
    addIssue(
      "SEO", "CRITICAL", "Missing meta description",
      "Add a clear 120–155 character meta description to lift organic CTR.",
      `<meta name="description" content="Independent service description with clear value proposition and call to action (120-155 chars)." />`, 20
    );
  } else if (descLen < 70 || descLen > 165) {
    addIssue(
      "SEO", "QUICK", `Meta description length (${descLen} chars)`,
      "Keep meta description between 110 and 160 characters.",
      `<meta name="description" content="Concise 140-character summary highlighting what you offer and why visitors should click." />`, 8
    );
  }

  if (snap.h1Count === 0) {
    addIssue("SEO", "CRITICAL", "No <h1> heading found", "Add exactly one primary <h1> describing the page.", `<h1>Main Value Proposition Headline</h1>`, 20);
  } else if (snap.h1Count > 1) {
    addIssue("SEO", "MEDIUM", `Multiple <h1> tags (${snap.h1Count})`, "Keep one primary <h1> and demote secondary headings to <h2>.", `<!-- Keep 1 primary <h1>; change extra headings to <h2> -->`, 10);
  }

  if (!snap.canonical) {
    addIssue("SEO", "MEDIUM", "Missing rel=canonical link", "Prevent duplicate URL indexing with an explicit canonical tag.", `<link rel="canonical" href="${snap.url || "https://yourdomain.com/"}" />`, 12);
  }
  if (!snap.ogTitle || !snap.ogImage) {
    addIssue("SEO", "QUICK", "Incomplete OpenGraph social tags", "Add og:title and og:image so shared links render rich cards.", `<meta property="og:title" content="Your Page Title" />\n<meta property="og:image" content="https://yourdomain.com/og-cover.png" />`, 8);
  }
  if (!snap.hasViewport) {
    addIssue("SEO", "CRITICAL", "Missing mobile viewport meta tag", "Required for mobile usability and Core Web Vitals.", `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`, 20);
  }

  if (!snap.htmlLang) {
    addIssue("WCAG", "CRITICAL", "Missing lang attribute on <html>", "Screen readers need the document language to pronounce content properly.", `<html lang="en"> <!-- or lang="es" -->`, 25);
  }
  if ((snap.imagesMissingAlt || 0) > 0) {
    addIssue("WCAG", "CRITICAL", `${snap.imagesMissingAlt} image(s) missing alt text`, "Add descriptive alt text (or alt=\"\" for purely decorative graphics).", `<img src="hero.jpg" alt="Descriptive summary of image content" />`, Math.min(30, snap.imagesMissingAlt * 10));
  }
  if ((snap.inputsMissingLabel || 0) > 0) {
    addIssue("WCAG", "CRITICAL", `${snap.inputsMissingLabel} form input(s) without <label>`, "Associate every form input with a visible <label for> or aria-label.", `<label for="email">Work Email</label>\n<input id="email" type="email" />`, 20);
  }
  if ((snap.emptyButtons || 0) > 0) {
    addIssue("WCAG", "MEDIUM", `${snap.emptyButtons} button(s) without accessible name`, "Add aria-label to icon-only buttons so assistive tech announces them.", `<button type="button" aria-label="Close modal">×</button>`, 15);
  }
  if (!snap.hasMainLandmark) {
    addIssue("WCAG", "QUICK", "Missing <main> landmark", "Wrap the primary content area in a semantic <main> landmark.", `<main id="content">...</main>`, 10);
  }

  const schemas = snap.jsonLdTypes || [];
  if (schemas.length === 0) {
    addIssue(
      "SCHEMA", "MEDIUM", "No JSON-LD Structured Data found",
      "Add Organization / LocalBusiness JSON-LD to unlock rich results and AI search citations.",
      `<script type="application/ld+json">{"@context":"https://schema.org","@type":"LocalBusiness","name":"Your Business","url":"${snap.url || "https://yourdomain.com"}"}</script>`, 45
    );
  }
  if ((snap.invalidJsonLdCount || 0) > 0) {
    addIssue("SCHEMA", "CRITICAL", `${snap.invalidJsonLdCount} broken JSON-LD script(s)`, "Fix invalid JSON syntax inside <script type=\"application/ld+json\">.", `<!-- Validate JSON-LD with zero trailing commas or unescaped quotes -->`, 40);
  }

  const overall = Math.round(seoScore * 0.45 + a11yScore * 0.35 + schemaScore * 0.20);
  const sevOrder = { CRITICAL: 0, MEDIUM: 1, QUICK: 2 };
  issues.sort((a, b) => sevOrder[a.severity] - sevOrder[b.severity]);

  return {
    url: snap.url || "https://example.com",
    auditedAt: new Date().toISOString(),
    scores: { overall, seo: seoScore, wcag: a11yScore, schema: schemaScore },
    detectedSchemas: schemas,
    stats: {
      titleLen,
      descLen,
      h1Count: snap.h1Count || 0,
      imagesTotal: snap.imagesTotal || 0,
      imagesMissingAlt: snap.imagesMissingAlt || 0,
      linksTotal: snap.linksTotal || 0,
    },
    issues,
  };
}

export function extractSnapshotFromDocument(doc, urlOverride) {
  const title = doc.title || "";
  const metaDesc = doc.querySelector('meta[name="description"]')?.getAttribute("content") || "";
  const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute("href") || "";
  const ogTitle = doc.querySelector('meta[property="og:title"]')?.getAttribute("content") || "";
  const ogImage = doc.querySelector('meta[property="og:image"]')?.getAttribute("content") || "";
  const hasViewport = Boolean(doc.querySelector('meta[name="viewport"]'));
  const htmlLang = doc.documentElement?.getAttribute("lang") || "";
  const h1Count = doc.querySelectorAll("h1").length;
  const imgs = Array.from(doc.querySelectorAll("img"));
  const imagesMissingAlt = imgs.filter((img) => !img.hasAttribute("alt")).length;
  const inputs = Array.from(doc.querySelectorAll("input:not([type='hidden']):not([type='submit']):not([type='button']), select, textarea"));
  const inputsMissingLabel = inputs.filter((el) => {
    if (el.getAttribute("aria-label") || el.getAttribute("aria-labelledby")) return false;
    if (el.id && doc.querySelector(`label[for="${el.id}"]`)) return false;
    return !el.closest("label");
  }).length;
  const buttons = Array.from(doc.querySelectorAll("button"));
  const emptyButtons = buttons.filter((b) => !(b.textContent || "").trim() && !b.getAttribute("aria-label")).length;
  const hasMainLandmark = Boolean(doc.querySelector("main, [role='main']"));
  const linksTotal = doc.querySelectorAll("a[href]").length;

  const jsonLdTypes = [];
  let invalidJsonLdCount = 0;
  doc.querySelectorAll('script[type="application/ld+json"]').forEach((sc) => {
    try {
      const parsed = JSON.parse(sc.textContent || "{}");
      const items = Array.isArray(parsed) ? parsed : parsed["@graph"] ? parsed["@graph"] : [parsed];
      items.forEach((it) => { if (it && it["@type"]) jsonLdTypes.push(String(it["@type"])); });
    } catch { invalidJsonLdCount++; }
  });

  return {
    url: urlOverride || (doc.location ? doc.location.href : ""),
    title, metaDescription: metaDesc, canonical, ogTitle, ogImage, hasViewport, htmlLang,
    h1Count, imagesTotal: imgs.length, imagesMissingAlt, inputsMissingLabel, emptyButtons,
    hasMainLandmark, linksTotal, jsonLdTypes, invalidJsonLdCount,
  };
}

export function buildWhiteLabelReportHTML(result, agencyName = "Your Agency", brandColor = "#0d6e6e") {
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const rows = result.issues
    .map(
      (i) =>
        `<tr><td><strong>${esc(i.severity)}</strong></td><td>${esc(i.category)}</td><td><strong>${esc(i.title)}</strong><br><small>${esc(i.fix)}</small></td><td><code>${esc(i.codeFix || "")}</code></td></tr>`
    )
    .join("");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>SEO & WCAG Audit — ${esc(result.url)}</title>
<style>body{font-family:Inter,system-ui,sans-serif;color:#0f172a;max-width:960px;margin:32px auto;padding:0 20px}
.hdr{display:flex;justify-content:space-between;border-bottom:3px solid ${esc(brandColor)};padding-bottom:14px;margin-bottom:22px}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:24px}
.box{border:1px solid #cbd5e1;border-radius:10px;padding:14px;text-align:center}
.big{font-size:30px;font-weight:800;color:${esc(brandColor)}}
table{width:100%;border-collapse:collapse;font-size:12.5px}th,td{border-bottom:1px solid #e2e8f0;padding:9px;text-align:left;vertical-align:top}
code{background:#f1f5f9;padding:2px 5px;border-radius:4px;font-size:11px;display:block;white-space:pre-wrap}
</style></head><body>
<div class="hdr"><div><h1 style="margin:0;font-size:21px;color:${esc(brandColor)};">${esc(agencyName)} — Technical Audit Report</h1><div style="color:#475569;font-size:13px;">Target URL: ${esc(result.url)}</div></div><div style="font-size:12px;color:#475569;">${esc(result.auditedAt.slice(0, 10))}</div></div>
<div class="grid">
<div class="box"><div>Overall Score</div><div class="big">${result.scores.overall}/100</div></div>
<div class="box"><div>SEO On-Page</div><div class="big">${result.scores.seo}</div></div>
<div class="box"><div>WCAG 2.1</div><div class="big">${result.scores.wcag}</div></div>
<div class="box"><div>Schema JSON-LD</div><div class="big">${result.scores.schema}</div></div>
</div>
<table><thead><tr><th>Severity</th><th>Area</th><th>Finding & Impact</th><th>Copy-Paste Fix</th></tr></thead><tbody>${rows || '<tr><td colspan="4">Zero issues detected!</td></tr>'}</tbody></table>
<footer style="margin-top:28px;padding-top:14px;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;text-align:center;">
  Audited by <strong>AuditSnap</strong> — Free instant SEO &amp; WCAG auditor · <a href="https://auditsnap.pages.dev/" style="color:${esc(brandColor)};font-weight:700;text-decoration:none;">Run your free audit &rarr;</a>
</footer>
</body></html>`;
}

export function exportAuditCSV(result) {
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [["URL", "Severity", "Category", "Finding", "Recommended_Fix", "Code_Snippet"].map(esc).join(",")];
  for (const i of result.issues) {
    lines.push([result.url, i.severity, i.category, i.title, i.fix, i.codeFix || ""].map(esc).join(","));
  }
  return "\uFEFF" + lines.join("\r\n");
}

export const DEMO_SNAPSHOT = {
  url: "https://acmedentalclinic.com/services",
  title: "Home",
  metaDescription: "",
  canonical: "",
  ogTitle: "",
  ogImage: "",
  hasViewport: true,
  htmlLang: "",
  h1Count: 2,
  imagesTotal: 9,
  imagesMissingAlt: 4,
  inputsMissingLabel: 2,
  emptyButtons: 1,
  hasMainLandmark: false,
  linksTotal: 28,
  jsonLdTypes: [],
  invalidJsonLdCount: 0,
};

export const DEMO_CLEAN_SNAPSHOT = {
  url: "https://kretasoftware.com",
  title: "Kreta Software — Self-Hosted B2B Operational Suites",
  metaDescription: "Run your B2B operations on your own PC or server with unlimited users and predictable pricing. Try any suite free.",
  canonical: "https://kretasoftware.com",
  ogTitle: "Kreta Software",
  ogImage: "https://kretasoftware.com/og.png",
  hasViewport: true,
  htmlLang: "en",
  h1Count: 1,
  imagesTotal: 5,
  imagesMissingAlt: 0,
  inputsMissingLabel: 0,
  emptyButtons: 0,
  hasMainLandmark: true,
  linksTotal: 24,
  jsonLdTypes: ["Organization", "SoftwareApplication"],
  invalidJsonLdCount: 0,
};
