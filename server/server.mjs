import {readUptime} from './uptime.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {gzipSync,brotliCompressSync,constants} from 'node:zlib';
import {createHash,randomBytes} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {extname,resolve} from 'node:path';
import {googleSessions} from './google.mjs';
import {createGate,createVerifier,reply} from './session.mjs';
import {createMetrics} from './metrics.mjs';
import {createMedia} from './media.mjs';

const formats={'.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8',
  '.html':'text/html; charset=utf-8','.txt':'text/plain; charset=utf-8','.webmanifest':'application/manifest+json',
  '.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2'};

// Snapshot only the published package. Never fall through to an arbitrary file or
// to the entry HTML for a missing module. Compression happens once at startup.
function snapshot(folder,config) {
  const worker=readFileSync(resolve(folder,'sw.js'),'utf8');
  const shell=worker.match(/const APP_SHELL = \[([\s\S]*?)\];/)?.[1];
  if (!shell) throw Error('Build Dashboard X before starting the server.');
  const names=new Set(['sw.js']);
  for (const [,name] of shell.matchAll(/['"]\.\/([^'"]+)['"]/g)) {
    const file=name.split('?')[0];
    if (!file.endsWith('/')) names.add(file);
  }
  const files=new Map();
  for (const name of names) {
    const mime=formats[extname(name)];
    if (!mime || !/^(?:(?:assets|chunks|privacy|terms)\/)?[\w-]+(?:\.min)?\.[a-z0-9]+$/.test(name)) throw Error('Invalid asset name');
    let body=readFileSync(resolve(folder,name));
    if (name==='index.html') {
      const meta=['<meta name="dashboard-server" content="'+config.origin+'">'];
      if (/^[\w-]+\.apps\.googleusercontent\.com$/.test(config.googleClientId)) {
        meta.push('<meta name="google-client" content="'+config.googleClientId+'">');
      }
      if (/^[\w-]{1,80}\.json$/.test(config.driveFile)) meta.push('<meta name="dashboard-drive-file" content="'+config.driveFile+'">');
      body=Buffer.from(body.toString().replace('</head>',meta.join('\n')+'\n</head>'));
    }
    const compress=body.length>750 && !/\.(?:webp|png|woff2)$/.test(name);
    files.set('/'+name,{body,mime,etag:'W/"'+createHash('sha256').update(body).digest('hex').slice(0,24)+'"',
      gzip:compress?gzipSync(body):null,
      br:compress?brotliCompressSync(body,{params:{[constants.BROTLI_PARAM_QUALITY]:5}}):null});
  }
  return files;
}
function sendFile(files,req,res,url) {
  if (!['GET','HEAD'].includes(req.method)) return reply(res,405,{error:'Method not allowed.'});
  const name=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname;
  const file=files.get(name);
  if (!file) return reply(res,404,{error:'File not found.'});
  const hashed=/^\/chunks\/[\w-]+-[A-Z0-9]{8}\.js$/.test(name);
  const versioned=/^\/(?:script\.min\.js|style\.min\.css)$/.test(name)&&/^\d+-[a-f0-9]{12}$/.test(url.searchParams.get('v')||'');
  // An edge can replace plain "no-cache" on .js with its browser TTL.
  // Keep the worker update check fresh even when bundles live for a year.
  const cache=hashed||versioned?'public, max-age=31536000, immutable'
    :name==='/sw.js'?'private, no-cache, no-store, max-age=0'
    :/\.(html|js)$/.test(name)?'no-cache':'public, max-age=1800, must-revalidate';
  res.setHeader('Cache-Control',cache);
  res.setHeader('Content-Type',file.mime);
  res.setHeader('ETag',file.etag);
  res.setHeader('Vary','Accept-Encoding');
  if (req.headers['if-none-match']===file.etag) return res.writeHead(304).end();
  const accepted=(req.headers['accept-encoding']||'').split(',').map(part=>part.trim().split(';')).filter(([,q])=>!q || !/^q=0(?:\.0+)?$/.test(q.trim())).map(([name])=>name);
  const encoding=file.br && accepted.includes('br')?'br':file.gzip && accepted.includes('gzip')?'gzip':null;
  const body=encoding?file[encoding]:file.body;
  if (encoding) res.setHeader('Content-Encoding',encoding);
  res.setHeader('Content-Length',body.length);
  res.end(req.method==='HEAD'?undefined:body);
}

