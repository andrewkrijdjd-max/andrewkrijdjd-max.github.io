/* Kreta Software — 1-Click Direct Checkout & 14-Day Micro-PyME Free Setup Config
 * Paste your live Mercado Pago (ARS) or Payhip (USD/Card) URLs below at any time.
 * When empty, buttons open an instant zero-friction 1-click activation modal (no broken mailto-only dead end).
 */
window.KRETA_CHECKOUT = {
  links: {
    instant_ars: "",  // Link suscripción Mercado Pago ARS ($16.500/mes · $148.500/año)
    instant_usd: "",  // Link Lemon Squeezy USD ($9.99/mo · $89.90/yr)
    paychase_ars: "", // Alias a instant_ars ($16.500 ARS/mes)
    paychase_usd: "", // Alias a instant_usd ($9.99/mo)
    std_ars: "",      // Link suscripción Mercado Pago ARS ($32.990/mes · $296.900/año)
    std_usd: "",      // Link Lemon Squeezy USD ($19.99/mo · $179.90/yr)
    reg_ars: "",      // Link suscripción Mercado Pago ARS ($49.500/mes · $445.500/año)
    reg_usd: "",      // Link Lemon Squeezy USD ($29.99/mo · $269.90/yr)
  },
  plans: {
    instant_ars:  { en: "Instant Tool (ARS · Mercado Pago)", es: "Herramienta Rápida (ARS · Mercado Pago)", price: "$16.500 ARS/mes · Anual $148.500 ARS (-25%)" },
    instant_usd:  { en: "Instant Tool (USD · Card / Lemon Squeezy)", es: "Herramienta Rápida (USD · Tarjeta)", price: "$9.99/mo · Annual $89.90/yr (-25%)" },
    paychase_ars: { en: "Kreta PayChase (ARS · Mercado Pago)", es: "Kreta PayChase (ARS · Mercado Pago)", price: "$16.500 ARS/mes · Anual $148.500 ARS (-25%)" },
    paychase_usd: { en: "Kreta PayChase (USD · Card / Lemon Squeezy)", es: "Kreta PayChase (USD · Tarjeta)", price: "$9.99/mo · Annual $89.90/yr (-25%)" },
    std_ars:      { en: "Industry Suite (ARS · Mercado Pago)", es: "Sistema por Rubro (ARS · Mercado Pago)", price: "$32.990 ARS/mes · Anual $296.900 ARS (-25%)" },
    std_usd:      { en: "Industry Suite (USD · Card / Lemon Squeezy)", es: "Sistema por Rubro (USD · Tarjeta)", price: "$19.99/mo · Annual $179.90/yr (-25%)" },
    reg_ars:      { en: "Clinical/Legal/Multi-CUIT (ARS · Mercado Pago)", es: "Clínico/Legal/Estudio (ARS · Mercado Pago)", price: "$49.500 ARS/mes · Anual $445.500 ARS (-25%)" },
    reg_usd:      { en: "Clinical/Legal/Multi-CUIT (USD · Card / Lemon Squeezy)", es: "Clínico/Legal/Estudio (USD · Tarjeta)", price: "$29.99/mo · Annual $269.90/yr (-25%)" },
  },
  open: function (planKey) {
    var url = (this.links && this.links[planKey]) || "";
    if (url && /^https:\/\//i.test(url)) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    var lang = (document.documentElement.lang || "en").toLowerCase().startsWith("es") ? "es" : "en";
    var plan = (this.plans && this.plans[planKey]) || { en: "Kreta Software", es: "Kreta Software", price: "" };
    this._renderModal(planKey, plan[lang], plan.price, lang);
  },
  _renderModal: function (planKey, label, price, lang) {
    var old = document.getElementById("kreta-checkout-modal");
    if (old) old.remove();
    var isEs = lang === "es";
    var wrap = document.createElement("div");
    wrap.id = "kreta-checkout-modal";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.68);display:flex;align-items:center;justify-content:center;padding:16px";

    var card = document.createElement("div");
    card.style.cssText = "background:#fff;color:#0F172A;max-width:460px;width:100%;border-radius:16px;padding:24px;box-shadow:0 24px 60px rgba(15,23,42,.35);font-family:Inter,system-ui,sans-serif";

    var h = document.createElement("h3");
    h.style.cssText = "margin:0 0 6px;font-size:19px;font-weight:800";
    h.textContent = isEs ? "Activar " + label : "Activate " + label;

    var sub = document.createElement("p");
    sub.style.cssText = "margin:0 0 14px;font-size:13.5px;color:#475569;line-height:1.45";
    sub.textContent = isEs
      ? "Garantía 14 días gratis con 5 datos reales de tu negocio (" + price + "). Sin tarjeta para probar: dejá tu negocio y te enviamos el instalador + link de pago directo hoy mismo."
      : "14-day free live setup with 5 real records from your business (" + price + "). Zero card required to test: enter your business name and we'll send your installer + payment link today.";

    var inBiz = document.createElement("input");
    inBiz.placeholder = isEs ? "Nombre de tu negocio (ej. Consultorio Dra. Gómez)" : "Your business name (e.g. Oak St Dental)";
    inBiz.style.cssText = "width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #CBD5E1;border-radius:10px;font-size:14px;margin-bottom:10px";

    var inMode = document.createElement("select");
    inMode.style.cssText = "width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #CBD5E1;border-radius:10px;font-size:14px;margin-bottom:14px;background:#fff";
    var opts = isEs
      ? ["Quiero 14 días gratis primero (sin cargo)", "Quiero link directo de Mercado Pago / CVU (ARS)", "Quiero link de pago en USD (Tarjeta / PayPal / USDC)"]
      : ["Start 14-Day Free Setup First ($0 upfront)", "Send Direct USD Payment Link (Card / PayPal / USDC)", "Pay in ARS via Mercado Pago / CVU"];
    opts.forEach(function (t) {
      var o = document.createElement("option");
      o.value = t;
      o.textContent = t;
      inMode.appendChild(o);
    });

    var row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;flex-wrap:wrap";

    var btnMail = document.createElement("button");
    btnMail.type = "button";
    btnMail.style.cssText = "flex:1;padding:11px 14px;border:none;border-radius:10px;background:#059669;color:#fff;font-weight:700;font-size:14px;cursor:pointer";
    btnMail.textContent = isEs ? "Enviar solicitud en 1 clic →" : "Send 1-Click Activation →";

    var btnCopy = document.createElement("button");
    btnCopy.type = "button";
    btnCopy.style.cssText = "padding:11px 14px;border:1px solid #CBD5E1;border-radius:10px;background:#F8FAFC;color:#0F172A;font-weight:600;font-size:13px;cursor:pointer";
    btnCopy.textContent = isEs ? "Copiar texto" : "Copy text";

    var btnClose = document.createElement("button");
    btnClose.type = "button";
    btnClose.style.cssText = "margin-top:10px;width:100%;padding:8px;border:none;background:transparent;color:#64748B;font-size:13px;cursor:pointer";
    btnClose.textContent = isEs ? "Cerrar" : "Close";

    function buildMsg() {
      var biz = (inBiz.value || "").trim() || (isEs ? "Mi Negocio" : "My Business");
      var subj = (isEs ? "Activar " : "Activate ") + label + " — " + biz;
      var body = isEs
        ? "Hola Andrés,\n\nQuiero avanzar con " + label + " (" + price + ") para " + biz + ".\nModalidad: " + inMode.value + ".\n\nAvisame los próximos pasos o pasame el link directo."
        : "Hi Andres,\n\nI'd like to activate " + label + " (" + price + ") for " + biz + ".\nOption: " + inMode.value + ".\n\nPlease send the next steps or direct checkout link.";
      return { subj: subj, body: body };
    }

    btnMail.onclick = function () {
      var m = buildMsg();
      window.location.href = "mailto:hello@kretasoftware.com?subject=" + encodeURIComponent(m.subj) + "&body=" + encodeURIComponent(m.body);
    };
    btnCopy.onclick = function () {
      var m = buildMsg();
      var full = "To: hello@kretasoftware.com\nSubject: " + m.subj + "\n\n" + m.body;
      if (navigator.clipboard) navigator.clipboard.writeText(full).catch(function () {});
      btnCopy.textContent = isEs ? "¡Copiado! Pegalo en tu mail" : "Copied! Paste in email";
    };
    btnClose.onclick = function () { wrap.remove(); };
    wrap.onclick = function (e) { if (e.target === wrap) wrap.remove(); };

    row.appendChild(btnMail);
    row.appendChild(btnCopy);
    card.appendChild(h);
    card.appendChild(sub);
    card.appendChild(inBiz);
    card.appendChild(inMode);
    card.appendChild(row);
    card.appendChild(btnClose);
    wrap.appendChild(card);
    document.body.appendChild(wrap);
    inBiz.focus();
  }
};
