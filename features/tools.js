import {dateString, confirmAction, notify, toggleExpanded, definition} from './shared.js';

const units={
  Length:{km:1000,mi:1609.344,m:1,cm:.01,mm:.001,ft:.3048,in:.0254,yd:.9144},
  Mass:{kg:1,lb:.45359237,g:.001,oz:.028349523125,st:6.35029318},
  Temperature:{'°C':[1,0],'°F':[5/9,32],K:[1,273.15]},
  Speed:{mph:1.609344,'km/h':1,'m/s':3.6,kn:1.852},
  Volume:{litre:1,ml:.001,'UK pint':.56826125,'US pint':.473176473,'UK gal':4.54609,'US gal':3.785411784},
  Time:{min:60,h:3600,s:1,day:86400,week:604800,ms:.001},
  Data:{GB:1e9,GiB:2**30,MB:1e6,MiB:2**20,TB:1e12,TiB:2**40,KB:1e3,KiB:1024,byte:1,bit:.125}
};
export function convertAmount(value,kind,from,to) {
  if (!Object.hasOwn(units,kind)||!Number.isFinite(value)) return null;
  const unit=key=>Array.isArray(units[kind][key])?units[kind][key]:[units[kind][key],0];
  const [a,b]=unit(from),[c,d]=unit(to);
  const result=(value-b)*a/c+d;
  return Number.isFinite(result)?Number(result.toPrecision(12)):null;
}
const pad=number=>String(number).padStart(2,'0');
const format=value=>value.toLocaleString('en-GB',{maximumSignificantDigits:10});
const bounded=(value,min,max,base)=>Number.isFinite(Number(value))?Math.max(min,Math.min(max,Number(value))):base;
const append=(parent,tag,css='',text)=>{
  const item=document.createElement(tag);
  if (css) item.className=css;
  if (text!=null) item.textContent=text;
  parent.append(item);return item;
};
function button(parent,text,run,icon) {
  const btn=append(parent,'button','tool-btn');
  btn.type='button';
  btn.dataset.action=text;
  if (icon) {
    btn.setAttribute('aria-label',text);
    btn.title=text;
    append(btn,'i','uil '+icon).setAttribute('aria-hidden','true');
  } else btn.textContent=text;
  btn.onclick=run;
  return btn;
}
function select(host,value,keys,label,change) {
  const input=append(host,'select','tool-input');
  input.setAttribute('aria-label',label);
  keys.forEach(key=>input.add(new Option(key,key)));
  input.value=value;
  input.onchange=()=>change(input.value);
  return input;
}
const nums=value=>Number.isFinite(Number(value))?Number(value):0;
function converter({body,prefs,save,persist}) {
  const group=Object.hasOwn(units,prefs.category)?prefs.category:'Length';
  const list=Object.keys(units[group]);
  const from=list.includes(prefs.from)?prefs.from:list[0];
  const to=list.includes(prefs.to)?prefs.to:list[1];
  select(body,group,Object.keys(units),'Measurement',category=>save({category,from:Object.keys(units[category])[0],to:Object.keys(units[category])[1]}));
  const row=append(body,'div','unit-row');
  const amount=append(row,'input','tool-input');
  amount.type='number';amount.step='any';amount.value=prefs.amount;
  amount.setAttribute('aria-label','Amount');
  select(row,from,list,'Convert from',from=>save({from}));
  button(body,'Swap units',()=>save({from:to,to:from}),'uil-arrow-up-down');
  const lower=append(body,'div','unit-row');
  const output=append(lower,'output','unit-result');
  output.setAttribute('aria-label','Converted amount');
  select(lower,to,list,'Convert to',to=>save({to}));
  function update() {
    const answer=convertAmount(amount.valueAsNumber,group,from,to);
    output.textContent=answer==null?'–':format(answer);
    output.title=output.textContent;
  }
  amount.oninput=()=>{update();persist({amount:amount.value});};
  update();
}
function counter({tile,body,prefs,save,type}) {
  const value=nums(prefs.value);
  const step=bounded(prefs.step,.000001,1e12,1);
  const goal=type==='progress';
  const target=bounded(prefs.target,.000001,1e15,100);
  const top=append(body,'div','tally-value');
  const output=append(top,'output','',format(value));
  output.setAttribute('aria-label',goal?'Progress':'Total');
  if (goal) {
    append(top,'span','','/ '+format(target)+(prefs.unit?' '+prefs.unit:''));
    const bar=append(body,'progress');
    bar.max=target;bar.value=Math.max(value,0);bar.setAttribute('aria-label','Goal progress');
  }
  const controls=append(body,'div','tool-actions');
  const shift=dir=>save({value:Number((value+dir*step).toPrecision(13))});
  button(controls,'Subtract '+step,()=>shift(-1),'uil-minus');
  button(controls,'Set value',()=>{
    const dialog=document.createElement('dialog');
    dialog.className='dashboard-dialog';
    dialog.setAttribute('aria-label','Set value');
    dialog.innerHTML=`<form><label>Set value<input autofocus required step="any" type="number" class="settings-input"></label>
      <div class="dialog-actions"><button type="button" data-dismiss>Cancel</button><button class="primary">Save</button></div></form>`;
    document.body.append(dialog);
    const input=dialog.querySelector('input');input.value=String(value);
    dialog.onclose=()=>dialog.remove();
    dialog.querySelector('form').onsubmit=e=>{e.preventDefault();dialog.close();save({value:input.valueAsNumber});};
    dialog.showModal();input.select();
  },'uil-pencil');
  button(controls,'Add '+step,()=>shift(1),'uil-plus').classList.add('tool-primary');
  tile.classList.toggle('goal-reached',goal && value>=target);
}
function habit({body,prefs,save}) {
  const days=new Set(Array.isArray(prefs.days)?prefs.days.filter(v=>typeof v==='string'):[]);
  const now=new Date();
  const date=offset=>new Date(now.getFullYear(),now.getMonth(),now.getDate()+offset);
  const today=dateString(now);
  const complete=days.has(today);
  let length=0;
  while (days.has(dateString(date((complete?0:-1)-length)))) length++;
  const text=append(body,'div','habit-streak');
  append(text,'strong','',length);
  append(text,'span','',length===1?'day in a row':'days in a row');
  const line=append(body,'div','habit-week');
  function toggle(key) {
    if (days.has(key)) days.delete(key);
    else days.add(key);
    save({days:[...days].sort()});
  }
  for (let i=-6;i<=0;i++) {
    const day=date(i),key=dateString(day);
    const control=append(line,'button','habit-day');
    const label=day.toLocaleDateString('en-GB',{dateStyle:'long'});
    const weekday=day.toLocaleDateString('en-GB',{weekday:'short'});
    control.title=label;
    control.setAttribute('aria-description',label);
    control.setAttribute('aria-pressed',String(days.has(key)));
    control.dataset.action=key;
    append(control,'small','',weekday);
    const value=append(control,'span','',days.has(key)?'✓':day.getDate());
    if (days.has(key)) value.setAttribute('aria-hidden','true');
    control.onclick=()=>toggle(key);
  }
  button(body,complete?'Undo today':'Check in today',()=>toggle(today)).classList.toggle('tool-primary',!complete);
}
function clock({body,prefs,tools}) {
  let zone=typeof prefs.zone==='string' && prefs.zone?prefs.zone:'UTC';
  try {new Intl.DateTimeFormat('en-GB',{timeZone:zone});} catch {zone='UTC';}
  const use24=(prefs.hourFormat==='auto'?tools.settings.timeFormat:prefs.hourFormat)==='24';
  const time=new Intl.DateTimeFormat('en-GB',{timeZone:zone,hourCycle:use24?'h23':'h12',hour:'2-digit',minute:'2-digit',...(prefs.showSeconds?{second:'2-digit'}:{})});
  const date=new Intl.DateTimeFormat('en-GB',{timeZone:zone,weekday:'short',month:'short',day:'numeric'});
  const readout=append(body,'strong','tool-clock');
  const caption=append(body,'small');
  return ()=>{
    const now=new Date();
    readout.textContent=time.format(now).toUpperCase();
    caption.textContent=zone.split('/').at(-1).replaceAll('_',' ')+' · '+date.format(now);
  };
}
function countdown({tile,body,prefs,editor}) {
  const end=Date.parse(prefs.date);
  if (!Number.isFinite(end)) {
    button(body,'Choose a date',()=>editor.openWidgetSettingsPanel(tile));
    return;
  }
  const display=append(body,'strong','tool-clock');
  const caption=append(body,'small');
  return ()=>{
    const remaining=Math.max(0,Math.ceil((end-Date.now())/1000));
    const days=Math.floor(remaining/86400);
    display.textContent=days>0?days+'d '+Math.floor(remaining/3600)%24+'h '+Math.floor(remaining/60)%60+'m':
      remaining?[Math.floor(remaining/3600),Math.floor(remaining/60)%60,remaining%60].map(pad).join(':'):'Reached';
    caption.textContent=new Date(end).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'});
  };
}
function focus({body,prefs,save}) {
  const work=prefs.phase!=='break',running=prefs.running===true;
  const duration=bounded(work?prefs.focusMins:prefs.breakMins,1,180,work?25:5)*60000;
  const timeLeft=()=>running?Math.max(0,nums(prefs.endsAt)-Date.now()):prefs.remaining==null?duration:Math.max(0,nums(prefs.remaining));
  const view=append(body,'div','focus-ring');
  append(view,'small','',work?'Focus':'Break');
  const time=append(view,'strong','tool-clock');
  const rounds=nums(prefs.rounds);
  append(body,'small','',rounds+(rounds===1?' session completed':' sessions completed'));
  const controls=append(body,'div','tool-actions');
  function next(complete) {
    save({phase:work?'break':'work',running:false,remaining:null,endsAt:0,rounds:nums(prefs.rounds)+(complete && work?1:0)});
  }
  button(controls,'Reset',()=>save({running:false,remaining:null,endsAt:0}),'uil-redo');
  button(controls,running?'Pause':prefs.remaining==null?'Start':'Resume',()=>{
    if (running) save({running:false,remaining:timeLeft(),endsAt:0});
    else save({running:true,endsAt:Date.now()+timeLeft()});
  }).classList.add('tool-primary');
  button(controls,work?'Take a break':'Back to focus',()=>next(false),'uil-skip-forward');
  return ()=>{
    const left=timeLeft(),seconds=Math.ceil(left/1000);
    if (running && left<=0) {
      next(true);notify(work?'Focus session complete. Time for a break.':'Break complete. Ready to focus.');
      return;
    }
    time.textContent=pad(Math.floor(seconds/60))+':'+pad(seconds%60);
    view.style.setProperty('--progress',Math.max(0,100-left/duration*100)+'%');
  };
}

