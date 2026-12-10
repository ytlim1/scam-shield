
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

  const backButton =
    document.getElementById("backToScenarios");

  let currentDataset = null;
  let requestSequence = 0;
  let lastSelectedButton = null;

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
      // Continue if local storage is unavailable.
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
      value.every(id => hasOwn(registry, id));
  }

  function validateDataset(data, country) {

    if (!isObject(data)) return false;

    if (data.schema_version !== 1) return false;

    if (data.country !== country) return false;

    if (!["draft", "approved"].includes(
      data.content_status
    )) return false;

    if (data.default_language !== "en") {
      return false;
    }

    if (!Array.isArray(data.available_languages) ||
        !data.available_languages.includes("en")) {
      return false;
    }

    if (!isObject(data.sources) ||
        !isObject(data.contacts)) {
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

      if (!validText(scenario.icon)) return false;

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

    scenarioList.replaceChildren();

    detailTitle.textContent = "";
    detailPriority.textContent = "";
    detailSummary.textContent = "";

    scenarioPanel.hidden = true;
    detailPanel.hidden = true;
    fallbackPanel.hidden = false;
  }

  function showScenario(id, button) {

    if (!currentDataset) return;

    const scenario = currentDataset.scenarios.find(
      item => item.id === id
    );

    if (!scenario) return;

    const content = scenario.translations.en;

    lastSelectedButton = button;

    detailTitle.textContent =
      scenario.icon + " " + content.title;

    detailPriority.textContent =
      priorityLabels[scenario.priority];

    detailPriority.className =
      "priority-" + scenario.priority;

    detailSummary.textContent =
      content.summary;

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
        "scenario-card priority-" + scenario.priority
      );

      button.type = "button";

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

      // Ignore outdated responses after country switching.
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
