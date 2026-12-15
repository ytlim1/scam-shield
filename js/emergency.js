
"use strict";

/* ==========================================
   SCAM SHIELD
   Multilingual Emergency Assistance
   Application version: v0.3.0-dev
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const countries = {
    AU: {
      key: "australia",
      file: "./data/emergency/au.json"
    },
    MY: {
      key: "malaysia",
      file: "./data/emergency/my.json"
    }
  };

  const expectedPriorities = {
    E01: 3,
    E02: 2,
    E03: 1,
    E04: 1,
    E05: 1,
    E06: 2,
    E07: 1
  };

  const expectedScenarioIds =
    Object.keys(expectedPriorities);

  const paymentKeys = [
    "bank_transfer",
    "card",
    "gift_card",
    "cryptocurrency",
    "payment_app",
    "cash_by_post"
  ];

  const countrySelect =
    document.getElementById("emergencyCountry");

  const languageSelect =
    document.getElementById("emergencyLanguage");

  const languageNotice =
    document.getElementById("languageNotice");

  const datasetStatus =
    document.getElementById("datasetStatus");

  const connectionStatus =
    document.getElementById("connectionStatus");

  const fallbackPanel =
    document.getElementById("fallbackPanel");

  const scenarioPanel =
    document.getElementById("scenarioPanel");

  const scenarioList =
    document.getElementById("scenarioList");

  const detailPanel =
    document.getElementById("detailPanel");

  const detailTitle =
    document.getElementById("detailTitle");

  const detailPriority =
    document.getElementById("detailPriority");

  const detailSummary =
    document.getElementById("detailSummary");

  const detailContent =
    document.getElementById("detailContent");

  const detailReview =
    document.getElementById("detailReview");

  const backButton =
    document.getElementById("backToScenarios");

  let currentDataset = null;
  let currentScenarioId = null;
  let currentCountry = "";
  let contentLanguage = "en";
  let requestSequence = 0;
  let lastSelectedButton = null;
  let loadState = "idle";
  let usingFallback = false;

  // Temporary session state.
  // Never stored locally or transmitted.
  const checklistState = new Map();
  const paymentState = new Map();

  const supportedLanguages = [
    "en", "zh-Hant", "zh-Hans", "ms"
  ];

  const requiredElements = [
    countrySelect,
    languageSelect,
    languageNotice,
    datasetStatus,
    connectionStatus,
    fallbackPanel,
    scenarioPanel,
    scenarioList,
    detailPanel,
    detailTitle,
    detailPriority,
    detailSummary,
    detailContent,
    detailReview,
    backButton
  ];

  if (requiredElements.some(element => !element)) {
    console.error("Emergency interface is incomplete.");
    return;
  }

  /* ==========================================
     LANGUAGE HELPERS
     ========================================== */

  function interfaceLanguage() {

    const selected = languageSelect.value;

    return supportedLanguages.includes(selected)
      ? selected
      : "en";
  }

  function ui(key, variables = {}) {

    if (typeof emergencyTranslate !== "function") {
      return key;
    }

    return emergencyTranslate(
      key,
      interfaceLanguage(),
      variables
    );
  }

  function tr(key, variables = {}) {

    if (typeof emergencyTranslate !== "function") {
      return key;
    }

    return emergencyTranslate(
      key,
      contentLanguage,
      variables
    );
  }

  function countryName(country) {

    return validCountry(country)
      ? ui(countries[country].key)
      : "";
  }

  function getContent(entry) {

    if (
      typeof emergencyContent === "undefined"
    ) {
      return null;
    }

    return emergencyContent.getContent(
      entry,
      contentLanguage
    );
  }

  function updateLanguageNotice() {

    languageNotice.lang = interfaceLanguage();

    if (currentDataset && usingFallback) {

      languageNotice.textContent =
        ui("languageUnavailable");

      languageNotice.hidden = false;

    } else {

      // The existing development preview banner
      // remains visible above the country selector.
      languageNotice.textContent = "";
      languageNotice.hidden = true;
    }
  }

  function resolveContentLanguage() {

    if (!currentDataset) return false;

    if (
      typeof emergencyContent === "undefined" ||
      typeof emergencyContent.resolveLanguage
        !== "function"
    ) {
      return false;
    }

    const result =
      emergencyContent.resolveLanguage(
        currentDataset,
        interfaceLanguage()
      );

    if (!result.valid) {

      console.error(
        "Emergency content validation failed",
        result.errors
      );

      return false;
    }

    contentLanguage = result.language;
    usingFallback = result.fallback;

    scenarioPanel.lang = contentLanguage;
    detailPanel.lang = contentLanguage;

    if (usingFallback) {
      console.warn(
        "Emergency language fallback",
        result.errors
      );
    }

    updateLanguageNotice();

    return true;
  }

  /* ==========================================
     COUNTRY PREFERENCE
     ========================================== */

  function validCountry(value) {
    return value === "AU" || value === "MY";
  }

  function getSavedCountry() {

    try {

      const saved = localStorage.getItem(
        "scamShieldCountry"
      );

      return validCountry(saved) ? saved : "";

    } catch {
      return "";
    }
  }

  function saveCountry(country) {

    if (!validCountry(country)) return;

    try {

      localStorage.setItem(
        "scamShieldCountry",
        country
      );

    } catch {
      // Continue without persistent storage.
    }
  }

  /* ==========================================
     BASE DATASET VALIDATION
     ========================================== */

  function isObject(value) {

    return value !== null &&
      typeof value === "object" &&
      !Array.isArray(value);
  }

  function hasOwn(object, key) {

    return Object.prototype.hasOwnProperty.call(
      object,
      key
    );
  }

  function validText(value) {

    return typeof value === "string" &&
      value.trim().length > 0;
  }

  function validTextArray(value) {

    return Array.isArray(value) &&
      value.length > 0 &&
      value.every(validText);
  }

  function validReferences(value, registry) {

    return validTextArray(value) &&
      new Set(value).size === value.length &&
      value.every(id => hasOwn(registry, id));
  }

  function validDate(value) {

    if (
      typeof value !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
      return false;
    }

    const date = new Date(value);

    return !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === value;
  }

  function validHttps(value) {

    if (!validText(value)) return false;

    try {

      const url = new URL(value);

      return url.protocol === "https:" &&
        !url.username &&
        !url.password &&
        !url.port;

    } catch {
      return false;
    }
  }

  function validateSources(sources) {

    if (
      !isObject(sources) ||
      Object.keys(sources).length === 0
    ) {
      return false;
    }

    return Object.values(sources).every(source =>
      isObject(source) &&
      validText(source.name) &&
      validHttps(source.url)
    );
  }

  function validateContacts(contacts, sources) {

    if (
      !isObject(contacts) ||
      !hasOwn(contacts, "bank") ||
      !hasOwn(contacts, "emergency")
    ) {
      return false;
    }

    for (const [id, contact] of
         Object.entries(contacts)) {

      if (
        !isObject(contact) ||
        !validText(contact.name)
      ) {
        return false;
      }

      if (!validReferences(
        contact.source_ids,
        sources
      )) {
        return false;
      }

      if (
        !isObject(contact.translations) ||
        !isObject(contact.translations.en)
      ) {
        return false;
      }

      const content = contact.translations.en;

      if (!validText(content.purpose)) {
        return false;
      }

      if (
        hasOwn(content, "instruction") &&
        !validText(content.instruction)
      ) {
        return false;
      }

      if (id === "bank") {

        if (
          contact.type !== "directory" ||
          !validText(content.instruction)
        ) {
          return false;
        }

      } else {

        if (!["pending", "verified"].includes(
          contact.verification_status
        )) {
          return false;
        }
      }

      if (
        hasOwn(contact, "website") &&
        !validHttps(contact.website)
      ) {
        return false;
      }

      const hasNumber = hasOwn(contact, "number");
      const hasDial = hasOwn(contact, "dial");

      if (hasNumber !== hasDial) {
        return false;
      }

      if (
        hasNumber &&
        (
          !validText(contact.number) ||
          !validText(contact.dial)
        )
      ) {
        return false;
      }
    }

    return true;
  }

  function validatePaymentMethods(content) {

    if (!isObject(content.payment_methods)) {
      return false;
    }

    return Object.keys(
      content.payment_methods
    ).length === paymentKeys.length &&

      paymentKeys.every(key =>
        hasOwn(content.payment_methods, key) &&
        validText(content.payment_methods[key])
      );
  }

  function validateDataset(data, country) {

    if (!isObject(data)) return false;

    if (data.schema_version !== 1) return false;

    if (data.country !== country) return false;

    if (!["draft", "approved"].includes(
      data.content_status
    )) return false;

    if (!validDate(data.updated_at)) {
      return false;
    }

    if (
      data.verified_at !== null &&
      !validDate(data.verified_at)
    ) {
      return false;
    }

    if (
      data.review_due_at !== null &&
      !validDate(data.review_due_at)
    ) {
      return false;
    }

    if (
      data.content_status === "approved" &&
      (
        !validDate(data.verified_at) ||
        !validDate(data.review_due_at) ||
        data.review_due_at <= data.verified_at
      )
    ) {
      return false;
    }

    if (data.default_language !== "en") {
      return false;
    }

    if (
      !Array.isArray(data.available_languages) ||
      !data.available_languages.includes("en")
    ) {
      return false;
    }

    if (!validateSources(data.sources)) {
      return false;
    }

    if (!validateContacts(
      data.contacts,
      data.sources
    )) {
      return false;
    }

    if (
      !Array.isArray(data.scenarios) ||
      data.scenarios.length !== 7
    ) {
      return false;
    }

    const ids = new Set();

    for (const scenario of data.scenarios) {

      if (!isObject(scenario)) return false;

      if (!expectedScenarioIds.includes(
        scenario.id
      )) return false;

      if (ids.has(scenario.id)) return false;

      ids.add(scenario.id);

      if (
        scenario.priority !==
        expectedPriorities[scenario.id]
      ) {
        return false;
      }

      if (!validText(scenario.icon)) {
        return false;
      }

      if (!validReferences(
        scenario.contact_ids,
        data.contacts
      )) return false;

      if (!validReferences(
        scenario.source_ids,
        data.sources
      )) return false;

      if (!validTextArray(
        scenario.related_scenarios
      )) return false;

      if (
        new Set(scenario.related_scenarios).size !==
        scenario.related_scenarios.length
      ) {
        return false;
      }

      if (!scenario.related_scenarios.every(
        id => expectedScenarioIds.includes(id) &&
          id !== scenario.id
      )) return false;

      if (
        !isObject(scenario.translations) ||
        !isObject(scenario.translations.en)
      ) {
        return false;
      }

      const content = scenario.translations.en;

      if (
        !validText(content.title) ||
        !validText(content.summary)
      ) {
        return false;
      }

      if (
        !validTextArray(content.actions) ||
        !validTextArray(content.avoid) ||
        !validTextArray(content.evidence) ||
        !validTextArray(content.follow_up)
      ) {
        return false;
      }

      if (
        scenario.id === "E05" &&
        !validatePaymentMethods(content)
      ) {
        return false;
      }
    }

    return expectedScenarioIds.every(
      id => ids.has(id)
    );
  }

  /* ==========================================
     STATUS AND PANEL MANAGEMENT
     ========================================== */


  /* ==========================================
     CONNECTIVITY MONITOR
     Step 44F-UI-02
     ========================================== */

  let connectionState = "unconfirmed";
  let connectionSequence = 0;
  let connectionController = null;
  let connectionLastCheck = 0;

  const connectionTimeout = 5000;
  const connectionMarker =
    "SCAM_SHIELD_CONNECTIVITY_OK";

  function updateConnectionStatus() {

    connectionStatus.lang = interfaceLanguage();

    connectionStatus.dataset.connectionState =
      connectionState;

    let message = "";

    if (connectionState === "offline") {

      message = ui("offline");

    } else if (connectionState === "unconfirmed") {

      message = ui("connectionUnconfirmed");

    }

    if (connectionStatus.textContent !== message) {

      connectionStatus.textContent = message;

    }
  }

  async function checkConnection(force = false) {

    if (
      !force &&
      navigator.onLine !== false &&
      Date.now() - connectionLastCheck < 1000
    ) {
      return;
    }

    connectionLastCheck = Date.now();

    const sequence = ++connectionSequence;

    if (connectionController) {

      connectionController.abort();
      connectionController = null;

    }

    if (navigator.onLine === false) {

      connectionState = "offline";
      updateConnectionStatus();
      return;

    }

    connectionState = "unconfirmed";
    updateConnectionStatus();

    let controller = null;
    let timer = null;

    try {

      controller = new AbortController();

      connectionController = controller;

      timer = setTimeout(() => {

        controller.abort();

      }, connectionTimeout);

      const url = new URL(
        "./connectivity.txt",
        document.baseURI
      );

      url.searchParams.set(
        "check",
        String(Date.now())
      );

      const response = await fetch(url.href, {

        method: "GET",
        cache: "no-store",
        credentials: "omit",
        mode: "same-origin",
        redirect: "error",
        signal: controller.signal

      });

      if (response.status !== 200) {

        throw new Error(
          "Connectivity HTTP " + response.status
        );

      }

      const marker = (await response.text()).trim();

      if (
        marker !== connectionMarker ||
        controller.signal.aborted
      ) {

        throw new Error(
          "Connectivity verification failed"
        );

      }

      if (sequence !== connectionSequence) {

        return;

      }

      connectionState =
        navigator.onLine === false
          ? "offline"
          : "reachable";

    } catch (error) {

      if (sequence !== connectionSequence) {

        return;

      }

      connectionState =
        navigator.onLine === false
          ? "offline"
          : "unconfirmed";

    } finally {

      if (timer !== null) {

        clearTimeout(timer);

      }

      if (sequence === connectionSequence) {

        connectionController = null;
        updateConnectionStatus();

      }
    }
  }

  function recheckForegroundConnection() {

    if (document.visibilityState === "visible") {

      checkConnection();

    }
  }

  function updateDatasetStatus() {

    datasetStatus.lang = interfaceLanguage();

    const variables = {
      country: countryName(currentCountry)
    };

    switch (loadState) {

      case "loading":
        datasetStatus.textContent =
          ui("loading", variables);
        break;

      case "loaded":
        datasetStatus.textContent =
          ui("loaded", variables);
        break;

      case "error":
        datasetStatus.textContent =
          ui("loadError", variables);
        break;

      default:
        datasetStatus.textContent =
          ui("chooseCountry");
    }
  }

  function createElement(tag, text, className) {

    const element = document.createElement(tag);

    if (text !== undefined) {
      element.textContent = text;
    }

    if (className) {
      element.className = className;
    }

    return element;
  }

  function resetPanels(clearState = true) {

    currentDataset = null;
    currentScenarioId = null;
    lastSelectedButton = null;

    contentLanguage = "en";
    usingFallback = false;

    if (clearState) {
      checklistState.clear();
      paymentState.clear();
    }

    scenarioList.replaceChildren();
    detailContent.replaceChildren();
    detailReview.replaceChildren();

    detailTitle.textContent = "";
    detailPriority.textContent = "";
    detailSummary.textContent = "";

    scenarioPanel.hidden = true;
    detailPanel.hidden = true;
    fallbackPanel.hidden = false;

    updateLanguageNotice();
  }

  function showLoadFailure(error) {

    console.error(
      "Emergency Assistance load failure",
      error
    );

    resetPanels();

    loadState = "error";

    updateDatasetStatus();
    updateConnectionStatus();
  }

  /* ==========================================
     REUSABLE CONTENT SECTIONS
     ========================================== */

  function createSection(title, extraClass = "") {

    const section = createElement(
      "section",
      undefined,
      "emergency-detail-section"
    );

    if (extraClass) {
      section.classList.add(extraClass);
    }

    section.appendChild(
      createElement("h4", title)
    );

    return section;
  }

  function createTextList(items) {

    const list = createElement("ul");

    for (const item of items) {

      list.appendChild(
        createElement("li", item)
      );
    }

    return list;
  }

  function createExpandable(title, items) {

    const details = createElement(
      "details",
      undefined,
      "emergency-detail-section emergency-expandable"
    );

    details.appendChild(
      createElement("summary", title)
    );

    details.appendChild(
      createTextList(items)
    );

    return details;
  }

  /* ==========================================
     ACTION CHECKLIST
     ========================================== */

  function createActionChecklist(
    scenario,
    content
  ) {

    const section = createSection(
      tr("doNow"),
      "emergency-actions"
    );

    const stateKey =
      currentDataset.country + ":" + scenario.id;

    let checked = checklistState.get(stateKey);

    if (
      !Array.isArray(checked) ||
      checked.length !== content.actions.length
    ) {

      checked = content.actions.map(() => false);

      checklistState.set(stateKey, checked);
    }

    const progress = createElement(
      "p",
      "",
      "emergency-progress"
    );

    progress.setAttribute("role", "status");

    function updateProgress() {

      progress.textContent = tr("progress", {
        done: checked.filter(Boolean).length,
        total: checked.length
      });
    }

    const list = createElement(
      "ol",
      undefined,
      "emergency-checklist"
    );

    content.actions.forEach((action, index) => {

      const item = createElement("li");
      const label = createElement("label");

      const checkbox =
        document.createElement("input");

      checkbox.type = "checkbox";
      checkbox.checked = checked[index];

      checkbox.addEventListener("change", () => {

        checked[index] = checkbox.checked;

        updateProgress();
      });

      const actionText = createElement(
        "span",
        (index + 1) + ". " + action
      );

      label.append(checkbox, actionText);
      item.appendChild(label);
      list.appendChild(item);
    });

    section.appendChild(list);
    section.appendChild(progress);

    section.appendChild(
      createElement(
        "p",
        tr("checklistNote"),
        "emergency-progress-note"
      )
    );

    updateProgress();

    return section;
  }

  /* ==========================================
     PAYMENT METHOD INSTRUCTIONS
     ========================================== */

  function createPaymentSection(content) {

    const section = createSection(
      tr("paymentTitle")
    );

    const stateKey =
      currentDataset.country + ":E05";

    const label = createElement(
      "label",
      tr("paymentInstruction")
    );

    label.htmlFor = "emergencyPaymentMethod";

    const select = createElement(
      "select",
      undefined,
      "emergency-payment-select"
    );

    select.id = "emergencyPaymentMethod";

    const placeholder = createElement(
      "option",
      tr("selectPayment")
    );

    placeholder.value = "";

    select.appendChild(placeholder);

    for (const key of paymentKeys) {

      const option = createElement(
        "option",
        tr(key)
      );

      option.value = key;

      select.appendChild(option);
    }

    const result = createElement(
      "p",
      "",
      "emergency-payment-result"
    );

    result.hidden = true;

    result.setAttribute("role", "status");

    function updatePaymentResult() {

      const key = select.value;

      if (
        paymentKeys.includes(key) &&
        hasOwn(content.payment_methods, key)
      ) {

        result.textContent =
          content.payment_methods[key];

        result.hidden = false;

        paymentState.set(stateKey, key);

      } else {

        result.textContent = "";
        result.hidden = true;

        paymentState.delete(stateKey);
      }
    }

    select.addEventListener(
      "change",
      updatePaymentResult
    );

    const savedPayment =
      paymentState.get(stateKey);

    select.value =
      paymentKeys.includes(savedPayment)
        ? savedPayment
        : "";

    section.append(label, select, result);

    updatePaymentResult();

    return section;
  }

  /* ==========================================
     ASSISTANCE CONTACTS
     ========================================== */

  
