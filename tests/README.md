# Bug-fix verification

Run `node --test tests/regressions.cjs` from the repository root. The suite executes
functions extracted from the actual dashboard and service worker, with controlled
DOM, storage, network and Google API substitutes. It is regression coverage, not
a replacement for browser or authenticated integration testing.

## Highest-priority repairs

- Startup exceptions no longer automatically erase widget content and layouts.
- Malformed stored collection shapes no longer crash startup migration.
- Backup imports validate before writing and roll back failed writes, including
  when storage is full. Restore rebuilds the page so old widgets cannot save
  themselves over the restored layout. Partial imports preserve absent shortcut
  collections, fractional sizes survive, and responsive layout metadata travels
  with exports, cloud saves and designs.
- Custom calendars initialize correctly and adding another calendar preserves
  the existing primary widget. Calendar navigation, pagination, all-day/spanning
  events and out-of-order responses have regression coverage.
- Mobile canvas sizing no longer clamps lower widgets into shortcuts. Phone
  clock positioning and sizing keep it clear of the account controls.
- Design names and preview attributes are escaped before HTML rendering.

## Additional repairs

- Autocomplete ignores stale responses and clears stale keyboard selections.
- Background slideshows retain their initial image instead of being overwritten
  by the stored static image.
- Weather requests have time limits and clearer location failure messages.
- Settings handlers bind during initial startup rather than after a delay.
- Missing Google scripts produce a handled failure; failed Drive restore clears
  its busy state.
- Offline missing assets cannot receive dashboard HTML as JavaScript/CSS, and
  cache-write failures no longer discard successful network responses.
- Asset URLs and the service-worker cache are versioned together as v56.

## Verification on 2026-10-18

- 25 automated tests passed; both JavaScript files passed syntax checks.
- Local browser checks exercised default startup, malformed shortcut storage,
  adding a calendar while signed out, design-name rendering, notes surviving a
  reload, weather location failure, and desktop/390px phone layouts. Phone checks
  found no overlapping widget rectangles after the layout repair.
- Browser connectivity was lost before final checks of immediate Settings
  interaction, backup import through the file picker, and the last startup and
  calendar-preservation changes. Those remain browser verification tasks; the
  latter data-preservation changes have automated tests.
- Google sign-in, real Calendar/Drive requests and Gemini were not verified with
  an authenticated account. Local Google OAuth rejected the test origin.
- Changes are local; no production deployment was performed.

## Browser follow-up

Use a separate test origin or browser profile so import tests cannot replace a
real saved dashboard. Export a test backup before replacing its layout.

1. Reload, immediately open Settings, and check that it responds on the first click.
2. Add notes, calendar and shortcuts; reload and confirm their contents and layout.
3. Import `fixtures/custom-dashboard.json`; confirm that the removed search and
   old widgets stay absent after another reload. Import `fixtures/invalid-dashboard.json`
   and confirm that the current dashboard is unchanged.
4. Add a second calendar after restoring one with a custom ID; confirm both remain.
   Delete the primary and check that the remaining calendar gains working search.
5. Check desktop and phone widths, then switch offline and reload cached pages.
6. On an authorized OAuth origin, verify sign-in, month/search navigation, and
   upload/restore of a disposable Google Drive dashboard save.

## Startup performance verification on 2026-11-03

### Initial optimization pass

`npm ci`, `npm run build`, `npm test`, and `npm run test:performance` use the
readable sources, committed minified assets, and an isolated Chrome profile.
The performance test server adds 150 ms per request and disables HTTP caching;
external services are excluded to measure dashboard startup independently.

- Before: cold dashboard ready in 444 ms; cached ready in 354 ms, with three
  shell requests still reaching the server on every reload.
- After: cold ready in 424 ms; cached ready in 34 ms with zero shell network
  requests; offline ready in 29 ms with saved notes restored.
- JavaScript/CSS transfer payload before compression falls from 833,302 bytes
  to approximately 523 KB (37% smaller).
- 27 regression tests passed. Browser checks passed for immediate Settings,
  previews deferred until opening Settings, initial install without a reload,
  offline startup, a simulated v57-to-v58 update, saved notes and 390px layout.
- A separate local Chrome check with real external requests confirmed wallpaper
  previews load and no runtime error overlay appears.

These are local lab results; production hosting, real-device performance and
authenticated Google services have not been verified by this performance work.

### Chunk loading and browser data pass

- Startup JavaScript is now approximately 270 KB, compared with the original
  654 KB (59% smaller). Settings/designs, widget editing, AI and Google account
  code live in four deferred chunks, precached for offline use. The data-cache
  helper is small and included in the startup bundle without another request.
- Representative local run with 150 ms per server request: cold interactive in
  402 ms; cached interactive in 26 ms; saved notes plus AI offline interactive in
  28 ms. Cached startup makes zero HTML/JavaScript/CSS server requests.
- 33 unit regressions passed. Expanded browser checks cover actual note edits,
  widget setting changes, AI without a configured key, design saves, backup
  import preserving removed search, offline Settings, IndexedDB weather restore,
  two successive release upgrades and recovery after a missing optional chunk.
- `npm run test:performance:slow` repeats the browser suite with 4x CPU slowdown.
  That run passed, with cached interaction ready in 123 ms and offline ready in
  144 ms with notes and AI restored. This emulates CPU pressure, not a specific
  physical phone.
- Builds derive cache revisions from file contents and generate the exact chunk
  manifest. Repeating an unchanged build produces the same cache revision.
- No production deployment or authenticated Google end-to-end check is claimed.
- A separate browser run with external resources enabled passed Settings,
  wallpaper previews and design saving without runtime errors. Mobile Settings
  and saved design cards also received narrow-screen layout corrections.
