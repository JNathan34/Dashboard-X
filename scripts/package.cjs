const {zipSync,unzipSync}=require('fflate');
const fs=require('node:fs');
const path=require('node:path');
const {root,readSite}=require('./site.cjs');
const {checkFiles}=require('./check-credentials.cjs');
const site=readSite();
const output=path.join(root,'dist');
fs.mkdirSync(output,{recursive:true});

function pack(name,files) {
  checkFiles(files);
  const zip=zipSync(files,{level:9,mtime:new Date(2020,0,1)});
  const check=unzipSync(zip);
  if (Object.keys(check).length!==Object.keys(files).length || Object.keys(files).some(name=>!files[name].equals(check[name]))) {
    throw Error('ZIP verification failed.');
  }
  const target=path.join(output,name+'.zip');
  fs.writeFileSync(target,zip);
  console.log('Verified '+Object.keys(files).length+' files in '+target+' ('+(zip.length/1048576).toFixed(2)+' MiB).');
}

pack('Dashboard-X',site);
// Keep the optional server separate. No runtime secrets, deployment settings,
// source tree, build tooling or installed dependencies go into either ZIP.
const server=Object.fromEntries(Object.entries(site).map(([name,data])=>['public/'+name,data]));
for (const file of ['server.mjs','metrics.mjs','session.mjs','google.mjs','media.mjs','queue.mjs','uptime.mjs']) {
  server[file]=fs.readFileSync(path.join(root,'server',file));
}
pack('Dashboard-X-Server',server);
