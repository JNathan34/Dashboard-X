# Dashboard X

A browser start page with movable shortcuts, live widgets and as many pages as you need. Start with a clock and a few favourite sites, or build separate pages for work, a trip and a home server. No account is needed.

[**Open Dashboard X**](https://jacobdashboard.pages.dev/) · [Set up a private server](server/README.md) · [Testing guide](tests/README.md)

![Example home page with a clock, search, weather, fifteen glass shortcuts and corner controls](docs/home.webp)

## Make it your start page

Open the dashboard and save its address as your browser’s homepage or startup URL. In [Firefox](https://support.mozilla.org/en-US/kb/how-to-set-the-home-page), go to **Settings → Home → Homepage and new windows → Custom URLs** and paste the address. The dashboard also works as a bookmark. Browser new-tab preferences are separate.

Choose **Settings → Shortcuts → Open in a new tab** to keep the dashboard open when you launch a site. Turn it off to replace the current tab. A shortcut’s own settings can override this choice. Middle-click and your browser’s modifier keys still work on links.

The first set of shortcuts uses ordinary links that work while scripts and styles load. On return visits, the browser scales the saved shortcut positions to the current window, even on a screen you haven’t used before. Search, Settings, sign-in and live services do not have to finish before you can open those links.

## Build a page

A new dashboard starts with the clock, search and five shortcuts. The top-left profile opens **Account & backup**. The settings gear sits above **Edit** in the lower-right corner. Right-click opens the usual browser menu.

Choose **Edit** to show the tools at the bottom centre. Pick **Designs** to preview 14 starting points, including **Simple apps**, **Day planner**, **Movie night** and **Deep focus**. You can also copy the current page, start blank or reuse a saved layout. Press **Done** when you finish.

Your cards, profile picture, page arrows, settings gear, **Edit** button and editing toolbar scale together when you resize, zoom or move the window between monitors. Cards keep their relative positions and sizes. The arrows and corner buttons stay at the edges with extra room to tap them in small windows. A different screen shape leaves more wallpaper at the sides or above and below. The dashboard does not scroll or split into extra pages.

The side arrows only appear when you have more than one page. To switch, use the arrows, swipe across the background or press **Alt Page Up** or **Alt Page Down**.

| To | Use |
| --- | --- |
| Start fresh | Choose **Edit → Designs → Blank page**. Name it and select **Create page**. |
| Use a previous arrangement | If you saved separate positions on a phone or tablet, **Edit → Grid** lets you choose those positions for the whole page. Undo switches back. |
| Move or resize | Press **Edit**, drag a card or pull its corner. On touchscreens, use the grip. To undo a resize later, open the card’s three-dot menu and choose **Restore size**. |
| Place a new card | Double-click empty space in Edit, or choose **Shortcut** or **Widget**. |
| Add several shortcuts | Open **Edit → Shortcut**, select apps across categories, then add them together. Use **Custom URL → Select** to include a private address. Click a selected name to edit its details. |
| Select a group | Shift-click several cards, then move, align, duplicate or send them to a different page. |
| Place cards precisely | Open the card menu to set its position, size or lock. **Edit → Grid** controls snapping, gaps, overlap and shortcut style. |
| Save a layout | Choose **Edit → Save layout**. Open **Edit → Pages → Layouts** to apply, rename, export or import one. |
| Pick a start page | Open **Edit → Pages**. Pick a page or return to the last one you used. |
| Change the scenery | Choose **Settings → Wallpapers** for 11 bundled pictures and 35 online options. Choose a preview. For multiple pages, select **This page** or **Shared pages** first. Find personal slideshows under **My pictures**. |
| Shrink the Edit button | Turn on **Settings → Home screen → Compact controls**. |

![The freeform editor with a selected card, snap grid and resize handles](docs/grid.webp)

Each page has a fixed amount of space. If a widget or batch of shortcuts will not fit, resize or remove a card first, or choose another page. Existing oversized layouts stay accessible.

An edit on a smaller monitor updates the same layout you see on your main display. Shortcuts still open with one click. In very small windows, select a multi-button widget such as the calculator to use its controls at full size. Press **Esc** to return. The open settings panel, edit bar and expanded widgets use the available window space.

Removing a page keeps it in **Edit → Pages** for recovery. Its shortcuts, notes and tasks stay with it. Applying a layout to a page reuses matching cards and keeps extra ones.

### Reuse a layout on a new page

1. Choose **Edit → Pages**. Choose **Layouts → Import layout** and select a Dashboard X layout JSON file.
2. Confirm the layout name and card count. This adds it to your library and leaves the current page alone.
3. Click **New page** beside the saved layout. Give the page a name and select **Create page**.
4. To open there every time, go to **Edit → Pages → When the dashboard opens** and select that page.

For a five-column launcher, choose **Centred** in **Layouts**. Change the number of columns in **Edit → Grid**. You can move each card individually afterward.

[All designs](docs/designs.webp) · [Saved layouts](docs/layouts.webp) · [Smaller window](docs/compact.webp) · [Phone layout](docs/mobile.webp) · [Shortcut settings](docs/settings.webp) · [Wallpapers](docs/wallpapers.webp)

## Apps, widgets and search

**Shortcut → Browse all** opens a searchable collection of 479 apps and sites. Their icons come with the dashboard and work offline after the first visit. Choose a name like Immich or Overseerr and supply your own server address. You can also paste a website address directly. **Edit → Designs → Simple apps** makes a separate page with its own searchable shortcuts and optional groups. Adding a shortcut there leaves your other pages alone. Import a browser bookmarks file under **Settings → Shortcuts**.

![Choose a shortcut by category or search for it by name](docs/directory.webp)

Search finds local shortcuts, tools and settings. Type a web address or a query and press Enter to open it.

Choose **Edit → Widget** to add a tool to the current page. Try a focus timer, world clock, habit tracker, photo album, calculator or unit converter. Format notes, revisit older versions, date tasks and tick them off from the calendar or agenda.

![Example planning page showing a calendar, tasks, notes and the agenda](docs/planner.webp)

Keep a dashboard tab open for timers and alarms. A sleeping device, suspended tab or browser audio restrictions can delay or silence alerts. Press Escape to silence an alert.

[Simple apps](docs/apps.webp) · [Widget picker](docs/widgets.webp)

## Optional connections

- **Weather** asks the browser for your current location and uses [Open-Meteo](https://open-meteo.com/en/docs) for forecasts. Choose a city if you prefer. Open the card for hourly and weekly forecasts. Use **Change location → Remove saved location** to stop location updates.
- **Search** supports Google, Bing and DuckDuckGo. New and upgraded dashboards show Google suggestions as you type when Google is selected. Turn them off in **Settings → Search** to keep matches local. Default artwork, fonts and the wallpaper gallery’s local pictures come with the site.
- **AI chat** is optional. Add a widget or enable **Settings → Search → Show AI button**. In **Settings → AI assistant**, choose Gemini, OpenAI, Claude or Custom, then a model. A custom endpoint must allow browser requests and implement Chat Completions, Responses, Messages or Gemini. Use a trusted HTTPS endpoint or a loopback server. Image support depends on the chosen model. Automatic Drive sync includes remembered keys and custom provider settings in separate private app data. Uncheck Remember key for a tab-only key. Downloaded layouts exclude credentials. Review the [credential guide](SECURITY.md) before sharing your setup.
- **Google account** shows Drive and Calendar permissions separately. Sign in for Drive backups alone, or turn on **Google Calendar** in **Account & backup** for read-only events. Add the Calendar card or enable the optional calendar button under Search when you need it. On a supported HTTPS site, select **Stay signed in for 30 days** and complete Google sign-in once on each site. You can upgrade an existing short session from the same account panel. If Google issues temporary access only, revokes access or you clear cookies, sign in again. Events you create here stay on the dashboard. Automatic Drive sync saves edits after a short pause and checks for updates when you return. Idle tabs follow changes on this site even without sign-in. Signing in restores the most recently modified Drive dashboard over this browser’s layout, even when automatic saving is paused. Export any local changes you want to keep before signing in. If both copies change during an existing session, use **Sync** to review Drive or **Upload** to choose the local dashboard. Pause automatic sync under Account & backup. **Upload** writes a backup to the [Drive application data folder](https://developers.google.com/workspace/drive/api/guides/appdata). **Sync** downloads a backup for review.
- **Private server** adds more widget choices, including system charts, storage, container activity, Plex, Seerr and FileFlows. On a connected site, open **Settings → Private server**, enter the dashboard admin code or select **Open code file** and choose the text file containing the code. Select **Unlock widgets**. If already unlocked, use **Save access** to link Google Drive. Signing in on another browser restores private access and Drive sync restores the layout. **Lock this device** pauses automatic unlock. **Unlink** revokes Drive access across browsers. Add individual cards or start with **New server page**. Lock the dashboard’s server widgets before sharing a device. See the [server guide](server/README.md) for hosting and remote access.

[AI assistant settings](docs/ai.webp)

![Private server overview with sample metrics, containers and media sources](docs/server.webp)

The screenshots use example shortcuts, tasks, weather and server data.

## Keyboard

| Action | Keys |
| --- | --- |
| Search | Start typing, `/` or `Ctrl K` |
| Show the guide | `?` |
| Change pages | `Alt Page Up` or `Alt Page Down` |
| Move through shortcuts and suggestions | Arrow keys, `Home`, `End` |
| Start editing | `E` with a button or shortcut focused |
| Select a focused card / open its menu in Edit | `Space` / `Enter` |
| Move / resize in Edit | `Alt` + arrow / `Alt Shift` + arrow |
| Select all / duplicate selection | `Ctrl A` / `Ctrl D` |
| Undo / redo grid changes | `Ctrl Z` / `Ctrl Shift Z` |
| Remove a focused card in Edit | `Delete` |
| Format selected note text | `Ctrl B`, `Ctrl I`, `Ctrl U` |
| Move between calendar months | `Page Up`, `Page Down` |
| Close the active panel or leave Edit | `Esc` |

## Backups and privacy

Dashboard X saves data in the current browser profile for the address you use. A different host, port or protocol has separate storage. Use **Settings → Account & backup → Export backup** before switching addresses, clearing browser data or resetting. **Import backup** previews the contents and offers to download your current copy first.

| File | Contents |
| --- | --- |
| Dashboard backup | Pages, widgets, saved layouts, notes, chats, events, photos and settings. AI credentials and custom endpoints, Google sign-in tokens, server sessions and weather locations stay out. |
| Page layout | Card types, positions, appearance and shortcut links. Personal widget contents stay out. |
| Design | Appearance, wallpapers and optional layouts and shortcuts. Review custom images and links before sharing. |
| Browser bookmarks | Web shortcut names, addresses and groups in HTML. |

Keep full backups private. If storage fills up, keep the tab open and download your work. If two tabs change the same item, the save warning lets you keep your version or reload. Download a copy first if you want both. **Reset dashboard** clears dashboard data in this browser, including older saves. Remove any connected account separately.

[Privacy](privacy/index.html) · [Terms](terms/index.html) · [Third-party notices](assets/third-party.txt)

## Run locally

The built site is included. With Node.js 24 installed, run the preview from the repository folder.

```sh
npm run preview
```

Open [127.0.0.1:8732](http://127.0.0.1:8732/). Set `PORT` before starting to change the port. The local preview follows completed builds. Reopen the page to pick up a new version.

## Build and host

```sh
npm ci
npm run package
npm run preview
```

The build compiles the readable source, creates the inline launch links, bundles local artwork and updates the service worker revision. It verifies both ZIPs against their source files.

| Package | Deployment |
| --- | --- |
| `dist/Dashboard-X.zip` | Extract at the root or a subdirectory of an HTTPS static site. Preserve filenames, directory indexes and MIME types. |
| `dist/Dashboard-X-Server.zip` | The same dashboard under `public/` plus a dependency-free Node server. Follow the [private server guide](server/README.md). |

Publish the complete set together. Revalidate the main HTML and `sw.js`. On HTTPS or loopback a service worker caches the interface and tools. Extra bundled landscapes are cached when viewed. Once installation finishes, the dashboard can reopen offline. External sites, fresh forecasts, server widgets, cloud data and new chat replies need a connection. An open editor or unfinished form defers an update reload.

For Google sign-in on another site, enable the Drive and Calendar APIs, configure consent and create a Web application OAuth client with your exact JavaScript origins. Use the public client ID in `CONFIG.GOOGLE.CLIENT_ID` in [script.js](script.js) and rebuild, or set `googleClientId` on the Node server. Static hosts use [short-lived Google access](https://developers.google.com/identity/oauth2/web/guides/use-token-model). For [remembered Google sign-in](server/README.md#remembered-google-sign-in), configure the private service. Keep all secrets outside the site and repository.

The repository includes the generated site so a static host can serve it directly. After source edits, run `npm run build` and commit the generated HTML, styles, scripts, chunks, assets and worker together. See the [testing guide](tests/README.md) for browser, accessibility, offline, launch timing and upgrade checks.
