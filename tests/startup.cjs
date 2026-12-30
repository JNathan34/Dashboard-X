// A new browser tab should be able to launch any of the saved sites immediately.
// Isolated local origin with fixed response latency. No live accounts or network.
const assert=require('node:assert/strict');
const {createServer}=require('node:http');
const playwright=require('playwright');
const {readSite,serveSite}=require('../scripts/site.cjs');
const delay=Number(process.env.DASH_LATENCY||90);
const repeats=Number(process.env.DASH_SAMPLES||5);
const engine=process.env.DASH_BROWSER||'firefox';
const serve=serveSite(readSite());
const requests=[];
const server=createServer((req,res)=>{
  // Blocking external requests at the server avoids Playwright routing,
  // which otherwise disables the browser's HTTP cache during measurements.
  res.setHeader('Content-Security-Policy',"default-src 'self' blob: data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'");
  requests.push(req.url);
  setTimeout(()=>serve(req,res),delay);
});
const catalogue=require('../features/catalog.json');
const apps=['YouTube','Facebook','ChatGPT','Amazon','eBay','Plex','Gmail','Twitch','Discord','Netflix','Spotify','Cloudflare','GitHub','Reddit','Google Photos'];
const median=samples=>[...samples].sort((a,b)=>a-b)[Math.floor(samples.length/2)];
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  const channel=['chrome','msedge'].includes(engine)?engine:undefined;
  const browser=await playwright[channel?'chromium':engine].launch({channel});
  try {
    const context=await browser.newContext({viewport:{width:1920,height:920},storageState:{
      cookies:[],origins:[{origin,localStorage:[{name:'dashboard_apps_widgets',value:JSON.stringify(
        apps.map((name,index)=>({id:'site-'+index,name,icon:'uil-globe',url:catalogue.find(item=>item.name===name).url}))
      )}]}]
    }});
    await context.addInitScript(()=>{
      function next(){
        const links=[...document.querySelectorAll('a.apps-item[href],a.instant-link[href]')];
        if(links.length===15&&links.every(a=>{
          const {left,top,width,height}=a.getBoundingClientRect();
          return width&&height&&document.elementFromPoint(left+width/2,top+height/2)?.closest('a')===a;
        })){
          performance.mark('links-usable');
          window.hasLinks=true;
        }else requestAnimationFrame(next);
      }
      requestAnimationFrame(next);
    });
    const errors=[];
    context.on('page',page=>page.on('pageerror',error=>errors.push(error.message)));
    const visit=async()=>{
      const page=await context.newPage();
      page.setDefaultTimeout(12000);
      await page.goto(origin,{waitUntil:'domcontentloaded'});
      await page.waitForFunction(()=>window.hasLinks && performance.getEntriesByName('dashboard-interactive').length);
      const result=await page.evaluate(()=>({
        interactive:Math.round(performance.getEntriesByName('dashboard-interactive')[0].startTime),
        links:Math.round(performance.getEntriesByName('links-usable')[0].startTime),
        early:Math.round(performance.getEntriesByName('dashboard-shortcuts')[0]?.startTime||0),
        blocking:performance.getEntriesByType('resource').filter(r=>/\.(js|css)(\?|$)/.test(r.name)&&r.startTime<performance.getEntriesByName('dashboard-interactive')[0].startTime).length
      }));
      if (process.env.DASH_TIMING && !process.env.DASH_SUMMARY) console.log(await page.evaluate(()=>{
        const nav=performance.getEntriesByType('navigation')[0];
        const rounded=v=>Math.round(v);
        return {
          nav:['responseStart','responseEnd','domInteractive','domContentLoadedEventStart','domContentLoadedEventEnd'].map(k=>rounded(nav[k])),
          timing:performance.getEntriesByType('resource').filter(r=>/\.(js|css|woff2|webp)(\?|$)/.test(r.name)).slice(0,8).map(r=>[new URL(r.name).pathname,rounded(r.startTime),rounded(r.responseEnd)]),
          marks:performance.getEntriesByType('mark').slice(0,32).map(r=>[r.name,rounded(r.startTime)])
        };
      }));
      return {page,...result};
    };
    const {page:seed,...cold}=await visit();
    console.log({engine,latencyMs:delay,cold});
    await seed.waitForFunction(()=>navigator.serviceWorker?.controller);
    requests.length=0;
    const samples=[];
    for(let i=0;i<repeats;i++){
      const {page,links}=await visit();
      samples.push(links);
      await page.close();
    }
    const fetched=requests.filter(url=>/^\/(?:$|index\.html|script\.|style\.|chunks\/)/.test(url));
    assert.deepEqual(fetched,[],'Cached launch should serve the entire shell locally');
    console.log({engine,tabMs:samples,medianMs:median(samples)});
    // Stop the origin itself. Firefox's Playwright offline emulation can intercept navigation before the worker.
    await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
    const {page,links}=await visit();
    assert.equal(await page.locator('a.apps-item[href]').count(),15);
    assert.deepEqual(errors,[]);
    console.log({engine,offlineMs:links});
    await context.close();
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{
  if(server.listening) { server.close(); server.closeAllConnections(); }
});