function navigation({body,prefs,editor,type,tile}) {
  const space=editor.launcher.workspace;
  const page=space.data.pages.find(page=>page.id===prefs.page);
  const isPageLink=type==='page-link';
  const opensTools=type.endsWith('-launcher');
  const [key,name,icon]=definition(type);
  const caption=prefs.title||(isPageLink?(page?.name||'Choose page'):name.replace(/^Open /,''));
  const action=button(body,caption,()=>{
    if (opensTools) editor.cards.launch(key.split('-')[0],action);
    else if (isPageLink && !page) editor.openWidgetSettingsPanel(tile);
    else if (space.data.pages.length<2) space.open('newPage');
    else if (isPageLink) space.go(page.id);
    else space.adjacent(key==='page-next'?1:-1);
  },icon);
  action.classList.add('tool-launch');
  append(action,'span','',caption);
}
function links({body,prefs,save,tools}) {
  const list=Array.isArray(prefs.links)?prefs.links.filter(item=>item && typeof item.name==='string' && tools.normalizeDashboardUrl(item.url)):[];
  function edit(index=-1) {
    const dialog=document.createElement('dialog');
    dialog.className='dashboard-dialog';
    dialog.setAttribute('aria-label','Edit collection');
    dialog.innerHTML=`<form>
      <label>Link name<input autofocus required maxlength="100" class="settings-input" name="label"></label>
      <label>Address<input required inputmode="url" autocapitalize="none" class="settings-input" name="url" placeholder="example.com"></label>
      <div class="dialog-actions"><button type="button" data-dismiss>Cancel</button><button class="primary">Save</button></div>
    </form>`;
    document.body.append(dialog);
    const form=dialog.querySelector('form');
    const fields=form.elements;
    fields.label.value=list[index]?.name||'';
    fields.url.value=list[index]?.url||'';
    fields.url.oninput=()=>fields.url.setCustomValidity('');
    fields.label.oninput=()=>fields.label.setCustomValidity('');
    dialog.onclose=()=>dialog.remove();
    form.onsubmit=e=>{
      e.preventDefault();
      const url=tools.normalizeDashboardUrl(fields.url.value),name=fields.label.value.trim();
      if (!url) fields.url.setCustomValidity('Enter a valid website address.');
      if (!name) fields.label.setCustomValidity('Name this link.');
      if (!form.reportValidity()) return;
      list[index<0?list.length:index]={name,url};
      dialog.close();
      save({links:list});
    };
    dialog.showModal();
  }
  for (const [i,item] of list.entries()) {
    const row=append(body,'div','tool-link-row');
    const link=append(row,'a','tool-url',item.name);
    link.href=tools.normalizeDashboardUrl(item.url);link.rel='noopener noreferrer';
    link.target=tools.linkTarget();link.dataset.target='';
    button(row,'Edit '+item.name,()=>edit(i),'uil-edit');
    button(row,'Remove '+item.name,async()=>{
      if (await confirmAction('Remove link?',item.name,'Remove',{danger:true})) save({links:list.filter((_,j)=>j!==i)});
    },'uil-times');
  }
  button(body,'Add link',()=>edit());
}

