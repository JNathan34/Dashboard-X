import {revealForecast,dismissDialog} from './dialogs.js';
import {localStorage} from './storage.js';
// A pinned location is device-local. Do not send coordinates to Drive or backups.
const key = 'dashboard_weather_city';
export function pinnedCity() {
  try {
    const city = JSON.parse(localStorage.getItem(key));
    if (typeof city?.name === 'string' && Number.isFinite(city.latitude) && Number.isFinite(city.longitude)) return city;
  } catch { /* A stale location should not interrupt startup. */ }
  return null;
}

export function chooseLocation({select,current,source}) {
  const dialog = document.createElement('dialog');
  dialog.className = 'dashboard-dialog';
  dialog.setAttribute('aria-label','Weather location');
  dialog.innerHTML = `
    <form>
      <div class="dialog-heading"><h2>Weather location</h2><button type="button" data-dismiss aria-label="Close"><i class="uil uil-times"></i></button></div>
      <label>City or town<input type="search" class="settings-input" required minlength="2" autofocus autocomplete="off" placeholder="Search for a place"></label>
      <div class="city-results" aria-live="polite"></div>
      <div class="dialog-actions">
        <button type="button" class="device-location"><i class="uil uil-location-point"></i> Use my location</button>
        <button class="primary">Search</button>
      </div>
      <button type="button" class="forget-weather" hidden>Remove saved location</button>
      <small>Open-Meteo provides the forecast. Your choice stays on this device.</small>
    </form>`;
  document.body.append(dialog);
  const input = dialog.querySelector('input');
  const results = dialog.querySelector('.city-results');
  let controller, timer;
  function clear() {
    clearTimeout(timer);
    controller?.abort();
    results.replaceChildren();
  }
  async function lookup() {
    clear();
    const query = input.value.trim();
    if (query.length < 2) return;
    controller = new AbortController();
    const {signal} = controller;
    results.textContent = 'Searching…';
    const timeout = setTimeout(() => {
      if (!signal.aborted) {
        controller.abort();
        results.textContent = 'Search timed out. Please try again.';
      }
    },10000);
    try {
      const response = await fetch('https://geocoding-api.open-meteo.com/v1/search?count=6&language=en&name='+encodeURIComponent(query), {signal});
      if (!response.ok) throw Error();
      const data = await response.json();
      if (signal.aborted) return;
      results.replaceChildren();
      for (const {name,admin1,country,latitude,longitude} of data.results || []) {
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = [...new Set([name,admin1,country].filter(Boolean))].join(', ');
        button.onclick = () => {
          if (!select({name,latitude,longitude})) {
            results.textContent = 'Could not save this location. Check browser storage.';
            return;
          }
          dismissDialog(dialog);
        };
        results.append(button);
      }
      if (!results.children.length) results.textContent = 'No places found. Try a nearby town.';
    } catch {
      if (!signal.aborted) results.textContent = 'City search is unavailable. Check your connection and try again.';
    } finally { clearTimeout(timeout); }
  }
  dialog.querySelector('form').onsubmit = e => { e.preventDefault(); lookup(); };
  input.oninput = () => { clear(); timer = setTimeout(lookup,350); };
  dialog.querySelector('.device-location').onclick = () => {
    dismissDialog(dialog);
    select('device');
  };
  const forget=dialog.querySelector('.forget-weather');
  forget.hidden=!current;
  forget.onclick=()=>{
    dismissDialog(dialog);
    select('off');
  };
  dialog.onclose = () => { clear(); dialog.remove(); };
  revealForecast(dialog,source);
}
