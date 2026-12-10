
"use strict";

/* ==========================================
   SCAM SHIELD
   Multilingual Emergency Content Validation
   Sprint 3 — Step 42E
   ========================================== */

const emergencyContent = (() => {

  const languages = Object.freeze([
    "en",
    "zh-Hant",
    "zh-Hans",
    "ms"
  ]);

  function isObject(value) {
    return value !== null &&
      typeof value === "object" &&
      !Array.isArray(value);
  }

  function hasOwn(object, key) {
    return Object.prototype.hasOwnProperty.call(
      object, key
    );
  }

  function validText(value) {
    return typeof value === "string" &&
      value.trim().length > 0;
  }

  function sameKeys(a, b) {
    return JSON.stringify(Object.keys(a).sort()) ===
      JSON.stringify(Object.keys(b).sort());
  }

  function compareShape(
    original,
    translated,
    path,
    errors
  ) {

    if (typeof original === "string") {

      if (!validText(original)) {
        errors.push(path + ": invalid English text");
      }

      if (!validText(translated)) {
        errors.push(path + ": missing translated text");
      }

      return;
    }

    if (Array.isArray(original)) {

      if (
        original.length === 0 ||
        !Array.isArray(translated) ||
        original.length !== translated.length
      ) {
        errors.push(path + ": array mismatch");
        return;
      }

      original.forEach((value, index) => {
        compareShape(
          value,
          translated[index],
          path + "/" + index,
          errors
        );
      });

      return;
    }

    if (isObject(original)) {

      if (!isObject(translated)) {
        errors.push(path + ": missing object");
        return;
      }

      if (!sameKeys(original, translated)) {
        errors.push(path + ": key mismatch");
      }

      for (const key of Object.keys(original)) {

        compareShape(
          original[key],
          translated[key],
          path + "/" + key,
          errors
        );
      }

      return;
    }

    errors.push(path + ": unsupported content type");
  }

  function validateLanguage(data, language) {

    const errors = [];

    if (!languages.includes(language)) {
      errors.push("Unsupported language");
    }

    if (!isObject(data)) {
      errors.push("Invalid dataset");

      return {
        valid: false,
        language,
        errors
      };
    }

    if (
      !Array.isArray(data.available_languages) ||
      !data.available_languages.includes(language)
    ) {
      errors.push("Language not declared");
    }

    function validateEntry(entry, path) {

      if (
        !isObject(entry) ||
        !isObject(entry.translations) ||
        !isObject(entry.translations.en)
      ) {
        errors.push(path + ": missing English content");
        return;
      }

      if (!hasOwn(entry.translations, language)) {
        errors.push(path + ": missing language");
        return;
      }

      compareShape(
        entry.translations.en,
        entry.translations[language],
        path + "/" + language,
        errors
      );
    }

    if (
      !Array.isArray(data.scenarios) ||
      data.scenarios.length !== 7
    ) {
      errors.push("Invalid scenario collection");
    } else {

      for (const scenario of data.scenarios) {
        validateEntry(
          scenario,
          "scenario/" + (scenario?.id || "unknown")
        );
      }
    }

    if (
      !isObject(data.contacts) ||
      Object.keys(data.contacts).length === 0
    ) {
      errors.push("Invalid contact collection");
    } else {

      for (const [id, contact] of
           Object.entries(data.contacts)) {

        validateEntry(
          contact,
          "contact/" + id
        );
      }
    }

    return {
      valid: errors.length === 0,
      language,
      errors
    };
  }

  function validateDataset(data) {

    const results = languages.map(language =>
      validateLanguage(data, language)
    );

    return {
      valid: results.every(result => result.valid),
      englishValid: results[0].valid,

      validLanguages: results
        .filter(result => result.valid)
        .map(result => result.language),

      results,

      errors: results.flatMap(result =>
        result.errors.map(error =>
          result.language + ": " + error
        )
      )
    };
  }

  function resolveLanguage(data, requested) {

    const english = validateLanguage(data, "en");

    if (!english.valid) {

      return {
        valid: false,
        requested,
        language: null,
        fallback: false,
        errors: english.errors
      };
    }

    const selected = validateLanguage(
      data,
      requested
    );

    if (selected.valid) {

      return {
        valid: true,
        requested,
        language: requested,
        fallback: false,
        errors: []
      };
    }

    return {
      valid: true,
      requested,
      language: "en",
      fallback: true,
      errors: selected.errors
    };
  }

  function getContent(entry, language) {

    if (
      !isObject(entry) ||
      !isObject(entry.translations) ||
      !languages.includes(language) ||
      !hasOwn(entry.translations, language)
    ) {
      return null;
    }

    return entry.translations[language];
  }

  return Object.freeze({
    languages,
    validateLanguage,
    validateDataset,
    resolveLanguage,
    getContent
  });

})();
