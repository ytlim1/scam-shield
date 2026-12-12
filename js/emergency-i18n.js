
"use strict";

/* ==========================================
   SCAM SHIELD
   Emergency Assistance Translation System
   Application version: v0.3.0-dev
   ========================================== */

const emergencyTranslations = {

  en: {

    pageTitle: "Emergency Help",
    home: "← Home",
    country: "Country",
    language: "Language",
    selectCountry: "Select country",

    australia: "Australia 🇦🇺",
    malaysia: "Malaysia 🇲🇾",

    previewTitle: "⚠️ Development Preview",


    previewText:
      "Emergency instructions and translations are available for testing but have not completed official-source verification and review. Do not rely on Scam Shield as your sole source of emergency assistance.",

    urgentTitle:
      "Money or banking information at risk?",

    urgentText:
      "Contact your bank immediately using your official banking app, the number on your bank card or an independently verified official contact.",

    trustedDevice:
      "If your device may be compromised, use another trusted device.",

    dangerTitle:
      "Immediate physical danger?",

    dangerText:
      "Contact local emergency services immediately. Do not wait for Scam Shield.",

    scenarioQuestion:
      "What has happened?",

    scenarioInstruction:
      "Select the situation that best describes what happened.",

    allScenarios:
      "← All emergency scenarios",

    priority1: "Act immediately",
    priority2: "Secure and assess",
    priority3: "Prevent further exposure",

    doNow: "Do this now",
    avoid: "Do not do this",
    contacts: "Who to contact",
    evidence: "Preserve evidence",
    followUp: "What to do next",
    related: "Related emergency scenarios",

    sources:
      "Source organisations — verification pending",

    relatedInstruction:
      "If more than one incident occurred, select another relevant scenario.",

    checklistNote:
      "Tick an action only if completed. Some actions may not apply. Checklist progress does not confirm that your accounts or devices are safe.",

    progress:
      "{done} of {total} actions marked complete.",

    paymentTitle:
      "How did you pay?",

    paymentInstruction:
      "Select your payment method:",

    selectPayment:
      "Select payment method",

    bank_transfer: "Bank transfer",
    card: "Credit or debit card",
    gift_card: "Gift card",
    cryptocurrency: "Cryptocurrency",
    payment_app: "Payment app",
    cash_by_post: "Cash by post",

    contactPending:
      "Contact details are not enabled in this development preview. Obtain official contact information independently.",

     
    directoryLink: "Open Trusted Directory (new tab)",

    directoryAlternative:
      "If your bank is not listed, use its independently verified official contact channels.",

    evidenceSafety:
      "Collect evidence only when safe. Do not delay urgent protective action.",

    evidencePrivacy:
      "Do not enter or upload sensitive information into Scam Shield.",

    reviewTitle:
      "Development preview — not approved for public reliance",

    updated: "Dataset updated",
    verified: "Recorded verification date",
    nextReview: "Next review",
    notVerified: "Not yet verified",
    notScheduled: "Not yet scheduled",

    loading:
      "Loading {country} emergency instructions...",

    loaded:
      "{country} — 7 emergency scenarios. Development preview.",

    chooseCountry:
      "Select your country to view emergency scenarios.",

    loadError:
      "Unable to load emergency instructions for {country}. Use the basic protective actions below.",

    offline:
      "Offline — your device reports that it is offline. Saved emergency guidance may still be available, but information may not be up to date.",

    connectionUnconfirmed:
      "Connection unconfirmed — unable to confirm a connection to the Scam Shield server. Saved emergency guidance may still be available, but information may not be up to date.",
    
     fallbackTitle:
      "Basic protective actions",

    fallback1:
      "Stop communicating with the suspected scammer.",

    fallback2:
      "Contact your bank immediately if money or financial information is at risk.",

    fallback3:
      "Disconnect a compromised device from the internet and use another trusted device.",

    fallback4:
      "Do not disclose additional passwords, PINs or verification codes.",

    fallback5:
      "Preserve evidence when safe to do so.",

    languageUnavailable:
      "The selected language is not available for this dataset. English instructions are displayed.",

    englishNotice:
      "Development preview: English instructions.",

    footer:
      "Emergency Assistance Development Preview"
  },

  "zh-Hant": {

    pageTitle: "緊急求助",
    home: "← 首頁",
    country: "國家",
    language: "語言",
    selectCountry: "選擇國家",

    australia: "澳洲 🇦🇺",
    malaysia: "馬來西亞 🇲🇾",

    previewTitle: "⚠️ 開發預覽版",


    previewText:
      "緊急指引及翻譯現已開放測試，但尚未完成官方來源核實及審查。請勿將 Scam Shield 作為唯一的緊急求助資訊來源。",

    urgentTitle:
      "金錢或銀行資料可能面臨風險？",

    urgentText:
      "請立即透過銀行官方應用程式、銀行卡上的電話號碼，或自行核實的官方聯絡管道聯絡您的銀行。",

    trustedDevice:
      "如果您的裝置可能已遭入侵，請使用另一部可信任的裝置。",

    dangerTitle:
      "人身安全面臨即時危險？",

    dangerText:
      "請立即聯絡當地緊急救援服務，切勿等待 Scam Shield。",

    scenarioQuestion:
      "您遇到了什麼情況？",

    scenarioInstruction:
      "請選擇最符合您目前遭遇的情況。",

    allScenarios:
      "← 所有緊急情況",

    priority1: "立即採取行動",
    priority2: "加強防護並評估情況",
    priority3: "防止進一步受害",

    doNow: "立即採取以下行動",
    avoid: "切勿採取以下行動",
    contacts: "聯絡相關機構",
    evidence: "保存證據",
    followUp: "後續處理",
    related: "相關緊急情況",

    sources:
      "參考機構 — 尚待核實",

    relatedInstruction:
      "如果發生多種情況，請選擇其他相關的緊急指引。",

    checklistNote:
      "只有在完成某項行動後才勾選。部分行動可能不適用於您的情況。完成清單並不代表您的帳戶或裝置已經安全。",

    progress:
      "已標記完成 {done} 項，共 {total} 項。",

    paymentTitle:
      "您使用了哪種付款方式？",

    paymentInstruction:
      "請選擇付款方式：",

    selectPayment:
      "選擇付款方式",

    bank_transfer: "銀行轉帳",
    card: "信用卡或扣帳卡",
    gift_card: "禮品卡",
    cryptocurrency: "加密貨幣",
    payment_app: "支付應用程式",
    cash_by_post: "郵寄現金",

     
   directoryLink: "開啟可信聯絡名錄（新分頁）",

   directoryAlternative:
      "若您的銀行未列於名錄中，請使用經獨立核實的官方聯絡方式。",

    contactPending:
      "此開發預覽版尚未啟用聯絡資訊。請自行核實官方聯絡方式。",

    evidenceSafety:
      "只在安全的情況下收集證據。切勿因此延誤緊急防護行動。",

    evidencePrivacy:
      "請勿在 Scam Shield 輸入或上傳敏感資料。",

    reviewTitle:
      "開發預覽版 — 尚未獲准供公眾依賴使用",

    updated: "資料更新日期",
    verified: "記錄的核實日期",
    nextReview: "下次審查日期",
    notVerified: "尚未核實",
    notScheduled: "尚未安排",

    loading:
      "正在載入{country}的緊急指引……",

    loaded:
      "{country} — 7 種緊急情況。開發預覽版。",

    chooseCountry:
      "請選擇國家以查看緊急指引。",

    loadError:
      "無法載入{country}的緊急指引。請參考下方的基本防護措施。",

   offline:
      "目前離線 — 您的裝置顯示為離線狀態。已儲存的緊急指引可能仍可使用，但資訊未必是最新的。",

    connectionUnconfirmed:
      "連線狀態未確認 — 無法確認與 Scam Shield 伺服器的連線。已儲存的緊急指引可能仍可使用，但資訊未必是最新的。",
     
    fallbackTitle:
      "基本防護措施",

    fallback1:
      "停止與疑似詐騙者聯絡。",

    fallback2:
      "如果金錢或金融資料面臨風險，請立即聯絡銀行。",

    fallback3:
      "將可能遭入侵的裝置與網路斷開，並使用另一部可信任的裝置。",

    fallback4:
      "切勿再提供密碼、PIN 碼或驗證碼。",

    fallback5:
      "在安全的情況下保存證據。",

    languageUnavailable:
      "此資料集尚未提供所選語言，目前顯示英文指引。",

    englishNotice:
      "開發預覽版：英文指引。",

    footer:
      "緊急求助開發預覽版"
  },

  "zh-Hans": {

    pageTitle: "紧急求助",
    home: "← 首页",
    country: "国家",
    language: "语言",
    selectCountry: "选择国家",

    australia: "澳大利亚 🇦🇺",
    malaysia: "马来西亚 🇲🇾",

    previewTitle: "⚠️ 开发预览版",


    previewText:
      "紧急指引及翻译现已开放测试，但尚未完成官方来源核实及审查。请勿将 Scam Shield 作为唯一的紧急求助信息来源。",

    urgentTitle:
      "资金或银行资料可能面临风险？",

    urgentText:
      "请立即通过银行官方应用程序、银行卡上的电话号码，或自行核实的官方联系渠道联系您的银行。",

    trustedDevice:
      "如果您的设备可能已遭入侵，请使用另一台可信设备。",

    dangerTitle:
      "人身安全面临即时危险？",

    dangerText:
      "请立即联系当地紧急救援服务，切勿等待 Scam Shield。",

    scenarioQuestion:
      "您遇到了什么情况？",

    scenarioInstruction:
      "请选择最符合您当前遭遇的情况。",

    allScenarios:
      "← 所有紧急情况",

    priority1: "立即采取行动",
    priority2: "加强防护并评估情况",
    priority3: "防止进一步受害",

    doNow: "立即采取以下行动",
    avoid: "切勿采取以下行动",
    contacts: "联系相关机构",
    evidence: "保存证据",
    followUp: "后续处理",
    related: "相关紧急情况",

    sources:
      "参考机构 — 尚待核实",

    relatedInstruction:
      "如果发生多种情况，请选择其他相关的紧急指引。",

    checklistNote:
      "只有在完成某项行动后才勾选。部分行动可能不适用于您的情况。完成清单并不代表您的账户或设备已经安全。",

    progress:
      "已标记完成 {done} 项，共 {total} 项。",

    paymentTitle:
      "您使用了哪种付款方式？",

    paymentInstruction:
      "请选择付款方式：",

    selectPayment:
      "选择付款方式",

    bank_transfer: "银行转账",
    card: "信用卡或借记卡",
    gift_card: "礼品卡",
    cryptocurrency: "加密货币",
    payment_app: "支付应用程序",
    cash_by_post: "邮寄现金",

    
   directoryLink: "打开可信联系名录（新标签页）",

   directoryAlternative:
     "若您的银行未列于名录中，请使用经独立核实的官方联系方式。",
 
    contactPending:
      "此开发预览版尚未启用联系信息。请自行核实官方联系方式。",

    evidenceSafety:
      "只在安全的情况下收集证据。切勿因此延误紧急防护行动。",

    evidencePrivacy:
      "请勿在 Scam Shield 输入或上传敏感资料。",

    reviewTitle:
      "开发预览版 — 尚未获准供公众依赖使用",

    updated: "数据更新日期",
    verified: "记录的核实日期",
    nextReview: "下次审查日期",
    notVerified: "尚未核实",
    notScheduled: "尚未安排",

    loading:
      "正在加载{country}的紧急指引……",

    loaded:
      "{country} — 7 种紧急情况。开发预览版。",

    chooseCountry:
      "请选择国家以查看紧急指引。",

    loadError:
      "无法加载{country}的紧急指引。请参考下方的基本防护措施。",

    offline:
      "当前离线 — 您的设备显示为离线状态。已保存的紧急指引可能仍可使用，但信息未必是最新的。",

    connectionUnconfirmed:
      "连接状态未确认 — 无法确认与 Scam Shield 服务器的连接。已保存的紧急指引可能仍可使用，但信息未必是最新的。",

    fallbackTitle:
      "基本防护措施",

    fallback1:
      "停止与疑似诈骗者联系。",

    fallback2:
      "如果资金或金融资料面临风险，请立即联系银行。",

    fallback3:
      "将可能遭入侵的设备与网络断开，并使用另一台可信设备。",

    fallback4:
      "切勿再提供密码、PIN 码或验证码。",

    fallback5:
      "在安全的情况下保存证据。",

    languageUnavailable:
      "此数据集尚未提供所选语言，目前显示英文指引。",

    englishNotice:
      "开发预览版：英文指引。",

    footer:
      "紧急求助开发预览版"
  },

  ms: {

    pageTitle: "Bantuan Kecemasan",
    home: "← Laman Utama",
    country: "Negara",
    language: "Bahasa",
    selectCountry: "Pilih negara",

    australia: "Australia 🇦🇺",
    malaysia: "Malaysia 🇲🇾",

    previewTitle: "⚠️ Pratonton Pembangunan",


    previewText:
      "Panduan kecemasan dan terjemahan tersedia untuk ujian, tetapi pengesahan berdasarkan sumber rasmi dan semakan belum selesai. Jangan bergantung pada Scam Shield sebagai satu-satunya sumber bantuan kecemasan anda.",

    urgentTitle:
      "Wang atau maklumat perbankan berisiko?",

    urgentText:
      "Hubungi bank anda dengan segera melalui aplikasi rasmi bank, nombor pada kad bank anda atau saluran rasmi yang telah anda sahkan sendiri.",

    trustedDevice:
      "Jika peranti anda mungkin telah terjejas, gunakan peranti lain yang dipercayai.",

    dangerTitle:
      "Menghadapi bahaya fizikal segera?",

    dangerText:
      "Hubungi perkhidmatan kecemasan tempatan dengan segera. Jangan tunggu Scam Shield.",

    scenarioQuestion:
      "Apakah yang telah berlaku?",

    scenarioInstruction:
      "Pilih situasi yang paling sesuai dengan apa yang telah berlaku.",

    allScenarios:
      "← Semua situasi kecemasan",

    priority1: "Bertindak segera",
    priority2: "Lindungi dan nilai keadaan",
    priority3: "Cegah pendedahan lanjut",

    doNow: "Lakukan sekarang",
    avoid: "Jangan lakukan perkara berikut",
    contacts: "Pihak yang perlu dihubungi",
    evidence: "Simpan bukti",
    followUp: "Tindakan susulan",
    related: "Situasi kecemasan berkaitan",

    sources:
      "Organisasi rujukan — pengesahan belum selesai",

    relatedInstruction:
      "Jika lebih daripada satu insiden berlaku, pilih situasi kecemasan lain yang berkaitan.",

    checklistNote:
      "Tandakan tindakan hanya selepas selesai. Sesetengah tindakan mungkin tidak berkaitan dengan situasi anda. Kemajuan senarai semak tidak mengesahkan bahawa akaun atau peranti anda selamat.",

    progress:
      "{done} daripada {total} tindakan ditandakan selesai.",

    paymentTitle:
      "Bagaimanakah anda membuat pembayaran?",

    paymentInstruction:
      "Pilih kaedah pembayaran anda:",

    selectPayment:
      "Pilih kaedah pembayaran",

    bank_transfer: "Pindahan bank",
    card: "Kad kredit atau debit",
    gift_card: "Kad hadiah",
    cryptocurrency: "Mata wang kripto",
    payment_app: "Aplikasi pembayaran",
    cash_by_post: "Wang tunai melalui pos",

     
    directoryLink: "Buka Direktori Dipercayai (tab baharu)",

    directoryAlternative:
      "Jika bank anda tidak disenaraikan, gunakan saluran hubungan rasmi yang disahkan secara bebas.",

    contactPending:
      "Maklumat hubungan belum diaktifkan dalam pratonton pembangunan ini. Dapatkan dan sahkan maklumat hubungan rasmi secara bebas.",

    evidenceSafety:
      "Kumpulkan bukti hanya apabila selamat. Jangan tangguhkan tindakan perlindungan segera.",

    evidencePrivacy:
      "Jangan masukkan atau muat naik maklumat sensitif ke dalam Scam Shield.",

    reviewTitle:
      "Pratonton pembangunan — belum diluluskan untuk dijadikan rujukan awam",

    updated: "Tarikh kemas kini data",
    verified: "Tarikh pengesahan direkodkan",
    nextReview: "Semakan seterusnya",
    notVerified: "Belum disahkan",
    notScheduled: "Belum dijadualkan",

    loading:
      "Memuatkan panduan kecemasan untuk {country}...",

    loaded:
      "{country} — 7 situasi kecemasan. Pratonton pembangunan.",

    chooseCountry:
      "Pilih negara anda untuk melihat panduan kecemasan.",

    loadError:
      "Panduan kecemasan untuk {country} tidak dapat dimuatkan. Gunakan langkah perlindungan asas di bawah.",

    offline:
      "Luar talian — peranti anda melaporkan bahawa ia berada dalam keadaan luar talian. Panduan kecemasan yang disimpan mungkin masih tersedia, tetapi maklumat mungkin tidak terkini.",

    connectionUnconfirmed:
      "Sambungan belum disahkan — sambungan ke pelayan Scam Shield tidak dapat disahkan. Panduan kecemasan yang disimpan mungkin masih tersedia, tetapi maklumat mungkin tidak terkini.",

    fallbackTitle:
      "Langkah perlindungan asas",

    fallback1:
      "Hentikan komunikasi dengan individu yang disyaki sebagai penipu.",

    fallback2:
      "Hubungi bank anda dengan segera jika wang atau maklumat kewangan berisiko.",

    fallback3:
      "Putuskan sambungan internet pada peranti yang terjejas dan gunakan peranti lain yang dipercayai.",

    fallback4:
      "Jangan dedahkan kata laluan, PIN atau kod pengesahan tambahan.",

    fallback5:
      "Simpan bukti apabila selamat untuk berbuat demikian.",

    languageUnavailable:
      "Bahasa yang dipilih belum tersedia untuk set data ini. Panduan dalam bahasa Inggeris dipaparkan.",

    englishNotice:
      "Pratonton pembangunan: panduan bahasa Inggeris.",

    footer:
      "Pratonton Pembangunan Bantuan Kecemasan"
  }
};


