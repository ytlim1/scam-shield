
document.addEventListener("DOMContentLoaded", () => {
  const languageSelect = document.getElementById("languageSelect");
  const countrySelect = document.getElementById("countrySelect");

  const savedLanguage = localStorage.getItem("scamShieldLanguage") || "en";
  const savedCountry = localStorage.getItem("scamShieldCountry") || "AU";

  setLanguage(savedLanguage);
  countrySelect.value = savedCountry;

  languageSelect.addEventListener("change", () => {
    setLanguage(languageSelect.value);
  });

  countrySelect.addEventListener("change", () => {
    localStorage.setItem("scamShieldCountry", countrySelect.value);
  });

  document.querySelectorAll("[data-tool]").forEach(button => {
    button.addEventListener("click", () => {
      alert("This investigation feature is under development.");
    });
  });

  document.getElementById("emergencyButton")
    .addEventListener("click", () => {
      alert("Emergency guidance is under development.");
    });
});
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .then(registration => {
        console.log("Scam Shield service worker registered:",
          registration.scope);
      })
      .catch(error => {
        console.error("Service worker registration failed:",
          error);
      });
  });
}