function agenda({body,prefs,tools,editor,tile}) {
  const calendar=tools.calendar;
  const now=new Date(),after=new Date(now.getFullYear(),now.getMonth(),now.getDate()+bounded(prefs.range,1,90,14));
  const startOf=event=>calendar.eventDate(event.start.dateTime||event.start.date);
  const open=day=>{
    if (tile.classList.contains('fullscreen')) toggleExpanded();
    editor.cards.launch('calendar',tile);
    calendar.currentDate=day;
    calendar.selectDate(day);
    calendar.fetchEvents();
  };
  const entries=calendar.combinedEvents(false,calendar.agendaItems).filter(item=>{
    const end=calendar.eventDate(item.end.dateTime||item.end.date);
    return !item.done && startOf(item)<after && end>now;
  });
  for (const event of entries) {
    const row=append(body,'div','agenda-row');
    if (event.taskWidget) {
      const checkbox=append(row,'input');
      checkbox.type='checkbox';
      checkbox.dataset.taskWidget=event.taskWidget;
      checkbox.dataset.taskId=event.taskId;
      checkbox.setAttribute('aria-label','Complete '+event.summary);
    } else append(row,'i','uil uil-calendar-alt').setAttribute('aria-hidden','true');
    const start=startOf(event);
    const detail=append(row,'button','agenda-item');
    detail.type='button';
    detail.onclick=()=>open(start);
    append(detail,'strong','',event.summary||'Untitled event');
    const stamp=dateString(now)===dateString(start)?'Today':start.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
    append(detail,'small','',[stamp,event.start.dateTime?start.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}):'All day',event.location||event.listTitle].filter(Boolean).join(' · '));
  }
  if (calendar.agendaError) append(body,'small','','Google Calendar could not refresh.');
  if (!entries.length) append(body,'span','tool-empty','No upcoming plans');
  button(body,'Open calendar',()=>open(new Date()));
}
const functions={world:clock,countdate:countdown,progress:counter,counter,converter,habit,focus,links,agenda};

