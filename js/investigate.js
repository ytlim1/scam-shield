/* ==========================================
   SCAM SHIELD
   Unified Investigation Interface Controller
   Version: 1.0.0-dev.2

   Local analysis
   Four-language interface
   User-initiated clipboard access
   No external API
   No persistent message storage
   ========================================== */

(function () {

    "use strict";

    const VERSION = "1.0.0-dev.2";

    const LANGUAGE_KEY = "scamShieldLanguage";

    const MAX_LENGTH = 30000;

    const SUPPORTED_LANGUAGES = [
        "en",
        "zh-Hant",
        "zh-Hans",
        "ms"
    ];

    const CLASSIFICATIONS = [
        "suspicious",
        "caution",
        "no_local_indicators",
        "inconclusive"
    ];


    /* ======================================
       INITIALISATION
       ====================================== */

    function initialise() {

        const elements = {};

        const requiredIDs = [

            "investigateLanguage",
            "investigationForm",
            "investigationInput",
            "pasteButton",
            "checkButton",
            "clearButton",
            "engineStatus",
            "inputStatus",
            "resultPanel",
            "resultHeading",
            "classificationBox",
            "classificationTitle",
            "classificationDescription",
            "adviceList",
            "analysisDetails",
            "analysisTypeValue",
            "findingsList",
            "noFindings",
            "urlDetailsSection",
            "urlCoverage",
            "urlResultsList",
            "localAnalysisStatus"

        ];

        for (const id of requiredIDs) {

            const element =
                document.getElementById(id);

            if (!element) {

                console.error(
                    "Investigation interface incomplete:",
                    id
                );

                return;

            }

            elements[id] = element;

        }


        /* Prevent accidental form submission */

        elements.investigationForm.addEventListener(
            "submit",
            event => event.preventDefault()
        );


        const i18n =
            globalThis.ScamShieldInvestigationI18n;

        const engine =
            globalThis.ScamShieldInvestigation;


        /* ==================================
           SESSION STATE
           ================================== */

        let language = "en";

        let lastResult = null;

        let statusKey = null;

        let inputRevision = 0;

        let pasteSequence = 0;

        let pastePending = false;


        /* ==================================
           LANGUAGE PREFERENCES
           ================================== */

        function readLanguage() {

            try {

                const saved =
                    localStorage.getItem(LANGUAGE_KEY);

                if (SUPPORTED_LANGUAGES.includes(saved)) {

                    return saved;

                }

            } catch (error) {

                // Storage may be unavailable.

            }

            return "en";

        }


        function saveLanguage(value) {

            try {

                localStorage.setItem(
                    LANGUAGE_KEY,
                    value
                );

            } catch (error) {

                // Analysis remains operational.

            }

        }


        function t(key, values = {}) {

            return i18n.translate(
                key,
                language,
                values
            );

        }


        /* ==================================
           MODULE AVAILABILITY
           ================================== */

        function modulesReady() {

            return Boolean(

                i18n &&
                typeof i18n.translate === "function" &&
                typeof i18n.applyLanguage === "function" &&
                typeof i18n.classificationKeys === "function" &&
                typeof i18n.translateFinding === "function" &&
                typeof i18n.translateAdvice === "function" &&

                engine &&
                typeof engine.investigate === "function" &&

                globalThis.ScamShieldURL &&
                typeof globalThis.ScamShieldURL.analyze === "function" &&

                globalThis.ScamShieldMessageRules &&
                Array.isArray(
                    globalThis.ScamShieldMessageRules.rules
                ) &&

                globalThis.ScamShieldMessageEngine &&
                typeof globalThis.ScamShieldMessageEngine.analyse === "function"

            );

        }


        /* ==================================
           STATUS MESSAGES
           ================================== */

        function showStatus(key) {

            statusKey = key;

            elements.inputStatus.textContent =
                t(key);

            elements.inputStatus.hidden = false;

        }


        function hideStatus() {

            statusKey = null;

            elements.inputStatus.textContent = "";

            elements.inputStatus.hidden = true;

        }


        function updateEngineStatus() {

            const ready = modulesReady();

            const key = ready
                ? "engineReady"
                : "engineUnavailable";

            elements.engineStatus.dataset.i18n =
                key;

            elements.engineStatus.textContent =
                t(key);

            elements.engineStatus.hidden = ready;

            elements.checkButton.disabled =
                !ready;

            return ready;

        }


        /* ==================================
           SAFE DOM HELPERS
           ================================== */

        function appendListItem(list, text) {

            const item =
                document.createElement("li");

            item.textContent = text;

            list.appendChild(item);

            return item;

        }


        function normaliseClassification(value) {

            return CLASSIFICATIONS.includes(value)
                ? value
                : "inconclusive";

        }


        /* ==================================
           CLEAR ANALYSIS RESULTS
           ================================== */

        function clearResult() {

            lastResult = null;

            elements.resultPanel.hidden = true;

            elements.analysisDetails.open = false;

            delete elements.classificationBox
                .dataset.classification;

            elements.classificationTitle.textContent = "";

            elements.classificationDescription.textContent = "";

            elements.adviceList.replaceChildren();

            elements.findingsList.replaceChildren();

            elements.urlResultsList.replaceChildren();

            elements.analysisTypeValue.textContent = "";

            elements.urlCoverage.textContent = "";

            elements.localAnalysisStatus.textContent = "";

            elements.noFindings.hidden = true;

            elements.urlDetailsSection.hidden = true;

        }


        /* ==================================
           INPUT CHANGE
           ================================== */

        function inputChanged() {

            inputRevision++;

            clearResult();

            hideStatus();

        }


        /* ==================================
           CLEAR ALL CONTENT
           ================================== */

        function clearContent(showConfirmation = true) {

            inputRevision++;

            pasteSequence++;

            pastePending = false;

            elements.pasteButton.disabled = false;

            elements.investigationInput.value = "";

            clearResult();

            hideStatus();

            if (showConfirmation) {

                showStatus("inputCleared");

                elements.investigationInput.focus();

            }

        }


        /* ==================================
           USER-INITIATED CLIPBOARD ACCESS
           ================================== */

        async function pasteContent() {

            if (pastePending) {

                return;

            }

            hideStatus();

            if (
                !navigator.clipboard ||
                typeof navigator.clipboard.readText !== "function"
            ) {

                showStatus("pasteUnavailable");

                elements.investigationInput.focus();

                return;

            }

            const requestID = ++pasteSequence;

            const originalRevision = inputRevision;

            pastePending = true;

            elements.pasteButton.disabled = true;

            try {

                const text =
                    await navigator.clipboard.readText();

                // Ignore an outdated clipboard response
                // if the user has edited or cleared input.

                if (
                    requestID !== pasteSequence ||
                    originalRevision !== inputRevision
                ) {

                    return;

                }

                if (
                    typeof text !== "string" ||
                    !text.trim()
                ) {

                    showStatus("clipboardEmpty");

                    return;

                }

                if (text.length > MAX_LENGTH) {

                    showStatus("inputTooLong");

                    return;

                }

                elements.investigationInput.value =
                    text;

                inputChanged();

                showStatus("pasteSuccess");

            } catch (error) {

                if (
                    requestID === pasteSequence &&
                    originalRevision === inputRevision
                ) {

                    showStatus("pasteUnavailable");

                    elements.investigationInput.focus();

                }

            } finally {

                if (requestID === pasteSequence) {

                    pastePending = false;

                    elements.pasteButton.disabled = false;

                }

            }

        }


        /* ==================================
           ANALYSIS TYPE
           ================================== */

        function renderAnalysisType(result) {

            let key = "typeUnknown";

            if (result.inputType === "url") {

                key = "typeURL";

            } else if (
                result.inputType === "message"
            ) {

                const detectedCount =
                    result.urlAnalysis?.detectedCount || 0;

                key = detectedCount > 0
                    ? "typeMixed"
                    : "typeMessage";

            }

            elements.analysisTypeValue.textContent =
                t(key);

        }


        /* ==================================
           PROTECTIVE ADVICE
           ================================== */

        function renderAdvice(result) {

            elements.adviceList.replaceChildren();

            const advice = new Set(

                Array.isArray(result.advice)
                    ? result.advice
                    : []

            );

            // Always provide the basic protective action.

            advice.add("pause_and_verify");

            // Include essential precautions even when
            // the detection rules find no warning signs.

            advice.add(
                "do_not_open_unverified_links"
            );

            advice.add(
                "do_not_share_sensitive_information"
            );

            advice.add(
                "do_not_make_unverified_payments"
            );

            if (
                result.urlAnalysis?.status === "incomplete" ||
                result.urlAnalysis?.status === "unavailable"
            ) {

                advice.add("some_links_not_checked");

            }

            // Display important advice first.

            const priority = [

                "pause_and_verify",

                "do_not_make_unverified_payments",

                "do_not_share_sensitive_information",

                "do_not_grant_remote_access",

                "do_not_open_unverified_links",

                "contact_family_using_known_number",

                "contact_organisation_independently",

                "seek_help_from_trusted_person",

                "some_links_not_checked"

            ];

            for (const id of priority) {

                if (advice.has(id)) {

                    appendListItem(

                        elements.adviceList,

                        i18n.translateAdvice(
                            id,
                            language
                        )

                    );

                }

            }

            // The safety limitation is already displayed
            // separately below the advice list.

        }


        /* ==================================
           WARNING SIGNS
           ================================== */

        function renderFindings(result) {

            elements.findingsList.replaceChildren();

            const findings = Array.isArray(
                result.findings
            )
                ? result.findings
                : [];

            const displayed = new Set();

            for (const finding of findings) {

                if (
                    !finding ||
                    typeof finding.id !== "string" ||
                    displayed.has(finding.id)
                ) {

                    continue;

                }

                displayed.add(finding.id);

                appendListItem(

                    elements.findingsList,

                    i18n.translateFinding(
                        finding.id,
                        language
                    )

                );

            }

            elements.noFindings.hidden = !(

                displayed.size === 0 &&

                result.valid === true &&

                result.classification ===
                    "no_local_indicators"

            );

        }


        /* ==================================
           INDIVIDUAL URL RESULT
           ================================== */

        function renderURLItem(link, position) {

            const item =
                document.createElement("li");

            const heading =
                document.createElement("strong");

            heading.textContent = t(
                "linkNumber",
                { number: position }
            );

            item.appendChild(heading);

            if (!link || link.valid !== true) {

                const message =
                    document.createElement("p");

                message.textContent =
                    t("linkUnavailable");

                item.appendChild(message);

                return item;

            }


            /* Hostname is displayed as plain text.

               Never create a clickable link from
               untrusted user input. */

            if (
                typeof link.hostname === "string" &&
                link.hostname
            ) {

                const paragraph =
                    document.createElement("p");

                const hostname =
                    document.createElement("bdi");

                hostname.dir = "ltr";

                hostname.textContent =
                    link.hostname;

                paragraph.appendChild(hostname);

                item.appendChild(paragraph);

            }


            const classification =
                normaliseClassification(
                    link.classification
                );

            const keys =
                i18n.classificationKeys(
                    classification
                );

            const assessment =
                document.createElement("p");

            assessment.textContent =
                t(keys.title);

            item.appendChild(assessment);


            if (
                Array.isArray(link.findings) &&
                link.findings.length > 0
            ) {

                const list =
                    document.createElement("ul");

                const displayed = new Set();

                for (const finding of link.findings) {

                    if (
                        !finding ||
                        typeof finding.id !== "string" ||
                        displayed.has(finding.id)
                    ) {

                        continue;

                    }

                    displayed.add(finding.id);

                    appendListItem(

                        list,

                        i18n.translateFinding(
                            finding.id,
                            language
                        )

                    );

                }

                item.appendChild(list);

            }


            if (link.assumedHTTPS === true) {

                const note =
                    document.createElement("p");

                note.textContent =
                    t("assumedHTTPS");

                item.appendChild(note);

            }


            if (link.brandCheckPerformed !== true) {

                const note =
                    document.createElement("p");

                note.textContent =
                    t("brandNotChecked");

                item.appendChild(note);

            }

            return item;

        }


        /* ==================================
           URL ANALYSIS COVERAGE
           ================================== */

        function renderURLAnalysis(result) {

            elements.urlResultsList.replaceChildren();

            elements.urlCoverage.textContent = "";

            const analysis = result.urlAnalysis;

            if (!analysis) {

                elements.urlDetailsSection.hidden = true;

                return;

            }

            elements.urlDetailsSection.hidden = false;

            if (
                analysis.status === "no_visible_urls"
            ) {

                elements.urlCoverage.textContent =
                    t("noVisibleURLs");

                return;

            }

            elements.urlCoverage.textContent = t(

                "urlCoverage",

                {
                    checked: analysis.checkedCount || 0,
                    total: analysis.detectedCount || 0
                }

            );

            if (Array.isArray(analysis.results)) {

                analysis.results.forEach(
                    (link, index) => {

                        elements.urlResultsList.appendChild(

                            renderURLItem(
                                link,
                                index + 1
                            )

                        );

                    }
                );

            }

        }


        /* ==================================
           OVERALL ANALYSIS COVERAGE
           ================================== */

        function renderCoverage(result) {

            let key = "completed";

            if (

                result.valid !== true ||

                result.classification ===
                    "inconclusive" ||

                result.urlAnalysis?.status ===
                    "incomplete" ||

                result.urlAnalysis?.status ===
                    "unavailable"

            ) {

                key = "incomplete";

            }

            if (
                typeof result.reason === "string" &&
                result.reason.endsWith("_unavailable")
            ) {

                key = "unavailable";

            }

            elements.localAnalysisStatus.textContent =
                t(key);

        }


        /* ==================================
           DISPLAY COMPLETE RESULT
           ================================== */

        function renderResult(result, moveFocus = false) {

            const classification =
                normaliseClassification(
                    result.classification
                );

            const keys =
                i18n.classificationKeys(
                    classification
                );

            elements.classificationBox
                .dataset.classification =
                    classification;

            elements.classificationTitle.textContent =
                t(keys.title);

            elements.classificationDescription.textContent =
                t(keys.description);

            renderAdvice(result);

            renderAnalysisType(result);

            renderFindings(result);

            renderURLAnalysis(result);

            renderCoverage(result);

            const recommendation = document.getElementById("onlineRecommendation");
            if (recommendation) recommendation.hidden = classification === "suspicious";
            elements.resultPanel.hidden = false;

            if (moveFocus) {

                elements.resultHeading.focus();

                elements.resultHeading.scrollIntoView({

                    behavior: "auto",

                    block: "start"

                });

            }

        }


        /* ==================================
           FALLBACK ANALYSIS RESULT
           ================================== */

        function fallbackResult() {

            return {

                valid: false,

                inputType: "unknown",

                classification: "inconclusive",

                reason: "analysis_failed",

                findings: [],

                urlAnalysis: null,

                advice: [

                    "pause_and_verify",

                    "no_safety_guarantee"

                ]

            };

        }


        /* ==================================
           RUN INVESTIGATION
           ================================== */

        function runInvestigation() {

            hideStatus();

            clearResult();

            if (!updateEngineStatus()) {

                return;

            }

            const input =
                elements.investigationInput.value;

            if (!input.trim()) {

                showStatus("inputEmpty");

                elements.investigationInput.focus();

                return;

            }

            if (input.length > MAX_LENGTH) {

                showStatus("inputTooLong");

                elements.investigationInput.focus();

                return;

            }

            try {

                const result =
                    engine.investigate(input);

                if (
                    !result ||
                    typeof result !== "object" ||
                    !CLASSIFICATIONS.includes(
                        result.classification
                    )
                ) {

                    throw new Error(
                        "Invalid investigation result"
                    );

                }

                lastResult = result;

                renderResult(lastResult, true);

            } catch (error) {

                // Never log the user's input.

                lastResult = fallbackResult();

                showStatus("analysisFailed");

                renderResult(lastResult, true);

            }

        }


        /* ==================================
           CHANGE INTERFACE LANGUAGE
           ================================== */

        function changeLanguage(value, persist = true) {

            language =
                SUPPORTED_LANGUAGES.includes(value)
                    ? value
                    : "en";

            i18n.applyLanguage(language);

            elements.investigateLanguage.value =
                language;

            if (persist) {

                saveLanguage(language);

            }

            updateEngineStatus();

            if (statusKey) {

                elements.inputStatus.textContent =
                    t(statusKey);

            }

            // Translate the existing result without
            // analysing the user's input again.

            if (lastResult) {

                renderResult(lastResult, false);

            }

        }


        /* ==================================
           PRIVACY ON PAGE EXIT
           ================================== */

        function clearSessionOnExit() {

            inputRevision++;

            pasteSequence++;

            pastePending = false;

            elements.pasteButton.disabled = false;

            elements.investigationInput.value = "";

            clearResult();

            hideStatus();

        }


        /* ==================================
           TRANSLATION FAILURE FALLBACK
           ================================== */

        if (
            !i18n ||
            typeof i18n.translate !== "function" ||
            typeof i18n.applyLanguage !== "function"
        ) {

            // Static English notice and emergency
            // navigation remain available.

            return;

        }


        /* ==================================
           REGISTER EVENT HANDLERS
           ================================== */

        elements.investigationForm.addEventListener(

            "submit",

            event => {

                event.preventDefault();

                runInvestigation();

            }

        );


        elements.investigationInput.addEventListener(

            "input",

            inputChanged

        );


        elements.pasteButton.addEventListener(

            "click",

            pasteContent

        );


        elements.clearButton.addEventListener(

            "click",

            () => clearContent(true)

        );


        elements.investigateLanguage.addEventListener(

            "change",

            event => changeLanguage(
                event.target.value
            )

        );


        window.addEventListener(

            "pagehide",

            clearSessionOnExit

        );


        window.addEventListener(

            "pageshow",

            event => {

                if (event.persisted) {

                    clearSessionOnExit();

                    changeLanguage(
                        readLanguage(),
                        false
                    );

                }

            }

        );


        /* ==================================
           ACTIVATE INTERFACE
           ================================== */

        clearResult();

        hideStatus();

        elements.investigationInput.value = "";

        elements.investigateLanguage.disabled = false;

        elements.pasteButton.disabled = false;

        elements.clearButton.disabled = false;

        changeLanguage(
            readLanguage(),
            false
        );

        console.info(

            "Scam Shield investigation controller",

            VERSION

        );

    }


    /* ======================================
       START CONTROLLER
       ====================================== */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialise,

            { once: true }

        );

    } else {

        initialise();

    }

})();
