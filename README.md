# Dashboard Pro

A personal, single-page dashboard with:
- App shortcuts grid (draggable/reorderable)
- Search with autocomplete
- Unified dashboard editor (drag, resize, configure, add, and remove shortcuts/widgets)
- Optional Google sign-in with automatic settings sync via Google Drive `appDataFolder`
- Optional read-only Google Calendar events widget

## Run locally

Use a local web server (recommended). Some browser features and Google OAuth behave poorly from `file://`.

PowerShell:

```powershell
cd "D:\GIT HUB\dashboard"
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Browser caching

The dashboard installs a service worker when served over HTTPS or localhost. After the first visit, the app shell and
recently used visual assets are loaded from the browser cache for faster repeat starts and basic offline use. When
deploying changes, update `APP_CACHE_VERSION` in `sw.js` so visitors receive the new files promptly.

## Google sign-in / Drive sync setup

If you see errors like **“Request had invalid authentication credentials…”**, it usually means there is no valid OAuth
access token (expired session, or token never attached to the request).

1. In Google Cloud Console, create (or select) a project.
2. Enable these APIs:
   - Google Drive API
   - Google Calendar API (only needed for the calendar widget)
3. Configure the OAuth consent screen (External is fine for personal use).
4. Create an **OAuth Client ID** (Web application) and add **Authorized JavaScript origins**, for example:
   - `http://localhost:8000`
   - Your production domain (if deployed)
5. Create an **API key** (optional but recommended: restrict by HTTP referrer/origin).
6. Put your credentials into `script.js` under `CONFIG.GOOGLE`:
   - `CLIENT_ID`
   - `API_KEY`

Restrict the API key to your deployed origins and only the Google APIs listed above. Browser API keys are visible to
visitors by design, so referrer and API restrictions are essential.

Notes:
- When a connected user opens the dashboard, the latest cloud save is downloaded automatically.
- Dashboard changes are uploaded automatically after a short debounce; the manual Upload and Sync buttons remain available as fallbacks.
- Access tokens expire (typically ~1 hour). The app will ask you to sign in again when needed.
- The sync file is stored in your Drive `appDataFolder` as `dashboardpro_save.json` (not visible in Drive UI by default).

## Server widget admin access

Server-powered widgets are hidden until the admin code is entered under **Settings → Server access**. A one-way unlock receipt is kept locally and included in the private Google Drive sync file; the readable code is never stored.

The expected SHA-256 verifier is configured in `script.js` under `CONFIG.SERVER_WIDGET_ACCESS.CODE_SHA256`. This browser-side gate controls whether the widgets appear, but the server must still authenticate and authorize `/api/dashboard` and any media-action endpoints independently.

## Legal pages

This repo includes basic placeholders at:
- `privacy/index.html`
- `terms/index.html`
