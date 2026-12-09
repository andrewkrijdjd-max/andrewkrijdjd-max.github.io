import test from "node:test";
import assert from "node:assert/strict";
import {
  parseDocumentText,
  exportRowsToCSV,
  exportRowsToExcelXML,
  DEMO_DOCUMENTS,
} from "../parser.js";

test("parseDocumentText extracts Argentine ARS invoice fields accurately", () => {
  const r = parseDocumentText(DEMO_DOCUMENTS[0].text, DEMO_DOCUMENTS[0].name);
  assert.equal(r.vendor, "Distribuidora Sur SRL");
  assert.equal(r.currency, "ARS");
  assert.equal(r.taxId, "30-71548892-4");
  assert.equal(r.subtotal, 185000);
  assert.equal(r.tax, 38850);
  assert.equal(r.total, 223850);
  assert.ok(r.confidence >= 85);
});

test("parseDocumentText extracts US USD and UK GBP invoices accurately", () => {
  const us = parseDocumentText(DEMO_DOCUMENTS[3].text, DEMO_DOCUMENTS[3].name);
  assert.equal(us.currency, "USD");
  assert.equal(us.total, 1339.2);
  assert.equal(us.tax, 99.2);

  const uk = parseDocumentText(DEMO_DOCUMENTS[5].text, DEMO_DOCUMENTS[5].name);
  assert.equal(uk.currency, "GBP");
  assert.equal(uk.total, 384);
});

test("exportRowsToCSV and exportRowsToExcelXML generate valid outputs", () => {
  const rows = DEMO_DOCUMENTS.map((d) => parseDocumentText(d.text, d.name));
  const csv = exportRowsToCSV(rows);
  assert.ok(csv.startsWith("\uFEFF"));
  assert.ok(csv.includes("Distribuidora Sur SRL"));
  assert.ok(csv.includes("Acme Metal Fabrication LLC"));

  const xls = exportRowsToExcelXML(rows);
  assert.ok(xls.includes("VaultParse_Export"));
  assert.ok(xls.includes("<Data ss:Type=\"Number\">223850</Data>"));
});
