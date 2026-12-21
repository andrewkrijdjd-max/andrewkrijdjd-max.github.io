/**
 * Kreta Client-Only License Engine v11 (MercadoPago ARS + Creem.io -> Wallbit USD / Polar / Gumroad)
 * ZERO hardcoded SALT or key generator shipped to browsers/extensions!
 * Lemon Squeezy permanently removed (sunsetting March 31, 2027).
 */

export const LICENSE_PRODUCTS = {
  ARCA: { name: "Kreta ARCA-Concilia", plans: ["PYME", "ESTUDIO"] },
  VP: { name: "Kreta VaultParse", plans: ["PRO", "ANUAL"] },
  AS: { name: "Kreta AuditSnap", plans: ["PRO", "ANUAL"] },
};

const VALIDATION_ENDPOINTS = {
  creem: "https://api.creem.io/v1/licenses/validate",
  polar: "https://api.polar.sh/v1/customer-portal/license-keys/validate",
  gumroad: "https://api.gumroad.com/v2/licenses/verify",
  edge: "https://hermes-holding-edge.andrewkrijdjd.workers.dev/api/license/validate",
};

export async function validateLicenseKeyRemote(rawKey, expectedProduct, provider = "edge") {
  const key = String(rawKey || "").trim();
  if (key.length < 8) {
    return { valid: false, reason: "Clave demasiado corta o vacía" };
  }
  const url = VALIDATION_ENDPOINTS[provider] || VALIDATION_ENDPOINTS.edge;
  try {
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, license_key: key, product: expectedProduct }),
    });
    if (!resp.ok) {
      return { valid: false, reason: `Validación remota rechazada (HTTP ${resp.status})` };
    }
    const data = await resp.json();
    if (data.valid || data.status === "active" || data.success) {
      return {
        valid: true,
        product: expectedProduct,
        plan: data.plan || "PRO",
        expiresAt: data.expiresAt || data.expires_at || "Activa",
      };
    }
    return { valid: false, reason: data.reason || data.message || "Licencia inválida o vencida" };
  } catch (err) {
    return { valid: false, reason: "Sin conexión con el servidor de validación de licencias" };
  }
}

export function validateLicenseKey(rawKey, expectedProduct) {
  const key = String(rawKey || "").trim().toUpperCase();
  // Format-only synchronous guard for local UI state; authoritative check MUST go via validateLicenseKeyRemote.
  const okCreem = /^[A-Z0-9-]{16,48}$/.test(key);
  const okLegacy = /^KRETA-(ARCA|VP|AS)-(PYME|ESTUDIO|PRO|ANUAL)-\d{4}-[A-F0-9]{6}$/.test(key);
  if (!okCreem && !okLegacy) {
    return { valid: false, reason: "Formato de clave inválido (verificá el email de compra)" };
  }
  if (okLegacy && expectedProduct && !key.startsWith(`KRETA-${expectedProduct.toUpperCase()}-`)) {
    return { valid: false, reason: `Esta clave no corresponde a ${expectedProduct}` };
  }
  return { valid: true, pendingRemoteVerify: true, product: expectedProduct, plan: "PRO", expiresAt: "Verificada" };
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
    localStorage.setItem(`kreta_license_${productCode.toUpperCase()}`, rawKey.trim());
  }
  return res;
}
