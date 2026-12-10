
"use strict";

document.addEventListener("DOMContentLoaded", () => {

  const countries = {
    AU: {
      name: "Australia",
      file: "./data/emergency/au.json"
    },
    MY: {
      name: "Malaysia",
      file: "./data/emergency/my.json"
    }
  };

  const expectedScenarioIds = [
    "E01", "E02", "E03", "E04",
    "E05", "E06", "E07"
  ];

  const expectedPriorities = {
    E01: 3,
    E02: 2,
    E03: 1,
    E04: 1,
    E05: 1,
    E06: 2,
    E07: 1
  };

  const priorityLabels = {
    1: "Act immediately",
    2: "Secure and assess",
    3: "Prevent further exposure"
  };

  const paymentLabels = {
    bank_transfer: "Bank transfer",
    card: "Credit or debit card",
    gift_card: "Gift card",
    cryptocurrency: "Cryptocurrency",
    payment_app: "Payment app",
    cash_by_post: "Cash by post"
  };

  const countrySelect =
    document.getElementById("emergencyCountry");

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
  let requestSequence = 0;
  let lastSelectedButton = null;

  // Temporary checklist state.
  // Never written to localStorage or a server.
  const checklistState = new Map();

  function validCountry(value) {
    return value === "AU" || value === "MY";
  }

  function getSavedCountry() {
    try {
      const saved =
        localStorage.getItem("scamShieldCountry");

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

    if (typeof value !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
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

    if (!isObject(sources) ||
        Object.keys(sources).length === 0) {
      return false;
    }

    return Object.values(sources).every(source =>
      isObject(source) &&
      validText(source.name) &&
      validHttps(source.url)
    );
  }

  function validateContacts(contacts, sources) {

    if (!isObject(contacts) ||
        !hasOwn(contacts, "bank") ||
        !hasOwn(contacts, "emergency")) {
      return false;
    }

    for (const [id, contact] of
         Object.entries(contacts)) {

      if (!isObject(contact) ||
          !validText(contact.name)) {
        return false;
      }

      if (!validReferences(
        contact.source_ids,
        sources
      )) {
        return false;
      }

      if (!isObject(contact.translations) ||
          !isObject(contact.translations.en)) {
        return false;
      }

      const content = contact.translations.en;

      if (!validText(content.purpose)) {
        return false;
      }

      if (hasOwn(content, "instruction") &&
          !validText(content.instruction)) {
        return false;
      }

      if (id === "bank") {

        if (contact.type !== "directory" ||
            !validText(content.instruction)) {
          return false;
        }

      } else {

        if (!["pending", "verified"].includes(
          contact.verification_status
        )) {
          return false;
        }
      }

      if (hasOwn(contact, "website") &&
          !validHttps(contact.website)) {
        return false;
      }

      const hasNumber = hasOwn(contact, "number");
      const hasDial = hasOwn(contact, "dial");

      if (hasNumber !== hasDial) {
        return false;
      }

      if (hasNumber &&
          (!validText(contact.number) ||
           !validText(contact.dial))) {
        return false;
      }
    }

    return true;
  }

  function validatePaymentMethods(content) {

    if (!isObject(content.payment_methods)) {
      return false;
    }

    const expectedKeys =
      Object.keys(paymentLabels);

    const actualKeys =
      Object.keys(content.payment_methods);

    return actualKeys.length ===
      expectedKeys.length &&
      expectedKeys.every(key =>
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

    if (data.verified_at !== null &&
        !validDate(data.verified_at)) {
      return false;
    }

    if (data.review_due_at !== null &&
        !validDate(data.review_due_at)) {
      return false;
    }

    if (data.content_status === "approved" &&
        (!validDate(data.verified_at) ||
         !validDate(data.review_due_at) ||
         data.review_due_at <= data.verified_at)) {
      return false;
    }

    if (data.default_language !== "en") {
      return false;
    }

    if (!Array.isArray(data.available_languages) ||
        !data.available_languages.includes("en")) {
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

    if (!Array.isArray(data.scenarios) ||
        data.scenarios.length !== 7) {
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

      if (scenario.priority !==
          expectedPriorities[scenario.id]) {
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

      if (new Set(scenario.related_scenarios).size !==
          scenario.related_scenarios.length) {
        return false;
      }

      if (!scenario.related_scenarios.every(
        id => expectedScenarioIds.includes(id) &&
              id !== scenario.id
      )) return false;

      if (!isObject(scenario.translations) ||
          !isObject(scenario.translations.en)) {
        return false;
      }

      const content = scenario.translations.en;

      if (!validText(content.title) ||
          !validText(content.summary)) {
        return false;
      }

      if (!validTextArray(content.actions) ||
          !validTextArray(content.avoid) ||
          !validTextArray(content.evidence) ||
          !validTextArray(content.follow_up)) {
        return false;
      }

      if (scenario.id === "E05" &&
          !validatePaymentMethods(content)) {
        return false;
      }
    }

    return expectedScenarioIds.every(
      id => ids.has(id)
    );
  }

  function updateConnectionStatus() {

    connectionStatus.textContent =
      navigator.onLine
        ? ""
        : "Offline — detailed emergency data may be unavailable. Use the basic protective actions if needed.";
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

  function resetPanels() {

    currentDataset = null;
    lastSelectedButton = null;

    checklistState.clear();

    scenarioList.replaceChildren();
    detailContent.replaceChildren();

    detailTitle.textContent = "";
    detailPriority.textContent = "";
    detailSummary.textContent = "";
    detailReview.textContent = "";

    scenarioPanel.hidden = true;
    detailPanel.hidden = true;
    fallbackPanel.hidden = false;
  }

  function createSection(title, extraClass) {

    const section = createElement(
      "section",
      undefined,
      "emergency-detail-section" +
      (extraClass ? " " + extraClass : "")
    );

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

  function createActionChecklist(scenario, content) {

    const section = createSection(
      "Do this now",
      "emergency-actions"
    );

    const key =
      currentDataset.country + ":" + scenario.id;

    if (!checklistState.has(key)) {

      checklistState.set(
        key,
        content.actions.map(() => false)
      );
    }

    const checked = checklistState.get(key);

    const list = createElement(
      "ol",
      undefined,
      "emergency-checklist"
    );

    const progress = createElement(
      "p",
      "",
      "emergency-progress"
    );

    progress.setAttribute("role", "status");

    function updateProgress() {

      const completed =
        checked.filter(Boolean).length;

      progress.textContent =
        completed + " of " + checked.length +
        " actions marked complete.";
    }

    content.actions.forEach((action, index) => {

      const item = createElement("li");

      const label = createElement("label");

      const checkbox = createElement("input");

      checkbox.type = "checkbox";
      checkbox.checked = checked[index];

      checkbox.addEventListener("change", () => {

        checked[index] = checkbox.checked;

        updateProgress();
      });

      const text = createElement(
        "span",
        (index + 1) + ". " + action
      );

      label.append(checkbox, text);
      item.appendChild(label);
      list.appendChild(item);
    });

    section.appendChild(list);
    section.appendChild(progress);

    section.appendChild(
      createElement(
        "p",
        "Tick an action only if completed. Some actions may not apply. Checklist progress does not confirm that your accounts or devices are safe.",
        "emergency-progress-note"
      )
    );

    updateProgress();

    return section;
  }

  function createPaymentSection(content) {

    const section = createSection(
      "How did you pay?"
    );

    const label = createElement(
      "label",
      "Select your payment method:"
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
      "Select payment method"
    );

    placeholder.value = "";

    select.appendChild(placeholder);

    for (const [key, name] of
         Object.entries(paymentLabels)) {

      const option = createElement(
        "option",
        name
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

    select.addEventListener("change", () => {

      const method = select.value;

      if (!hasOwn(paymentLabels, method)) {

        result.textContent = "";
        result.hidden = true;

        return;
      }

      result.textContent =
        content.payment_methods[method];

      result.hidden = false;
    });

    section.append(label, select, result);

    return section;
  }

  function createContactSection(scenario) {

    const section = createSection(
      "Who to contact"
    );

    for (const id of scenario.contact_ids) {

      const contact =
        currentDataset.contacts[id];

      const content = contact.translations.en;

      const card = createElement(
        "article",
        undefined,
        "emergency-contact-card"
      );

      card.appendChild(
        createElement("h5", contact.name)
      );

      card.appendChild(
        createElement("p", content.purpose)
      );

      if (content.instruction) {

        card.appendChild(
          createElement(
            "p",
            content.instruction
          )
        );
      }

      if (id !== "bank") {

        card.appendChild(
          createElement(
            "p",
            "Contact details are not enabled in this development preview. Obtain official contact information independently.",
            "emergency-contact-pending"
          )
        );
      }

      // No telephone numbers, email links or
      // external website links are enabled
      // at this development stage.

      section.appendChild(card);
    }

    return section;
  }

  function createRelatedSection(scenario) {

    const section = createSection(
      "Related emergency scenarios"
    );

    section.appendChild(
      createElement(
        "p",
        "If more than one incident occurred, select another relevant scenario."
      )
    );

    for (const id of scenario.related_scenarios) {

      const related =
        currentDataset.scenarios.find(
          item => item.id === id
        );

      if (!related) continue;

      const button = createElement(
        "button",
        related.icon + " " +
          related.translations.en.title,
        "emergency-related-button"
      );

      button.type = "button";

      button.addEventListener("click", () => {

        const listButton =
          scenarioList.querySelector(
            '[data-scenario-id="' + id + '"]'
          );

        showScenario(id, listButton);
      });

      section.appendChild(button);
    }

    return section;
  }

  function createSourceSection(scenario) {

    const names = scenario.source_ids.map(
      id => currentDataset.sources[id].name
    );

    return createExpandable(
      "Source organisations — verification pending",
      names
    );
  }

  function renderReviewStatus() {

    detailReview.replaceChildren();

    detailReview.appendChild(
      createElement(
        "strong",
        "Development preview — not approved for public reliance"
      )
    );

    detailReview.appendChild(
      createElement(
        "p",
        "Dataset updated: " +
        currentDataset.updated_at
      )
    );

    detailReview.appendChild(
      createElement(
        "p",
        "Recorded verification date: " +
        (currentDataset.verified_at ||
         "Not yet verified")
      )
    );

    detailReview.appendChild(
      createElement(
        "p",
        "Next review: " +
        (currentDataset.review_due_at ||
         "Not yet scheduled")
      )
    );

    detailReview.appendChild(
      createElement(
        "p",
        "Do not rely on this preview as your sole source of emergency assistance."
      )
    );
  }

  function showScenario(id, button) {

    if (!currentDataset) return;

    const scenario =
      currentDataset.scenarios.find(
        item => item.id === id
      );

    if (!scenario) return;

    const content = scenario.translations.en;

    lastSelectedButton = button || null;

    detailTitle.textContent =
      scenario.icon + " " + content.title;

    detailPriority.textContent =
      priorityLabels[scenario.priority];

    detailPriority.className =
      "priority-" + scenario.priority;

    detailSummary.textContent =
      content.summary;

    detailContent.replaceChildren();

    detailContent.appendChild(
      createActionChecklist(scenario, content)
    );

    if (scenario.id === "E05") {

      detailContent.appendChild(
        createPaymentSection(content)
      );
    }

    const avoidSection = createSection(
      "Do not do this",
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
        "Preserve evidence",
        [
          "Collect evidence only when safe. Do not delay urgent protective action.",
          "Do not enter or upload sensitive information into Scam Shield.",
          ...content.evidence
        ]
      )
    );

    detailContent.appendChild(
      createExpandable(
        "What to do next",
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

    detailTitle.focus();

    detailPanel.scrollIntoView({
      block: "start"
    });
  }

  function renderScenarios() {

    scenarioList.replaceChildren();

    const sortedScenarios =
      [...currentDataset.scenarios].sort(
        (a, b) => a.id.localeCompare(b.id)
      );

    for (const scenario of sortedScenarios) {

      const content = scenario.translations.en;

      const button = createElement(
        "button",
        undefined,
        "scenario-card priority-" +
          scenario.priority
      );

      button.type = "button";

      button.dataset.scenarioId = scenario.id;

      const icon = createElement(
        "span",
        scenario.icon,
        "scenario-icon"
      );

      icon.setAttribute("aria-hidden", "true");

      const textContainer = createElement(
        "span",
        undefined,
        "scenario-content"
      );

      const title = createElement(
        "span",
        content.title,
        "scenario-title"
      );

      const priority = createElement(
        "span",
        priorityLabels[scenario.priority],
        "scenario-priority"
      );

      const arrow = createElement(
        "span",
        "›",
        "scenario-arrow"
      );

      arrow.setAttribute("aria-hidden", "true");

      textContainer.append(title, priority);

      button.append(
        icon,
        textContainer,
        arrow
      );

      button.addEventListener("click", () => {

        showScenario(scenario.id, button);
      });

      scenarioList.appendChild(button);
    }

    fallbackPanel.hidden = true;
    scenarioPanel.hidden = false;
    detailPanel.hidden = true;
  }

  async function loadCountry(country) {

    const requestId = ++requestSequence;

    resetPanels();

    if (!validCountry(country)) {

      datasetStatus.textContent =
        "Select your country to view emergency scenarios.";

      return;
    }

    saveCountry(country);

    datasetStatus.textContent =
      "Loading " + countries[country].name +
      " emergency instructions...";

    try {

      const response = await fetch(
        countries[country].file
      );

      if (!response.ok) {
        throw new Error("Dataset unavailable");
      }

      const data = await response.json();

      if (requestId !== requestSequence) return;

      if (!validateDataset(data, country)) {
        throw new Error("Invalid emergency dataset");
      }

      currentDataset = data;

      renderScenarios();

      datasetStatus.textContent =
        countries[country].name +
        " — 7 emergency scenarios. " +
        "Development preview.";

    } catch (error) {

      if (requestId !== requestSequence) return;

      resetPanels();

      datasetStatus.textContent =
        "Unable to load emergency instructions for " +
        countries[country].name +
        ". Use the basic protective actions below.";

      console.error(
        "Emergency dataset error:",
        error
      );
    }
  }

  countrySelect.addEventListener("change", () => {

    loadCountry(countrySelect.value);
  });

  backButton.addEventListener("click", () => {

    if (!currentDataset) return;

    detailPanel.hidden = true;
    scenarioPanel.hidden = false;

    if (lastSelectedButton) {

      lastSelectedButton.focus();
    }
  });

  window.addEventListener(
    "online",
    updateConnectionStatus
  );

  window.addEventListener(
    "offline",
    updateConnectionStatus
  );

  updateConnectionStatus();

  countrySelect.value = getSavedCountry();

  loadCountry(countrySelect.value);

});
