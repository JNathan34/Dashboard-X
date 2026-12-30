// The <use> nodes can report a full bounding box even when a browser
// paints only the outlines. Compare the visible pixels with the same SVGs
// in a self-contained document, including an installation in a subfolder.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const http=require('node:http');
const {buildSync}=require('esbuild');
const {readSite,serveSite}=require('../scripts/site.cjs');
const playwright=require('playwright');

test('gradient logos retain their colours across external SVG references',{timeout:60000},async t=>{
  const files=readSite();
  const icons=[];
  let reference='';
  for (const sprite of ['home-server.svg','site-icons.svg']) {
    const raw=String(files[sprite]);
    const source=raw.replaceAll('url('+sprite+'#','url(#');
    const ids=new Set();
    // Read only top-level symbols. Several brand marks use nested symbols.
    let level=0,active;
    for (const token of source.matchAll(/<symbol\b[^>]*>|<\/symbol>|url\(#/g)) {
      if (token[0].startsWith('<symbol')) {
        if (!level++) active=token[0].match(/\bid="([^"]+)"/)?.[1];
      } else if (token[0]==='</symbol>') {
        level--;
      } else if (active) ids.add(active);
    }
    assert.equal(level,0);
    const key=sprite.replace('.svg','');
    for (const id of ids) icons.push({id,key});
    // Namespace definitions so an identically named home service cannot
    // overwrite a directory logo in the reference document.
    reference+=source.replace('<svg ','<svg style="position:absolute;width:0;height:0" ')
      .replaceAll(' id="',' id="'+key+'-')
      .replaceAll('url(#','url(#'+key+'-')
      .replaceAll('href="#','href="#'+key+'-');
  }
  assert.ok(icons.length>=70);
  const library=buildSync({entryPoints:['features/local-icon.js'],bundle:true,write:false,format:'iife',globalName:'art'}).outputFiles[0].text;
  const style='<!doctype html><style>body{margin:0;background:#182033}main{width:640px;display:grid;grid-template-columns:repeat(10,64px)}main :is(svg,img){width:54px;height:54px;margin:5px;object-fit:contain}</style>';
  files['index.html']=Buffer.from(style+'<main></main><script>'+library+
    ';document.querySelector("main").innerHTML='+JSON.stringify(icons)+'.map(o=>art.localIcon("site-"+o.id)).join("")</script>');
  files['comparison.html']=Buffer.from(style+reference+'<main>'+icons.map(({id,key})=>
    '<svg viewBox="0 0 24 24"><use width="24" height="24" href="#'+key+'-'+id+'"/></svg>').join('')+'</main>');
  const folder='/tools/start/',missing=[];
  const serve=serveSite(files,folder);
  const server=http.createServer((req,res)=>{
    if (req.url==='/favicon.ico') return res.writeHead(204).end();
    res.on('finish',()=>{if (res.statusCode!==200) missing.push(req.url);});
    serve(req,res);
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>{server.close();server.closeAllConnections();});
  const engine=process.env.DASH_BROWSER||'chrome';
  const browser=await (['chrome','msedge'].includes(engine)?
    playwright.chromium.launch({channel:engine}):playwright[engine].launch());
  t.after(()=>browser.close());
  const p=await browser.newPage({viewport:{width:680,height:640}});
  const base='http://127.0.0.1:'+server.address().port+folder;
  const render=async url=>{
    await p.goto(base+url);
    await p.waitForFunction(n=>{
      const drawn=document.querySelectorAll('main svg,main img');
      return drawn.length===n && [...drawn].every(el=>el instanceof HTMLImageElement?el.naturalWidth>0:el.getBBox().width>0);
    },icons.length,{timeout:10000});
    await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
    return (await p.locator('main').screenshot()).toString('base64');
  };
  const onDisk=await render('?page=home');
  const expected=await render('comparison.html');
  const mismatches=await p.evaluate(async({onDisk,expected,icons})=>{
    const pixels=async data=>{
      const image=new Image();
      image.src='data:image/png;base64,'+data;
      await image.decode();
      const canvas=document.createElement('canvas');
      canvas.width=image.width;
      canvas.height=image.height;
      const ctx=canvas.getContext('2d');
      ctx.drawImage(image,0,0);
      return ctx.getImageData(0,0,image.width,image.height).data;
    };
    const a=await pixels(onDisk),b=await pixels(expected);
    return icons.map(({id},i)=>{
      let difference=0,colour=0;
      for (let y=0;y<64;y++) for (let x=0;x<64;x++) {
        const p=((Math.floor(i/10)*64+y)*640+(i%10)*64+x)*4;
        for (let c=0;c<3;c++) {
          difference+=Math.abs(a[p+c]-b[p+c]);
          colour+=Math.abs(b[p+c]-[24,32,51][c]);
        }
      }
      return {id,error:Math.round(difference/Math.max(1,colour)*100),colour};
    }).filter(row=>row.error>6||row.colour<10000);
  },{onDisk,expected,icons});
  assert.deepEqual(missing,[]);
  assert.deepEqual(mismatches,[]);
});