/* ==========================================
   Supported languages
   ========================================== */

const emergencySupportedLanguages = [
  "en",
  "zh-Hant",
  "zh-Hans",
  "ms"
];


function emergencyValidLanguage(language) {

  return emergencySupportedLanguages.includes(
    language
  );
}


/* ==========================================
   Shared language preference
   ========================================== */

function emergencyGetLanguage() {

  try {

    const saved = localStorage.getItem(
      "scamShieldLanguage"
    );

    return emergencyValidLanguage(saved)
      ? saved
      : "en";

  } catch {

    return "en";
  }
}


function emergencySaveLanguage(language) {

  if (!emergencyValidLanguage(language)) {
    return;
  }

  try {

    localStorage.setItem(
      "scamShieldLanguage",
      language
    );

  } catch {

    // Continue without persistent storage.

  }
}


/* ==========================================
   Translation lookup
   ========================================== */

function emergencyTranslate(
  key,
  language = "en",
  variables = {}
) {

  const selected =
    emergencyValidLanguage(language)
      ? language
      : "en";

  const dictionary =
    emergencyTranslations[selected];

  const hasOwn = (object, property) =>
    Object.prototype.hasOwnProperty.call(
      object,
      property
    );

  let text;

  if (hasOwn(dictionary, key)) {

    text = dictionary[key];

  } else if (
    hasOwn(emergencyTranslations.en, key)
  ) {

    text = emergencyTranslations.en[key];

  } else {

    return key;

  }

  return text.replace(
    /\{([a-zA-Z0-9_]+)\}/g,
    (match, name) =>
      hasOwn(variables, name)
        ? String(variables[name])
        : match
  );
}


