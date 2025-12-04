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
