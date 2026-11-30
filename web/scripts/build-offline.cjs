// SPDX-License-Identifier: AGPL-3.0-or-later
// Only application resources are listed. ROMs, saves and source archives are excluded.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),files=[];
// Provider changes must be deliberately rebuilt/reviewed before app packaging.
const startMigration=require('node:child_process').spawnSync(process.execPath,[path.join(__dirname,'start-save-migrate/build.mjs'),'--check'],{stdio:'inherit',windowsHide:true});
if(startMigration.status!==0)process.exit(startMigration.status||1);
const startFormat=require('node:child_process').spawnSync(process.execPath,[path.join(__dirname,'start-save-format/check.mjs')],{stdio:'inherit',windowsHide:true});
if(startFormat.status!==0)process.exit(startFormat.status||1);
require('./build-diagnostic-sources.cjs').buildDiagnosticSources(root,{check:process.argv.includes('--check')});
// Translation runs only while developing/building; --check never contacts a model.
const localization=require('node:child_process').spawnSync(process.execPath,[path.join(__dirname,'sync-i18n.mjs'),...(process.argv.includes('--check')?['--check']:[])],{stdio:'inherit',windowsHide:true});
if(localization.status!==0)process.exit(localization.status||1);
require('./build-release-notes.cjs').buildReleaseNotes(root,{check:process.argv.includes('--check')});
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name),rel=path.relative(root,p).split(path.sep).join('/');if(e.isDirectory()){if(!['sources','scripts','tests','node_modules','.git','test-results','playwright-report'].includes(e.name))walk(p);}else if((/\.(js|mjs|css|html|json|png|svg|wasm|data|webmanifest|txt|md|glsl)$/.test(e.name)||e.name==='LICENSE'||rel==='vendor/pdfjs/cmaps.zip')&&!['offline-manifest.js','sw.js','RELEASE_CONTENT.json','RELEASE_REVIEW.json'].includes(rel))files.push(rel);}}
walk(root);files.sort();const buildTag=/<meta name="app-build" content="[^"]*">/,placeholder='<meta name="app-build" content="0000000000000000">',versionTag=/<meta name="app-version" content="[^"]*">/;
const appVersion=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8')).version;
if(!/^\d+\.\d+\.\d+$/.test(appVersion))throw Error('Invalid release version in package.json');
const indexPath=path.join(root,'index.html'),originalIndex=fs.readFileSync(indexPath,'utf8');if(!buildTag.test(originalIndex)||!versionTag.test(originalIndex))throw Error('Missing app version/build marker');
const index=originalIndex.replace(versionTag,`<meta name="app-version" content="${appVersion}">`);
const workerPath=path.join(root,'sw.js'),originalWorker=fs.readFileSync(workerPath,'utf8'),workerTag=/\/\/ App build: [a-f0-9]{16}/,workerPlaceholder='// App build: 0000000000000000';
if(!workerTag.test(originalWorker))throw Error('Missing worker build marker');
const hash=crypto.createHash('sha256');let bytes=0;for(const f of files){const b=f==='index.html'?Buffer.from(index.replace(buildTag,placeholder)):fs.readFileSync(path.join(root,f));hash.update(f);hash.update(b);bytes+=b.length;}hash.update(originalWorker.replace(workerTag,workerPlaceholder));
const version=hash.digest('hex').slice(0,16),nextIndex=index.replace(buildTag,`<meta name="app-build" content="${version}">`);
if(process.argv.includes('--check'))require('node:assert/strict').equal(originalIndex,nextIndex,'HTML version/build marker is stale');else fs.writeFileSync(indexPath,nextIndex);
const nextWorker=originalWorker.replace(workerTag,`// App build: ${version}`);
if(process.argv.includes('--check'))require('node:assert/strict').equal(originalWorker,nextWorker,'Worker build marker is stale');else fs.writeFileSync(workerPath,nextWorker);
const integrity=Object.fromEntries(files.map(file=>[file,'sha256-'+crypto.createHash('sha256').update(file==='index.html'?nextIndex:fs.readFileSync(path.join(root,file))).digest('base64')]));
// Include UI dependencies and their notices alongside the engines used by offline imports.
const shellDependencies=new Set(['licenses/Lucide-ISC-Feather-MIT.txt','licenses/SortableJS-MIT.txt','vendor/lucide/icons.js','vendor/start-save-migrate/engine.js','vendor/start-save-migrate/manifest.js','vendor/start-save-format/engine.js']);
const developerDocs=new Set(['ARCHITECTURE.md','LOCALIZATION_REVIEW.md','RELEASE_VALIDATION.md']);
const shell=files.filter(f=>!developerDocs.has(f)&&(shellDependencies.has(f)||f.startsWith('vendor/sortable/')||(!f.startsWith('vendor/')&&!f.startsWith('assets/skins/')&&!f.startsWith('cores/')&&!f.startsWith('licenses/'))));
const sizes=Object.fromEntries(files.map(file=>[file,file==='index.html'?Buffer.byteLength(nextIndex):fs.statSync(path.join(root,file)).size]));
const playback=files.filter(f=>!developerDocs.has(f)&&!f.startsWith('assets/skins/')&&!f.startsWith('cores/')&&!f.startsWith('vendor/pdfjs/'));
playback.push('cores/mgba/mgba.js'); // Static script in index.html; runtime WASM is selected by core.
const content='// Generated by scripts/build-offline.cjs. No user content.\nself.APP_OFFLINE = '+JSON.stringify({version,files,shell,playback,bytes,integrity,sizes})+';\n';
if(process.argv.includes('--check'))require('node:assert/strict').equal(fs.readFileSync(path.join(root,'offline-manifest.js'),'utf8'),content,'Offline manifest is stale');
else fs.writeFileSync(path.join(root,'offline-manifest.js'),content);
console.log(`Offline manifest: ${files.length} application files, ${(bytes/1048576).toFixed(1)} MiB.`);
