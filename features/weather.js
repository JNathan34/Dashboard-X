import {localStorage,writeTransaction} from './storage.js';
import { pinnedCity, chooseLocation } from './location.js';
import { readWeatherCache, writeWeatherCache, clearWeatherCache } from './browser-cache.js';
import { notify,revealForecast,dismissDialog } from './dialogs.js';

const refreshAfter = 15*60*1000;
const modeKey = 'dashboard_weather_mode';
const cityKey = 'dashboard_weather_city';
const isNumber = Number.isFinite;
const number = (value,unit='') => isNumber(value) ? Math.round(value)+unit : '–';
const percent = value => number(value,'%');
const temperature = (value,unit) => {
  if (!isNumber(value)) return '–';
  return unit==='f' ? number(value*1.8+32,'°F') : number(value,'°C');
};
const weekday = new Intl.DateTimeFormat('en-GB',{weekday:'short',timeZone:'UTC'});
const shortTime = new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit'});
const timeLabel = (iso,format) => {
  const match=/T([01]\d|2[0-3]):([0-5]\d)/.exec(iso);
  if (!match) return '–';
  const [,hh,mm]=match;
  if (format==='24') return hh+':'+mm;
  return (Number(hh)%12||12)+':'+mm+(Number(hh)<12?' am':' pm');
};

function condition(code, isDay) {
  // WMO weather interpretation codes
  if ([0, 1].includes(code)) return { icon: isDay ? 'uil-sun' : 'uil-moon', description: 'Clear sky', color: isDay ? '#ffb74d' : '#90a4ae' };
  if ([2].includes(code)) return { icon: isDay ? 'uil-cloud-sun' : 'uil-cloud-moon', description: 'Partly cloudy', color: isDay ? '#ffd54f' : '#b0bec5' };
  if ([3].includes(code)) return { icon: 'uil-cloud', description: 'Overcast', color: '#b0bec5' };
  if ([45, 48].includes(code)) return { icon: 'uil-cloud-wind', description: 'Fog', color: '#78909c' };
  if ([51, 53, 55, 56, 57].includes(code)) return { icon: 'uil-cloud-showers', description: 'Drizzle', color: '#4fc3f7' };
  if ([61, 63, 65, 66, 67].includes(code)) return { icon: 'uil-cloud-showers-heavy', description: 'Rain', color: '#29b6f6' };
  if ([71, 73, 75, 77].includes(code)) return { icon: 'uil-snowflake', description: 'Snow', color: '#e1f5fe' };
  if ([80, 81, 82].includes(code)) return { icon: 'uil-cloud-rain', description: 'Rain showers', color: '#4fc3f7' };
  if ([85, 86].includes(code)) return { icon: 'uil-snowflake-alt', description: 'Snow showers', color: '#e1f5fe' };
  if ([95, 96, 99].includes(code)) return { icon: 'uil-thunderstorm', description: 'Thunderstorm', color: '#ba68c8' };
  return { icon: 'uil-question-circle', description: 'Unknown', color: '#ffffff' };
}


