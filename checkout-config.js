/* Kreta Software — 1-Click Direct Checkout & 14-Day Micro-PyME Free Setup Config
 * Paste your live Mercado Pago (ARS) or Payhip (USD/Card) URLs below at any time.
 * When empty, buttons open an instant zero-friction 1-click activation modal (no broken mailto-only dead end).
 */
window.KRETA_CHECKOUT = {
  links: {
    instant_ars: "",  // Link pago único Mercado Pago ARS ($245.850 ARS)
    instant_usd: "",  // Link pago único USD ($149 USD)
    paychase_ars: "", // Alias a instant_ars ($245.850 ARS pago único)
    paychase_usd: "", // Alias a instant_usd ($149 USD pago único)
    std_ars: "",      // Link pago único Mercado Pago ARS ($493.350 ARS)
    std_usd: "",      // Link pago único USD ($299 USD)
    reg_ars: "",      // Link pago único Mercado Pago ARS ($740.850 ARS)
    reg_usd: "",      // Link pago único USD ($449 USD)
  },
  plans: {
    instant_ars:  { en: "Instant Tool — One-Time License (ARS · Mercado Pago)", es: "Herramienta Rápida — Pago Único (ARS · Mercado Pago)", price: "$245.850 ARS pago único ($149 USD)" },
    instant_usd:  { en: "Instant Tool — One-Time License (USD)", es: "Herramienta Rápida — Pago Único (USD)", price: "$149 USD one-time · $0/mo forever" },
    paychase_ars: { en: "Kreta PayChase — One-Time License (ARS · Mercado Pago)", es: "Kreta PayChase — Pago Único (ARS · Mercado Pago)", price: "$245.850 ARS pago único ($149 USD)" },
    paychase_usd: { en: "Kreta PayChase — One-Time License (USD)", es: "Kreta PayChase — Pago Único (USD)", price: "$149 USD one-time · $0/mo forever" },
    std_ars:      { en: "Industry Suite — One-Time License (ARS · Mercado Pago)", es: "Sistema por Rubro — Pago Único (ARS · Mercado Pago)", price: "$493.350 ARS pago único ($299 USD)" },
    std_usd:      { en: "Industry Suite — One-Time License (USD)", es: "Sistema por Rubro — Pago Único (USD)", price: "$299 USD one-time · $0/mo forever" },
    reg_ars:      { en: "Clinical/Legal/Multi-CUIT — One-Time License (ARS · Mercado Pago)", es: "Clínico/Legal/Estudio — Pago Único (ARS · Mercado Pago)", price: "$740.850 ARS pago único ($449 USD)" },
    reg_usd:      { en: "Clinical/Legal/Multi-CUIT — One-Time License (USD)", es: "Clínico/Legal/Estudio — Pago Único (USD)", price: "$449 USD one-time · $0/mo forever" },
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