function createContactSection(scenario) {

  const section = createSection(
    tr("contacts")
  );

  for (const id of scenario.contact_ids) {

    const contact = currentDataset.contacts[id];

    const content = getContent(contact);

    if (!content) {
      throw new Error(
        "Missing contact content: " + id
      );
    }

    const card = createElement(
      "div",
      undefined,
      "emergency-contact-card"
    );

    // Retain official organisation names.

    card.appendChild(
      createElement("strong", contact.name)
    );

    card.appendChild(
      createElement("p", content.purpose)
    );

    if (validText(content.instruction)) {

      card.appendChild(
        createElement("p", content.instruction)
      );
    }

    if (id === "bank") {

      // Internal Trusted Directory navigation.
      // Open separately to reduce the risk of
      // losing temporary emergency progress.

      const directoryLink = createElement(
        "a",
        tr("directoryLink"),
        "emergency-directory-link"
      );

      directoryLink.href = "./directory.html";
      directoryLink.target = "_blank";
      directoryLink.rel = "noopener noreferrer";

      card.appendChild(directoryLink);

      card.appendChild(
        createElement(
          "p",
          tr("directoryAlternative"),
          "emergency-directory-note"
        )
      );

    } else {

      // Only approved, current, source-backed contacts receive direct actions.
      // Dates are evaluated in UTC, consistent with the Trusted Directory.
      const today = new Date().toISOString().slice(0, 10);
      const approved =
        currentDataset.content_status === "approved" &&
        validDate(currentDataset.verified_at) &&
        validDate(currentDataset.review_due_at) &&
        currentDataset.verified_at <= today &&
        currentDataset.review_due_at > today &&
        currentDataset.review_due_at > currentDataset.verified_at &&
        contact.verification_status === "verified" &&
        validReferences(contact.source_ids, currentDataset.sources);

      let hasAction = false;

      if (approved) {

        const number = contact.number;
        const dial = contact.dial;

        if (
          validText(number) &&
          validText(dial) &&
          /^\+?\d{3,15}$/.test(dial) &&
          number.replace(/[\s()-]/g, "") === dial
        ) {

          const phoneLink = createElement(
            "a",
            "☎ " + number,
            "emergency-directory-link"
          );
          phoneLink.href = "tel:" + dial;
          card.appendChild(phoneLink);
          hasAction = true;
        }

        if (validHttps(contact.website)) {

          const url = new URL(contact.website);
          const websiteLink = createElement(
            "a",
            url.hostname + " ↗",
            "emergency-directory-link"
          );
          websiteLink.href = url.href;
          websiteLink.target = "_blank";
          websiteLink.rel = "noopener noreferrer";
          card.appendChild(websiteLink);
          hasAction = true;
        }
      }

      if (!hasAction) {

        card.appendChild(
          createElement(
            "p",
            tr("contactPending"),
            "emergency-contact-pending"
          )
        );
      }
    }

    section.appendChild(card);
  }

  return section;
}


  /* ==========================================
     RELATED SCENARIOS AND SOURCES
     ========================================== */

  function createRelatedSection(scenario) {

    const section = createSection(
      tr("related")
    );

    section.appendChild(
      createElement(
        "p",
        tr("relatedInstruction")
      )
    );

    for (const id of scenario.related_scenarios) {

      const related =
        currentDataset.scenarios.find(
          item => item.id === id
        );

      if (!related) continue;

      const content = getContent(related);

      const button = createElement(
        "button",
        related.icon + " " + content.title,
        "emergency-related-button"
      );

      button.type = "button";

      button.addEventListener("click", () => {

        const originalButton =
          scenarioList.querySelector(
            '[data-scenario-id="' + id + '"]'
          );

        showScenario(id, originalButton);
      });

      section.appendChild(button);
    }

    return section;
  }

  function createSourceSection(scenario) {

    const names = scenario.source_ids.map(id =>
      currentDataset.sources[id].name
    );

    return createExpandable(
      tr("sources"),
      names
    );
  }

  /* ==========================================
     DATASET REVIEW NOTICE
     ========================================== */

  function renderReviewStatus() {

    detailReview.replaceChildren();

    detailReview.appendChild(
      createElement(
        "strong",
        tr("reviewTitle")
      )
    );

    detailReview.appendChild(
      createElement(
        "p",
        tr("updated") + ": " +
        currentDataset.updated_at
      )
    );

    detailReview.appendChild(
      createElement(
        "p",
        tr("verified") + ": " +
        (
          currentDataset.verified_at ||
          tr("notVerified")
        )
      )
    );

    detailReview.appendChild(
      createElement(
        "p",
        tr("nextReview") + ": " +
        (
          currentDataset.review_due_at ||
          tr("notScheduled")
        )
      )
    );

    detailReview.appendChild(
      createElement(
        "p",
        tr("previewText")
      )
    );
  }

  /* ==========================================
     SCENARIO DETAIL RENDERING
     ========================================== */

  function showScenario(
    id,
    button = null,
    moveFocus = true
  ) {

    if (!currentDataset) return;

    const scenario =
      currentDataset.scenarios.find(
        item => item.id === id
      );

    if (!scenario) return;

    try {

      const content = getContent(scenario);

      if (!content) {
        throw new Error(
          "Missing scenario content: " + id
        );
      }

      currentScenarioId = id;

      lastSelectedButton =
        button ||
        scenarioList.querySelector(
          '[data-scenario-id="' + id + '"]'
        );

      detailPanel.lang = contentLanguage;

      backButton.textContent =
        tr("allScenarios");

      detailTitle.textContent =
        scenario.icon + " " + content.title;

      detailPriority.textContent =
        tr("priority" + scenario.priority);

      detailPriority.className =
        "priority-" + scenario.priority;

      detailSummary.textContent =
        content.summary;

      detailContent.replaceChildren();

      detailContent.appendChild(
        createActionChecklist(
          scenario,
          content
        )
      );

      if (scenario.id === "E05") {

        detailContent.appendChild(
          createPaymentSection(content)
        );
      }

      const avoidSection = createSection(
        tr("avoid"),
        "emergency-avoid"
      );

      avoidSection.appendChild(
        createTextList(content.avoid)
      );

      detailContent.appendChild(avoidSection);

      detailContent.appendChild(
        createContactSection(scenario)
      );

      detailContent.appendChild(
        createExpandable(
          tr("evidence"),
          [
            tr("evidenceSafety"),
            tr("evidencePrivacy"),
            ...content.evidence
          ]
        )
      );

      detailContent.appendChild(
        createExpandable(
          tr("followUp"),
          content.follow_up
        )
      );

      detailContent.appendChild(
        createRelatedSection(scenario)
      );

      detailContent.appendChild(
        createSourceSection(scenario)
      );

      renderReviewStatus();

      scenarioPanel.hidden = true;
      detailPanel.hidden = false;
      fallbackPanel.hidden = true;

      if (moveFocus) {

        detailTitle.focus();

        detailPanel.scrollIntoView({
          block: "start"
        });
      }

    } catch (error) {

      showLoadFailure(error);
    }
  }

  /* ==========================================
     SCENARIO LIST RENDERING
     ========================================== */

  function renderScenarios() {

    if (!currentDataset) return;

    scenarioList.replaceChildren();

    scenarioPanel.lang = contentLanguage;

    const heading =
      scenarioPanel.querySelector("h3");

    const instruction =
      scenarioPanel.querySelector("p");

    if (heading) {
      heading.textContent =
        tr("scenarioQuestion");
    }

    if (instruction) {
      instruction.textContent =
        tr("scenarioInstruction");
    }

    const scenarios = [
      ...currentDataset.scenarios
    ].sort((a, b) =>
      a.id.localeCompare(b.id)
    );

    for (const scenario of scenarios) {

      const content = getContent(scenario);

      if (!content) {
        throw new Error(
          "Missing scenario: " + scenario.id
        );
      }

      const button = createElement(
        "button",
        undefined,
        "scenario-card priority-" +
          scenario.priority
      );

      button.type = "button";

      button.dataset.scenarioId =
        scenario.id;

      button.appendChild(
        createElement(
          "strong",
          scenario.icon + " " + content.title,
          "scenario-title"
        )
      );

      button.appendChild(
        createElement(
          "span",
          tr("priority" + scenario.priority),
          "scenario-priority"
        )
      );

      button.appendChild(
        createElement(
          "span",
          content.summary,
          "scenario-summary"
        )
      );

      button.addEventListener("click", () => {

        showScenario(scenario.id, button);
      });

      scenarioList.appendChild(button);
    }

    scenarioPanel.hidden = false;
    detailPanel.hidden = true;
    fallbackPanel.hidden = true;
  }

  /* ==========================================
     COUNTRY DATA LOADING
     ========================================== */

  async function loadCountry(country) {

    const sequence = ++requestSequence;

    resetPanels();

    currentCountry =
      validCountry(country) ? country : "";

    if (!currentCountry) {

      loadState = "idle";

      updateDatasetStatus();

      return;
    }

    saveCountry(currentCountry);

    loadState = "loading";

    updateDatasetStatus();

    try {

      const response = await fetch(
        countries[country].file
      );

      if (!response.ok) {

        throw new Error(
          "HTTP " + response.status
        );
      }

      const data = await response.json();

      // Ignore obsolete country requests.
      if (sequence !== requestSequence) {
        return;
      }

      if (!validateDataset(data, country)) {

        throw new Error(
          "Invalid emergency dataset"
        );
      }

      currentDataset = data;

      if (!resolveContentLanguage()) {

        throw new Error(
          "Unable to resolve content language"
        );
      }

      renderScenarios();

      loadState = "loaded";

      updateDatasetStatus();

      console.log(
        "Emergency content loaded",
        {
          country,
          requestedLanguage:
            interfaceLanguage(),
          contentLanguage,
          fallback: usingFallback,
          scenarios: data.scenarios.length
        }
      );

    } catch (error) {

      if (sequence !== requestSequence) {
        return;
      }

      showLoadFailure(error);
    }
  }

  /* ==========================================
     LANGUAGE SWITCHING
     ========================================== */

  function handleLanguageChange() {

    updateConnectionStatus();
    updateDatasetStatus();

    if (!currentDataset) {

      updateLanguageNotice();

      return;
    }

    const previousScenario =
      currentScenarioId;

    const wasDetailVisible =
      !detailPanel.hidden;

    try {

      if (!resolveContentLanguage()) {

        throw new Error(
          "Language resolution failed"
        );
      }

      renderScenarios();

      if (
        wasDetailVisible &&
        previousScenario
      ) {

        showScenario(
          previousScenario,
          null,
          false
        );
      }

      updateLanguageNotice();

      console.log(
        "Emergency content language changed",
        {
          country: currentCountry,
          requestedLanguage:
            interfaceLanguage(),
          contentLanguage,
          fallback: usingFallback
        }
      );

    } catch (error) {

      showLoadFailure(error);
    }
  }

  /* ==========================================
     EVENT LISTENERS
     ========================================== */

  countrySelect.addEventListener(
    "change",
    () => loadCountry(countrySelect.value)
  );

  languageSelect.addEventListener(
    "change",
    handleLanguageChange
  );

  backButton.addEventListener("click", () => {

    if (!currentDataset) return;

    detailPanel.hidden = true;
    scenarioPanel.hidden = false;

    currentScenarioId = null;

    if (
      lastSelectedButton &&
      lastSelectedButton.isConnected
    ) {

      lastSelectedButton.focus();
    }

    scenarioPanel.scrollIntoView({
      block: "start"
    });
  });


  window.addEventListener(
    "online",
    () => checkConnection(true)
  );

  window.addEventListener(
    "offline",
    () => checkConnection(true)
  );

  document.addEventListener(
    "visibilitychange",
    recheckForegroundConnection
  );

  window.addEventListener(
    "pageshow",
    recheckForegroundConnection
  );

  window.addEventListener(
    "focus",
    recheckForegroundConnection
  );



  /* ==========================================
     INITIALISATION
     ========================================== */

  checkConnection(true);

  const savedCountry = getSavedCountry();


  countrySelect.value = savedCountry;

  loadCountry(savedCountry);

  console.log(
    "Multilingual Emergency Assistance initialised."
  );

});
