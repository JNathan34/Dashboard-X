import {definition, protectedType} from './shared.js';

// Build options as DOM nodes. Page names and custom card captions are user data.
export function settingsForCard(root,type,editor,prefs) {
  const grid=document.createElement('div');
  grid.className='widget-settings-grid';
  function control(key,label,kind='text',options={}) {
    const wrapper=document.createElement('div');
    wrapper.className='widget-settings-group';
    wrapper.style.gridColumn='1 / -1';
    const title=document.createElement('label');title.textContent=label;
    const input=document.createElement(kind==='select'?'select':'input');
    if (kind==='select') {
      for (const [value,name] of options) input.add(new Option(name,value));
    } else {
      input.type=kind;Object.assign(input,options);
    }
    input.className='settings-input';
    if (kind==='color') input.classList.add('widget-color-input');
    input.dataset.setting=key;
    wrapper.append(title,input);
    grid.append(wrapper);
    return input;
  }
  const select=(key,title,options)=>control(key,title,'select',options);
  control('title','Title','text',{placeholder:definition(type)[1],maxLength:100});
  if (type==='world') {
    const cities=Intl.supportedValuesOf?.('timeZone')||['Asia/Tokyo','Asia/Kolkata','Europe/Paris','America/Los_Angeles','America/New_York','Australia/Sydney'];
    const zones=new Set(['UTC',Intl.DateTimeFormat().resolvedOptions().timeZone,'Europe/London',prefs.zone,...cities]);
    select('zone','Time zone',[...zones].filter(zone=>typeof zone==='string').map(zone=>[zone,zone.replaceAll('_',' ')]));
    select('hourFormat','Time format',[['auto','Dashboard setting'],['12','12 hours'],['24','24 hours']]);
    control('showSeconds','Show seconds','checkbox').className='';
  }
  if (type==='countdate') control('date','Target date and local time','datetime-local');
  if (type==='progress') {
    control('target','Target','number',{min:.000001,max:1e15,step:'any'});
    control('unit','Units','text',{placeholder:'Books, km, points…',maxLength:16});
  }
  if (type==='counter'||type==='progress') control('step','Step size','number',{min:.000001,max:1e12,step:'any'});
  if (type==='agenda') select('range','Time range',[[1,'Today'],[7,'Next 7 days'],[14,'Next 14 days'],[30,'Next 30 days'],[90,'Next 90 days']]);
  if (type==='focus') {
    control('focusMins','Focus minutes','number',{min:1,max:180});
    control('breakMins','Break minutes','number',{min:1,max:180});
    const hint=document.createElement('small');hint.className='widget-settings-note';
    hint.textContent='New durations take effect at the next session or reset.';grid.append(hint);
  }
  if (type==='page-link') select('page','Destination page',editor.launcher.workspace.data.pages.map(page=>[page.id,page.name]));
  if (type==='top-processes') select('sort','Sort by',[
    ['cpu','CPU'],['ramMb','Memory'],['readMB','Read rate'],['writeMB','Write rate']]);
  if (type==='overseerr-requests') {
    select('filter','Show requests',[['all','Recent and pending'],['pending','Only pending']]);
    control('showNames','Show requester names','checkbox').className='';
  }
  if (type==='plex-recent') select('view','Layout',[['posters','Poster grid'],['list','List']]);
  if (type.startsWith('ups-')||['power','cpu','gpu','ram','vram','network','load','swap','cpu-power','gpu-power','gpu-fan','gpu-clock'].includes(type)||type.endsWith('-temp'))
    select('chartMode','Chart',[['area','Filled line'],['line','Line'],['number','Numbers only']]);
  control('accentColor','Accent colour','color');
  control('fontScale','Text size','range',{min:.75,max:1.6,step:.05});
  if (protectedType(type)) {
    const hint=document.createElement('p');
    hint.className='widget-settings-note';
    hint.textContent='This card hides when you lock the server. Live readings stay off your backups.';
    grid.append(hint);
  }
  root.replaceChildren(grid);
}
