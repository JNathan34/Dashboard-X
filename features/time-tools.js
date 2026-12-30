// The persisted timestamps are the source of truth. Ticks only refresh the
// display. An inactive tab can miss ticks without losing time.
import { notify } from './dialogs.js';

const pad = number => String(number).padStart(2,'0');
const alertWindow = 5*60*1000;
const tools = {timer:'Stopwatch',countdown:'Timer',alarm:'Alarm'};
const button = (type,action,icon,text,description) =>
  `<button type="button" class="one-button-${type}-${action}-btn" aria-label="${description}">
     <i aria-hidden="true" class="uil ${icon}"></i><span>${text}</span>
   </button>`;

function displayTime(milliseconds,precise=false) {
  const ms=Math.max(0,Number(milliseconds)||0);
  const seconds=precise ? Math.floor(ms/1000) : Math.ceil(ms/1000);
  const time=[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(pad).join(':');
  return precise ? time+'.'+pad(Math.floor(ms/10)%100) : time;
}

function buildControls(type) {
  const heading=`<header class="time-tool-header"><span class="one-button-${type}-title"></span></header>`;
  if (type==='alarm') return heading+`
    <div class="alarm-row">
      <input type="time" class="one-button-alarm-time-input" aria-label="Alarm time" required>
      <label class="one-button-alarm-enable">
        <input type="checkbox" role="switch" class="one-button-alarm-enable-input" aria-label="Enable daily alarm">
        <span class="one-button-alarm-enable-text"></span>
      </label>
    </div>
    <div class="one-button-alarm-status" role="status"></div>
    <div class="time-actions one-button-alarm-controls">
      ${button('alarm','test','uil-volume-up','Test sound','Test sound for this alarm')}
      ${button('alarm','stop','uil-bell-slash','Stop','Stop alarm')}
    </div>`;
  const stopwatch=type==='timer';
  const label=tools[type].toLowerCase();
  const picker=`
    <div class="one-button-countdown-picker" role="group" aria-label="Set timer duration">
      ${['Hours','Minutes','Seconds'].map((part,i)=>`
        <label class="one-button-countdown-stepper">
          <input class="one-button-countdown-step-value" inputmode="numeric" maxlength="2"
            autocomplete="off" aria-label="${part}" data-max="${i===0?99:59}" value="00">
          <span>${['hr','min','sec'][i]}</span>
        </label>`).join('<span aria-hidden="true">:</span>')}
    </div>
    <div class="time-presets" role="group" aria-label="Quick timer">
      ${[1,5,10,25].map(m=>`<button type="button" data-minutes="${m}">${m} min</button>`).join('')}
    </div>`;
  return heading+`
    <div class="one-button-${type}-display time-readout" role="timer" aria-live="off"></div>
    ${stopwatch?'':picker}
    <div class="time-actions one-button-${type}-controls">
      ${button(type,'start','uil-play','Start','Start '+label)}
      ${button(type,'reset','uil-refresh','Reset','Reset '+label)}
      ${stopwatch?'':button(type,'stop','uil-bell-slash','Stop','Stop timer alarm')}
    </div>`;
}

function elapsed(s) {
  const offset=s.running && s.startedAt>0 ? Math.max(0,Date.now()-s.startedAt) : 0;
  return Math.max(0,Number(s.elapsedMs)||0) + offset;
}
function remaining(s) {
  return Math.max(0,s.running ? (Number(s.endsAt)||0)-Date.now() : Number(s.remainingMs)||0);
}
function dayKey(now,time) {
  return [now.getFullYear(),pad(now.getMonth()+1),pad(now.getDate())].join('-')+' '+time;
}
function validTime(time) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(String(time));
}
function alarmAt(now,time) {
  const target = new Date(now);
  const [hour,minute] = time.split(':').map(Number);
  target.setHours(hour,minute,0,0);
  return target;
}

