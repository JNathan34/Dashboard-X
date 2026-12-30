// Compile just the UI symbols used by the dashboard, including deferred views.
const { icons: lucide } = require('@iconify-json/lucide');
const { icons: simple } = require('@iconify-json/simple-icons');
const { icons: logos } = require('@iconify-json/logos');
const fs = require('node:fs');
const aliases = {
  'align-center':'text-align-center', 'angle-down':'chevron-down', 'angle-left':'chevron-left',
  'angle-right':'chevron-right','angle-up':'chevron-up', apps:'layout-grid', 'bell-slash':'bell-off',
  'calendar-alt':'calendar-days','calendar-slash':'calendar-off','check-circle':'circle-check',
  'check-square':'square-check','cloud-showers':'cloud-drizzle','cloud-showers-heavy':'cloud-rain-wind',
  'cloud-wind':'wind', cog:'settings', 'compress-arrows':'minimize-2','download-alt':'download',
  edit:'pencil',envelope:'mail','exclamation-circle':'circle-alert','expand-arrows-alt':'maximize-2',
  export:'download','eye-slash':'eye-off',history:'history',import:'upload','location-point':'map-pin',
  message:'send',moonset:'moon',notes:'notebook-pen','plus-circle':'circle-plus','question-circle':'circle-help',
  raindrops:'droplets',redo:'rotate-ccw',refresh:'refresh-cw',robot:'sparkles',signout:'log-out',
  'sliders-v-alt':'sliders-horizontal','snowflake-alt':'snowflake','spinner-alt':'loader-circle',
  'stop-circle':'circle-stop',stopwatch:'timer',sync:'refresh-cw','tachometer-fast-alt':'gauge',tear:'droplet',
  thunderstorm:'cloud-lightning',times:'x','trash-alt':'trash-2','volume-up':'volume-2',
  amazon:'shopping-cart','facebook-f':'globe',youtube:'play',
};

function svg(set, name) {
  const icon = set.icons[name] || set.icons[set.aliases?.[name]?.parent];
  if (!icon) throw Error('Missing symbol ' + name);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${icon.width || set.width} ${icon.height || set.height}">${icon.body}</svg>`;
}

// Manual artwork lives in one optional sprite. A new tab with ordinary
// bookmarks never needs the icon picker to draw its first frame.
function shortcutSprite() {
  const gallery=require('../features/icon-library.json');
  let svg='<svg xmlns="http://www.w3.org/2000/svg">\n';
  const keys=new Set();
  for (const [group,choices] of Object.entries(gallery)) {
    for (const [id,[,color]] of Object.entries(choices)) {
      const set=group==='Symbols'?lucide:simple;
      const item=set.icons[id];
      if (keys.has(id)||!item) throw Error('Invalid library icon '+id);
      keys.add(id);
      const inner=color?item.body.replaceAll('currentColor',color):item.body;
      svg+='<symbol id="'+id+'" viewBox="0 0 '+(item.width||set.width)+' '+(item.height||set.height)+'">'+inner+'</symbol>\n';
    }
  }
  fs.writeFileSync('assets/shortcut-art.svg',svg+'</svg>\n');
}

// Keep the full catalogue out of the startup module and off third-party CDNs.
// "@" is a Lucide symbol, "!" a multicolour SVG Logo, otherwise Simple Icons.
function siteSprite() {
  const sites=Object.values(require('../features/sites.json')).flat();
  const ids=new Set();
  const symbols=sites.map(({id,symbol,tint})=>{
    const set=symbol[0]==='@'?lucide:symbol[0]==='!'?logos:simple;
    const item=set.icons[symbol.replace(/^[@!]/,'')];
    if (!item||ids.has(id)||!/^[a-z0-9-]{1,48}$/.test(id)||!/^#[a-f\d]{6}$/i.test(tint)) {
      throw Error('Invalid site icon '+id);
    }
    ids.add(id);
    const drawing=item.body.replaceAll('currentColor',tint);
    return '<symbol id="'+id+'" viewBox="0 0 '+(item.width||set.width)+' '+(item.height||set.height)+'">'+drawing+'</symbol>';
  });
  fs.writeFileSync('assets/site-icons.svg','<svg xmlns="http://www.w3.org/2000/svg">\n'+symbols.join('\n')+'\n</svg>\n');
}

exports.visuals = () => {
  shortcutSprite();
  siteSprite();
  fs.copyFileSync('node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2', 'assets/dm-sans.woff2');
  const fontNotice=fs.readFileSync('node_modules/@fontsource-variable/dm-sans/LICENSE','utf8');
  fs.writeFileSync('assets/dm-sans-LICENSE.txt',fontNotice.replace(/\r/g,'').replace(/[ \t]+$/gm,''));
  const sources = ['index.html','script.js', ...fs.readdirSync('features').filter(n=>n.endsWith('.js')).map(n=>'features/'+n)];
  const symbols = new Set(sources.flatMap(file => fs.readFileSync(file,'utf8').match(/\buil-[a-z0-9-]+/g) || []));
  symbols.add('uil-globe'); // Fallback for icon names from previous dashboard versions.
  const css = [...symbols].sort().map(cls => {
    const name = cls.slice(4);
    const mask = encodeURIComponent(svg(lucide, aliases[name] || name).replace('stroke-width="2"', 'stroke-width="1.8"'));
    const target = cls === 'uil-globe' ? ':where(.uil)' : '.'+cls;
    return `${target}::before { --symbol: url("data:image/svg+xml,${mask}"); }`;
  });
  const services = require('../features/catalog.json').map(item=>item.logo).filter(Boolean);
  const small=Object.values(require('../features/compact-logos.json'));
  for (const name of new Set(['google-icon','bing','duckduckgo',...small,...services])) {
    fs.writeFileSync('assets/'+name+'.svg', svg(logos,name));
  }
  return css.join('\n');
};
