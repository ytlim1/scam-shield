
const translations = {
  en: {
    welcomeTitle: "Stay alert. Stay protected.",
    welcomeText: "Take a moment to verify before you click, reply or pay.",
    investigateTitle: "Investigate a Suspicion",
    urlLabel: "Check a URL",
    phoneLabel: "Check a Phone Number",
    messageLabel: "Analyse a Message",
    urlDescription: "Suspicious website or link",
    phoneDescription: "Unknown or suspicious caller",
    messageDescription: "SMS, email or WhatsApp",
    comingSoon: "Investigation tools are coming soon.",
    emergencyTitle: "Need Help Now?",
    emergencyText: "If you think you've been scammed, act quickly.",
    emergencyButton: "Emergency Help",
    navHome: "Home",
    navInvestigate: "Investigate",
    navEmergency: "Emergency",
    navAlerts: "Alerts",
    navLearn: "Learn",
    footerText: "Knowledge is your first line of defence.",
    devNoticeTitle: "⚠️ Development Preview — v0.2",
    devNoticeText: "Scam Shield is under development. Investigation and emergency tools are not yet operational. Do not rely on this version to assess scams.",
    featureUnavailable: "This feature is under development.",
    emergencyUnavailable: "Emergency guidance is not yet available. If you have transferred money to a suspected scammer, contact your bank immediately using its official contact details."
  },

  "zh-Hant": {
    welcomeTitle: "提高警覺，保障安全。",
    welcomeText: "點擊、回覆或付款前，請先查證。",
    investigateTitle: "查證可疑資訊",
    urlLabel: "檢查網址",
    phoneLabel: "檢查電話號碼",
    messageLabel: "分析可疑訊息",
    urlDescription: "可疑網站或連結",
    phoneDescription: "陌生或可疑來電",
    messageDescription: "簡訊、電郵或 WhatsApp",
    comingSoon: "查證功能即將推出。",
    emergencyTitle: "需要緊急協助？",
    emergencyText: "如果懷疑自己受騙，請立即採取行動。",
    emergencyButton: "緊急求助",
    navHome: "首頁",
    navInvestigate: "查證",
    navEmergency: "求助",
    navAlerts: "警報",
    navLearn: "學習",
    footerText: "知識是防範詐騙的第一道防線。",
    devNoticeTitle: "⚠️ 開發預覽版 — v0.2",
    devNoticeText: "Scam Shield 仍在開發中。查證及緊急求助功能尚未啟用。請勿依賴此版本判斷詐騙。",
    featureUnavailable: "此功能仍在開發中。",
    emergencyUnavailable: "緊急求助指南尚未推出。如果您已向疑似詐騙者轉帳，請立即透過官方聯絡方式聯絡您的銀行。"
  },

  "zh-Hans": {
    welcomeTitle: "提高警惕，保障安全。",
    welcomeText: "点击、回复或付款前，请先核实。",
    investigateTitle: "核实可疑信息",
    urlLabel: "检查网址",
    phoneLabel: "检查电话号码",
    messageLabel: "分析可疑信息",
    urlDescription: "可疑网站或链接",
    phoneDescription: "陌生或可疑来电",
    messageDescription: "短信、电子邮件或 WhatsApp",
    comingSoon: "核实功能即将推出。",
    emergencyTitle: "需要紧急帮助？",
    emergencyText: "如果怀疑自己受骗，请立即采取行动。",
    emergencyButton: "紧急求助",
    navHome: "首页",
    navInvestigate: "核实",
    navEmergency: "求助",
    navAlerts: "警报",
    navLearn: "学习",
    footerText: "知识是防范诈骗的第一道防线。",
    devNoticeTitle: "⚠️ 开发预览版 — v0.2",
    devNoticeText: "Scam Shield 仍在开发中。核实及紧急求助功能尚未启用。请勿依赖此版本判断诈骗。",
    featureUnavailable: "此功能仍在开发中。",
    emergencyUnavailable: "紧急求助指南尚未推出。如果您已向疑似诈骗者转账，请立即通过官方联系方式联系您的银行。"
  },

  ms: {
    welcomeTitle: "Sentiasa berwaspada. Kekal selamat.",
    welcomeText: "Semak dahulu sebelum klik, balas atau membuat bayaran.",
    investigateTitle: "Semak Perkara Mencurigakan",
    urlLabel: "Semak Pautan",
    phoneLabel: "Semak Nombor Telefon",
    messageLabel: "Analisis Mesej",
    urlDescription: "Laman web atau pautan mencurigakan",
    phoneDescription: "Pemanggil tidak dikenali atau mencurigakan",
    messageDescription: "SMS, e-mel atau WhatsApp",
    comingSoon: "Fungsi semakan akan datang.",
    emergencyTitle: "Perlukan Bantuan Segera?",
    emergencyText: "Jika anda mengesyaki telah ditipu, bertindak segera.",
    emergencyButton: "Bantuan Kecemasan",
    navHome: "Utama",
    navInvestigate: "Semak",
    navEmergency: "Bantuan",
    navAlerts: "Amaran",
    navLearn: "Belajar",
    footerText: "Pengetahuan ialah benteng pertama anda daripada penipuan.",
    devNoticeTitle: "⚠️ Pratonton Pembangunan — v0.2",
    devNoticeText: "Scam Shield masih dalam pembangunan. Fungsi semakan dan bantuan kecemasan belum beroperasi. Jangan bergantung pada versi ini untuk menilai penipuan.",
    featureUnavailable: "Fungsi ini masih dalam pembangunan.",
    emergencyUnavailable: "Panduan kecemasan belum tersedia. Jika anda telah memindahkan wang kepada individu yang disyaki penipu, hubungi bank anda dengan segera melalui saluran rasmi."
  }
};

