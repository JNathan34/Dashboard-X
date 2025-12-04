// ------------------------------
// 12 HOUR CLOCK
// ------------------------------
function startTime() {
  const d = new Date();
  let hr = d.getHours();
  let min = d.getMinutes().toString().padStart(2, "0");
  let ampm = hr >= 12 ? "PM" : "AM";

  hr = hr % 12;
  hr = hr ? hr : 12;

  document.getElementById("header-time").innerHTML = `${hr}:${min} ${ampm}`;

  const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
  document.getElementById("header-date").innerHTML = d.toLocaleDateString("en-GB", options);

  setTimeout(startTime, 60000);
}

startTime();


// ------------------------------
// SEARCH → OPEN IN NEW TAB
// ------------------------------
document.getElementById("main-search").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const q = e.target.value.trim();
    if (q)
      window.open("https://www.google.com/search?q=" + encodeURIComponent(q), "_blank");
  }
});


// ------------------------------
// WEATHER WIDGET (Open-Meteo API)
// ------------------------------
function loadWeather() {
  function showFallback() {
    fetch('https://ipapi.co/json/')
      .then(r => r.json())
      .then(data => {
        const lat = data.latitude;
        const lon = data.longitude;
        fetchWeather(lat, lon);
      })
      .catch(() => {
        document.getElementById("weather-location").innerText = "Weather unavailable";
      });
  }

  if (!navigator.geolocation) {
    showFallback();
    return;
  }

  navigator.geolocation.getCurrentPosition((pos) => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;
    fetchWeather(lat, lon);
  }, () => {
    showFallback();
  }, { timeout: 8000 });

  async function fetchWeather(lat, lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (!data || !data.current_weather) {
        document.getElementById("weather-location").innerText = "Weather unavailable";
        return;
      }

      const temp = data.current_weather.temperature;
      const code = data.current_weather.weathercode;

      const descriptions = {
        0: "Clear",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Depositing rime fog",
        51: "Drizzle: Light",
        53: "Drizzle: Moderate",
        55: "Drizzle: Dense",
        61: "Rain: Slight",
        63: "Rain: Moderate",
        65: "Rain: Heavy",
        71: "Snow fall slight",
        73: "Snow fall moderate",
        75: "Snow fall heavy",
        80: "Rain showers: Slight",
        81: "Rain showers: Moderate",
        82: "Rain showers: Violent"
      };

      document.getElementById("weather-location").innerText = "Your Weather";
      document.getElementById("weather-temp").innerText = `${Math.round(temp)}°C`;
      document.getElementById("weather-desc").innerText = descriptions[code] || "Weather";
    }
    catch (err) {
      document.getElementById("weather-location").innerText = "Weather unavailable";
    }
  }
}

loadWeather();


// ------------------------------
// RANDOM BACKGROUND EVERY REFRESH
// ------------------------------
function setRandomBackgroundImage() {

  const images = [
    // City / Night
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920&q=80",

    // Neon
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=80",

    // Mountains / Nature
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80",

    // Extra aesthetic ones
    "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1920&q=80",
  ];

  const pick = images[Math.floor(Math.random() * images.length)];

  document.body.style.backgroundImage = `url(${pick})`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundRepeat = "no-repeat";
  document.body.style.backgroundAttachment = "fixed";
}

setRandomBackgroundImage();
