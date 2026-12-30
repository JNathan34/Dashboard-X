import catalog from './catalog.json' with {type:'json'};

// Each row lists its cards in reading order. Narrow windows wrap the row
// using the actual minimum width of each widget. Widths are upper bounds.
const row=(cards,h,w=1240,weights)=>({cards,h,w,...(weights?{weights}:{})});
const apps=(...names)=>row(names,137,Math.min(1300,names.length*189));
const header=row(['time'],124,535);
const bar=row(['search'],72,1010);
const five=apps('YouTube','Facebook','Amazon','eBay','Gmail');
const weather=row(['time','weather'],139,958,[3,2]);
const designs=[
  ['launcher','Essentials','alpine',[header,bar,five]],
  ['simple','Simple apps','scene-the-night-is-coming',[five,apps('Netflix','Spotify','GitHub','Google Drive','Reddit')]],
  ['plan','Day planner','scene-ripples',[
    row(['time','search'],123,1250,[2,4]),row(['calendar','agenda','todo'],367,1250,[5,4,4]),
    row(['notes','Gmail','Google Calendar','Google Drive'],168,1250,[8,2,2,2])
  ]],
  ['morning','Morning','scene-lone-pine-sunset',[weather,bar,apps('Gmail','Google Maps','Google Calendar','Google Keep','Google Drive'),row(['agenda','todo'],218,940)]],
  ['movies','Movie night','scene-sierra-heavens',[
    header,apps('Plex','Netflix','YouTube','Twitch'),row(['search'],68,765),row(['countdown','notes'],236,765,[2,3])
  ]],
  ['focus','Deep focus','midnight',[
    row(['analog','focus','todo'],302,1110,[3,4,5]),row(['notes','habit'],243,1110,[7,5]),apps('Spotify','Notion','Google Keep','Google Drive')
  ]],
  ['play','Game room','aurora',[row(['time','Discord','Steam','Twitch'],153,1190,[5,2,2,2]),bar,
    row(['timer','counter','notes'],246,1190,[4,3,5]),apps('Reddit','YouTube','Spotify','GitHub')
  ]],
  ['desk','Study desk','scene-golden-gate-afternoon',[
    row(['search','date'],95,1190,[7,3]),row(['calculator','converter','notes'],348,1190,[3,3,4]),apps('Google Drive','Notion','Google Keep','Gemini','Gmail')
  ]],
  ['world','World time','scene-bonzai-rock-sunset',[
    row(['analog','time','world'],207,1080,[2,4,3]),row(['weather','converter','agenda'],252,1080),
    apps('Google Maps','Google Meet','WhatsApp','Gmail')
  ]],
  ['social','Social','dunes',[bar,apps('WhatsApp','Instagram','Facebook','Telegram','Discord'),
    apps('Bluesky','TikTok','Reddit','Pinterest','LinkedIn'),row(['time','notes'],175,944,[1,1])
  ]],
  ['code','Developer','midnight',[row(['time','search'],118,1250,[2,5]),
    row(['ai','notes','focus'],345,1250,[5,4,3]),apps('GitHub','Docker Hub','Cloudflare','Slack','Notion','ChatGPT')
  ]],
  ['week','This week','scene-tufa-at-night',[
    row(['date','weather'],130,1000,[3,2]),row(['agenda','habit','todo'],264,1000,[4,3,3]),
    row(['countdate','progress','notes'],187,1000,[3,3,4])
  ]],
  ['ideas','Creative studio','scene-horseshoe-bend-sunset',[
    row(['time','Spotify','Pinterest','Google Photos'],143,1160,[5,2,2,2]),
    row(['notes','ai'],347,1160,[4,5]),bar
  ]],
  ['music','Listening room','scene-the-night-is-coming',[row(['analog'],230,236),apps('Spotify','YouTube','Twitch'),row(['timer','notes'],226,727,[2,3])]],
  ['server','Live server','midnight',[
    row(['cpu','ram','gpu','network','uptime'],165,1740,[11,11,11,15,12]),
    row(['storage','top-processes','cpu-temp','power'],242,1740,[5,6,3,3]),
    row(['plex-recent','plex-streams','overseerr-requests','fileflows-queue'],289,1740,[4,4,5,4])
  ]]
];

export function pageDesigns(server=false) {
  return designs.filter(([key])=>key!=='server'||server).map(([key,name,scene,rows])=>{
    const slots=[];
    const recipe=rows.map(row=>({...row,cards:row.cards.map(label=>{
      const id='slot-'+slots.length;
      const service=catalog.find(site=>site.name===label);
      const type=service?'app':label;
      const appearance={};
      if (type==='weather') Object.assign(appearance,{classicStyle:true,view:'summary'});
      if (['time','date','search'].includes(type)) Object.assign(appearance,{classicStyle:true,transparency:1,showBorder:false});
      if (type==='time') Object.assign(appearance,{showDate:true,showSeconds:false});
      const slot={id,type,appearance};
      if (service) slot.app={name:label,url:service.url,group:''};
      slots.push(slot);
      return id;
    })}));
    const view={mode:'grid',preset:'focus',style:'glass',scene};
    if (key==='simple') view.simple=true;
    else if (key!=='launcher') view.rows=recipe;
    return {id:key,name,slots,view};
  });
}
