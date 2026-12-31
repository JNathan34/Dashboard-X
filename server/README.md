# Private server widgets

The optional Node service serves the [same dashboard](../README.md) and a small authenticated API. It can read Linux metrics, Plex, Seerr and FileFlows. Static hosting alone supports the rest of the dashboard.

![A server page using simulated host and media data](../docs/server.webp)

## Connect in the dashboard

1. Open the HTTPS site that hosts the service or its configured Pages front end.
2. In **Settings → Private server**, enter the dashboard admin code or use **Open code file** to select a plain text file containing only that code. This code is separate from an operating system or media account password.
3. Choose **Unlock widgets**, then **New server page** for an editable overview or **Add server widget** to choose individual cards.
4. Use **Lock** to hide those cards and end the current session. If you use more than one address, lock each site separately.

**Add widgets** from Edit → Widgets → Server & media after unlocking. Temperature overview shows current readings, trends and peaks from up to 60 recent samples. It only lists detected sensors. CPU control (Tctl) may equal the CPU die temperature. NVMe sensor 1 is the drive’s own secondary reading. ACPI is the firmware thermal zone. Hardware labels and readings vary by machine.

GPU fan speed is reported as a percentage. GPU clock shows graphics and memory frequencies in MHz. CPU and GPU power are component readings in watts. System load shows 1, 5 and 15 minute averages. Swap memory shows usage and capacity. These widgets share the existing read-only dashboard request.

Ordinary sessions expire within 12 hours. **Keep me connected for 30 days** allows up to 30 days. With `DASHBOARD_SESSION_DIR` set, sessions survive service restarts until they expire or you lock the device. Otherwise sessions end on restart. A locked layout keeps its private card positions. Live readings, posters and the admin code stay out of the offline cache and dashboard backups.

The static build also lets you save a server address and open it. HTTP access on a LAN can show the ordinary start page. Unlocking requires the configured HTTPS origin.

## Run a new service

Use Node.js 24 on Linux. From the source checkout, run `npm ci` and `npm run package`. Extract `dist/Dashboard-X-Server.zip` in a private directory outside a static web root. The archive has six Node modules and a `public/` directory. There are no runtime npm dependencies.

In a private terminal, from the extracted directory, replace the example HTTPS origin with the address of your reverse proxy. Omit any path and trailing slash.

```sh
node server.mjs init https://start.example.com
```

Save the one-time code directly in a password manager. The command creates `private.json` with a salted verifier and refuses to overwrite an existing file. Keep the configuration readable only by the service operator and service account. Keep it outside `public/` and version control. For an existing installation, keep its configuration when replacing the app files.

```sh
node server.mjs
```

For persistent widget access, point `DASHBOARD_SESSION_DIR` at a dedicated writable directory outside the public site, owned by the service account with mode 0700. Mount only this directory read-write. Use one server process per directory. It holds cookie fingerprints and absolute expiry times. Keep it out of backups so revoked sessions cannot be restored. Changing the admin code invalidates existing cookies.

The service listens on port 3008 by default. `PORT`, `DASHBOARD_CONFIG` and `DASHBOARD_PUBLIC` override the port and the configuration and asset paths. Serve the application at the root of a dedicated HTTPS origin. In a container, use a non-root account and read-only mounts for code and data. Recreate or restart the service after changing the configuration or site files. It reads the asset manifest and compresses the site once at startup.

### Reverse proxy

Terminate TLS at a trusted proxy, preserve the public Host header and replace `X-Forwarded-Proto` with the actual incoming scheme. The generated configuration enables `trustProxy`. Limit origin access to the proxy and any trusted local networks. Keep port 3008 off the public internet. Disable caching for `/api/*`. Forward request bodies, cookies and `Set-Cookie` unchanged. Do not log codes, cookies or request bodies.

| Check | Expected result |
| --- | --- |
| `GET /healthz` | `200` and `{"ok":true}` |
| `GET /api/session` from the configured HTTPS site before login | `200` with `unlocked: false` |
| `GET /api/dashboard` before login | `401` |
| Private API using the LAN address | `403` |
| Dashboard after a successful unlock | The picker adds private metrics and media cards. |
| Lock | A new dashboard data request requires another unlock. |

Each login issues an opaque Secure, HttpOnly, SameSite=Strict host cookie. Sessions live in the server process. Run a single instance per installation. Login attempts are rate limited. Protect the HTTPS origin and keep the code private.

## Choose sources

Add the relevant properties alongside `origin` and `verifier` in your private configuration. Preserve the generated verifier. Paths must be accessible inside the process or container. Missing sensors and services show an unavailable state.

| Configuration field | Purpose |
| --- | --- |
| `name` | Host name displayed on the status card |
| `networkStats` | Interface statistics directory containing `rx_bytes` and `tx_bytes` |
| `disks` | Array such as `[{"name":"Media","path":"/capacity/media"}]`. An empty directory on a mounted volume is sufficient for space readings. |
| `containers` | Read-only cgroup v2 directory containing `docker-<id>.scope` entries. No Docker socket is required. |
| `names` | Optional object mapping 12-character container ID prefixes to display names |
| `web` | Optional browser links under `plex`, `requests` and `fileflows`. Use trusted web addresses without credentials. |
| `manageRequests` | Defaults to `false`. Turning it on lets anyone with an unlocked dashboard approve or decline pending Seerr requests after confirmation. |
| `googleClientId`, `driveFile` | Optional public Web OAuth client ID and app data filename, useful when upgrading an older deployment |

