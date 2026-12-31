import {toolGroups} from './cards.js';
import {gridNeighbour} from './grid.js';

// [widget type, label, symbol, description, alternative search terms]
const baseGroups=[
  ['Plan & create',[
    ['notes','Notes','uil-notes','Write and format notes','memo notebook'],
    ['todo','To-do list','uil-check-square','Track tasks and due dates','checklist reminders'],
    ['calendar','Calendar','uil-calendar-alt','See your events and tasks','agenda schedule Google'],
    ['ai','AI chat','uil-robot','Chat with your chosen provider','assistant conversation claude openai gemini ollama'],
    ['image','Photos','uil-image','Show an album or slideshow','image picture gallery photo'],
    ['text','Text','uil-align-center','Display a short message','label quote'],
  ]],
  ['Weather & tools',[
    ['weather','Weather','uil-cloud-sun','Current conditions','temperature now'],
    ['weather-hourly','Hourly forecast','uil-chart-line','The next few hours','weather hourly temperature'],
    ['weather-forecast','Week ahead','uil-cloud-showers-heavy','Seven-day forecast','weather forecast weekly rain'],
    ['shortcut','App shortcut','uil-link','Add a website to Apps','bookmark url link'],
    ['search','Search bar','uil-search','Search the web','engine google bing duckduckgo'],
    ['calculator','Calculator','uil-calculator','Run quick calculations','maths arithmetic'],
  ]],
  ['Clocks & timers',[
    ['time','Digital clock','uil-clock','Show the time and date','time'],
    ['analog','Analogue clock','uil-clock','A traditional clock face','analog time'],
    ['date','Date','uil-calendar-alt','Today’s date','day month year'],
    ['timer','Stopwatch','uil-stopwatch','Measure elapsed time','stop watch'],
    ['countdown','Timer','uil-hourglass','Count down to zero','countdown minutes'],
    ['alarm','Alarm','uil-bell','Set a daily alert','wake up sound'],
  ]],
];
const clean=s=>s.trim().toLowerCase().replace(/[\s‑–-]+/g,'');

