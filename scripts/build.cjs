const { build } = require('esbuild');
const fs = require('node:fs/promises');
const path = require('node:path');
const { createHash } = require('node:crypto');

const symbols = require('./visuals.cjs').visuals();
const notices = [
  'Dashboard X uses DM Sans, Lucide, DOMPurify, Marked and highlight.js.',
  'The eight scene wallpapers by Romain Guy are CC0. The Night is Coming, Tufa at Night, Bonzai Rock Sunset, Golden Gate Afternoon, Horseshoe Bend Sunset, Sierra Heavens, Lone Pine Sunset and Ripples. Source photography via Wikimedia Commons, adapted from the Simply TV collection. https://creativecommons.org/publicdomain/zero/1.0/',
  'SVG Logos by Gil Barbara via Iconify (CC0). Product names and logos belong to their respective owners.',
  'https://github.com/gilbarbara/logos',
  'Simple Icons via Iconify (CC0). https://github.com/simple-icons/simple-icons',
  'Website icons and product names are used to identify their respective destinations. The website-icons.webp strip bundles site and app icons in the order listed in features/website-icons.json, including FilePoint. Additional vector adaptations of tab icons and the MyDCG mark are in scripts/site-vectors.json. Logos and trademarks belong to their respective owners. No affiliation or endorsement is implied.',
  'Dashboard Icons contributors. https://github.com/homarr-labs/dashboard-icons (Apache License 2.0, included below). Selected SVGs in home-server.svg, site-icons.svg, lovable.svg, netflix-icon.svg, plex.svg, steam.svg and twitch.svg use scoped IDs, inlined styles and optimised paths. A few colours are adapted for dark backgrounds. Brand names, ZimaOS and PlexPoint artwork belong to their respective owners.',
  ...['assets/dm-sans-LICENSE.txt','assets/lucide-LICENSE.txt','node_modules/dompurify/LICENSE',
    'node_modules/marked/LICENSE','node_modules/highlight.js/LICENSE'].map(file=>
      file+'\n'+require('node:fs').readFileSync(file,'utf8').replace(/\r/g,'').replace(/[ \t]+$/gm,'').trim())
].join('\n\n');
require('node:fs').writeFileSync('assets/third-party.txt',notices+'\n');
Promise.all([
  build({ entryPoints: ['script.js'], outdir: '.', entryNames: '[name].min', chunkNames: 'chunks/[name]-[hash]',
    bundle: true, splitting: true, format: 'esm', metafile: true, minify: true, target: 'es2020', legalComments: 'none' }),
  build({ stdin: {contents: ['node_modules/highlight.js/styles/atom-one-dark.css','style.css','features/launcher.css','features/panels.css','features/time-tools.css','features/weather.css','features/pictures.css','features/organizer.css','features/workspace.css','features/cards.css','features/chat.css','features/surfaces.css'].map(file => require('node:fs').readFileSync(file,'utf8')).join('\n') + symbols, loader:'css', resolveDir:process.cwd()}, outfile: 'style.min.css', minify: true, target: 'es2020', legalComments: 'none' }),
  build({entryPoints:['features/quick-launch.js'],bundle:true,write:false,format:'iife',minify:true,target:'es2020'}),
  build({entryPoints:['features/quick-launch.css'],bundle:false,write:false,minify:true,target:'es2020'}),
]).then(async ([result,,early,style]) => {
  const outputs=result.metafile.outputs;
  const chunks=Object.keys(outputs).filter(file=>file.startsWith('chunks/'));
  // Discover static imports from the bundle graph. A browser should be able
  // to start them with the main script, without fetching optional features.
  const eager=new Set();
  function eagerImports(file) {
    for (const dependency of outputs[file].imports) {
      if (dependency.kind!=='import-statement' || dependency.external || eager.has(dependency.path)) continue;
      eager.add(dependency.path);
      eagerImports(dependency.path);
    }
  }
  eagerImports('script.min.js');
  const index=await fs.readFile('index.html','utf8');
  const originalWorker=await fs.readFile('sw.js','utf8');
  const release=originalWorker.match(/const APP_CACHE_VERSION = '(dashboard-x-v(\d+))(?:-[a-f0-9]+)?';/);
  // A previous static host may have set a long HTTP cache lifetime. Give each
  // changed entry a fresh URL even for a first visit without a service worker.
  const entryURLs=new Map();
  for (const file of ['script.min.js','style.min.css']) {
    const hash=createHash('sha256').update(await fs.readFile(file)).digest('hex').slice(0,12);
    entryURLs.set(file,file+'?v='+release[2]+'-'+hash);
  }
  const versionEntries=source=>{
    const updated=source.replace(/(script\.min\.js|style\.min\.css)\?v=\d+(?:-[a-f0-9]+)?/g,
      (_,file)=>entryURLs.get(file));
    for (const url of entryURLs.values()) if (!updated.includes(url)) throw Error('Missing entry URL '+url);
    return updated;
  };
  const markers=/<!-- BEGIN EAGER MODULES -->[\s\S]*?<!-- END EAGER MODULES -->/;
  if (!markers.test(index)) throw Error('Missing eager module block in index.html');
  // Same module map as the entry script, evaluated only once. Explicit module
  // scripts avoid sticky failed preloads in WebKit and a waterfall in Firefox.
  const links=[...eager].sort().map(file=>'  <script type="module" src="'+file+'"></script>');
  const inline=index
    .replace(/<!-- BEGIN INSTANT LINKS -->[\s\S]*?<!-- END INSTANT LINKS -->/,()=>'<!-- BEGIN INSTANT LINKS --><script>'+early.outputFiles[0].text.trim()+'</script><!-- END INSTANT LINKS -->')
    .replace(/<!-- BEGIN INSTANT STYLES -->[\s\S]*?<!-- END INSTANT STYLES -->/,()=>'<!-- BEGIN INSTANT STYLES --><style>'+style.outputFiles[0].text.trim()+'</style><!-- END INSTANT STYLES -->');
  if (!inline.includes('dashboard-shortcuts')) throw Error('Missing inline start block.');
  const updated=versionEntries(inline.replace(markers,['<!-- BEGIN EAGER MODULES -->',...links,'  <!-- END EAGER MODULES -->'].join('\n')));
  const versionMarker=/<meta name="dashboard-version" content="[^"]*">/;
  if (!versionMarker.test(updated)) throw Error('Missing dashboard version in index.html');
  const assets = (await fs.readdir('assets')).filter(file => /\.(?:svg|webp|woff2|png)$/.test(file)).map(file=>'assets/'+file);
  assets.push('home-server.svg','site-icons.svg');
  const shell = [...chunks, ...assets].sort();
  const art = createHash('sha256');
  const fingerprints={};
  for (const file of assets.sort()) {
    const bytes=await fs.readFile(file);
    art.update(file).update(bytes);
    fingerprints['./'+file]=createHash('sha256').update(bytes).digest('hex').slice(0,12);
  }
  const worker=versionEntries(originalWorker)
    .replace(/const VISUAL_CACHE = cachePrefix\+'art-[a-f0-9]{12}';/,
      `const VISUAL_CACHE = cachePrefix+'art-${art.digest('hex').slice(0,12)}';`)
    .replace(/const VISUAL_DIGESTS = \{.*\};/, 'const VISUAL_DIGESTS = '+JSON.stringify(fingerprints)+';');
  if (!worker.includes(JSON.stringify(fingerprints))) throw Error('Missing visual fingerprints in sw.js');
  const revision = createHash('sha256');
  revision.update(worker.replace(/const APP_CACHE_VERSION = '[^']+';/, '')
    .replace(/\/\/ BEGIN GENERATED CHUNKS[\s\S]*?\/\/ END GENERATED CHUNKS/, ''));
  revision.update(updated.replace(versionMarker,''));
  for (const file of ['script.min.js', 'style.min.css', 'manifest.webmanifest', 'assets/third-party.txt', 'assets/legal.css', 'fav.png', 'privacy/index.html', 'terms/index.html', ...shell]) revision.update(await fs.readFile(file));
  const version = `${release[1]}-${revision.digest('hex').slice(0, 12)}`;
  const output=updated.replace(versionMarker,'<meta name="dashboard-version" content="'+version+'">');
  if (index!==output) await fs.writeFile('index.html',output);
  await fs.writeFile('sw.js', worker.replace(/const APP_CACHE_VERSION = '[^']+';/, `const APP_CACHE_VERSION = '${version}';`)
    .replace(/\/\/ BEGIN GENERATED CHUNKS[\s\S]*?\/\/ END GENERATED CHUNKS/,
      '// BEGIN GENERATED CHUNKS\n' + shell.map(file => `  './${file}',`).join('\n') + '\n  // END GENERATED CHUNKS'));
  // Remove only obsolete generated chunk files in this checkout's chunks folder.
  const chunksDir = path.resolve('chunks');
  if (chunksDir !== path.join(process.cwd(), 'chunks')) throw Error('Invalid chunk output path');
  for (const file of await fs.readdir(chunksDir)) {
    if (/^[\w-]+-[A-Z0-9]{8}\.js$/.test(file) && !chunks.includes(`chunks/${file}`)) await fs.unlink(path.join(chunksDir, file));
  }
  console.log(`Built ${version} with ${eager.size} shared and ${chunks.length-eager.size} deferred modules.`);
}).catch(error => { console.error(error); process.exitCode = 1; });