// All ISO timestamps in a forecast use the selected place's local time. Compare
// those strings directly, without applying the browser's geographic time zone.
function forecast(data,unit,format) {
  const current=data.current_weather;
  const hourly=data.hourly || {};
  const daily=data.daily || {};
  const times=Array.isArray(hourly.time)?hourly.time:[];
  const days=Array.isArray(daily.time)?daily.time:[];
  const localNow=typeof current.time==='string' ? current.time :
    new Date(Date.now()+(Number(data.utc_offset_seconds)||0)*1000).toISOString().slice(0,16);
  const next=times.findIndex(time=>time>localNow);
  const index=next<0 ? Math.max(0,times.length-1) : Math.max(0,next-1);
  const dayIndex=Math.max(0,days.indexOf(localNow.slice(0,10)));
  const temp=value=>temperature(value,unit);
  const wind=unit==='f' ? number(isNumber(current.windspeed)?current.windspeed*.621371:null,' mph') : number(current.windspeed,' km/h');
  const humidity=percent(hourly.relative_humidity_2m?.[index] ?? hourly.relativehumidity_2m?.[index]);
  const feels=temp(hourly.apparent_temperature?.[index]);
  const rain=percent(hourly.precipitation_probability?.[index]);
  const metric=(icon,label,value)=>`<div><i class="uil ${icon}" aria-hidden="true"></i><span>${label}</span><b>${value}</b></div>`;
  const icon=({icon,description,color})=>`<i class="uil ${icon}" style="color:${color}" title="${description}" aria-hidden="true"></i>`;
  const conditionNow=condition(current.weathercode,current.is_day!==0);
  const primary=`<div class="forecast-now">${icon(conditionNow)}<div>
      <strong class="weather-temp">${temp(current.temperature)}</strong>
      <span class="weather-desc">${conditionNow.description}</span>
      ${feels==='–'?'':`<span class="weather-feels">Feels like ${feels}</span>`}
    </div></div>`;
  const stats=`<div class="forecast-stats">${metric('uil-cloud-rain','Rain',rain)}
    ${metric('uil-wind','Wind',wind)}${metric('uil-droplets','Humidity',humidity)}</div>`;
  const hours=times.slice(index,index+24).map((time,offset)=>{
    const i=index+offset;
    const detail=condition(hourly.weather_code?.[i] ?? hourly.weathercode?.[i],hourly.is_day?.[i]!==0);
    return `<div class="hour-card">
      <span>${timeLabel(time,format)}</span>${icon(detail)}<b>${temp(hourly.temperature_2m?.[i])}</b>
      <small>${percent(hourly.precipitation_probability?.[i])}</small></div>`;
  }).join('');
  const weekly=days.slice(dayIndex,dayIndex+7).map((date,offset)=>{
    const i=dayIndex+offset;
    const timestamp=Date.parse(date+'T12:00:00Z');
    const name=offset===0?'Today':isNumber(timestamp)?weekday.format(timestamp):'–';
    const detail=condition(daily.weather_code?.[i] ?? daily.weathercode?.[i],true);
    return `<div class="forecast-day"><span>${name}</span>${icon(detail)}
      <small>${percent(daily.precipitation_probability_max?.[i])}</small>
      <b>${temp(daily.temperature_2m_max?.[i])}</b><span>${temp(daily.temperature_2m_min?.[i])}</span></div>`;
  }).join('');
  const additional=[
    ['uil-sunrise','Sunrise',timeLabel(daily.sunrise?.[dayIndex],format)],
    ['uil-sunset','Sunset',timeLabel(daily.sunset?.[dayIndex],format)],
    ['uil-sun','UV index',number(hourly.uv_index?.[index])],
    ['uil-gauge','Pressure',number(hourly.surface_pressure?.[index],' hPa')],
    ['uil-eye','Visibility',number(isNumber(hourly.visibility?.[index])?hourly.visibility[index]/1000:null,' km')],
    ['uil-thermometer','Feels like',feels],
  ].map(values=>metric(...values)).join('');
  return {
    primary,stats,additional,
    hourly:hours?`<div class="hour-strip">${hours}</div>`:'',
    forecast:weekly?`<div class="day-list">${weekly}</div>`:'',
  };
}

function normalizedForecast(response) {
  if (response?.current) {
    const c=response.current;
    response.current_weather={time:c.time,temperature:c.temperature_2m,weathercode:c.weather_code,
      windspeed:c.wind_speed_10m,is_day:c.is_day};
  }
  const current=response?.current_weather;
  if (!isNumber(current?.temperature) || !isNumber(current?.weathercode)) throw Error('Incomplete forecast');
  return response;
}
async function fetchForecast({latitude,longitude},signal) {
  const query=new URLSearchParams({
    latitude,longitude,timezone:'auto',
    current:'temperature_2m,wind_speed_10m,is_day,weather_code',
    hourly:'temperature_2m,weather_code,is_day,relative_humidity_2m,apparent_temperature,precipitation_probability,uv_index,surface_pressure,visibility',
    daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset',
  });
  const response=await fetch('https://api.open-meteo.com/v1/forecast?'+query,{signal});
  if (!response.ok) throw Error('Weather unavailable');
  return normalizedForecast(await response.json());
}

function locateDevice() {
  return new Promise((resolve,reject)=>{
    if (!navigator.geolocation) return reject(Error('Location unavailable'));
    const timeout=setTimeout(()=>reject(Error('Location timed out')),12000);
    navigator.geolocation.getCurrentPosition(
      position=>{
        clearTimeout(timeout);
        const {latitude,longitude}=position.coords;
        // A forecast doesn't need the exact position returned by GPS.
        resolve({latitude:+latitude.toFixed(2),longitude:+longitude.toFixed(2)});
      },error=>{clearTimeout(timeout);reject(error);},
      {timeout:10000,maximumAge:0}
    );
  });
}

