/* Scam Shield — restricted Home page analytics. No remote executable code. */
(() => {
  'use strict';
  const KEY = 'scamShieldAnalyticsDisabled';
  const ENDPOINT = 'https://scam-shield.goatcounter.com/count';
  let attempted = false;
  function countHome() {
    try {
      if (attempted || location.origin !== 'https://ytlim1.github.io' ||
          !['/scam-shield/', '/scam-shield/index.html'].includes(location.pathname) ||
          location.search || location.hash || navigator.onLine === false ||
          navigator.webdriver || navigator.globalPrivacyControl === true ||
          [navigator.doNotTrack, window.doNotTrack, navigator.msDoNotTrack]
            .some(value => ['1', 'yes', 'true'].includes(String(value).toLowerCase()))) return;
      // Fail closed if storage is unavailable or preference is malformed.
      const preference = localStorage.getItem(KEY);
      if (preference !== 'false') return;
      const url = new URL(ENDPOINT);
      url.searchParams.set('p', '/scam-shield/');
      url.searchParams.set('t', 'Scam Shield Home');
      attempted = true;
      // No referrer, credentials, campaign data, retries or offline queue.
      void fetch(url.href, {
        method: 'GET', mode: 'no-cors', credentials: 'omit',
        referrerPolicy: 'no-referrer', cache: 'no-store', redirect: 'follow'
      }).catch(() => {});
    } catch (_) { /* Analytics must never interrupt the application. */ }
  }
  const checkbox = document.getElementById('analyticsConsent');
  if (!checkbox) return;
  const status = document.getElementById('analyticsStatus');
  const errors = {"en": "Preference could not be saved. Analytics is disabled for this page.", "zh-Hant": "無法儲存偏好設定。本頁已停用統計。", "zh-Hans": "无法保存偏好设置。本页已停用统计。", "ms": "Pilihan tidak dapat disimpan. Statistik dilumpuhkan untuk halaman ini."};
  function sync() {
    try {
      checkbox.checked = localStorage.getItem(KEY) === 'false';
      checkbox.disabled = false;
    } catch (_) { checkbox.checked = false; checkbox.disabled = true; }
  }
  checkbox.addEventListener('change', () => {
    try {
      localStorage.setItem(KEY, checkbox.checked ? 'false' : 'true');
      status.textContent = '';
      if (checkbox.checked) countHome();
    } catch (_) {
      checkbox.checked = false;
      checkbox.disabled = true;
      status.textContent = errors[document.documentElement.lang] || errors.en;
    }
  });
  window.addEventListener('pageshow', sync);
  window.addEventListener('storage', event => { if (event.key === KEY || event.key === null) sync(); });
  sync();
  countHome();
})();
