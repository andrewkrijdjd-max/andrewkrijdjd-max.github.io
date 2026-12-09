/* Kreta Software v14 — Persistent Global Language Switcher (ES | EN) */
(function () {
  'use strict';
  const KEY = 'kreta_site_lang';
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  let lang = (urlLang === 'es' || urlLang === 'en')
    ? urlLang
    : (localStorage.getItem(KEY) || (navigator.language && navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'));

  function applyLang(next) {
    lang = next === 'es' ? 'es' : 'en';
    try { localStorage.setItem(KEY, lang); } catch (_) {}
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-en]').forEach((el) => {
      const val = el.getAttribute('data-' + lang);
      if (val !== null) {
        if (el.hasAttribute('data-html')) el.innerHTML = val;
        else el.textContent = val;
      }
    });
    document.querySelectorAll('[data-ph-en]').forEach((el) => {
      const val = el.getAttribute('data-ph-' + lang);
      if (val !== null) el.placeholder = val;
    });
    const btn = document.getElementById('btn-lang');
    if (btn) btn.textContent = lang === 'en' ? 'ES' : 'EN';
    window.dispatchEvent(new CustomEvent('kreta:lang', { detail: { lang } }));
  }

  window.KretaLang = {
    get: () => lang,
    set: applyLang,
    toggle: () => applyLang(lang === 'en' ? 'es' : 'en'),
  };

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btn-lang');
    if (btn) btn.addEventListener('click', () => window.KretaLang.toggle());
    applyLang(lang);
  });
})();