function matches(cached,city) {
  if (!cached) return false;
  if (!city) return !cached.source?.name;
  if (cached.source) return cached.source.latitude===city.latitude && cached.source.longitude===city.longitude;
  // Also read older cache entries, which only stored the forecast grid point.
  return Math.abs(city.latitude-cached.data.latitude)<.1 && Math.abs(city.longitude-cached.data.longitude)<.1;
}


// Keep all 24 hours reachable with a mouse, a keyboard or a swipe.
function addHourControls(strip,heading) {
  const bar=document.createElement('div');
  bar.className='hour-controls';
  for (const direction of [-1,1]) {
    const next=direction>0;
    const button=document.createElement('button');
    button.type='button';
    button.setAttribute('aria-label',next?'Later hours':'Earlier hours');
    button.innerHTML=next?'<i class="uil uil-angle-right"></i>':'<i class="uil uil-angle-left"></i>';
    button.onclick=event=>{
      event.stopPropagation();
      const reduce=document.body.classList.contains('reduce-motion') || matchMedia('(prefers-reduced-motion:reduce)').matches;
      strip.scrollBy({left:direction*strip.clientWidth*.84,behavior:reduce?'instant':'smooth'});
    };
    bar.append(button);
  }
  heading.append(bar);
  const sync=()=>{
    bar.firstElementChild.disabled=strip.scrollLeft<=1;
    bar.lastElementChild.disabled=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2;
  };
  strip.addEventListener('scroll',sync,{passive:true});
  const observer=new ResizeObserver(sync);
  observer.observe(strip);
  sync();
  // The strip is replaced when the widget is reconfigured or weather refreshes.
  strip.stopWatching=()=>observer.disconnect();
}

