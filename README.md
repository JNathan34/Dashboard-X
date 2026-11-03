# Dashboard X

A personal, single-page dashboard with:
- App shortcuts grid (draggable/reorderable)
- Search with autocomplete
- Unified dashboard editor (drag, resize, configure, add, and remove shortcuts/widgets)
- Optional Google sign-in to sync settings via Google Drive `appDataFolder`
- Optional read-only Google Calendar events widget

## Run locally

Use a local web server (recommended). Some browser features and Google OAuth behave poorly from `file://`.

PowerShell:

```powershell
cd "D:\GIT HUB\dashboard"
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Regression checks

Install build/test dependencies with `npm ci`, then run `npm run build` after
editing `script.js`, `style.css`, or `features/`. The generated `script.min.js`,
`style.min.css`, and `chunks/` are committed and served directly, so static
hosting needs no build service. Source files remain readable for editing.

With Node.js installed, run:

```powershell
node --check script.js
node --check sw.js
node --test tests/regressions.cjs
```

The tests use Node's built-in runner and need no packages. See
[tests/README.md](tests/README.md) for coverage and browser verification limits.

## Browser caching

The dashboard installs a service worker when served over HTTPS or localhost. After the first visit, the app shell and
recently used visual assets are loaded from the browser cache for faster repeat starts and basic offline use. When
deploying changes, run `npm run build` and publish the generated files and entire
`chunks/` directory together with `index.html` and `sw.js`. The build generates
the worker's chunk manifest and cache revision from the actual file contents.
Each worker serves its complete cached release immediately; a new revision
installs before switching and reloading existing clients. Initial installation
does not reload the page. The v58 asset URL prefix can remain unchanged between
builds; change it in both HTML and worker when creating a new numbered release.

Settings, widget editing, AI rendering and cloud sync use separate JavaScript
chunks. Settings and editing load on demand; secondary startup runs after paint
when the browser is idle. The worker saves every chunk for later offline use.
Wallpapers and fonts reuse cached bytes without a background download on each
visit. Drive/Calendar libraries load only for connected accounts or API use.

Shortcuts, notes, layouts and settings still save to the existing localStorage
keys. Weather responses use a separate, bounded IndexedDB cache: saved weather
appears immediately during secondary startup, carries a saved-time label, and
refreshes when needed. Responses older than 24 hours are ignored. A recent
forecast for the same location is reused for up to 10 minutes. User data remains
available to existing backup/restore functions.

Run `npm run test:performance` with Google Chrome installed for an isolated
browser check. It simulates 150 ms latency per local request, excludes external
services, measures cold/cached/offline startup, and checks editing, persistence,
offline chunks, cached weather, release updates and loading failures. These are
local lab measurements, not production or Google integration timings.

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
- Access tokens expire (typically ~1 hour). The app will ask you to sign in again when needed.
- The sync file is stored in your Drive `appDataFolder` as `dashboard_save.json` (not visible in Drive UI by default).

## Legal pages

This repo includes basic placeholders at:
- `privacy/index.html`
- `terms/index.html`
