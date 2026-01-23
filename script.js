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
    { id: 'app-5', name: "eBay", url: "https://www.ebay.co.uk/", icon: "uil-shopping-bag" },
    { id: 'app-7', name: "Gmail", url: "https://mail.google.com/", icon: "uil-envelope" },
  ],
  SITES: [
    // Default sites removed
  ],
  BACKGROUND_IMAGES: [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1477346611705-65d1883cee1e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1534224039826-c7a0eda0e6b3?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=1920&q=80"
  ]
};

const CONFIG = {
  COLOR_OPTIONS: ['#5e81ff', '#e57373', '#81c784', '#ffb74d', '#ba68c8', '#4dd0e1', '#009688', '#e91e63', '#673ab7', '#3f51b5', '#cddc39', '#607d8b', '#ff5722', '#795548', '#9e9e9e'],
  AI_MODELS: {
    'gemini-3-pro-preview': 'Gemini 3 Pro Preview',
    'gemini-3-flash-preview': 'Gemini 3 Flash Preview',
    'gemini-2.5-pro': 'Gemini 2.5 Pro',
    'gemini-2.5-flash': 'Gemini 2.5 Flash',
    'gemini-2.5-flash-lite': 'Gemini 2.5 Flash Lite',
    'gemini-2.0-flash': 'Gemini 2.0 Flash',
    'gemini-2.0-flash-lite': 'Gemini 2.0 Flash Lite'
  },
  DEFAULT_SETTINGS: {
    brandColor: '#5e81ff',
    background: 'shuffle', // Default to shuffle mode
    bgDim: 0.55,
    iconSize: 3,
    geminiApiKey: '',
    aiModel: 'gemini-3-flash-preview',
    // Layout is now simpler, AI chat is nested within Apps
    layout: [],
    timeFormat: '12',
    clockColor: false,
    centerApps: true,
    gridColumns: 4,
    customBackgrounds: [],
    bgMode: 'static', // static, shuffle, cycle
    bgInterval: 'refresh', // refresh, or ms value
    hideFooter: true
  },
  // Google Cloud Configuration
  GOOGLE: {
    CLIENT_ID: '660239609424-15b3r6pt9mjejffj9roao9l44as08bk1.apps.googleusercontent.com', // Enter your Client ID here (e.g., "123...apps.googleusercontent.com")
    API_KEY: ''    // Enter your API Key here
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

  // Inject styles for keyboard navigation (to clear hover effects)
  const styleKeyboardNav = document.createElement('style');
  styleKeyboardNav.textContent = `
    #autocomplete-results.using-keyboard .autocomplete-item { pointer-events: none; }
  `;
  document.head.appendChild(styleKeyboardNav);

  document.addEventListener('mousemove', () => {
    if (resultsContainer) resultsContainer.classList.remove('using-keyboard');
  });

  // Create wrapper for alignment to ensure dropdown matches search bar width/position
  const searchWrapper = document.createElement('div');
  searchWrapper.className = 'search-wrapper';
  if (searchInput && searchInput.parentNode) {
    searchInput.parentNode.insertBefore(searchWrapper, searchInput);
    searchWrapper.appendChild(searchInput);
    if (resultsContainer) searchWrapper.appendChild(resultsContainer);
  }

  const weatherInfo = document.getElementById('weather-info');
  const weatherError = document.getElementById('weather-error');
  const settingsIcon = document.getElementById('settings-icon');
  const settingsPanel = document.getElementById('settings-panel');
  const settingsCloseBtn = document.getElementById('settings-close-btn');
  const colorOptionsContainer = document.getElementById('color-options');
  const backgroundOptionsContainer = document.getElementById('background-options');
  
  const newBgUrlInput = document.getElementById('new-bg-url');
  const addBgUrlBtn = document.getElementById('add-bg-url-btn');
  const uploadBgBtn = document.getElementById('upload-bg-btn');
  const bgFileInput = document.getElementById('bg-file-input');
  const customBgList = document.getElementById('custom-bg-list');
  const bgModeSelect = document.getElementById('bg-mode-select');
  const bgIntervalSelect = document.getElementById('bg-interval-select');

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
  let appsLoop, sitesList, aiChatWidget, calendarWidget, aiChatMessages, aiChatForm, aiChatInput, aiModelSelect;

  let currentSettings = {};
  let suggestionIndex = -1;
  let originalSearchQuery = '';
  let editingState = { type: null, index: -1 };
  let bgCycleIntervalId = null;

  // ------------------------------
  // CLOUD SYNC MANAGER (Google Drive)
  // ------------------------------
  const CloudManager = {
    tokenClient: null,
    accessToken: null,
    saveFileId: null,
    saveTimeout: null,
    isRestoring: false,
    statusEl: null,
    btnEl: null,
    userCardEl: null,
    syncBtnEl: null,

    init() {
      // Always render the initial UI state for the cloud features.
      const storedUser = localStorage.getItem('google_user_info');
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser);
          this.updateUI(true, user);
        } catch (e) {
          console.error('Error parsing stored user:', e);
          this.updateUI(false); // Fallback to signed-out state
        }
      } else {
        this.updateUI(false);
      }

      // If API keys are missing, we can't initialize the cloud sync functionality.
      if (!CONFIG.GOOGLE.CLIENT_ID || !CONFIG.GOOGLE.API_KEY) return;

      // Sanitize keys (remove accidental spaces)
      CONFIG.GOOGLE.CLIENT_ID = CONFIG.GOOGLE.CLIENT_ID.trim();
      CONFIG.GOOGLE.API_KEY = CONFIG.GOOGLE.API_KEY.trim();

      // Check for stored token
      const storedToken = localStorage.getItem('google_access_token');
      if (storedToken) {
        this.accessToken = storedToken;
      }

      // Load Google Scripts dynamically
      const scriptApi = document.createElement('script');
      scriptApi.src = "https://apis.google.com/js/api.js";
      scriptApi.onload = () => gapi.load('client', async () => {
        await this.initGapiClient();
        if (this.accessToken) {
            gapi.client.setToken({ access_token: this.accessToken });
            await this.fetchUserInfo();
            this.syncFromCloud();
        }
      });
      document.head.appendChild(scriptApi);

      const scriptGsi = document.createElement('script');
      scriptGsi.src = "https://accounts.google.com/gsi/client";
      scriptGsi.onload = this.initGsiClient.bind(this);
      document.head.appendChild(scriptGsi);
    },

    async initGapiClient() {
      try {
        await gapi.client.init({
          apiKey: CONFIG.GOOGLE.API_KEY,
          discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/drive/v3/rest', 'https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest'],
        });
      } catch (e) {
        console.error('GAPI Init Error:', e);
      }
    },

    initGsiClient() {
      this.tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: CONFIG.GOOGLE.CLIENT_ID,
        scope: 'https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/calendar.events.readonly',
        callback: (resp) => {
          if (resp.error) {
            console.error('Auth Error:', resp);
            return;
          }
          this.accessToken = resp.access_token;
          
          // Save persistence
          const expiry = Date.now() + (resp.expires_in * 1000);
          localStorage.setItem('google_access_token', resp.access_token);
          localStorage.setItem('google_token_expiry', expiry);

          // Set token for gapi calls so syncFromCloud works
          if (gapi.client) gapi.client.setToken(resp);
          this.fetchUserInfo().then(() => this.syncFromCloud());
          CalendarManager.init(); // Refresh calendar with new token
        },
      });
    },

    handleAuthClick() {
      if (!CONFIG.GOOGLE.CLIENT_ID || !CONFIG.GOOGLE.API_KEY) {
        return alert("Google API Configuration missing. Please enter your CLIENT_ID and API_KEY in the script.js file.");
      }
      if (!this.tokenClient) {
        return alert("Google Services are still loading or failed to load. Check the browser console for errors.");
      }

      if (this.accessToken || localStorage.getItem('google_user_info')) {
        this.signOut();
      } else {
        // Sign In
        this.tokenClient.requestAccessToken({});
      }
    },

    signOut() {
      if (this.accessToken) {
        try { google.accounts.oauth2.revoke(this.accessToken); } catch(e) {}
      }
      if (gapi.client) gapi.client.setToken(null);
      this.accessToken = null;
      this.saveFileId = null;
      
      localStorage.removeItem('google_access_token');
      localStorage.removeItem('google_token_expiry');
      localStorage.removeItem('google_user_info');
      
      this.updateUI(false);
      CalendarManager.renderError("Please sign in to view your calendar.");
    },

    async fetchUserInfo() {
      try {
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { 'Authorization': `Bearer ${this.accessToken}` }
        });
        if (!res.ok) throw new Error('Token invalid');
        const data = await res.json();
        localStorage.setItem('google_user_info', JSON.stringify(data));
        this.updateUI(true, data);
      } catch (e) {
        console.error('User Info Error:', e);
        if (!localStorage.getItem('google_user_info')) {
          this.signOut();
        }
      }
    },

    log(msg, isError = false) {
      if (this.statusEl) {
        this.statusEl.textContent = msg;
        this.statusEl.style.color = isError ? '#ff8a80' : (msg.includes('Success') || msg.includes('Saved') || msg.includes('Synced') ? '#81c784' : 'rgba(255,255,255,0.7)');
        this.statusEl.style.opacity = '1';
      }
    },

    updateUI(isSignedIn, user = null) {
      // Update Status Text
      if (this.statusEl) {
         this.statusEl.textContent = isSignedIn ? 'Account connected' : 'Sync settings across devices';
         this.statusEl.style.color = isSignedIn ? '#81c784' : '';
         this.statusEl.style.opacity = isSignedIn ? '1' : '0.6';
      }

      // Update User Card in Settings
      if (this.userCardEl) {
        if (isSignedIn && user) {
            this.userCardEl.style.display = 'flex';
            this.userCardEl.innerHTML = `
                <img src="${user.picture}" style="width: 38px; height: 38px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.1);">
                <div style="overflow: hidden; display: flex; flex-direction: column; justify-content: center;">
                    <div style="font-weight: 600; font-size: 0.95rem; color: #fff;">${user.name}</div>
                    <div style="font-size: 0.8rem; opacity: 0.6;">${user.email}</div>
                </div>
            `;
        } else {
            this.userCardEl.style.display = 'none';
        }
      }

      // Toggle Sync Button & Detailed Status
      if (this.syncBtnEl) {
        this.syncBtnEl.style.display = isSignedIn ? 'flex' : 'none';
      }

      if (this.btnEl) {
        if (isSignedIn) {
          this.btnEl.innerHTML = '<i class="uil uil-signout"></i> Sign Out';
          this.btnEl.style.background = 'rgba(255, 59, 48, 0.1)';
          this.btnEl.style.color = '#ff453a';
          this.btnEl.style.border = '1px solid rgba(255, 59, 48, 0.2)';
        } else {
          this.btnEl.innerHTML = '<img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="18" height="18"> Sign in with Google';
          this.btnEl.style.background = '#fff';
          this.btnEl.style.color = '#1f1f1f';
          this.btnEl.style.border = 'none';
        }
      }
      
      // Main Page Profile Pic
      this.renderProfilePic(isSignedIn, user);
    },

    renderProfilePic(isSignedIn, user) {
        let picContainer = document.getElementById('user-profile-pic');

        if (!picContainer) {
            picContainer = document.createElement('div');
            picContainer.id = 'user-profile-pic';
            picContainer.style.cssText = 'position: fixed; top: 20px; left: 20px; z-index: 1000; display: flex; align-items: center; gap: 10px; background: rgba(0,0,0,0.3); backdrop-filter: blur(10px); padding: 5px 15px 5px 5px; border-radius: 30px; border: 1px solid rgba(255,255,255,0.1); transition: all 0.3s; cursor: pointer;';
            document.body.appendChild(picContainer);
            
            picContainer.addEventListener('mouseenter', () => picContainer.style.background = 'rgba(0,0,0,0.5)');
            picContainer.addEventListener('mouseleave', () => picContainer.style.background = 'rgba(0,0,0,0.3)');
            
            picContainer.addEventListener('click', () => {
                if (!this.accessToken) {
                    this.handleAuthClick();
                } else {
                    if (settingsPanel) {
                        settingsPanel.classList.add('open');
                        const content = settingsPanel.querySelector('.settings-panel-content');
                        if (content) content.scrollTop = content.scrollHeight;
                    }
                }
            });
        }
        
        if (isSignedIn && user) {
            picContainer.innerHTML = `
                <img src="${user.picture}" style="width: 32px; height: 32px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.2);">
                <span style="font-size: 0.9rem; font-weight: 500; color: rgba(255,255,255,0.9);">${user.name}</span>
            `;
        } else {
            picContainer.innerHTML = `
                <div style="width: 32px; height: 32px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center;">
                    <i class="uil uil-user" style="font-size: 1.2rem; color: #fff;"></i>
                </div>
                <span style="font-size: 0.9rem; font-weight: 500; color: rgba(255,255,255,0.9);">Guest</span>
            `;
        }
    },

    scheduleSave() {
      if (!this.accessToken || this.isRestoring) return;
      this.log('Syncing changes...');
      clearTimeout(this.saveTimeout);
      this.saveTimeout = setTimeout(() => this.saveToCloud(), 2000); // Debounce 2s
    },

    async saveToCloud() {
      try {
        const data = {
          settings: currentSettings,
          apps: APPS,
          sites: SITES,
          chatHistory: AI_Chat.chatHistories,
          timestamp: Date.now()
        };
        
        const fileContent = JSON.stringify(data);
        const file = new Blob([fileContent], {type: 'application/json'});
        const metadata = {
          name: 'dashboard_save.json',
          mimeType: 'application/json'
        };

        if (!this.saveFileId) {
          metadata.parents = ['appDataFolder'];
        }

        const form = new FormData();
        form.append('metadata', new Blob([JSON.stringify(metadata)], {type: 'application/json'}));
        form.append('file', file);

        const method = this.saveFileId ? 'PATCH' : 'POST';
        const url = `https://www.googleapis.com/upload/drive/v3/files/${this.saveFileId || ''}?uploadType=multipart`;

        const response = await fetch(url, {
          method: method,
          headers: new Headers({ 'Authorization': 'Bearer ' + this.accessToken }),
          body: form
        });

        const val = await response.json();
        if (!response.ok) throw { result: val };

        if (!this.saveFileId && val.id) this.saveFileId = val.id;
        this.log('Saved to Cloud');
      } catch (e) {
        console.error('Cloud Save Error:', e);
        let msg = 'Save Failed';
        if (e.result && e.result.error) {
           msg = e.result.error.message || ('Error ' + e.result.error.code);
        }
        this.log(msg, true);
      }
    },

    async syncFromCloud() {
      this.log('Checking Cloud...');
      
      if (this.syncBtnEl) {
        const icon = this.syncBtnEl.querySelector('i');
        if (icon) icon.classList.add('spinning');
      }
      
      // Ensure GAPI client is ready before making requests
      if (!gapi.client || !gapi.client.drive) {
        await this.initGapiClient();
      }

      try {
        const response = await gapi.client.drive.files.list({
          q: "name = 'dashboard_save.json' and 'appDataFolder' in parents",
          spaces: 'appDataFolder',
          fields: 'files(id, name)'
        });
        const files = response.result.files;
        if (files && files.length > 0) {
          this.saveFileId = files[0].id;
          const fileRes = await gapi.client.drive.files.get({ fileId: this.saveFileId, alt: 'media' });
          this.isRestoring = true;
          
          let data = fileRes.result;
          // Handle case where result is a string (sometimes happens with alt=media)
          if (typeof data === 'string') { try { data = JSON.parse(data); } catch(e){} }
          
          applySettingsData(data);
          this.isRestoring = false;
          this.log('Synced successfully');
        } else {
          this.log('No cloud save found');
        }
      } catch (e) {
        console.error('Cloud Load Error:', e);
        let msg = 'Sync Error';
        if (e.result && e.result.error) {
            msg = e.result.error.message || ('Error ' + e.result.error.code);
        }
        this.log(msg, true);
      } finally {
        if (this.syncBtnEl) {
            const icon = this.syncBtnEl.querySelector('i');
            if (icon) icon.classList.remove('spinning');
        }
      }
    }
  };

  // ------------------------------
  // CLOCK & DATE
  // ------------------------------
  function updateTime() {
    const d = new Date();
    let hr = d.getHours();
    let min = d.getMinutes().toString().padStart(2, "0");
    let sec = d.getSeconds().toString().padStart(2, "0");
    
    if (currentSettings.timeFormat === '24') {
      timeEl.textContent = `${hr.toString().padStart(2, '0')}:${min}:${sec}`;
    } else {
      let ampm = hr >= 12 ? "PM" : "AM";
      hr = hr % 12;
      hr = hr ? hr : 12;
      timeEl.textContent = `${hr}:${min}:${sec} ${ampm}`;
    }

    const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    dateEl.textContent = d.toLocaleDateString("en-GB", options);

    setTimeout(updateTime, 1000);
  }

  // ------------------------------
  // SEARCH WITH AUTOCOMPLETE & KEYBOARD NAV
  // ------------------------------
  const performSearch = (query) => {
    if (!query) return;

    // Check if the query is a URL (starts with http/https) or a domain-like string (contains '.' and no spaces)
    const isUrlLike = query.startsWith('http://') || query.startsWith('https://') || (query.includes('.') && !query.includes(' '));

    if (isUrlLike) {
      // If it's a URL-like string but doesn't have a protocol, add https://
      const fullUrl = (query.startsWith('http://') || query.startsWith('https://')) ? query : `https://${query}`;
      window.open(fullUrl, "_blank");
    } else {
      // Otherwise, treat it as a search term
      window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, "_blank");
    }
    searchInput.value = ''; // Clear the input after search
  };

  const fetchSuggestions = (query) => {
    if (!query) {
      resultsContainer.style.display = 'none';
      return Promise.resolve([]);
    }

    return new Promise((resolve) => {
      // JSONP workaround for CORS to allow running from file://
      const callbackName = 'google_suggest_' + Math.random().toString(36).slice(2);
      
      window[callbackName] = (data) => {
        delete window[callbackName];
        document.body.removeChild(document.getElementById(callbackName));
        resolve(data[1] || []);
      };

      const script = document.createElement('script');
      script.src = `https://suggestqueries.google.com/complete/search?client=firefox&q=${encodeURIComponent(query)}&callback=${callbackName}`;
      script.id = callbackName;
      script.onerror = () => {
        delete window[callbackName];
        if (document.getElementById(callbackName)) document.body.removeChild(document.getElementById(callbackName));
        resolve([]);
      };
      document.body.appendChild(script);
    });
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
      item.addEventListener('mouseenter', () => {
        suggestionIndex = index;
        updateSuggestionHighlight(resultsContainer.querySelectorAll('.autocomplete-item'));
      });
      resultsContainer.appendChild(item);
    });
    resultsContainer.style.display = 'block';
  };

  let debounceTimer;
  searchInput.addEventListener('input', (e) => {
    originalSearchQuery = e.target.value;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(async () => {
      const query = e.target.value.trim();
      const suggestions = await fetchSuggestions(query);
      displaySuggestions(suggestions);
      suggestionIndex = -1;
    }, 200);
  });

  searchInput.addEventListener('focus', async () => {
    originalSearchQuery = searchInput.value;
    const query = searchInput.value.trim();
    if (query) {
      const suggestions = await fetchSuggestions(query);
      displaySuggestions(suggestions);
    }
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

    if (e.key === "Tab") {
      if (items.length > 0 && suggestionIndex > -1) {
        e.preventDefault();
        searchInput.value = items[suggestionIndex].textContent;
        resultsContainer.style.display = 'none';
      }
      return;
    }

    // Handle arrow keys only if there are suggestions
    if (items.length > 0) {
      if (e.key === "ArrowDown") {
        resultsContainer.classList.add('using-keyboard');
        e.preventDefault();
        if (suggestionIndex === items.length - 1) suggestionIndex = -1;
        else suggestionIndex++;
        updateSuggestionHighlight(items);
        searchInput.value = (suggestionIndex === -1) ? originalSearchQuery : items[suggestionIndex].textContent;
      } else if (e.key === "ArrowUp") {
        resultsContainer.classList.add('using-keyboard');
        e.preventDefault();
        if (suggestionIndex === -1) suggestionIndex = items.length - 1;
        else suggestionIndex--;
        updateSuggestionHighlight(items);
        searchInput.value = (suggestionIndex === -1) ? originalSearchQuery : items[suggestionIndex].textContent;
      }
    }
  });

  function updateSuggestionHighlight(items) {
    items.forEach((item, index) => {
      item.classList.toggle('active', index === suggestionIndex);
    });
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
      siteLink.dataset.id = site.url;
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
          <button onclick="editLink('app', ${index})"><i class="uil uil-pen"></i></button>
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
          <button onclick="editLink('site', ${index})"><i class="uil uil-pen"></i></button>
          <button onclick="deleteLink('site', ${index})"><i class="uil uil-trash-alt"></i></button>
        </div>
      `;
      sitesManagementList.appendChild(item);
    });
  }

  window.deleteLink = (type, index) => {
    // Reset edit state if deleting to prevent conflicts
    editingState = { type: null, index: -1 };
    if (type === 'app') addNewAppBtn.innerHTML = '<i class="uil uil-plus"></i> Add';
    else addNewSiteBtn.innerHTML = '<i class="uil uil-plus"></i> Add';

    if (type === 'app') {
      APPS.splice(index, 1);
    } else if (type === 'site') {
      SITES.splice(index, 1);
    }
    saveLinks();
    rerenderAllLinks();
  };

  window.editLink = (type, index) => {
    editingState = { type, index };
    if (type === 'app') {
      const app = APPS[index];
      if (app) {
        newAppNameInput.value = app.name;
        newAppUrlInput.value = app.url;
        newAppIconInput.value = app.icon;
        addNewAppBtn.innerHTML = '<i class="uil uil-check"></i> Update';
        newAppNameInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        newAppNameInput.focus();
      }
    } else if (type === 'site') {
      const site = SITES[index];
      if (site) {
        newSiteNameInput.value = site.name;
        newSiteUrlInput.value = site.url;
        addNewSiteBtn.innerHTML = '<i class="uil uil-check"></i> Update';
        newSiteNameInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        newSiteNameInput.focus();
      }
    }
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
      if (editingState.type === 'app' && editingState.index !== -1) {
        APPS[editingState.index] = { ...APPS[editingState.index], name, url, icon };
        editingState = { type: null, index: -1 };
        addNewAppBtn.innerHTML = '<i class="uil uil-plus"></i> Add';
      } else {
        APPS.push({ id: `app-${Date.now()}`, name, url, icon });
      }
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
      if (editingState.type === 'site' && editingState.index !== -1) {
        SITES[editingState.index] = { ...SITES[editingState.index], name, url };
        editingState = { type: null, index: -1 };
        addNewSiteBtn.innerHTML = '<i class="uil uil-plus"></i> Add';
      } else {
        SITES.push({ name, url });
      }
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
    CloudManager.scheduleSave();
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

    // Add Custom Color Picker
    if (colorOptionsContainer) {
      const customPicker = document.createElement('div');
      customPicker.className = 'color-option';
      customPicker.style.background = 'rgba(255,255,255,0.1)';
      customPicker.style.display = 'flex';
      customPicker.style.alignItems = 'center';
      customPicker.style.justifyContent = 'center';
      customPicker.innerHTML = '<i class="uil uil-palette" style="font-size: 1.8rem;"></i>';
      customPicker.style.position = 'relative';
      customPicker.title = 'Custom Color';
      
      const colorInput = document.createElement('input');
      colorInput.type = 'color';
      colorInput.style.cssText = 'opacity: 0; position: absolute; top: 0; left: 0; width: 100%; height: 100%; cursor: pointer;';
      colorInput.value = currentSettings.brandColor;
      colorInput.addEventListener('input', (e) => updateSetting('brandColor', e.target.value));
      
      customPicker.appendChild(colorInput);
      colorOptionsContainer.appendChild(customPicker);
    }

    const initialBgCount = 11;
    DEFAULTS.BACKGROUND_IMAGES.forEach((bg, index) => {
      if (!backgroundOptionsContainer) return;
      const thumb = document.createElement('div');
      thumb.className = 'background-option';
      thumb.style.backgroundImage = `url(${bg})`;
      thumb.dataset.bg = bg;
      thumb.addEventListener('click', () => {
        updateSetting('bgMode', 'static');
        updateSetting('background', bg);
      });
      
      if (index >= initialBgCount) {
        thumb.style.display = 'none';
        thumb.classList.add('hidden-bg-option');
      }
      
      backgroundOptionsContainer.appendChild(thumb);
    });

    if (DEFAULTS.BACKGROUND_IMAGES.length > initialBgCount) {
      const expandBtn = document.createElement('button');
      expandBtn.id = 'bg-expand-btn';
      expandBtn.innerHTML = `<i class="uil uil-angle-down"></i> Show ${DEFAULTS.BACKGROUND_IMAGES.length - initialBgCount} More`;
      expandBtn.style.cssText = 'grid-column: 1 / -1; padding: 12px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.1); color: #fff; border-radius: 8px; cursor: pointer; margin-top: 10px; font-size: 0.9rem; transition: all 0.2s;';
      expandBtn.addEventListener('mouseenter', () => expandBtn.style.background = 'rgba(255,255,255,0.15)');
      expandBtn.addEventListener('mouseleave', () => expandBtn.style.background = 'rgba(255,255,255,0.08)');
      
      let isExpanded = false;
      expandBtn.addEventListener('click', () => {
        isExpanded = !isExpanded;
        expandBtn.innerHTML = isExpanded 
          ? `<i class="uil uil-angle-up"></i> Show Less` 
          : `<i class="uil uil-angle-down"></i> Show ${DEFAULTS.BACKGROUND_IMAGES.length - initialBgCount} More`;

        document.querySelectorAll('.hidden-bg-option').forEach(el => {
          el.style.display = isExpanded ? '' : 'none';
          if (isExpanded) el.animate([{ opacity: 0, transform: 'scale(0.9)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' });
        });
      });
      backgroundOptionsContainer.appendChild(expandBtn);
    }

    // Add the special shuffle card
    if (!backgroundOptionsContainer) return;
    const shuffleCard = document.createElement('div');
    shuffleCard.className = 'background-option shuffle-card';
    shuffleCard.dataset.bg = 'shuffle';
    shuffleCard.title = 'Shuffle Background on Refresh';
    shuffleCard.innerHTML = `<i class="uil uil-shuffle"></i>`;
    shuffleCard.addEventListener('click', () => {
      updateSetting('bgMode', 'shuffle');
      updateSetting('background', 'shuffle');
      setRandomBackgroundImage();
    });
    backgroundOptionsContainer.prepend(shuffleCard);

    // Event Listeners
    settingsIcon.addEventListener('click', () => {
      renderLinkManagementUI();
      settingsPanel.scrollTop = 0;
      settingsPanel.classList.add('open');
    });

    const closeSettings = () => {
      settingsPanel.classList.remove('open');
      const expandBtn = document.getElementById('bg-expand-btn');
      if (expandBtn && expandBtn.innerHTML.includes('Show Less')) {
        expandBtn.click();
      }
    };

    settingsPanel.addEventListener('click', (e) => {
      if (e.target === settingsPanel) closeSettings();
    });
    settingsCloseBtn.addEventListener('click', closeSettings);
    bgDimSlider.addEventListener('input', (e) => updateSetting('bgDim', e.target.value));
    if (bgDimSlider) bgDimSlider.style.accentColor = 'var(--brand-color)';
    iconSizeSlider.addEventListener('input', (e) => updateSetting('iconSize', e.target.value));
    openaiApiKeyInput.addEventListener('change', (e) => updateSetting('geminiApiKey', e.target.value.trim()));
    exportSettingsBtn.addEventListener('click', exportSettings);
    deleteAllChatsBtn.addEventListener('click', () => AI_Chat.deleteAllChats());
    importSettingsInput.addEventListener('change', importSettings);

    // Inject Cloud Sync UI
    if (exportSettingsBtn && exportSettingsBtn.parentNode) {
      const cloudSection = document.createElement('div');
      cloudSection.style.cssText = 'margin-bottom: 15px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06); display: flex; flex-direction: column; gap: 15px;';
      cloudSection.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="width: 42px; height: 42px; border-radius: 12px; background: rgba(66, 133, 244, 0.1); display: flex; align-items: center; justify-content: center; color: #4285f4; border: 1px solid rgba(66, 133, 244, 0.2);">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="24" height="24">
            </div>
            <div>
                <div style="font-weight:600; font-size: 1rem; color: #fff;">Google Cloud</div>
                <div id="cloud-status-text" style="font-size: 0.8rem; opacity: 0.6;">Sync settings across devices</div>
            </div>
          </div>
          <button id="cloud-sync-btn" style="display:none; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.1); color: #fff; width: 36px; height: 36px; border-radius: 10px; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s;" title="Sync Now">
            <i class="uil uil-sync"></i>
          </button>
        </div>
        
        <div id="cloud-user-card" style="display:none; background: rgba(255,255,255,0.05); padding: 12px; border-radius: 12px; align-items: center; gap: 12px; border: 1px solid rgba(255,255,255,0.05);">
            <!-- Injected via JS -->
        </div>
        
        <button id="cloud-auth-btn" style="width:100%; padding:12px; background: #fff; color: #1f1f1f; border: none; border-radius: 8px; font-weight:600; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:10px; transition: all 0.2s; font-size: 0.9rem;">
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="18" height="18"> 
            <span>Sign in with Google</span>
        </button>
        <style>
            .uil-sync.spinning { animation: spin 1s linear infinite; }
            @keyframes spin { 100% { transform: rotate(360deg); } }
        </style>
      `;
      exportSettingsBtn.parentNode.insertBefore(cloudSection, exportSettingsBtn);
      CloudManager.statusEl = document.getElementById('cloud-status-text');
      CloudManager.userCardEl = document.getElementById('cloud-user-card');
      CloudManager.btnEl = document.getElementById('cloud-auth-btn');
      CloudManager.syncBtnEl = document.getElementById('cloud-sync-btn');
      
      CloudManager.btnEl.addEventListener('click', () => CloudManager.handleAuthClick());
      if (CloudManager.syncBtnEl) {
        CloudManager.syncBtnEl.addEventListener('click', () => CloudManager.syncFromCloud());
        CloudManager.syncBtnEl.addEventListener('mouseenter', () => CloudManager.syncBtnEl.style.background = 'rgba(255,255,255,0.2)');
        CloudManager.syncBtnEl.addEventListener('mouseleave', () => CloudManager.syncBtnEl.style.background = 'rgba(255,255,255,0.1)');
      }
      
      // Add hover effect
      CloudManager.btnEl.addEventListener('mouseenter', () => {
        CloudManager.btnEl.style.filter = 'brightness(1.2)';
      });
      CloudManager.btnEl.addEventListener('mouseleave', () => {
        CloudManager.btnEl.style.filter = 'none';
      });
    }

    // Inject Time Format Toggle
    if (iconSizeSlider && iconSizeSlider.parentElement) {
      const originalSliderParent = iconSizeSlider.parentElement;
      
      // 1. Time Format Section (Separate)
      const timeFormatWrapper = document.createElement('div');
      timeFormatWrapper.style.marginTop = '15px';
      timeFormatWrapper.innerHTML = `
        <div>
            <label style="display:block; margin-bottom:8px; font-size:0.9rem;">Time Format</label>
            <div style="display:flex; background:rgba(255,255,255,0.1); border-radius:6px; padding:4px;">
                <button id="tf-12" style="flex:1; border:none; background:transparent; color:#fff; padding:6px; cursor:pointer; border-radius:4px; transition: background 0.2s;">12h</button>
                <button id="tf-24" style="flex:1; border:none; background:transparent; color:#fff; padding:6px; cursor:pointer; border-radius:4px; transition: background 0.2s;">24h</button>
            </div>
        </div>
      `;

      // 2. Row 1: Sliders (Icon Size | Grid Cols)
      const slidersRow = document.createElement('div');
      slidersRow.style.cssText = 'display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-top: 15px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06);';

      // Icon Size
      const sliderGroup = document.createElement('div');
      sliderGroup.style.cssText = 'display: flex; flex-direction: column; flex: 1; min-width: 100px;';
      sliderGroup.innerHTML = '<label style="font-size: 0.85rem; margin-bottom: 10px; opacity: 0.9; font-weight: 500;">Icon Size</label>';
      iconSizeSlider.style.width = '100%';
      iconSizeSlider.style.accentColor = 'var(--brand-color)';
      sliderGroup.appendChild(iconSizeSlider);
      slidersRow.appendChild(sliderGroup);

      // Separator
      const sep1 = document.createElement('div');
      sep1.style.cssText = 'width: 1px; height: 35px; background: rgba(255,255,255,0.1);';
      slidersRow.appendChild(sep1);

      // Grid Columns
      const gridGroup = document.createElement('div');
      gridGroup.style.cssText = 'display: flex; flex-direction: column; flex: 1; min-width: 100px;';
      gridGroup.innerHTML = '<label style="font-size: 0.85rem; margin-bottom: 10px; opacity: 0.9; font-weight: 500;">Grid Cols</label>';
      const gridSlider = document.createElement('input');
      gridSlider.type = 'range';
      gridSlider.min = '2';
      gridSlider.max = '10';
      gridSlider.step = '1';
      gridSlider.value = currentSettings.gridColumns || 4;
      gridSlider.style.width = '100%';
      gridSlider.style.accentColor = 'var(--brand-color)';
      gridSlider.addEventListener('input', (e) => updateSetting('gridColumns', e.target.value));
      gridGroup.appendChild(gridSlider);
      slidersRow.appendChild(gridGroup);

      // 3. Row 2: Toggles & Actions (Chats | Center Apps | Color Clock)
      const togglesRow = document.createElement('div');
      togglesRow.style.cssText = 'display: flex; align-items: center; justify-content: space-evenly; gap: 10px; margin-top: 10px; background: rgba(255,255,255,0.04); padding: 20px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06);';

      // Delete Chats
      if (deleteAllChatsBtn) {
        const deleteGroup = document.createElement('div');
        deleteGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px;';
        deleteGroup.innerHTML = '<label style="font-size: 0.85rem; opacity: 0.9; font-weight: 500;">Chats</label>';
        deleteAllChatsBtn.innerHTML = '<i class="uil uil-trash-alt"></i> Clear';
        deleteAllChatsBtn.style.cssText = 'background: rgba(255, 59, 48, 0.1); color: #ff453a; border: 1px solid rgba(255, 59, 48, 0.2); padding: 6px 12px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 6px; font-size: 0.8rem; font-weight: 600; transition: all 0.2s;';
        deleteAllChatsBtn.title = 'Delete All Chats';
        deleteAllChatsBtn.onmouseover = () => deleteAllChatsBtn.style.background = 'rgba(255, 59, 48, 0.2)';
        deleteAllChatsBtn.onmouseout = () => deleteAllChatsBtn.style.background = 'rgba(255, 59, 48, 0.1)';
        deleteGroup.appendChild(deleteAllChatsBtn);
        togglesRow.appendChild(deleteGroup);
        
        // Separator 2
        const sep2 = document.createElement('div');
        sep2.style.cssText = 'width: 1px; height: 35px; background: rgba(255,255,255,0.1);';
        togglesRow.appendChild(sep2);
      }

      // Center Apps Toggle
      const centerAppsGroup = document.createElement('div');
      centerAppsGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px;';
      centerAppsGroup.innerHTML = `
        <label style="font-size: 0.85rem; opacity: 0.9; font-weight: 500;">Center Apps</label>
        <label class="switch" style="position: relative; display: inline-block; width: 44px; height: 24px;">
            <input type="checkbox" id="center-apps-toggle" style="opacity: 0; width: 0; height: 0;">
            <span class="slider round" style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(255,255,255,0.15); transition: .3s; border-radius: 24px;"></span>
        </label>
      `;
      togglesRow.appendChild(centerAppsGroup);

      // Separator 3
      const sep3 = document.createElement('div');
      sep3.style.cssText = 'width: 1px; height: 35px; background: rgba(255,255,255,0.1);';
      togglesRow.appendChild(sep3);

      // Color Clock
      const clockGroup = document.createElement('div');
      clockGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px;';
      clockGroup.innerHTML = `
        <label style="font-size: 0.85rem; opacity: 0.9; font-weight: 500;">Color Clock</label>
        <label class="switch" style="position: relative; display: inline-block; width: 44px; height: 24px;">
            <input type="checkbox" id="clock-color-toggle" style="opacity: 0; width: 0; height: 0;">
            <span class="slider round" style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(255,255,255,0.15); transition: .3s; border-radius: 24px;"></span>
        </label>
        <style>
        #clock-color-toggle:checked + .slider, #center-apps-toggle:checked + .slider, #hide-footer-toggle:checked + .slider { background-color: var(--brand-color); }
        #clock-color-toggle:checked + .slider:before, #center-apps-toggle:checked + .slider:before, #hide-footer-toggle:checked + .slider:before { transform: translateX(20px); }
            .slider:before { position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; transition: .3s; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.2); }
        </style>
      `;
      togglesRow.appendChild(clockGroup);

  // Separator 4
  const sep4 = document.createElement('div');
  sep4.style.cssText = 'width: 1px; height: 35px; background: rgba(255,255,255,0.1);';
  togglesRow.appendChild(sep4);

  // Hide Footer Toggle
  const footerGroup = document.createElement('div');
  footerGroup.style.cssText = 'display: flex; flex-direction: column; align-items: center; gap: 8px;';
  footerGroup.innerHTML = `
    <label style="font-size: 0.85rem; opacity: 0.9; font-weight: 500;">Hide Info</label>
    <label class="switch" style="position: relative; display: inline-block; width: 44px; height: 24px;">
        <input type="checkbox" id="hide-footer-toggle" style="opacity: 0; width: 0; height: 0;">
        <span class="slider round" style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(255,255,255,0.15); transition: .3s; border-radius: 24px;"></span>
    </label>
  `;
  togglesRow.appendChild(footerGroup);

      // Insert new elements and hide old slider parent
      originalSliderParent.insertAdjacentElement('afterend', timeFormatWrapper);
      timeFormatWrapper.insertAdjacentElement('afterend', slidersRow);
      slidersRow.insertAdjacentElement('afterend', togglesRow);
      originalSliderParent.style.display = 'none';

      document.getElementById('tf-12').addEventListener('click', () => updateSetting('timeFormat', '12'));
      document.getElementById('tf-24').addEventListener('click', () => updateSetting('timeFormat', '24'));
      document.getElementById('center-apps-toggle').addEventListener('change', (e) => updateSetting('centerApps', e.target.checked));
      
      document.getElementById('clock-color-toggle').addEventListener('change', (e) => updateSetting('clockColor', e.target.checked));
      document.getElementById('hide-footer-toggle').addEventListener('change', (e) => updateSetting('hideFooter', e.target.checked));
      
      applySetting('timeFormat', currentSettings.timeFormat || '12');
    }

    // Custom Background Playlist Events
    if (addBgUrlBtn) {
        addBgUrlBtn.addEventListener('click', () => {
            const url = newBgUrlInput.value.trim();
            if (url) {
                addCustomBackground(url);
                newBgUrlInput.value = '';
            }
        });
    }
    if (uploadBgBtn && bgFileInput) {
        uploadBgBtn.addEventListener('click', () => bgFileInput.click());
        bgFileInput.addEventListener('change', (e) => {
            Array.from(e.target.files).forEach(file => {
                const reader = new FileReader();
                reader.onload = (evt) => addCustomBackground(evt.target.result);
                reader.readAsDataURL(file);
            });
            bgFileInput.value = ''; // Reset
        });
    }

    if (bgModeSelect) {
        bgModeSelect.addEventListener('change', (e) => {
            updateSetting('bgMode', e.target.value);
            startBackgroundCycle();
        });
    }
    if (bgIntervalSelect) {
        bgIntervalSelect.addEventListener('change', (e) => {
            updateSetting('bgInterval', e.target.value);
            startBackgroundCycle();
        });
    }

    // Re-apply settings to ensure visual state matches current configuration
    applySetting('brandColor', currentSettings.brandColor);
    applySetting('background', currentSettings.background);
    applySetting('clockColor', currentSettings.clockColor);
    applySetting('centerApps', currentSettings.centerApps);
    applySetting('gridColumns', currentSettings.gridColumns);
    
    renderCustomBackgrounds();
    if (bgModeSelect) bgModeSelect.value = currentSettings.bgMode || 'static';
    if (bgIntervalSelect) bgIntervalSelect.value = currentSettings.bgInterval || 'refresh';
  }

  function addCustomBackground(url) {
      if (!currentSettings.customBackgrounds) currentSettings.customBackgrounds = [];
      currentSettings.customBackgrounds.push(url);
      updateSetting('customBackgrounds', currentSettings.customBackgrounds);
      renderCustomBackgrounds();
  }

  function removeCustomBackground(index) {
      currentSettings.customBackgrounds.splice(index, 1);
      updateSetting('customBackgrounds', currentSettings.customBackgrounds);
      renderCustomBackgrounds();
  }

  function renderCustomBackgrounds() {
      if (!customBgList) return;
      customBgList.innerHTML = '';

      const list = currentSettings.customBackgrounds || [];
      
      list.forEach((bg, index) => {
          const thumb = document.createElement('div');
          thumb.className = 'background-option custom-bg-item';
          thumb.style.backgroundImage = `url(${bg})`;
          thumb.addEventListener('click', (e) => {
              if (e.target.closest('.custom-bg-delete')) return;
              updateSetting('bgMode', 'static');
              updateSetting('background', bg);
          });

          const delBtn = document.createElement('button');
          delBtn.className = 'custom-bg-delete';
          delBtn.innerHTML = '<i class="uil uil-trash-alt"></i>';
          delBtn.addEventListener('click', () => removeCustomBackground(index));
          
          thumb.appendChild(delBtn);
          customBgList.appendChild(thumb);
      });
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
        let colorMatch = false;
        document.querySelectorAll('.color-option').forEach(el => {
          if (el.dataset.color) {
            const match = el.dataset.color === value;
            el.classList.toggle('active', match);
            if (match) colorMatch = true;
          }
        });
        // Highlight custom picker if no preset matches
        document.querySelectorAll('.color-option:not([data-color])').forEach(el => {
          el.classList.toggle('active', !colorMatch);
        });
        break;
      case 'background':
        // Only apply image if it's a URL, not the 'shuffle' keyword
        if (value && value !== 'shuffle') {
          const img = new Image();
          img.src = value;
          img.onload = () => document.body.style.backgroundImage = `url(${value})`;
        }
        // Highlight active background in presets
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
      case 'timeFormat':
        updateTime();
        if (weatherDataCache) renderWeatherDetails();
        const btn12 = document.getElementById('tf-12');
        const btn24 = document.getElementById('tf-24');
        if (btn12 && btn24) {
             btn12.style.background = value === '12' ? 'rgba(255,255,255,0.2)' : 'transparent';
             btn24.style.background = value === '24' ? 'rgba(255,255,255,0.2)' : 'transparent';
        }
        break;
      case 'clockColor':
        const timeEl = document.getElementById("header-time");
        const dateEl = document.getElementById("header-date");
        const isColored = value === true || value === 'true';
        if (timeEl) timeEl.style.color = isColored ? 'var(--brand-color)' : '';
        if (dateEl) dateEl.style.color = isColored ? 'var(--brand-color)' : '';
        
        // Also apply to "Websites I've Made" header
        const sitesTitle = document.getElementById('sites-title') || document.querySelector('#sites h2') || Array.from(document.querySelectorAll('h2')).find(h => h.textContent.includes('Websites'));
        if (sitesTitle) sitesTitle.style.color = isColored ? 'var(--brand-color)' : '';
        
        const toggle = document.getElementById('clock-color-toggle');
        if (toggle) toggle.checked = isColored;
        break;
      case 'centerApps':
        const container = document.getElementById('container');
        if (container) {
          if (value === true || value === 'true') container.classList.add('centered-layout');
          else container.classList.remove('centered-layout');
        }
        const centerToggle = document.getElementById('center-apps-toggle');
        if (centerToggle) centerToggle.checked = (value === true || value === 'true');
        break;
      case 'gridColumns':
        root.style.setProperty('--grid-columns', value);
        break;
      case 'bgMode':
        if (bgModeSelect) bgModeSelect.value = value;
        break;
      case 'bgInterval':
        if (bgIntervalSelect) bgIntervalSelect.value = value;
        break;
  case 'hideFooter':
    let footer = document.querySelector('footer') || document.getElementById('footer');
    if (!footer) {
        const matches = Array.from(document.querySelectorAll('div, section')).filter(el => 
            el.textContent.includes('Jacob Dashboard') && 
            el.textContent.includes('Privacy Policy')
        );
        if (matches.length > 0) {
            matches.sort((a, b) => a.textContent.length - b.textContent.length);
            footer = matches[0];
        }
    }
    if (footer) footer.style.display = (value === true || value === 'true') ? 'none' : '';
    const footerToggle = document.getElementById('hide-footer-toggle');
    if (footerToggle) footerToggle.checked = (value === true || value === 'true');
    break;
    }
  }

  function loadAllSettings() {
    const saved = JSON.parse(localStorage.getItem('dashboard_settings')) || {};
    currentSettings = { ...CONFIG.DEFAULT_SETTINGS, ...saved };

    // Validate AI Model (reset if invalid/deprecated)
    if (!CONFIG.AI_MODELS[currentSettings.aiModel]) {
      currentSettings.aiModel = CONFIG.DEFAULT_SETTINGS.aiModel;
    }

    // Backward compatibility for old 'shuffle' setting
    if (currentSettings.background === 'shuffle' && currentSettings.bgMode === 'static') {
        currentSettings.bgMode = 'shuffle';
    }

    startBackgroundCycle();

    Object.entries(currentSettings).forEach(([key, value]) => applySetting(key, value));
  }

  function startBackgroundCycle() {
      if (bgCycleIntervalId) clearInterval(bgCycleIntervalId);
      
      const mode = currentSettings.bgMode;
      const interval = currentSettings.bgInterval;

      if (mode === 'shuffle') {
          // Shuffle Presets
          // If we just loaded, pick one. If interval is time-based, set timer.
          if (interval === 'refresh') {
             // Already handled by initial load if we want, or we can force it here
             if (!document.body.style.backgroundImage) setRandomBackgroundImage();
          } else {
             setRandomBackgroundImage(); // Set one immediately
             bgCycleIntervalId = setInterval(setRandomBackgroundImage, parseInt(interval));
          }
      } else if (mode === 'cycle') {
          // Cycle Custom Playlist
          const list = currentSettings.customBackgrounds;
          if (!list || list.length === 0) return;

          const pickRandomCustom = () => {
              const bg = list[Math.floor(Math.random() * list.length)];
              applySetting('background', bg);
          };

          if (interval === 'refresh') {
              pickRandomCustom();
          } else {
              pickRandomCustom();
              bgCycleIntervalId = setInterval(pickRandomCustom, parseInt(interval));
          }
      }
      // 'static' mode does nothing here
  }

  function saveAllSettings() {
    localStorage.setItem('dashboard_settings', JSON.stringify(currentSettings));
    CloudManager.scheduleSave();
  }

  function exportSettings() {
    const settingsToExport = {
      settings: currentSettings,
      apps: APPS,
      sites: SITES,
      chatHistory: AI_Chat.chatHistories
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(settingsToExport, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "dashboard_settings.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  }
  
  function applySettingsData(imported) {
    if (!imported) return;
    if (imported.settings) {
      Object.keys(CONFIG.DEFAULT_SETTINGS).forEach(key => {
        if (imported.settings[key] !== undefined) updateSetting(key, imported.settings[key]);
      });
    }
    if (imported.apps) APPS = imported.apps;
    if (imported.sites) SITES = imported.sites;
    if (imported.chatHistory) {
      AI_Chat.chatHistories = imported.chatHistory;
      AI_Chat.saveHistories();
      // Reset to the latest chat
      AI_Chat.currentChatIndex = Math.max(0, AI_Chat.chatHistories.length - 1);
      if (!AI_Chat.isHistoryView) AI_Chat.renderCurrentChat();
    }
    saveLinks();
    rerenderAllLinks();
  }

  function importSettings(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        applySettingsData(imported);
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
  let weatherDataCache = null;

  async function getWeatherData(lat, lon) {
    if (!weatherWidget || !weatherInfo) return;

    try {
      const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,weathercode,is_day,relativehumidity_2m,apparent_temperature,precipitation_probability,uv_index,surface_pressure,visibility&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=auto`;
      const response = await fetch(apiUrl);
      const data = await response.json();
      weatherDataCache = data;

      const { temperature, weathercode, is_day } = data.current_weather;
      const { icon, description, color } = getWeatherDetails(weathercode, is_day);

      weatherInfo.innerHTML = `
        <div id="weather-icon"><i class="uil ${icon}" style="color: ${color}"></i></div>
        <div>
          <div id="weather-temp">${Math.round(temperature)}°C</div>
          <div id="weather-desc">${description}</div>
        </div>
      `;
      weatherWidget.style.display = 'flex';
      weatherWidget.style.cursor = 'pointer';
      weatherWidget.style.background = 'rgba(0, 0, 0, 0.4)';
      weatherWidget.style.backdropFilter = 'blur(4px)';
      weatherWidget.style.padding = '5px 12px';
      weatherWidget.style.borderRadius = '10px';
      weatherWidget.style.border = '1px solid rgba(255,255,255,0.1)';
    } catch (err) {
      weatherError.textContent = "Could not fetch weather data.";
      weatherWidget.style.display = 'flex';
    }
  }

  function getWeatherDetails(code, isDay) {
    // From WMO Weather interpretation codes
    if ([0, 1].includes(code)) return { icon: isDay ? 'uil-sun' : 'uil-moon', description: 'Clear sky', color: isDay ? '#ffb74d' : '#90a4ae' };
    if ([2].includes(code)) return { icon: isDay ? 'uil-cloud-sun' : 'uil-cloud-moon', description: 'Partly cloudy', color: isDay ? '#ffd54f' : '#b0bec5' };
    if ([3].includes(code)) return { icon: 'uil-cloud', description: 'Overcast', color: '#b0bec5' };
    if ([45, 48].includes(code)) return { icon: 'uil-cloud-wind', description: 'Fog', color: '#78909c' };
    if ([51, 53, 55, 56, 57].includes(code)) return { icon: 'uil-cloud-showers', description: 'Drizzle', color: '#4fc3f7' };
    if ([61, 63, 65, 66, 67].includes(code)) return { icon: 'uil-cloud-showers-heavy', description: 'Rain', color: '#29b6f6' };
    if ([71, 73, 75, 77].includes(code)) return { icon: 'uil-snowflake', description: 'Snow', color: '#e1f5fe' };
    if ([80, 81, 82].includes(code)) return { icon: 'uil-cloud-rain', description: 'Rain showers', color: '#4fc3f7' };
    if ([85, 86].includes(code)) return { icon: 'uil-snowflake-alt', description: 'Snow showers', color: '#e1f5fe' };
    if ([95, 96, 99].includes(code)) return { icon: 'uil-thunderstorm', description: 'Thunderstorm', color: '#ba68c8' };
    return { icon: 'uil-question-circle', description: 'Unknown', color: '#ffffff' };
  }

  function createWeatherPanel() {
    let panel = document.getElementById('weather-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'weather-panel';
      
      // Inject styles for scrollbars and interactions
      const style = document.createElement('style');
      style.textContent = `
        #weather-panel::-webkit-scrollbar { width: 6px; }
        #weather-panel::-webkit-scrollbar-track { background: transparent; }
        #weather-panel::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 3px; }
        #weather-panel::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }
        .hourly-scroll::-webkit-scrollbar { height: 4px; }
        .hourly-scroll::-webkit-scrollbar-track { background: transparent; }
        .hourly-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 2px; }
        .daily-row:hover { background: rgba(255,255,255,0.08) !important; transform: translateX(5px); }
        .daily-row { transition: all 0.2s ease; }
      `;
      panel.appendChild(style);

      panel.style.cssText = `
        position: fixed; top: 0; right: -450px; width: 400px; height: 100%;
        background: rgba(15, 15, 20, 0.5); backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border-left: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow: -10px 0 30px rgba(0,0,0,0.5); z-index: 2000;
        transition: right 0.4s cubic-bezier(0.19, 1, 0.22, 1);
        padding: 30px; overflow-y: auto;
        color: #fff; display: flex; flex-direction: column; gap: 25px;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      `;
      panel.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
          <div>
            <h2 style="margin: 0; font-size: 1.8rem; font-weight: 600; letter-spacing: -0.5px;">Weather</h2>
            <div style="font-size: 0.9rem; opacity: 0.6; margin-top: 2px;">Local Forecast</div>
          </div>
          <button id="weather-close-btn" style="background: rgba(255,255,255,0.1); border: none; color: #fff; width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.2s;"><i class="uil uil-times" style="font-size: 1.2rem;"></i></button>
        </div>
        <div id="weather-details-content" style="display: flex; flex-direction: column; gap: 25px;">Loading...</div>
      `;
      document.body.appendChild(panel);
      
      const closeBtn = document.getElementById('weather-close-btn');
      closeBtn.addEventListener('mouseenter', () => closeBtn.style.background = 'rgba(255,255,255,0.2)');
      closeBtn.addEventListener('mouseleave', () => closeBtn.style.background = 'rgba(255,255,255,0.1)');
      closeBtn.addEventListener('click', () => {
        panel.style.right = '-450px';
      });

      // Close when clicking outside
      document.addEventListener('click', (e) => {
        if (panel.style.right === '0px' && !panel.contains(e.target) && !weatherWidget.contains(e.target)) {
          panel.style.right = '-450px';
        }
      });
    }
    return panel;
  }

  function showWeatherPanel() {
    const panel = createWeatherPanel();
    renderWeatherDetails();
    panel.scrollTop = 0;
    panel.style.right = '0px';
  }

  function renderWeatherDetails() {
    const content = document.getElementById('weather-details-content');
    if (!weatherDataCache || !content) return;
    
    const current = weatherDataCache.current_weather;
    const hourly = weatherDataCache.hourly;
    const daily = weatherDataCache.daily;
    
    const now = new Date();
    let currentHourIndex = hourly.time.findIndex(t => new Date(t) >= now);
    if (currentHourIndex === -1) currentHourIndex = 0;

    const humidity = hourly.relativehumidity_2m[currentHourIndex];
    const feelsLike = hourly.apparent_temperature[currentHourIndex];
    const precip = hourly.precipitation_probability[currentHourIndex];
    const uv = hourly.uv_index[currentHourIndex];
    const pressure = hourly.surface_pressure[currentHourIndex];
    const visibility = hourly.visibility[currentHourIndex];
    
    const timeOpts = currentSettings.timeFormat === '24' 
      ? {hour: '2-digit', minute:'2-digit', hour12: false}
      : {hour: 'numeric', minute:'2-digit', hour12: true};

    const sunriseTime = new Date(daily.sunrise[0]).toLocaleTimeString([], timeOpts);
    const sunsetTime = new Date(daily.sunset[0]).toLocaleTimeString([], timeOpts);

    let html = '';
    
    // Current
    const curDetails = getWeatherDetails(current.weathercode, current.is_day);
    html += `
      <div style="text-align: center; padding: 35px 20px; background: linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%); border-radius: 24px; border: 1px solid rgba(255,255,255,0.08); position: relative; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.2);">
        <div style="position: absolute; top: -80px; right: -80px; width: 200px; height: 200px; background: ${curDetails.color}; filter: blur(100px); opacity: 0.15; border-radius: 50%;"></div>
        
        <div style="display: flex; flex-direction: column; align-items: center; gap: 5px; position: relative; z-index: 1;">
             <i class="uil ${curDetails.icon}" style="font-size: 5rem; filter: drop-shadow(0 0 30px rgba(0,0,0,0.3)); color: ${curDetails.color}; margin-bottom: 5px;"></i>
             <div style="font-size: 5rem; font-weight: 800; letter-spacing: -3px; line-height: 1; text-shadow: 0 5px 20px rgba(0,0,0,0.3);">${Math.round(current.temperature)}°</div>
             <div style="font-size: 1.4rem; font-weight: 500; opacity: 0.9; margin-top: 5px; letter-spacing: 0.5px;">${curDetails.description}</div>
             <div style="font-size: 0.95rem; opacity: 0.6; margin-top: 5px; font-weight: 500;">Feels like ${Math.round(feelsLike)}°</div>
        </div>
        
        <div style="margin-top: 30px; padding-top: 25px; border-top: 1px solid rgba(255,255,255,0.08); display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
            <div class="weather-stat">
                <span class="stat-label">Wind</span>
                <span class="stat-value"><i class="uil uil-wind" style="color: #81c784;"></i> ${current.windspeed} <small>km/h</small></span>
            </div>
            <div class="weather-stat">
                <span class="stat-label">Humidity</span>
                <span class="stat-value"><i class="uil uil-tear" style="color: #4fc3f7;"></i> ${humidity}%</span>
            </div>
            <div class="weather-stat">
                <span class="stat-label">Rain</span>
                <span class="stat-value"><i class="uil uil-umbrella" style="color: #90a4ae;"></i> ${precip}%</span>
            </div>
            <div class="weather-stat">
                <span class="stat-label">UV Index</span>
                <span class="stat-value"><i class="uil uil-sun" style="color: #ffb74d;"></i> ${uv}</span>
            </div>
            <div class="weather-stat">
                <span class="stat-label">Visibility</span>
                <span class="stat-value"><i class="uil uil-eye" style="color: #e0e0e0;"></i> ${(visibility/1000).toFixed(1)} <small>km</small></span>
            </div>
            <div class="weather-stat">
                <span class="stat-label">Pressure</span>
                <span class="stat-value"><i class="uil uil-tachometer-fast-alt" style="color: #ba68c8;"></i> ${pressure} <small>hPa</small></span>
            </div>
        </div>
      </div>
      
      <div style="display: flex; gap: 15px; margin-top: 5px;">
        <div style="flex: 1; background: rgba(255,255,255,0.03); padding: 15px; border-radius: 16px; display: flex; align-items: center; justify-content: space-between; border: 1px solid rgba(255,255,255,0.05);">
            <div style="display: flex; flex-direction: column;">
                <span style="font-size: 0.8rem; opacity: 0.6;">Sunrise</span>
                <span style="font-size: 1.1rem; font-weight: 600;">${sunriseTime}</span>
            </div>
            <i class="uil uil-sunset" style="font-size: 1.8rem; color: #ffb74d;"></i>
        </div>
        <div style="flex: 1; background: rgba(255,255,255,0.03); padding: 15px; border-radius: 16px; display: flex; align-items: center; justify-content: space-between; border: 1px solid rgba(255,255,255,0.05);">
            <div style="display: flex; flex-direction: column;">
                <span style="font-size: 0.8rem; opacity: 0.6;">Sunset</span>
                <span style="font-size: 1.1rem; font-weight: 600;">${sunsetTime}</span>
            </div>
            <i class="uil uil-moonset" style="font-size: 1.8rem; color: #90a4ae;"></i>
        </div>
      </div>
    `;
    
    // Hourly
    html += `
        <div>
            <h3 style="margin: 0 0 20px 0; font-size: 0.9rem; font-weight: 700; opacity: 0.6; text-transform: uppercase; letter-spacing: 1.5px;">Hourly</h3>
            <div class="hourly-scroll" style="display: flex; overflow-x: auto; gap: 15px; padding-bottom: 10px; scroll-behavior: smooth;">
    `;
    
    for(let i = currentHourIndex; i < currentHourIndex + 24 && i < hourly.time.length; i++) {
      const time = new Date(hourly.time[i]);
      const temp = hourly.temperature_2m[i];
      const code = hourly.weathercode[i];
      const isDay = hourly.is_day[i];
      const precip = hourly.precipitation_probability[i];
      const details = getWeatherDetails(code, isDay);
      
      let hourDisplay;
      if (currentSettings.timeFormat === '24') {
        hourDisplay = `${time.getHours().toString().padStart(2, '0')}:00`;
      } else {
        const h = time.getHours();
        const ampm = h >= 12 ? 'PM' : 'AM';
        const h12 = h % 12 || 12;
        hourDisplay = `${h12} ${ampm}`;
      }

      html += `
        <div style="min-width: 65px; display: flex; flex-direction: column; align-items: center; gap: 12px;">
          <div style="font-size: 0.85rem; opacity: 0.5; font-weight: 500;">${hourDisplay}</div>
          <div style="background: rgba(255,255,255,0.03); width: 55px; padding: 15px 0; border-radius: 30px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; border: 1px solid rgba(255,255,255,0.05);">
              <i class="uil ${details.icon}" style="font-size: 1.5rem; color: ${details.color};"></i>
              <div style="font-weight: 700; font-size: 1.1rem;">${Math.round(temp)}°</div>
              <div style="font-size: 0.75rem; color: #4fc3f7; font-weight: 500; display: flex; align-items: center; gap: 1px; margin-top: 2px;" title="Chance of Rain">
                <i class="uil uil-raindrops"></i> ${precip}%
              </div>
          </div>
        </div>
      `;
    }
    html += `</div></div>`;
    
    // Daily
    html += `
        <div>
            <h3 style="margin: 0 0 20px 0; font-size: 0.9rem; font-weight: 700; opacity: 0.6; text-transform: uppercase; letter-spacing: 1.5px;">Forecast</h3>
            <div style="display: flex; flex-direction: column; gap: 12px;">
    `;
    
    for(let i = 0; i < daily.time.length; i++) {
      const date = new Date(daily.time[i]);
      const max = daily.temperature_2m_max[i];
      const min = daily.temperature_2m_min[i];
      const code = daily.weathercode[i];
      const precip = daily.precipitation_probability_max[i];
      const details = getWeatherDetails(code, 1);
      const dayName = date.toLocaleDateString('en-GB', { weekday: 'long' });
      
      html += `
        <div class="daily-row" style="display: flex; justify-content: space-between; align-items: center; padding: 15px 20px; background: rgba(255,255,255,0.02); border-radius: 18px; border: 1px solid rgba(255,255,255,0.03);">
          <div style="width: 90px; font-weight: 600; font-size: 1rem;">${dayName}</div>
          <div style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 10px;">
            <i class="uil ${details.icon}" style="font-size: 1.4rem; color: ${details.color};"></i>
          </div>
          <div style="width: 70px; display: flex; align-items: center; justify-content: center; gap: 4px; opacity: 0.8;" title="Chance of Rain">
            <i class="uil uil-raindrops" style="color: #4fc3f7;"></i>
            <span style="font-size: 0.9rem; font-weight: 500;">${precip}%</span>
          </div>
          <div style="width: 80px; text-align: right;">
            <span style="font-weight: 700; font-size: 1.1rem;">${Math.round(max)}°</span> 
            <span style="opacity: 0.4; font-size: 1rem; margin-left: 8px;">${Math.round(min)}°</span>
          </div>
        </div>
      `;
    }
    html += `</div></div>`;
    
    content.innerHTML = html;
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

  if (weatherWidget) {
    weatherWidget.addEventListener('click', () => {
      if (weatherDataCache) showWeatherPanel();
    });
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
    // Inject style for swap highlight
    if (!document.getElementById('sortable-swap-style')) {
      const style = document.createElement('style');
      style.id = 'sortable-swap-style';
      style.textContent = `.sortable-swap-highlight { box-shadow: inset 0 0 0 2px var(--brand-color, #fff); border-radius: 12px; }`;
      document.head.appendChild(style);
    }

    new Sortable(appsLoop, {
      animation: 150,
      swap: true,
      swapClass: 'sortable-swap-highlight',
      onEnd: (evt) => {
        const newOrder = Array.from(evt.to.children).map(item => item.dataset.id);
        
        // Reorder the APPS array based on the new DOM order
        APPS.sort((a, b) => newOrder.indexOf(a.id) - newOrder.indexOf(b.id));

        saveLinks();
      }
    });

    if (sitesList) {
      new Sortable(sitesList, {
        animation: 150,
        swap: true,
        swapClass: 'sortable-swap-highlight',
        onEnd: (evt) => {
          const newOrder = Array.from(evt.to.children).map(item => item.dataset.id);
          SITES.sort((a, b) => newOrder.indexOf(a.url) - newOrder.indexOf(b.url));
          saveLinks();
        }
      });
    }
  }

  // ------------------------------
  // CALENDAR MANAGER
  // ------------------------------
  const CalendarManager = {
    currentDate: new Date(),
    selectedDate: new Date(),
    events: [],
    searchResults: [],
    view: 'month',
    searchQuery: '',
    searchTimer: null,
    
    init() {
      if (!document.getElementById('calendar-widget')) return;
      this.render();
      this.fetchEvents();
    },

    async fetchEvents() {
      if (!CloudManager.accessToken) {
        this.renderError("Sign in with Google to view your calendar.");
        return;
      }

      // Ensure GAPI client is ready
      if (!gapi.client || !gapi.client.calendar) {
        await CloudManager.initGapiClient();
      }

      const startOfMonth = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
      const endOfMonth = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 0, 23, 59, 59);

      try {
        const response = await gapi.client.calendar.events.list({
          'calendarId': 'primary',
          'timeMin': startOfMonth.toISOString(),
          'timeMax': endOfMonth.toISOString(),
          'showDeleted': false,
          'singleEvents': true,
          'orderBy': 'startTime'
        });

        this.events = response.result.items;
        this.render();
      } catch (e) {
        console.error('Calendar API Error:', e);
        if (e.status === 403 || e.result?.error?.code === 403) {
             this.renderError("Access Denied. Please Sign Out and Sign In again to grant Calendar permissions.");
        } else {
             this.renderError("Failed to load events.");
        }
      }
    },

    changeMonth(offset) {
      this.currentDate.setMonth(this.currentDate.getMonth() + offset);
      this.fetchEvents(); // Re-fetch for new month
    },

    selectDate(date) {
      this.selectedDate = new Date(date);
      this.view = 'day';
      this.render();
    },

    backToMonth() {
      this.view = 'month';
      this.searchQuery = '';
      this.searchResults = [];
      const searchInput = document.getElementById('calendar-search-input');
      if (searchInput) searchInput.value = '';
      this.render();
    },

    renderError(msg) {
      const container = document.getElementById('calendar-content');
      if (container) {
        container.innerHTML = `<div style="text-align:center; padding:20px; opacity:0.7;">${msg}</div>`;
      }
    },

    render() {
      const container = document.getElementById('calendar-content');
      if (!container) return;

      if (!CloudManager.accessToken) {
        this.renderError("Sign in with Google to view your calendar.");
        return;
      }

      if (this.view === 'search') {
        this.renderSearchView(container);
      } else if (this.view === 'day') {
        this.renderDayView(container);
      } else {
        this.renderMonthView(container);
      }
    },

    async performEventSearch(query) {
      if (!CloudManager.accessToken || !query) return;

      // Search range: 1 year back to 1 year forward
      const now = new Date();
      const timeMin = new Date(now.getFullYear() - 1, now.getMonth(), 1).toISOString();
      const timeMax = new Date(now.getFullYear() + 1, now.getMonth(), 1).toISOString();

      try {
        const response = await gapi.client.calendar.events.list({
          'calendarId': 'primary',
          'timeMin': timeMin,
          'timeMax': timeMax,
          'q': query,
          'showDeleted': false,
          'singleEvents': true,
          'orderBy': 'startTime'
        });
        this.searchResults = response.result.items || [];
        this.render();
      } catch (e) {
        console.error('Search Error:', e);
        this.searchResults = [];
        this.renderError("Search failed.");
      }
    },

    bindSearchEvents() {
      const searchToggle = document.getElementById('calendar-search-toggle');
      const searchContainer = document.getElementById('calendar-search-container');
      const searchInput = document.getElementById('calendar-search-input');

      if (searchToggle && searchContainer && searchInput) {
        searchToggle.addEventListener('click', () => {
          const isHidden = searchContainer.style.display === 'none';
          searchContainer.style.display = isHidden ? 'block' : 'none';
          if (isHidden) {
            searchInput.focus();
          } else {
            this.backToMonth();
            searchContainer.style.display = 'none';
          }
        });

        searchInput.addEventListener('input', (e) => {
          const query = e.target.value;
          this.searchQuery = query;
          
          clearTimeout(this.searchTimer);

          if (this.searchQuery.trim()) {
            this.view = 'search';
            // Show loading state
            const container = document.getElementById('calendar-content');
            if (container) container.innerHTML = `<div style="height: 100%; display: flex; align-items: center; justify-content: center; opacity: 0.6; gap: 10px;"><i class="uil uil-spinner-alt" style="animation: spin 1s linear infinite;"></i> Searching...</div>`;
            
            this.searchTimer = setTimeout(() => {
              this.performEventSearch(query);
            }, 500);
          } else {
            this.view = 'month';
            this.searchResults = [];
            this.render();
          }
        });
      }
    },

    renderDayView(container) {
      const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      const dateStr = this.selectedDate.toLocaleDateString('en-GB', dateOptions);
      
      let html = `
        <div class="calendar-container">
          <div class="calendar-header">
            <button class="calendar-nav-btn" onclick="CalendarManager.backToMonth()" style="border-radius: 8px; padding: 5px 10px; font-size: 0.9rem; background: rgba(255,255,255,0.1);"><i class="uil uil-arrow-left"></i> Back</button>
            <div style="font-weight:700; font-size:1rem; text-align:right;">${dateStr}</div>
          </div>
          <div class="calendar-events-list" style="padding-right:5px;">
      `;
      
      const selectedEvents = this.events.filter(e => {
          const eventDate = new Date(e.start.dateTime || e.start.date);
          const selStart = new Date(this.selectedDate.getFullYear(), this.selectedDate.getMonth(), this.selectedDate.getDate());
          const selEnd = new Date(this.selectedDate.getFullYear(), this.selectedDate.getMonth(), this.selectedDate.getDate() + 1);
          return eventDate >= selStart && eventDate < selEnd;
      });

      if (selectedEvents.length === 0) {
          html += `<div style="height: 100%; display: flex; align-items: center; justify-content: center; opacity: 0.5; font-size: 1.1rem; flex-direction: column; gap: 10px;"><i class="uil uil-calendar-slash" style="font-size: 2rem;"></i> No events</div>`;
      } else {
          selectedEvents.forEach(e => {
              const startTime = e.start.dateTime ? new Date(e.start.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'All Day';
              const endTime = e.end.dateTime ? new Date(e.end.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '';
              const timeStr = endTime ? `${startTime} - ${endTime}` : startTime;
              
              html += `
                <div class="calendar-event-item" style="padding:15px; margin-bottom: 10px;">
                    <div class="calendar-event-time" style="font-size:0.9rem; color:var(--brand-color); margin-bottom:4px; font-weight:600;">${timeStr}</div>
                    <div class="calendar-event-title" style="font-size:1.1rem; margin-bottom: 4px;">${e.summary}</div>
                    ${e.location ? `<div style="font-size:0.85rem; opacity:0.7; display:flex; align-items:center; gap:5px;"><i class="uil uil-location-point"></i> ${e.location}</div>` : ''}
                    ${e.description ? `<div style="font-size:0.85rem; opacity:0.6; margin-top:6px; line-height: 1.4;">${e.description}</div>` : ''}
                </div>`;
          });
      }
      html += `</div></div>`;
      container.innerHTML = html;
    },

    renderSearchView(container) {
      let html = `
        <div class="calendar-container">
          <div class="calendar-header">
            <button class="calendar-nav-btn" onclick="CalendarManager.backToMonth()" style="border-radius: 8px; padding: 5px 10px; font-size: 0.9rem; background: rgba(255,255,255,0.1);"><i class="uil uil-arrow-left"></i> Back</button>
            <div style="font-weight:700; font-size:1rem; text-align:right;">Search Results</div>
          </div>
          <div class="calendar-events-list" style="padding-right:5px;">
      `;
      
      const results = this.searchResults;

      if (results.length === 0) {
          html += `<div style="height: 100%; display: flex; align-items: center; justify-content: center; opacity: 0.5; font-size: 1.1rem; flex-direction: column; gap: 10px;"><i class="uil uil-search" style="font-size: 2rem;"></i> No events found</div>`;
      } else {
          results.forEach(e => {
              const dateOpts = { month: 'short', day: 'numeric', year: 'numeric' };
              const dateStr = new Date(e.start.dateTime || e.start.date).toLocaleDateString('en-GB', dateOpts);
              const startTime = e.start.dateTime ? new Date(e.start.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'All Day';
              
              html += `
                <div class="calendar-event-item" style="padding:15px; margin-bottom: 10px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                        <div class="calendar-event-time" style="font-size:0.9rem; color:var(--brand-color); font-weight:600;">${startTime}</div>
                        <div style="font-size:0.8rem; opacity:0.6;">${dateStr}</div>
                    </div>
                    <div class="calendar-event-title" style="font-size:1.1rem; margin-bottom: 4px;">${e.summary}</div>
                    ${e.location ? `<div style="font-size:0.85rem; opacity:0.7; display:flex; align-items:center; gap:5px;"><i class="uil uil-location-point"></i> ${e.location}</div>` : ''}
                    ${e.description ? `<div style="font-size:0.85rem; opacity:0.6; margin-top:6px; line-height: 1.4;">${e.description}</div>` : ''}
                </div>`;
          });
      }
      html += `</div></div>`;
      container.innerHTML = html;
    },

    renderMonthView(container) {
      const year = this.currentDate.getFullYear();
      const month = this.currentDate.getMonth();
      
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      
      const daysInMonth = lastDay.getDate();
      const startingDay = firstDay.getDay(); // 0 = Sunday

      const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

      let html = `
        <div class="calendar-container">
          <div class="calendar-header">
            <button class="calendar-nav-btn" id="cal-prev"><i class="uil uil-angle-left"></i></button>
            <div style="font-weight:700; font-size:1.1rem;">${monthNames[month]} ${year}</div>
            <button class="calendar-nav-btn" id="cal-next"><i class="uil uil-angle-right"></i></button>
          </div>
          
          <div class="calendar-grid">
            <div class="calendar-day-header">Sun</div>
            <div class="calendar-day-header">Mon</div>
            <div class="calendar-day-header">Tue</div>
            <div class="calendar-day-header">Wed</div>
            <div class="calendar-day-header">Thu</div>
            <div class="calendar-day-header">Fri</div>
            <div class="calendar-day-header">Sat</div>
      `;

      // Empty slots for previous month
      for (let i = 0; i < startingDay; i++) {
        html += `<div class="calendar-day other-month"></div>`;
      }

      // Days
      for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = new Date(year, month, day).toDateString();
        const isToday = new Date().toDateString() === dateStr;
        const isSelected = this.selectedDate.toDateString() === dateStr;
        
        // Check for events
        const dayStart = new Date(year, month, day);
        const dayEnd = new Date(year, month, day + 1);
        const hasEvents = this.events.some(e => {
            const eventDate = new Date(e.start.dateTime || e.start.date);
            return eventDate >= dayStart && eventDate < dayEnd;
        });

        html += `<div class="calendar-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${hasEvents ? 'has-events' : ''}" onclick="CalendarManager.selectDate('${dayStart.toISOString()}')">${day}</div>`;
      }
      html += `</div>`;

      html += `</div>`; // Close container
      container.innerHTML = html;
      document.getElementById('cal-prev').onclick = () => this.changeMonth(-1);
      document.getElementById('cal-next').onclick = () => this.changeMonth(1);
    }
  };

  // ------------------------------
  // AI CHAT WIDGET
  // ------------------------------
  const AI_Chat = {
    chatHistories: [],
    currentChatIndex: 0,
    isHistoryView: false,
    isGenerating: false,
    abortController: null,
    typingTimer: null,

    init() {
      if (!aiChatForm) return; // Don't initialize if widget is disabled

      // Auto-resize textarea
      aiChatInput.addEventListener('input', () => {
        aiChatInput.style.height = 'auto';
        const maxHeight = 220; // Limit to approx 10 lines
        if (aiChatInput.scrollHeight > maxHeight) {
          aiChatInput.style.height = maxHeight + 'px';
          aiChatInput.style.overflowY = 'auto';
        } else {
          aiChatInput.style.height = aiChatInput.scrollHeight + 'px';
          aiChatInput.style.overflowY = 'hidden';
        }
      });

      // Handle Enter to submit, Shift+Enter for new line
      aiChatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          if (typeof aiChatForm.requestSubmit === 'function') {
            aiChatForm.requestSubmit();
          } else {
            aiChatForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
          }
        }
      });

      aiChatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (this.isGenerating) {
          this.stopGeneration();
          return;
        }

        const userInput = aiChatInput.value.trim();
        if (userInput) {
          this.sendMessage(userInput);
          aiChatInput.value = '';
          aiChatInput.style.height = 'auto';
          aiChatInput.style.overflowY = 'hidden';
        }
      });

      try {
        this.loadHistories();
        this.renderCurrentChat();
      } catch (e) {
        console.error('Error initializing chat history:', e);
        this.startNewChat();
      }
    },
    stopGeneration() {
      if (this.abortController) {
        this.abortController.abort();
        this.abortController = null;
      }
      if (this.typingTimer) {
        clearTimeout(this.typingTimer);
        this.typingTimer = null;
      }
      this.isGenerating = false;
      this.updateSubmitButtonState(false);
      if (aiChatMessages) {
        const typingIndicator = aiChatMessages.querySelector('.typing-indicator');
        if (typingIndicator) typingIndicator.remove();
      }
    },
    updateSubmitButtonState(isGenerating) {
      const btn = aiChatForm.querySelector('button[type="submit"]');
      if (btn) btn.innerHTML = isGenerating ? '<i class="uil uil-square"></i>' : '<i class="uil uil-message"></i>';
      if (btn) btn.innerHTML = isGenerating ? '<i class="uil uil-stop-circle"></i>' : '<i class="uil uil-message"></i>';
    },
    loadHistories() {
      let savedHistories;
      try {
        savedHistories = JSON.parse(localStorage.getItem('dashboard_chat_histories'));
      } catch (e) { savedHistories = []; }

      if (Array.isArray(savedHistories) && savedHistories.length > 0) {
        this.chatHistories = savedHistories;
        this.currentChatIndex = this.chatHistories.length - 1;
      } else {
        this.chatHistories = [];
        // Start with a fresh conversation
        this.startNewChat();
      }
    },
    saveHistories() {
      localStorage.setItem('dashboard_chat_histories', JSON.stringify(this.chatHistories));
      CloudManager.scheduleSave();
    },
    startNewChat() {
      const newConversation = {
        id: Date.now(),
        createdAt: new Date().toISOString(),
        messages: [{ role: 'system', content: 'You are a helpful assistant integrated into a personal dashboard.' }]
      };
      this.chatHistories.push(newConversation);
      this.currentChatIndex = this.chatHistories.length - 1;
      this.isHistoryView = false;

      const deleteAllBtn = aiChatWidget.querySelector('.delete-all-history-btn');
      if (deleteAllBtn) deleteAllBtn.classList.add('hidden');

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

      const deleteAllBtn = aiChatWidget.querySelector('.delete-all-history-btn');
      if (deleteAllBtn) deleteAllBtn.classList.add('hidden');

      this.renderCurrentChat();
    },
    renderCurrentChat() {
      if (!aiChatMessages) return;
      aiChatMessages.innerHTML = '';
      aiChatMessages.classList.remove('ai-history-view');
      const currentConversation = this.chatHistories[this.currentChatIndex];
      let hasMessages = false;
      if (currentConversation) {
        currentConversation.messages.forEach(msg => {
          if (msg.role !== 'system') {
            this.addMessage(msg.role, msg.parts[0].text);
            const text = (msg.parts && msg.parts[0]) ? msg.parts[0].text : (msg.content || '');
            this.addMessage(msg.role, text);
            hasMessages = true;
          }
        });
      }
      
      if (!hasMessages) {
        const emptyState = document.createElement('div');
        emptyState.className = 'ai-empty-state';
        emptyState.textContent = 'What can I help with?';
        emptyState.style.cssText = 'height: 100%; display: flex; align-items: center; justify-content: center; color: var(--text-sub, #888); font-size: 1.2rem; opacity: 0.7;';
        aiChatMessages.appendChild(emptyState);
      }
    },
    addMessage(role, content) {
      const emptyState = aiChatMessages.querySelector('.ai-empty-state');
      if (emptyState) emptyState.remove();

      const messageEl = document.createElement('div');
      messageEl.className = `chat-message ${role}`;
      messageEl.style.position = 'relative';
      
      const contentEl = document.createElement('div');
      contentEl.className = 'message-content';
      messageEl.appendChild(contentEl);

      // Add message copy button
      const actionsEl = document.createElement('div');
      actionsEl.className = 'message-actions';
      actionsEl.style.cssText = 'display: flex; justify-content: flex-end; margin-top: 5px; opacity: 0; transition: opacity 0.2s;';
      
      const copyBtn = document.createElement('button');
      copyBtn.className = 'copy-message-btn';
      copyBtn.innerHTML = '<i class="uil uil-copy"></i>';
      copyBtn.title = 'Copy Message';
      copyBtn.style.cssText = 'background: transparent; border: none; color: inherit; cursor: pointer; padding: 5px; opacity: 0.7;';
      
      copyBtn.addEventListener('click', () => {
        const text = contentEl.dataset.rawContent || contentEl.innerText;
        navigator.clipboard.writeText(text).then(() => {
          const original = copyBtn.innerHTML;
          copyBtn.innerHTML = '<i class="uil uil-check"></i>';
          setTimeout(() => copyBtn.innerHTML = original, 2000);
        });
      });
      
      actionsEl.appendChild(copyBtn);
      messageEl.appendChild(actionsEl);
      
      // Show actions on hover
      messageEl.addEventListener('mouseenter', () => actionsEl.style.opacity = '1');
      messageEl.addEventListener('mouseleave', () => actionsEl.style.opacity = '0');

      aiChatMessages.appendChild(messageEl);
      this.updateMessage(contentEl, content);
      aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
      
      return contentEl;
    },
    updateMessage(messageEl, content) {
      // Store raw content for copying
      messageEl.dataset.rawContent = content;

      // Sanitize HTML tags first to prevent injection
      const sanitizedContent = content.replace(/</g, "&lt;").replace(/>/g, "&gt;");

      // Process for code blocks and paragraphs.
      // Split by code blocks, capturing them. Handles unclosed blocks at end for typing effect.
      const parts = sanitizedContent.split(/(```[\s\S]*?```|```[\s\S]*$)/g);
      let finalHtml = '';

      parts.forEach(part => {
        if (part.startsWith('```')) {
          // Extract language and code
          let contentPart = part.substring(3); // Remove leading ```
          if (contentPart.endsWith('```')) {
            contentPart = contentPart.substring(0, contentPart.length - 3); // Remove trailing ```
          }
          
          let lang = 'plaintext';
          const firstLineBreak = contentPart.indexOf('\n');
          if (firstLineBreak > -1) {
            const possibleLang = contentPart.substring(0, firstLineBreak).trim();
            // Check if valid lang identifier (alphanumeric)
            if (possibleLang && /^\w+$/.test(possibleLang)) {
              lang = possibleLang;
              contentPart = contentPart.substring(firstLineBreak + 1);
            }
          }
          
          // Add the pre/code block without <br> tags
          finalHtml += `<div class="code-block-wrapper" style="position: relative;"><pre><code class="language-${lang}">${contentPart}</code></pre></div>`;
        } else {
          // This is a regular text part, replace newlines with <br>
          finalHtml += part.replace(/\n/g, '<br>');
        }
      });

      messageEl.innerHTML = finalHtml;

      // Apply syntax highlighting to any new code blocks
      messageEl.querySelectorAll('pre code').forEach((block) => {
        try {
          if (typeof hljs !== 'undefined') {
            hljs.highlightElement(block);
          }
        } catch (e) {
          console.warn('Syntax highlighting error:', e);
        }
      });

      // Add copy buttons to code wrappers
      messageEl.querySelectorAll('.code-block-wrapper').forEach(wrapper => {
        if (wrapper.querySelector('.copy-code-btn')) return;
        
        const block = wrapper.querySelector('code');
        if (!block) return;

        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-code-btn';
        copyBtn.innerHTML = '<i class="uil uil-copy"></i> Copy';
        
        copyBtn.style.position = 'absolute';
        copyBtn.style.bottom = '10px';
        copyBtn.style.right = '10px';
        copyBtn.style.zIndex = '10';
        copyBtn.style.padding = '6px 10px';
        copyBtn.style.background = 'rgba(45, 45, 45, 0.8)';
        copyBtn.style.color = '#fff';
        copyBtn.style.display = 'flex';
        copyBtn.style.alignItems = 'center';
        copyBtn.style.gap = '5px';
        copyBtn.style.fontSize = '0.75rem';
        copyBtn.style.border = '1px solid rgba(255,255,255,0.1)';
        copyBtn.style.borderRadius = '4px';
        copyBtn.style.cursor = 'pointer';
        copyBtn.style.backdropFilter = 'blur(4px)';

        copyBtn.addEventListener('click', () => {
          navigator.clipboard.writeText(block.textContent).then(() => {
            copyBtn.innerHTML = '<i class="uil uil-check"></i> Copied!';
            setTimeout(() => {
              copyBtn.innerHTML = '<i class="uil uil-copy"></i> Copy';
            }, 2000);
          });
        });
        
        wrapper.appendChild(copyBtn);
      });
    },
    async sendMessage(userInput) {
      const apiKey = currentSettings.geminiApiKey;
      if (!apiKey) {
        const errorEl = this.addMessage('error', 'Google Gemini API key is not set. Please add it in the settings.');
        const link = document.createElement('a');
        link.href = 'https://aistudio.google.com/app/api-keys';
        link.target = '_blank';
        link.textContent = 'Get API Key';
        link.style.cssText = 'color: inherit; text-decoration: underline; margin-left: 5px; font-weight: bold;';
        errorEl.appendChild(link);
        return;
      }

      this.isGenerating = true;
      this.updateSubmitButtonState(true);
      this.abortController = new AbortController();
      let typingIndicator = null;

      try {
        if (!Array.isArray(this.chatHistories)) this.chatHistories = [];

        if (!this.chatHistories[this.currentChatIndex]) {
          this.startNewChat();
        }

        // Ensure messages array exists
        const currentChat = this.chatHistories[this.currentChatIndex];
        if (!currentChat.messages) currentChat.messages = [];

        this.addMessage('user', userInput);
        currentChat.messages.push({ role: 'user', parts: [{ text: userInput }] });

        // Show typing indicator
        typingIndicator = document.createElement('div');
        typingIndicator.className = 'typing-indicator';
        typingIndicator.textContent = 'Assistant is typing...';
        aiChatMessages.appendChild(typingIndicator);
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

        // Gemini uses a different role structure and doesn't have a 'system' role in the main chat.
        // We filter it out and will add it as a system instruction if needed.
        const chatHistoryForApi = this.chatHistories[this.currentChatIndex].messages
            .filter(msg => msg.role !== 'system')
            .map(msg => ({
                role: msg.role === 'assistant' ? 'model' : 'user', // Gemini uses 'model' for assistant
                parts: msg.parts || [{ text: msg.content || '' }],
            }));

        const makeRequest = async (model) => {
            return fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                signal: this.abortController.signal,
                body: JSON.stringify({ contents: chatHistoryForApi })
            });
        };

        let response = await makeRequest(currentSettings.aiModel);

        // Fallback: If the chosen model doesn't exist (404/400), try a stable one so it still works
        if (!response.ok && (response.status === 404 || response.status === 400)) {
            if (currentSettings.aiModel !== 'gemini-2.0-flash') {
                response = await makeRequest('gemini-2.0-flash');
            }
        }

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error?.message || 'An unknown API error occurred. Check your API key and billing status.');
        }

        const data = await response.json();
        const assistantReply = data.candidates[0].content.parts[0].text;

        // Create message element for typing effect
        const contentEl = this.addMessage('assistant', '');

        // Simulate typing
        let i = 0;
        const typeWriter = () => {
          if (!this.isGenerating) return;
          if (i < assistantReply.length) {
            const chunk = assistantReply.slice(0, i + 3); // Type 3 chars at a time
            i += 3;
            this.updateMessage(contentEl, chunk);
            aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
            this.typingTimer = setTimeout(typeWriter, 10);
          } else {
            this.updateMessage(contentEl, assistantReply);
            this.chatHistories[this.currentChatIndex].messages.push({ role: 'assistant', parts: [{ text: assistantReply }] });
            this.saveHistories();
            this.isGenerating = false;
            this.updateSubmitButtonState(false);
          }
        };
        typeWriter();

      } catch (error) {
        if (error.name !== 'AbortError') {
          this.addMessage('error', `Error: ${error.message}`);
          console.error('AI Chat Error:', error);
        }
        this.isGenerating = false;
        this.updateSubmitButtonState(false);
      } finally {
        // This will always run, ensuring the indicator is removed.
        if (typingIndicator && aiChatMessages.contains(typingIndicator)) {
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
      const aiChatHtml = `<div id="ai-chat-widget" class="widget hidden" data-widget-id="ai_chat"><div class="widget-header"><div class="widget-title-container"><select id="ai-model-select-widget" class="widget-title-select"></select></div><div class="widget-actions"><button class="widget-btn history-btn" title="Chat History"><i class="uil uil-history"></i></button><button class="widget-btn delete-all-history-btn hidden" title="Delete All Chats"><i class="uil uil-trash"></i></button><button class="widget-btn clear-chat-btn" title="New Chat"><i class="uil uil-plus-circle"></i></button><button class="widget-btn fullscreen-btn" title="Toggle Fullscreen"><i class="uil uil-expand-arrows-alt"></i></button></div></div><div id="ai-chat-messages"></div><form id="ai-chat-form" style="display:flex; align-items:flex-end; gap:8px;"><textarea id="ai-chat-input" class="settings-input" placeholder="Ask something..." rows="1" style="resize:none; overflow-y:hidden; min-height:42px; padding:12px; height:42px;"></textarea><button type="submit" class="settings-btn" style="height:42px; margin-bottom:0;"><i class="uil uil-message"></i></button></form></div>`;
      appsSection.insertAdjacentHTML('beforeend', aiChatHtml);
      
      // Inject Calendar Widget Placeholder
      const calendarHtml = `<div id="calendar-widget" class="widget hidden" data-widget-id="calendar"><div class="widget-header"><div class="widget-title-container"><h3 style="margin:0; font-size:1.3rem;">Calendar</h3></div><div class="widget-actions"><button class="widget-btn" id="calendar-search-toggle" title="Search Events"><i class="uil uil-search"></i></button></div></div><div id="calendar-search-container" style="display:none; margin-bottom: 10px;"><input type="text" id="calendar-search-input" class="settings-input" placeholder="Search events..." style="width:100%;"></div><div id="calendar-content" style="flex:1; display:flex; flex-direction:column; overflow:hidden; min-height:0;"></div></div>`;
      appsSection.insertAdjacentHTML('beforeend', calendarHtml);

      // Create View Toggle Buttons Container
      const toggleContainer = document.createElement('div');
      toggleContainer.style.cssText = 'display:flex; gap:10px; margin-right:10px;';
      
      // Calendar Toggle Button
      const calToggleBtn = document.createElement('button');
      calToggleBtn.id = 'calendar-toggle-btn';
      calToggleBtn.className = 'view-toggle-btn';
      calToggleBtn.title = 'Switch to Calendar';
      calToggleBtn.innerHTML = `<i class="uil uil-calendar-alt"></i>`;
      toggleContainer.appendChild(calToggleBtn);

      // AI Toggle Button
      const aiToggleBtn = document.createElement('button');
      aiToggleBtn.id = 'ai-toggle-btn';
      aiToggleBtn.className = 'view-toggle-btn';
      aiToggleBtn.title = 'Switch to AI Assistant';
      aiToggleBtn.innerHTML = `<i class="uil uil-robot"></i>`;
      toggleContainer.appendChild(aiToggleBtn);

      document.getElementById('search').prepend(toggleContainer);

      aiChatWidget = document.getElementById('ai-chat-widget');
      calendarWidget = document.getElementById('calendar-widget');
      
      if (calendarWidget) CalendarManager.bindSearchEvents();

      // View Switching Logic
      const switchView = (view) => {
          // Hide all
          appsLoop.classList.add('hidden');
          aiChatWidget.classList.add('hidden');
          calendarWidget.classList.add('hidden');
          
          // Reset buttons
          aiToggleBtn.classList.remove('active');
          calToggleBtn.classList.remove('active');
          aiToggleBtn.style.borderColor = 'rgba(255,255,255,0.18)';
          calToggleBtn.style.borderColor = 'rgba(255,255,255,0.18)';

          if (view === 'ai') {
              aiChatWidget.classList.remove('hidden');
              aiToggleBtn.style.borderColor = 'var(--brand-color)';
          } else if (view === 'calendar') {
              calendarWidget.classList.remove('hidden');
              calToggleBtn.style.borderColor = 'var(--brand-color)';
              CalendarManager.init(); // Initialize/Render when shown
          } else {
              appsLoop.classList.remove('hidden');
          }
      };

      aiToggleBtn.addEventListener('click', () => {
        const isAiVisible = !aiChatWidget.classList.contains('hidden');
        switchView(isAiVisible ? 'apps' : 'ai');
      });

      calToggleBtn.addEventListener('click', () => {
        const isCalVisible = !calendarWidget.classList.contains('hidden');
        switchView(isCalVisible ? 'apps' : 'calendar');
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

  // Expose CalendarManager to window for onclick handlers
  window.CalendarManager = CalendarManager;

  // --- Initializations ---
  loadLinks();
  updateTime();
  // Settings must be loaded before rendering the layout that depends on them
  loadAllSettings();
  renderDashboardLayout();
  getLocation();
  setupSettings();
  CloudManager.init();

  // Focus the search bar on load
  searchInput.focus();
});
