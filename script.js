// ------------------------------
// NEW CLOCK + KEEP DATE
// ------------------------------
function showTime() {
    var date = new Date();

    // Time
    var h = date.getHours(); // 0 - 23
    var m = date.getMinutes(); // 0 - 59
    var s = date.getSeconds(); // 0 - 59
    var session = "AM";
    
    if (h == 0) {
        h = 12;
    }
    
    if (h > 12) {
        h = h - 12;
        session = "PM";
    }
    
    h = (h < 10) ? "0" + h : h;
    m = (m < 10) ? "0" + m : m;
    s = (s < 10) ? "0" + s : s;
    
    var time = h + ":" + m + ":" + s + " " + session;

    // Update the new clock element
    document.getElementById("MyClockDisplay").innerText = time;
    document.getElementById("MyClockDisplay").textContent = time;

    // Update date (same as your old code)
    const options = { 
        weekday: "long", 
        year: "numeric", 
        month: "long", 
        day: "numeric" 
    };
    document.getElementById("header-date").innerHTML = date.toLocaleDateString("en-GB", options);

    // Update every second
    setTimeout(showTime, 1000);
}

showTime();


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
