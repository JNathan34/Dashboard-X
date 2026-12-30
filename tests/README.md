# Verifying Dashboard X

The tests use local servers and disposable Playwright contexts. They do not need your usual Chrome profile, real calendar, Drive data or a provider key.

## Run the checks

Use Node.js 24, Google Chrome and OpenSSL. The test fixture finds OpenSSL on PATH or in the standard Git for Windows installation. Run the following from the project root.

```sh
npm ci
npx playwright install firefox
npm run test:all
```

The full run builds the distribution, verifies both ZIPs, executes the Node and Chrome suites, then checks normal and throttled startup in Chrome and both new tabs and full browser restarts in Firefox. Avoid rebuilding while the performance checks are in progress. The browser suite takes a snapshot of the files when it starts.

| Command | What it checks |
| --- | --- |
| `npm test` | Credential detection, AI request formats and streams, storage and widget regressions, placement and migration, server setup, session lifetime, access controls, media and Pages forwarding |
| `npm run test:package` | Rebuild, byte comparison for every archived file, eager import graph, two install paths, old cached scripts, upgrades with unfinished input, offline navigation and HTTPS checks that private media and metrics stay out of the cache |
| `npm run test:browser` | Real interactions in clean browser contexts, including recovery of an already resized legacy grid, page transitions, device location and shortcut artwork. Run `npm run build` first after editing source. |
| `npm run test:logos` | Compares rendered colours of 72 logos against self-contained artwork in a subfolder, including Firefox Add-ons, Microsoft 365 and Overseerr. Use `DASH_BROWSER=webkit` or `DASH_BROWSER=firefox` to check other engines. |
| `npm run test:displays` | Moves one tab through different sizes, densities and orientations. Checks all designs, uniform scaling, page arrows, corner buttons, profile image sizes, click targets, page count, precise editing, focus and older positions. Pauses startup and moves a saved layout through previously unseen window sizes before checking every early link against the finished page. |
| `npm run test:remember` | Exercises Google code exchange, automatic token renewal, sign-out, expiry and offline recovery in an isolated browser. The local server simulates Google responses. No Google credentials are needed. |
| `npm run test:performance` | Cold start, repeat visit, saved data, offline use, simulated release updates and recovery from a failed optional script |
| `npm run test:performance:slow` | The same checks at four times CPU slowdown |
| `npm run test:reopen` | Saves a note and tab preference to a temporary browser profile, closes the browser and shuts down the local site, then relaunches offline and checks all five default shortcuts |
| `npm run test:startup` | Checks clickable shortcut positions in a new tab with 15 saved apps, on cached tabs and with the origin stopped |

To verify upgrades, run `npm run test:upgrade` after building. These optional tests load three earlier releases from Git. The original launcher (`7bdf249`) creates a note, task and real JSON download. Tests check updates at the root and in a subdirectory, offline reopening and restoration in a clean browser profile. The v59 grid (`afbabb4`) updates with a custom page and saved layout open, switches between four window sizes and checks persisted positions, content and offline access. The v61 test (`0b15fc5`) opens an extra screen in a narrow window, updates in place, then checks that all 15 shortcuts stay on one page in three rows, including after an offline reload. The main test suite also runs from a source folder without Git history.

The package tests simulate a host returning old HTML, outdated bundles, stale artwork and a missing module during a deployment. They check that the browser retries the affected files and can reopen offline. A second case keeps returning stale HTML to verify the last working release stays available. A third simulates reconnecting midway through a release and resuming a tab that missed the first update message. To repeat these checks in Firefox, WebKit or Edge, set `DASH_BROWSER` as below and run `node --test --test-name-pattern="a rolling deployment|a deployment that never|an open dashboard" tests/package.cjs`.

The restart test uses a new on-disk profile and deletes it when the check finishes. It defaults to Firefox and also supports `DASH_BROWSER=chrome`, `msedge`, `chromium` or `webkit`.

The new-tab benchmark defaults to Playwright Firefox, a 1920 × 920 viewport, five warm tabs and 90 ms of server response delay. Override `DASH_BROWSER`, `DASH_SAMPLES` or `DASH_LATENCY`. It measures the first frame where all 15 links can receive clicks at their centres, including time spent on navigation. It does not measure launching a browser process or fetching an external destination. The interaction suite also holds the application and stylesheet back to exercise the early links, including a click that spans startup. A separate case holds a host-injected script open, uses search and starts editing before releasing it, then verifies that the dashboard starts exactly once.

