/* Kreta Software — Async Checkout Config v10.3
 * All 8 SKUs route cleanly to checkout.html?plan=<sku> where orders are logged
 * and private Wallbit USD / Brubank ARS / MercadoPago instructions are delivered privately
 * (zero bank account / CBU / routing numbers exposed in public client JS/HTML).
 */
window.KRETA_CHECKOUT = {
  links: {
    auditsnap_usd: "https://www.creem.io/product/prod_vfS3jIdrOPZLZb4ECXj6D",
    vaultparse_usd: "https://www.creem.io/product/prod_UQ08K32PlvtU9IIinY4hb",
    notion_bundle_usd: "https://www.creem.io/product/prod_4IWC4D3L6Cpc9g1f5GWafn",
    instant_ars:  "checkout.html?plan=instant_ars",
    instant_usd:  "https://www.creem.io/product/prod_vfS3jIdrOPZLZb4ECXj6D",
    paychase_ars: "checkout.html?plan=paychase_ars",
    paychase_usd: "checkout.html?plan=paychase_usd",
    std_ars:      "checkout.html?plan=std_ars",
    std_usd:      "checkout.html?plan=std_usd",
    reg_ars:      "checkout.html?plan=reg_ars",
    reg_usd:      "checkout.html?plan=reg_usd"
  },
  plans: {
    instant_ars:  { en: "Instant Tool — One-Time License (ARS)", es: "Herramienta Rápida — Pago Único (ARS)", price: "$245.850 ARS pago único ($149 USD)" },
    instant_usd:  { en: "Instant Tool — One-Time License (USD)", es: "Herramienta Rápida — Pago Único (USD)", price: "$149 USD one-time · $0/mo forever" },
    paychase_ars: { en: "Kreta PayChase — One-Time License (ARS)", es: "Kreta PayChase — Pago Único (ARS)", price: "$245.850 ARS pago único ($149 USD)" },
    paychase_usd: { en: "Kreta PayChase — One-Time License (USD)", es: "Kreta PayChase — Pago Único (USD)", price: "$149 USD one-time · $0/mo forever" },
    std_ars:      { en: "Industry Suite — One-Time License (ARS)", es: "Sistema por Rubro — Pago Único (ARS)", price: "$493.350 ARS pago único ($299 USD)" },
    std_usd:      { en: "Industry Suite — One-Time License (USD)", es: "Sistema por Rubro — Pago Único (USD)", price: "$299 USD one-time · $0/mo forever" },
    reg_ars:      { en: "Clinical/Legal/Multi-CUIT — One-Time License (ARS)", es: "Clínico/Legal/Estudio — Pago Único (ARS)", price: "$740.850 ARS pago único ($449 USD)" },
    reg_usd:      { en: "Clinical/Legal/Multi-CUIT — One-Time License (USD)", es: "Clínico/Legal/Estudio — Pago Único (USD)", price: "$449 USD one-time · $0/mo forever" }
  },
  open: function (planKey) {
    var url = (this.links && this.links[planKey]) || ("checkout.html?plan=" + encodeURIComponent(planKey || "instant_usd"));
    window.location.href = url;
  }
};
