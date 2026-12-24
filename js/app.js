
"use strict";

/* ==========================================
   ScamPARE
   Home application controller
   Application version: v1.1.1
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const languageSelect =
    document.getElementById("languageSelect");

  const countrySelect =
    document.getElementById("countrySelect");

  
  function readPreference(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (error) {
      console.warn(
        "Preference storage unavailable:", key
      );
      return fallback;
    }
  }

  const savedLanguage =
    readPreference("scamShieldLanguage", "en");

  const savedCountry =
    readPreference("scamShieldCountry", "AU");


  setLanguage(savedLanguage);

  countrySelect.value =
    ["AU", "MY"].includes(savedCountry)
      ? savedCountry
      : "AU";

  /* Language preference */

  languageSelect.addEventListener("change", () => {

    setLanguage(languageSelect.value);

  });

  /* Country preference */

  countrySelect.addEventListener("change", () => {

    try {
      localStorage.setItem(
        "scamShieldCountry",
        countrySelect.value
      );
    } catch (error) {
      console.warn(
        "Unable to save country preference."
      );
    }


  });


  console.log(
    "ScamPARE v1.1.1 — Home navigation initialised."
  );


});

/* ==========================================
   SERVICE WORKER REGISTRATION
   Existing behaviour retained
   ========================================== */

if ("serviceWorker" in navigator) {

  window.addEventListener("load", () => {

    navigator.serviceWorker
      .register("./service-worker.js")

      .then(registration => {

        console.log(
          "ScamPARE service worker registered:",
          registration.scope
        );

      })

      .catch(error => {

        console.error(
          "Service worker registration failed:",
          error
        );

      });

  });

}
