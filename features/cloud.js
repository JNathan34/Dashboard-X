export function createFeature(runtime) {
const CloudManager = {
    setUploadState(state = 'idle', message = '') {
      const button = this.uploadBtnEl;
      const progress = this.uploadProgressEl;
      if (!button || !progress) return;

      const icon = button.querySelector('i');
      const title = button.querySelector('strong');
      button.classList.toggle('is-busy', state === 'busy');
      button.classList.toggle('is-success', state === 'success');
      button.classList.toggle('is-error', state === 'error');
      button.disabled = state === 'busy';
      progress.dataset.state = state;
      progress.hidden = state === 'idle';
      progress.querySelector('.cloud-upload-progress-label').textContent = message;

      if (icon) icon.className = state === 'busy'
        ? 'uil uil-spinner-alt spinning'
        : state === 'success'
          ? 'uil uil-check-circle'
          : state === 'error'
            ? 'uil uil-exclamation-circle'
            : 'uil uil-cloud-upload';
      if (title) title.textContent = state === 'busy' ? 'Uploading…' : state === 'success' ? 'Uploaded' : 'Upload';
    },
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

      if (this.initialized) return;
      this.initialized = true;
      // If API keys are missing, we can't initialize the cloud sync functionality.
      if (!runtime.CONFIG.GOOGLE.CLIENT_ID || !runtime.CONFIG.GOOGLE.API_KEY) return;

      // Sanitize keys (remove accidental spaces)
      runtime.CONFIG.GOOGLE.CLIENT_ID = runtime.CONFIG.GOOGLE.CLIENT_ID.trim();
      runtime.CONFIG.GOOGLE.API_KEY = runtime.CONFIG.GOOGLE.API_KEY.trim();

      // Check for stored token
      const storedToken = localStorage.getItem('google_access_token');
      const storedExpiry = Number(localStorage.getItem('google_token_expiry'));
      if (storedToken && Number.isFinite(storedExpiry) && storedExpiry > Date.now() + 30_000) {
        this.accessToken = storedToken;
        this.scheduleAuthorizationExpiry(storedExpiry);
      } else if (storedToken) {
        localStorage.removeItem('google_access_token');
        localStorage.removeItem('google_token_expiry');
      }
      if (storedUser && !this.accessToken) {
        this.markAuthorizationExpired();
      }

      // Prepare sign-in after first paint. Drive/Calendar and their discovery
      // documents are only needed when an account is actually connected.
      runtime.loadExternalScriptOnce('https://accounts.google.com/gsi/client', 'google')
        .then(() => this.initGsiClient()).catch(error => console.error('Google sign-in unavailable', error));
      if (this.accessToken) {
        this.initGapiClient().then(async () => {
          await this.fetchUserInfo();
          localStorage.removeItem(runtime.LOCAL_META_KEYS.CLOUD_PUSH_ON_START);
          this.log('Connected — choose Upload or Sync');
          runtime.CalendarManager.init();
        }).catch(error => console.error('Google sync unavailable', error));
      }
    },
    async initGapiClient() {
      if (this.gapiReady) return this.gapiReady;
      this.gapiReady = runtime.loadExternalScriptOnce('https://apis.google.com/js/api.js', 'gapi')
        .then(() => new Promise((resolve, reject) => {
          const timeout = setTimeout(() => reject(new Error('Google client loading timed out')), 10000);
          gapi.load('client', () => { clearTimeout(timeout); resolve(); });
        })).then(() => gapi.client.init({
          apiKey: runtime.CONFIG.GOOGLE.API_KEY,
          discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/drive/v3/rest', 'https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest'],
        })).then(() => {
          if (this.accessToken) gapi.client.setToken({ access_token: this.accessToken });
        }).catch(error => { this.gapiReady = null; throw error; });
      return this.gapiReady;
    },
    initGsiClient() {
      this.tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: runtime.CONFIG.GOOGLE.CLIENT_ID,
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
          this.scheduleAuthorizationExpiry(expiry);

          // Set token for gapi calls so syncFromCloud works
          if (window.gapi?.client) gapi.client.setToken(resp);
          this.fetchUserInfo().then(() => {
            localStorage.removeItem(runtime.LOCAL_META_KEYS.CLOUD_PUSH_ON_START);
            this.log('Connected — choose Upload or Sync');
          });
          runtime.CalendarManager.init(); // Refresh calendar with new token
        },
      });
    },
    handleAuthClick() {
      if (!runtime.CONFIG.GOOGLE.CLIENT_ID || !runtime.CONFIG.GOOGLE.API_KEY) {
        return alert("Google API Configuration missing. Please enter your CLIENT_ID and API_KEY in the script.js file.");
      }
      if (!this.tokenClient) {
        return alert("Google Services are still loading or failed to load. Check the browser console for errors.");
      }

      if (this.accessToken) {
        this.signOut();
      } else {
        // Reuse the known Google account and existing consent where possible.
        // Google still requires this request to originate from a user click.
        let hint = '';
        try {
          hint = JSON.parse(localStorage.getItem('google_user_info') || '{}')?.email || '';
        } catch (error) {
          hint = '';
        }
        this.tokenClient.requestAccessToken({ prompt: '', ...(hint ? { hint } : {}) });
      }
    },
    markAuthorizationExpired() {
      if (this.statusEl) {
        this.statusEl.textContent = 'Google access expired — reconnect to use Calendar and Drive';
        this.statusEl.style.color = '#ffcc80';
      }
      if (this.btnEl) {
        this.btnEl.innerHTML = '<img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="18" height="18"> Reconnect Google';
        this.btnEl.style.background = '#fff';
        this.btnEl.style.color = '#1f1f1f';
        this.btnEl.style.border = 'none';
      }
    },
    scheduleAuthorizationExpiry(expiry) {
      window.clearTimeout(this.tokenExpiryTimer);
      const delay = Math.max(0, Number(expiry) - Date.now() - 30_000);
      this.tokenExpiryTimer = window.setTimeout(() => {
        this.accessToken = null;
        localStorage.removeItem('google_access_token');
        localStorage.removeItem('google_token_expiry');
        if (window.gapi?.client) gapi.client.setToken(null);
        this.markAuthorizationExpired();
        runtime.CalendarManager.renderError('Google access expired. Select Reconnect Google to continue.');
      }, Math.min(delay, 2_147_000_000));
    },
    signOut() {
      window.clearTimeout(this.tokenExpiryTimer);
      if (this.accessToken) {
        try { google.accounts.oauth2.revoke(this.accessToken); } catch(e) {}
      }
      if (window.gapi?.client) gapi.client.setToken(null);
      this.accessToken = null;
      this.saveFileId = null;

      localStorage.removeItem('google_access_token');
      localStorage.removeItem('google_token_expiry');
      localStorage.removeItem('google_user_info');

      this.updateUI(false);
      runtime.CalendarManager.renderError("Please sign in to view your calendar.");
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
                <img src="${runtime.escapeHtml(user.picture)}" alt="" referrerpolicy="no-referrer" style="width: 38px; height: 38px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.1);">
                <div style="overflow: hidden; display: flex; flex-direction: column; justify-content: center;">
                    <div style="font-weight: 600; font-size: 0.95rem; color: #fff;">${runtime.escapeHtml(user.name)}</div>
                    <div style="font-size: 0.8rem; opacity: 0.6;">${runtime.escapeHtml(user.email)}</div>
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
      if (this.uploadBtnEl) {
        this.uploadBtnEl.style.display = isSignedIn ? 'flex' : 'none';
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
                    if (runtime.settingsPanel) {
                        runtime.openSettings().then(() => {
                          const content = runtime.settingsPanel.querySelector('.settings-panel-content');
                          if (content) content.scrollTop = content.scrollHeight;
                        });
                    }
                }
            });
        }

        if (isSignedIn && user) {
            picContainer.innerHTML = `
                <img src="${runtime.escapeHtml(user.picture)}" alt="" referrerpolicy="no-referrer" style="width: 32px; height: 32px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.2);">
                <span style="font-size: 0.9rem; font-weight: 500; color: rgba(255,255,255,0.9);">${runtime.escapeHtml(user.name)}</span>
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
      clearTimeout(this.saveTimeout);
      this.log('Local changes ready to upload');
    },
    async uploadNow() {
      if (!this.accessToken) return alert('Sign in with Google first.');
      if (!confirm('Upload this browser\'s dashboard to Google Drive?\n\nThis replaces the dashboard currently stored in the cloud.')) return;
      this.setUploadState('busy', 'Preparing your dashboard…');
      const uploaded = await this.saveToCloud();
      this.setUploadState(uploaded ? 'success' : 'error', uploaded ? 'Upload complete' : 'Upload failed — try again');
      if (uploaded) window.setTimeout(() => this.setUploadState('idle'), 3500);
    },
    async downloadNow() {
      if (!this.accessToken) return alert('Sign in with Google first.');
      if (!confirm('Download the dashboard from Google Drive?\n\nThis replaces the dashboard currently saved in this browser. Export a backup first if needed.')) return;
      await this.syncFromCloud({ force: true });
    },
    async saveToCloud() {
      try {
        this.setUploadState('busy', 'Connecting to Google Drive…');
        if (!this.saveFileId) {
          const query = new URLSearchParams({
            q: "name = 'dashboard_save.json' and 'appDataFolder' in parents",
            spaces: 'appDataFolder',
            fields: 'files(id,name)',
          });
          const lookupController = new AbortController();
          const lookupTimeout = window.setTimeout(() => lookupController.abort(), 12_000);
          let lookupResponse;
          try {
            lookupResponse = await fetch(`https://www.googleapis.com/drive/v3/files?${query}`, {
              headers: { Authorization: `Bearer ${this.accessToken}` },
              signal: lookupController.signal,
            });
          } finally {
            window.clearTimeout(lookupTimeout);
          }
          const lookupResult = await lookupResponse.json();
          if (!lookupResponse.ok) throw { result: lookupResult };
          const existingFiles = lookupResult.files;
          if (Array.isArray(existingFiles) && existingFiles.length > 0) {
            this.saveFileId = existingFiles[0].id;
          }
        }
        const timestamp = Date.now();
        localStorage.setItem(runtime.LOCAL_META_KEYS.LAST_MODIFIED, String(timestamp));
        const globalSettings = runtime.loadStoredSettings(runtime.STORAGE_KEYS.GLOBAL_SETTINGS);
        const classicSettings = runtime.loadStoredSettings(runtime.STORAGE_KEYS.MODE_SETTINGS.classic);
        const widgetsSettings = runtime.loadStoredSettings(runtime.STORAGE_KEYS.MODE_SETTINGS.widgets);
        const classicApps = runtime.safeParseJson(localStorage.getItem(runtime.STORAGE_KEYS.MODE_APPS.classic) || 'null', []);
        const classicSites = runtime.safeParseJson(localStorage.getItem(runtime.STORAGE_KEYS.MODE_SITES.classic) || 'null', []);
        const widgetsApps = runtime.safeParseJson(localStorage.getItem(runtime.STORAGE_KEYS.MODE_APPS.widgets) || 'null', []);
        const widgetsSites = runtime.safeParseJson(localStorage.getItem(runtime.STORAGE_KEYS.MODE_SITES.widgets) || 'null', []);
        const widgetSettings = runtime.safeParseJson(localStorage.getItem(runtime.ONE_BUTTON_WIDGET_SETTINGS_KEY) || 'null', {});
        const widgetLayout = runtime.safeParseJson(localStorage.getItem(runtime.ONE_BUTTON_LAYOUT_KEY) || 'null', {});
        const designs = runtime.loadDashboardDesigns();

        const data = {
          version: 2,
          globalSettings,
          modes: {
            classic: {
              settings: classicSettings,
              apps: classicApps,
              sites: classicSites,
            },
            widgets: {
              settings: widgetsSettings,
              apps: widgetsApps,
              sites: widgetsSites,
              widgetSettings,
              widgetLayout,
              responsiveLayout: localStorage.getItem('dashboard_classic_responsive_layout') === '1',
            },
          },
          chatHistory: runtime.safeParseJson(localStorage.getItem('dashboard_chat_histories'), []),
          designs,
          timestamp,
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
        this.setUploadState('busy', 'Uploading dashboard…');

        const controller = new AbortController();
        const uploadTimeout = window.setTimeout(() => controller.abort(), 30_000);

        let response;
        try {
          response = await fetch(url, {
            method: method,
            headers: new Headers({ 'Authorization': 'Bearer ' + this.accessToken }),
            body: form,
            signal: controller.signal,
          });
        } finally {
          window.clearTimeout(uploadTimeout);
        }

        const val = await response.json();
        if (!response.ok) throw { result: val };

        if (!this.saveFileId && val.id) this.saveFileId = val.id;
        this.log('Upload complete');
        return true;
      } catch (e) {
        console.error('Cloud Save Error:', e);
        let msg = 'Save Failed';
        if (e.result && e.result.error) {
           msg = e.result.error.message || ('Error ' + e.result.error.code);
        }
        this.log(msg, true);
        return false;
      }
    },
    async syncFromCloud(options = {}) {
      this.log('Checking Cloud...');
      const force = !!options.force;

      if (this.syncBtnEl) {
        const icon = this.syncBtnEl.querySelector('i');
        if (icon) icon.classList.add('spinning');
      }

      try {
        if (!window.gapi?.client?.drive) await this.initGapiClient();
        if (!window.gapi?.client?.drive) throw new Error('Google Drive is unavailable. Please try again when Google services have loaded.');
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

          const remoteTsRaw = data && typeof data === 'object' ? data.timestamp : null;
          const remoteTs = Number(remoteTsRaw);
          const localTs = Number(localStorage.getItem(runtime.LOCAL_META_KEYS.LAST_MODIFIED) || 0);
          const remoteHasTs = Number.isFinite(remoteTs) && remoteTs > 0;
          const localHasTs = Number.isFinite(localTs) && localTs > 0;

          if (!force && remoteHasTs && localHasTs && localTs > remoteTs) {
            this.isRestoring = false;
            this.log('Local changes are newer; skipped cloud overwrite');
            return;
          }

          runtime.applySettingsData(data);
          this.isRestoring = false;
          this.log(force ? 'Synced (forced)' : 'Synced successfully');
        } else {
          this.log('No cloud save found');
        }
      } catch (e) {
        console.error('Cloud Load Error:', e);
        let msg = e.message || 'Sync Error';
        if (e.result && e.result.error) {
            msg = e.result.error.message || ('Error ' + e.result.error.code);
        }
        this.log(msg, true);
      } finally {
        this.isRestoring = false;
        if (this.syncBtnEl) {
            const icon = this.syncBtnEl.querySelector('i');
            if (icon) icon.classList.remove('spinning');
        }
      }
    }
};
return { CloudManager };
}
