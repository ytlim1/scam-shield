/* Scam Shield external tools — 1.0.0-dev.1 */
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
    let revision = 0;
    function show(key) {
      status.dataset.i18n = key;
      status.textContent = globalThis.ScamShieldInvestigationI18n?.translate(key, document.documentElement.lang) || ({hostCopied:'Hostname copied.',hostManual:'Copy the displayed hostname manually.'}[key]);
      status.hidden = false;
    }
    function refresh() {
      const host = hostname(input.value);
      if (output.textContent !== host) { revision++; status.hidden = true; delete status.dataset.i18n; output.textContent = host; }
      button.disabled = !host;
      $('externalOffline').hidden = navigator.onLine !== false;
      let country = 'AU';
      try { if (localStorage.getItem('scamShieldCountry') === 'MY') country = 'MY'; } catch {}
      $('resourceAU').hidden = country !== 'AU';
      $('resourceMY').hidden = country !== 'MY';
    }
    button.addEventListener('click', async () => {
      const host = hostname(input.value), r = revision;
      if (!host) return;
      try { await navigator.clipboard.writeText(host); if (r === revision) show('hostCopied'); }
      catch { if (r === revision) show('hostManual'); }
    });
    input.addEventListener('input', refresh);
    // The existing controller also changes input programmatically after paste/clear.
    const observer = new MutationObserver(refresh);
    observer.observe($('inputStatus'), {childList:true,subtree:true,attributes:true});
    window.addEventListener('online', refresh);
    window.addEventListener('offline', refresh);
    window.addEventListener('pageshow', refresh);
    window.addEventListener('pagehide', () => { revision++; output.textContent = ''; status.hidden = true; button.disabled = true; });
    refresh();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true}); else init();
})();
