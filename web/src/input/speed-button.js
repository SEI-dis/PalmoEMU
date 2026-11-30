// SPDX-License-Identifier: AGPL-3.0-or-later
// The same pointer tracker as the D-pad also handles missed touch releases on iOS.
export function bindSpeedButton(button,pointers,{enabled,cycle,hold}){
 let gesture=null;
 function start(input){
  if(gesture||!enabled())return;
  const active=gesture={input,held:false};
  active.timer=setTimeout(()=>{
   if(gesture===active&&enabled()){active.held=true;hold(true);}
  },400);
  return active;
 }
 function finish(active,tapped=false){
  if(!active||gesture!==active)return;
  gesture=null;clearTimeout(active.timer);
  if(active.held)hold(false);
  else if(tapped&&enabled())cycle();
 }
 function inside(event){
  const r=button.getBoundingClientRect();
  return event.clientX>=r.left&&event.clientX<r.right&&event.clientY>=r.top&&event.clientY<r.bottom;
 }
 button.dataset.gameInput='';
 button.onpointerdown=event=>{
  if(event.button!==0)return;
  const active=start(event.pointerId);if(!active)return;
  event.preventDefault();
  pointers.start(button,event,{
   move:event=>{if(!inside(event))finish(active);},
   end:event=>finish(active,event?.type==='pointerup'&&inside(event))
  });
 };
 const activationKey=event=>event.code==='Enter'||event.code==='Space';
 button.onkeydown=event=>{
  if(!activationKey(event))return;
  event.preventDefault();event.stopPropagation();
  if(!event.repeat)start(event.code);
 };
 button.onkeyup=event=>{
  if(!activationKey(event))return;
  event.preventDefault();event.stopPropagation();
  if(gesture?.input===event.code)finish(gesture,true);
 };
 button.onblur=()=>{if(typeof gesture?.input==='string')finish(gesture);};
 // Assistive technologies can activate a button without a pointer or key event.
 button.onclick=event=>{if(event.detail===0&&!gesture&&enabled())cycle();};
 return ()=>finish(gesture);
}
