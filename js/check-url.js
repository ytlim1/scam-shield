
(function () {
    "use strict";

    function initialize() {

        const get = id => document.getElementById(id);

        const form = get("urlForm");
        const input = get("urlInput");
        const languageSelect = get("urlLanguage");

        const analyzeButton = get("analyzeButton");
        const clearButton = get("clearButton");
        const engineStatus = get("engineStatus");

        const resultPanel = get("resultPanel");
        const resultHeading = get("resultHeading");

        const classificationBox = get("classificationBox");
        const classificationText = get("classificationText");
        const classificationDescription =
            get("classificationDescription");

        const hostnameSection = get("hostnameSection");
        const resultHostname = get("resultHostname");
        const assumedScheme = get("assumedScheme");

        const findingsList = get("findingsList");
        const localCoverage = get("localCoverage");
        const brandCoverage = get("brandCoverage");

        const recommendationText =
            get("recommendationText");

        const engineVersion = get("engineVersion");

        const engine = window.ScamShieldURL;
        const i18n = window.ScamShieldURLI18n;

        let currentLanguage = "en";
        let currentResult = null;
        let engineFailed = false;

        // No production brand data has been verified yet.
        // Do not silently claim that brand checks were run.

        const brandReferences = [];

        const allowedClassifications = new Set([
            "invalid_input",
            "suspicious_indicators",
            "caution",
            "no_local_indicators"
        ]);

        const allowedSeverities = new Set([
            "high",
            "medium",
            "low",
            "error"
        ]);

        // ----------------------------------------------------
        // Translation
        // ----------------------------------------------------

        function tr(key, variables = {}) {
            return i18n.translate(
                key,
                currentLanguage,
                variables
            );
        }

        function loadLanguage() {
            try {
                const saved = localStorage.getItem(
                    "scamShieldLanguage"
                );

                if (i18n.validLanguage(saved)) {
                    return saved;
                }
            } catch (error) {
                // Storage may be unavailable.
                // Continue with English.
            }

            return "en";
        }

        function saveLanguage(language) {
            try {
                localStorage.setItem(
                    "scamShieldLanguage",
                    language
                );
            } catch (error) {
                // Language remains usable for this session.
            }
        }

        function engineAvailable() {
            return (
                !engineFailed &&
                engine &&
                typeof engine.analyze === "function"
            );
        }

        function updateEngineStatus() {
            const ready = Boolean(engineAvailable());

            analyzeButton.disabled = !ready;

            engineStatus.textContent = tr(
                ready
                    ? "engineReady"
                    : "engineUnavailable"
            );

            engineVersion.textContent =
                ready && typeof engine.version === "string"
                    ? "URL Engine " + engine.version
                    : "";
        }

        function applyLanguage() {

            document.documentElement.lang =
                currentLanguage;

            document.title =
                tr("pageTitle") + " | Scam Shield";

            document.querySelectorAll("[data-i18n]")
                .forEach(element => {
                    element.textContent =
                        tr(element.dataset.i18n);
                });

            languageSelect.value = currentLanguage;

            updateEngineStatus();

            // Re-render the existing result.
            // No need to analyse the URL again.

            if (currentResult) {
                renderResult(currentResult, false);
            }
        }

        // ----------------------------------------------------
        // Findings
        // ----------------------------------------------------

        function createFindingElement(finding) {

            const item = document.createElement("li");

            const severity = allowedSeverities.has(
                finding.severity
            )
                ? finding.severity
                : "low";

            item.className = "finding " + severity;

            const label = document.createElement("span");

            label.className = "finding-label";
            label.textContent = tr(severity);

            const description =
                document.createElement("span");

            const details = finding.details || {};

            const variables = {
                brand:
                    typeof details.brand === "string"
                        ? details.brand
                        : "—",

                keywords:
                    Array.isArray(details.keywords)
                        ? details.keywords.join(", ")
                        : "—"
            };

            description.textContent = tr(
                finding.id,
                variables
            );

            item.append(label, description);

            return item;
        }

        // ----------------------------------------------------
        // Result rendering
        // ----------------------------------------------------

        function renderResult(result, moveFocus = true) {

            if (
                !result ||
                !allowedClassifications.has(
                    result.classification
                ) ||
                !Array.isArray(result.findings)
            ) {
                throw new Error(
                    "Invalid analysis result"
                );
            }

            const classification =
                result.classification;

            classificationBox.className =
                "classification " + classification;

            classificationText.textContent =
                tr(classification);

            classificationDescription.textContent =
                tr(classification + "_desc");

            const showHostname =
                result.valid === true &&
                typeof result.hostname === "string" &&
                result.hostname.length > 0;

            hostnameSection.hidden = !showHostname;

            resultHostname.textContent =
                showHostname
                    ? result.hostname
                    : "";

            assumedScheme.hidden = !(
                showHostname &&
                result.assumedHTTPS === true
            );

            findingsList.replaceChildren();

            if (result.findings.length === 0) {

                const item =
                    document.createElement("li");

                item.className = "finding";

                item.textContent = tr("noFindings");

                findingsList.appendChild(item);

            } else {

                for (const finding of result.findings) {

                    findingsList.appendChild(
                        createFindingElement(finding)
                    );

                }
            }

            localCoverage.textContent = tr(
                result.valid === true
                    ? "completed"
                    : "notCompleted"
            );

            brandCoverage.textContent = tr(
                result.brandCheckPerformed === true
                    ? "completed"
                    : "notChecked"
            );

            let recommendation;

            if (classification === "invalid_input") {

                recommendation = "recommendInvalid";

            } else if (
                classification === "no_local_indicators"
            ) {

                recommendation = "recommendNeutral";

            } else {

                recommendation = "recommendCaution";
            }

            recommendationText.textContent =
                tr(recommendation);

            resultPanel.hidden = false;

            if (moveFocus) {

                resultHeading.focus({
                    preventScroll: true
                });

                resultPanel.scrollIntoView({
                    block: "start",
                    behavior: "auto"
                });
            }
        }

        // ----------------------------------------------------
        // Clear analysis
        // ----------------------------------------------------

        function clearResult() {

            currentResult = null;

            resultPanel.hidden = true;

            resultHostname.textContent = "";
            classificationText.textContent = "";
            classificationDescription.textContent = "";
            recommendationText.textContent = "";
            localCoverage.textContent = "";
            brandCoverage.textContent = "";

            findingsList.replaceChildren();

            hostnameSection.hidden = true;
            assumedScheme.hidden = true;
        }

        function clearAll(moveFocus = true) {

            input.value = "";

            clearResult();

            if (moveFocus) {
                input.focus();
            }
        }

        // ----------------------------------------------------
        // Fail safely if translation module is unavailable.
        // Static English guidance remains visible.
        // ----------------------------------------------------

        if (
            !i18n ||
            typeof i18n.translate !== "function" ||
            typeof i18n.validLanguage !== "function"
        ) {

            analyzeButton.disabled = true;
            languageSelect.disabled = true;

            engineStatus.textContent =
                "Analysis unavailable. Do not open the suspicious link.";

            form.addEventListener("submit", event => {
                event.preventDefault();
            });

            clearButton.addEventListener("click", () => {
                clearAll();
            });

            return;
        }

        // ----------------------------------------------------
        // User actions
        // ----------------------------------------------------

        form.addEventListener("submit", event => {

            event.preventDefault();

            if (!engineAvailable()) {
                updateEngineStatus();
                return;
            }

            clearResult();

            try {

                currentResult = engine.analyze(
                    input.value,
                    {
                        brands: brandReferences
                    }
                );

                renderResult(currentResult);

            } catch (error) {

                clearResult();

                // Do not log the submitted URL or
                // exception details that might contain it.

                engineFailed = true;

                updateEngineStatus();
            }
        });

        clearButton.addEventListener("click", () => {
            clearAll();
        });

        // Prevent a previous result from being mistaken
        // for the result of a newly edited URL.

        input.addEventListener("input", () => {
            clearResult();
        });

        languageSelect.addEventListener("change", () => {

            const selected = languageSelect.value;

            if (!i18n.validLanguage(selected)) {
                languageSelect.value = currentLanguage;
                return;
            }

            currentLanguage = selected;

            saveLanguage(currentLanguage);

            applyLanguage();
        });

        // Clear submitted URLs before leaving the page.
        // Do not retain them in localStorage or history.

        window.addEventListener("pagehide", () => {
            clearAll(false);
        });

        window.addEventListener("pageshow", event => {

            if (event.persisted) {
                clearAll(false);
            }

            const savedLanguage = loadLanguage();

            if (savedLanguage !== currentLanguage) {
                currentLanguage = savedLanguage;
                applyLanguage();
            }
        });

        // ----------------------------------------------------
        // Initialization
        // ----------------------------------------------------

        currentLanguage = loadLanguage();

        clearAll(false);

        applyLanguage();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialize,
            { once: true }
        );

    } else {

        initialize();
    }

})();