export function createWeather(editor,getTimeFormat) {
  let cached, request=0, pending, panel, panelWidget;
  let status='', loading=false, lastAttempt=0;
  const widgets=()=>editor.getWidgetsByType('weather');
  const settings=el=>editor.getWidgetSettings(el.dataset.id,'weather');
  // An explicit city or an opt-out wins. Permission stays with the browser.
  const locationEnabled=()=>pinnedCity() || localStorage.getItem(modeKey)!=='off';
  const place=()=>pinnedCity()?.name || 'Current location';
  const saved=()=>cached ? 'Saved weather from '+shortTime.format(cached.savedAt) : '';
  function renderWidget(el) {
    const info=el.querySelector('.weather-info');
    const error=el.querySelector('.weather-error');
    info.querySelector('.hour-strip')?.stopWatching?.();
    el.setAttribute('aria-busy',String(loading));
    error.textContent=status;
    el.removeAttribute('data-place');
    if (!cached) {
      el.setAttribute('aria-label',loading?'Loading weather':(status || 'Choose weather location'));
      const blocked=status.startsWith('Location blocked');
      const setupText=blocked?'Choose a city':locationEnabled() && !pinnedCity()?'Use my location':'Choose location';
      info.innerHTML=loading ? '<span class="weather-loading"><i class="uil uil-cloud-sun"></i> Local weather…</span>' : `
        <div class="weather-setup"><i class="uil uil-cloud-sun"></i><strong>Weather</strong>
          <span><i class="uil uil-location-point"></i> ${setupText}</span></div>`;
      if (!loading && status && !blocked && locationEnabled()) {
        const retry=document.createElement('button');
        retry.type='button';
        retry.className='retry-forecast';
        retry.textContent='Retry';
        retry.onclick=event=>{event.stopPropagation();refresh(true);};
        error.append(retry);
      }
      return;
    }
    const prefs=settings(el);
    const contents=forecast(cached.data,prefs.temperatureUnit,getTimeFormat());
    const name=place();
    const summary=prefs.view!=='hourly' && prefs.view!=='forecast';
    const extra=summary?'':prefs.view==='forecast' && contents.forecast?contents.primary+contents.forecast:contents[prefs.view];
    el.setAttribute('aria-label','Open weather for '+name+', '+temperature(cached.data.current_weather.temperature,prefs.temperatureUnit));
    el.dataset.place=name;
    const old=info.querySelector('.hour-strip,.day-list');
    const top=old?.scrollTop || 0, left=old?.scrollLeft || 0;
    info.innerHTML='<div class="forecast-heading"></div>'+(summary ? contents.primary+contents.stats :
      extra || '<div class="forecast-missing">Detailed forecast unavailable</div>');
    const heading=info.querySelector('.forecast-heading');
    heading.textContent=name;
    if (prefs.view==='hourly') {
      heading.textContent+=' · '+temperature(cached.data.current_weather.temperature,prefs.temperatureUnit);
      const strip=info.querySelector('.hour-strip');
      if (strip) addHourControls(strip,heading);
    }
    const list=info.querySelector('.hour-strip,.day-list');
    if (list) {
      list.scrollTop=top;
      list.scrollLeft=left;
      list.tabIndex=0;
      list.setAttribute('role','group');
      list.setAttribute('aria-label',prefs.view==='hourly'?'Hourly weather':'Seven-day forecast');
    }
  }

  function renderPanel() {
    if (!panel || !cached) return;
    const unit=settings(panelWidget).temperatureUnit;
    const model=forecast(cached.data,unit,getTimeFormat());
    panel.querySelector('h2').textContent=place();
    const updated=loading?'Updating…':(status || 'Updated '+shortTime.format(cached.savedAt));
    panel.querySelector('.weather-updated').textContent=updated;
    panel.querySelector('#refresh-weather').disabled=loading;
    const content=panel.querySelector('#weather-details-content');
    const oldStrip=content.querySelector('.hour-strip');
    const oldHour=oldStrip?.scrollLeft || 0;
    oldStrip?.stopWatching?.();
    content.innerHTML=`<section class="forecast-overview">${model.primary}${model.stats}</section>
      ${model.hourly?`<section><h3>Hourly forecast</h3>${model.hourly}</section>`:''}
      ${model.forecast?`<section><h3>This week</h3>${model.forecast}</section>`:''}
      ${model.hourly?`<section><h3>More details</h3><div class="forecast-stats">${model.additional}</div></section>`:''}
      <p class="weather-source">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a></p>`;
    const strip=content.querySelector('.hour-strip');
    if (strip) {
      strip.tabIndex=0;
      strip.setAttribute('role','group');
      strip.setAttribute('aria-label','Hourly forecast');
      strip.scrollLeft=oldHour;
      addHourControls(strip,strip.previousElementSibling);
    }
  }
  function render() {
    widgets().forEach(renderWidget);
    if (panel?.open) renderPanel();
  }
  function choose(source) {
    chooseLocation({source,
      current:!!(cached || locationEnabled()),
      select:city=>{
        if (city==='off') {
          forget().catch(()=>notify('Could not remove this location. Check browser storage.'));
          return true;
        }
        if (city==='device') {
          refresh(true,true);
          return true;
        }
        try {
          writeTransaction(localStorage,[[modeKey,null],[cityKey,JSON.stringify(city)]]);
        } catch {return false;}
        refresh(true);
        return true;
      },
    });
  }
  function open(el) {
    if (!cached) return choose(el);
    panelWidget=el;
    if (!panel) {
      panel=document.createElement('dialog');
      panel.id='weather-panel';
      panel.setAttribute('aria-label','Weather forecast');
      panel.innerHTML=`<header class="forecast-header">
        <div><h2></h2><span class="weather-updated" role="status"></span></div>
        <button id="refresh-weather" type="button" aria-label="Refresh forecast"><i class="uil uil-refresh"></i></button>
        <button id="weather-close-btn" type="button" data-dismiss aria-label="Close forecast"><i class="uil uil-times"></i></button>
      </header>
      <button id="change-location" type="button"><i class="uil uil-location-point"></i> Change location</button>
      <div id="weather-details-content"></div>`;
      document.body.append(panel);
      panel.querySelector('#change-location').onclick=()=>dismissDialog(panel,()=>choose(panelWidget));
      panel.querySelector('#refresh-weather').onclick=()=>refresh(true);
    }
    renderPanel();
    panel.scrollTop=0;
    revealForecast(panel,el);
  }


  let locationTimer;
  function discardForecast() {
    ++request;
    clearTimeout(locationTimer);
    pending?.abort();
    if (panel) {
      panel.querySelector('.hour-strip')?.stopWatching?.();
      if (panel.open) panel.close();
      panel.remove();
      panel=panelWidget=null;
    }
    cached=null;
    loading=false;
    status='';
    lastAttempt=0;
    render();
  }

  async function forget() {
    writeTransaction(localStorage,[[cityKey,null],[modeKey,'off']]);
    discardForecast();
    await clearWeatherCache();
  }

  // Another tab can remove or replace this location during a refresh.
  // Cancel the old request before its response can put the city back.
  window.addEventListener('storage',event=>{
    if (event.storageArea!==localStorage || ![null,cityKey,modeKey].includes(event.key)) return;
    discardForecast();
    if (!document.hidden && locationEnabled()) {
      locationTimer=setTimeout(()=>refresh(),80);
    }
  });

  async function refresh(force=false,useDevice=false) {
    if (!widgets().length || (!force && loading)) return;
    const generation=++request;
    pending?.abort();
    const city=useDevice?null:pinnedCity();
    const device=useDevice || (!city && localStorage.getItem(modeKey)!=='off');
    const off=!city && !device && localStorage.getItem(modeKey)==='off';
    const checkDevice=device && !lastAttempt;
    lastAttempt=Date.now();
    if (cached && Date.now()-cached.savedAt>24*60*60*1000) {
      cached=null;
      if (panel?.open) panel.close();
    }
    const entry=cached || (!off && await readWeatherCache());
    if (generation!==request) return;
    if (!useDevice) {
      const fromMemory=!!cached;
      cached=!off && matches(entry,city)?entry:null;
      status=fromMemory && cached && Date.now()-cached.savedAt<refreshAfter ? status : saved();
    }
    loading=false;
    const fresh=!force && cached && Date.now()-cached.savedAt<refreshAfter;
    if ((!city && !device) || (fresh && !checkDevice)) {
      return render();
    }
    // A new tab can open after a journey or after location permission was
    // revoked. Keep the old reading out of the card until the device replies.
    const unverified=checkDevice && !useDevice ? cached : null;
    if (unverified) cached=null;
    loading=true;
    render();
    const controller=new AbortController();
    pending=controller;
    let coords,timeout;
    try {
      coords=city || await locateDevice();
      if (generation!==request) return;
      if (unverified) cached=unverified;
      if (device && !useDevice && cached && !matches(cached,coords)) {
        // Even a failed network request must not bring back the weather
        // for a previous location under the current location label.
        cached=null;
        status='';
        panel?.close();
        clearWeatherCache().catch(()=>{});
        render();
      }
      if (fresh && checkDevice && cached) {
        status='';
        return;
      }
      if (useDevice) {
        writeTransaction(localStorage,[[cityKey,null],[modeKey,'device']]);
        cached=null;
        status='';
        render();
      }
      timeout=setTimeout(()=>controller.abort(),15000);
      const data=await fetchForecast(coords,controller.signal);
      if (generation!==request) return;
      const source=city || {device:true,...coords};
      // A reload as soon as the temperature appears can abort an in-flight
      // IndexedDB write in WebKit. Allow the transaction to finish first.
      // A stalled or disabled cache must never keep a forecast off screen.
      clearTimeout(timeout);
      await Promise.race([
        writeWeatherCache(data,source).catch(()=>{}),
        new Promise(resolve=>{timeout=setTimeout(resolve,500);})
      ]);
      if (generation!==request) return;
      cached={data,source,savedAt:Date.now()};
      status='';
    } catch (error) {
      if (generation!==request) return;
      if (!coords && unverified) cached=unverified;
      const reason=coords?'Forecast unavailable':error?.code===1?'Location blocked. Choose a city.':'Location unavailable. Choose a city.';
      if (error?.code===1 && !coords && cached && !cached.source?.name && !pinnedCity()) {
        cached=null;
        panel?.close();
        clearWeatherCache().catch(()=>{});
      }
      status=cached ? saved()+' · Refresh unavailable' : reason;
      if (useDevice && !coords && cached) notify(reason);
    } finally {
      clearTimeout(timeout);
      if (generation===request) {
        loading=false;
        pending=null;
        render();
      }
    }
  }

  function refreshIfDue() {
    if (document.hidden || loading || !widgets().length) return;
    if (Date.now()-lastAttempt>=refreshAfter) refresh(true);
  }
  document.addEventListener('visibilitychange',refreshIfDue);
  window.addEventListener('online',()=>{
    if (status && !loading && locationEnabled()) refresh(true);
  });
  setInterval(refreshIfDue,60000);
  return {open,render,renderWidget,refresh,forget};
}
