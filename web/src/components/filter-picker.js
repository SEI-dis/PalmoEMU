// SPDX-License-Identifier: AGPL-3.0-or-later
// Independent Web implementation of ManicEMU's separate preview and selection controls.
import {tr} from '../i18n/index.js';
import {escapeHTML as esc,icon} from '../shared.js';
import {VideoOutput,videoFilters} from '../rendering/video.js';

export function filterPickerControl(value){
 const [mode,title]=videoFilters.find(([id])=>id===value)||videoFilters[0];
 return `<button type="button" class="row native-row filter-trigger" data-setting="filter" value="${mode}" aria-haspopup="dialog" aria-describedby="video-filter-note">${icon('image')}<span class="native-label">${esc(tr('映像フィルター'))}</span><span class="native-value value">${esc(title)}</span>${icon('chevron')}</button>`;
}

// Original pixel landscape, kept at native resolution so fine lines, edges and
// solid colours can be compared even before the library contains any games.
function sampleFrame(){
 const canvas=document.createElement('canvas');canvas.width=96;canvas.height=64;
 const ctx=canvas.getContext('2d');
 const rect=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
 rect(0,0,96,64,'#83c9dc');
 rect(66,9,10,10,'#ffe7a0');rect(64,11,14,6,'#ffe7a0');
 for(let x=0;x<96;x++){
  const ridge=Math.min(Math.abs(x-18)+19,Math.abs(x-68)+15,39);
  rect(x,ridge,1,47-ridge,'#668eaa');
  const hill=Math.min(Math.floor(Math.abs(x-46)*.65)+27,44);
  rect(x,hill,1,50-hill,'#447c79');
 }
 rect(0,46,96,18,'#659464');
 for(let y=47;y<64;y++){
  const x=51+(y-47)-(y-47)*(y-47)*.14;
  rect(Math.round(x),y,4+Math.floor((y-47)*.8),1,'#eed49b');
 }
 for(const [x,y] of [[11,40],[28,45],[77,43],[85,51]]){
  rect(x-1,y+4,3,5,'#514735');
  for(let i=0;i<8;i++)rect(x-Math.floor(i/2),y-4+i,1+2*Math.floor(i/2),1,'#28594a');
  rect(x-4,y+4,9,2,'#28594a');
 }
 return ctx.getImageData(0,0,96,64);
}

function previewFrame(video){
 if(!video)return sampleFrame();
 if(!video.preview&&video.sourceImage)return video.sourceImage;
 const canvas=document.createElement('canvas');canvas.width=video.width;canvas.height=video.height;
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
 ctx.drawImage(video.preview||video.canvas,0,0,canvas.width,canvas.height);
 return ctx.getImageData(0,0,canvas.width,canvas.height);
}

const eye='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12Q12-3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';

export function openFilterPicker(trigger,video,strength){
 const dialog=document.createElement('dialog');dialog.className='filter-picker';
 const heading=esc(tr('映像フィルター'));
 dialog.setAttribute('aria-label',tr('映像フィルター'));
 dialog.innerHTML=`<header class="filter-heading"><h2>${heading}</h2><button type="button" class="circle" aria-label="${esc(tr('閉じる'))}">${icon('close')}</button></header>
 <div class="filter-preview"><canvas role="img"></canvas><p role="status" hidden>${esc(tr('プレビューを表示できません'))}</p></div>
 <div class="filter-options">${videoFilters.map(([mode,title])=>`<div class="filter-option">
 <label for="filter-mode-${mode}">${esc(title)}</label><button type="button" data-preview-filter="${mode}" aria-pressed="false" aria-label="${esc(tr`${title}をプレビュー`)}">${eye}</button>
 <input type="radio" name="video-filter" id="filter-mode-${mode}" value="${mode}" ${trigger.value===mode?'checked':''}></div>`).join('')}</div>`;
 const frame=dialog.querySelector('.filter-preview'),canvas=frame.querySelector('canvas'),message=frame.querySelector('p');
 const parent=trigger.closest('dialog');
 let output,image;
 function preview(mode){
  const title=videoFilters.find(([id])=>id===mode)[1];
  for(const button of dialog.querySelectorAll('[data-preview-filter]'))button.setAttribute('aria-pressed',String(mode===button.dataset.previewFilter));
  frame.dataset.mode=mode;canvas.setAttribute('aria-label',tr`${title}をプレビュー`);
  try{
   image??=previewFrame(video);
   if(!output){
    frame.style.setProperty('--preview-aspect',String(image.width/image.height));
    output=new VideoOutput(canvas,image.width,image.height);
    output.setStrength(strength??.5);
   }
   output.setMode(mode);
   if(!output.sourceImage)output.draw(image);
   canvas.hidden=false;message.hidden=true;
  }catch{
   output?.dispose();output=null;canvas.hidden=true;message.hidden=false;
  }
 }
 function parentClosed(){if(!trigger.isConnected||!parent.open)dialog.close();}
 dialog.addEventListener('close',()=>{
  parent?.removeEventListener('close',parentClosed);
  output?.dispose();dialog.remove();
 },{once:true});
 parent?.addEventListener('close',parentClosed);
 dialog.querySelector('.circle').onclick=()=>dialog.close();
 dialog.onclick=event=>{
  const button=event.target.closest('[data-preview-filter]');
  if(button)preview(button.dataset.previewFilter);
  else if(event.target.matches('input[name=video-filter]')&&event.target.value===trigger.value)dialog.close();
 };
 dialog.onchange=event=>{
  const radio=event.target;
  if(!radio.matches('input[name=video-filter]')||!radio.checked)return;
  trigger.value=radio.value;
  trigger.querySelector('.native-value').textContent=radio.labels[0].textContent;
  trigger.dispatchEvent(new Event('change',{bubbles:true}));dialog.close();
 };
 document.body.append(dialog);dialog.showModal();preview(trigger.value);
}
