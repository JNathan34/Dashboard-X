// Pages serves the start page statically. Only the private API is forwarded.
// A deployment without both production bindings has no upstream or session.
const reads=/^\/api\/(?:session|dashboard|uptime|media\/(?:streams|recent|queue|requests)|(?:plex|tmdb)-art)$/;
const writes=/^\/api\/(?:google\/(?:config|exchange|renew|logout)|session(?:\/(?:logout|drive))?|media-request\/\d+\/(?:approve|decline))$/;
const cookie='__Host-dashboard';
const defaults={
  'Cache-Control':'private, no-store',
  'X-Content-Type-Options':'nosniff',
  'Cross-Origin-Resource-Policy':'same-origin'
};

function unavailable(status=404) {
  return Response.json({error:'Private widgets unavailable.'},{status,headers:defaults});
}

function origin(value) {
  try {
    const url=new URL(value);
    if (url.protocol==='https:' && url.origin===value) return url.origin;
  } catch { /* No private server configured. */ }
  return '';
}

export async function forwardAPI(request,env,send=fetch) {
  const url=new URL(request.url);
  const upstream=origin(env.DASHBOARD_UPSTREAM);
  if (!upstream||url.origin!==origin(env.DASHBOARD_SITE)||url.origin===upstream) return unavailable();
  const post=request.method==='POST';
  if (!(post?writes.test(url.pathname):request.method==='GET'&&reads.test(url.pathname))) return unavailable();
  const site=request.headers.get('sec-fetch-site');
  if (site && site!=='same-origin' && site!=='none') return unavailable(403);
  const source=request.headers.get('origin');
  if (source && source!==url.origin) return unavailable(403);
  const headers=new Headers({Accept:'application/json'});
  // Other cookies, custom headers and user-supplied destinations stay here.
  const token=request.headers.get('cookie')?.match(/(?:^|;\s*)__Host-dashboard=([a-f0-9]{64})(?:;|$)/)?.[1];
  const google=url.pathname.startsWith('/api/google/');
  if (google) {
    if (request.headers.get('x-requested-with')!=='XmlHttpRequest') return unavailable(403);
    headers.set('X-Requested-With','XmlHttpRequest');
    const receipt=request.headers.get('cookie')?.match(/(?:^|;\s*)__Host-dx-google=([a-zA-Z0-9_-]{55,3600})(?:;|$)/)?.[1];
    if (receipt) headers.set('Cookie','__Host-dx-google='+receipt);
  } else if (token) headers.set('Cookie',cookie+'='+token);
  if (post) {
    if (source!==url.origin || request.headers.get('x-dashboard-action')!=='1' ||
        request.headers.get('content-type')?.split(';')[0]!=='application/json') return unavailable(403);
    if (Number(request.headers.get('content-length'))>4096) return unavailable(413);
    headers.set('Content-Type','application/json');
    // Only the validated production origin can select its Google client.
    headers.set('Origin',google?url.origin:upstream);
    headers.set('X-Dashboard-Action','1');
  }
  const path=url.pathname;
  const target=new URL(path,upstream);
  if (path.endsWith('-art')) {
    const image=url.searchParams.get('path');
    if (!image || image.length>180) return unavailable();
    target.searchParams.set('path',image);
  }
  try {
    const response=await send(target,{
      method:request.method,headers,body:post?request.body:undefined,redirect:'manual',
      signal:AbortSignal.timeout(14000),cf:{cacheTtl:0,cacheEverything:false}
    });
    const mime=response.headers.get('content-type')||'';
    if (!/^application\/json(?:;|$)/i.test(mime) && !(path.endsWith('-art') && /^image\/(png|jpeg|webp)$/i.test(mime))) return unavailable(502);
    const output=new Headers({...defaults,'Content-Type':mime});
    const value=response.headers.get('set-cookie');
    if (post && path.startsWith('/api/session') && /^__Host-dashboard=(?:[a-f0-9]{64})?; Secure; HttpOnly; Path=\/; SameSite=Strict(?:; Max-Age=\d+)?$/.test(value)) {
      output.set('Set-Cookie',value);
    }
    if (google && /^__Host-dx-google=[A-Za-z0-9_-]{0,3600}; Secure; HttpOnly; Path=\/; SameSite=Strict; Max-Age=\d{1,7}$/.test(value)) {
      output.set('Set-Cookie',value);
    }
    if (response.status===429) output.set('Retry-After','60');
    return new Response(response.body,{status:response.status,headers:output});
  } catch {return unavailable(503);}
}
