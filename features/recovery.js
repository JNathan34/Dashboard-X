// Runs inside the migration transaction. All repairs go to a temporary copy.
// Keep a bad record separate from the other lists, even when they share a key.
const record = value => value && typeof value === 'object' && !Array.isArray(value);
const validBox = box => record(box) && ['x','y','w','h'].every(k=>Number.isFinite(Number(box[k]))) &&
  box.w>0 && box.h>0;
const isEvent = event => record(event) && typeof event.summary==='string' && typeof event.id==='string'
  && [event.start,event.end].every(when=>record(when) && Number.isFinite(Date.parse(when.dateTime || when.date)));

export function recoverDashboard(storage, normalizeUrl, validate) {
  const issues=new Set();
  let damaged=false;
  const flag=label=>{damaged=true;issues.add(label);};

  // Only write a key if a record inside it actually needed recovery. This keeps
  // untouched values byte-for-byte identical, including the user's formatting.
  function read(key,label,asList,inspect) {
    const raw=storage.getItem(key);
    if (raw===null) return;
    damaged=false;
    let data;
    try {data=JSON.parse(raw);} catch {data=null;}
    if (!(asList ? Array.isArray(data) : record(data))) {
      flag(label);
      data=asList ? [] : {};
    }
    const repaired=inspect(data) ?? data;
    if (damaged) storage.setItem(key,JSON.stringify(repaired));
    return repaired;
  }

  function list(items,label,valid,repair) {
    if (!Array.isArray(items)) {flag(label);return [];}
    const result=[];
    for (const item of items) {
      if (valid(item)) result.push(item);
      else {
        flag(label);
        const converted=repair?.(item);
        if (converted) result.push(converted);
      }
    }
    return result;
  }
  function unique(items,label) {
    const seen=new Set();
    items.forEach((item,index)=>{
      let id=String(item.id || '').trim();
      if (!id) return;
      if (seen.has(id)) {
        flag(label);
        id+='-recovered-'+index;
        while (seen.has(id)) id+='-copy';
        item.id=id;
      }
      seen.add(id);
    });
    return items;
  }
  function settings(data) {
    if ('calendarEvents' in data) data.calendarEvents=unique(list(data.calendarEvents,'calendar',isEvent),'calendar');
    if ('customBackgrounds' in data) data.customBackgrounds=list(data.customBackgrounds,'wallpapers',entry=>typeof entry==='string');
  }
  const validLink=entry=>record(entry) && typeof entry.url==='string' && !!normalizeUrl(entry.url);
  for (const suffix of ['','_widgets','_classic']) {
    read('dashboard_settings'+suffix,'settings',false,settings);
    for (const kind of ['apps','sites']) {
      read('dashboard_'+kind+suffix,'shortcuts',true,items=>list(items,'shortcuts',validLink,
        item=>typeof item==='string' && normalizeUrl(item) ? {url:item} : null));
    }
  }
  read('dashboard_settings_global','settings',false,settings);

  function chats(items) {
    const rows=list(items,'chats',record);
    for (const row of rows) row.messages=list(row.messages,'chats',m=>record(m) && typeof m.content==='string');
    return unique(rows,'chats');
  }
  read('dashboard_chat_histories','chats',true,chats);
  const prefs=read('dashboard_single_widget_settings','widgets',false,data=>{
    for (const [id,value] of Object.entries(data)) {
      if (!record(value)) {
        flag('widgets');
        delete data[id];
        continue;
      }
      const legacy=text=>typeof text==='string' && text ? {text} : null;
      if ('items' in value) value.items=unique(list(value.items,'tasks',record,legacy),'tasks');
      if ('notes' in value) value.notes=unique(list(value.notes,'notes',record,legacy),'notes');
      if ('conversations' in value) value.conversations=chats(value.conversations);
      if ('chatHistory' in value) value.chatHistory=list(value.chatHistory,'chats',record);
    }
  });
  read('dashboard_single_button_layout','layout',false,data=>{
    if (Number.isFinite(data.x) && validBox(data)) return; // original one-card version
    const fallback=()=>({x:20,y:440,w:4,h:3});
    for (const [id,box] of Object.entries(data)) {
      if (validBox(box)) continue;
      flag('layout');
      if (id.startsWith('widget-')) data[id]=fallback();
      else delete data[id];
    }
    if (damaged && !Object.keys(data).length) {
      for (const [id,value] of Object.entries(prefs||{})) {
        if (id.startsWith('widget-') && !value.removed) data[id]=fallback();
      }
    }
  });
  read('dashboard_designs_v1','designs',true,designs=>list(designs,'designs',design=>{
    try {validate({designs:[design]});return true;} catch {return false;}
  }));
  return [...issues];
}
