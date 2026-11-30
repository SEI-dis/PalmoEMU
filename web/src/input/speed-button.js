// SPDX-License-Identifier: AGPL-3.0-or-later
// The same pointer tracker as the D-pad also handles missed touch releases on iOS.
export function bindSpeedButton(button,pointers,{enabled,cycle,hold}){
 let gesture=null,allowPointerClick=false;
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
 button.onpointerdown=event=>{
  if(event.button!==0)return;
  allowPointerClick=false;
  const active=start(event.pointerId);if(!active)return;
  pointers.start(button,event,{
   move:event=>{if(!inside(event))finish(active);},
   end:event=>{
    allowPointerClick=gesture===active&&!active.held&&event?.type==='pointerup'&&inside(event);
    finish(active);
   }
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
 // Short taps use the native click. A hold or a cancelled drag must not cycle
 // speed on release. Assistive technologies can also click without a pointer.
 button.onclick=event=>{
  const activate=event.detail===0||allowPointerClick;
  allowPointerClick=false;
  if(activate&&!gesture&&enabled())cycle();
 };
 return ()=>finish(gesture);
}
