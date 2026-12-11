
"use strict";

/* ==========================================
   SCAM SHIELD
   Home application controller
   Sprint 3 — Step 43B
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

  /* Investigation tools remain placeholders */

  document.querySelectorAll("[data-tool]")
    .forEach(button => {

      button.addEventListener("click", () => {

        alert(translate("featureUnavailable"));

      });

    });

  /* Unfinished navigation modules */

  document.querySelectorAll("[data-placeholder]")
    .forEach(link => {

      link.addEventListener("click", event => {

        event.preventDefault();

        alert(translate("featureUnavailable"));

      });

    });

  /* Emergency Assistance */

  const emergencyButton =
    document.getElementById("emergencyButton");

  emergencyButton.addEventListener("click", () => {

    window.location.href = "./emergency.html";

  });

  console.log(
    "Scam Shield Home navigation initialised — Step 43B."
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
          "Scam Shield service worker registered:",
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
