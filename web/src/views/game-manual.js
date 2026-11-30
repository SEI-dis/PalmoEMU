// SPDX-License-Identifier: AGPL-3.0-or-later
// ManicEMU's GameplayManualsView remembers the page and zoom per game.
// Render one local page at a time with PalmoEMU's bundled PDF.js.
import {tr} from '../i18n/index.js';
import {icon,escapeHTML as esc} from '../shared.js';
import {readGameManual,writeGameManual} from '../storage/storage.js';
import {readSkinZip} from '../skins/skin-zip.js';

const zooms=[.5,.75,1,1.25,1.5,2];
const readingError=()=>new Error(tr('PDFを開けませんでした。'));
// The PDF worker asks for named resources. Only a fixed same-origin archive
// is fetched, and only when a page actually needs a built-in CMap.
class ManualBinaryDataFactory{
 async fetch({kind,filename}){
  if(kind!=='cMapUrl')throw readingError();
  this.maps??=fetch(new URL('../../vendor/pdfjs/cmaps.zip',import.meta.url),{redirect:'error'}).then(async response=>{
   if(!response.ok)throw readingError();
   return readSkinZip(await response.arrayBuffer());
  });
  const data=(await this.maps).get(filename);
  if(!data||!filename.endsWith('.bcmap'))throw readingError();
  return data.slice();
 }
}
const openPDF=async(source,loadingTask)=>{
 const size=source instanceof Blob?source.size:source?.byteLength;
 if(!size||size>64*1024*1024)throw Error(tr('64 MiB以下のPDFを選んでください。'));
 const pdf=await import('../../vendor/pdfjs/pdf.mjs');
 pdf.GlobalWorkerOptions.workerSrc=new URL('../../vendor/pdfjs/pdf.worker.mjs',import.meta.url).href;
 const bytes=new Uint8Array(source instanceof Blob?await source.arrayBuffer():source);
 const task=pdf.getDocument({data:bytes,isEvalSupported:false,useWasm:false,BinaryDataFactory:ManualBinaryDataFactory,
  disableFontFace:true,useSystemFonts:true,useWorkerFetch:false,stopAtErrors:true,isOffscreenCanvasSupported:false,
  isImageDecoderSupported:false,maxImageSize:16*1024*1024,canvasMaxAreaInBytes:16*1024*1024});
 if(!loadingTask(task)){await task.destroy();throw readingError();}
 try{return await task.promise;}catch{await task.destroy();throw readingError();}
};

