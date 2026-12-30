# Dashboard X

A browser start page with movable shortcuts, live widgets and as many pages as you need. Start with a clock and a few favourite sites, or build separate pages for work, a trip and a home server. No account is needed.

[**Open Dashboard X**](https://jacobdashboard.pages.dev/) · [Set up a private server](server/README.md) · [Testing guide](tests/README.md)

![Example home page with a clock, search, weather, fifteen glass shortcuts and corner controls](docs/home.webp)

## Make it your start page

Open the dashboard and save its address as your browser’s homepage or startup URL. In [Firefox](https://support.mozilla.org/en-US/kb/how-to-set-the-home-page), go to **Settings → Home → Homepage and new windows → Custom URLs** and paste the address. The dashboard also works as a bookmark. Browser new-tab preferences are separate.

Choose **Settings → Shortcuts → Open in a new tab** to keep the dashboard open when you launch a site. Turn it off to replace the current tab. A shortcut’s own settings can override this choice. Middle-click and your browser’s modifier keys still work on links.

The first set of shortcuts uses ordinary links that work while scripts and styles load. On return visits, the browser can use saved positions for the same layout and window width. Search, Settings, sign-in and live services do not have to finish before you can open those links.

## Build a page

Open the arrow in the lower-right corner to add a shortcut, widget or page. On a phone the same arrow reveals **Edit**, the settings gear and your account. On a dashboard with multiple pages, use the side arrows, swipe across the background or press **Alt Page Up** or **Alt Page Down**.

Choose **Edit** to arrange cards. On a busy page the controls fold into **Tools** to keep the cards within reach. Press **Done** when you finish.

| To | Use |
| --- | --- |
| Start fresh | Open the corner menu and choose **New page**. Start empty, copy a page, use a saved layout or pick a starter set. |
| Move or resize | Press **Edit**, drag a card or pull its corner. On touchscreens, use the grip. To undo a resize later, open the card’s three-dot menu and choose **Restore size**. |
| Place a new card | Double-click empty space in Edit, or choose **Shortcut** or **Widget**. |
| Select a group | Shift-click several cards, then move, align, duplicate or send them to a different page. |
| Place cards precisely | Open the card menu to set its position, size or lock. **Edit → Grid** controls snapping, gaps, overlap and shortcut style. |
| Save a layout | Choose **Edit → Save layout**. Open **Pages & layouts → Layouts** to apply, rename, export or import one. |
| Pick a start page | Open **Settings → Home screen → Pages → Manage pages**. Pick a page or return to the last one you used. |
| Change the scenery | Choose **Settings → Wallpapers** for 11 bundled pictures and 35 online options. Pick a wallpaper just for this page or set a shared one. Find personal slideshows under **My pictures**. |
| Shrink the Edit button | Turn on **Settings → Home screen → Compact controls**. |

![The freeform editor with a selected card, snap grid and resize handles](docs/grid.webp)

Each page has separate arrangements for phones, tablets and desktops. Editing one screen size keeps the other two intact. Removing a page moves its cards to the first page. Applying a saved layout reuses matching cards and keeps extra ones.

If you used an earlier release, your page may still use **Automatic** or **Original pixels**. Choose **Edit → Freeform grid** for full placement controls. Adding a second page switches to the grid.

### Reuse a layout on a new page

1. Open **Pages & layouts** from the corner menu. Choose **Layouts → Import layout** and select a Dashboard X layout JSON file.
2. Confirm the layout name and card count. This adds it to your library and leaves the current page alone.
3. Close the library. Choose **New page**, give it a name, choose the saved layout under **Start with** and select **Create page**.
4. To open there every time, go to **Pages & layouts → Pages → When the dashboard opens** and select that page.

For a five-column launcher, choose **Centred** in **Layouts**. Change the number of columns in **Edit → Grid**. You can move each card individually afterward.

[Saved layouts](docs/layouts.webp) · [Phone layout](docs/mobile.webp) · [Shortcut settings](docs/settings.webp) · [Wallpapers](docs/wallpapers.webp)

## Apps, widgets and search

**Shortcut → Browse all** opens a searchable collection of 479 apps and sites. Choose a name like Immich or Overseerr and supply your own server address. You can also paste a website address directly. **Apps** lists shortcuts across pages. Optional groups let you filter that list. Import a browser bookmarks file under **Settings → Shortcuts**.

![Choose a shortcut by category or search for it by name](docs/directory.webp)

Search finds local shortcuts, tools and settings. Type a web address or a query and press Enter to open it.

**Widgets** brings the tools together across pages. The picker has 32 choices before private server widgets. Try a focus timer, world clock, habit tracker, photo album, calculator or unit converter. Format notes, revisit older versions, date tasks and tick them off from the calendar or agenda.

![Example planning page showing a calendar, tasks, notes and the agenda](docs/planner.webp)

Keep a dashboard tab open for timers and alarms. A sleeping device, suspended tab or browser audio restrictions can delay or silence alerts. Press Escape to silence an alert.

[Apps and groups](docs/apps.webp) · [Widget picker](docs/widgets.webp)

## Optional connections

- **Weather** asks the browser for your current location and uses [Open-Meteo](https://open-meteo.com/en/docs) for forecasts. Choose a city if you prefer. Open the card for hourly and weekly forecasts. Use **Change location → Remove saved location** to stop location updates.
- **Search** supports Google, Bing and DuckDuckGo. Google suggestions and fetching public site icons are separate choices. Default artwork, fonts and the wallpaper gallery’s local pictures come with the site.
- **AI chat** opens from the sparkle button in Search or as a separate widget. In **Settings → AI assistant**, choose a service and model. Supported connections include Gemini, OpenAI, Claude, OpenRouter, Groq, DeepSeek, Mistral, xAI and local Ollama. A custom endpoint must allow browser requests and implement Chat Completions, Responses, Messages or Gemini. Use a trusted HTTPS endpoint or a loopback server. Image support depends on the chosen model. New keys stay in the tab session unless you choose to remember them. Review the [credential guide](SECURITY.md) before sharing your setup.
- **Google account** shows Drive and Calendar permissions separately. Sign in for Drive backups alone, or turn on **Google Calendar** in **Account & backup** for read-only events. Add the Calendar card or enable the optional calendar button under Search when you need it. Reconnect, review permissions or switch accounts from the account panel. Calendar events from Google are read-only. Events you create here stay on the dashboard. **Upload** writes a backup to the [Drive application data folder](https://developers.google.com/workspace/drive/api/guides/appdata). **Sync** downloads a backup for review.
- **Private server** adds 17 more widget choices, including system charts, storage, container activity, Plex, Seerr and FileFlows. On a connected site, open **Settings → Private server**, enter the dashboard admin code and choose **Unlock widgets**. Add individual cards or start with **New server page**. Lock the dashboard’s server widgets before sharing a device. See the [server guide](server/README.md) for hosting and remote access.

[AI assistant settings](docs/ai.webp)

![Private server overview with sample metrics, containers and media sources](docs/server.webp)

The screenshots use example shortcuts, tasks, weather and server data.

## Keyboard

| Action | Keys |
| --- | --- |
| Search | `/` or `Ctrl K` |
| Show the guide | `?` |
| Change pages | `Alt Page Up` or `Alt Page Down` |
| Move through shortcuts and suggestions | Arrow keys, `Home`, `End` |
| Start editing | `E` |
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

For Google sign-in on another site, enable the Drive and Calendar APIs, configure consent and create a Web application OAuth client with your exact JavaScript origins. Use the public client ID in `CONFIG.GOOGLE.CLIENT_ID` in [script.js](script.js) and rebuild, or set `googleClientId` on the Node server. Keep client secrets out of the site. See [Google Identity Services](https://developers.google.com/identity/oauth2/web/guides/use-token-model).

The repository includes the generated site so a static host can serve it directly. After source edits, run `npm run build` and commit the generated HTML, styles, scripts, chunks, assets and worker together. See the [testing guide](tests/README.md) for browser, accessibility, offline, launch timing and upgrade checks.
