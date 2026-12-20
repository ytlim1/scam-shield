/* ==========================================
   SCAM SHIELD
   Investigation Interface Translations
   Version: 1.0.0-dev.6

   English
   Traditional Chinese
   Simplified Chinese
   Bahasa Melayu
   ========================================== */

(function (global) {

    "use strict";

    const VERSION = "1.0.0-dev.6";

    const SUPPORTED_LANGUAGES = [
        "en",
        "zh-Hant",
        "zh-Hans",
        "ms"
    ];

    const translations = {

        /* ==================================
           ENGLISH
           ================================== */

        en: {
            hostReview: "I checked that the hostname contains no private information.",
            clipboardWarning: "Copied text may remain in your clipboard or clipboard history.",
            vtWarning: "VirusTotal submissions and results may be shared with others. Never submit private links or confidential information.",
            googleWarning: "Google Safe Browsing checks known threats. No detected threat does not mean safe.",
            scamwatchDescription: "Learn about and report scams. Scamwatch does not investigate individual cases or recover money.",
            semakDescription: "Check reported scam accounts, phone numbers or companies. No matching record does not mean safe.",
            privacyGuide: "Privacy guidance",
            onlineTitle: "Online investigation",
            onlineRecommend: "This does not mean it is safe. Further online investigation is strongly recommended before taking action.",
            onlineJump: "Open online investigation tools",
            externalPrivacy: "Do not submit private links, passwords, security codes or personal information. External services have their own privacy policies.",
            hostHelp: "For a single website address in the box above, copy its hostname, then paste it into a checker. A hostname check may miss dangerous individual pages.",
            copyHost: "Copy hostname",
            hostCopied: "Hostname copied.",
            hostInvalid: "Enter one website address above first.",
            hostManual: "Copy the displayed hostname manually.",
            externalLimit: "A favourable result does not guarantee safety. Verify independently.",
            offlineExternal: "Internet appears unavailable. Wait before taking risky action; use official contacts or emergency help.",
            officialResources: "Official scam resources",
            externalInstruction: "Open a service below and submit only information you have reviewed.",


            tagline: "STOP · THINK · VERIFY",
            home: "Home",
            language: "Language",

            pageTitle: "🔍 Is This a Scam?",
            playground: "Hidden Link Playground",
            playgroundHelp: "Learn how to reveal the real address behind a link.",
            playgroundTry: "Try it yourself",

            introText:
                "Received a suspicious message, email or website link?",

            introInstruction:
                "Copy and paste it below.",

            developmentNotice:
                "Scam Shield detects common warning signs but cannot confirm that a message or website is safe.",

            inputLabel:
                "Message or website link",

            inputPlaceholder:
                "Paste your message or link here...",

            inputHelp:
                "You can also type or paste directly into the box.",

            paste: "📋 Paste",
            checkNow: "Basic Check",
            clear: "Clear",

            engineUnavailable:
                "Analysis is unavailable. Please reload this page or use Emergency Help below.",

            engineReady:
                "Ready to check.",

            privacyNotice:
                "🔒 Scam Shield performs local analysis without sending your message to an external service.",

            pasteSuccess:
                "Content pasted successfully.",

            pasteUnavailable:
                "Automatic pasting is unavailable. Please paste directly into the box.",

            clipboardEmpty:
                "No text was found on the clipboard.",

            inputEmpty:
                "Please enter a message or website link.",

            inputTooLong:
                "The content is too long to check. Please shorten it and try again.",

            inputCleared:
                "Content cleared.",

            analysisFailed:
                "Unable to complete the analysis. Please verify the request independently.",

            resultHeading:
                "Your result",

            suspiciousTitle:
                "Strong warning signs detected",

            suspiciousDescription:
                "Warning signs commonly associated with scams were detected. Stop and verify before taking any action.",

            cautionTitle:
                "Potential warning signs detected",

            cautionDescription:
                "Potential warning signs were detected. Verify the request independently before responding.",

            noIndicatorsTitle:
                "Unable to determine",

            noIndicatorsDescription:
                "A basic check cannot determine whether this content is safe. Further verification is recommended.",

            inconclusiveTitle:
                "Screening incomplete",

            inconclusiveDescription:
                "Some or all of the content could not be checked. Do not assume it is safe.",

            whatToDo:
                "What should I do?",

            resultLimitation:
                "A check on your device has limitations. It cannot determine whether a message or website is safe. Use trusted online investigation tools or independently verified official contacts before taking action.",
            
           officialContacts:
                "📖 Find Official Contacts",

            showDetails:
                "Show Analysis Details",

            analysisType:
                "Analysis type",

            typeURL:
                "Website link",

            typeMessage:
                "Message",

            typeMixed:
                "Message and website links",

            typeUnknown:
                "Undetermined",

            warningSigns:
                "Warning signs",

            noFindings:
                "A basic check cannot determine whether this content is safe. Further verification is recommended.",

            websiteAnalysis:
                "Website link analysis",

            urlCoverage:
                "{checked} of {total} detected links checked.",

            noVisibleURLs:
                "No recognisable website links were detected.",

            linkNumber:
                "Link {number}",

            linkUnavailable:
                "Unable to check this link.",

            assumedHTTPS:
                "HTTPS was assumed for this address.",

            brandNotChecked:
                "Official brand ownership was not checked.",

            analysisCoverage:
                "What was checked?",

            localAnalysis:
                "Local analysis",

            senderIdentity:
                "Sender identity",

            hiddenLinks:
                "Hidden link destinations",

            onlineReputation:
                "Online reputation",

            notVerified:
                "Not verified",

            notChecked:
                "Not checked",

            completed:
                "Completed",

            incomplete:
                "Incomplete",

            unavailable:
                "Unavailable",

            technicalLimitation:
                "Local analysis cannot verify the sender, website content, redirects or hidden hyperlink destinations.",

            alreadyScammed:
                "Already responded or sent money?",

            emergencyDescription:
                "If you have shared personal information, transferred money or given someone access to your device, take protective action now.",

            emergencyHelp:
                "🆘 Get Emergency Help",

            developmentPreview:
                "Stable release",

            unknownFinding:
                "A potential warning sign was detected.",


            /* Protective advice */

            advice_pause_and_verify:
                "Stop and verify the request independently before taking action.",

            advice_do_not_open_unverified_links:
                "Do not open unverified website links.",

            advice_do_not_share_sensitive_information:
                "Do not disclose passwords, PINs, verification codes or sensitive personal information.",

            advice_do_not_make_unverified_payments:
                "Do not transfer money or make payments until the request has been independently verified.",

            advice_do_not_grant_remote_access:
                "Do not install remote access software or allow anyone to control your device.",

            advice_contact_family_using_known_number:
                "Contact your family member using a phone number you already know.",

            advice_contact_organisation_independently:
                "Contact the organisation using independently obtained official contact details.",

            advice_seek_help_from_trusted_person:
                "Discuss the request with someone you trust.",

            advice_some_links_not_checked:
                "Some links could not be checked. Do not assume they are safe.",

            advice_no_safety_guarantee:
                "A local check cannot guarantee safety.",


            /* Message findings */

            finding_M01: "Urgent or pressuring language",
            finding_M02: "Threats or threatened account restrictions",
            finding_M03: "Claimed official authority",
            finding_M04: "Request for personal information",
            finding_M05: "Request for passwords or security codes",
            finding_M06: "Request for payment or money transfer",
            finding_M07: "Unusual payment method",
            finding_M08: "Unrealistic investment promises",
            finding_M09: "Prize or reward claim",
            finding_M10: "Request for remote device access",
            finding_M11: "Request for secrecy",
            finding_M12: "Potentially suspicious website links",
            finding_M13: "Possible family impersonation",
            finding_M14: "Sensitive security-related keywords detected",


            /* Combined findings */

            finding_C01: "Threat combined with urgency",
            finding_C02: "Threat combined with a payment request",
            finding_C03: "Prize combined with a payment request",
            finding_C04: "Possible family impersonation combined with a payment request",
            finding_C05: "Claimed authority combined with a request for security credentials",
            finding_C06: "Payment request combined with a website link",
            finding_C07: "Secrecy combined with a payment request",


            /* URL findings */

            finding_U01: "Invalid website address",
            finding_U01_LENGTH: "Website address exceeds the checking limit",
            finding_U01_CONTROL: "Website address contains unusual control characters",
            finding_U02: "Unsupported website address format",
            finding_U03: "Misleading information before the actual hostname",
            finding_U04: "Possible brand impersonation",
            finding_U05: "Trusted domain name embedded in another hostname",
            finding_U06: "Possible imitation of a trusted hostname",
            finding_U07: "Encoded internationalised domain name",
            finding_U08: "Numerical IP address used instead of a domain",
            finding_U09: "Unencrypted HTTP connection",
            finding_U10: "Website link shortening service",
            finding_U11: "Unusual or potentially misleading URL structure",
            finding_U12: "Potentially suspicious words in the website address"

        },


        /* ==================================
           TRADITIONAL CHINESE
           ================================== */

        "zh-Hant": {
            hostReview: "我已確認主機名稱不含私人資料。",
            clipboardWarning: "複製的文字可能留在剪貼簿或其歷史記錄中。",
            vtWarning: "VirusTotal 的提交資料及結果可能與他人分享。切勿提交私人連結或機密資料。",
            googleWarning: "Google Safe Browsing 檢查已知威脅。未發現威脅不代表安全。",
            scamwatchDescription: "了解及通報詐騙。Scamwatch 不調查個別案件或追回款項。",
            semakDescription: "查詢已通報的詐騙帳戶、電話號碼或公司。沒有符合記錄不代表安全。",
            privacyGuide: "私隱指引",
            onlineTitle: "網上查證",
            onlineRecommend: "這不代表安全。採取行動前，強烈建議進一步網上查證。",
            onlineJump: "開啟網上查證工具",
            externalPrivacy: "請勿提交私人連結、密碼、驗證碼或個人資料。外部服務有各自的私隱政策。",
            hostHelp: "若上方只有一個網址，可複製其主機名稱，再貼到查證工具。僅查主機名稱可能漏掉危險網頁。",
            copyHost: "複製主機名稱",
            hostCopied: "已複製主機名稱。",
            hostInvalid: "請先在上方輸入一個網址。",
            hostManual: "請手動複製顯示的主機名稱。",
            externalLimit: "查證結果良好也不保證安全。請獨立核實。",
            offlineExternal: "目前似乎沒有網路。請暫緩有風險的行動，使用官方聯絡方式或緊急求助。",
            officialResources: "官方防詐資源",
            externalInstruction: "開啟下方服務，只提交您已檢閱的資料。",


            tagline: "停一停 · 想一想 · 查一查",
            home: "首頁",
            language: "語言",

            pageTitle: "🔍 這是詐騙嗎？",
            playground: "隱藏連結練習場",
            playgroundHelp: "學習如何找出連結背後的真正網址。",
            playgroundTry: "親自試試",

            introText:
                "收到可疑訊息、電子郵件或網站連結？",

            introInstruction:
                "請複製並貼到下方。",

            developmentNotice:
                "Scam Shield 可偵測常見的詐騙警訊，但無法確認訊息或網站是否安全。",

            inputLabel:
                "訊息或網站連結",

            inputPlaceholder:
                "請在此貼上訊息或連結……",

            inputHelp:
                "您也可以直接在方框內輸入或貼上文字。",

            paste: "📋 貼上",
            checkNow: "初步檢查",
            clear: "清除",

            engineUnavailable:
                "目前無法進行分析。請重新載入此頁面，或使用下方的緊急求助功能。",

            engineReady:
                "已準備就緒。",

            privacyNotice:
                "🔒 Scam Shield 在您的裝置上進行分析，不會將您的訊息傳送至外部服務。",

            pasteSuccess:
                "已成功貼上內容。",

            pasteUnavailable:
                "無法自動貼上。請直接將內容貼到方框內。",

            clipboardEmpty:
                "剪貼簿內沒有文字。",

            inputEmpty:
                "請輸入訊息或網站連結。",

            inputTooLong:
                "內容過長，無法檢查。請縮短內容後再試。",

            inputCleared:
                "內容已清除。",

            analysisFailed:
                "無法完成分析。請透過其他可靠管道核實有關要求。",

            resultHeading:
                "檢查結果",

            suspiciousTitle:
                "發現強烈警訊",

            suspiciousDescription:
                "發現常見的詐騙警訊。請先停止行動，核實情況後再作決定。",

            cautionTitle:
                "發現可能的警訊",

            cautionDescription:
                "發現可能的警訊。請先透過可靠管道核實，再作回應。",

            noIndicatorsTitle:
                "無法判定",

            noIndicatorsDescription:
                "初步檢查無法判定此內容是否安全，建議進一步查證。",

            inconclusiveTitle:
                "檢查未完成",

            inconclusiveDescription:
                "部分或全部內容無法檢查。請勿因此認為內容是安全的。",

            whatToDo:
                "我應該怎麼做？",

            resultLimitation:
                "本機檢查功能有限，無法判定訊息或網站是否安全。採取行動前，請使用可信的網上查證工具，或透過獨立核實的官方聯絡方式查證。",

            officialContacts:
                "📖 查找官方聯絡方式",

            showDetails:
                "顯示分析詳情",

            analysisType:
                "分析類型",

            typeURL:
                "網站連結",

            typeMessage:
                "訊息",

            typeMixed:
                "訊息及網站連結",

            typeUnknown:
                "無法確定",

            warningSigns:
                "警訊",

            noFindings:
                "初步檢查無法判定此內容是否安全，建議進一步查證。",

            websiteAnalysis:
                "網站連結分析",

            urlCoverage:
                "偵測到 {total} 個連結，已檢查 {checked} 個。",

            noVisibleURLs:
                "未偵測到可辨識的網站連結。",

            linkNumber:
                "連結 {number}",

            linkUnavailable:
                "無法檢查此連結。",

            assumedHTTPS:
                "此網址假設使用 HTTPS。",

            brandNotChecked:
                "未核實網站是否屬於官方品牌。",

            analysisCoverage:
                "檢查了哪些項目？",

            localAnalysis:
                "本機分析",

            senderIdentity:
                "發送者身分",

            hiddenLinks:
                "隱藏連結的實際目的地",

            onlineReputation:
                "網路信譽",

            notVerified:
                "未核實",

            notChecked:
                "未檢查",

            completed:
                "已完成",

            incomplete:
                "尚未完成",

            unavailable:
                "無法使用",

            technicalLimitation:
                "本機分析無法核實發送者身分、網站內容、重新導向或隱藏連結的實際目的地。",

            alreadyScammed:
                "已經回應對方或匯款？",

            emergencyDescription:
                "如果您已提供個人資料、轉帳或允許他人控制您的裝置，請立即採取防護措施。",

            emergencyHelp:
                "🆘 緊急求助",

            developmentPreview:
                "正式版",

            unknownFinding:
                "發現可能的警訊。",


            /* Protective advice */

            advice_pause_and_verify:
                "先停止行動，透過可靠管道核實對方的要求。",

            advice_do_not_open_unverified_links:
                "不要開啟未經核實的網站連結。",

            advice_do_not_share_sensitive_information:
                "不要透露密碼、PIN 碼、驗證碼或敏感個人資料。",

            advice_do_not_make_unverified_payments:
                "在獨立核實對方的要求之前，不要轉帳或付款。",

            advice_do_not_grant_remote_access:
                "不要安裝遠端控制軟體，也不要允許他人控制您的裝置。",

            advice_contact_family_using_known_number:
                "使用您原本已知的電話號碼聯絡家人。",

            advice_contact_organisation_independently:
                "透過自行查找的官方聯絡方式聯絡有關機構。",

            advice_seek_help_from_trusted_person:
                "與您信任的人商量。",

            advice_some_links_not_checked:
                "部分連結無法檢查，請勿認為它們是安全的。",

            advice_no_safety_guarantee:
                "本機檢查無法保證安全。",


            /* Message findings */

            finding_M01: "催促或施加壓力",
            finding_M02: "威脅或聲稱將限制帳戶",
            finding_M03: "聲稱具有官方身分",
            finding_M04: "要求提供個人資料",
            finding_M05: "要求提供密碼或驗證碼",
            finding_M06: "要求付款或轉帳",
            finding_M07: "不尋常的付款方式",
            finding_M08: "不切實際的投資承諾",
            finding_M09: "聲稱獲獎或可領取獎勵",
            finding_M10: "要求遠端控制裝置",
            finding_M11: "要求保密",
            finding_M12: "可能可疑的網站連結",
            finding_M13: "可能冒充家人",
            finding_M14: "偵測到與安全相關的敏感關鍵詞",


            /* Combined findings */

            finding_C01: "威脅並催促立即行動",
            finding_C02: "威脅並要求付款",
            finding_C03: "聲稱獲獎並要求付款",
            finding_C04: "可能冒充家人並要求付款",
            finding_C05: "聲稱具有官方身分並要求提供安全憑證",
            finding_C06: "要求付款並附上網站連結",
            finding_C07: "要求保密並付款",


            /* URL findings */

            finding_U01: "無效的網址",
            finding_U01_LENGTH: "網址超出檢查長度限制",
            finding_U01_CONTROL: "網址包含不尋常的控制字元",
            finding_U02: "不支援的網址格式",
            finding_U03: "實際主機名稱之前包含誤導性資訊",
            finding_U04: "可能冒充知名品牌",
            finding_U05: "其他主機名稱中嵌入可信網域名稱",
            finding_U06: "可能仿冒可信主機名稱",
            finding_U07: "經編碼的國際化網域名稱",
            finding_U08: "使用數字 IP 位址代替網域名稱",
            finding_U09: "未加密的 HTTP 連線",
            finding_U10: "縮短網址服務",
            finding_U11: "不尋常或可能具有誤導性的網址結構",
            finding_U12: "網址中包含可能可疑的字詞"

        },


        /* ==================================
           SIMPLIFIED CHINESE
           ================================== */

        "zh-Hans": {
            hostReview: "我已确认主机名不含个人信息。",
            clipboardWarning: "复制的文字可能留在剪贴板或其历史记录中。",
            vtWarning: "VirusTotal 的提交信息及结果可能与他人共享。切勿提交私人链接或机密信息。",
            googleWarning: "Google Safe Browsing 检查已知威胁。未发现威胁不代表安全。",
            scamwatchDescription: "了解及举报诈骗。Scamwatch 不调查个别案件或追回款项。",
            semakDescription: "查询已举报的诈骗账户、电话号码或公司。没有匹配记录不代表安全。",
            privacyGuide: "隐私指南",
            onlineTitle: "在线查证",
            onlineRecommend: "这不代表安全。采取行动前，强烈建议进一步在线查证。",
            onlineJump: "打开在线查证工具",
            externalPrivacy: "请勿提交私人链接、密码、验证码或个人信息。外部服务有各自的隐私政策。",
            hostHelp: "若上方只有一个网址，可复制其主机名，再粘贴到查证工具。仅查主机名可能漏掉危险网页。",
            copyHost: "复制主机名",
            hostCopied: "已复制主机名。",
            hostInvalid: "请先在上方输入一个网址。",
            hostManual: "请手动复制显示的主机名。",
            externalLimit: "查证结果良好也不保证安全。请独立核实。",
            offlineExternal: "目前似乎没有网络。请暂缓有风险的行动，使用官方联系方式或紧急求助。",
            officialResources: "官方反诈资源",
            externalInstruction: "打开下方服务，只提交您已检查的信息。",


            tagline: "停一停 · 想一想 · 查一查",
            home: "首页",
            language: "语言",

            pageTitle: "🔍 这是诈骗吗？",
            playground: "隐藏链接练习场",
            playgroundHelp: "学习如何找出链接背后的真实网址。",
            playgroundTry: "亲自试试",

            introText:
                "收到可疑消息、电子邮件或网站链接？",

            introInstruction:
                "请复制并粘贴到下方。",

            developmentNotice:
                "Scam Shield 可以检测常见的诈骗警示，但无法确认消息或网站是否安全。",

            inputLabel:
                "消息或网站链接",

            inputPlaceholder:
                "请在此粘贴消息或链接……",

            inputHelp:
                "您也可以直接在输入框内输入或粘贴文字。",

            paste: "📋 粘贴",
            checkNow: "初步检查",
            clear: "清除",

            engineUnavailable:
                "目前无法进行分析。请重新加载此页面，或使用下方的紧急求助功能。",

            engineReady:
                "已准备就绪。",

            privacyNotice:
                "🔒 Scam Shield 在您的设备上进行分析，不会将您的消息发送至外部服务。",

            pasteSuccess:
                "已成功粘贴内容。",

            pasteUnavailable:
                "无法自动粘贴。请直接将内容粘贴到输入框内。",

            clipboardEmpty:
                "剪贴板内没有文字。",

            inputEmpty:
                "请输入消息或网站链接。",

            inputTooLong:
                "内容过长，无法检查。请缩短内容后重试。",

            inputCleared:
                "内容已清除。",

            analysisFailed:
                "无法完成分析。请通过其他可靠渠道核实有关要求。",

            resultHeading:
                "检查结果",

            suspiciousTitle:
                "发现强烈警示",

            suspiciousDescription:
                "发现常见的诈骗警示。请先停止行动，核实情况后再作决定。",

            cautionTitle:
                "发现可能的警示",

            cautionDescription:
                "发现可能的警示。请先通过可靠渠道核实，再作回应。",

            noIndicatorsTitle:
                "无法判定",

            noIndicatorsDescription:
                "初步检查无法判定此内容是否安全，建议进一步查证。",

            inconclusiveTitle:
                "检查未完成",

            inconclusiveDescription:
                "部分或全部内容无法检查。请勿因此认为内容是安全的。",

            whatToDo:
                "我应该怎么做？",

            resultLimitation:
                "本地检查功能有限，无法判定消息或网站是否安全。采取行动前，请使用可信的在线查证工具，或通过独立核实的官方联系方式查证。",

            officialContacts:
                "📖 查找官方联系方式",

            showDetails:
                "显示分析详情",

            analysisType:
                "分析类型",

            typeURL:
                "网站链接",

            typeMessage:
                "消息",

            typeMixed:
                "消息及网站链接",

            typeUnknown:
                "无法确定",

            warningSigns:
                "警示",

            noFindings:
                "初步检查无法判定此内容是否安全，建议进一步查证。",

            websiteAnalysis:
                "网站链接分析",

            urlCoverage:
                "检测到 {total} 个链接，已检查 {checked} 个。",

            noVisibleURLs:
                "未检测到可识别的网站链接。",

            linkNumber:
                "链接 {number}",

            linkUnavailable:
                "无法检查此链接。",

            assumedHTTPS:
                "此网址假设使用 HTTPS。",

            brandNotChecked:
                "未核实网站是否属于官方品牌。",

            analysisCoverage:
                "检查了哪些项目？",

            localAnalysis:
                "本地分析",

            senderIdentity:
                "发送者身份",

            hiddenLinks:
                "隐藏链接的实际目标地址",

            onlineReputation:
                "网络信誉",

            notVerified:
                "未核实",

            notChecked:
                "未检查",

            completed:
                "已完成",

            incomplete:
                "尚未完成",

            unavailable:
                "无法使用",

            technicalLimitation:
                "本地分析无法核实发送者身份、网站内容、重定向或隐藏链接的实际目标地址。",

            alreadyScammed:
                "已经回应对方或转账？",

            emergencyDescription:
                "如果您已提供个人资料、转账或允许他人控制您的设备，请立即采取防护措施。",

            emergencyHelp:
                "🆘 紧急求助",

            developmentPreview:
                "正式版",

            unknownFinding:
                "发现可能的警示。",


            /* Protective advice */

            advice_pause_and_verify:
                "先停止行动，通过可靠渠道核实对方的要求。",

            advice_do_not_open_unverified_links:
                "不要打开未经核实的网站链接。",

            advice_do_not_share_sensitive_information:
                "不要透露密码、PIN 码、验证码或敏感个人资料。",

            advice_do_not_make_unverified_payments:
                "在独立核实对方的要求之前，不要转账或付款。",

            advice_do_not_grant_remote_access:
                "不要安装远程控制软件，也不要允许他人控制您的设备。",

            advice_contact_family_using_known_number:
                "使用您原本已知的电话号码联系家人。",

            advice_contact_organisation_independently:
                "通过自行查找的官方联系方式联系有关机构。",

            advice_seek_help_from_trusted_person:
                "与您信任的人商量。",

            advice_some_links_not_checked:
                "部分链接无法检查，请勿认为它们是安全的。",

            advice_no_safety_guarantee:
                "本地检查无法保证安全。",


            /* Message findings */

            finding_M01: "催促或施加压力",
            finding_M02: "威胁或声称将限制账户",
            finding_M03: "声称具有官方身份",
            finding_M04: "要求提供个人资料",
            finding_M05: "要求提供密码或验证码",
            finding_M06: "要求付款或转账",
            finding_M07: "不寻常的付款方式",
            finding_M08: "不切实际的投资承诺",
            finding_M09: "声称获奖或可领取奖励",
            finding_M10: "要求远程控制设备",
            finding_M11: "要求保密",
            finding_M12: "可能可疑的网站链接",
            finding_M13: "可能冒充家人",
            finding_M14: "检测到与安全相关的敏感关键词",


            /* Combined findings */

            finding_C01: "威胁并催促立即行动",
            finding_C02: "威胁并要求付款",
            finding_C03: "声称获奖并要求付款",
            finding_C04: "可能冒充家人并要求付款",
            finding_C05: "声称具有官方身份并要求提供安全凭证",
            finding_C06: "要求付款并附上网站链接",
            finding_C07: "要求保密并付款",


            /* URL findings */

            finding_U01: "无效的网址",
            finding_U01_LENGTH: "网址超出检查长度限制",
            finding_U01_CONTROL: "网址包含不寻常的控制字符",
            finding_U02: "不支持的网址格式",
            finding_U03: "实际主机名称之前包含误导性信息",
            finding_U04: "可能冒充知名品牌",
            finding_U05: "其他主机名称中嵌入可信域名",
            finding_U06: "可能仿冒可信主机名称",
            finding_U07: "经编码的国际化域名",
            finding_U08: "使用数字 IP 地址代替域名",
            finding_U09: "未加密的 HTTP 连接",
            finding_U10: "短网址服务",
            finding_U11: "不寻常或可能具有误导性的网址结构",
            finding_U12: "网址中包含可能可疑的词语"

        },


        /* ==================================
           BAHASA MELAYU
           ================================== */

        ms: {
            hostReview: "Saya telah menyemak bahawa nama hos tidak mengandungi maklumat peribadi.",
            clipboardWarning: "Teks yang disalin mungkin kekal dalam papan klip atau sejarahnya.",
            vtWarning: "Maklumat dan hasil imbasan VirusTotal mungkin dikongsi dengan pihak lain. Jangan hantar pautan peribadi atau maklumat sulit.",
            googleWarning: "Google Safe Browsing menyemak ancaman yang diketahui. Tiada ancaman dikesan tidak bermakna selamat.",
            scamwatchDescription: "Ketahui dan laporkan penipuan. Scamwatch tidak menyiasat kes individu atau mendapatkan semula wang.",
            semakDescription: "Semak akaun, nombor telefon atau syarikat yang dilaporkan. Tiada rekod sepadan tidak bermakna selamat.",
            privacyGuide: "Panduan privasi",
            onlineTitle: "Semakan dalam talian",
            onlineRecommend: "Ini tidak bermakna ia selamat. Semakan lanjut dalam talian amat disarankan sebelum bertindak.",
            onlineJump: "Buka alat semakan dalam talian",
            externalPrivacy: "Jangan hantar pautan peribadi, kata laluan, kod keselamatan atau maklumat peribadi. Perkhidmatan luar mempunyai dasar privasi sendiri.",
            hostHelp: "Jika kotak di atas mengandungi satu alamat laman web, salin nama hos dan tampal ke alat semakan. Semakan nama hos mungkin terlepas halaman berbahaya.",
            copyHost: "Salin nama hos",
            hostCopied: "Nama hos disalin.",
            hostInvalid: "Masukkan satu alamat laman web di atas dahulu.",
            hostManual: "Salin nama hos yang dipaparkan secara manual.",
            externalLimit: "Keputusan yang baik tidak menjamin keselamatan. Sahkan sendiri melalui sumber rasmi.",
            offlineExternal: "Internet nampaknya tidak tersedia. Tangguhkan tindakan berisiko; gunakan hubungan rasmi atau bantuan kecemasan.",
            officialResources: "Sumber rasmi pencegahan penipuan",
            externalInstruction: "Buka perkhidmatan di bawah dan hantar hanya maklumat yang telah anda semak.",


            tagline: "BERHENTI · FIKIR · SEMAK",
            home: "Utama",
            language: "Bahasa",

            pageTitle: "🔍 Adakah Ini Penipuan?",
            playground: "Latihan Pautan Tersembunyi",
            playgroundHelp: "Ketahui cara melihat alamat sebenar di sebalik pautan.",
            playgroundTry: "Cuba sendiri",

            introText:
                "Menerima mesej, e-mel atau pautan laman web yang mencurigakan?",

            introInstruction:
                "Salin dan tampalkannya di bawah.",

            developmentNotice:
                "Scam Shield mengesan tanda amaran penipuan yang lazim tetapi tidak dapat mengesahkan bahawa mesej atau laman web itu selamat.",

            inputLabel:
                "Mesej atau pautan laman web",

            inputPlaceholder:
                "Tampal mesej atau pautan anda di sini...",

            inputHelp:
                "Anda juga boleh menaip atau menampal teks terus ke dalam kotak ini.",

            paste: "📋 Tampal",
            checkNow: "Semakan asas",
            clear: "Kosongkan",

            engineUnavailable:
                "Analisis tidak tersedia. Sila muat semula halaman ini atau gunakan Bantuan Kecemasan di bawah.",

            engineReady:
                "Sedia untuk semakan.",

            privacyNotice:
                "🔒 Scam Shield menjalankan analisis pada peranti anda tanpa menghantar mesej anda kepada perkhidmatan luar.",

            pasteSuccess:
                "Kandungan berjaya ditampal.",

            pasteUnavailable:
                "Fungsi tampal automatik tidak tersedia. Sila tampal terus ke dalam kotak.",

            clipboardEmpty:
                "Tiada teks dalam papan klip.",

            inputEmpty:
                "Sila masukkan mesej atau pautan laman web.",

            inputTooLong:
                "Kandungan terlalu panjang untuk disemak. Sila pendekkan kandungan dan cuba lagi.",

            inputCleared:
                "Kandungan telah dikosongkan.",

            analysisFailed:
                "Analisis tidak dapat diselesaikan. Sila sahkan permintaan melalui saluran yang dipercayai.",

            resultHeading:
                "Keputusan semakan",

            suspiciousTitle:
                "Tanda amaran serius dikesan",

            suspiciousDescription:
                "Tanda amaran yang lazim dikaitkan dengan penipuan telah dikesan. Berhenti dan sahkan sebelum mengambil tindakan.",

            cautionTitle:
                "Kemungkinan tanda amaran dikesan",

            cautionDescription:
                "Kemungkinan tanda amaran telah dikesan. Sahkan permintaan melalui saluran yang dipercayai sebelum memberikan respons.",

            noIndicatorsTitle:
                "Tidak dapat dipastikan",

            noIndicatorsDescription:
                "Semakan asas tidak dapat menentukan sama ada kandungan ini selamat. Semakan lanjut disarankan.",

            inconclusiveTitle:
                "Pemeriksaan tidak lengkap",

            inconclusiveDescription:
                "Sebahagian atau semua kandungan tidak dapat disemak. Jangan anggap kandungan itu selamat.",

            whatToDo:
                "Apakah yang perlu saya lakukan?",

            resultLimitation:
                "Semakan pada peranti adalah terhad dan tidak dapat menentukan sama ada mesej atau laman web selamat. Gunakan alat semakan dalam talian yang dipercayai atau hubungi organisasi melalui maklumat hubungan rasmi yang telah disahkan sebelum mengambil tindakan.",

            officialContacts:
                "📖 Cari Maklumat Hubungan Rasmi",

            showDetails:
                "Papar Butiran Analisis",

            analysisType:
                "Jenis analisis",

            typeURL:
                "Pautan laman web",

            typeMessage:
                "Mesej",

            typeMixed:
                "Mesej dan pautan laman web",

            typeUnknown:
                "Tidak dapat ditentukan",

            warningSigns:
                "Tanda amaran",

            noFindings:
                "Semakan asas tidak dapat menentukan sama ada kandungan ini selamat. Semakan lanjut disarankan.",

            websiteAnalysis:
                "Analisis pautan laman web",

            urlCoverage:
                "{checked} daripada {total} pautan yang dikesan telah disemak.",

            noVisibleURLs:
                "Tiada pautan laman web yang dapat dikenal pasti.",

            linkNumber:
                "Pautan {number}",

            linkUnavailable:
                "Pautan ini tidak dapat disemak.",

            assumedHTTPS:
                "HTTPS diandaikan untuk alamat ini.",

            brandNotChecked:
                "Pemilikan rasmi jenama tidak disahkan.",

            analysisCoverage:
                "Apakah yang telah disemak?",

            localAnalysis:
                "Analisis pada peranti",

            senderIdentity:
                "Identiti penghantar",

            hiddenLinks:
                "Destinasi pautan tersembunyi",

            onlineReputation:
                "Reputasi dalam talian",

            notVerified:
                "Tidak disahkan",

            notChecked:
                "Tidak disemak",

            completed:
                "Selesai",

            incomplete:
                "Tidak lengkap",

            unavailable:
                "Tidak tersedia",

            technicalLimitation:
                "Analisis pada peranti tidak dapat mengesahkan penghantar, kandungan laman web, pengalihan alamat atau destinasi pautan tersembunyi.",

            alreadyScammed:
                "Sudah memberikan respons atau memindahkan wang?",

            emergencyDescription:
                "Jika anda telah berkongsi maklumat peribadi, memindahkan wang atau memberikan seseorang akses kepada peranti anda, ambil langkah perlindungan sekarang.",

            emergencyHelp:
                "🆘 Bantuan Kecemasan",

            developmentPreview:
                "Keluaran stabil",

            unknownFinding:
                "Kemungkinan tanda amaran telah dikesan.",


            /* Protective advice */

            advice_pause_and_verify:
                "Berhenti dan sahkan permintaan melalui saluran yang dipercayai sebelum mengambil tindakan.",

            advice_do_not_open_unverified_links:
                "Jangan buka pautan laman web yang belum disahkan.",

            advice_do_not_share_sensitive_information:
                "Jangan dedahkan kata laluan, PIN, kod pengesahan atau maklumat peribadi sensitif.",

            advice_do_not_make_unverified_payments:
                "Jangan pindahkan wang atau membuat bayaran sehingga anda mengesahkan sendiri permintaan itu melalui saluran rasmi.",

            advice_do_not_grant_remote_access:
                "Jangan pasang perisian akses jauh atau benarkan sesiapa mengawal peranti anda.",

            advice_contact_family_using_known_number:
                "Hubungi ahli keluarga menggunakan nombor telefon yang sudah anda ketahui.",

            advice_contact_organisation_independently:
                "Hubungi organisasi melalui maklumat hubungan rasmi yang anda peroleh sendiri.",

            advice_seek_help_from_trusted_person:
                "Bincangkan permintaan itu dengan seseorang yang anda percayai.",

            advice_some_links_not_checked:
                "Sesetengah pautan tidak dapat disemak. Jangan anggap pautan tersebut selamat.",

            advice_no_safety_guarantee:
                "Semakan pada peranti tidak dapat menjamin keselamatan.",


            /* Message findings */

            finding_M01: "Bahasa yang mendesak atau memberi tekanan",
            finding_M02: "Ancaman atau ugutan sekatan akaun",
            finding_M03: "Dakwaan mempunyai kuasa rasmi",
            finding_M04: "Permintaan maklumat peribadi",
            finding_M05: "Permintaan kata laluan atau kod keselamatan",
            finding_M06: "Permintaan bayaran atau pemindahan wang",
            finding_M07: "Kaedah pembayaran luar biasa",
            finding_M08: "Janji pelaburan yang tidak realistik",
            finding_M09: "Dakwaan hadiah atau ganjaran",
            finding_M10: "Permintaan akses jauh kepada peranti",
            finding_M11: "Permintaan untuk merahsiakan sesuatu",
            finding_M12: "Pautan laman web yang mungkin mencurigakan",
            finding_M13: "Kemungkinan penyamaran sebagai ahli keluarga",
            finding_M14: "Kata kunci sensitif berkaitan keselamatan dikesan",


            /* Combined findings */

            finding_C01: "Ancaman disertai desakan segera",
            finding_C02: "Ancaman disertai permintaan bayaran",
            finding_C03: "Dakwaan hadiah disertai permintaan bayaran",
            finding_C04: "Kemungkinan penyamaran sebagai ahli keluarga disertai permintaan bayaran",
            finding_C05: "Dakwaan kuasa rasmi disertai permintaan maklumat keselamatan",
            finding_C06: "Permintaan bayaran disertai pautan laman web",
            finding_C07: "Permintaan merahsiakan sesuatu disertai permintaan bayaran",


            /* URL findings */

            finding_U01: "Alamat laman web tidak sah",
            finding_U01_LENGTH: "Alamat laman web melebihi had semakan",
            finding_U01_CONTROL: "Alamat laman web mengandungi aksara kawalan luar biasa",
            finding_U02: "Format alamat laman web tidak disokong",
            finding_U03: "Maklumat mengelirukan sebelum nama hos sebenar",
            finding_U04: "Kemungkinan penyamaran jenama",
            finding_U05: "Nama domain dipercayai disisipkan dalam nama hos lain",
            finding_U06: "Kemungkinan tiruan nama hos yang dipercayai",
            finding_U07: "Nama domain antarabangsa yang dikodkan",
            finding_U08: "Alamat IP berangka digunakan menggantikan nama domain",
            finding_U09: "Sambungan HTTP tanpa penyulitan",
            finding_U10: "Perkhidmatan pemendekan pautan laman web",
            finding_U11: "Struktur URL luar biasa atau berpotensi mengelirukan",
            finding_U12: "Perkataan yang mungkin mencurigakan dalam alamat laman web"

        }

    };


    /* ======================================
       LANGUAGE VALIDATION
       ====================================== */

    function normaliseLanguage(language) {

        return SUPPORTED_LANGUAGES.includes(language)
            ? language
            : "en";

    }


    /* ======================================
       TRANSLATE TEXT
       ====================================== */

    function translate(key, language = "en", values = {}) {

        const lang = normaliseLanguage(language);

        let result;

        if (Object.hasOwn(translations[lang], key)) {

            result = translations[lang][key];

        } else if (Object.hasOwn(translations.en, key)) {

            result = translations.en[key];

        } else {

            result = key;

        }

        return result.replace(
            /\{([a-zA-Z0-9_]+)\}/g,
            (match, name) => {

                return Object.hasOwn(values, name)
                    ? String(values[name])
                    : match;

            }
        );

    }


    /* ======================================
       CLASSIFICATION TRANSLATION
       ====================================== */

    function classificationKeys(classification) {

        switch (classification) {

            case "suspicious":

                return {
                    title: "suspiciousTitle",
                    description: "suspiciousDescription"
                };

            case "caution":

                return {
                    title: "cautionTitle",
                    description: "cautionDescription"
                };

            case "no_local_indicators":

                return {
                    title: "noIndicatorsTitle",
                    description: "noIndicatorsDescription"
                };

            default:

                return {
                    title: "inconclusiveTitle",
                    description: "inconclusiveDescription"
                };

        }

    }


    /* ======================================
       FINDING TRANSLATION
       ====================================== */

    function translateFinding(id, language = "en") {

        const key = "finding_" + id;

        if (!Object.hasOwn(translations.en, key)) {

            return translate(
                "unknownFinding",
                language
            );

        }

        return translate(key, language);

    }


    /* ======================================
       ADVICE TRANSLATION
       ====================================== */

    function translateAdvice(id, language = "en") {

        const key = "advice_" + id;

        if (!Object.hasOwn(translations.en, key)) {

            return translate(
                "advice_pause_and_verify",
                language
            );

        }

        return translate(key, language);

    }


    /* ======================================
       APPLY STATIC PAGE TRANSLATIONS
       ====================================== */

    function applyLanguage(language, root = document) {

        const lang = normaliseLanguage(language);

        root.querySelectorAll("[data-i18n]")
            .forEach(element => {

                const key = element.dataset.i18n;

                element.textContent =
                    translate(key, lang);

            });

        root.querySelectorAll("[data-i18n-placeholder]")
            .forEach(element => {

                const key =
                    element.dataset.i18nPlaceholder;

                element.placeholder =
                    translate(key, lang);

            });

        document.documentElement.lang = lang;

        document.title =
            translate("pageTitle", lang)
                .replace(/^🔍\s*/, "") +
            " — Scam Shield";

        return lang;

    }


    /* ======================================
       PROTECT TRANSLATION DATA
       ====================================== */

    Object.values(translations)
        .forEach(dictionary => {

            Object.freeze(dictionary);

        });

    Object.freeze(translations);
    Object.freeze(SUPPORTED_LANGUAGES);


    /* ======================================
       PUBLIC MODULE
       ====================================== */

    global.ScamShieldInvestigationI18n =
        Object.freeze({

            version: VERSION,

            supportedLanguages:
                SUPPORTED_LANGUAGES,

            translations,

            normaliseLanguage,

            translate,

            classificationKeys,

            translateFinding,

            translateAdvice,

            applyLanguage

        });

})(globalThis);
