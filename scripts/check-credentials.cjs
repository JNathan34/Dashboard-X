// Local, offline check. Report the source and credential type, never the value.
const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');

const patterns=[
  ['Google API key',/AIza[A-Za-z0-9_-]{35}/],
  ['Google OAuth client secret',/GOCSPX-[A-Za-z0-9_-]{24,}/],
  ['Google OAuth access token',/ya29\.[A-Za-z0-9_.-]{30,}/],
  ['AI provider key',/(?:sk-(?:[a-z0-9]+-)*|gsk_|xai-)[A-Za-z0-9_-]{24,}/],
  ['GitHub token',/(?:gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{68,})/],
  ['Private key',/-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY-----\s+[A-Za-z0-9+/]{32}/]
];

function check(name,data) {
  const text=Buffer.isBuffer(data)?data.toString('latin1'):String(data);
  const type=patterns.find(([,pattern])=>pattern.test(text))?.[0];
  if (type) throw Error(type+' detected in '+JSON.stringify(name)+'. Remove the credential before publishing.');
}
function checkFiles(files) {
  for(const [name,data] of Object.entries(files)) check(name,data);
}

function scan(dir=root,staged=false) {
  const git=(...args)=>execFileSync('git',args,{cwd:dir,windowsHide:true,maxBuffer:128*1024*1024});
  if (!staged && !fs.existsSync(path.join(dir,'.git'))) {
    // The package can also be built from a source archive without Git.
    const sources=['assets','chunks','features','functions','privacy','terms','scripts','server','tests'];
    const visit=folder=>{
      for(const file of fs.readdirSync(folder,{withFileTypes:true})) {
        const full=path.join(folder,file.name);
        if(file.isDirectory()&&(folder!==dir||sources.includes(file.name))) visit(full);
        if(file.isFile()&&!/^(\.env|private\.json|dashboard-private\.json|\.dev\.vars)/.test(file.name)) {
          check(path.relative(dir,full),fs.readFileSync(full));
        }
      }
    };
    visit(dir);
    return;
  }
  const names=git('ls-files','-z','--cached',...(staged?[]:['--others','--exclude-standard']))
    .toString('utf8').split('\0').filter(Boolean);
  if (!staged) {
    for(const name of names) {
      const full=path.join(dir,name);
      if(fs.lstatSync(full,{throwIfNoEntry:false})?.isFile()) check(name,fs.readFileSync(full));
    }
    return;
  }
  // Read the index itself, even with partially staged work or an unstaged fix.
  const stagedNames=git('diff','--cached','--name-only','--diff-filter=ACMRT','-z').toString('utf8').split('\0');
  const tracked=new Set(names);
  for(const name of stagedNames) if(name && tracked.has(name)) check(name,git('show',':'+name));
}
if (require.main===module) {
  try {
    scan(root,process.argv.includes('--staged'));
    console.log('Credential scan passed.');
  } catch(error) {
    console.error(error.message);
    process.exitCode=1;
  }
}
module.exports={check,checkFiles,scan};
