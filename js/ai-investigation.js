/* Scam Shield AI handover — 1.0.0-dev.3 */
(() => {
  'use strict';
  function mask(s) {
    // Best-effort redaction, not anonymisation. Preserve ordinary domains
    // for investigation, but remove URL credentials, paths and tokens.
    const redact = '[REDACTED]';
    return s
      .replace(/(?:https?:\/\/|www\.)[^\s<>"'，。；]+/giu, raw => {
        try {
          const u = new URL(/^www\./i.test(raw) ? 'https://' + raw : raw);
          return u.protocol + '//' + u.hostname +
            (u.pathname !== '/' || u.search || u.hash || u.username || u.password || u.port ? '/[REDACTED]' : '');
        } catch { return '[REDACTED LINK]'; }
      })
      // Bare domains with paths or query strings.
      .replace(/\b(?:[a-z0-9-]+\.)+[a-z]{2,63}[/?#][^\s<>"'，。；]*/gi, raw => raw.split(/[/?#]/)[0] + '/[REDACTED]')
      .replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, redact)
      // Explicitly labelled secrets and identifiers, before numeric masking.
      .replace(/((?:\b(?:password|passcode|pin|otp|tac|cvv|cvc|verification code|security code|passport(?: number| no\.?)?|mykad|ic number|nric|bsb|(?:bank )?account number|card number|tax file number|tfn|medicare number|kata laluan|kod pengesahan|kod keselamatan|nombor (?:akaun|kad|pasport|mykad|kad pengenalan))\b|密碼|密码|驗證碼|验证码|安全碼|安全码|護照號碼|护照号码|身分證號碼|身份证号码|銀行帳號|银行账号|卡號|卡号)[ \t]*(?:[:：=]|\bis\b|\badalah\b|為|为|是)[ \t]*)(?:"[^"\r\n]*"|'[^'\r\n]*'|[^\s,;，；。]+)/giu, '$1[REDACTED]')
      // Malaysian MyKad, Australian BSB and common passport-like IDs.
      .replace(/\b\d{6}-\d{2}-\d{4}\b/g, redact)
      .replace(/\b\d{3}-\d{3}\b/g, redact)
      .replace(/\b[A-Z]{1,2}\d{7,8}\b/gi, redact)
      // Phone, card, account and other long numeric sequences.
      .replace(/(?:\+?\d[\d ()-]{5,}\d)/g, redact)
      .replace(/\b\d{4,6}\b/g, redact);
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
    function translate() { root.querySelectorAll('[data-ai]').forEach(el => { el.textContent = t(el.dataset.ai); }); $('aiOffline').hidden = navigator.onLine !== false; $('aiProviderWarning').textContent = provider ? t(provider === 'chat' ? 'chatPrivacy' : 'gemPrivacy') : ''; say(statusKey); }
    function select(p) { close(); provider = p; $('aiProvider').textContent = p === 'chat' ? 'ChatGPT' : 'Gemini'; content.value = source.value; panel.hidden = false; $('aiPrivacyGuide').href = p === 'chat' ? 'https://help.openai.com/en/articles/7730893-data-controls-faq' : 'https://support.google.com/gemini/answer/13594961'; translate(); if (content.value.length > 30000) say('tooLong'); content.focus(); }
    $('aiChat').addEventListener('click', () => select('chat'));
    $('aiGem').addEventListener('click', () => select('gem'));
    $('aiCancel').addEventListener('click', close);
    content.addEventListener('input', () => invalidate('changed'));
    source.addEventListener('input', close);
    $('clearButton')?.addEventListener('click', close);
    $('pasteButton')?.addEventListener('click', close);
    $('aiMask').addEventListener('click', () => { content.value = mask(content.value); invalidate('masked'); });
    $('aiPreviewButton').addEventListener('click', () => {
      invalidate(); if (content.value.length > 30000) { say('tooLong'); return; } if (!content.value.trim()) { say('empty'); return; }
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
