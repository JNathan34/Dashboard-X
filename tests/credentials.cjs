const {test}=require('node:test');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {mkdtempSync,writeFileSync,rmSync}=require('node:fs');
const {tmpdir}=require('node:os');
const {join}=require('node:path');
const {check,checkFiles,scan}=require('../scripts/check-credentials.cjs');

test('release scan catches keys in scripts and bundles without printing their values',()=>{
  const fake='AIza'+'0'.repeat(35);
  for(const secret of [fake,'GOCSPX-'+'1'.repeat(26),'sk-proj-'+'2'.repeat(50),'gsk_'+'3'.repeat(40),
    '-----BEGIN PRIVATE KEY-----\n'+'4'.repeat(44)]) {
    assert.throws(()=>checkFiles({'public/chunks/feature.js':Buffer.from('x="'+secret+'"')}),
      e=>e.message.includes('public/chunks/feature.js')&&!e.message.includes(secret));
  }
  assert.doesNotThrow(()=>check('index.html','123.example.apps.googleusercontent.com'));
});

test('credential check reads the actual index, including partial staging',t=>{
  const repo=mkdtempSync(join(tmpdir(),'dashboard-credential-test-'));
  t.after(()=>rmSync(repo,{recursive:true,force:true}));
  const git=(...args)=>execFileSync('git',args,{cwd:repo,windowsHide:true});
  git('init','--quiet');
  const file=join(repo,'example.js');
  writeFileSync(file,'AIza'+'0'.repeat(35));
  git('add','example.js');
  writeFileSync(file,'safe');
  assert.throws(()=>scan(repo,true),/Google API key/);
  assert.doesNotThrow(()=>scan(repo));
  git('add','example.js');
  assert.doesNotThrow(()=>scan(repo,true));
});