The performance server introduces 150 ms of latency per request and disables the HTTP cache. Service worker caching remains active. The measurements describe local runs. Machine load, network conditions and the installed browser affect the timings.

To run the UI suite in other engines on Windows, use PowerShell.

```powershell
npx playwright install firefox webkit
try {
    foreach ($engine in 'firefox', 'webkit') {
        $env:DASH_BROWSER = $engine
        npm run test:browser
        if ($LASTEXITCODE -ne 0) { throw "Browser checks failed in $engine" }
    }
}
finally {
    Remove-Item Env:DASH_BROWSER -ErrorAction SilentlyContinue
}
```

`DASH_BROWSER` also accepts `msedge` for installed Edge or `chromium` for Playwright Chromium. Two tests require Chromium's touch and performance protocols and are skipped on Firefox and WebKit. The rotation test skips Firefox because Playwright cannot emulate a mobile viewport there. The native sound rendering case also requires OfflineAudioContext, which some WebKit builds omit. A separate case always checks visible alerts when audio is disabled. The package and performance suites use installed Chrome.

Run a focused check while developing.

```sh
node --test --test-name-pattern="backup|recovery|storage" tests/browser.cjs
node --test --test-name-pattern="accessibility" tests/browser.cjs
```

## Coverage

- **Home and shortcuts** — failed startup files and safe retry, desktop, phone, landscape, compact and ultrawide layouts, keyboard focus, touch dragging, browser history, search suggestions, group filters, icon preview and bookmark import/export.
- **Pages and layouts** — drag, resize, group movement, undo and redo, layers, locks, keyboard steps, page changes, single-page proportional scaling, cross-display editing and older saved arrangements, saved layouts, page-specific wallpapers, compact controls and exported data.
- **Server** — temporary TLS certificates, randomly generated test codes, the real session handler and Pages bridge, with simulated system and media data. Both origins exercise protected charts, media, confirmation prompts and cross-tab locking. The package suite uses the ephemeral certificate’s public key in a disposable Chrome process to test offline access, including exclusion of server responses and artwork. The compatibility test uses a synthetic code for the previous server format. No real approval or decline is sent.
- **Personal data** — migration from Classic and Freeform, partial and damaged saves, storage denial and quota failures, rollback, safe previews, backup sizes, legacy chat records, undo and simultaneous tabs.
- **Widgets** — notes and formatting, large histories and photo albums, dated tasks, month boundaries, local events and agenda, calculator input, time controls, alarms across tabs and dialogs, and forecast units.
- **Optional services** — simulated sign-in and expiry, account changes in another tab, Drive upload and review, Calendar paging, location removal during a request, search suggestions, provider changes and streaming replies, including cancellation, drafts, alternative replies, edited prompts, single-use image attachment and interrupted data.
- **Accessibility** — axe-core checks across the launcher, widget picker, settings sections, editors, mobile dialogs and expanded tools. Additional tests exercise actual tab order, Escape, focus restoration, labels, zoom-sized layouts and reduced motion preferences.

The browser tests block outside requests or substitute fixtures. The suggestion endpoint is replaced in the in-memory copy served to tests so the sandboxed iframe can only request its local fixture. Service workers are disabled in the interaction suite and enabled in the separate package and performance checks.

## Before publishing

1. Open the preview on the same origin used for a previous disposable save. Check the original shortcuts, removed cards and layout. Exercise the account backup export, inspect the JSON, change one note and restore the export.
2. On a physical phone, try the software keyboard, touch reordering, portrait and landscape sizes, installation and offline reopening. Check keyboard navigation and a screen reader separately. Automated accessibility checks cannot cover every interaction.
3. Use a short countdown and the alarm test control to check sound on the intended device. The suite checks scheduling with a simulated clock and renders three alarm pulses through the browser’s offline audio engine. Device speakers, autoplay permission and background suspension need a listening test.
4. For live integrations, use a test account on an authorised OAuth origin. Check a read-only Calendar event, consent, expiry and sign-out. Upload only to a disposable Drive app folder. Verify that Sync shows the correct backup before accepting it.
5. With a dedicated test key for the selected provider, check model discovery, the first streamed words, Stop and a full reply. Remove the test key after use. Never put a personal key, access token, private backup or browser profile in a test fixture.

The active app data uses browser storage scoped to the origin. Subdirectories on one origin have separate worker caches but share the dashboard save. Use different origins or browser profiles for independent dashboards.