CPU, memory, load and uptime come from `/proc`. Hardware readings use `/sys/class/hwmon` and optionally `nvidia-smi`. Mount only the paths the service needs. Component power readings do not measure wall power. Names may need updating when containers are replaced.

### Media integrations

Supply the following environment variables to the **server process**. Keep service credentials in their original configuration files, mounted read-only.

| Provider | Required inputs |
| --- | --- |
| Plex | `PLEX_URL` and `PLEX_PREFERENCES_PATH` pointing to a readable Plex `Preferences.xml` |
| Seerr | `SEERR_URL` and `SEERR_SETTINGS_PATH` pointing to the service’s `settings.json` |
| FileFlows | `FILEFLOWS_URL` for a compatible API or `FILEFLOWS_DATABASE` for read-only SQLite access to a compatible `LibraryFile` table. A configured database takes precedence. |

Use internal addresses reachable by the service. Browser links can use different public addresses. Plex artwork is served through the authenticated API. Seerr posters use TMDB artwork. A missing provider leaves the rest of the dashboard usable.

## Remembered Google sign-in

Google sign-in works independently of the private widget code. If you want to offer **Stay signed in for 30 days**, use a Google Web application OAuth client with the exact site origin registered. Enable the Drive API and, if you offer read-only calendar access, the Calendar API. Configure the public client ID in the static build or set `googleClientId` for the Node site.

Add `googleSessions` to the private configuration beside `verifier`. Replace the example values in a private editor. Keep this file outside the web root, public backups and Git.

```json
{
  "googleSessions": {
    "key": "<32 random bytes encoded as 64 lowercase hex characters>",
    "clients": {
      "https://start.example.com": {
        "id": "<Google Web client ID>",
        "secret": "<matching Google Web client secret>"
      }
    }
  }
}
```

For a second site running through Pages, add its bare HTTPS origin as another entry under `clients` with the client ID and secret used by that site. Restart the service. Only configured, matching sites offer remembered sign-in. Static-only installations can use short-lived access without the private configuration.

The [Google popup code flow](https://developers.google.com/identity/oauth2/web/guides/use-code-model) exchanges a one-time code at the server. A Secure, HttpOnly cookie stores the encrypted refresh grant for that origin, with a fixed 30-day limit. Keep the key stable across restarts. Replacing the key ends all remembered Google sessions. Users can sign out on each site or revoke Google permissions. If Google returns no refresh grant, the account panel reports temporary access.

## Optional Cloudflare Pages front end

The repository includes a [Pages Function](../functions/api/%5B%5Bpath%5D%5D.js) and [route configuration](../_routes.json). This lets a Pages start page use the existing Node API while keeping static assets at the edge. The static ZIP alone does not deploy the function.

Set two production environment variables on the Pages project.

| Variable | Example |
| --- | --- |
| `DASHBOARD_SITE` | `https://example.pages.dev` |
| `DASHBOARD_UPSTREAM` | `https://start.example.com` |

Use bare, distinct HTTPS origins. The upstream must match the service’s `origin`. The bridge allows only the configured site and specific API endpoints. It forwards the private widget cookie to widget routes and the separate Google session cookie to Google routes. It rejects other destinations. Unconfigured previews stay disconnected. See [Pages Functions routing](https://developers.cloudflare.com/pages/functions/routing/).

The two addresses have independent browser storage and cookies. Export and import a dashboard backup to transfer pages between them. On a new Google sign-in origin, register the exact address on the corresponding OAuth client.

## UPS monitoring

Set `"ups":{"host":"nut.internal","port":3493,"device":"ups"}` in the private dashboard configuration, using your NUT server and device name. Keep the NUT service on the private network. Only the dashboard server reads it. Unlock server widgets and search for UPS to add individual readings. The dashboard sends only LIST VAR and never controls the UPS.

### Service uptime

The optional **Service uptime** widget uses Uptime Kuma's SQLite data for a single-owner installation. Run `node /uptime.mjs` with Node 24 in a separate non-root container with networking disabled. Mount the collector script and Kuma data directory (`/kuma`) read-only. Only the collector needs database access. Use a dedicated output directory at `/uptime` writable by the collector and mounted read-only in the dashboard container. Use a shared group for reading the 0640 snapshot. Keep this directory outside the public site.

The collector replaces the snapshot every 15 seconds. The authenticated `/api/uptime` endpoint rejects snapshots older than one minute. The widget lists active monitors only. Stale or absent checks appear as Unknown. Down since uses the earliest retained consecutive failed heartbeat. Monitor labels are visible to anyone with private widget access, so keep sensitive information out of names.

### Private access with Google Drive

The optional link stores a random access key in a separate Drive app-data file. Treat this key as a credential. The server stores only its fingerprint and the fingerprints of sessions restored with it. Set \`DASHBOARD_SESSION_DIR\` to persist the link across restarts. The private key stays outside layout backups and exports. One Google link is active per private server. Saving a new link replaces the old one. Unlinking revokes sessions opened via Drive. A code-based login can replace a lost link, and changing the server code invalidates all links and sessions.