export function makeServer(config,folder,{uptime=readUptime,metrics=createMetrics(config),media=createMedia(config)}={}) {
  const files=snapshot(folder,config);
  const gate=createGate(config,process.env.DASHBOARD_SESSION_DIR);
  const google=googleSessions(config,gate.secure);
  return createServer({requestTimeout:15000,headersTimeout:10000},async (req,res)=>{
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
    res.setHeader('X-Frame-Options','DENY');
    res.setHeader('Content-Security-Policy',"base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'");
    res.setHeader('Cross-Origin-Opener-Policy','same-origin-allow-popups');
    try {
      const url=new URL(req.url,'http://localhost/');
      const path=url.pathname;
      if (path==='/healthz') return reply(res,200,{ok:true});
      if (!path.startsWith('/api/')) return sendFile(files,req,res,url);
      res.setHeader('Cache-Control','private, no-store');
      res.setHeader('Cross-Origin-Resource-Policy','same-origin');
      if (path.startsWith('/api/google/')) return await google(req,res,path);
      if (!await gate.authorize(req,res,path)) return;
      if (req.method==='GET' && path==='/api/dashboard') return reply(res,200,await metrics());
      if (req.method==='GET' && path==='/api/uptime') return reply(res,200,await uptime());
      const service=path.match(/^\/api\/media\/(streams|recent|queue|requests)$/);
      if (req.method==='GET' && service) {
        const data=await media.read(service[1]);
        return reply(res,200,data);
      }
      const image=path.match(/^\/api\/(plex|tmdb)-art$/);
      if (req.method==='GET' && image) {
        const result=await media.artwork(image[1],url.searchParams.get('path'));
        if (!result) return reply(res,404,{error:'Artwork unavailable.'});
        return res.writeHead(200,{'Content-Type':result.mime}).end(result.body);
      }
      const request=path.match(/^\/api\/media-request\/(\d+)\/(approve|decline)$/);
      if (req.method==='POST' && request && config.manageRequests) {
        const ok=await media.manage(request[1],request[2]);
        return reply(res,ok?200:409,ok?{ok}:{error:'Request could not be updated. Refresh the list.'});
      }
      reply(res,404,{error:'Unknown service.'});
    } catch {
      if (!res.headersSent) reply(res,503,{error:'The source is unavailable. Try again shortly.'});
      else res.end();
    }
  });
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const relative=name=>fileURLToPath(new URL(name,import.meta.url));
  const configFile=process.env.DASHBOARD_CONFIG||relative('private.json');
  if (process.argv[2]==='init') {
    // Local first-run setup only. Never accept an admin code on a command
    // line, overwrite an existing setup, or log one when running the service.
    const origin=process.argv[3];
    if (!origin?.startsWith('https://') || new URL(origin).origin!==origin) {
      throw Error('Supply a bare HTTPS origin such as https://start.example.com');
    }
    const code=randomBytes(24).toString('base64url');
    const config={origin,verifier:await createVerifier(code),trustProxy:true,manageRequests:false};
    writeFileSync(configFile,JSON.stringify(config,null,2)+'\n',{mode:0o600,flag:'wx'});
    process.stdout.write('Save this dashboard admin code in your password manager. It will only be shown once.\n'+code+'\n');
  } else {
    const config=JSON.parse(readFileSync(configFile,'utf8'));
    const server=makeServer(config,process.env.DASHBOARD_PUBLIC||relative('public/'));
    const port=Number(process.env.PORT||3008);
    server.listen(port,'0.0.0.0',()=>console.log('Dashboard X ready on port '+port));
  }
}
