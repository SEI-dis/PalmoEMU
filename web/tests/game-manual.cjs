// SPDX-License-Identifier: AGPL-3.0-or-later
// Original coloured pages, a nonembedded standard Japanese font, and a test ROM.
const assert=require('node:assert/strict'),runtime=require('./browser-runtime.cjs'),{cartridge}=require('./link.cjs');
const engine=process.env.BROWSER_ENGINE||'chromium';
function manual(){
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Count 3 /Kids [3 0 R 5 0 R 7 0 R] >>'];
 for(const color of ['1 0 0','0 0 1']){
  const ink=color+' rg 0 0 300 400 re f';
  objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Resources << >> /Contents '+(objects.length+2)+' 0 R >>','<< /Length '+ink.length+' >>\nstream\n'+ink+'\nendstream');
 }
 const words='BT /JP 24 Tf 20 240 Td <8AAC660E66F8> Tj ET'; // 説明書
 objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Resources << /Font << /JP 9 0 R >> >> /Contents 8 0 R >>',
  '<< /Length '+words.length+' >>\nstream\n'+words+'\nendstream',
  '<< /Type /Font /Subtype /Type0 /BaseFont /HeiseiMin-W3 /Encoding /UniJIS-UCS2-H /DescendantFonts [10 0 R] >>',
  '<< /Type /Font /Subtype /CIDFontType0 /BaseFont /HeiseiMin-W3 /CIDSystemInfo << /Registry (Adobe) /Ordering (Japan1) /Supplement 2 >> /DW 1000 >>');
 const offsets=[0];let text='%PDF-1.4\n';
 for(const [i,obj] of objects.entries()){offsets.push(text.length);text+=(i+1)+' 0 obj\n'+obj+'\nendobj\n';}
 const xref=text.length;text+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('');
 return Buffer.from(text+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
}
(async()=>{
 const b=await runtime[engine].launch({headless:true,...(engine==='chromium'?{channel:process.env.BROWSER_CHANNEL||'msedge'}:{})});
 try{
  const c=await b.newContext({viewport:{width:320,height:700},serviceWorkers:'block'}),p=await c.newPage(),errors=[];
  const cmapRequests=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(r.url().endsWith('/vendor/pdfjs/cmaps.zip'))cmapRequests.push(r.url());});
  await p.goto(process.env.TEST_URL||'http://127.0.0.1:4173/');await p.locator('#add-first').waitFor();
  await p.locator('#rom-input').setInputFiles({name:'Manual test.gba',mimeType:'application/octet-stream',buffer:Buffer.from(cartridge(27,992))});
  await p.locator('.game-launch').click();
  const open=()=>p.locator('[data-action=manual]').click(),button=name=>p.locator('.game-manual[open] [data-manual-'+name+']'),close=()=>button('close').click();
  const pageColor=async channel=>{await p.waitForFunction(channel=>{
   const canvas=document.querySelector('.game-manual[open] .manual-paper canvas');if(!canvas)return false;
   const pixel=canvas.getContext('2d').getImageData(5,5,1,1).data;
   return pixel[channel]>240&&pixel[(channel+2)%3]<10;
  },channel);};
  await open();await button('choose').waitFor();await button('file').setInputFiles({name:'Guide.pdf',mimeType:'application/pdf',buffer:manual()});
  await pageColor(0);assert.equal(await button('pages').textContent(),'3');await button('next').click();await pageColor(2);
  assert.equal(cmapRequests.length,0,'Opening the app and pages without CJK do not fetch CMaps');
  await button('next').click();
  await p.waitForFunction(()=>{
   const canvas=document.querySelector('.game-manual .manual-paper canvas');if(!canvas)return false;
   const pixels=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
   let dark=0;for(let i=0;i<pixels.length;i+=4)if(pixels[i]<160&&pixels[i+1]<160&&pixels[i+2]<160&&pixels[i+3]===255)dark++;
   return dark>25;
  });
  assert.equal(cmapRequests.length,1);assert.equal(new URL(cmapRequests[0]).origin,new URL(p.url()).origin);
  await button('prev').click();await pageColor(2);await button('zoom').selectOption('1.5');await close();
  await open();await pageColor(2);assert.equal(await button('page').inputValue(),'2');assert.equal(await button('zoom').inputValue(),'1.5');
  await button('file').setInputFiles({name:'Broken.pdf',mimeType:'application/pdf',buffer:Buffer.from('not a PDF')});
  await p.getByText('PDFを開けませんでした。',{exact:true}).waitFor();await pageColor(2);
  await close();assert.equal(await p.locator('.game-info-play').isVisible(),true);
  await p.locator('.game-info-play').click();await p.locator('#loading').waitFor({state:'hidden'});await p.locator('#player-menu').click();
  await open();await pageColor(2);await close();assert.ok(await p.locator('[data-action=play]').isVisible());await p.locator('[data-action=exit]').click();
  await p.locator('#player').waitFor({state:'hidden'});
  const result=await p.evaluate(async()=>{
   const db=await import('./src/storage/storage.js'),{offlineGamePlan}=await import('./src/updates/offline-plan.js'),[source]=await db.all('library');
   const getPlan=()=>db.anyGameManual().then(hasManual=>offlineGamePlan([source],{},{width:320,height:700,hasManual}));
   const offline=(await getPlan()).files.filter(file=>file.startsWith('vendor/pdfjs/'));
   const {importROM}=await import('./src/library/rom-import.js'),{prepareROMUpdate}=await import('./src/library/rom-update.js'),{hash}=await import('./src/shared.js');
   const file=new File([new Uint8Array([1,2,3,7])],'Manual v2.gba'),target=(await importROM(file,'gba',null,{inspectOnly:true})).game;
   const bytes=new Uint8Array([3]);await db.put('saves',source.id,{bytes,at:12,hash:await hash(bytes)});
   await importROM(file,'gba',null,{updatePlan:await prepareROMUpdate(source.id,target)});
   const {info,file:pdf}=await db.readGameManual(target.id);await db.removeGame(target.id);
   return {offline,position:[info.page,info.zoom],header:await new Blob([pdf.slice(0,4)]).text(),deleted:!(await db.readGameManual(target.id)).file,original:await db.anyGameManual()};
  });
  assert.deepEqual(result,{offline:['vendor/pdfjs/pdf.mjs','vendor/pdfjs/pdf.worker.mjs','vendor/pdfjs/cmaps.zip'],position:[2,1.5],header:'%PDF',deleted:true,original:true});
  await p.locator('.game-launch').first().click();await open();await pageColor(2);await button('remove').click();await button('cancel').click();await pageColor(2);
  await button('remove').click();await button('delete').click();await button('note').waitFor();
  assert.equal(await p.evaluate(async()=>{const db=await import('./src/storage/storage.js');return db.anyGameManual();}),false);
  assert.deepEqual(errors,[]);console.log('PASS '+engine+' local PDF reading, persistence, rejected replacement, live menu return, selective offline dependencies, ROM update and removal.');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