export function createTimeTools() {
  const active = new Map();
  const ringing = new Map();
  const tones = new Map();
  let audio;
  const alerts=document.getElementById('time-alerts');
  // Native dialogs make the rest of the document inert, including a Stop
  // button outside the dialog. Keep the live controls inside the top dialog.
  function placeAlerts() {
    const dialog=document.activeElement?.closest('dialog[open]') || [...document.querySelectorAll('dialog[open]')].at(-1);
    const parent=ringing.size && dialog || document.body;
    if (alerts.parentElement!==parent) parent.append(alerts);
  }
  const dialogs=new MutationObserver(placeAlerts);
  window.addEventListener('keydown',event=>{
    if (!ringing.size || event.key!=='Escape' || event.isComposing) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    for (const button of alerts.querySelectorAll('button')) button.click();
  },true);
  let locks;
  try {locks=navigator.locks;} catch { /* Restricted frames may deny Web Locks. */ }

  function enableAudio() {
    const Context=window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    try {
      audio ||= new Context();
      if (audio.state==='suspended') audio.resume().catch(()=>{});
    } catch { /* Visual alerts remain available. */ }
  }
  // A restored running alarm needs a user gesture to enable audio on a new page.
  function unlockOnGesture() {
    if (audio?.state==='running') return;
    if (ringing.size || [...active.values()].some(task=>task.alert)) enableAudio();
  }
  document.addEventListener('pointerdown',unlockOnGesture,{passive:true});
  document.addEventListener('keydown',unlockOnGesture);

  function silence(id) {
    const voice=tones.get(id);
    if (!voice) return;
    tones.delete(id);
    try {voice.osc.stop();} catch {}
    voice.gain.disconnect();
  }

  function beep(id,frequency=880) {
    if (!audio || audio.state!=='running') return false;
    silence(id);
    const osc=audio.createOscillator();
    const gain=audio.createGain();
    tones.set(id,{osc,gain});
    const start=audio.currentTime;
    osc.frequency.setValueAtTime(frequency,start);
    osc.connect(gain);
    gain.connect(audio.destination);
    for (let i=0;i<3;i++) {
      const at=start+i*.24;
      gain.gain.setValueAtTime(0,at);
      gain.gain.linearRampToValueAtTime(.115,at+.012);
      gain.gain.setValueAtTime(.115,at+.10);
      gain.gain.linearRampToValueAtTime(0,at+.15);
    }
    osc.onended=()=>{
      if (tones.get(id)?.osc===osc) tones.delete(id);
      gain.disconnect();
      osc.disconnect();
    };
    osc.start(start);
    osc.stop(start+.65);
    return true;
  }

  function unschedule(id) {
    clearTimeout(active.get(id)?.handle);
    active.delete(id);
  }
  function clearAlert(id) {
    const alert=ringing.get(id);
    if (!alert) return;
    clearInterval(alert.handle);
    alert.release?.();
    alert.row.remove();
    ringing.delete(id);
    if (!ringing.size) {
      dialogs.disconnect();
      placeAlerts();
    }
    silence(id);
  }
  function releaseTimeTool(id) {
    unschedule(id);
    clearAlert(id);
    silence(id);
  }
  function stopPatch(type,s) {
    const patch={ringing:false,ringStartedAt:0};
    if (type==='countdown') Object.assign(patch,{running:false,endsAt:0,remainingMs:s.durationMs});
    return patch;
  }
  function showAlert(editor,el,s) {
    const {id,widgetType:type}=el.dataset;
    if (ringing.has(id)) return;
    const row=document.createElement('div');
    const message=document.createElement('strong');
    message.textContent=(s.title||tools[type])+(type==='alarm'?' · '+s.time:' finished');
    const stop=document.createElement('button');
    stop.textContent='Stop';
    stop.type='button';
    stop.onclick=()=>editor.setWidgetSettings(id,stopPatch(type,s),type);
    row.append(message,stop);
    stop.title='Stop (Esc)';
    let focused;
    stop.addEventListener('focus',event=>{focused=event.relatedTarget;});
    stop.addEventListener('click',()=>{
      if (focused?.isConnected && !focused.closest('#time-alerts') && document.activeElement===document.body) focused.focus({preventScroll:true});
    });
    alerts.append(row);
    // All open copies show the Stop control. One audio-enabled tab owns
    // the sound, with another ready to take over if the first is closed.
    const alert={row,acquiring:false,release:null};
    const tone=()=>beep(id,type==='alarm'?880:1040);
    const play=()=>{
      if (!el.isConnected) return releaseTimeTool(id);
      if (Date.now()-s.ringStartedAt>=alertWindow) return stop.click();
      if (audio?.state!=='running') {alert.release?.();return;}
      if (alert.release || !locks) return tone();
      if (alert.acquiring) return;
      alert.acquiring=true;
      locks.request('dashboard-time-alert:'+id,{ifAvailable:true},lock=>{
        if (!lock || ringing.get(id)!==alert || audio.state!=='running') return;
        tone();
        return new Promise(resolve=>{
          alert.release=()=>{alert.release=null;resolve();};
        });
      }).catch(()=>{if (ringing.get(id)===alert) tone();}).finally(()=>{alert.acquiring=false;});
    };
    alert.handle=setInterval(play,2800);
    ringing.set(id,alert);
    if (ringing.size===1) dialogs.observe(document.body,{attributes:true,attributeFilter:['open'],subtree:true});
    placeAlerts();
    play();
  }
  window.addEventListener('pagehide',()=>{
    for (const alert of ringing.values()) alert.release?.();
  });
  function startPause(el,action,description) {
    const start=el.querySelector('[class$="-start-btn"]');
    start.setAttribute('aria-label',action+' '+description);
    start.querySelector('span').textContent=action;
    start.querySelector('i').className='uil '+(action==='Pause'?'uil-pause':'uil-play');
    return start;
  }

  function bind(editor,el,type) {
    const {id}=el.dataset;
    const read=()=>editor.getWidgetSettings(id,type);
    const save=patch=>editor.setWidgetSettings(id,patch,type);
    const on=(name,fn)=>el.querySelector('.one-button-'+type+'-'+name+'-btn').onclick=()=>{
      if (!editor.isEditMode) fn(read());
    };
    if (type==='timer') {
      on('start',s=>save(s.running ? {elapsedMs:elapsed(s),running:false,startedAt:0} : {running:true,startedAt:Date.now()}));
      on('reset',()=>save({elapsedMs:0,running:false,startedAt:0}));
      return;
    }
    on('stop',s=>save(stopPatch(type,s)));
    if (type==='alarm') {
      const time=el.querySelector('input[type=time]');
      time.onchange=()=>{
        if (!validTime(time.value)) {
          time.value=read().time || '07:00';
          notify('Enter an alarm time. The previous time was kept.');
          return;
        }
        save({time:time.value,ringing:false,ringStartedAt:0});
      };
      el.querySelector('[role=switch]').onchange=event=>{
        const enabled=event.target.checked;
        if (enabled) enableAudio();
        save({enabled,ringing:false,ringStartedAt:0});
      };
      on('test',async()=>{
        enableAudio();
        if (audio?.state==='suspended') await audio.resume().catch(()=>{});
        if (!beep(id)) notify('Sound unavailable. Check your browser’s audio permissions.');
      });
      return;
    }
    const setDuration=ms=>save({durationMs:ms,remainingMs:ms,running:false,endsAt:0,ringing:false,ringStartedAt:0});
    const inputs=[...el.querySelectorAll('.one-button-countdown-step-value')];
    const commitDuration=()=>{
      const seconds=inputs.reduce((sum,input)=>sum*60+Math.min(Number(input.dataset.max),Number(input.value)||0),0);
      setDuration(seconds*1000);
    };
    for (const input of inputs) {
      input.onfocus=()=>input.select();
      input.onclick=()=>input.select();
      input.oninput=()=>{
        input.value=input.value.replace(/\D/g,'').slice(0,2);
        commitDuration();
      };
      input.onblur=()=>{input.value=pad(Math.min(Number(input.dataset.max),Number(input.value)||0));};
      input.onkeydown=event=>{
        if (event.key==='Enter') return el.querySelector('.one-button-countdown-start-btn').click();
        if (!['ArrowUp','ArrowDown'].includes(event.key)) return;
        event.preventDefault();
        input.value=pad(Math.min(Number(input.dataset.max),Math.max(0,Number(input.value)+(event.key==='ArrowUp'?1:-1))));
        commitDuration();
        input.select();
      };
    }
    el.querySelectorAll('[data-minutes]').forEach(btn=>btn.onclick=()=>setDuration(Number(btn.dataset.minutes)*60000));
    on('start',s=>{
      const remain=remaining(s);
      if (s.running) save({remainingMs:remain,running:false,endsAt:0});
      else if (remain>0) {
        enableAudio();
        save({running:true,endsAt:Date.now()+remain});
      }
    });
    on('reset',s=>save(stopPatch(type,s)));
  }


  function ensureTimeTool(type,id) {
    let el=this.getWidgetById(id);
    if (el) return el;
    el=document.createElement('section');
    el.className='widget one-button-widget time-tool one-button-'+type+'-widget';
    el.dataset.widgetType=type;
    el.dataset.id=id;
    el.innerHTML=buildControls(type);
    el.append(this.buildResizeHandle('Resize '+tools[type]),this.buildSettingsHandle(tools[type]+' settings'));
    document.getElementById('apps').append(el);
    bind(this,el,type);
    return el;
  }

  function renderTimeTool(el,s) {
    const {id,widgetType:type}=el.dataset;
    unschedule(id);
    const alerting=s.ringing===true;
    if (!alerting) clearAlert(id);
    const save=patch=>this.setWidgetSettings(id,patch,type);
    el.style.setProperty('--time-scale',Math.max(.75,Math.min(1.6,Number(s.fontScale)||1)));
    el.querySelector('.time-tool-header span').textContent=s.title || tools[type];
    el.classList.toggle(type+'-ringing',alerting);
    this.applyWidgetAppearance(el,s);

    const schedule=(tick,delay)=>{
      const handle=setTimeout(()=>{
        if (el.isConnected) tick();
        else releaseTimeTool(id);
      },delay);
      active.set(id,{handle,alert:type!=='timer'});
    };
    const readout=el.querySelector('.time-readout');
    if (type==='timer') {
      startPause(el,s.running?'Pause':s.elapsedMs?'Resume':'Start','stopwatch');
      el.querySelector('.one-button-timer-reset-btn').disabled=!s.running && !s.elapsedMs;
      const tick=()=>{
        if (!document.hidden && el.getClientRects().length) readout.textContent=displayTime(elapsed(s),true);
        if (s.running) schedule(tick,document.hidden?1000:50);
      };
      readout.textContent=displayTime(elapsed(s),true);
      if (s.running) schedule(tick,50);
      return;
    }

    const stop=el.querySelector('.one-button-'+type+'-stop-btn');
    stop.hidden=!alerting;
    if (alerting) {
      // Never restart a stale alarm after opening a backup or a long-closed tab.
      const age=Date.now()-Number(s.ringStartedAt);
      if (!Number.isFinite(age) || age<0 || age>=alertWindow) return save(stopPatch(type,s));
      showAlert(this,el,s);
    }
    if (type==='alarm') {
      const time=el.querySelector('input[type=time]');
      const value=validTime(s.time)?s.time:'07:00';
      if (document.activeElement!==time) time.value=value;
      el.querySelector('[role=switch]').checked=!!s.enabled;
      el.querySelector('.one-button-alarm-enable-text').textContent=s.enabled?'On':'Off';
      el.querySelector('.one-button-alarm-test-btn').hidden=alerting;
      const status=el.querySelector('.one-button-alarm-status');
      if (alerting) {status.textContent='Ringing';return;}
      if (!s.enabled) {status.textContent='Daily alarm · Keep this tab open';return;}
      const tick=()=>{
        const now=new Date();
        const today=alarmAt(now,value);
        const key=dayKey(now,value);
        const age=now-today;
        if (age>=0 && age<60000 && s.lastFiredKey!==key) {
          save({ringing:true,lastFiredKey:key,ringStartedAt:today.getTime()});
          return;
        }
        const message=(age>=0?'Tomorrow':'Today')+' at '+value+' · Keep this tab open';
        if (status.textContent!==message) status.textContent=message;
        schedule(tick,age>=0 ? 30000 : Math.min(30000,Math.max(100,-age)));
      };
      tick();
      return;
    }

    // Editing replaces the original duration. Pausing preserves it for Reset.
    const running=s.running===true;
    const ms=remaining(s);
    const paused=!running && ms>0 && ms<s.durationMs;
    const start=startPause(el,running?'Pause':paused?'Resume':'Start','timer');
    start.hidden=alerting;
    start.disabled=!running && ms<=0;
    const reset=el.querySelector('.one-button-countdown-reset-btn');
    reset.hidden=alerting;
    reset.disabled=!running && ms===s.durationMs;
    const inputs=el.querySelectorAll('.one-button-countdown-step-value');
    const parts=displayTime(ms).split(':');
    el.querySelector('.one-button-countdown-picker').hidden=running||alerting;
    el.querySelector('.time-presets').hidden=running||alerting;
    readout.hidden=!running&&!alerting;
    el.classList.toggle('countdown-running',running);
    inputs.forEach((input,i)=>{
      if (input!==document.activeElement) input.value=parts[i];
    });
    if (alerting) {readout.textContent='Time’s up';return;}
    if (!running) return;
    const tick=()=>{
      const left=remaining(s);
      if (!left) {
        if (!s.endsAt || Date.now()-s.endsAt>=alertWindow) return save(stopPatch(type,s));
        save({running:false,remainingMs:0,ringing:true,ringStartedAt:s.endsAt,endsAt:0});
        return;
      }
      readout.textContent=displayTime(left);
      schedule(tick,(left % 1000 || 1000)+1);
    };
    tick();
  }

  return {
    ensureTimerWidget(id='widget-timer'){return ensureTimeTool.call(this,'timer',id);},
    ensureCountdownWidget(id='widget-countdown'){return ensureTimeTool.call(this,'countdown',id);},
    ensureAlarmWidget(id='widget-alarm'){return ensureTimeTool.call(this,'alarm',id);},
    renderTimeTool,releaseTimeTool,
  };
}