export function attachTool(tile,editor,tools) {
  const {id,widgetType:type}=tile.dataset;
  const body=tile.querySelector('.tool-content');
  let interval,midnight,nav;
  const run=functions[type]||navigation;
  function today() {
    const now=new Date();
    return new Date(now.getFullYear(),now.getMonth(),now.getDate()+1)-now+100;
  }
  function render() {
    cleanup();
    if (!tile.isConnected) return;
    const prefs=editor.getWidgetSettings(id,type);
    const save=patch=>editor.setWidgetSettings(id,patch,type);
    const persist=patch=>{
      editor.widgetSettingsById[id]={...editor.getWidgetSettings(id,type),...patch};
      editor.saveWidgetSettings();
    };
    const current=body.contains(document.activeElement)?document.activeElement.dataset.action:null;
    const scroll=body.scrollTop;
    body.replaceChildren();
    const tick=run({tile,editor,body,prefs,tools,type,save,persist});
    if (tick) {
      if (type!=='focus'||prefs.running) interval=setInterval(()=>{
        if (type==='focus'||(!document.hidden && tile.offsetWidth)) tick();
      },1000);
      tick();
    }
    if (['habit','agenda'].includes(type)) midnight=setTimeout(render,today());
    if (current) [...body.querySelectorAll('[data-action]')].find(item=>item.dataset.action===current)?.focus({preventScroll:true});
    body.scrollTop=scroll;
  }
  function cleanup() {
    clearInterval(interval);clearTimeout(midnight);
  }
  tile.releaseTool=cleanup;
  tile.refreshTool=render;
  if (run===navigation) {
    tile.classList.add('navigation-tile');
    tile.syncTool=()=>{
      const next=JSON.stringify(editor.launcher.workspace.data.pages);
      if (nav!==next) {nav=next;render();}
    };
  }
  render();
  if (type==='agenda') tools.calendar.syncAgenda?.();
}