/* ==========================================
   Translation validation
   ========================================== */

function emergencyValidateTranslations() {

  const expectedKeys = Object.keys(
    emergencyTranslations.en
  ).sort();

  const errors = [];

  for (const language of
       emergencySupportedLanguages) {

    const dictionary =
      emergencyTranslations[language];

    if (!dictionary) {

      errors.push(
        "Missing language: " + language
      );

      continue;
    }

    for (const key of expectedKeys) {

      const value = dictionary[key];

      if (
        typeof value !== "string" ||
        value.trim().length === 0
      ) {

        errors.push(
          language +
          ": missing or invalid " +
          key
        );

        continue;
      }

      const expectedVariables =
        (
          emergencyTranslations.en[key]
            .match(/\{[a-zA-Z0-9_]+\}/g) || []
        ).sort();

      const actualVariables =
        (
          value.match(/\{[a-zA-Z0-9_]+\}/g) || []
        ).sort();

      if (
        JSON.stringify(expectedVariables) !==
        JSON.stringify(actualVariables)
      ) {

        errors.push(
          language +
          ": placeholder mismatch in " +
          key
        );

      }
    }

    for (const key of Object.keys(dictionary)) {

      if (!expectedKeys.includes(key)) {

        errors.push(
          language +
          ": unexpected key " +
          key
        );

      }
    }
  }

  return {
    valid: errors.length === 0,
    languages: emergencySupportedLanguages.length,
    keysPerLanguage: expectedKeys.length,
    errors: errors
  };
}