export function openGameManual(game,opener){
 if(document.querySelector('.game-manual[open]'))return;
 const parent=opener.closest('dialog'),dialog=document.createElement('dialog');
 dialog.className='game-manual';dialog.setAttribute('aria-labelledby','game-manual-title');
 dialog.innerHTML=`<header class="sheet-head"><h2 id="game-manual-title">${esc(tr('説明書・攻略PDF'))}</h2><button class="circle" type="button" data-manual-close aria-label="${esc(tr('閉じる'))}">${icon('close')}</button></header>
 <div class="manual-controls" hidden><button type="button" data-manual-prev aria-label="${esc(tr('前のページ'))}">‹</button><label><input type="number" data-manual-page min="1" aria-label="${esc(tr('ページ'))}"> / <span data-manual-pages></span></label><button type="button" data-manual-next aria-label="${esc(tr('次のページ'))}">›</button><select data-manual-zoom aria-label="${esc(tr('表示倍率'))}">${zooms.map(z=>`<option value="${z}">${z*100}%</option>`).join('')}</select></div>
 <div class="manual-paper" hidden></div><p data-manual-status class="sheet-note" role="status"></p>
 <div class="manual-actions"><button class="secondary" type="button" data-manual-choose></button><button class="text-button danger" data-manual-remove type="button" hidden>${esc(tr('削除'))}</button><input type="file" data-manual-file accept=".pdf,application/pdf" hidden></div>
 <p data-manual-note class="sheet-note" hidden>${esc(tr('PDFはセーブのバックアップに含まれません。'))}</p>
 <div data-manual-confirm hidden><p class="sheet-note">${esc(tr('このゲームのPDFを削除しますか？'))}</p><div class="sheet-actions"><button type="button" class="secondary" data-manual-cancel>${esc(tr('キャンセル'))}</button><button type="button" class="secondary danger" data-manual-delete>${esc(tr('削除'))}</button></div></div>`;
 const el=name=>dialog.querySelector('[data-manual-'+name+']');
 const controls=dialog.querySelector('.manual-controls'),paper=dialog.querySelector('.manual-paper'),actions=dialog.querySelector('.manual-actions');
 let info=null,doc=null,pendingTask=null,renderJob=null,renderId=0,loading=true,closed=false,lastWidth=0;
 function status(text=''){el('status').textContent=text;el('status').hidden=!text;}
 function sync(){
  controls.hidden=!doc;paper.hidden=!doc;
  el('choose').textContent=info?tr('選び直す'):tr('PDFを選ぶ');
  el('note').hidden=!!info||loading;el('remove').hidden=!info;
  for(const button of [...actions.querySelectorAll('button'),...controls.querySelectorAll('input,select,button')])button.disabled=loading;
  if(!doc)return;
  el('page').value=String(info.page);el('page').max=doc.numPages;el('pages').textContent=doc.numPages;
  el('prev').disabled=loading||info.page<=1;el('next').disabled=loading||info.page>=doc.numPages;el('zoom').value=String(info.zoom);
 }
 function cancelRender(){++renderId;renderJob?.cancel();renderJob=null;}
 // Limit dimensions and pixel count even for high-DPI displays, very tall
 // document pages, or high zoom. CSS keeps the requested reading scale.
 async function draw(documentPDF,pageNumber,zoom){
  cancelRender();const request=renderId,page=await documentPDF.getPage(pageNumber);
  if(closed||request!==renderId)return;
  const base=page.getViewport({scale:1});
  const width=Math.max(1,(paper.clientWidth||actions.clientWidth)*zoom),ratio=width/base.width;
  const scale=Math.min(ratio*Math.min(devicePixelRatio||1,2),3072/Math.max(base.width,base.height),Math.sqrt(4e6/(base.width*base.height)));
  if(!Number.isFinite(scale)||scale<=0)throw readingError();
  const viewport=page.getViewport({scale}),canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.ceil(viewport.width));canvas.height=Math.max(1,Math.ceil(viewport.height));canvas.style.width=width+'px';
  const job=page.render({canvasContext:canvas.getContext('2d',{alpha:false}),viewport,background:'white'});
  renderJob=job;
  try{await job.promise;if(closed||request!==renderId)return;return canvas;}
  catch(e){if(closed||request!==renderId||e?.name==='RenderingCancelledException')return;throw readingError();}
  finally{if(renderJob===job)renderJob=null;page.cleanup();}
 }
 function display(canvas){paper.replaceChildren(canvas);paper.scrollTop=0;paper.scrollLeft=0;}
 async function redraw(){
  if(!doc||loading||closed)return;
  const request=doc;
  try{const canvas=await draw(doc,info.page,info.zoom);if(canvas){display(canvas);status();}}
  catch(e){if(!closed&&doc===request){paper.replaceChildren();status(e.message);}}
 }
 function navigate(page,zoom){
  if(!doc||loading||closed)return;
  page=Number.isInteger(page)?Math.min(doc.numPages,Math.max(1,page)):info.page;
  if(info.page===page&&info.zoom===zoom){sync();return;}
  info={...info,page,zoom};sync();void redraw();
  void writeGameManual(game.id,info.revision,info).catch(e=>{if(!closed)status(e.message);});
 }
 // Keep the last registered manual intact until the new first page actually
 // renders and the replacement transaction, including its Blob, commits.
 async function load(file,saved){
  loading=true;sync();status(tr('読み込み中…'));let candidate;
  try{
   candidate=await openPDF(file,task=>{if(closed)return false;pendingTask=task;return true;});
   if(closed)return;
   const next=saved?{...saved,page:Math.min(candidate.numPages,Math.max(1,saved.page||1)),zoom:zooms.includes(saved.zoom)?saved.zoom:1}:{revision:crypto.randomUUID(),page:1,zoom:1};
   const canvas=await draw(candidate,next.page,next.zoom);
   if(closed||!canvas)return;
   if(!saved){
    const previous=info?.revision;
    try{await writeGameManual(game.id,previous,next,file.slice(0,file.size,'application/pdf'));}
    catch(e){
     // As with large ROMs, some WebKit builds cannot persist Blob records.
     if(e.name!=='UnknownError')throw e;
     const bytes=await file.arrayBuffer();if(closed)return;
     await writeGameManual(game.id,previous,next,bytes);
    }
   }
   if(closed)return;
   const old=doc;doc=candidate;candidate=null;void old?.loadingTask.destroy().catch(()=>{});
   info=next;display(canvas);status();
  }catch(e){if(!closed)status(e.message||tr('PDFを開けませんでした。'));}
  finally{pendingTask=null;void candidate?.loadingTask.destroy().catch(()=>{});if(!closed){loading=false;sync();lastWidth=paper.clientWidth;}}
 }
 el('prev').onclick=()=>navigate(info.page-1,info.zoom);el('next').onclick=()=>navigate(info.page+1,info.zoom);
 el('page').onchange=()=>navigate(el('page').valueAsNumber,info.zoom);
 el('page').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();el('page').blur();}};
 el('zoom').onchange=()=>navigate(info.page,Number(el('zoom').value));
 el('choose').onclick=()=>el('file').click();
 el('file').onchange=()=>{const file=el('file').files[0];el('file').value='';if(file)void load(file);};
 function confirmDelete(show){el('confirm').hidden=!show;actions.hidden=show;(show?el('cancel'):el('remove')).focus();}
 el('remove').onclick=()=>confirmDelete(true);el('cancel').onclick=()=>confirmDelete(false);
 el('delete').onclick=async()=>{
  if(loading)return;
  loading=true;confirmDelete(false);sync();
  try{await writeGameManual(game.id,info.revision,null);if(closed)return;
   cancelRender();void doc?.loadingTask.destroy().catch(()=>{});doc=null;info=null;paper.replaceChildren();status();el('choose').focus();
  }catch(e){if(!closed)status(e.message);}finally{if(!closed){loading=false;sync();}}
 };
 const observer=new ResizeObserver(()=>{const width=paper.clientWidth;if(!width||width===lastWidth)return;lastWidth=width;void redraw();});
 function close(){dialog.close();cleanup();}
 function parentClosed(){if(!parent.open||!opener.isConnected)close();}
 function cleanup(){
  if(closed)return;
  closed=true;cancelRender();observer.disconnect();parent.removeEventListener('close',parentClosed);
  void pendingTask?.destroy().catch(()=>{});void doc?.loadingTask.destroy().catch(()=>{});dialog.remove();if(opener.isConnected&&parent.open)opener.focus({preventScroll:true});
 }
 el('close').onclick=close;dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
 dialog.addEventListener('close',cleanup,{once:true});parent.addEventListener('close',parentClosed);
 document.body.append(dialog);dialog.showModal();observer.observe(paper);sync();status(tr('読み込み中…'));
 void readGameManual(game.id).then(result=>{
  if(closed)return;
  info=result.info;if(info)return load(result.file,info);
  loading=false;sync();status();
 }).catch(e=>{if(!closed){status(e.message);el('choose').disabled=true;}});
}
