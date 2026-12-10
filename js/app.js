
document.addEventListener("DOMContentLoaded", () => {
  const languageSelect = document.getElementById("languageSelect");
  const countrySelect = document.getElementById("countrySelect");

  const savedLanguage =
    localStorage.getItem("scamShieldLanguage") || "en";

  const savedCountry =
    localStorage.getItem("scamShieldCountry") || "AU";

  setLanguage(savedLanguage);

  countrySelect.value =
    ["AU", "MY"].includes(savedCountry) ? savedCountry : "AU";

  languageSelect.addEventListener("change", () => {
    setLanguage(languageSelect.value);
  });

  countrySelect.addEventListener("change", () => {
    localStorage.setItem("scamShieldCountry", countrySelect.value);
  });

  document.querySelectorAll("[data-tool]").forEach(button => {
    button.addEventListener("click", () => {
      alert(translate("featureUnavailable"));
    });
  });

  document.querySelectorAll("[data-placeholder]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();

      if (link.querySelector("#navEmergency")) {
        alert(translate("emergencyUnavailable"));
      } else {
        alert(translate("featureUnavailable"));
      }
    });
  });

  document.getElementById("emergencyButton")
    .addEventListener("click", () => {
      alert(translate("emergencyUnavailable"));
    });
});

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
