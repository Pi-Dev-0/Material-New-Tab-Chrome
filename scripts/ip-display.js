/*
 * Material You NewTab
 * IP Display Script
 */

document.addEventListener("DOMContentLoaded", () => {
  const ipAddressWeatherSpan = document.getElementById("ipAddressWeather");

  async function fetchIP() {
    if (!ipAddressWeatherSpan) return;

    const currentLanguage = localStorage.getItem("selectedLanguage") || "en";
    const loadingText =
      translations[currentLanguage]?.loadingIP || "Loading...";
    const errorText = translations[currentLanguage]?.errorIP || "Error";

    // Use cached data if available
    if (window.cachedIPInfo) {
      ipAddressWeatherSpan.innerText = window.cachedIPInfo.ip;
      ipAddressWeatherSpan.style.cursor = "pointer";
      return;
    }

    ipAddressWeatherSpan.innerText = loadingText;

    try {
      const response = await fetch("https://ipinfo.io/json/");
      const data = await response.json();
      ipAddressWeatherSpan.innerText = data.ip;
      window.cachedIPInfo = data; // Cache for weather.js if needed
    } catch (error) {
      console.error("Error fetching IP:", error);
      ipAddressWeatherSpan.innerText = errorText;
    }
  }

  // Fetch on initial load
  fetchIP();

  // Optionally refresh when clicking the IP text
  if (ipAddressWeatherSpan) {
    ipAddressWeatherSpan.style.cursor = "pointer";
    ipAddressWeatherSpan.addEventListener("click", (e) => {
      e.preventDefault();
      fetchIP();
    });
  }
});
