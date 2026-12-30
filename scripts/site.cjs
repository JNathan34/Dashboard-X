// The deployed site, browser suite and ZIP all use the worker's asset list.
// Snapshot it once so an ongoing browser run never mixes two builds.
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const formats={
  '.css':'text/css', '.js':'application/javascript', '.html':'text/html', '.txt':'text/plain',
  '.svg':'image/svg+xml', '.woff2':'font/woff2', '.webmanifest':'application/manifest+json',
  '.png':'image/png', '.webp':'image/webp'
};
function readSite() {
  const worker=fs.readFileSync(path.join(root,'sw.js'),'utf8');
  const block=worker.match(/const APP_SHELL = \[([\s\S]*?)\];/)?.[1];
  if (!block) throw Error('Build the site first. The offline file list is missing.');
  const files=new Set(['sw.js']);
  for (const [,url] of block.matchAll(/['"]\.\/([^'"]*)['"]/g)){
    const relative=url.split('?')[0];
    if (!relative || relative.endsWith('/')) continue;
    if (!/^(?:(?:assets|chunks|terms|privacy)\/)?[a-zA-Z0-9_-]+(?:\.min)?\.[a-z0-9]+$/.test(relative) ||
        !formats[path.extname(relative)]) throw Error('Unexpected asset '+relative);
    files.add(relative);
  }
  for (const required of ['index.html','manifest.webmanifest','script.min.js','style.min.css','privacy/index.html','terms/index.html']) {
    if (!files.has(required)) throw Error('Missing '+required);
  }
  return Object.fromEntries([...files].sort().map(name=>[name,fs.readFileSync(path.join(root,name))]));
}

function serveSite(files,base='/') {
  return (req,res)=>{
    const pathname=new URL(req.url,'http://localhost').pathname;
    const file=pathname.slice(base.length)+(pathname.endsWith('/')?'index.html':'');
    if (!pathname.startsWith(base) || !Object.hasOwn(files,file)) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200,{
      'Content-Type':formats[path.extname(file)],'Content-Length':files[file].length,
      'X-Content-Type-Options':'nosniff','Cache-Control':'no-cache','Referrer-Policy':'no-referrer'
    });
    res.end(files[file]);
  };
}
module.exports={root,readSite,serveSite};

if (require.main === module) {
  const port=Number(process.env.PORT || 8732);
  // Only the local preview follows fresh builds. Swap a complete snapshot
  // when the worker manifest changes, never individual files mid-build.
  const manifest=path.join(root,'sw.js');
  let modified=fs.statSync(manifest).mtimeMs;
  let serve=serveSite(readSite());
  require('node:http').createServer((req,res)=>{
    if (req.url==='/' || req.url.startsWith('/?') || /^\/(?:sw\.js|index\.html)(?:\?|$)/.test(req.url)) {
      try {
        const next=fs.statSync(manifest).mtimeMs;
        if (next!==modified) {
          serve=serveSite(readSite());
          modified=next;
        }
      } catch { /* A build in progress. Serve the previous snapshot. */ }
    }
    serve(req,res);
  }).listen(port,'127.0.0.1',()=>{
    console.log('Open http://127.0.0.1:'+port+'/ in your browser. Press Ctrl+C to stop the preview.');
  });
}
