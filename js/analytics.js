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
      if (preference !== null && preference !== 'false') return;
      const url = new URL(ENDPOINT);
      url.searchParams.set('p', '/scam-shield/');
      url.searchParams.set('t', 'Scam Shield Home');
      attempted = true;
      // No referrer, credentials, campaign data, retries or offline queue.
      void fetch(url.href, {
        method: 'GET', mode: 'no-cors', credentials: 'omit',
        referrerPolicy: 'no-referrer', cache: 'no-store', redirect: 'error'
      }).catch(() => {});
    } catch (_) { /* Analytics must never interrupt the application. */ }
  }
  countHome();
})();
