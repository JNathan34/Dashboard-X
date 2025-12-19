// =================================================================================
// CONFIGURATION
// =================================================================================

let APPS = [];
let SITES = [];

const DEFAULTS = {
  APPS: [
    { id: 'app-1', name: "YouTube", url: "https://www.youtube.com/", icon: "uil-youtube" },
    { id: 'app-2', name: "Facebook", url: "https://www.facebook.com/", icon: "uil-facebook-f" },
    { id: 'app-3', name: "Amazon", url: "https://www.amazon.co.uk/", icon: "uil-amazon" },
    { id: 'app-4', name: "ChatGPT", url: "https://chat.openai.com/", icon: "uil-robot" },
    { id: 'app-5', name: "eBay", url: "https://www.ebay.co.uk/", icon: "uil-shopping-bag" },
    { id: 'app-6', name: "Plex", url: "https://plex.movierequest.work", icon: "uil-play-circle" },
    { id: 'app-7', name: "Gmail", url: "https://mail.google.com/", icon: "uil-envelope" },
    { id: 'app-8', name: "Overseerr", url: "https://overseerr.movierequest.work", icon: "uil-video" },
    { id: 'app-9', name: "Google Home", url: "https://home.google.com", icon: "uil-house-user" },
    { id: 'app-10', name: "Reddit", url: "https://www.reddit.com/", icon: "uil-reddit-alien-alt" },
    { id: 'app-11', name: "Outlook", url: "https://outlook.office.com", icon: "uil-envelope-add" },
    { id: 'app-12', name: "DCG", url: "https://my.dcg.ac.uk/dashboard/home", icon: "uil-university" },
    { id: 'app-13', name: "Immich", url: "https://immich.movierequest.work", icon: "uil-image" },
    { id: 'app-14', name: "Cloudflare", url: "https://dash.cloudflare.com", icon: "uil-cloud-computing" },
    { id: 'app-15', name: "GitHub", url: "https://github.com/", icon: "uil-github" },
    { id: 'app-16', name: "Tautulli", url: "https://tautulli.movierequest.work", icon: "uil-chart-line" },
  ],
  SITES: [
    { name: "plexpoint.pages.dev", url: "https://plexpoint.pages.dev" },
    { name: "pro-games.pages.dev", url: "https://pro-games.pages.dev" },
    { name: "fitlifepro.pages.dev", url: "https://fitlifepro.pages.dev" },
    { name: "sweetshop.pages.dev", url: "https://sweetshop.pages.dev" },
    { name: "mobilerepairs.pages.dev", url: "https://mobilerepairs.pages.dev" },
    { name: "customcomputing.pages.dev", url: "https://customcomputing.pages.dev" },
    { name: "jacobport.pages.dev", url: "https://jacobport.pages.dev" },
    { name: "anathanbrickwork.pages.dev", url: "https://anathanbrickwork.pages.dev" },
  ],
  BACKGROUND_IMAGES: [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1920&q=80",
  ]
};

const CONFIG = {
  COLOR_OPTIONS: ['#5e81ff', '#e57373', '#81c784', '#ffb74d', '#ba68c8', '#4dd0e1'],
  AI_MODELS: {
    'gemini-3-pro-preview': 'Gemini 3 Pro Preview',
    'gemini-3-flash-preview': 'Gemini 3 Flash Preview',
    'gemini-2.5-pro': 'Gemini 2.5 Pro',
    'gemini-2.5-flash': 'Gemini 2.5 Flash',
    'gemini-2.5-flash-lite': 'Gemini 2.5 Flash Lite',
    'gemini-2.0-flash': 'Gemini 2.0 Flash',
    'gemini-2.0-flash-lite': 'Gemini 2.0 Flash Lite',
  },
  DEFAULT_SETTINGS: {
    brandColor: '#5e81ff',
    background: 'shuffle', // Default to shuffle mode
    bgDim: 0.55,
    iconSize: 3,
    geminiApiKey: '',
    aiModel: 'gemini-2.5-flash',
    // Layout is now simpler, AI chat is nested within Apps
    layout: []
  }
};

