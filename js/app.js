
"use strict";

/* ==========================================
   SCAM SHIELD
   Home application controller
   Application version: v0.3.0-dev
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


  /* Investigation tools */

  document.querySelectorAll("[data-tool]")
    .forEach(button => {

      button.addEventListener("click", () => {

        const tool = button.dataset.tool;

        switch (tool) {

          case "url":

            window.location.href = "./check-url.html";
            break;

          default:

            alert(translate("featureUnavailable"));
            break;

        }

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




  console.log(
    "Scam Shield v0.3.0-dev — Home navigation initialised."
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
