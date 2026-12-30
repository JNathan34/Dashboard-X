# Dashboard X

A browser start page with movable shortcuts, live widgets and as many pages as you need. Start with a clock and a few favourite sites, or build separate pages for work, a trip and a home server. No account is needed.

[**Open Dashboard X**](https://jacobdashboard.pages.dev/) · [Set up a private server](server/README.md) · [Testing guide](tests/README.md)

![Example home page with a clock, search, weather, fifteen glass shortcuts and a page dock](docs/home.webp)

## Make it your start page

Open the dashboard and save its address as your browser’s homepage or startup URL. In [Firefox](https://support.mozilla.org/en-US/kb/how-to-set-the-home-page), go to **Settings → Home → Homepage and new windows → Custom URLs** and paste the address. The dashboard also works as a bookmark. Browser new-tab preferences are separate.

Choose **Settings → Shortcuts → Open in a new tab** to keep the dashboard open when you launch a site. Turn it off to replace the current tab. A shortcut’s own settings can override this choice. Middle-click and your browser’s modifier keys still work on links.

The first set of shortcuts uses ordinary links that work while scripts and styles load. On return visits, the browser can use saved positions for the same layout and window width. Search, Settings, sign-in and live services do not have to finish before you can open those links.

## Build a page

| To | Use |
| --- | --- |
| Start fresh | Choose **New page** in the dock. Start empty, copy a page, use a saved layout or pick a starter set. |
| Move or resize | Press **Edit**, drag a card or pull its corner. On touchscreens, use the grip. The clock, search and weather are cards too. |
| Place a new card | Double-click empty space in Edit, or choose **Add** and search by name or function. |
| Select a group | Shift-click several cards, then move, align, duplicate or send them to a different page. |
| Place cards precisely | Open the card menu to set its position, size or lock. **Edit → Grid** controls snapping, gaps, overlap and shortcut style. |
| Save a layout | Choose **Edit → Save layout**. Open **Pages & layouts → Layouts** to apply, rename, export or import one. |
| Pick a start page | Open **Settings → Pages & layouts → Manage pages**. Pick a page or return to the last one you used. |
| Change the scenery | Set a shared picture or slideshow in **Settings**. Override it on individual pages under **Edit → Grid → Page wallpaper**. |
| Hide the dock | Turn on **Settings → Interface → Compact dock**. The small button at the bottom right brings the controls back. |

![The freeform editor with a selected card, snap grid and resize handles](docs/grid.webp)

Each page has separate arrangements for phones, tablets and desktops. Editing one screen size keeps the other two intact. Removing a page moves its cards to the first page. Applying a saved layout reuses matching cards and keeps extra ones.

If you used an earlier release, your page may still use **Automatic** or **Original pixels**. Choose **Edit → Freeform grid** for full placement controls. Adding a second page switches to the grid.

### Reuse a layout on a new page

1. Open the layers button beside **New page**. Choose **Layouts → Import layout** and select a Dashboard X layout JSON file.
2. Confirm the layout name and card count. This adds it to your library and leaves the current page alone.
3. Close the library. Choose **New page**, give it a name, choose the saved layout under **Start with** and select **Create page**.
4. To open there every time, go to **Pages & layouts → Pages → When the dashboard opens** and select that page.

For a five-column launcher, choose **Centred** in **Layouts**. Change the number of columns in **Edit → Grid**. You can move each card individually afterward.

[Saved layouts](docs/layouts.webp) · [Phone layout](docs/mobile.webp) · [Shortcut settings](docs/settings.webp)

## Apps, widgets and search

**Apps** brings all your shortcuts together. Browse the catalogue, use your own address or import a browser bookmarks file. Assign groups, change artwork and labels, or collect several links on one card. Search finds local shortcuts, tools and settings. Type a web address or a query and press Enter to open it.

**Widgets** brings the tools together across pages. The picker has 32 choices before private server widgets. Try a focus timer, world clock, habit tracker, photo album, calculator or unit converter. Format notes, revisit older versions, date tasks and tick them off from the calendar or agenda.

![Example planning page showing a calendar, tasks, notes and the agenda](docs/planner.webp)

Keep a dashboard tab open for timers and alarms. A sleeping device, suspended tab or browser audio restrictions can delay or silence alerts. Press Escape to silence an alert.

[Apps and groups](docs/apps.webp) · [Widget picker](docs/widgets.webp)

## Optional connections

- **Weather** uses [Open-Meteo](https://open-meteo.com/en/docs). Choose a city or allow device location. Open the card for hourly and weekly forecasts. A previously saved forecast can be shown for up to 24 hours.
- **Search** supports Google, Bing and DuckDuckGo. Google suggestions and fetching public site icons are separate choices. Default artwork, fonts and three wallpapers come with the site.
- **AI chat** uses your own Gemini key under **Settings → AI**. Check available models, ask a question or attach a JPEG, PNG or WebP. Replies stream into the card. Stop a response, edit a prompt in a new thread, switch between alternative replies or download a conversation as Markdown. Attachments stay out of the saved transcript. An unsent text draft can survive a reload in the same tab.
- **Google account** shows Drive and Calendar permissions separately. Reconnect, review permissions or switch accounts from the account panel. Calendar events from Google are read-only. Events you create here stay on the dashboard. **Upload** writes a backup to the [Drive application data folder](https://developers.google.com/workspace/drive/api/guides/appdata). **Sync** downloads a backup for review.
- **Private server** adds 17 more widget choices, including system charts, storage, container activity, Plex, Seerr and FileFlows. On a connected site, open **Settings → Server**, enter the dashboard admin code and choose **Unlock widgets**. Add individual cards or start with **New server page**. Lock the dashboard’s server widgets before sharing a device. See the [server guide](server/README.md) for hosting and remote access.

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
| Dashboard backup | Pages, widgets, saved layouts, notes, chats, events, photos and settings. The Gemini key, sign-in tokens, server session and selected weather location stay out. |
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

Publish the complete set together. Revalidate the main HTML and `sw.js`. On HTTPS or loopback a service worker caches the interface, tools and bundled assets. Once installation finishes, the dashboard can reopen offline. External sites, fresh forecasts, server widgets, cloud data and new chat replies need a connection. An open editor or unfinished form defers an update reload.

For Google sign-in on another site, enable the Drive and Calendar APIs, configure consent and create a Web application OAuth client with your exact JavaScript origins. Use the public client ID in `CONFIG.GOOGLE.CLIENT_ID` in [script.js](script.js) and rebuild, or set `googleClientId` on the Node server. Keep client secrets out of the site. See [Google Identity Services](https://developers.google.com/identity/oauth2/web/guides/use-token-model).

The repository includes the generated site so a static host can serve it directly. After source edits, run `npm run build` and commit the generated HTML, styles, scripts, chunks, assets and worker together. See the [testing guide](tests/README.md) for browser, accessibility, offline, launch timing and upgrade checks.