// =================================================================================
// MAIN SCRIPT
// =================================================================================
document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const timeEl = document.getElementById("header-time");
  const dateEl = document.getElementById("header-date");
  const searchInput = document.getElementById("main-search");
  const mainContainer = document.getElementById('container');
  const resultsContainer = document.getElementById("autocomplete-results");
  const weatherWidget = document.getElementById('weather-widget');
  const weatherInfo = document.getElementById('weather-info');
  const weatherError = document.getElementById('weather-error');
  const settingsIcon = document.getElementById('settings-icon');
  const settingsPanel = document.getElementById('settings-panel');
  const settingsCloseBtn = document.getElementById('settings-close-btn');
  const colorOptionsContainer = document.getElementById('color-options');
  const backgroundOptionsContainer = document.getElementById('background-options');
  const customBgUrlInput = document.getElementById('custom-bg-url');
  const bgDimSlider = document.getElementById('bg-dim-slider');
  const iconSizeSlider = document.getElementById('icon-size-slider');
  const openaiApiKeyInput = document.getElementById('openai-api-key');
  const exportSettingsBtn = document.getElementById('export-settings-btn');
  const deleteAllChatsBtn = document.getElementById('delete-all-chats-btn');
  const importSettingsInput = document.getElementById('import-settings-input');

  const appsManagementList = document.getElementById('apps-management-list');
  const sitesManagementList = document.getElementById('sites-management-list');
  const addNewAppBtn = document.getElementById('add-new-app-btn');
  const addNewSiteBtn = document.getElementById('add-new-site-btn');
  const newAppNameInput = document.getElementById('new-app-name');
  const newAppUrlInput = document.getElementById('new-app-url');
  const newAppIconInput = document.getElementById('new-app-icon');
  const newSiteNameInput = document.getElementById('new-site-name');
  const newSiteUrlInput = document.getElementById('new-site-url');

  // Dynamic elements
  let appsLoop, sitesList, aiChatWidget, aiChatMessages, aiChatForm, aiChatInput, aiModelSelect;

  let currentSettings = {};
  let suggestionIndex = -1;

  // ------------------------------
  // CLOCK & DATE
  // ------------------------------
  function updateTime() {
    const d = new Date();
    let hr = d.getHours();
    let min = d.getMinutes().toString().padStart(2, "0");
    let ampm = hr >= 12 ? "PM" : "AM";

    hr = hr % 12;
    hr = hr ? hr : 12;

    timeEl.textContent = `${hr}:${min} ${ampm}`;

    const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    dateEl.textContent = d.toLocaleDateString("en-GB", options);

    const seconds = d.getSeconds();
    const msUntilNextMinute = (60 - seconds) * 1000;
    setTimeout(updateTime, msUntilNextMinute);
  }

  // ------------------------------
  // SEARCH WITH AUTOCOMPLETE & KEYBOARD NAV
  // ------------------------------
  const performSearch = (query) => {
    if (query) {
      window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, "_blank");
      searchInput.value = ''; // Clear the input after search
    }
  };

  const fetchSuggestions = async (query) => {
    if (!query) {
      resultsContainer.style.display = 'none';
      return [];
    }
    try {
      // Using DuckDuckGo's API for suggestions as it's open and doesn't require a key
      const response = await fetch(`https://duckduckgo.com/ac/?q=${encodeURIComponent(query)}&format=json`);
      if (!response.ok) return;
      
      const suggestions = await response.json();
      return suggestions.map(item => item.phrase);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
      resultsContainer.style.display = 'none';
      return [];
    }
  };

  const displaySuggestions = (suggestions) => {
    if (suggestions.length === 0) {
      resultsContainer.style.display = 'none';
      return;
    }

    resultsContainer.innerHTML = '';
    suggestions.slice(0, 5).forEach((suggestion, index) => { // Show max 5 suggestions
      const item = document.createElement('div');
      item.className = 'autocomplete-item';
      item.textContent = suggestion;
      item.addEventListener('click', () => {
        suggestionIndex = index;
        searchInput.value = suggestion;
        performSearch(suggestion);
        resultsContainer.style.display = 'none';
      });
      resultsContainer.appendChild(item);
    });
    resultsContainer.style.display = 'block';
  };

  searchInput.addEventListener('input', async (e) => {
    const query = e.target.value.trim();
    const suggestions = await fetchSuggestions(query);
    displaySuggestions(suggestions);
    suggestionIndex = -1; // Reset index on new input
  });

  searchInput.addEventListener("keydown", (e) => {
    const items = resultsContainer.querySelectorAll('.autocomplete-item');
    
    if (e.key === "Enter") {
      e.preventDefault();
      if (suggestionIndex > -1) {
        items[suggestionIndex].click();
      } else {
        performSearch(searchInput.value.trim());
      }
      resultsContainer.style.display = 'none';
      return; // Stop further processing for Enter key
    }

    // Handle arrow keys only if there are suggestions
    if (items.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        suggestionIndex = (suggestionIndex + 1) % items.length;
        updateSuggestionHighlight(items);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        suggestionIndex = (suggestionIndex - 1 + items.length) % items.length;
        updateSuggestionHighlight(items);
      }
    }
  });

  function updateSuggestionHighlight(items) {
    items.forEach((item, index) => {
      item.classList.toggle('active', index === suggestionIndex);
    });
    searchInput.value = items[suggestionIndex].textContent;
  }

  // Hide suggestions when clicking outside
  document.addEventListener('click', (e) => {
    if (e.target !== searchInput) {
      resultsContainer.style.display = 'none';
    }
  });

  // ------------------------------
  // DYNAMICALLY GENERATE APPS & SITES
  // ------------------------------
  function generateApps() {
    if (!appsLoop) return;
    appsLoop.innerHTML = '';
    APPS.forEach(app => {
      const appLink = document.createElement('a');
      appLink.className = 'apps-item';
      appLink.href = app.url;
      appLink.target = '_blank';
      appLink.rel = 'noopener';
      appLink.dataset.id = app.id;
      appLink.innerHTML = `
        <div class="apps-icon"><i class="uil ${app.icon}"></i></div>
        <div class="apps-text"><span>${app.name}</span></div>
      `;
      appsLoop.appendChild(appLink);
    });
  }

  function generateSites() {
    if (!sitesList) return;
    sitesList.innerHTML = '';
    SITES.forEach(site => {
      const siteLink = document.createElement('a');
      siteLink.className = 'site-item';
      siteLink.href = site.url;
      siteLink.target = '_blank';
      siteLink.rel = 'noopener';
      siteLink.textContent = site.name;
      sitesList.appendChild(siteLink);
    });
  }

  // ------------------------------
  // LINK MANAGEMENT IN SETTINGS
  // ------------------------------
  function renderLinkManagementUI() {
    appsManagementList.innerHTML = '';
    APPS.forEach((app, index) => {
      const item = document.createElement('div');
      item.className = 'management-item';
      item.innerHTML = `
        <div class="management-item-info">
          <div class="item-name">${app.name}</div>
          <div class="item-sub">${app.url} | ${app.icon}</div>
        </div>
        <div class="management-item-actions">
          <button onclick="deleteLink('app', ${index})"><i class="uil uil-trash-alt"></i></button>
        </div>
      `;
      appsManagementList.appendChild(item);
    });

    sitesManagementList.innerHTML = '';
    SITES.forEach((site, index) => {
      const item = document.createElement('div');
      item.className = 'management-item';
      item.innerHTML = `
        <div class="management-item-info">
          <div class="item-name">${site.name}</div>
          <div class="item-sub">${site.url}</div>
        </div>
        <div class="management-item-actions">
          <button onclick="deleteLink('site', ${index})"><i class="uil uil-trash-alt"></i></button>
        </div>
      `;
      sitesManagementList.appendChild(item);
    });
  }

  window.deleteLink = (type, index) => {
    if (type === 'app') {
      APPS.splice(index, 1);
    } else if (type === 'site') {
      SITES.splice(index, 1);
    }
    saveLinks();
    rerenderAllLinks();
  };

  function rerenderAllLinks() {
    generateApps();
    generateSites();
    renderLinkManagementUI();
  }

  addNewAppBtn.addEventListener('click', () => {
    const name = newAppNameInput.value.trim();
    const url = newAppUrlInput.value.trim();
    const icon = newAppIconInput.value.trim();
    if (name && url && icon) {
      APPS.push({ id: `app-${Date.now()}`, name, url, icon });
      saveLinks();
      rerenderAllLinks();
      newAppNameInput.value = '';
      newAppUrlInput.value = '';
      newAppIconInput.value = '';
    } else {
      alert('Please fill in all fields for the new app.');
    }
  });

  addNewSiteBtn.addEventListener('click', () => {
    const name = newSiteNameInput.value.trim();
    const url = newSiteUrlInput.value.trim();
    if (name && url) {
      SITES.push({ name, url });
      saveLinks();
      rerenderAllLinks();
      newSiteNameInput.value = '';
      newSiteUrlInput.value = '';
    } else {
      alert('Please fill in all fields for the new site.');
    }
  });

  function saveLinks() {
    localStorage.setItem('dashboard_apps', JSON.stringify(APPS));
    localStorage.setItem('dashboard_sites', JSON.stringify(SITES));
  }

  function loadLinks() {
    const savedApps = localStorage.getItem('dashboard_apps');
    const savedSites = localStorage.getItem('dashboard_sites');

    APPS = savedApps ? JSON.parse(savedApps) : [...DEFAULTS.APPS];
    SITES = savedSites ? JSON.parse(savedSites) : [...DEFAULTS.SITES];
  }

  // ------------------------------
  // SETTINGS PANEL
  // ------------------------------
  function setupSettings() {
    // Populate static options
    CONFIG.COLOR_OPTIONS.forEach(color => {
      if (!colorOptionsContainer) return;
      const swatch = document.createElement('div');
      swatch.className = 'color-option';
      swatch.style.backgroundColor = color;
      swatch.dataset.color = color;
      swatch.addEventListener('click', () => updateSetting('brandColor', color));
      colorOptionsContainer.appendChild(swatch);
    });

    DEFAULTS.BACKGROUND_IMAGES.forEach(bg => {
      if (!backgroundOptionsContainer) return;
      const thumb = document.createElement('div');
      thumb.className = 'background-option';
      thumb.style.backgroundImage = `url(${bg})`;
      thumb.dataset.bg = bg;
      thumb.addEventListener('click', () => updateSetting('background', bg));
      backgroundOptionsContainer.appendChild(thumb);
    });

    // Add the special shuffle card
    if (!backgroundOptionsContainer) return;
    const shuffleCard = document.createElement('div');
    shuffleCard.className = 'background-option shuffle-card';
    shuffleCard.dataset.bg = 'shuffle';
    shuffleCard.title = 'Shuffle Background on Refresh';
    shuffleCard.innerHTML = `<i class="uil uil-shuffle"></i>`;
    shuffleCard.addEventListener('click', () => updateSetting('background', 'shuffle'));
    backgroundOptionsContainer.prepend(shuffleCard);

    // Event Listeners
    settingsIcon.addEventListener('click', () => {
      renderLinkManagementUI();
      settingsPanel.classList.add('open');
    });
    settingsPanel.addEventListener('click', (e) => {
      if (e.target === settingsPanel) settingsPanel.classList.remove('open');
    });
    settingsCloseBtn.addEventListener('click', () => settingsPanel.classList.remove('open'));
    customBgUrlInput.addEventListener('change', (e) => {
      if (e.target.value.trim()) updateSetting('background', e.target.value.trim());
    });
    bgDimSlider.addEventListener('input', (e) => updateSetting('bgDim', e.target.value));
    iconSizeSlider.addEventListener('input', (e) => updateSetting('iconSize', e.target.value));
    openaiApiKeyInput.addEventListener('change', (e) => updateSetting('geminiApiKey', e.target.value.trim()));
    exportSettingsBtn.addEventListener('click', exportSettings);
    deleteAllChatsBtn.addEventListener('click', () => AI_Chat.deleteAllChats());
    importSettingsInput.addEventListener('change', importSettings);
  }

  function updateSetting(key, value) {
    currentSettings[key] = value;
    applySetting(key, value);
    saveAllSettings();
  }

  function applySetting(key, value) {
    const root = document.documentElement;
    switch (key) {
      case 'brandColor':
        root.style.setProperty('--brand-color', value);
        document.querySelectorAll('.color-option').forEach(el => el.classList.toggle('active', el.dataset.color === value));
        break;
      case 'background':
        // Only apply image if it's a URL, not the 'shuffle' keyword
        if (value !== 'shuffle') {
          const img = new Image();
          img.src = value;
          img.onload = () => document.body.style.backgroundImage = `url(${value})`;
        }
        document.querySelectorAll('.background-option').forEach(el => el.classList.toggle('active', el.dataset.bg === value));
        break;
      case 'bgDim':
        root.style.setProperty('--bg-dim', value);
        bgDimSlider.value = value;
        break;
      case 'iconSize':
        root.style.setProperty('--icon-size', `${value}rem`);
        iconSizeSlider.value = value;
        break;
      case 'geminiApiKey':
        openaiApiKeyInput.value = value;
        AI_Chat.init(); // Re-initialize chat if key changes
        break;
      case 'aiModel':
        if (aiModelSelect) aiModelSelect.value = value;
        break;
    }
  }

  function loadAllSettings() {
    const saved = JSON.parse(localStorage.getItem('dashboard_settings')) || {};
    currentSettings = { ...CONFIG.DEFAULT_SETTINGS, ...saved };

    // If shuffle is enabled, pick a random background for this session
    if (currentSettings.background === 'shuffle') {
      setRandomBackgroundImage();
    }

    Object.entries(currentSettings).forEach(([key, value]) => applySetting(key, value));
  }

  function saveAllSettings() {
    localStorage.setItem('dashboard_settings', JSON.stringify(currentSettings));
  }

  function exportSettings() {
    const settingsToExport = {
      settings: currentSettings,
      apps: APPS,
      sites: SITES
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(settingsToExport, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "dashboard_settings.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  }

  function importSettings(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        if (imported.settings) {
          Object.keys(CONFIG.DEFAULT_SETTINGS).forEach(key => {
            if (imported.settings[key]) updateSetting(key, imported.settings[key]);
          });
        }
        if (imported.apps) APPS = imported.apps;
        if (imported.sites) SITES = imported.sites;
        saveLinks();
        rerenderAllLinks();
      } catch (err) {
        alert('Error: Invalid settings file.');
      }
    };
    reader.readAsText(file);
    event.target.value = ''; // Reset file input
  }

  // ------------------------------
  // WEATHER WIDGET
  // ------------------------------
  async function getWeatherData(lat, lon) {
    try {
      const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
      const response = await fetch(apiUrl);
      const data = await response.json();

      const { temperature, weathercode, is_day } = data.current_weather;
      const { icon, description } = getWeatherDetails(weathercode, is_day);

      weatherInfo.innerHTML = `
        <div id="weather-icon"><i class="uil ${icon}"></i></div>
        <div>
          <div id="weather-temp">${Math.round(temperature)}°C</div>
          <div id="weather-desc">${description}</div>
        </div>
      `;
      weatherWidget.style.display = 'flex';
    } catch (err) {
      weatherError.textContent = "Could not fetch weather data.";
      weatherWidget.style.display = 'flex';
    }
  }

  function getWeatherDetails(code, isDay) {
    // From WMO Weather interpretation codes
    if ([0, 1].includes(code)) return { icon: isDay ? 'uil-sun' : 'uil-moon', description: 'Clear sky' };
    if ([2].includes(code)) return { icon: isDay ? 'uil-cloud-sun' : 'uil-cloud-moon', description: 'Partly cloudy' };
    if ([3].includes(code)) return { icon: 'uil-cloud', description: 'Overcast' };
    if ([45, 48].includes(code)) return { icon: 'uil-cloud-wind', description: 'Fog' };
    if ([51, 53, 55, 56, 57].includes(code)) return { icon: 'uil-cloud-showers', description: 'Drizzle' };
    if ([61, 63, 65, 66, 67].includes(code)) return { icon: 'uil-cloud-showers-heavy', description: 'Rain' };
    if ([71, 73, 75, 77].includes(code)) return { icon: 'uil-snowflake', description: 'Snow' };
    if ([80, 81, 82].includes(code)) return { icon: 'uil-cloud-rain', description: 'Rain showers' };
    if ([85, 86].includes(code)) return { icon: 'uil-snowflake-alt', description: 'Snow showers' };
    if ([95, 96, 99].includes(code)) return { icon: 'uil-thunderstorm', description: 'Thunderstorm' };
    return { icon: 'uil-question-circle', description: 'Unknown' };
  }

  function getLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          getWeatherData(position.coords.latitude, position.coords.longitude);
        },
        () => {
          weatherError.textContent = "Location access denied. Enable to see weather.";
          weatherWidget.style.display = 'block'; // Show the error
        }
      );
    } else {
      weatherError.textContent = "Geolocation is not supported by this browser.";
      weatherWidget.style.display = 'block';
    }
  }

  // ------------------------------
  // RANDOM BACKGROUND
  // ------------------------------
  function setRandomBackgroundImage() {
    const randomBgUrl = DEFAULTS.BACKGROUND_IMAGES[Math.floor(Math.random() * DEFAULTS.BACKGROUND_IMAGES.length)];
    // Preload the image to prevent flickering and use the transition
    const tempImage = new Image();
    tempImage.src = randomBgUrl;
    tempImage.onload = () => {
      document.body.style.backgroundImage = `url(${randomBgUrl})`;
    };
  }

  // ------------------------------
  // DRAGGABLE GRID
  // ------------------------------
  function initDraggableGrid() {
    new Sortable(appsLoop, {
      animation: 150,
      onEnd: (evt) => {
        const newOrder = Array.from(evt.to.children).map(item => item.dataset.id);
        
        // Reorder the APPS array based on the new DOM order
        APPS.sort((a, b) => newOrder.indexOf(a.id) - newOrder.indexOf(b.id));

        saveLinks();
      }
    });
  }

  // ------------------------------
  // AI CHAT WIDGET
  // ------------------------------
  const AI_Chat = {
    chatHistories: [],
    currentChatIndex: 0,
    isHistoryView: false,

    init() {
      if (!aiChatForm) return; // Don't initialize if widget is disabled

      this.loadHistories();
      this.renderCurrentChat();

      aiChatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userInput = aiChatInput.value.trim();
        if (userInput) {
          this.sendMessage(userInput);
          aiChatInput.value = '';
        }
      });
    },
    loadHistories() {
      const savedHistories = JSON.parse(localStorage.getItem('dashboard_chat_histories'));
      if (savedHistories && savedHistories.length > 0) {
        this.chatHistories = savedHistories;
        this.currentChatIndex = this.chatHistories.length - 1;
      } else {
        // Start with a fresh conversation
        this.startNewChat();
      }
    },
    saveHistories() {
      localStorage.setItem('dashboard_chat_histories', JSON.stringify(this.chatHistories));
    },
    startNewChat() {
      const newConversation = {
        id: Date.now(),
        createdAt: new Date().toISOString(),
        messages: [{ role: 'system', content: 'You are a helpful assistant integrated into a personal dashboard.' }]
      };
      this.chatHistories.push(newConversation);
      this.currentChatIndex = this.chatHistories.length - 1;
      this.renderCurrentChat();
      this.saveHistories();
    },
    deleteChat(index) {
      this.chatHistories.splice(index, 1);
      if (this.chatHistories.length === 0) {
        this.startNewChat();
      } else if (this.currentChatIndex >= index) {
        // If we deleted the current chat or one before it, adjust the index
        this.currentChatIndex = Math.max(0, this.currentChatIndex - 1);
      }
      this.saveHistories();
      this.renderHistoryList();
    },
    deleteAllChats() {
      if (confirm('Are you sure you want to delete ALL chat histories? This cannot be undone.')) {
        this.chatHistories = [];
        this.startNewChat();
        if (this.isHistoryView) this.renderHistoryList();
      }
    },
    toggleHistoryView() {
      this.isHistoryView = !this.isHistoryView;
      if (this.isHistoryView) {
        this.renderHistoryList();
      } else {
        this.renderCurrentChat();
      }
      // Toggle visibility of the delete all button
      const deleteAllBtn = aiChatWidget.querySelector('.delete-all-history-btn');
      if (deleteAllBtn) {
        deleteAllBtn.classList.toggle('hidden', !this.isHistoryView);
      }
    },
    renderHistoryList() {
      aiChatMessages.innerHTML = '';
      aiChatMessages.classList.add('ai-history-view');
      this.chatHistories.slice().reverse().forEach((chat, revIndex) => {
        const originalIndex = this.chatHistories.length - 1 - revIndex;
        const firstUserMessage = chat.messages.find(m => m.role === 'user');
        const previewText = firstUserMessage ? firstUserMessage.parts[0].text : 'New Chat';

        const item = document.createElement('div');
        item.className = 'history-item';
        if (originalIndex === this.currentChatIndex) {
          item.classList.add('active');
        }
        item.innerHTML = `
          <div class="history-item-content">
            <div class="history-item-preview">${previewText}</div>
            <div class="history-item-date">${new Date(chat.createdAt).toLocaleString()}</div>
          </div>
          <button class="delete-chat-btn" title="Delete Chat"><i class="uil uil-trash-alt"></i></button>
        `;
        item.querySelector('.history-item-content').addEventListener('click', () => {
          this.loadChat(originalIndex);
        });
        item.querySelector('.delete-chat-btn').addEventListener('click', (e) => { e.stopPropagation(); this.deleteChat(originalIndex); });
        aiChatMessages.appendChild(item);
      });
    },
    loadChat(index) {
      this.currentChatIndex = index;
      this.isHistoryView = false;
      this.renderCurrentChat();
    },
    renderCurrentChat() {
      if (!aiChatMessages) return;
      aiChatMessages.innerHTML = '';
      aiChatMessages.classList.remove('ai-history-view');
      const currentConversation = this.chatHistories[this.currentChatIndex];
      if (currentConversation) {
        currentConversation.messages.forEach(msg => {
          if (msg.role !== 'system') {
            this.addMessage(msg.role, msg.parts[0].text);
          }
        });
      }
    },
    addMessage(role, content) {
      const messageEl = document.createElement('div');
      messageEl.className = `chat-message ${role}`;

      // Sanitize HTML tags first to prevent injection
      const sanitizedContent = content.replace(/</g, "&lt;").replace(/>/g, "&gt;");

      // Process for code blocks and paragraphs. This is more robust than a single replace.
      const parts = sanitizedContent.split(/(```[\s\S]*?```)/g);
      let finalHtml = '';

      parts.forEach(part => {
        if (part.startsWith('```')) {
          // This is a code block part
          const match = part.match(/```(\w*)\n([\s\S]*?)```/);
          if (match) {
            const lang = match[1] || 'plaintext';
            const code = match[2].trim();
            // Add the pre/code block without <br> tags
            finalHtml += `<pre><code class="language-${lang}">${code}</code></pre>`;
          }
        } else {
          // This is a regular text part, replace newlines with <br>
          finalHtml += part.replace(/\n/g, '<br>');
        }
      });

      messageEl.innerHTML = finalHtml;

      aiChatMessages.appendChild(messageEl);

      // Apply syntax highlighting to any new code blocks
      messageEl.querySelectorAll('pre code').forEach((block) => {
        hljs.highlightElement(block);

        // Add a copy button
        const pre = block.parentElement;
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-code-btn';
        copyBtn.textContent = 'Copy';
        pre.appendChild(copyBtn);

        copyBtn.addEventListener('click', () => {
          navigator.clipboard.writeText(block.textContent).then(() => {
            copyBtn.textContent = 'Copied!';
            setTimeout(() => {
              copyBtn.textContent = 'Copy';
            }, 2000);
          });
        });
      });

      aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    },
    async sendMessage(userInput) {
      const apiKey = currentSettings.geminiApiKey;
      if (!apiKey) {
        this.addMessage('error', 'Google Gemini API key is not set. Please add it in the settings.');
        return;
      }

      this.addMessage('user', userInput);
      this.chatHistories[this.currentChatIndex].messages.push({ role: 'user', parts: [{ text: userInput }] });

      // Show typing indicator
      const typingIndicator = document.createElement('div');
      typingIndicator.className = 'typing-indicator';
      typingIndicator.textContent = 'Assistant is typing...';
      aiChatMessages.appendChild(typingIndicator);
      aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

      try {
        // Gemini uses a different role structure and doesn't have a 'system' role in the main chat.
        // We filter it out and will add it as a system instruction if needed.
        const chatHistoryForApi = this.chatHistories[this.currentChatIndex].messages
            .filter(msg => msg.role !== 'system')
            .map(msg => ({
                role: msg.role === 'assistant' ? 'model' : 'user', // Gemini uses 'model' for assistant
                parts: msg.parts,
            }));

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${currentSettings.aiModel}:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: chatHistoryForApi,
          })
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error?.message || 'An unknown API error occurred. Check your API key and billing status.');
        }

        const data = await response.json();
        const assistantReply = data.candidates[0].content.parts[0].text;

        this.addMessage('assistant', assistantReply);
        this.chatHistories[this.currentChatIndex].messages.push({ role: 'assistant', parts: [{ text: assistantReply }] });
        this.saveHistories();

      } catch (error) {
        this.addMessage('error', `Error: ${error.message}`);
        console.error('AI Chat Error:', error);
      } finally {
        // This will always run, ensuring the indicator is removed.
        if (aiChatMessages.contains(typingIndicator)) {
          aiChatMessages.removeChild(typingIndicator);
        }
      }
    }
  };

  // ------------------------------
  // LAYOUT MANAGEMENT
  // ------------------------------
  function renderDashboardLayout() {
    // Re-assign references to the newly created DOM elements
    appsLoop = document.getElementById('apps-loop');
    sitesList = document.getElementById('sites-list');

    // Inject the AI chat widget into the apps section and set up the toggle
    const appsSection = document.getElementById('apps');
    if (appsSection) {
      const aiChatHtml = `<div id="ai-chat-widget" class="widget hidden" data-widget-id="ai_chat"><div class="widget-header"><div class="widget-title-container"><select id="ai-model-select-widget" class="widget-title-select"></select></div><div class="widget-actions"><button class="widget-btn history-btn" title="Chat History"><i class="uil uil-history"></i></button><button class="widget-btn delete-all-history-btn hidden" title="Delete All Chats"><i class="uil uil-trash"></i></button><button class="widget-btn clear-chat-btn" title="New Chat"><i class="uil uil-plus-circle"></i></button><button class="widget-btn fullscreen-btn" title="Toggle Fullscreen"><i class="uil uil-expand-arrows-alt"></i></button></div></div><div id="ai-chat-messages"></div><form id="ai-chat-form"><input type="text" id="ai-chat-input" class="settings-input" placeholder="Ask something..."><button type="submit" class="settings-btn"><i class="uil uil-message"></i></button></form></div>`;
      appsSection.insertAdjacentHTML('beforeend', aiChatHtml);

      const toggleBtn = document.createElement('button');
      toggleBtn.className = 'view-toggle-btn';
      toggleBtn.title = 'Switch to AI Assistant';
      toggleBtn.innerHTML = `<i class="uil uil-robot"></i>`;
      document.getElementById('search').prepend(toggleBtn);

      aiChatWidget = document.getElementById('ai-chat-widget');

      toggleBtn.addEventListener('click', () => {
        const isAiVisible = !aiChatWidget.classList.contains('hidden');
        const icon = toggleBtn.querySelector('i');
        if (isAiVisible) {
          // Switch to Apps view
          aiChatWidget.classList.add('hidden');
          appsLoop.classList.remove('hidden');
          icon.classList.remove('uil-apps');
          icon.classList.add('uil-robot');
          toggleBtn.title = 'Switch to AI Assistant';
        } else {
          // Switch to AI view
          aiChatWidget.classList.remove('hidden');
          appsLoop.classList.add('hidden');
          icon.classList.remove('uil-robot');
          icon.classList.add('uil-apps');
          toggleBtn.title = 'Switch to Apps';
        }
      });
    }

    // Assign AI chat elements now that they've been injected
    aiChatMessages = document.getElementById('ai-chat-messages');
    aiChatForm = document.getElementById('ai-chat-form');
    aiChatInput = document.getElementById('ai-chat-input');
    aiChatWidget = document.getElementById('ai-chat-widget');
    aiModelSelect = document.getElementById('ai-model-select-widget');

    // Populate the new AI Model selector inside the widget
    if (aiModelSelect) {
      Object.entries(CONFIG.AI_MODELS).forEach(([value, name]) => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = name;
        aiModelSelect.appendChild(option);
      });
      aiModelSelect.addEventListener('change', (e) => updateSetting('aiModel', e.target.value));
    }

    // Re-render content and re-initialize features for the new layout
    generateApps();
    generateSites();
    if (appsLoop) initDraggableGrid();
    if (aiChatWidget) {
      AI_Chat.init();
      const clearBtn = aiChatWidget.querySelector('.clear-chat-btn');
      const fullscreenBtn = aiChatWidget.querySelector('.fullscreen-btn');
      const historyBtn = aiChatWidget.querySelector('.history-btn');
      const deleteAllHistoryBtn = aiChatWidget.querySelector('.delete-all-history-btn');

      clearBtn.addEventListener('click', () => AI_Chat.startNewChat());
      historyBtn.addEventListener('click', () => AI_Chat.toggleHistoryView());
      deleteAllHistoryBtn.addEventListener('click', () => AI_Chat.deleteAllChats());
      fullscreenBtn.addEventListener('click', () => {
        aiChatWidget.classList.toggle('fullscreen');
        const icon = fullscreenBtn.querySelector('i');
        if (aiChatWidget.classList.contains('fullscreen')) {
          icon.classList.replace('uil-expand-arrows-alt', 'uil-compress-arrows');
        } else {
          icon.classList.replace('uil-compress-arrows', 'uil-expand-arrows-alt');
        }
      });
    }
  }

  // --- Initializations ---
  loadLinks();
  updateTime();
  // Settings must be loaded before rendering the layout that depends on them
  loadAllSettings();
  renderDashboardLayout();
  getLocation();
  setupSettings();

  // Focus the search bar on load
  searchInput.focus();
});
