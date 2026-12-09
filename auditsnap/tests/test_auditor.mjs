import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  evaluatePageSnapshot,
  buildWhiteLabelReportHTML,
  exportAuditCSV,
  DEMO_SNAPSHOT,
} from "../auditor.js";

test("evaluatePageSnapshot detects SEO, WCAG, and Schema issues accurately", () => {
  const res = evaluatePageSnapshot(DEMO_SNAPSHOT);
  assert.ok(res.scores.overall < 60);
  assert.ok(res.issues.some((i) => i.category === "SEO" && i.title.includes("meta description")));
  assert.ok(res.issues.some((i) => i.category === "WCAG" && i.title.includes("missing alt")));
  assert.ok(res.issues.some((i) => i.category === "SCHEMA"));
});

test("evaluatePageSnapshot scores a clean compliant page 100/100", () => {
  const res = evaluatePageSnapshot({
    url: "https://kretasoftware.com",
    title: "Kreta Software — Self-Hosted B2B Operational Suites",
    metaDescription: "Run your B2B operations on your own PC or server with unlimited users and predictable pricing. Try any of our 21 operational suites free.",
    canonical: "https://kretasoftware.com",
    ogTitle: "Kreta Software",
    ogImage: "https://kretasoftware.com/og.png",
    hasViewport: true,
    htmlLang: "en",
    h1Count: 1,
    imagesTotal: 3,
    imagesMissingAlt: 0,
    inputsMissingLabel: 0,
    emptyButtons: 0,
    hasMainLandmark: true,
    linksTotal: 15,
    jsonLdTypes: ["Organization", "SoftwareApplication"],
    invalidJsonLdCount: 0,
  });
  assert.equal(res.scores.overall, 100);
  assert.equal(res.issues.length, 0);
});

test("white-label report and CSV export contain agency name and findings", () => {
  const res = evaluatePageSnapshot(DEMO_SNAPSHOT);
  const html = buildWhiteLabelReportHTML(res, "Cordoba SEO Lab");
  assert.ok(html.includes("Cordoba SEO Lab"));
  assert.ok(html.includes("acmedentalclinic.com"));

  const csv = exportAuditCSV(res);
  assert.ok(csv.startsWith("\uFEFF"));
  assert.ok(csv.includes("CRITICAL"));
});

test("Chrome manifest.json is valid Manifest V3 with minimal permissions", () => {
  const manifestPath = path.resolve("Productos_Alta_Demanda_2026/auditsnap_chrome/manifest.json");
  const m = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
  assert.equal(m.manifest_version, 3);
  assert.deepEqual(m.permissions, ["activeTab", "scripting", "storage"]);
  assert.equal(m.action.default_popup, "popup.html");
});
