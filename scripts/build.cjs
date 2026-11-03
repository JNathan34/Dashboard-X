const { build } = require('esbuild');
const fs = require('node:fs/promises');
const path = require('node:path');
const { createHash } = require('node:crypto');

Promise.all([
  build({ entryPoints: ['script.js'], outdir: '.', entryNames: '[name].min', chunkNames: 'chunks/[name]-[hash]',
    bundle: true, splitting: true, format: 'esm', metafile: true, minify: true, target: 'es2020', legalComments: 'none' }),
  build({ entryPoints: ['style.css'], outfile: 'style.min.css', minify: true, target: 'es2020', legalComments: 'none' }),
]).then(async ([result]) => {
  const chunks = Object.keys(result.metafile.outputs).filter(file => file.startsWith('chunks/'));
  const worker = await fs.readFile('sw.js', 'utf8');
  const release = worker.match(/const APP_CACHE_VERSION = '(dashboard-x-v\d+)(?:-[a-f0-9]+)?';/)[1];
  const revision = createHash('sha256');
  revision.update(worker.replace(/const APP_CACHE_VERSION = '[^']+';/, '')
    .replace(/\/\/ BEGIN GENERATED CHUNKS[\s\S]*?\/\/ END GENERATED CHUNKS/, ''));
  for (const file of ['index.html', 'script.min.js', 'style.min.css', ...chunks.sort()]) revision.update(await fs.readFile(file));
  const version = `${release}-${revision.digest('hex').slice(0, 12)}`;
  await fs.writeFile('sw.js', worker.replace(/const APP_CACHE_VERSION = '[^']+';/, `const APP_CACHE_VERSION = '${version}';`)
    .replace(/\/\/ BEGIN GENERATED CHUNKS[\s\S]*?\/\/ END GENERATED CHUNKS/,
      '// BEGIN GENERATED CHUNKS\n' + chunks.map(file => `  './${file}',`).join('\n') + '\n  // END GENERATED CHUNKS'));
  // Remove only obsolete generated chunk files in this checkout's chunks folder.
  const chunksDir = path.resolve('chunks');
  if (chunksDir !== path.join(process.cwd(), 'chunks')) throw Error('Invalid chunk output path');
  for (const file of await fs.readdir(chunksDir)) {
    if (/^[\w-]+-[A-Z0-9]{8}\.js$/.test(file) && !chunks.includes(`chunks/${file}`)) await fs.unlink(path.join(chunksDir, file));
  }
  console.log(`Built ${version} with ${chunks.length} deferred chunks.`);
}).catch(error => { console.error(error); process.exitCode = 1; });
