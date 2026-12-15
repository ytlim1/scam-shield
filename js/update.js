/* Scam Shield: safe update notification. Never reload or force activation. */
(() => {
  'use strict';
  if (!('serviceWorker' in navigator)) return;
  const strings = {
    en: ['A new version of Scam Shield is ready.', 'Update Now', 'Later', 'Finish your investigation or emergency tasks first. Close all Scam Shield tabs and windows, then reopen the app to update.'],
    'zh-Hant': ['Scam Shield 新版本已準備就緒。','立即更新','稍後','請先完成查證或緊急求助。關閉所有 Scam Shield 分頁及視窗，再重新開啟程式以更新。'],
    'zh-Hans': ['Scam Shield 新版本已准备就绪。','立即更新','稍后','请先完成核实或紧急求助。关闭所有 Scam Shield 标签页及窗口，再重新打开应用以更新。'],
    ms: ['Versi baharu Scam Shield sedia digunakan.','Kemas kini sekarang','Kemudian','Selesaikan semakan atau urusan kecemasan dahulu. Tutup semua tab dan tetingkap Scam Shield, kemudian buka semula aplikasi untuk mengemas kini.']
  };
  let registration, dismissed = null, checking = false, lastCheck = 0;
  const panel = document.createElement('section');
  panel.className = 'development-notice';
  panel.hidden = true;
  const message = document.createElement('p');
  message.setAttribute('role', 'status');
  const update = document.createElement('button');
  const later = document.createElement('button');
  update.type = later.type = 'button';
  panel.append(message, update, document.createTextNode(' '), later);
  const main = document.querySelector('main');
  if (!main) return;
  main.append(panel);
  let instructions = false;
  function render() {
    const waiting = registration?.waiting;
    panel.hidden = !waiting || waiting === dismissed || !navigator.serviceWorker.controller;
    const t = strings[document.documentElement.lang] || strings.en;
    message.textContent = t[instructions ? 3 : 0];
    update.textContent = t[1]; later.textContent = t[2];
    update.hidden = instructions;
  }
  update.addEventListener('click', () => { instructions = true; render(); });
  later.addEventListener('click', () => { dismissed = registration?.waiting; instructions = false; render(); });
  new MutationObserver(render).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  async function check() {
    if (checking || !navigator.onLine || Date.now() - lastCheck < 60000) return;
    checking = true; lastCheck = Date.now();
    try { if (registration) await registration.update(); } catch { /* keep current version */ }
    finally { checking = false; render(); }
  }
  async function init() {
    try {
      registration = await navigator.serviceWorker.getRegistration(location.href);
      if (!registration) registration = await navigator.serviceWorker.register('./service-worker.js');
      function watch(worker) { if (worker) worker.addEventListener('statechange', render); }
      registration.addEventListener('updatefound', () => { instructions = false; watch(registration.installing); render(); });
      watch(registration.installing);
      navigator.serviceWorker.addEventListener('controllerchange', render);
      document.addEventListener('visibilitychange', () => { if (!document.hidden) { render(); check(); } });
      window.addEventListener('online', check);
      window.addEventListener('pageshow', () => { render(); check(); });
      render(); await check();
    } catch { /* update support must not interrupt core functions */ }
  }
  init();
})();
