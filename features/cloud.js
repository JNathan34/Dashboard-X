import {confirmAction, localStorage, writeTransaction} from './shared.js';
export function createFeature(runtime) {
const permissions={drive:'https://www.googleapis.com/auth/drive.appdata',calendar:'https://www.googleapis.com/auth/calendar.events.readonly'};
const calendarChoice='google_calendar_enabled';
const driveScopes=permissions.drive+' https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email';
const driveFile=/^[\w-]{1,80}\.json$/.test(runtime.CONFIG.GOOGLE.DRIVE_FILE)?runtime.CONFIG.GOOGLE.DRIVE_FILE:'dashboard_save.json';
const markerKey='google_session_id';
async function accountRequest(action,data={}) {
  const response=await fetch('/api/google/'+action,{
    method:'POST',credentials:'same-origin',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(action==='config'?4000:13500),
    headers:{'Content-Type':'application/json','X-Requested-With':'XmlHttpRequest','X-Dashboard-Action':'1'},
    body:JSON.stringify(data)
  });
  if (!response.ok) throw Object.assign(Error('Google sign-in unavailable.'),{status:response.status});
  return response.json();
}
const CloudManager = {
    checkRemember() {
      if (location.protocol!=='https:' || localStorage.temporary) return;
      // A new dashboard can reach an edge that is still serving the previous
      // API. Only retry the capability check, never a one-use sign-in code.
      this.checkingSession??=accountRequest('config').catch(async error=>{
        if (!navigator.onLine || (error.status && ![404,408,500,502,503,504].includes(error.status))) throw error;
        await new Promise(resolve=>setTimeout(resolve,650));
        return accountRequest('config');
      }).then(result=>{
        this.canRemember=!!result.available && result.clientId===runtime.CONFIG.GOOGLE.CLIENT_ID.trim();
        this.showPermissions();
      }).catch(()=>{this.checkingSession=null;});
      return this.checkingSession;
    },
    restoreGoogle(session,force=false) {
      if (this.renewing?.id===session) return this.renewing.promise;
      if (this.sessionId!==session) {
        this.cancelAuthorization();
        this.sessionId=session;
        this.accessToken=null;
        this.saveFileId=null;
        this.denied=new Set();
        this.profile=this.readProfile();
        this.calendarEnabled=this.readCalendarChoice();
        this.updateUI(!!this.profile,this.profile);
        this.log('Restoring your Google connection…');
        runtime.CalendarManager.disconnect();
      }
      const current=()=>this.sessionId===session && localStorage.getItem(markerKey)===session;
      const restoring={id:session};
      clearTimeout(this.tokenExpiryTimer);
      restoring.promise=accountRequest('renew',{session,force}).then(resp=>{
        if (!current() || resp.session!==session) return;
        if (!resp.access_token || !(resp.expires_in>30)) throw Object.assign(Error(),{status:401});
        this.expired=false;
        this.sessionOnly=false;
        this.accessToken=resp.access_token;
        this.rememberUntil=resp.rememberUntil;
        this.scopes=resp.scope||localStorage.getItem('google_access_scopes')||'';
        this.scheduleAuthorizationExpiry(Date.now()+resp.expires_in*1000);
        this.setUploadState();
        this.updateUI(true,this.profile);
        if (!this.profile) this.fetchUserInfo();
        runtime.CalendarManager.init();
      }).catch(error=>{
        if (!current()) return;
        if ([401,409].includes(error.status)) {
          localStorage.removeItem(markerKey);
          this.sessionId=null;
          this.markAuthorizationExpired();
          return;
        }
        this.log('Can’t reach Google. Your sign-in is saved. Retrying soon.');
        this.tokenExpiryTimer=setTimeout(()=>{if(current()) this.restoreGoogle(session,force);},60000);
      }).finally(()=>{if(this.renewing===restoring) this.renewing=null;});
      this.renewing=restoring;
      return restoring.promise;
    },
    readCalendarChoice() {
      const saved=localStorage.getItem(calendarChoice);
      // Keep an existing Calendar connection on an upgraded dashboard.
      // A new sign-in starts with profile and Drive access only.
      return saved==null ? !!(this.accessToken && runtime.currentSettings.showCalendarSearchLauncher &&
        (this.scopes==null || this.scopes.includes('/auth/calendar'))) : saved==='1';
    },
    setCalendarEnabled(enabled,fromOtherTab=false) {
      if (!fromOtherTab) {
        try {localStorage.setItem(calendarChoice,enabled?'1':'0');}
        catch {
          this.showPermissions();
          this.log('Could not save the Calendar choice. Check browser storage.',true);
          return;
        }
      }
      this.calendarEnabled=enabled;
      this.showPermissions();
      if (!enabled) {
        runtime.CalendarManager.disconnect();
        if(this.accessToken) this.log('Google Calendar is off. Local events stay on your dashboard.');
      } else if (this.allows('calendar')) {
        runtime.CalendarManager.init();
        this.log('Google Calendar is connected.');
      } else if (this.accessToken && !fromOtherTab) this.handleAuthClick('grant');
    },
    allows(service) {
      if (service==='calendar' && !this.calendarEnabled) return false;
      if (!this.accessToken || this.denied?.has(service)) return false;
      if (this.scopes==null) return true; // Legacy sessions have no grant metadata.
      const list=new Set(this.scopes.split(/\s+/));
      if (service==='calendar' && [...list].some(scope=>/\/auth\/calendar(?:\.readonly|\.events)?$/.test(scope))) return true;
      return list.has(permissions[service]);
    },
    showPermissions() {
      if (this.rememberToggle) {
        this.rememberToggle.closest('label').hidden=!this.canRemember||!!this.accessToken||!!this.sessionId;
        this.extendBtn.hidden=!this.canRemember||!this.accessToken||!!this.sessionId;
      }
      if (this.calendarToggle) {
        this.calendarToggle.checked=!!this.calendarEnabled;
        this.calendarToggle.disabled=false;
      }
      if (this.switchBtn) this.switchBtn.hidden=!(this.profile||this.accessToken);
      if (!this.permissionsEl) return;
      this.permissionsEl.hidden=!this.accessToken;
      if (!this.accessToken) return;
      const missing=[];
      for (const service of ['calendar','drive']) {
        const field=this.permissionsEl.querySelector('[data-access="'+service+'"]');
        const allowed=this.allows(service);
        field.dataset.ready=String(allowed);
        const off=service==='calendar' && !this.calendarEnabled;
        field.textContent=off?'Off':allowed?service==='calendar'?'Read only':'Enabled':'Permission needed';
        if (!allowed && !off) missing.push(service);
      }
      this.grantBtn.hidden=!missing.length;
      for (const btn of [this.syncBtnEl,this.uploadBtnEl]) if (btn) btn.style.display=this.allows('drive')?'flex':'none';
    },
    handleDenied(service,error) {
      const reason=error.result?.error?.errors?.[0]?.reason;
      if (reason && !['insufficientPermissions','forbidden'].includes(reason)) {
        this.log('Google could not access '+(service==='drive'?'Drive':'Calendar')+'. '+(error.result.error.message||'Try again later.'),true);
        return;
      }
      (this.denied??=new Set()).add(service);
      this.showPermissions();
      this.log('Review permissions to use '+(service==='drive'?'Drive backups.':'Google Calendar.'),true);
    },
    setUploadState(state = 'idle', message = '') {
      const button = this.uploadBtnEl;
      const progress = this.uploadProgressEl;
      if (!button || !progress) return;

      const icon = button.querySelector('i');
      const title = button.querySelector('strong');
      button.classList.toggle('is-busy', state === 'busy');
      button.classList.toggle('is-success', state === 'success');
      button.classList.toggle('is-error', state === 'error');
      button.disabled = state === 'busy' || !!this.downloading;
      if (this.syncBtnEl) this.syncBtnEl.disabled=button.disabled;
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
    readProfile() {
      try {
        const data=JSON.parse(localStorage.getItem('google_user_info'));
        if (data && typeof data==='object' && !Array.isArray(data)) return data;
      } catch { /* A saved account hint is optional. */ }
      return null;
    },
    init() {
      if (!this.initialized) {
        this.initialized=true;
        this.restoreSession();
        const resume=()=>{
          if (!this.sessionId || document.hidden) return;
          if (!this.accessToken || Date.now()>=this.accessUntil-60000) this.restoreSession();
        };
        window.addEventListener('online',resume);
        window.addEventListener('online',()=>{
          if (this.btnEl?.offsetWidth) this.checkRemember();
        });
        window.addEventListener('pageshow',resume);
        document.addEventListener('visibilitychange',resume);
        window.addEventListener('storage',event=>{
          if (event.storageArea!==localStorage) return;
          if (event.key===calendarChoice) {
            this.setCalendarEnabled(this.readCalendarChoice(),true);
            return;
          }
          if (event.key && ![markerKey,'google_user_info','google_access_token','google_token_expiry','google_access_scopes'].includes(event.key)) return;
          // Tabs can receive the token and its expiry in separate events.
          // Never clear the writing tab's credentials while processing them.
          clearTimeout(this.sessionRead);
          this.sessionRead=setTimeout(()=>this.restoreSession(true),30);
        });
      } else {
        const user=this.profile || this.readProfile();
        this.updateUI(!!(this.accessToken || user),user);
        if (this.sessionId && !this.accessToken) this.log('Restoring your Google connection…');
        else if ((user || this.expired) && !this.accessToken) this.showReconnect();
        if (this.sessionOnly) this.log('Connected in this tab only. Browser storage is full.',true);
      }
    },
    restoreSession(fromOtherTab=false) {
      const session=localStorage.getItem(markerKey);
      if (/^[a-f0-9]{36}$/.test(session)) {
        if (session===this.sessionId && fromOtherTab && this.accessToken) return;
        return this.restoreGoogle(session);
      }
      this.sessionId=null;
      this.shortGrant=false;
      const token=localStorage.getItem('google_access_token');
      const expiry=Number(localStorage.getItem('google_token_expiry'));
      const valid=token && Number.isFinite(expiry) && expiry>Date.now()+30000;
      const changed=this.accessToken!==(valid?token:null);
      if (changed) {
        this.cancelAuthorization();
        this.denied=new Set();
        this.saveFileId=null;
        this.setUploadState();
        if (this.accessToken) runtime.CalendarManager.disconnect();
      }
      clearTimeout(this.tokenExpiryTimer);
      this.sessionOnly=false;
      this.accessToken=valid?token:null;
      this.scopes=valid?localStorage.getItem('google_access_scopes'):null;
      this.calendarEnabled=this.readCalendarChoice();
      const user=this.profile=this.readProfile();
      this.updateUI(!!(valid || user),user);
      this.expired=Boolean(!valid && token);
      if (!valid) {
        if (token && !fromOtherTab && expiry>0) {
          localStorage.removeItem('google_access_token');
          localStorage.removeItem('google_token_expiry');
          localStorage.removeItem('google_access_scopes');
        }
        if (user || this.expired) this.showReconnect();
        return;
      }
      this.scheduleAuthorizationExpiry(expiry);
      if (changed) {
        this.fetchUserInfo();
        runtime.CalendarManager.init();
      }
    },
    async requestGoogle(path,params={},options={}) {
      // A single authenticated transport for Calendar, Drive and profile data.
      // Only the optional consent dialog needs Google's identity script.
      if (this.sessionId && (!this.accessToken || this.accessUntil<=Date.now()+30000)) {
        await this.restoreGoogle(this.sessionId);
      }
      const token=this.accessToken;
      if (!token) throw new Error('Sign in with Google first.');
      const url=new URL('https://www.googleapis.com/'+path);
      url.search=new URLSearchParams(params);
      const {method='GET',body,contentType,timeout=12000}=options;
      const headers={Authorization:'Bearer '+token};
      if (contentType) headers['Content-Type']=contentType;
      const response=await fetch(url,{method,headers,body,cache:'no-store',signal:AbortSignal.timeout(timeout)});
      if (token!==this.accessToken) throw new Error('Account changed.');
      const result=await response.json().catch(()=>null);
      if (token!==this.accessToken) throw new Error('Account changed.');
      if (!response.ok) throw Object.assign(new Error('Google request failed ('+response.status+').'),{status:response.status,result});
      if (!result || typeof result!=='object') throw new Error('Could not read the Google response.');
      return result;
    },
    async findDriveBackup() {
      const result=await this.requestGoogle('drive/v3/files',{
        q:"name = '"+driveFile+"' and trashed = false",
        spaces:'appDataFolder',fields:'files(id,name,modifiedTime)',orderBy:'modifiedTime desc',pageSize:1,
      });
      if (!Array.isArray(result.files)) throw new Error('Could not read the Drive file list.');
      return result.files[0]?.id || null;
    },
    prepareSignIn() {
      if (this.tokenClient) return Promise.resolve();
      if (!this.identityReady) {
        const revision=this.authRevision;
        this.identityReady = runtime.loadExternalScriptOnce('https://accounts.google.com/gsi/client', 'google')
          .then(() => {if (revision===this.authRevision) this.initGsiClient();}).catch(() => {
            if (revision!==this.authRevision) return;
            this.identityReady = null;
            this.log('Google sign-in unavailable. Check your connection and try again.',true);
          });
      }
      return this.identityReady;
    },
    cancelAuthorization() {
      this.authRevision=(this.authRevision||0)+1;
      this.tokenClient=null;
      this.identityReady=null;
      this.connecting=false;
      this.awaitingPopup=false;
      clearTimeout(this.popupTimeout);
      for (const button of [this.btnEl,this.switchBtn,this.grantBtn]) if (button) button.disabled=false;
    },
    initGsiClient() {
      const generation=this.authRevision;
      const finish=()=>{
        if (generation!==this.authRevision || !this.awaitingPopup) return false;
        this.awaitingPopup=false;
        clearTimeout(this.popupTimeout);
        return true;
      };
      this.codeOptions={
        client_id: runtime.CONFIG.GOOGLE.CLIENT_ID.trim(),
        scope: driveScopes,
        include_granted_scopes:false,
        error_callback: error=>{
          if (!finish()) return;
          this.log(error?.type==='popup_failed_to_open'
            ? 'Google could not open. Allow pop-ups on this site and try again.'
            : 'Sign-in closed. Select the Google button to retry.',true);
        },
        callback: async (resp) => {
          if (!finish()) return;
          if (resp.error) {
            this.log('Google sign-in did not finish. Try again when ready.',true);
            return;
          }
          const requestedLong=Boolean(resp.code);
          if (requestedLong) {
            this.exchanging=true;
            this.log('Saving your sign-in on this browser…');
            try {
              resp=await accountRequest('exchange',{code:resp.code});
              if (generation!==this.authRevision) return;
            } catch {
              if (generation===this.authRevision) this.log('Google could not save this sign-in. Try again or turn off 30 days.',true);
              return;
            } finally {this.exchanging=false;}
          }
          const lifetime=Number(resp.expires_in);
          if (!resp.access_token || !Number.isFinite(lifetime) || lifetime<=30) {
            this.log('Google did not return a usable session. Sign in again.',true);
            return;
          }
          clearTimeout(this.sessionRead);
          if (this.accessToken) runtime.CalendarManager.disconnect();
          this.setUploadState();
          this.expired=false;
          this.denied=new Set();
          if (this.sessionId && !resp.session) accountRequest('logout').catch(()=>{});
          this.sessionId=resp.session||null;
          this.shortGrant=requestedLong && !this.sessionId;
          this.rememberUntil=resp.rememberUntil;
          this.scopes=resp.scope || this.requestedScopes;
          this.accessToken=resp.access_token;
          this.profile=null;
          this.saveFileId=null;
          const expiry=Date.now()+lifetime*1000;
          this.sessionOnly=localStorage.temporary===true;
          try {
            writeTransaction(localStorage,[
              ['google_user_info',null],
              ['google_access_scopes',this.scopes],
              ['google_token_expiry',this.sessionId?null:String(expiry)],
              ['google_access_token',this.sessionId?null:this.accessToken],
              [markerKey,this.sessionId],
            ]);
          } catch {
            this.sessionOnly=true;
            if (this.sessionId) {
              this.sessionId=null;
              accountRequest('logout').catch(()=>{});
            }
          }
          this.scheduleAuthorizationExpiry(expiry);
          this.updateUI(true);
          this.fetchUserInfo();
          runtime.CalendarManager.init();
        },
      };
      this.tokenClient=window.google.accounts.oauth2.initTokenClient(this.codeOptions);
    },
    handleAuthClick(action='sign-in') {
      if (!runtime.CONFIG.GOOGLE.CLIENT_ID?.trim()) {
        return this.log('Google sign-in is not configured on this site.',true);
      }
      if (this.exchanging) return;
      if ((this.accessToken || this.sessionId) && action==='sign-in') {
        this.signOut();
        return;
      }
      if (this.awaitingPopup) return this.log('Complete sign-in in the Google window.');
      if (!this.tokenClient) {
        if (this.connecting) return;
        this.connecting=true;
        const revision=this.authRevision;
        const button = action==='switch'?this.switchBtn:action==='grant'?this.grantBtn:this.btnEl;
        if (button) button.disabled = true;
        this.log('Connecting to Google…');
        return Promise.all([this.prepareSignIn(),this.checkRemember()]).then(() => {
          if (revision!==this.authRevision || !this.tokenClient || !button?.offsetWidth) return;
          // A slow download can outlast the browser's popup permission.
          if (navigator.userActivation?.isActive === false) {
            this.log('Google is ready. Select the sign-in button again to continue.');
          } else this.handleAuthClick(action);
        }).finally(()=>{
          if (revision===this.authRevision) {
            this.connecting=false;
            if (button) button.disabled=false;
          }
        });
      }

      const hint=action==='switch'?'':(this.profile || this.readProfile())?.email;
      const prompt=action==='switch'?'select_account':action==='grant'?'consent':'';
      this.awaitingPopup=true;
      this.popupTimeout=setTimeout(()=>{
        this.cancelAuthorization();
        this.log('Google did not respond. Select the Google button to retry.',true);
      },120000);
      try {
        this.requestedScopes=driveScopes+(this.calendarEnabled?' '+permissions.calendar:'');
        const options={scope:this.requestedScopes,include_granted_scopes:false,...(hint?{login_hint:hint}:{})};
        if (this.canRemember && (this.sessionId||this.rememberToggle?.checked) && window.google.accounts.oauth2.initCodeClient) {
          window.google.accounts.oauth2.initCodeClient({...this.codeOptions,...options,ux_mode:'popup',select_account:action==='switch'}).requestCode();
        } else this.tokenClient.requestAccessToken({...options,prompt});
      } catch {
        this.cancelAuthorization();
        this.log('Google sign-in could not start. Allow pop-ups and retry.',true);
      }
    },
    markAuthorizationExpired() {
      if (this.sessionId) return this.restoreGoogle(this.sessionId,true);
      this.cancelAuthorization();
      this.expired=true;
      window.clearTimeout(this.tokenExpiryTimer);
      if (localStorage.getItem('google_access_token')===this.accessToken) {
        localStorage.removeItem('google_access_token');
        localStorage.removeItem('google_token_expiry');
        localStorage.removeItem('google_access_scopes');
      }
      this.accessToken=null;
      this.scopes=null;
      this.saveFileId=null;
      this.sessionOnly=false;
      runtime.CalendarManager.disconnect();
      this.showReconnect();
    },
    showReconnect() {
      this.showPermissions();
      if (this.syncBtnEl) this.syncBtnEl.style.display = 'none';
      if (this.uploadBtnEl) this.uploadBtnEl.style.display = 'none';
      this.setUploadState();
      if (this.forgetBtn) this.forgetBtn.hidden = !localStorage.getItem('google_user_info');
      if (this.statusEl) {
        this.statusEl.textContent = 'Google access expired. Reconnect to continue.';
        this.statusEl.style.color = '#ffcc80';
      }
      if (this.btnEl) {
        this.btnEl.innerHTML = '<img src="./assets/google-icon.svg" alt="" width="18" height="18"> Reconnect Google';
        this.btnEl.style.background = '#fff';
        this.btnEl.style.color = '#1f1f1f';
        this.btnEl.style.border = 'none';
      }
    },
    scheduleAuthorizationExpiry(expiry) {
      window.clearTimeout(this.tokenExpiryTimer);
      this.accessUntil=Number(expiry);
      const delay=Math.max(0,this.accessUntil-Date.now()-30_000);
      this.tokenExpiryTimer=window.setTimeout(()=>{
        if (!this.sessionId) this.markAuthorizationExpired();
        else if (!document.hidden) this.restoreGoogle(this.sessionId);
      },Math.min(delay,2_147_000_000));
    },
    signOut() {
      this.cancelAuthorization();
      this.expired=false;
      clearTimeout(this.sessionRead);
      window.clearTimeout(this.tokenExpiryTimer);
      if (this.sessionId || localStorage.getItem(markerKey)) {
        this.sessionId=null;
        localStorage.removeItem(markerKey);
        accountRequest('logout').catch(()=>this.log('Signed out locally. Clear this site’s cookies to finish while offline.'));
      }
      // A browser sign-out should not revoke the user's consent on every device.
      this.scopes=null;
      localStorage.removeItem('google_access_scopes');
      this.profile=null;
      this.sessionOnly=false;
      this.accessToken = null;
      this.saveFileId = null;

      localStorage.removeItem('google_access_token');
      localStorage.removeItem('google_token_expiry');
      localStorage.removeItem('google_user_info');

      this.updateUI(false);
      this.setUploadState();
      runtime.CalendarManager.disconnect();
    },
    async fetchUserInfo() {
      const token=this.accessToken;
      try {
        const data=await this.requestGoogle('oauth2/v3/userinfo');
        if (token!==this.accessToken) return false;
        this.profile={name:data.name,email:data.email,picture:data.picture};
        this.updateUI(true,this.profile);
        if (!this.sessionOnly && (this.sessionId ? localStorage.getItem(markerKey)===this.sessionId : localStorage.getItem('google_access_token')===token)) {
          try {localStorage.setItem('google_user_info',JSON.stringify(this.profile));}
          catch {this.log('Connected. Could not save the profile picture and account name.',true);return true;}
        }
        localStorage.removeItem(runtime.LOCAL_META_KEYS.CLOUD_PUSH_ON_START);
        if (this.sessionOnly) this.log('Connected in this tab only. Browser storage is unavailable or full.',true);
        else if (!this.allows('drive')||(this.calendarEnabled && !this.allows('calendar'))) this.log('Connected. Review permissions to enable more features.');
        else if (this.shortGrant && !this.sessionId) this.log('Google gave temporary access. You can still upload or sync. Choose Stay signed in to try again.');
        else if (!this.sessionId) this.log('Connected. Choose Upload or Sync.');
        return true;
      } catch (error) {
        if (token!==this.accessToken) return false;
        if (error.status===401) this.markAuthorizationExpired();
        else this.log('Could not load your Google profile. Check your connection.',true);
        return false;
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
      if (this.forgetBtn) this.forgetBtn.hidden=true;
      // Update Status Text
      if (this.statusEl) {
         const remembered=this.sessionId && this.rememberUntil;
         this.statusEl.textContent = remembered ? 'Signed in until '+new Date(this.rememberUntil).toLocaleDateString(undefined,{day:'numeric',month:'short'}) : isSignedIn ? 'Account connected' : 'Optional online backup and calendar';
         this.statusEl.style.color = isSignedIn ? '#81c784' : '';
         this.statusEl.style.opacity = isSignedIn ? '1' : '0.6';
      }

      // Update User Card in Settings
      if (this.userCardEl) {
        if (isSignedIn && user) {
            this.userCardEl.style.display = 'flex';
            this.userCardEl.innerHTML = `
                <img src="${runtime.escapeHtml(user.picture || './assets/google-icon.svg')}" alt="" referrerpolicy="no-referrer" style="width: 38px; height: 38px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.1);">
                <div style="overflow: hidden; display: flex; flex-direction: column; justify-content: center;">
                    <div style="font-weight: 600; font-size: 0.95rem; color: #fff;">${runtime.escapeHtml(user.name || 'Google account')}</div>
                    <div style="font-size: 0.8rem; opacity: 0.6;">${runtime.escapeHtml(user.email || '')}</div>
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
        this.btnEl.style.display='flex';
        if (isSignedIn) {
          this.btnEl.innerHTML = '<i class="uil uil-signout"></i> Sign Out';
          this.btnEl.style.background = 'rgba(255, 59, 48, 0.1)';
          this.btnEl.style.color = '#ffb4b1';
          this.btnEl.style.border = '1px solid rgba(255, 59, 48, 0.2)';
        } else {
          this.btnEl.innerHTML = '<img src="./assets/google-icon.svg" alt="" width="18" height="18"> Sign in with Google';
          this.btnEl.style.background = '#fff';
          this.btnEl.style.color = '#1f1f1f';
          this.btnEl.style.border = 'none';
        }
      }

      // Main Page Profile Pic
      this.showPermissions();
      this.renderProfilePic(isSignedIn, user);
    },
    renderProfilePic(isSignedIn, user) {
      const profile = document.getElementById('user-profile-pic');
      if (!profile) return;
      const serial=this.profileRevision=(this.profileRevision||0)+1;
      const label = isSignedIn ? (user?.name || 'Google account') : 'Account and backup';
      profile.title = label;
      profile.setAttribute('aria-label', label);
      profile.innerHTML = '<i class="uil uil-user" aria-hidden="true"></i>';
      if (isSignedIn && user?.picture) {
        const avatar = new Image();
        avatar.referrerPolicy = 'no-referrer';
        avatar.alt = '';
        avatar.onload = () => {
          if (serial===this.profileRevision) profile.replaceChildren(avatar);
        };
        avatar.src = user.picture;
      }
    },
    scheduleSave() {
      if (!this.accessToken || this.isRestoring) return;
      clearTimeout(this.saveTimeout);
      this.log('Local changes ready to upload');
    },
    async uploadNow() {
      this.setUploadState();
      if (runtime.dashboardStore.unsaved) return this.log('Save pending dashboard changes before uploading.',true);
      if (!this.allows('drive')) return this.log('Connect Google Drive to use backups.',true);
      const token = this.accessToken;
      if (!await confirmAction('Upload to Google Drive?', 'This replaces your Drive copy with this dashboard, including notes, photos, events and chats. AI keys and weather location stay on this device.', 'Upload')) return;
      if (token !== this.accessToken || runtime.dashboardStore.unsaved) return;
      this.setUploadState('busy', 'Preparing your dashboard…');
      const uploaded = await this.saveToCloud();
      if (this.accessToken!==token) return;
      this.setUploadState(uploaded ? 'success' : 'error', uploaded ? 'Upload complete' : 'Upload failed — try again');
      if (uploaded) window.setTimeout(() => {
        if (this.uploadProgressEl?.dataset.state === 'success') this.setUploadState('idle');
      }, 3500);
    },
    async downloadNow() {
      this.setUploadState();
      if (!this.allows('drive')) return this.log('Connect Google Drive to use backups.',true);
      if (runtime.dashboardStore.unsaved) return this.log('Save pending edits before restoring from Drive.',true);
      await this.syncFromCloud({force:true,review:true});
    },
    async saveToCloud() {
      const token = this.accessToken;
      try {
        this.setUploadState('busy', 'Connecting to Google Drive…');
        if (!this.saveFileId) {
          const fileId=await this.findDriveBackup();
          if (this.accessToken!==token) return false;
          this.saveFileId=fileId;
        }
        if (runtime.dashboardStore.unsaved) throw new Error('Resolve unsaved edits before uploading.');
        const data = runtime.backupSnapshot();
        const fileContent = JSON.stringify(data,runtime.portableSetting);
        const metadata = {
          name: driveFile,
          mimeType: 'application/json'
        };

        if (!this.saveFileId) {
          metadata.parents = ['appDataFolder'];
        }

        // Drive expects JSON metadata followed by the file in multipart/related.
        const boundary = 'dashboard_' + Date.now().toString(36);
        const separator = '--' + boundary;
        const json = 'Content-Type: application/json; charset=UTF-8';
        const body = [
          separator,json,'',JSON.stringify(metadata),
          separator,json,'',fileContent,
          separator+'--','',
        ].join('\r\n');
        const method = this.saveFileId ? 'PATCH' : 'POST';
        const resource = this.saveFileId ? '/'+encodeURIComponent(this.saveFileId) : '';
        this.setUploadState('busy', 'Uploading dashboard…');
        const val=await this.requestGoogle('upload/drive/v3/files'+resource,{uploadType:'multipart'},{
          method,body,contentType:'multipart/related; boundary='+boundary,timeout:30000,
        });
        if (this.accessToken!==token) return false;
        if (!this.saveFileId && val.id) this.saveFileId = val.id;
        this.log('Upload complete');
        return true;
      } catch (e) {
        if (this.accessToken !== token) return false;
        if (e.status === 401) { this.markAuthorizationExpired(); return false; }
        if (e.status===403) {this.handleDenied('drive',e);return false;}
        if (e.status===404) this.saveFileId=null;
        let msg = e.message || 'Could not upload to Drive.';
        if (e.result && e.result.error) {
           msg = e.result.error.message || ('Error ' + e.result.error.code);
        }
        this.log(msg, true);
        return false;
      }
    },
    async syncFromCloud(options = {}) {
      const token = this.accessToken;
      this.log('Checking Drive…');
      const force = !!options.force;

      this.downloading=true;
      if (this.uploadBtnEl) this.uploadBtnEl.disabled=true;
      if (this.syncBtnEl) {
        this.syncBtnEl.disabled = true;
        const icon = this.syncBtnEl.querySelector('i');
        if (icon) icon.classList.add('spinning');
      }

      try {
        const fileId=await this.findDriveBackup();
        if (this.accessToken!==token) return;
        this.saveFileId=fileId;
        if (fileId) {
          const data=await this.requestGoogle('drive/v3/files/'+encodeURIComponent(fileId),{alt:'media'},{timeout:30000});
          if (this.accessToken!==token) return;
          this.isRestoring=true;

          const remoteTsRaw = data && typeof data === 'object' ? data.timestamp : null;
          const remoteTs = Number(remoteTsRaw);
          const localTs = Number(localStorage.getItem(runtime.LOCAL_META_KEYS.LAST_MODIFIED) || 0);
          const remoteHasTs = Number.isFinite(remoteTs) && remoteTs > 0;
          const localHasTs = Number.isFinite(localTs) && localTs > 0;

          if (!force && remoteHasTs && localHasTs && localTs > remoteTs) {
            this.isRestoring = false;
            this.log('Your local changes are newer, so the dashboard was kept.');
            return;
          }

          if (options.review) {
            runtime.validateSettingsData(data);
            if (!this.syncBtnEl?.offsetWidth) return this.log('Open Drive again to review this backup.');
            const accepted = await runtime.reviewBackup(data,'Google Drive',{download:runtime.exportSettings,restore:backup=>{
              if (this.accessToken!==token || runtime.dashboardStore.unsaved) throw Error('Account or dashboard changed');
              runtime.applySettingsData(backup);
            }});
            if (this.accessToken===token && !accepted) this.log('Restore cancelled. Your dashboard is unchanged.');
          } else {
            runtime.applySettingsData(data);
            this.log('Restored from Drive');
          }
        } else {
          this.log('No cloud save found');
        }
      } catch (e) {
        if (this.accessToken !== token) return;
        if (e.status === 401 || e.result?.error?.code === 401) { this.markAuthorizationExpired(); return; }
        if (e.status===403) return this.handleDenied('drive',e);
        let msg = e.message || 'Sync Error';
        if (e.result && e.result.error) {
            msg = e.result.error.message || ('Error ' + e.result.error.code);
        }
        this.log(msg, true);
      } finally {
        this.isRestoring = false;
        this.downloading=false;
        if (this.uploadBtnEl) this.uploadBtnEl.disabled=false;
        if (this.syncBtnEl) {
            this.syncBtnEl.disabled = false;
            const icon = this.syncBtnEl.querySelector('i');
            if (icon) icon.classList.remove('spinning');
        }
      }
    }
};
return { CloudManager };
}
