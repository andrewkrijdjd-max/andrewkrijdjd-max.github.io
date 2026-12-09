import test from "node:test";
import assert from "node:assert/strict";
import {
  parseNumberAR,
  parseCSV,
  normalizeArcaRows,
  normalizeMercadoPagoRows,
  parseSupplierInvoiceText,
  reconcileOperations,
  exportReconciliationCSV,
  DEMO_ARCA_CSV,
  DEMO_MP_CSV,
  DEMO_SUPPLIER_INVOICES,
} from "../engine.js";
import { generateLicenseKey, validateLicenseKey } from "../../shared/license_engine.js";

test("parseNumberAR handles Argentine and US decimal formats cleanly", () => {
  assert.equal(parseNumberAR("123.456,78"), 123456.78);
  assert.equal(parseNumberAR("$ -9.150,50"), -9150.5);
  assert.equal(parseNumberAR("1,250.25"), 1250.25);
});

test("reconcileOperations matches ARCA vs MP, detects unbilled MP cobros and high SIRCUPA", () => {
  const arca = normalizeArcaRows(parseCSV(DEMO_ARCA_CSV));
  const mp = normalizeMercadoPagoRows(parseCSV(DEMO_MP_CSV));
  const report = reconcileOperations(arca, mp, DEMO_SUPPLIER_INVOICES, { isPro: true });

  assert.equal(report.kpis.conciliadosCount, 5);
  assert.equal(report.kpis.sinFacturaCount, 1); // MP-9841499 ($96,500)
  assert.equal(report.kpis.sinCobroCount, 1); // Factura $310,000
  assert.ok(report.alertas.some((a) => a.tipo.includes("Sin Factura") || a.tipo.includes("sin Factura")));
  assert.ok(report.alertas.some((a) => a.tipo.includes("SIRCUPA")));
  assert.ok(report.kpis.totalRetenciones > 50000);
});

test("exportReconciliationCSV produces valid UTF-8 BOM semicolon CSV for Excel AR", () => {
  const arca = normalizeArcaRows(parseCSV(DEMO_ARCA_CSV));
  const mp = normalizeMercadoPagoRows(parseCSV(DEMO_MP_CSV));
  const csv = exportReconciliationCSV(reconcileOperations(arca, mp, DEMO_SUPPLIER_INVOICES, { isPro: true }));
  assert.ok(csv.startsWith("\uFEFF"));
  assert.ok(csv.includes("SIN_FACTURA_ARCA"));
  assert.ok(csv.includes("COMPRA_PROVEEDOR"));
});

test("parseSupplierInvoiceText extracts CUIT, IVA, percepciones, and total", () => {
  const inv = parseSupplierInvoiceText(
    "FACTURA A 0004-00018842 Fecha: 04/12/2026 CUIT: 30-71543210-9 IVA 21%: $ 37.800,00 Percepción IIBB: $ 5.400,00 Importe Total: $ 223.200,00",
    "test.pdf"
  );
  assert.equal(inv.cuit, "30715432109");
  assert.equal(inv.iva, 37800);
  assert.equal(inv.percepciones, 5400);
  assert.equal(inv.total, 223200);
});

test("shared license engine generates and validates product-scoped keys", () => {
  const key = generateLicenseKey("ARCA", "PYME", "2812");
  assert.equal(validateLicenseKey(key, "ARCA").valid, true);
  assert.equal(validateLicenseKey(key, "VP").valid, false);
  assert.equal(validateLicenseKey("KRETA-ARCA-PYME-2812-000000", "ARCA").valid, false);
});