/* ==========================================
   Apply static interface translations
   ========================================== */

function emergencyApplyInterfaceLanguage(language) {

  const selected =
    emergencyValidLanguage(language)
      ? language
      : "en";

  document.documentElement.lang = selected;

  document.title =
    emergencyTranslate("pageTitle", selected) +
    " — Scam Shield";

  const elements = document.querySelectorAll(
    "[data-emergency-i18n]"
  );

  for (const element of elements) {

    const key =
      element.dataset.emergencyI18n;

    element.textContent =
      emergencyTranslate(key, selected);

  }

  const selector = document.getElementById(
    "emergencyLanguage"
  );

  if (selector) {

    selector.value = selected;

  }

  const notice = document.getElementById(
    "languageNotice"
  );

  if (notice) {

    const noticeKey =
      selected === "en"
        ? "englishNotice"
        : "languageUnavailable";

    notice.textContent =
      emergencyTranslate(
        noticeKey,
        selected
      );

  }

  return selected;
}


/* ==========================================
   Initialise language selector
   ========================================== */

function emergencyInitialiseLanguageSelector() {

  const selector = document.getElementById(
    "emergencyLanguage"
  );

  if (!selector) {

    console.warn(
      "Emergency language selector not found."
    );

    return;
  }

  // Prevent duplicate event listeners.

  if (selector.dataset.initialised === "true") {
    return;
  }

  const validation =
    emergencyValidateTranslations();

  console.log(
    "Emergency translation validation:",
    validation
  );

  if (!validation.valid) {

    console.error(
      "Emergency translation validation failed:",
      validation.errors
    );

    selector.disabled = true;

    return;
  }

  try {

    const savedLanguage =
      emergencyGetLanguage();

    emergencyApplyInterfaceLanguage(
      savedLanguage
    );

    selector.addEventListener(
      "change",
      () => {

        const selected =
          emergencyApplyInterfaceLanguage(
            selector.value
          );

        emergencySaveLanguage(selected);

        console.log(
          "Emergency language changed:",
          selected
        );

      }
    );

    selector.dataset.initialised = "true";

    selector.disabled = false;

    console.log(
      "Emergency language selector initialised."
    );

  } catch (error) {

    selector.disabled = true;

    console.error(
      "Emergency language initialisation failed:",
      error
    );

  }
}


/* ==========================================
   Start translation controller

   Supports both normal page loading and
   loading after DOMContentLoaded.
   ========================================== */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    emergencyInitialiseLanguageSelector,
    { once: true }
  );

} else {

  emergencyInitialiseLanguageSelector();

}
