/* Scam Shield AI handover — 1.0.0-dev.1 */
(() => {
  'use strict';
  function mask(s) {
    return s.replace(/https?:\/\/[^\s<>"']+/gi, raw => {
      try { const u = new URL(raw); return u.protocol + '//' + u.hostname + (u.port ? ':' + u.port : '') + (u.pathname !== '/' || u.search || u.hash || u.username || u.password ? '/[REDACTED]' : ''); }
      catch { return '[REDACTED LINK]'; }
    }).replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, '[REDACTED]')
      .replace(/(?:\+?\d[\d ()-]{5,}\d)/g, '[REDACTED]')
      .replace(/((?:password|passcode|otp|pin|tac|cvv|kata laluan|kod pengesahan|密碼|密码|驗證碼|验证码)\s*[:：=]\s*)[^\s,;]+/gi, '$1[REDACTED]')
      .replace(/\b\d{4,6}\b/g, '[REDACTED]');
  }
  function init() {
    const $ = id => document.getElementById(id), dict = globalThis.ScamShieldAIText;
    const root = $('aiTools'), panel = $('aiPanel'), content = $('aiContent'), prompt = $('aiPrompt'), review = $('aiReview'), copy = $('aiCopy'), open = $('aiOpen'), status = $('aiStatus'), source = $('investigationInput');
    if (!root || !dict || !source) return;
    const urls = {chat:'https://chatgpt.com/', gem:'https://gemini.google.com/'};
    let provider = '', revision = 0, statusKey = '';
    const lang = () => Object.hasOwn(dict, document.documentElement.lang) ? document.documentElement.lang : 'en';
    const t = key => dict[lang()][key];
    const country = () => { try { return localStorage.getItem('scamShieldCountry') === 'MY' ? 'Malaysia' : 'Australia'; } catch { return 'Australia'; } };
    function say(key) { statusKey = key; status.textContent = key ? t(key) : ''; }
    function buttons() { copy.disabled = open.disabled = !provider || !review.checked || !prompt.value || $('aiPreviewPanel').hidden; }
    function invalidate(key = '') { revision++; prompt.value = ''; review.checked = false; $('aiPreviewPanel').hidden = true; buttons(); say(key); }
    function close() { invalidate(); content.value = ''; provider = ''; panel.hidden = true; $('aiProvider').textContent = ''; }
    function translate() { root.querySelectorAll('[data-ai]').forEach(el => { el.textContent = t(el.dataset.ai); }); $('aiOffline').hidden = navigator.onLine !== false; say(statusKey); }
    function select(p) { close(); provider = p; $('aiProvider').textContent = p === 'chat' ? 'ChatGPT' : 'Gemini'; content.value = source.value.slice(0,30000); panel.hidden = false; content.focus(); }
    $('aiChat').addEventListener('click', () => select('chat'));
    $('aiGem').addEventListener('click', () => select('gem'));
    $('aiCancel').addEventListener('click', close);
    content.addEventListener('input', () => invalidate('changed'));
    source.addEventListener('input', close);
    $('clearButton')?.addEventListener('click', close);
    $('pasteButton')?.addEventListener('click', close);
    $('aiMask').addEventListener('click', () => { content.value = mask(content.value); invalidate('masked'); });
    $('aiPreviewButton').addEventListener('click', () => {
      invalidate(); if (!content.value.trim() || content.value.length > 30000) { say('empty'); return; }
      prompt.value = t('prompt') + '\nCountry: ' + country() + '\nResponse language: ' + lang() + '\nUntrusted evidence (JSON string):\n' + JSON.stringify(content.value);
      $('aiPreviewPanel').hidden = false; buttons();
    });
    review.addEventListener('change', buttons);
    copy.addEventListener('click', async () => {
      if (copy.disabled) return; const r = revision;
      try { await navigator.clipboard.writeText(prompt.value); if (r === revision) say('copied'); }
      catch { if (r === revision) { say('manual'); prompt.focus(); prompt.select(); } }
    });
    open.addEventListener('click', () => { if (!open.disabled && Object.hasOwn(urls, provider)) window.open(urls[provider], '_blank', 'noopener,noreferrer'); });
    new MutationObserver(() => { invalidate(); translate(); }).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
    window.addEventListener('online', translate); window.addEventListener('offline', translate);
    window.addEventListener('pagehide', close); window.addEventListener('pageshow', e => { if (e.persisted) close(); });
    translate(); root.hidden = false;
  }
  document.addEventListener('DOMContentLoaded', init);
})();
