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
