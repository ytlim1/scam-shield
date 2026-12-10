
const translations = {
  en: {
    welcomeTitle: "Stay alert. Stay protected.",
    welcomeText: "Take a moment to verify before you click, reply or pay.",
    investigateTitle: "Investigate a Suspicion",
    urlLabel: "Check a URL",
    phoneLabel: "Check a Phone Number",
    messageLabel: "Analyse a Message",
    emergencyTitle: "Need Help Now?",
    emergencyText: "If you think you've been scammed, act quickly.",
    emergencyButton: "Emergency Help"
  },

  "zh-Hant": {
    welcomeTitle: "提高警覺，保障安全。",
    welcomeText: "點擊、回覆或付款前，請先查證。",
    investigateTitle: "調查可疑情況",
    urlLabel: "檢查網址",
    phoneLabel: "檢查電話號碼",
    messageLabel: "分析可疑訊息",
    emergencyTitle: "需要緊急協助？",
    emergencyText: "如果懷疑自己受騙，請立即採取行動。",
    emergencyButton: "緊急求助"
  },

  "zh-Hans": {
    welcomeTitle: "提高警惕，保障安全。",
    welcomeText: "点击、回复或付款前，请先核实。",
    investigateTitle: "调查可疑情况",
    urlLabel: "检查网址",
    phoneLabel: "检查电话号码",
    messageLabel: "分析可疑信息",
    emergencyTitle: "需要紧急帮助？",
    emergencyText: "如果怀疑自己受骗，请立即采取行动。",
    emergencyButton: "紧急求助"
  },

  ms: {
    welcomeTitle: "Sentiasa berwaspada. Kekal selamat.",
    welcomeText: "Semak dahulu sebelum klik, balas atau membuat bayaran.",
    investigateTitle: "Semak Perkara Mencurigakan",
    urlLabel: "Semak Pautan",
    phoneLabel: "Semak Nombor Telefon",
    messageLabel: "Analisis Mesej",
    emergencyTitle: "Perlukan Bantuan Segera?",
    emergencyText: "Jika anda mengesyaki telah ditipu, bertindak segera.",
    emergencyButton: "Bantuan Kecemasan"
  }
};

function setLanguage(language) {
  const selected = translations[language] ? language : "en";
  const strings = translations[selected];

  Object.entries(strings).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });

  document.documentElement.lang = selected;
  document.getElementById("languageSelect").value = selected;
  localStorage.setItem("scamShieldLanguage", selected);
}
