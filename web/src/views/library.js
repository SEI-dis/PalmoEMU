// SPDX-License-Identifier: AGPL-3.0-or-later
// Browser library components; behavior references are listed in NOTICES.md.
import {tr} from '../i18n/index.js';
import {systems,escapeHTML as esc,icon} from '../shared.js';
import {libraryCategories,librarySorts,libraryColumns,libraryDisplay,categoryOf,categoryLabel,visibleGames,groupGames} from '../library/library.js';
import {guardUpdateTask} from '../updates/update-activity.js';
import {bindItemHold} from '../components/item-hold.js';
import * as db from '../storage/storage.js';

const displayKey='palmo-library-view-v1';
export function createLibraryView(api){
 const $=selector=>document.querySelector(selector);
 let saved;try{saved=JSON.parse(localStorage.getItem(displayKey));}catch{}
 const state={system:'all',category:'all',query:'',favorites:false,...libraryDisplay(saved)};
 let selecting=false,busy=false;
 const selected=new Set();
 const shown=()=>visibleGames(api.games(),state);
 const quickStart=game=>api.quickStart?.()===true&&!game.romMissing;
 const options=(values,current)=>values.map(([value,label])=>`<option value="${esc(value)}" ${current===value?'selected':''}>${esc(label)}</option>`).join('');
 function saveDisplay(){try{localStorage.setItem(displayKey,JSON.stringify(libraryDisplay(state)));}catch{api.toast(tr('表示設定はこのタブ内でのみ保持されます。'));}}
 function clearSelection(){selected.clear();}
 function leave(){selecting=false;clearSelection();}
 function clearFilters(){Object.assign(state,{system:'all',category:'all',query:'',favorites:false});clearSelection();}
 function reset(){selecting=false;clearFilters();}
 function changeFilter(key,value){state[key]=value;clearSelection();renderListing();}
 function render(){
  const hasGames=api.games().length>0;if(!hasGames)leave();
  $('#content').innerHTML=`${hasGames?tr`<div class="library-toolbar">
   <div class="library-search-row"><label class="search">${icon('search')}<input id="search" placeholder="ゲームを検索" aria-label="ゲームを検索" value="${esc(state.query)}"></label><button class="favorite-filter ${state.favorites?'selected':''}" id="favorites" aria-label="お気に入りだけを表示" aria-pressed="${state.favorites}">${icon('heart')}</button><button class="secondary library-select" id="library-select" aria-pressed="${selecting}">${selecting?tr('完了'):tr('選択')}</button></div>
   <div class="library-filter-row"><select id="system-filter" aria-label="機種で絞り込み">${options([['all',tr('すべての機種')],...Object.entries(systems).map(([id,s])=>[id,s.short])],state.system)}</select><select id="category-filter" aria-label="分類で絞り込み">${options([['all',tr('すべての分類')],...libraryCategories],state.category)}</select><button class="library-sort" id="library-sort" aria-label="並べ替えと表示方法" aria-haspopup="dialog">${icon('layers')}<span>${librarySorts.find(([id])=>id===state.sort)[1]}</span></button></div>
  </div><div id="library-selection" class="library-selection" ${selecting?'':'hidden'} aria-label="選択したゲームの操作"><div class="library-selection-head"><strong id="library-selected-count" role="status" aria-live="polite"></strong><button id="library-select-all">すべて選択</button></div><div class="library-batch-actions"><button class="secondary" id="library-category">${icon('folder')}分類</button><button class="secondary" id="library-favorite">${icon('heart')}お気に入り</button><button class="secondary danger" id="library-delete">${icon('trash')}削除</button></div></div>`:''}<div id="library" class="library"></div>`;
  if(hasGames){
   bindItemHold($('#library'),'[data-game]',button=>{
    if(selecting||busy)return false;
    const game=api.games().find(item=>item.id===button.dataset.game);
    if(!game)return false;
    api.showGame(game);
   });
   $('#search').oninput=e=>changeFilter('query',e.target.value);
   $('#system-filter').onchange=e=>changeFilter('system',e.target.value);
   $('#category-filter').onchange=e=>changeFilter('category',e.target.value);
   $('#favorites').onclick=()=>{state.favorites=!state.favorites;clearSelection();render();$('#favorites').focus();};
   $('#library-select').onclick=()=>{selecting=!selecting;clearSelection();render();$('#library-select').focus();};
   $('#library-sort').onclick=showDisplay;
   $('#library-select-all').onclick=()=>{const games=shown();if(games.every(game=>selected.has(game.id)))clearSelection();else for(const game of games)selected.add(game.id);renderListing();};
   $('#library-category').onclick=()=>showCategory([...selected]);
   $('#library-favorite').onclick=showFavorites;
   $('#library-delete').onclick=showDelete;
  }
  renderListing();
 }
 function selectionSummary(games){
  const ids=new Set(games.map(game=>game.id));for(const id of selected)if(!ids.has(id))selected.delete(id);
  if(!$('#library-selected-count'))return;
  $('#library-selected-count').textContent=tr`${selected.size}件を選択`;
  $('#library-select-all').textContent=games.length&&games.every(game=>selected.has(game.id))?tr('選択を解除'):tr('すべて選択');
  $('#library-select-all').disabled=!games.length;
  for(const id of ['category','favorite','delete'])$('#library-'+id).disabled=!selected.size||busy;
 }
 function card(game){
  const system=systems[game.system],isSelected=selected.has(game.id),quick=!selecting&&quickStart(game);
  const label=quick?`${esc(tr('プレイ'))} · ${esc(game.name)}`:`${esc(game.name)}${selecting?tr('を選択'):tr('の設定を開く')}`;
  return `<article class="game-card ${selecting?'is-selectable':''} ${isSelected?'is-selected':''}"><div class="game-card-main"><button class="game-launch" data-game="${esc(game.id)}" aria-label="${label}" ${selecting?`aria-pressed="${isSelected}"`:quick?'':'aria-haspopup="dialog"'}><div class="cover ${game.cover?'':'empty-cover'}" style="--system-color:${system.color}"><img src="${esc(game.cover||'assets/controller.svg')}" alt=""><span class="badge">${game.romMissing?tr('ROM未追加'):game.size===67108864&&game.system==='gba'?'64 MB':system.short}</span>${game.favorite?`<span class="heart-mark">${icon('heart')}</span>`:''}${selecting?`<span class="library-check" aria-hidden="true">${isSelected?icon('check'):''}</span>`:''}</div><h3 class="game-name">${esc(game.name)}</h3>${categoryOf(game)?`<span class="game-category">${categoryLabel(game)}</span>`:''}</button>${selecting?'':tr`<button class="game-options" data-details="${esc(game.id)}" aria-label="${esc(game.name)}のメニュー" aria-haspopup="dialog">${icon('more')}</button>`}</div></article>`;
 }
 function renderListing(){
  const games=shown(),library=$('#library');selectionSummary(games);
  library.classList.remove('has-section-index');
  if(!games.length){
   if(api.games().length){
    $('#library').innerHTML=tr`<div class="empty-library"><img src="assets/empty.svg" alt=""><h2>ゲームが見つかりません</h2><button class="secondary" id="clear-library-filters">検索条件をクリア</button></div>`;
    $('#clear-library-filters').onclick=()=>{clearFilters();render();$('#library [data-game]')?.focus({preventScroll:true});};
   }else{
    $('#library').innerHTML=tr`<div class="empty-library"><img src="assets/icon.svg" class="app-icon" alt=""><h2>ゲームを追加しましょう</h2><p>端末内のROMを選んで追加できます。</p><button class="primary" id="add-first">${icon('plus')}ゲームを追加</button></div>`;
    $('#add-first').onclick=api.add;
   }
   return;
  }
  const groups=groupGames(games,state.group,systems);
  const sections=groups.map(([label,items],i)=>`<section class="system-section"><h2 class="section-title" id="library-section-${i}" tabindex="-1"><span>${esc(label)}</span><span class="count">${items.length}</span>${icon('chevron')}</h2><div class="game-grid">${items.map(card).join('')}</div></section>`).join('');
  const jump=groups.length>=3?tr`<button type="button" class="library-jump" id="library-jump" aria-label="グループに移動" title="グループに移動" aria-haspopup="dialog" hidden>${icon('layers')}</button>`:'';
  library.innerHTML=`<div id="library-sections">${sections}</div>${jump}`;
  if(jump)$('#library-jump').onclick=()=>{
   api.sheet(tr('グループに移動'),`<div class="settings-group">${groups.map(([label],i)=>`<button class="row" data-library-section="${i}"><span>${esc(label)}</span>${icon('chevron')}</button>`).join('')}</div>`);
   for(const button of $('#sheet-body').querySelectorAll('[data-library-section]'))button.onclick=()=>{
    const target=document.getElementById('library-section-'+button.dataset.librarySection);
    api.closeSheet();if(!target)return;
    target.style.scrollMarginTop=(document.querySelector('.navigation').offsetHeight+$('#library-selection').offsetHeight+8)+'px';
    target.focus({preventScroll:true});target.scrollIntoView({block:'start'});
   };
  };
  $('#library').querySelectorAll('[data-game],[data-details]').forEach(button=>button.onclick=()=>{
   const id=button.dataset.game||button.dataset.details;
   if(selecting){if(selected.has(id))selected.delete(id);else selected.add(id);renderListing();[...$('#library').querySelectorAll('[data-game]')].find(el=>el.dataset.game===id)?.focus({preventScroll:true});}
   else {const game=api.games().find(game=>game.id===id);if(game)return button.dataset.game&&quickStart(game)?api.startGame(game):api.showGame(game);}
  });
  api.renderUpdates();
  updateColumnLayout();
 }
 function updateColumnLayout(){
  const library=$('#library');if(!library)return;
  library.dataset.columns=state.columns;
  if(state.columns==='auto')library.style.removeProperty('--library-columns');
  else library.style.setProperty('--library-columns',state.columns);
  const jump=library.querySelector('.library-jump');
  if(jump){
   // Measure without the rail: its own width must never make a short list eligible.
   library.classList.remove('has-section-index');jump.hidden=true;
   const longList=$('#library-sections').offsetHeight>document.documentElement.clientHeight;
   jump.hidden=!longList;library.classList.toggle('has-section-index',longList);
  }
  const preview=$('#library-column-preview');
  if(!preview||!$('#sheet').open)return;
  const grid=library.querySelector('.game-grid');
  preview.hidden=!grid;if(!grid)return;
  const columns=getComputedStyle(grid).gridTemplateColumns.split(' ').length;
  preview.style.setProperty('--library-columns',String(columns));
  const covers=[];for(let i=0;i<Math.min(columns,grid.childElementCount);i++)covers.push(grid.children[i].querySelector('.cover').cloneNode(true));
  preview.replaceChildren(...covers);
 }
 window.addEventListener('resize',updateColumnLayout);
 function showDisplay(){
  const columns=libraryColumns.map(count=>`<button type="button" data-library-columns="${count}" aria-pressed="${count===state.columns}">${count==='auto'?esc(tr('自動')):count}</button>`).join('');
  api.sheet(tr('並べ替えと表示方法'),tr`<div class="settings-group"><label class="row"><span>並べ替え</span><select id="library-sort-choice">${options(librarySorts,state.sort)}</select></label><label class="row"><span>グループ</span><select id="library-group-choice">${options([['system',tr('機種ごと')],['category',tr('分類ごと')],['none',tr('まとめて表示')]],state.group)}</select></label></div><fieldset class="library-columns"><legend>カバーの列数</legend><div class="segmented">${columns}</div><div id="library-column-preview" aria-hidden="true"></div></fieldset>`);
  const apply=()=>{
   state.sort=$('#library-sort-choice').value;state.group=$('#library-group-choice').value;saveDisplay();
   $('#library-sort span').textContent=librarySorts.find(([id])=>id===state.sort)[1];renderListing();
  };
  $('#library-sort-choice').onchange=apply;$('#library-group-choice').onchange=apply;
  const buttons=$('#sheet-body').querySelectorAll('[data-library-columns]');
  for(const button of buttons)button.onclick=()=>{
   state.columns=button.dataset.libraryColumns;saveDisplay();
   for(const choice of buttons)choice.setAttribute('aria-pressed',String(choice===button));
   updateColumnLayout();
  };
  updateColumnLayout();
 }
 function bindCancel(){$('#library-cancel').onclick=()=>api.closeSheet();}
 // Keep the modal and its close button in place during a write; failed batch
 // writes keep the selection so the user can retry without selecting again.
 function perform(task,after){return guardUpdateTask(async()=>{
  if(busy)return;busy=true;const controls=[...$('#sheet').querySelectorAll('button,select')],previous=controls.map(el=>el.disabled);for(const el of controls)el.disabled=true;
  try{await task();for(let i=0;i<controls.length;i++)controls[i].disabled=previous[i];await after();}
  catch(error){for(let i=0;i<controls.length;i++)controls[i].disabled=previous[i];api.error(error);}
  finally{busy=false;}
 });}
 async function finish(message){clearSelection();await api.refresh();api.closeSheet();api.toast(message);}
 function showCategory(ids,game){
  const games=api.games().filter(item=>ids.includes(item.id)),same=games.length&&games.every(item=>categoryOf(item)===categoryOf(games[0])),current=same?categoryOf(games[0]):null;
  api.sheet(game?tr('分類を変更'):tr`${ids.length}件の分類を変更`,`<div class="settings-group library-category-choices">${libraryCategories.map(([id,label])=>`<button class="row" data-library-category="${id}" aria-pressed="${current===id}">${icon('folder')}<span>${label}</span>${current===id?icon('check'):''}</button>`).join('')}</div>`);
  $('#sheet-body').querySelectorAll('[data-library-category]').forEach(button=>button.onclick=perform(async()=>{
   const updated=await db.setGamesLibraryMetadata(ids,{category:button.dataset.libraryCategory});
   if(game){delete game.category;Object.assign(game,updated[0]);}
  },()=>finish(tr('分類を変更しました。'))));
 }
 function showFavorites(){
  const ids=[...selected];api.sheet(tr`${ids.length}件のお気に入り`,tr`<div class="settings-group"><button class="row" id="library-favorite-add">${icon('heart')}<span>お気に入りに追加</span></button><button class="row" id="library-favorite-remove">${icon('heart')}<span>お気に入りから外す</span></button></div>`);
  for(const [id,favorite] of [['add',true],['remove',false]])$('#library-favorite-'+id).onclick=perform(()=>db.setGamesLibraryMetadata(ids,{favorite}),()=>finish(tr('お気に入りを変更しました。')));
 }
 function showDelete(){
  const ids=[...selected],games=api.games().filter(game=>selected.has(game.id));
  api.sheet(tr`${ids.length}件のゲームを削除`,tr`<p class="sheet-note">選択したゲームと、このブラウザ内のセーブ・ステートを削除します。この操作は取り消せません。端末の元ファイルは残ります。</p><ul class="library-delete-list">${games.map(game=>`<li>${esc(game.name)}</li>`).join('')}</ul><div class="sheet-actions"><button class="secondary" id="library-cancel">キャンセル</button><button class="destructive" id="library-delete-confirm">${ids.length}件を削除</button></div>`,false,{confirmation:true});bindCancel();
  $('#library-delete-confirm').onclick=perform(()=>db.removeGames(ids),()=>finish(tr`${ids.length}件のゲームを削除しました。`));
 }
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&selecting&&!$('#sheet').open){leave();render();$('#library-select')?.focus();}});
 return {render,reset,leave,get selecting(){return selecting;},showCategory:game=>showCategory([game.id],game)};
}