export function createPicker(editor) {
  const modal=document.getElementById('widget-picker-modal');
  const grid=document.getElementById('widget-picker-grid');
  const search=document.getElementById('widget-picker-search');
  const status=document.getElementById('picker-status');
  const category=document.getElementById('widget-category');
  const close=()=>editor.closeAddWidgetPanel();
  const multiple=document.getElementById('picker-multiple');
  const batch=document.getElementById('picker-batch');
  const picks=document.getElementById('picker-picks');
  const add=document.getElementById('picker-add');
  const error=document.getElementById('picker-error');
  const selected=new Map();
  function updateBatch() {
    error.textContent='';
    add.disabled=!selected.size;
    add.textContent=selected.size?'Add '+selected.size+(selected.size===1?' widget':' widgets'):'Add widgets';
    picks.replaceChildren();
    for (const [type,name] of selected) {
      const chip=document.createElement('button');
      chip.type='button';
      chip.textContent=name+' ×';
      chip.setAttribute('aria-label','Remove '+name);
      chip.onclick=()=>{
        selected.delete(type);
        updateBatch();
        (picks.firstElementChild||search).focus();
      };
      picks.append(chip);
    }
    for (const button of grid.querySelectorAll('button')) {
      button.setAttribute('aria-pressed',String(selected.has(button.dataset.widgetType)));
    }
  }
  function setMultiple(on) {
    multiple.setAttribute('aria-pressed',String(on));
    multiple.textContent=on?'Cancel selection':'Select multiple';
    batch.hidden=!on;
    selected.clear();
    updateBatch();
    render();
  }
  multiple.onclick=()=>setMultiple(batch.hidden);
  add.onclick=()=>{
    if (selected.size) error.textContent=editor.addUtilityWidgets([...selected.keys()])||'';
  };
  document.getElementById('widget-picker-close-btn').onclick=close;
  modal.addEventListener('click',e=>{if (e.target===modal) close();});
  window.addEventListener('keydown',event=>{
    if (event.key==='Escape' && !event.isComposing && modal.classList.contains('open') && !document.querySelector('dialog[open]')) close();
  });

  function addOption([type,name,icon,description]) {
    const button=document.createElement('button');
    button.type='button';
    button.className='widget-picker-item';
    button.dataset.widgetType=type;
    button.innerHTML=`<i class="uil ${icon}" aria-hidden="true"></i>
      <strong>${name}</strong><span>${description}</span>`;
    if (!batch.hidden) {
      button.setAttribute('aria-pressed',String(selected.has(type)));
      button.onclick=()=>{
        if (!selected.delete(type)) selected.set(type,name);
        updateBatch();
        picks.scrollLeft=picks.scrollWidth;
      };
    } else button.onclick=()=>type==='shortcut' ? editor.addNewAppShortcutWidget() : editor.addUtilityWidget(type);
    grid.append(button);
  }

  function render() {
    const local=[...baseGroups,...toolGroups].map(([group,items])=>
      [group,batch.hidden?items:items.filter(([type])=>type!=='shortcut')]);
    const server=editor.server?.groups||[];
    if (!batch.hidden) {
      const available=new Set([...local,...server].flatMap(([,items])=>items.map(([type])=>type)));
      for (const type of selected.keys()) if (!available.has(type)) selected.delete(type);
      updateBatch();
    }
    const all=[...local,...server];
    const countAll=all.reduce((n,[,list])=>n+list.length,0);
    if (category.dataset.count!==String(countAll)) {
      const current=category.value;
      category.replaceChildren(new Option('All ('+countAll+')',''));
      for (const [label,items] of local) category.add(new Option(label+' ('+items.length+')',label));
      if (server.length) category.add(new Option('Server & media ('+server.reduce((n,[,items])=>n+items.length,0)+')','server'));
      if ([...category.options].some(option=>option.value===current)) category.value=current;
      category.dataset.count=String(countAll);
    }
    const groups=category.value==='server'?server:category.value?local.filter(([name])=>name===category.value):all;
    const query=clean(search.value);
    grid.replaceChildren();
    grid.scrollTop=0;
    if (!query) {
      status.textContent='';
      for (const [name,options] of groups) {
        const label=document.createElement('h4');
        label.className='widget-picker-category-label';
        label.textContent=name;
        grid.append(label);
        options.forEach(addOption);
      }
      return;
    }
    // Exact names take priority, including Timer which internally is countdown.
    const results=[];
    for (const [category,options] of groups) {
      for (const option of options) {
        const [,label,,detail,aliases]=option;
        const name=clean(label);
        const rank=name===query ? 0 : name.startsWith(query) ? 1 : name.includes(query) ? 2
          : [aliases,detail].some(s=>clean(s).includes(query)) ? 3 : clean(category).includes(query) ? 4 : -1;
        if (rank>=0) results.push({option,rank});
      }
    }
    const matches=results.some(r=>r.rank<4) ? results.filter(r=>r.rank<4) : results;
    matches.sort((a,b)=>a.rank-b.rank).forEach(r=>addOption(r.option));
    const count=matches.length;
    status.textContent=count ? count+(count===1?' widget found':' widgets found') : 'No widgets match your search.';
    if (!count) {
      const empty=document.createElement('div');
      empty.className='widget-picker-empty';
      empty.textContent=status.textContent;
      grid.append(empty);
    }
  }
  category.addEventListener('change',()=>{
    search.value='';
    render();
    status.textContent=grid.querySelectorAll('button').length+' widgets shown.';
  });
  search.addEventListener('input',()=>{
    category.value='';
    render();
  });
  search.addEventListener('keydown',event=>{
    if (event.isComposing || !['ArrowDown','Enter'].includes(event.key)) return;
    const first=grid.querySelector('button');
    if (!first) return;
    event.preventDefault();
    if (event.key==='ArrowDown') first.focus();
    else if (clean(search.value)) first.click();
  });
  grid.addEventListener('keydown',event=>{
    if (event.ctrlKey || event.altKey || event.metaKey || !event.target.matches('button')) return;
    const target=gridNeighbour([...grid.querySelectorAll('button')],event.target,event.key)
      || (event.key==='ArrowUp' ? search : null);
    if (target) {
      event.preventDefault();
      target.focus();
    }
  });
  function showPrivate() {
    category.value='server';
    render();
    const first=grid.querySelector('[data-widget-type="uptime"]');
    if (first) {
      first.previousElementSibling.scrollIntoView({block:'start'});
      first.focus({preventScroll:true});
    }
  }
  return {render,showPrivate,prepare(){search.value='';category.value='';setMultiple(false);}};
}
