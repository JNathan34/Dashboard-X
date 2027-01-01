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
// Pinned, locally served artwork from homarr-labs/dashboard-icons at
// d48edaaa9ee9ba390294d558e30497944d43532a. The source file names are kept
// with each drawing. SVGs were optimised, styles inlined and IDs namespaced.
const art={...require('./brand-icons.json'),...require('./site-vectors.json')};
function checkedDrawing(name) {
  const value=art[name].svg;
  if (!value.includes('viewBox="') || /<(?:[a-z]*:)?(?:script|image|foreignObject|link|iframe|animate|style|audio|video|set|embed|object)\b|\son[a-z]+\s*=|(?:href|src)="(?!#)|url\((?!#)|[a-z]+script:/i.test(value)) {
    throw Error('Invalid drawing for '+name);
  }
  return name==='portainer'?value.replaceAll('fill="#000"','fill="#e4f5ff"'):value;
}
function siteSprite() {
  const sites=Object.values(require('../features/sites.json')).flat();
  const strip=require('../features/website-icons.json');
  if (new Set(strip).size!==strip.length || strip.some(id=>!sites.some(site=>site.id===id))) {
    throw Error('Unexpected entry in the website icon strip');
  }
  const ids=new Set();
  const symbols=sites.map(({id,symbol,tint})=>{
    const set=symbol[0]==='@'?lucide:symbol[0]==='!'?logos:simple;
    const item=set.icons[symbol.replace(/^[@!]/,'')];
    if (!item||ids.has(id)||!/^[a-z0-9-]{1,48}$/.test(id)||!/^#[a-f\d]{6}$/i.test(tint)) {
      throw Error('Invalid site icon '+id);
    }
    ids.add(id);
    if (Object.hasOwn(art,id)) return '<symbol id="'+id+'" '+checkedDrawing(id)+'</symbol>';
    let drawing=item.body.replaceAll('currentColor',tint);
    for (const [,token] of item.body.matchAll(/\bid="([\w-]+)"/g)) {
      drawing=drawing.replaceAll('id="'+token+'"','id="'+id+'-'+token+'"').replaceAll('#'+token,'#'+id+'-'+token);
    }
    return '<symbol id="'+id+'" viewBox="0 0 '+(item.width||set.width)+' '+(item.height||set.height)+'">'+drawing+'</symbol>';
  });
  // WebKit can lose gradients when an external <use> has only a fragment.
  // Chrome and Firefox resolve paint URLs against different documents.
  // A sibling of index.html works in both, even at a nested install path.
  fs.writeFileSync('site-icons.svg','<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">\n'+symbols.join('\n').replaceAll('url(#','url(site-icons.svg#')+'\n</svg>\n');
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
  for (const name of new Set(['google-icon','bing','duckduckgo','claude-icon','lovable',...small,...services])) {
    const alternate={steam:'steam',twitch:'twitch','netflix-icon':'netflix',lovable:'lovable',plex:'plex'}[name];
    const image=alternate?'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" '+checkedDrawing(alternate)+'</svg>':svg(logos,name);
    fs.writeFileSync('assets/'+name+'.svg',image);
  }
  return css.join('\n');
};
