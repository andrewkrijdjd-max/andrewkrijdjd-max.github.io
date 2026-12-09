/**
 * Kreta Shared License Engine (ARS Mercado Pago + USD Lemon Squeezy)
 * Deterministic offline license format: KRETA-<PROD>-<PLAN>-<YYMM>-<HEX6>
 * Example valid demo/pro key: KRETA-ARCA-PYME-2712-A4F9C2
 */

export const LICENSE_PRODUCTS = {
  ARCA: { name: "Kreta ARCA-Concilia", plans: ["PYME", "ESTUDIO"] },
  VP: { name: "Kreta VaultParse", plans: ["PRO", "ANUAL"] },
  AS: { name: "Kreta AuditSnap", plans: ["PRO", "ANUAL"] },
};

const SALT = "KRETA-2026-AR-GLOBAL-V1";

export function computeChecksum(prefix) {
  // Fast deterministic 24-bit FNV-1a hex checksum (works identically in Browser & Node)
  let h = 0x811c9dc5;
  const input = `${SALT}:${prefix.toUpperCase()}`;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).toUpperCase().padStart(8, "0").slice(0, 6);
}

export function generateLicenseKey(productCode, planCode, yymm = "2712") {
  const prod = String(productCode || "").toUpperCase();
  const plan = String(planCode || "").toUpperCase();
  const base = `KRETA-${prod}-${plan}-${yymm}`;
  return `${base}-${computeChecksum(base)}`;
}

export function validateLicenseKey(rawKey, expectedProduct) {
  const key = String(rawKey || "").trim().toUpperCase();
  const parts = key.split("-");
  if (parts.length !== 5 || parts[0] !== "KRETA") {
    return { valid: false, reason: "Formato inválido (esperado: KRETA-PROD-PLAN-AAMM-XXXXXX)" };
  }
  const [, prod, plan, yymm, sig] = parts;
  if (expectedProduct && prod !== expectedProduct.toUpperCase()) {
    return { valid: false, reason: `Esta clave corresponde a ${prod}, no a ${expectedProduct}` };
  }
  const meta = LICENSE_PRODUCTS[prod];
  if (!meta || !meta.plans.includes(plan)) {
    return { valid: false, reason: "Plan o producto desconocido" };
  }
  if (!/^\d{4}$/.test(yymm)) {
    return { valid: false, reason: "Vigencia inválida" };
  }
  const expectedSig = computeChecksum(`KRETA-${prod}-${plan}-${yymm}`);
  if (sig !== expectedSig) {
    return { valid: false, reason: "Clave incorrecta o alterada" };
  }
  const year = 2000 + parseInt(yymm.slice(0, 2), 10);
  const month = parseInt(yymm.slice(2, 4), 10);
  const now = new Date();
  const exp = new Date(year, month, 0, 23, 59, 59);
  if (exp < now) {
    return { valid: false, reason: `Suscripción vencida (${month}/${year})` };
  }
  return { valid: true, product: prod, plan, expiresAt: `${String(month).padStart(2, "0")}/${year}` };
}

export function getStoredLicense(productCode) {
  if (typeof localStorage === "undefined") return null;
  const raw = localStorage.getItem(`kreta_license_${productCode.toUpperCase()}`);
  if (!raw) return null;
  const res = validateLicenseKey(raw, productCode);
  return res.valid ? { ...res, key: raw } : null;
}

export function saveLicense(productCode, rawKey) {
  const res = validateLicenseKey(rawKey, productCode);
  if (res.valid && typeof localStorage !== "undefined") {
    localStorage.setItem(`kreta_license_${productCode.toUpperCase()}`, rawKey.trim().toUpperCase());
  }
  return res;
}
