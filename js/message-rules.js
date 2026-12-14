/* ==========================================
   SCAM SHIELD
   Multilingual Message Detection Rules
   Version: 1.0.0-dev.5
   Supported languages:
   English, Traditional Chinese,
   Simplified Chinese, Bahasa Melayu
   ========================================== */

(function (global) {

  "use strict";

  const rules = [

    /* M01 — Urgency */

    {
      id: "M01",
      category: "urgency",
      severity: "low",

      patterns: {
        en: [
          "act immediately",
          "act now",
          "urgent action",
          "within 24 hours",
          "within 48 hours",
          "final warning",
          "last chance",
          "verify now",
          "respond immediately"
        ],

        "zh-Hant": [
          "立即處理",
          "立即行動",
          "馬上處理",
          "限時處理",
          "最後警告",
          "最後通知",
          "24小時內",
          "立即驗證"
        ],

        "zh-Hans": [
          "立即处理",
          "立即行动",
          "马上处理",
          "限时处理",
          "最后警告",
          "最后通知",
          "24小时内",
          "立即验证"
        ],

        ms: [
          "bertindak segera",
          "tindakan segera",
          "dalam masa 24 jam",
          "amaran terakhir",
          "peluang terakhir",
          "sahkan sekarang"
        ]
      }
    },


    /* M02 — Threats and intimidation */

    {
      id: "M02",
      category: "threat",
      severity: "medium",

      patterns: {
        en: [
          "account suspended",
          "account is suspended",
          "account is blocked",
          "account is frozen",
          "account has been suspended",
          "account will be suspended",
          "account blocked",
          "account frozen",
          "permanent closure",
          "legal action against you",
          "warrant for your arrest",
          "you will be arrested"
        ],

        "zh-Hant": [
          "帳戶被凍結",
          "帳戶已被凍結",
          "帳戶將被凍結",
          "帳號停用",
          "帳戶已停用",
          "帳戶被停用",
          "永久封鎖",
          "逮捕令",
          "將被逮捕",
          "法律追究"
        ],

        "zh-Hans": [
          "账户被冻结",
          "账户已被冻结",
          "账户将被冻结",
          "账号停用",
          "账户已停用",
          "账户被停用",
          "永久封锁",
          "逮捕令",
          "将被逮捕",
          "法律追究"
        ],

        ms: [
          "akaun disekat",
          "akaun anda disekat",
          "akaun anda dibekukan",
          "akaun anda telah disekat",
          "akaun akan disekat",
          "akaun dibekukan",
          "waran tangkap",
          "anda akan ditangkap",
          "tindakan undang-undang"
        ]
      }
    },


    /* M03 — Claimed authority */

    {
      id: "M03",
      category: "claimed_authority",
      severity: "low",

      patterns: {
        en: [
          "bank officer",
          "police officer",
          "tax officer",
          "immigration officer",
          "fraud department",
          "security department",
          "government official"
        ],

        "zh-Hant": [
          "銀行職員",
          "銀行客服",
          "警方人員",
          "公安人員",
          "稅務局",
          "移民局",
          "政府官員"
        ],

        "zh-Hans": [
          "银行职员",
          "银行客服",
          "警方人员",
          "公安人员",
          "税务局",
          "移民局",
          "政府官员"
        ],

        ms: [
          "pegawai bank",
          "pegawai polis",
          "pegawai imigresen",
          "pegawai kerajaan",
          "pegawai lhdn",
          "jabatan keselamatan"
        ]
      }
    },


    /* M04 — Personal information requests */

    {
      id: "M04",
      category: "personal_information",
      severity: "medium",

      patterns: {
        en: [
          "verify your identity",
          "confirm your identity",
          "provide your personal details",
          "send your passport",
          "send your identity card",
          "confirm your date of birth",
          "update your personal information"
        ],

        "zh-Hant": [
          "核實身份",
          "確認身份",
          "提供個人資料",
          "提供身份證",
          "提供身分證",
          "上傳護照",
          "更新個人資料"
        ],

        "zh-Hans": [
          "核实身份",
          "确认身份",
          "提供个人资料",
          "提供身份证",
          "上传护照",
          "更新个人资料"
        ],

        ms: [
          "sahkan identiti",
          "berikan maklumat peribadi",
          "hantar kad pengenalan",
          "hantar pasport",
          "kemas kini maklumat peribadi"
        ]
      }
    },


    /* M05 — Security credential requests */

    {
      id: "M05",
      category: "credentials",
      severity: "high",

      patterns: {
en: [
  "send your otp",
  "share your otp",
  "provide your otp",
  "send us your otp",
  "send otp",
  "give me your otp",
  "tell me your otp",
  "send your password",
  "provide your password",
  "send password",
  "give me your password",
  "give me the password",
  "tell me your password",
  "share your password",
  "provide password",
  "send your pin",
  "send your security code",
  "send your verification code",
  "provide your tac",
  "share your tac",
  "send verification code",
  "tell me your pin",
  "send your login credentials"
],

        "zh-Hant": [
          "提供驗證碼",
          "發送驗證碼",
          "告訴我驗證碼",
          "提供密碼",
          "發送密碼",
          "提供一次性密碼",
          "提供銀行密碼"
        ],

        "zh-Hans": [
          "提供验证码",
          "发送验证码",
          "告诉我验证码",
          "提供密码",
          "发送密码",
          "提供一次性密码",
          "提供银行密码"
        ],

        ms: [
          "berikan kod otp",
          "hantar kod otp",
          "kongsi kod otp",
          "berikan kata laluan",
          "hantar kata laluan",
          "berikan nombor pin",
          "berikan kod tac",
          "kongsi kod tac"
        ]
      }
    },

/* M14 — Sensitive keyword indicators */

{
  id: "M14",
  category: "sensitive_keywords",
  severity: "low",

  patterns: {
    en: [
      "password",
      "passcode",
      "otp",
      "pin",
      "tac",
      "cvv",
      "cvc",
      "verification code",
      "security code",
      "login credentials",
      "one-time password",
      "recovery phrase",
      "seed phrase",
      "private key"
    ],

    "zh-Hant": [
      "密碼",
      "驗證碼",
      "安全碼",
      "登入憑證",
      "助記詞",
      "私鑰"
    ],

    "zh-Hans": [
      "密码",
      "验证码",
      "安全码",
      "登录凭证",
      "助记词",
      "私钥"
    ],

    ms: [
      "kata laluan",
      "kod pengesahan",
      "kod keselamatan",
      "nombor pin",
      "kod tac",
      "kod otp",
      "kunci peribadi"
    ]
  }
},
    /* M06 — Payment demands */

    {
      id: "M06",
      category: "payment",
      severity: "medium",

      patterns: {
        en: [
          "pay immediately",
          "pay now",
          "transfer money",
          "transfer funds",
          "redelivery fee",
          "processing fee",
          "release fee",
          "pay a deposit",
          "pay the outstanding amount"
        ],

        "zh-Hant": [
          "立即付款",
          "立即轉帳",
          "立即匯款",
          "支付手續費",
          "繳納保證金",
          "支付解凍費",
          "補繳運費"
        ],

        "zh-Hans": [
          "立即付款",
          "立即转账",
          "立即汇款",
          "支付手续费",
          "缴纳保证金",
          "支付解冻费",
          "补缴运费"
        ],

        ms: [
          "bayar segera",
          "bayar sekarang",
          "pindahkan wang",
          "pindah wang",
          "yuran pemprosesan",
          "bayaran penghantaran semula",
          "bayar deposit"
        ]
      }
    },


    /* M07 — Unusual payment methods */

    {
      id: "M07",
      category: "unusual_payment",
      severity: "high",

      patterns: {
        en: [
          "pay with gift cards",
          "pay using gift cards",
          "pay by gift card",
          "send gift card codes",
          "pay in bitcoin",
          "pay with cryptocurrency",
          "transfer cryptocurrency"
        ],

        "zh-Hant": [
          "使用禮品卡付款",
          "購買禮品卡付款",
          "提供禮品卡代碼",
          "使用比特幣付款",
          "使用加密貨幣付款"
        ],

        "zh-Hans": [
          "使用礼品卡付款",
          "购买礼品卡付款",
          "提供礼品卡代码",
          "使用比特币付款",
          "使用加密货币付款"
        ],

        ms: [
          "bayar dengan kad hadiah",
          "bayar menggunakan kad hadiah",
          "hantar kod kad hadiah",
          "bayar dengan bitcoin",
          "bayar dengan mata wang kripto"
        ]
      }
    },


    /* M08 — Unrealistic financial rewards */

    {
      id: "M08",
      category: "investment",
      severity: "high",

      patterns: {
        en: [
          "guaranteed profits",
          "guaranteed returns",
          "risk-free investment",
          "double your money",
          "guaranteed daily income",
          "guaranteed monthly returns",
          "guaranteed investment returns",
          "guaranteed investment profits",
          "guaranteed 30% monthly returns"
        ],

        "zh-Hant": [
          "保證獲利",
          "保證收益",
          "穩賺不賠",
          "零風險投資",
          "保證回報",
          "本金翻倍"
        ],

        "zh-Hans": [
          "保证盈利",
          "保证收益",
          "稳赚不赔",
          "零风险投资",
          "保证回报",
          "本金翻倍"
        ],

        ms: [
          "keuntungan terjamin",
          "pulangan terjamin",
          "pelaburan tanpa risiko",
          "gandakan wang anda",
          "pendapatan harian terjamin"
        ]
      }
    },


    /* M09 — Unexpected prizes */

    {
      id: "M09",
      category: "prize",
      severity: "medium",

      patterns: {
        en: [
          "you have won",
          "you are a winner",
          "claim your prize",
          "lottery winner",
          "claim your reward",
          "congratulations you won"
        ],

        "zh-Hant": [
          "您已中獎",
          "恭喜中獎",
          "領取獎金",
          "領取獎品",
          "幸運得主"
        ],

        "zh-Hans": [
          "您已中奖",
          "恭喜中奖",
          "领取奖金",
          "领取奖品",
          "幸运得主"
        ],

        ms: [
          "anda telah menang",
          "anda pemenang",
          "tuntut hadiah",
          "tuntut ganjaran",
          "tahniah anda menang"
        ]
      }
    },


    /* M10 — Remote access requests */

    {
      id: "M10",
      category: "remote_access",
      severity: "high",

      patterns: {
        en: [
          "install anydesk",
          "install teamviewer",
          "download anydesk",
          "download teamviewer",
          "install remote access",
          "give me remote access",
          "allow remote control"
        ],

        "zh-Hant": [
          "安裝anydesk",
          "安裝teamviewer",
          "安裝遠端控制",
          "允許遠端控制",
          "下載遠端控制"
        ],

        "zh-Hans": [
          "安装anydesk",
          "安装teamviewer",
          "安装远程控制",
          "允许远程控制",
          "下载远程控制"
        ],

        ms: [
          "pasang anydesk",
          "pasang teamviewer",
          "muat turun anydesk",
          "pasang akses jauh",
          "benarkan akses jauh"
        ]
      }
    },


    /* M11 — Secrecy and isolation */

    {
      id: "M11",
      category: "secrecy",
      severity: "medium",

      patterns: {
        en: [
          "do not tell anyone",
          "don't tell anyone",
          "keep this confidential",
          "keep this a secret",
          "do not tell your family",
          "do not contact the police"
        ],

        "zh-Hant": [
          "不要告訴任何人",
          "不要告訴家人",
          "必須保密",
          "不要報警",
          "不得透露"
        ],

        "zh-Hans": [
          "不要告诉任何人",
          "不要告诉家人",
          "必须保密",
          "不要报警",
          "不得透露"
        ],

        ms: [
          "jangan beritahu sesiapa",
          "jangan beritahu keluarga",
          "rahsiakan perkara ini",
          "jangan hubungi polis",
          "jangan buat laporan polis"
        ]
      }
    },


    /* M13 — Family impersonation indicators */

    {
      id: "M13",
      category: "family_impersonation",
      severity: "medium",

      patterns: {
        en: [
          "i lost my phone",
          "i've lost my phone",
          "my phone is broken",
          "this is my new number",
          "save my new number",
          "transfer to my new account"
        ],

        "zh-Hant": [
          "我的手機丟了",
          "我的手機壞了",
          "這是我的新號碼",
          "這是我的新電話",
          "轉帳到我的新帳戶"
        ],

        "zh-Hans": [
          "我的手机丢了",
          "我的手机坏了",
          "这是我的新号码",
          "这是我的新电话",
          "转账到我的新账户"
        ],

        ms: [
          "telefon saya hilang",
          "telefon saya rosak",
          "ini nombor baru saya",
          "ini nombor baharu saya",
          "simpan nombor baru saya"
        ]
      }
    }

  ];


  /* ==========================================
     PROTECTIVE LANGUAGE

     These phrases help the analysis engine
     distinguish warnings from suspicious
     requests.

     They must not automatically suppress
     unrelated findings elsewhere in a message.
     ========================================== */

  const protectivePhrases = {

    en: [
      "never share",
      "never provide",
      "never send",
      "do not share",
      "don't share",
      "do not provide",
      "do not send",
      "do not click",
      "never click",
      "beware of scams"
    ],

    "zh-Hant": [
      "切勿提供",
      "切勿透露",
      "不要提供",
      "不要透露",
      "請勿提供",
      "請勿點擊",
      "小心詐騙",
      "提防詐騙"
    ],

    "zh-Hans": [
      "切勿提供",
      "切勿透露",
      "不要提供",
      "不要透露",
      "请勿提供",
      "请勿点击",
      "小心诈骗",
      "提防诈骗"
    ],

    ms: [
      "jangan kongsi",
      "jangan berikan",
      "jangan hantar",
      "jangan dedahkan",
      "jangan klik",
      "awas penipuan",
      "berhati-hati dengan penipuan"
    ]

  };


  /* ==========================================
     PUBLIC MODULE
     ========================================== */

  global.ScamShieldMessageRules = {
    version: "1.0.0-dev.5",

    supportedLanguages: [
      "en",
      "zh-Hant",
      "zh-Hans",
      "ms"
    ],

    rules: rules,

    protectivePhrases: protectivePhrases
  };

})(globalThis);
