
(function (root) {
    "use strict";

    const translations = {

        en: {
            home: "Home",
            pageTitle: "Check URL",
            playground: "Hidden Link Playground",
            playgroundHelp: "Learn how to reveal the real address behind a link.",
            playgroundTry: "Try it yourself",
            intro: "Check a suspicious link before opening it.",
            language: "Language",

            privacyTitle: "🔒 Private local analysis",
            privacyText: "Your URL is analysed on this device. It is not opened or sent to an external service.",

            inputLabel: "Suspicious URL",
            inputHint: "Paste the link here. Do not open it.",
            analyze: "Analyze URL",
            clear: "Clear",

            engineLoading: "Loading analysis engine…",
            engineReady: "Local analysis engine ready.",
            engineUnavailable: "Analysis engine unavailable. Do not open the suspicious link.",

            resultTitle: "Analysis result",
            hostname: "Destination hostname",
            assumedHTTPS: "HTTPS was assumed because no protocol was supplied.",

            invalid_input: "Invalid or unsupported URL",
            invalid_input_desc: "The supplied address could not be analysed.",

            suspicious_indicators: "Suspicious indicators detected",
            suspicious_indicators_desc: "Significant warning signs were identified. These are not proof of malicious activity.",

            caution: "Caution advised",
            caution_desc: "Some characteristics warrant further verification.",

            no_local_indicators: "No local warning signs detected",
            no_local_indicators_desc: "This does not mean the website is safe.",

            findingsTitle: "Findings",
            noFindings: "No warning signs were identified by the available local checks.",

            high: "Significant warning",
            medium: "Suspicious indicator",
            low: "Caution",
            error: "Input error",

            U01: "The URL is empty or malformed.",
            U01_LENGTH: "The URL exceeds the supported length.",
            U01_CONTROL: "The URL contains unsupported control characters.",
            U02: "Only HTTP and HTTPS URLs are supported.",
            U03: "Embedded user information may conceal the actual destination.",
            U04: "Possible brand impersonation: {brand}.",
            U05: "A reference domain associated with {brand} appears inside an unrelated hostname.",
            U06: "The hostname resembles the spelling of {brand}.",
            U07: "An internationalised hostname was detected. Check for lookalike characters.",
            U08: "The destination is an IP address rather than a named domain.",
            U09: "The URL uses unencrypted HTTP.",
            U10: "A URL-shortening service may conceal the final destination.",
            U11: "Unusual encoding or characters were detected.",
            U12: "The address contains terms sometimes associated with scam links: {keywords}. These terms can also appear in legitimate URLs.",

            coverageTitle: "Analysis coverage",
            localAnalysis: "Local analysis",
            onlineReputation: "Online reputation",
            brandDatabase: "Brand reference database",
            completed: "Completed",
            notChecked: "Not checked",
            notCompleted: "Not completed",

            recommendationTitle: "Recommended action",
            recommendInvalid: "Check the copied address without opening it.",
            recommendCaution: "Do not open the link until you have independently verified the sender and destination.",
            recommendNeutral: "Verify the sender and destination independently. Do not rely on this result as proof of safety.",

            nextSteps: "Need further assistance?",
            directoryTitle: "Trusted Directory",
            directoryText: "Find contact information for independent verification.",
            emergencyTitle: "Already clicked the link?",
            emergencyText: "Get Emergency Assistance.",

            limitationsTitle: "Important limitations",
            limitationsText: "Local analysis cannot establish that a website is safe. It does not inspect website content, follow redirects or check live threat databases.",

            preview: "Stable release",
            unknownFinding: "An additional warning sign was detected."
        },

        "zh-Hant": {
            home: "首頁",
            pageTitle: "網址檢查",
            playground: "隱藏連結練習場",
            playgroundHelp: "學習如何找出連結背後的真正網址。",
            playgroundTry: "親自試試",
            intro: "開啟可疑連結之前，先進行檢查。",
            language: "語言",

            privacyTitle: "🔒 私隱保護 · 本機分析",
            privacyText: "網址只在此裝置上分析，不會開啟連結或傳送至外部服務。",

            inputLabel: "可疑網址",
            inputHint: "請將連結貼在這裡，不要開啟連結。",
            analyze: "分析網址",
            clear: "清除",

            engineLoading: "正在載入分析引擎…",
            engineReady: "本機分析引擎已就緒。",
            engineUnavailable: "分析引擎無法使用。請勿開啟可疑連結。",

            resultTitle: "分析結果",
            hostname: "目的地主機名稱",
            assumedHTTPS: "由於未提供通訊協定，系統暫以 HTTPS 處理。",

            invalid_input: "無效或不支援的網址",
            invalid_input_desc: "無法分析所提供的網址。",

            suspicious_indicators: "發現可疑跡象",
            suspicious_indicators_desc: "發現值得重視的警示跡象，但這並非惡意活動的確切證據。",

            caution: "建議提高警覺",
            caution_desc: "部分網址特徵需要進一步核實。",

            no_local_indicators: "本機分析未發現警示跡象",
            no_local_indicators_desc: "這並不代表網站是安全的。",

            findingsTitle: "檢查發現",
            noFindings: "現有的本機檢查未發現警示跡象。",

            high: "重要警示",
            medium: "可疑跡象",
            low: "注意",
            error: "輸入錯誤",

            U01: "網址為空白或格式不正確。",
            U01_LENGTH: "網址超出支援的長度。",
            U01_CONTROL: "網址包含不支援的控制字元。",
            U02: "僅支援 HTTP 和 HTTPS 網址。",
            U03: "網址內嵌的使用者資料可能掩飾真正的目的地。",
            U04: "可能冒充品牌：{brand}。",
            U05: "與 {brand} 相關的參考網域出現在不相關的主機名稱中。",
            U06: "主機名稱的拼寫與 {brand} 相似。",
            U07: "偵測到國際化主機名稱，請留意外觀相似的字元。",
            U08: "目的地使用 IP 位址，而非一般網域名稱。",
            U09: "網址使用未加密的 HTTP。",
            U10: "短網址服務可能隱藏最終目的地。",
            U11: "偵測到異常編碼或字元。",
            U12: "網址包含有時與詐騙連結相關的詞語：{keywords}。合法網址也可能使用這些詞語。",

            coverageTitle: "分析範圍",
            localAnalysis: "本機分析",
            onlineReputation: "線上信譽檢查",
            brandDatabase: "品牌參考資料庫",
            completed: "已完成",
            notChecked: "未檢查",
            notCompleted: "未完成",

            recommendationTitle: "建議行動",
            recommendInvalid: "請檢查複製的網址，但不要開啟它。",
            recommendCaution: "在透過獨立管道核實寄件者及目的地之前，請勿開啟連結。",
            recommendNeutral: "請透過獨立管道核實寄件者及目的地。不要將此結果視為安全證明。",

            nextSteps: "需要進一步協助？",
            directoryTitle: "可信聯絡名錄",
            directoryText: "查找聯絡資料，以便獨立核實。",
            emergencyTitle: "已經點擊連結？",
            emergencyText: "取得緊急協助。",

            limitationsTitle: "重要限制",
            limitationsText: "本機分析無法證明網站安全。本功能不檢查網站內容、不追蹤重新導向，也不查詢即時威脅資料庫。",

            preview: "正式版",
            unknownFinding: "偵測到其他警示跡象。"
        },

        "zh-Hans": {
            home: "首页",
            pageTitle: "网址检查",
            playground: "隐藏链接练习场",
            playgroundHelp: "学习如何找出链接背后的真实网址。",
            playgroundTry: "亲自试试",
            intro: "打开可疑链接之前，先进行检查。",
            language: "语言",

            privacyTitle: "🔒 隐私保护 · 本地分析",
            privacyText: "网址仅在此设备上分析，不会打开链接或发送至外部服务。",

            inputLabel: "可疑网址",
            inputHint: "请将链接粘贴在这里，不要打开链接。",
            analyze: "分析网址",
            clear: "清除",

            engineLoading: "正在加载分析引擎…",
            engineReady: "本地分析引擎已就绪。",
            engineUnavailable: "分析引擎无法使用。请勿打开可疑链接。",

            resultTitle: "分析结果",
            hostname: "目的地主机名",
            assumedHTTPS: "由于未提供通信协议，系统暂按 HTTPS 处理。",

            invalid_input: "无效或不支持的网址",
            invalid_input_desc: "无法分析所提供的网址。",

            suspicious_indicators: "发现可疑迹象",
            suspicious_indicators_desc: "发现值得重视的警示迹象，但这并非恶意活动的确切证据。",

            caution: "建议提高警惕",
            caution_desc: "部分网址特征需要进一步核实。",

            no_local_indicators: "本地分析未发现警示迹象",
            no_local_indicators_desc: "这并不代表网站是安全的。",

            findingsTitle: "检查发现",
            noFindings: "现有的本地检查未发现警示迹象。",

            high: "重要警示",
            medium: "可疑迹象",
            low: "注意",
            error: "输入错误",

            U01: "网址为空白或格式不正确。",
            U01_LENGTH: "网址超出支持的长度。",
            U01_CONTROL: "网址包含不支持的控制字符。",
            U02: "仅支持 HTTP 和 HTTPS 网址。",
            U03: "网址内嵌的用户信息可能掩盖真正的目的地。",
            U04: "可能冒充品牌：{brand}。",
            U05: "与 {brand} 相关的参考域名出现在不相关的主机名中。",
            U06: "主机名的拼写与 {brand} 相似。",
            U07: "检测到国际化主机名，请留意外观相似的字符。",
            U08: "目的地使用 IP 地址，而非普通域名。",
            U09: "网址使用未加密的 HTTP。",
            U10: "短网址服务可能隐藏最终目的地。",
            U11: "检测到异常编码或字符。",
            U12: "网址包含有时与诈骗链接相关的词语：{keywords}。合法网址也可能使用这些词语。",

            coverageTitle: "分析范围",
            localAnalysis: "本地分析",
            onlineReputation: "在线信誉检查",
            brandDatabase: "品牌参考数据库",
            completed: "已完成",
            notChecked: "未检查",
            notCompleted: "未完成",

            recommendationTitle: "建议行动",
            recommendInvalid: "请检查复制的网址，但不要打开它。",
            recommendCaution: "在通过独立渠道核实发送者及目的地之前，请勿打开链接。",
            recommendNeutral: "请通过独立渠道核实发送者及目的地。不要将此结果视为安全证明。",

            nextSteps: "需要进一步帮助？",
            directoryTitle: "可信联系名录",
            directoryText: "查找联系信息，以便独立核实。",
            emergencyTitle: "已经点击链接？",
            emergencyText: "获取紧急帮助。",

            limitationsTitle: "重要限制",
            limitationsText: "本地分析无法证明网站安全。本功能不检查网站内容、不跟踪重定向，也不查询实时威胁数据库。",

            preview: "正式版",
            unknownFinding: "检测到其他警示迹象。"
        },

        ms: {
            home: "Utama",
            pageTitle: "Semak URL",
            playground: "Latihan Pautan Tersembunyi",
            playgroundHelp: "Ketahui cara melihat alamat sebenar di sebalik pautan.",
            playgroundTry: "Cuba sendiri",
            intro: "Semak pautan yang mencurigakan sebelum membukanya.",
            language: "Bahasa",

            privacyTitle: "🔒 Analisis setempat dan privasi",
            privacyText: "URL anda dianalisis pada peranti ini. Pautan tidak dibuka atau dihantar kepada perkhidmatan luar.",

            inputLabel: "URL mencurigakan",
            inputHint: "Tampalkan pautan di sini. Jangan buka pautan tersebut.",
            analyze: "Analisis URL",
            clear: "Kosongkan",

            engineLoading: "Memuatkan enjin analisis…",
            engineReady: "Enjin analisis setempat sedia digunakan.",
            engineUnavailable: "Enjin analisis tidak tersedia. Jangan buka pautan yang mencurigakan.",

            resultTitle: "Hasil analisis",
            hostname: "Nama hos destinasi",
            assumedHTTPS: "HTTPS diandaikan kerana tiada protokol diberikan.",

            invalid_input: "URL tidak sah atau tidak disokong",
            invalid_input_desc: "Alamat yang diberikan tidak dapat dianalisis.",

            suspicious_indicators: "Petunjuk mencurigakan dikesan",
            suspicious_indicators_desc: "Tanda amaran yang penting telah dikenal pasti. Ini bukan bukti muktamad aktiviti berniat jahat.",

            caution: "Berhati-hati",
            caution_desc: "Beberapa ciri memerlukan pengesahan lanjut.",

            no_local_indicators: "Tiada tanda amaran setempat dikesan",
            no_local_indicators_desc: "Ini tidak bermakna laman web tersebut selamat.",

            findingsTitle: "Penemuan",
            noFindings: "Tiada tanda amaran dikenal pasti melalui semakan setempat yang tersedia.",

            high: "Amaran penting",
            medium: "Petunjuk mencurigakan",
            low: "Perhatian",
            error: "Ralat input",

            U01: "URL kosong atau tidak mempunyai format yang betul.",
            U01_LENGTH: "URL melebihi panjang yang disokong.",
            U01_CONTROL: "URL mengandungi aksara kawalan yang tidak disokong.",
            U02: "Hanya URL HTTP dan HTTPS disokong.",
            U03: "Maklumat pengguna yang disisipkan mungkin menyembunyikan destinasi sebenar.",
            U04: "Kemungkinan penyamaran jenama: {brand}.",
            U05: "Domain rujukan yang berkaitan dengan {brand} muncul dalam nama hos yang tidak berkaitan.",
            U06: "Ejaan nama hos menyerupai {brand}.",
            U07: "Nama hos antarabangsa dikesan. Periksa aksara yang kelihatan serupa.",
            U08: "Destinasi menggunakan alamat IP dan bukannya nama domain.",
            U09: "URL menggunakan HTTP tanpa penyulitan.",
            U10: "Perkhidmatan pemendek URL mungkin menyembunyikan destinasi akhir.",
            U11: "Pengekodan atau aksara luar biasa dikesan.",
            U12: "Alamat mengandungi istilah yang kadangkala dikaitkan dengan pautan penipuan: {keywords}. Istilah ini juga boleh muncul dalam URL yang sah.",

            coverageTitle: "Skop analisis",
            localAnalysis: "Analisis setempat",
            onlineReputation: "Reputasi dalam talian",
            brandDatabase: "Pangkalan data rujukan jenama",
            completed: "Selesai",
            notChecked: "Tidak disemak",
            notCompleted: "Belum selesai",

            recommendationTitle: "Tindakan disyorkan",
            recommendInvalid: "Semak alamat yang disalin tanpa membukanya.",
            recommendCaution: "Jangan buka pautan sehingga anda mengesahkan penghantar dan destinasi secara bebas.",
            recommendNeutral: "Sahkan penghantar dan destinasi secara bebas. Jangan anggap hasil ini sebagai bukti keselamatan.",

            nextSteps: "Perlukan bantuan lanjut?",
            directoryTitle: "Direktori Dipercayai",
            directoryText: "Cari maklumat hubungan untuk pengesahan bebas.",
            emergencyTitle: "Sudah mengklik pautan?",
            emergencyText: "Dapatkan bantuan kecemasan.",

            limitationsTitle: "Had penting",
            limitationsText: "Analisis setempat tidak dapat membuktikan bahawa laman web selamat. Ia tidak memeriksa kandungan laman web, mengikuti pengalihan atau menyemak pangkalan data ancaman masa nyata.",

            preview: "Keluaran stabil",
            unknownFinding: "Tanda amaran tambahan dikesan."
        }
    };

    const languages = Object.freeze([
        "en",
        "zh-Hant",
        "zh-Hans",
        "ms"
    ]);

    function validLanguage(language) {
        return languages.includes(language);
    }

    function translate(key, language = "en", variables = {}) {
        const selected = validLanguage(language)
            ? language
            : "en";

        const table = translations[selected];

        let value = Object.prototype.hasOwnProperty.call(
            table, key
        )
            ? table[key]
            : translations.en[key];

        if (typeof value !== "string") {
            value = translations.en.unknownFinding;
        }

        return value.replace(
            /\{([a-zA-Z0-9_]+)\}/g,
            (match, name) =>
                Object.prototype.hasOwnProperty.call(
                    variables, name
                )
                    ? String(variables[name])
                    : match
        );
    }

    root.ScamShieldURLI18n = Object.freeze({
        languages,
        validLanguage,
        translate
    });

})(globalThis);
