// SPDX-License-Identifier: AGPL-3.0-or-later
// Secondary actions on scrollable lists. Leave ordinary clicks and scrolling native.
export function bindItemHold(list,selector,onHold){
 let consumed;
 list.addEventListener('click',event=>{
  if(event.detail&&consumed?.contains(event.target)){
   event.preventDefault();event.stopImmediatePropagation();
  }
  consumed=null;
 },true);
 list.addEventListener('pointerdown',event=>{
  consumed=null;
  const item=event.target.closest(selector);
  if(!item||event.button!==0||!event.isPrimary)return;
  const {pointerId,clientX,clientY}=event,gesture=new AbortController();
  const options={capture:true,signal:gesture.signal};
  const timer=setTimeout(()=>{
   cancel();
   if(item.isConnected&&!document.hidden&&onHold(item)!==false)consumed=item;
  },500);
  function cancel(){clearTimeout(timer);gesture.abort();}
  window.addEventListener('pointermove',e=>{
   if(e.pointerId===pointerId&&Math.hypot(e.clientX-clientX,e.clientY-clientY)>10)cancel();
  },options);
  for(const type of ['pointerup','pointercancel','pointerdown','scroll'])window.addEventListener(type,cancel,options);
  window.addEventListener('blur',cancel,{signal:gesture.signal});
  document.addEventListener('visibilitychange',cancel,options);
 });
}
