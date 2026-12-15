/* Scam Shield external tools — 1.0.0-dev.2 */
(() => {
  'use strict';
  function hostname(value) {
    const s = value.trim();
    if (!s || s.length > 8192 || /[\s\\\u0000-\u001f\u007f]/u.test(s)) return '';
    try {
      const u = new URL(/^https?:\/\//i.test(s) ? s : 'https://' + s);
      if (!['http:', 'https:'].includes(u.protocol) || u.username || u.password || !u.hostname.includes('.') || !u.hostname) return '';
      return u.hostname;
    } catch { return ''; }
  }
  function init() {
    const $ = id => document.getElementById(id);
    const input = $('investigationInput'), button = $('copyHost'), output = $('externalHost'), status = $('externalStatus');
    if (!input || !button || !output || !status) return;
    const review = $('hostReview');
    let revision = 0, lastInput = null;
    function show(key) {
      status.dataset.i18n = key;
      status.textContent = globalThis.ScamShieldInvestigationI18n?.translate(key, document.documentElement.lang) || ({hostCopied:'Hostname copied.',hostManual:'Copy the displayed hostname manually.'}[key]);
      status.hidden = false;
    }
    function refresh() {
      const host = hostname(input.value);
      if (lastInput !== input.value) { lastInput = input.value; review.checked = false; revision++; status.hidden = true; }
      if (output.textContent !== host) { revision++; status.hidden = true; delete status.dataset.i18n; output.textContent = host; }
      review.disabled = !host;
      button.disabled = !host || !review.checked;
      $('externalOffline').hidden = navigator.onLine !== false;
      let country = 'AU';
      try { if (localStorage.getItem('scamShieldCountry') === 'MY') country = 'MY'; } catch {}
      $('resourceAU').hidden = country !== 'AU';
      $('resourceMY').hidden = country !== 'MY';
      $('resourceAUDescription').hidden = country !== 'AU';
      $('resourceMYDescription').hidden = country !== 'MY';
    }
    button.addEventListener('click', async () => {
      const host = hostname(input.value), r = revision;
      if (!host || !review.checked || button.disabled) return;
      try { await navigator.clipboard.writeText(host); if (r === revision) show('hostCopied'); }
      catch { if (r === revision) show('hostManual'); }
    });
    review.addEventListener('change', refresh);
    input.addEventListener('input', () => { review.checked = false; refresh(); });
    new MutationObserver(() => { review.checked = false; revision++; refresh(); }).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
    // The existing controller also changes input programmatically after paste/clear.
    const observer = new MutationObserver(refresh);
    observer.observe($('inputStatus'), {childList:true,subtree:true,attributes:true});
    window.addEventListener('online', refresh);
    window.addEventListener('offline', refresh);
    window.addEventListener('pageshow', refresh);
    window.addEventListener('pagehide', () => { revision++; review.checked = false; output.textContent = ''; status.hidden = true; button.disabled = true; });
    refresh();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true}); else init();
})();