function setLanguage(language) {
  const selected = Object.hasOwn(translations, language)
    ? language
    : "en";

  const strings = translations[selected];

  Object.entries(strings).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });

  document.documentElement.lang = selected;
  document.getElementById("languageSelect").value = selected;

  try {
    localStorage.setItem(
      "scamShieldLanguage",
      selected
    );
  } catch (error) {
    console.warn(
      "Unable to save language preference."
    );
  }
}

function translate(key) {
  const language = document.documentElement.lang;
  return translations[language]?.[key]
    || translations.en[key]
    || key;
}

// Trusted Directory translations


Object.assign(translations.en, {
  directoryTitle: "📖 Trusted Directory",
  directoryDescription: "Find official websites and telephone numbers of banks and other organisations.",
  directoryButton: "Open Directory",
  directoryNotice: "Development preview: Australian and Malaysian banks. Offline information may not be up to date."
});

Object.assign(translations["zh-Hant"], {
  directoryTitle: "📖 官方聯絡資訊",
  directoryDescription: "查找銀行及其他機構的官方網站和聯絡電話。",
  directoryButton: "開啟聯絡資訊",
  directoryNotice: "開發預覽版：提供澳洲及馬來西亞銀行資訊。離線資訊可能不是最新版本。"
});

Object.assign(translations["zh-Hans"], {
  directoryTitle: "📖 官方联系信息",
  directoryDescription: "查找银行及其他机构的官方网站和联系电话。",
  directoryButton: "打开联系信息",
  directoryNotice: "开发预览版：提供澳大利亚及马来西亚银行信息。离线信息可能不是最新版本。"
});

Object.assign(translations.ms, {
  directoryTitle: "📖 Direktori Rasmi",
  directoryDescription: "Cari laman web rasmi dan nombor telefon bank serta organisasi lain.",
  directoryButton: "Buka Direktori",
  directoryNotice: "Pratonton pembangunan: Bank Australia dan Malaysia. Maklumat luar talian mungkin tidak terkini."
});
