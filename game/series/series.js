/* The existing first season continues to own nikopolSeason1b. */
(()=> {
'use strict';
const root=document.getElementById('seriesRoot'), main=document.querySelector('main');
const tr=(a)=>Array.isArray(a)?a[language]||a[0]:a;
const t=(...a)=>tr(a);
const preview=new URLSearchParams(location.search).get('preview');
const demoMode=preview==='miami-complete',calPreview=preview==='california',calDemo=preview==='california-complete',chiPreview=preview==='chicago',chiDemo=preview==='chicago-complete',manPreview=preview==='manchester',manDemo=preview==='manchester-complete',testMode=preview==='miami'||demoMode||calPreview||calDemo||chiPreview||chiDemo||manPreview||manDemo;
const storageKey=demoMode?'darkTraceMiamiDemo1':testMode?'darkTraceMiamiPreview1':'darkTraceMiami1';
const blank=()=>({seen:[],pairs:[],notes:'',won:false,ending:0,hero:0,answers:{suspect:-1,motive:-1,rescue:-1,policy:0},follow:[]});
let progress={cases:MIAMI.map(blank),current:0,visited:false},storageOK=true;
try{
 const raw=JSON.parse(localStorage.getItem(storageKey));
 if(raw&&Array.isArray(raw.cases)){
  progress={...progress,...raw,cases:MIAMI.map((m,i)=>{
   const r=raw.cases[i]||{};
   return {...blank(),...r,hero:[0,1,2].includes(r.hero)?r.hero:0,seen:Array.isArray(r.seen)?r.seen.filter(x=>Number.isInteger(x)&&x>=0&&x<m.evidence.length):[],pairs:Array.isArray(r.pairs)?r.pairs.filter(x=>Object.hasOwn(m.pairs,x)):[],follow:Array.isArray(r.follow)?r.follow:[],answers:{...blank().answers,...r.answers}};
  })};
 }
}catch{storageOK=false}
if(demoMode){
 progress.cases=MIAMI.map((m,i)=>({...blank(),notes:progress.cases[i]?.notes||'',seen:m.evidence.map((_,k)=>k),pairs:Object.keys(m.pairs),follow:m.evidence.map((e,k)=>e.suspect!==undefined?k:-1).filter(k=>k>=0),won:true,ending:2,hero:i<2?0:2,answers:{suspect:m.culprit,motive:m.motive,rescue:m.rescue?0:-1,policy:1}}));
 progress.visited=true;
}
const calKey=calDemo?'darkTraceCaliforniaDemo1':testMode?'darkTraceCaliforniaPreview1':'darkTraceCalifornia1';
let calProgress={cases:CALIFORNIA.map(blank),current:0,visited:false},activeSeason=2;
try{const raw=JSON.parse(localStorage.getItem(calKey));if(raw&&Array.isArray(raw.cases)){calProgress={...calProgress,...raw,cases:CALIFORNIA.map((m,i)=>{const a=raw.cases[i]||{};return {...blank(),...a,hero:[0,1,2,3].includes(a.hero)?a.hero:0,seen:Array.isArray(a.seen)?a.seen.filter(k=>Number.isInteger(k)&&k>=0&&k<m.evidence.length):[],pairs:Array.isArray(a.pairs)?a.pairs.filter(k=>Object.hasOwn(m.pairs,k)):[],follow:Array.isArray(a.follow)?a.follow:[],answers:{...blank().answers,...a.answers}}})}}}catch{storageOK=false}
if(calDemo)calProgress.cases=CALIFORNIA.map((m,i)=>({...blank(),notes:calProgress.cases[i]?.notes||'',seen:m.evidence.map((_,k)=>k),pairs:Object.keys(m.pairs),follow:m.evidence.map((e,k)=>e.suspect!==undefined?k:-1).filter(k=>k>=0),won:true,ending:2,hero:3,answers:{suspect:m.culprit,motive:m.motive,rescue:-1,policy:1}}));
const chiKey=chiDemo?'darkTraceChicagoDemo1':testMode?'darkTraceChicagoPreview1':'darkTraceChicago1';
let chiProgress={cases:CHICAGO.map(blank),current:0,visited:false};
try{const raw=JSON.parse(localStorage.getItem(chiKey));if(raw&&Array.isArray(raw.cases)){chiProgress={...chiProgress,...raw,cases:CHICAGO.map((m,i)=>{const a=raw.cases[i]||{};return {...blank(),...a,hero:(i<2?[0,1]:[0,1,4]).includes(a.hero)?a.hero:0,seen:Array.isArray(a.seen)?a.seen.filter(k=>Number.isInteger(k)&&k>=0&&k<m.evidence.length):[],pairs:Array.isArray(a.pairs)?a.pairs.filter(k=>Object.hasOwn(m.pairs,k)):[],follow:Array.isArray(a.follow)?a.follow:[],answers:{...blank().answers,...a.answers}}})}}}catch{storageOK=false}
if(chiDemo)chiProgress.cases=CHICAGO.map((m,i)=>({...blank(),notes:chiProgress.cases[i]?.notes||'',seen:m.evidence.map((_,k)=>k),pairs:Object.keys(m.pairs),follow:m.evidence.map((e,k)=>e.suspect!==undefined?k:-1).filter(k=>k>=0),won:true,ending:2,hero:i<2?0:4,answers:{suspect:m.culprit,motive:m.motive,rescue:m.rescue?0:-1,policy:1}}));
const manKey=manDemo?'darkTraceManchesterDemo1':testMode?'darkTraceManchesterPreview1':'darkTraceManchester1';
const manRoles=i=>i<5?[0,1,4]:i===5?[0,1]:[0,1,2,3];
let manProgress={cases:MANCHESTER.map(blank),current:0,visited:false};
try{const raw=JSON.parse(localStorage.getItem(manKey));if(raw&&Array.isArray(raw.cases)){manProgress={...manProgress,...raw,cases:MANCHESTER.map((m,i)=>{const a=raw.cases[i]||{};return {...blank(),...a,hero:manRoles(i).includes(a.hero)?a.hero:0,seen:Array.isArray(a.seen)?a.seen.filter(k=>Number.isInteger(k)&&k>=0&&k<m.evidence.length):[],pairs:Array.isArray(a.pairs)?a.pairs.filter(k=>Object.hasOwn(m.pairs,k)):[],follow:Array.isArray(a.follow)?a.follow:[],answers:{...blank().answers,...a.answers}}})}}}catch{storageOK=false}
if(manDemo)manProgress.cases=MANCHESTER.map((m,i)=>({...blank(),notes:manProgress.cases[i]?.notes||'',seen:m.evidence.map((_,k)=>k),pairs:Object.keys(m.pairs),follow:m.evidence.map((e,k)=>e.suspect!==undefined?k:-1).filter(k=>k>=0),won:true,ending:2,hero:manRoles(i).at(-1),answers:{suspect:m.culprit,motive:m.motive,rescue:-1,policy:1}}));
const manAvailable=()=>manPreview||manDemo||chiDone(),manDone=()=>manProgress.cases.length===11&&manProgress.cases.every(x=>x.won);
const priorArchive=()=>manPreview||manDemo?4:[files[10]?.end===4,...[progress,calProgress,chiProgress].map(p=>p.cases.filter(x=>x.answers.policy===1&&x.won).length>=6)].filter(Boolean).length;
const currentArchive=()=>manProgress.cases.slice(0,10).filter(x=>x.won&&x.answers.policy===1).length;
const manOutcome=policy=>policy===2?3:policy===1&&priorArchive()>=2&&currentArchive()>=5?2:1;
const chiDone=()=>chiProgress.cases.length===11&&chiProgress.cases.every(x=>x.won);
const chiAvailable=()=>chiPreview||chiDemo||manPreview||manDemo||calDone();
const teamRoles=()=>activeSeason===5?manRoles(j):activeSeason===4?(j<2?[0,1]:[0,1,4]):activeSeason===3?[0,1,2,3]:j>=2?[0,1,2]:[0,1];
const caseList=()=>activeSeason===5?MANCHESTER:activeSeason===4?CHICAGO:activeSeason===3?CALIFORNIA:MIAMI,activeProgress=()=>activeSeason===5?manProgress:activeSeason===4?chiProgress:activeSeason===3?calProgress:progress,inDemo=()=>activeSeason===5?manDemo:activeSeason===4?chiDemo:activeSeason===3?calDemo:demoMode;
const teamActive=()=>activeSeason>=3||j>=2;
const calAvailable=()=>calPreview||calDemo||chiPreview||chiDemo||manPreview||manDemo||seasonDone();
const calDone=()=>calProgress.cases.length===11&&calProgress.cases.every(x=>x.won);
let replay=null,replayTimer=null;
const seasonDone=()=>progress.cases.length===11&&progress.cases.every(x=>x.won);
const saveM=()=>{try{localStorage.setItem(activeSeason===5?manKey:activeSeason===4?chiKey:activeSeason===3?calKey:storageKey,JSON.stringify(activeProgress()));storageOK=true}catch{storageOK=false}};
let mode='series',j=0,page='map',locationIndex=0,evidenceIndex=0,back='location',selected=-1,feedback='',labMsg='',archiveMsg='',zoomM=1,panX=0,panY=0;
const mission=()=>caseList()[j], state=()=>replay?replay.frames[replay.pos].state:activeProgress().cases[j];
const seen=i=>state().seen.includes(i);
const available=()=>testMode||!!files[10]?.won;
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const f=()=>window.scrollTo(0,0);
const sel=(v,x)=>v===x?'selected':'';
const badge=(s)=>'<span class="seal">'+esc(s)+'</span>';
const silhouette=()=>'<div class="silhouette" role="img" aria-label="'+esc(t('Личность неизвестна','Identity unknown','Особу не встановлено'))+'"><span>?</span></div>';
const testBanner=()=>activeSeason===5&&testMode?'<div class="m-test"><span>'+(manDemo?t('ДЕМОНСТРАЦИЯ · 11/11 · СПОЙЛЕРЫ','DEMO · 11/11 · SPOILERS','ДЕМОНСТРАЦІЯ · 11/11 · СПОЙЛЕРИ'):t('Тестовый режим Манчестера · отдельные сохранения','Manchester preview · separate saves','Тестовий режим Манчестера · окремі збереження'))+'</span><a href="?preview=manchester">'+t('Играть без спойлеров','Play without spoilers','Грати без спойлерів')+'</a><a href="./">'+t('Обычная игра','Normal game','Звичайна гра')+'</a></div>':activeSeason===4&&testMode?'<div class="m-test"><span>'+(chiDemo?t('ДЕМОНСТРАЦИЯ · 11/11 · СПОЙЛЕРЫ','DEMO · 11/11 · SPOILERS','ДЕМОНСТРАЦІЯ · 11/11 · СПОЙЛЕРИ'):t('Тестовый режим Чикаго · отдельные сохранения','Chicago preview · separate saves','Тестовий режим Чикаго · окремі збереження'))+'</span><a href="?preview=chicago">'+t('Играть без спойлеров','Play without spoilers','Грати без спойлерів')+'</a><a href="./">'+t('Обычная игра','Normal game','Звичайна гра')+'</a></div>':activeSeason===3&&testMode?'<div class="m-test"><span>'+ (calDemo?t('ДЕМОНСТРАЦИЯ · 11/11 · СПОЙЛЕРЫ','DEMO · 11/11 · SPOILERS','ДЕМОНСТРАЦІЯ · 11/11 · СПОЙЛЕРИ'):t('Тестовый режим Калифорнии · сохранения отдельные','California preview · separate saves','Тестовий режим Каліфорнії · окремі збереження'))+'</span><a href="?preview=california">'+t('Играть без спойлеров','Play without spoilers','Грати без спойлерів')+'</a><a href="./">'+t('Обычная игра','Normal game','Звичайна гра')+'</a></div>':demoMode?'<div class="m-test m-demo"><span>'+t('ДЕМОНСТРАЦИЯ · 11/11 · СПОЙЛЕРЫ · сохранения игры не меняются','DEMO · 11/11 · SPOILERS · game saves are unaffected','ДЕМОНСТРАЦІЯ · 11/11 · СПОЙЛЕРИ · збереження гри не змінюються')+'</span><a href="?preview=miami">'+t('Играть без спойлеров','Play without spoilers','Грати без спойлерів')+'</a><a href="./">'+t('Обычная игра','Normal game','Звичайна гра')+'</a></div>':testMode?'<div class="m-test"><span>'+t('Тестовый режим Майами • сохранения отдельные','Miami preview • separate saves','Тестовий режим Маямі • окремі збереження')+'</span><a href="./">'+t('Обычная игра','Normal game','Звичайна гра')+'</a></div>':'';
const status=()=>inDemo()?t('Демонстрационный архив. Прогресс обычной игры не изменён.','Demo archive. Normal game progress is unaffected.','Демонстраційний архів. Прогрес звичайної гри не змінено.'):storageOK?t('Прогресс сохраняется в этом браузере.','Progress is saved in this browser.','Прогрес зберігається в цьому браузері.'):t('Локальное сохранение недоступно.','Local storage is unavailable.','Локальне збереження недоступне.');
const btn=(label,fn,cls='')=>'<button type="button" class="'+cls+'" onclick="'+fn+'">'+esc(label)+'</button>';
// Audio settings are deliberately stored separately from all investigation progress.
function makeTraceAudio(){
 const settingsKey='darkTraceAudioSettings1',defaults={enabled:false,music:.46,ambience:.35,effects:.62};
 let cfg={...defaults};
 try{const a=JSON.parse(localStorage.getItem(settingsKey)||'null');if(a){cfg.enabled=a.enabled===true;for(const k of ['music','ambience','effects'])if(Number.isFinite(a[k]))cfg[k]=Math.max(0,Math.min(1,a[k]));}}catch{}
 const names={enable:['Включить звук','Enable sound','Увімкнути звук'],disable:['Выключить звук','Mute sound','Вимкнути звук'],settings:['Громкость','Volume','Гучність'],music:['Музыка','Music','Музика'],ambience:['Окружение','Ambience','Оточення'],effects:['Эффекты','Effects','Ефекти'],blocked:['Звук недоступен','Audio unavailable','Звук недоступний']};
 const say=k=>names[k][language]||names[k][0];
 let wanted=1,ctx=null,buses=null,activated=false,broken=false;
 const cache=new Map(),slots={music:{key:null,source:null,request:0},ambience:{key:null,source:null,request:0}};
 const el=document.createElement('section');el.id='dtAudioSettings';el.className='dt-audio';
 el.innerHTML='<button type="button" class="dt-audio-toggle"><span aria-hidden="true"></span><span></span></button><details><summary></summary><div class="dt-audio-sliders">'+['music','ambience','effects'].map(k=>'<label><span data-audio-label="'+k+'"></span><input type="range" min="0" max="100" step="1" data-audio-volume="'+k+'"><output data-audio-value="'+k+'"></output></label>').join('')+'</div></details>';
 const header=main.querySelector('header');if(header)header.insertAdjacentElement('afterend',el);else main.prepend(el);
 const toggle=el.querySelector('button');
 const save=()=>{try{localStorage.setItem(settingsKey,JSON.stringify(cfg))}catch{}};
 function labels(){
  toggle.children[0].textContent=cfg.enabled?'♪':'◌';
  toggle.children[1].textContent=say(broken?'blocked':cfg.enabled?'disable':'enable');
  toggle.setAttribute('aria-pressed',String(cfg.enabled));
  el.querySelector('summary').textContent=say('settings');
  for(const k of ['music','ambience','effects']){
   const range=el.querySelector('[data-audio-volume="'+k+'"]'),label=el.querySelector('[data-audio-label="'+k+'"]');
   label.textContent=say(k);range.setAttribute('aria-label',say(k));range.value=Math.round(cfg[k]*100);
   el.querySelector('[data-audio-value="'+k+'"]').textContent=range.value+'%';
  }
 }
 function visible(){
  if(document.hidden)return false;
  try{if(window.parent!==window&&window.frameElement&&window.frameElement.closest('[hidden]'))return false;
   if(window.parent!==window&&window.frameElement&&window.parent.location.hash&&!/^#game(?:\?|$)/.test(window.parent.location.hash))return false;
  }catch{}
  return true;
 }
 function init(){
  if(ctx)return true;
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio){broken=true;labels();return false}
  try{
   ctx=new Audio();buses={};for(const k of ['music','ambience','effects']){
    const g=ctx.createGain();g.gain.value=cfg[k];g.connect(ctx.destination);buses[k]=g;
   }return true;
  }catch{broken=true;labels();return false}
 }
 function buffer(key){
  if(!cache.has(key)){
   const p=fetch('series/audio/'+key+'.mp3').then(r=>{if(!r.ok)throw Error('Audio unavailable');return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b.slice(0)));
   cache.set(key,p);p.catch(()=>{if(cache.get(key)===p)cache.delete(key)});
  }
  return cache.get(key);
 }
 function stopSource(o){
  if(!o)return;
  try{const now=ctx.currentTime;o.gain.gain.cancelScheduledValues(now);o.gain.gain.setTargetAtTime(0,now,.075);o.node.stop(now+.32)}catch{}
 }
 function setLoop(bus,key){
  const slot=slots[bus];
  if(slot.key===key)return;
  slot.key=key;const ticket=++slot.request;stopSource(slot.source);slot.source=null;
  if(!key)return;
  buffer(key).then(b=>{
   if(ticket!==slot.request||!cfg.enabled||!visible()){if(ticket===slot.request)slot.key=null;return}
   const node=ctx.createBufferSource(),gain=ctx.createGain();
   node.buffer=b;node.loop=true;gain.gain.value=0;node.connect(gain);gain.connect(buses[bus]);
   gain.gain.setTargetAtTime(1,ctx.currentTime,.115);node.start();slot.source={node,gain};
  }).catch(()=>{if(ticket===slot.request)slot.key=null});
 }
 function reconcile(){
  if(!ctx||!activated||ctx.state!=='running'||!cfg.enabled||!visible())return;
  setLoop('music','s0'+wanted);
  setLoop('ambience',wanted===1?'rain':null);
 }
 function refresh(){
  if(!ctx||!activated)return;
  if(!cfg.enabled||!visible()){if(ctx.state==='running')ctx.suspend().catch(()=>{});return}
  ctx.resume().then(reconcile).catch(()=>{});
 }
 function unlock(){
  if(!cfg.enabled||!visible()||!init())return;
  activated=true;
  ctx.resume().then(()=>{reconcile();for(const k of ['dossier','evidence','correct','wrong','solved'])buffer(k).catch(()=>{})}).catch(()=>{});
 }
 function effect(key){
  if(!cfg.enabled||!visible()||!activated||!ctx||ctx.state!=='running'||cfg.effects===0)return;
  buffer(key).then(b=>{
   if(!cfg.enabled||!visible()||ctx.state!=='running')return;
   const node=ctx.createBufferSource();node.buffer=b;node.connect(buses.effects);node.start();
  }).catch(()=>{});
 }
 toggle.addEventListener('click',()=>{
  cfg.enabled=!cfg.enabled;save();labels();if(cfg.enabled)unlock();else refresh();
 });
 el.addEventListener('input',e=>{
  const k=e.target.dataset.audioVolume;if(!k||!Object.hasOwn(defaults,k))return;
  cfg[k]=Number(e.target.value)/100;
  if(buses)buses[k].gain.setTargetAtTime(cfg[k],ctx.currentTime,.025);
  el.querySelector('[data-audio-value="'+k+'"]').textContent=e.target.value+'%';save();
 });
 // The browser may require a fresh user gesture after reloading.
 document.addEventListener('pointerdown',()=>{if(cfg.enabled&&(!ctx||!activated||ctx.state==='suspended'))unlock()},{capture:true,passive:true});
 document.addEventListener('keydown',()=>{if(cfg.enabled&&(!ctx||!activated||ctx.state==='suspended'))unlock()},{capture:true});
 document.addEventListener('visibilitychange',refresh);window.addEventListener('pagehide',()=>{if(ctx)ctx.suspend().catch(()=>{})});
 try{if(parent!==window){parent.addEventListener('hashchange',()=>setTimeout(refresh,0));if(window.frameElement){const holder=window.frameElement.parentElement;new MutationObserver(refresh).observe(holder,{attributes:true,attributeFilter:['hidden']});}}}catch{}
 labels();
 return {season:n=>{wanted=Math.max(1,Math.min(5,Number(n)||1));reconcile()},effect,labels,
 preferences:()=>({...cfg}),setEnabled(v){cfg.enabled=!!v;save();labels();if(cfg.enabled)unlock();else refresh()},
 setVolume(k,v){if(!['music','ambience','effects'].includes(k)||!Number.isFinite(v))return;cfg[k]=Math.max(0,Math.min(1,v));if(buses)buses[k].gain.setTargetAtTime(cfg[k],ctx.currentTime,.025);save();labels()}
 };
}
const traceAudio=makeTraceAudio();
let traceProfile,traceCredits;

function wide(){
 tab=-1;c.style.display='none';n.style.display='none';root.hidden=false;main.classList.add('series-wide');
}
function original(){
 if(demoMode||calPreview||calDemo||chiPreview||chiDemo||manPreview||manDemo){showSeries(t('Для игры в Никополе откройте обычную игру.','Open the normal game to play Nikopol.','Для гри в Нікополі відкрийте звичайну гру.'));return}endReplay();root.hidden=true;main.classList.remove('series-wide');c.style.display='';mode='original';traceAudio.season(1);oldHub();
 c.insertAdjacentHTML('afterbegin','<div class="row">'+btn(t('Все сезоны','All seasons','Усі сезони'),'M.series()')+'</div>');
}
const oldHub=hub,oldEpilogue=epilogue,oldSwitch=switchLang,oldMap=map;
// Keep Nikopol's illustrated atlas as the only map mode. Zoom, pan,
// reset and every location marker stay handled by the original atlas.
function updateAtlasCaption(){
 const caption=c.querySelector('[data-fixed-atlas-caption]');
 if(caption)caption.textContent=t('Стилизованный городской атлас. Адреса событий вымышлены.','Illustrated city atlas. Story addresses are fictional.','Стилізований міський атлас. Адреси подій вигадані.');
}
map=function(){
 streetMode=false;
 oldMap();
 const layer=document.getElementById('layer');
 if(layer)layer.remove();
 if(atlas)delete atlas.swap;
 const caption=c.lastElementChild;
 if(caption&&caption.matches('p.dim')){
  caption.setAttribute('data-fixed-atlas-caption','');
  updateAtlasCaption();
 }
};
hub=original;
epilogue=function(){oldEpilogue();if(files[10]?.won){
 c.insertAdjacentHTML('beforeend',btn(t('Открыть сезон II','Open season II','Відкрити сезон II'),'M.miami()','go'));
}};
switchLang=function(v){
 oldSwitch(v);
 traceAudio.labels();updateAtlasCaption();traceProfile?.language();traceCredits?.language();
 if(!root.hidden){feedback='';labMsg='';archiveMsg='';render(false)}
};
function showSeries(msg=''){
 endReplay();mode='series';archiveMsg=msg;render();
}
function showMiami(){
 if(!available()){showSeries(t('Завершите расследование в Никополе, чтобы открыть следующий сезон.','Finish the Nikopol investigation to unlock the next season.','Завершіть розслідування в Нікополі, щоб відкрити наступний сезон.'));return}
 endReplay();activeSeason=2;mode='miami';progress.visited=true;saveM();render();
}
function showCase(i){
 if(!(activeSeason===5?manAvailable():activeSeason===4?chiAvailable():activeSeason===3?calAvailable():available())||i<0||i>=caseList().length||i>0&&!activeProgress().cases[i-1].won)return;
 endReplay();j=i;activeProgress().current=i;activeProgress().visited=true;saveM();mode='case';page='map';selected=-1;feedback='';labMsg='';zoomM=1;panX=0;panY=0;render();
}
function render(scroll=true){
 traceAudio.season(mode==='series'?1:activeSeason);wide();
 root.classList?.toggle('manchester-season',activeSeason===5&&(mode==='manchester'||mode==='case'));
 root.classList?.toggle('chicago-season',activeSeason===4&&(mode==='chicago'||mode==='case'));
 root.classList?.toggle('california-season',activeSeason===3&&(mode==='california'||mode==='case'));
 if(mode==='series')root.innerHTML=testBanner()+seriesHTML();
 else if(mode==='miami')root.innerHTML=testBanner()+archiveHTML();
 else if(mode==='california')root.innerHTML=testBanner()+californiaHTML();
 else if(mode==='chicago')root.innerHTML=testBanner()+chicagoHTML();
 else if(mode==='manchester')root.innerHTML=testBanner()+manchesterHTML();
 else if(mode==='case')root.innerHTML=testBanner()+caseHTML();
 if(scroll)f();
 if(mode==='case'&&page==='map')setupMap();
 if(mode==='case'&&page==='board')drawM();
}
function seriesHTML(){
 const done=count(),done2=progress.cases.filter(x=>x.won).length;
 const cards=[2,3,4,5].map(i=>{
  if(i===2&&available())return '<button class="sealed-card" onclick="M.miami()"><small>'+t('СЕЗОН','SEASON','СЕЗОН')+' 02</small><img class="miami-cover" src="series/miami-banner.jpg" alt=""><h3>'+t('Возвращение в Майами','Return to Miami','Повернення до Маямі')+'</h3><small>'+done2+' / 11 '+t('дел','cases','справ')+'</small>'+badge(t('ОТКРЫТО','UNLOCKED','ВІДКРИТО'))+'</button>';
  if(i===3&&calAvailable())return '<button class="sealed-card m-california-card" onclick="M.california()"><small>'+t('СЕЗОН','SEASON','СЕЗОН')+' 03</small><img class="miami-cover california-cover" src="series/california-banner.png" alt=""><h3>'+t('Отдых в Калифорнии','Vacation in California','Відпочинок у Каліфорнії')+'</h3><small>'+calProgress.cases.filter(x=>x.won).length+' / 11 '+t('дел','cases','справ')+'</small>'+badge(calDone()?t('ЗАВЕРШЕНО','COMPLETE','ЗАВЕРШЕНО'):t('ОТКРЫТО','UNLOCKED','ВІДКРИТО'))+'</button>';
  if(i===4&&chiAvailable())return '<button class="sealed-card" onclick="M.chicago()"><small>'+t('СЕЗОН 04','SEASON 04','СЕЗОН 04')+'</small><img class="miami-cover" src="series/chicago-banner.png" alt=""><h3>'+t('Холодное дело','Cold case','Холодна справа')+'</h3><small>'+chiProgress.cases.filter(x=>x.won).length+' / 11 '+t('дел','cases','справ')+'</small>'+badge(chiDone()?t('ЗАВЕРШЕНО','COMPLETE','ЗАВЕРШЕНО'):t('ОТКРЫТО','UNLOCKED','ВІДКРИТО'))+'</button>';
  if(i===5&&manAvailable())return '<button class="sealed-card" onclick="M.manchester()"><small>'+t('СЕЗОН 05','SEASON 05','СЕЗОН 05')+'</small><img class="miami-cover" src="series/man-banner.webp" alt=""><h3>'+t('Последняя нить','The final thread','Остання нитка')+'</h3><small>'+manProgress.cases.filter(x=>x.won).length+' / 11 '+t('дел','cases','справ')+'</small>'+badge(manDone()?t('ЗАВЕРШЕНО','COMPLETE','ЗАВЕРШЕНО'):t('ОТКРЫТО','UNLOCKED','ВІДКРИТО'))+'</button>';
  return '<button class="sealed-card" onclick="M.locked('+i+')"><small>'+t('СЕЗОН','SEASON','СЕЗОН')+' 0'+i+' · 🔒</small>'+silhouette()+'<h3>'+t('Неизвестный','Unknown','Невідомий')+'</h3>'+badge(t('ЗАСЕКРЕЧЕНО','CLASSIFIED','ЗАСЕКРЕЧЕНО'))+'</button>';
 }).join('');
 return '<div class="series-heading"><div><small>'+t('ТЁМНЫЙ СЛЕД','DARK TRACE','ТЕМНИЙ СЛІД')+'</small><h1>'+t('Архив расследований','Investigation archive','Архів розслідувань')+'</h1></div><small>'+t('СЕЗОНЫ','SEASONS','СЕЗОНИ')+' '+(manAvailable()?5:chiAvailable()?4:calAvailable()?3:available()?2:1)+' / 5</small></div><div class="season-grid"><article class="season-active">'+twins().replace('Декстер Морган',t('Декстер Морган','Dexter Morgan','Декстер Морган')).replace('Скуби-Ду',t('Скуби-Ду','Scooby-Doo','Скубі-Ду'))+'<div><small>'+t('СЕЗОН','SEASON','СЕЗОН')+' 01 · '+t('НИКОПОЛЬ','NIKOPOL','НІКОПОЛЬ')+'</small><h2>'+t('Десять свидетелей','Ten witnesses','Десять свідків')+'</h2><p>'+t('Все десять преступлений связаны одной тайной.','Ten crimes are connected by one mystery.','Десять злочинів об’єднані однією таємницею.')+'</p><div class="progress-track"><div class="progress-fill" style="width:'+((done+(files[10]?.won?1:0))/11*100)+'%"></div></div><small>'+(done+(files[10]?.won?1:0))+' / 11 '+t('ДЕЛ РАСКРЫТО','CASES SOLVED','СПРАВ РОЗКРИТО')+'</small>'+btn(t('Открыть архив Никополя','Open Nikopol archive','Відкрити архів Нікополя'),'M.original()','go')+'</div></article>'+cards+'</div>'+(archiveMsg?'<div class="notice" role="status">'+esc(archiveMsg)+'</div>':'')+'<p class="dim">'+status()+'</p>';
}
function archiveHTML(){
 const done=progress.cases.filter(x=>x.won).length;
 let cards=Array.from({length:11},(_,i)=>{
  let allowed=i<MIAMI.length&&(i===0||progress.cases[i-1].won), isDone=i<MIAMI.length&&progress.cases[i].won;
  let title=i<MIAMI.length&&(allowed||i<4)?tr(MIAMI[i].title):t('Засекречено','Classified','Засекречено');
  return '<button class="item" '+(allowed?'onclick="M.open('+i+')"':'disabled')+'><span><b>'+String(i+1).padStart(2,'0')+'</b>　'+esc(title)+'</span><small>'+ (isDone?t('✓ РЕШЕНО','✓ SOLVED','✓ РОЗКРИТО'):allowed?t('ОТКРЫТЬ','OPEN','ВІДКРИТИ'):i>=MIAMI.length?t('В РАЗРАБОТКЕ','IN DEVELOPMENT','У РОЗРОБЦІ'):'🔒')+'</small></button>';
 }).join('');
 const next=progress.cases.findIndex(x=>!x.won);
 return '<div class="row">'+btn(t('Все сезоны','All seasons','Усі сезони'),'M.series()')+'<small>'+t('СЕЗОН','SEASON','СЕЗОН')+' 02 · '+done+' / 11</small></div><img class="miami-hero" src="series/miami-banner.jpg" alt=""><div class="box"><h1>'+t('Возвращение в Майами','Return to Miami','Повернення до Маямі')+'</h1><p>'+t('Послание из Никополя привело команду к Атлантике. Дела открываются по порядку. Все одиннадцать готовы.','A message from Nikopol brought the team to the Atlantic. Cases unlock in order. All eleven are ready.','Послання з Нікополя привело команду до Атлантики. Справи відкриваються за порядком. Усі одинадцять готові.')+'</p>'+btn(next<0?t('Перечитать последнее дело','Revisit the latest case','Перечитати останню справу'):t('Продолжить расследование','Continue investigation','Продовжити розслідування'),next<0?'M.open('+(MIAMI.length-1)+');M.go(4)':'M.open('+next+')','go')+'</div>'+(seasonDone()?'<div class="m-season-complete"><div><small>'+t('СЕЗОН ЗАВЕРШЁН','SEASON COMPLETE','СЕЗОН ЗАВЕРШЕНО')+'</small><h2>'+t('Следующая остановка — Калифорния','Next stop — California','Наступна зупинка — Каліфорнія')+'</h2></div>'+btn(t('Открыть сезон III','Open season III','Відкрити сезон III'),'M.california()')+'</div>':'')+(progress.cases[1].won?unlockedCard():'')+'<div class="row"><h2>'+t('Архив дел','Case archive','Архів справ')+'</h2><small>'+done+' / 11</small></div><div class="miami-case-list">'+cards+'</div>'+(demoMode?btn(t('Скачать замечания','Download notes','Завантажити зауваження'),'M.exportNotes()'):'')+'<p class="dim">'+status()+'</p>';
}
function unlockedCard(){return '<section class="m-unlock"><div class="m-sherlock" role="img" aria-label="'+t('Портрет Шерлока Холмса','Portrait of Sherlock Holmes','Портрет Шерлока Голмса')+'"></div><div><small>'+t('ПЕРСОНАЖ ОТКРЫТ','CHARACTER UNLOCKED','ПЕРСОНАЖ ВІДКРИТО')+'</small><h2>'+t('Шерлок Холмс','Sherlock Holmes','Шерлок Голмс')+'</h2><p>'+t('Участвует в расследованиях с третьего дела.','Joins investigations from case three.','Бере участь у розслідуваннях із третьої справи.')+'</p></div></section>'}
function californiaHTML(){
 const solved=calProgress.cases.filter(x=>x.won).length,next=calProgress.cases.findIndex(x=>!x.won);
 const cards=CALIFORNIA.map((m,i)=>{
  const allowed=i===0||calProgress.cases[i-1].won,isDone=calProgress.cases[i].won;
  const title=allowed||i<4?tr(m.title):t('Засекречено','Classified','Засекречено');
  return '<button class="item" '+(allowed?'onclick="M.open('+i+')"':'disabled')+'><span><b>'+String(i+1).padStart(2,'0')+'</b>　'+esc(title)+'</span><small>'+(isDone?t('✓ РЕШЕНО','✓ SOLVED','✓ РОЗКРИТО'):allowed?t('ОТКРЫТЬ','OPEN','ВІДКРИТИ'):'🔒')+'</small></button>';
 }).join('');
 return '<div class="row">'+btn(t('Все сезоны','All seasons','Усі сезони'),'M.series()')+btn(t('Архив Майами','Miami archive','Архів Маямі'),'M.miami()')+'<small>'+t('СЕЗОН 03','SEASON 03','СЕЗОН 03')+' · '+solved+'/11</small></div><img class="miami-hero cal-banner" src="series/california-banner.png" alt=""><section class="box"><small>'+t('КАЛИФОРНИЯ','CALIFORNIA','КАЛІФОРНІЯ')+'</small><h1>'+t('Отдых в Калифорнии','Vacation in California','Відпочинок у Каліфорнії')+'</h1><p>'+t('След из Майами ведёт к человеку, которого никто не может опознать. Одиннадцать дел открываются по порядку.','The trail from Miami leads to someone no one can identify. Eleven cases unlock in order.','Слід із Маямі веде до людини, яку ніхто не може впізнати. Одинадцять справ відкриваються за порядком.')+'</p>'+btn(next<0?t('Перечитать финал','Revisit finale','Перечитати фінал'):t(next===0?'Начать расследование':'Продолжить расследование',next===0?'Begin investigation':'Continue investigation',next===0?'Почати розслідування':'Продовжити розслідування'),next<0?'M.open(10);M.go(4)':'M.open('+next+')','go')+'</section><section class="m-unlock"><i class="m-jane-avatar" aria-hidden="true"></i><div><small>'+t('СОЮЗНИК','ALLY','СОЮЗНИК')+'</small><h2>'+t('Патрик Джейн','Patrick Jane','Патрік Джейн')+'</h2><p>'+t('Психологический анализ · проверка показаний вопросами и фактами.','Psychological analysis · testing statements with questions and facts.','Психологічний аналіз · перевірка свідчень запитаннями й фактами.')+'</p></div></section>'+(calDone()?'<div class="m-season-complete"><div><small>'+t('СЕЗОН ЗАВЕРШЁН','SEASON COMPLETE','СЕЗОН ЗАВЕРШЕНО')+'</small><h2>'+t('Следующая остановка — Чикаго','Next stop — Chicago','Наступна зупинка — Чикаго')+'</h2></div>'+btn(t('Открыть сезон IV','Open season IV','Відкрити сезон IV'),'M.chicago()')+'</div>':'<div class="m-panel m-person">'+silhouette()+'<div><small>'+t('ГЛАВНАЯ ЦЕЛЬ','MAIN TARGET','ГОЛОВНА МЕТА')+'</small><h2>'+t('Кровавый Джон','Red John','Кривавий Джон')+'</h2>'+badge(t('ЛИЧНОСТЬ НЕ УСТАНОВЛЕНА','IDENTITY UNKNOWN','ОСОБУ НЕ ВСТАНОВЛЕНО'))+'</div></div>')+'<div class="row"><h2>'+t('Архив дел','Case archive','Архів справ')+'</h2><small>'+solved+' / 11</small></div><div class="miami-case-list">'+cards+'</div>'+(calDemo?btn(t('Скачать замечания','Download notes','Завантажити зауваження'),'M.exportNotes()'):'')+'<p class="dim">'+status()+'</p>';
}
function chicagoHTML(){
 const solved=chiProgress.cases.filter(x=>x.won).length,next=chiProgress.cases.findIndex(x=>!x.won);
 const cards=CHICAGO.map((m,i)=>{const allowed=i===0||chiProgress.cases[i-1].won,done=chiProgress.cases[i].won;return '<button class="item" '+(allowed?'onclick="M.open('+i+')"':'disabled')+'><span><b>'+String(i+1).padStart(2,'0')+'</b>　'+esc(allowed||i<3?tr(m.title):t('Засекречено','Classified','Засекречено'))+'</span><small>'+(done?t('✓ РЕШЕНО','✓ SOLVED','✓ РОЗКРИТО'):allowed?t('ОТКРЫТЬ','OPEN','ВІДКРИТИ'):'🔒')+'</small></button>'}).join('');
 return '<div class="row">'+btn(t('Все сезоны','All seasons','Усі сезони'),'M.series()')+btn(t('Архив Калифорнии','California archive','Архів Каліфорнії'),'M.california()')+'<small>'+t('СЕЗОН 04','SEASON 04','СЕЗОН 04')+' · '+solved+'/11</small></div><img class="miami-hero chi-banner" src="series/chicago-banner.png" alt=""><section class="box"><small>'+t('ЧИКАГО','CHICAGO','ЧИКАГО')+'</small><h1>'+t('Холодное дело','Cold case','Холодна справа')+'</h1><p>'+t('Зимний Чикаго. Старые семьи, уничтоженные архивы и новая цифровая цепочка. Каждое дело приближает команду к разгадке.','Winter in Chicago. Old families, destroyed archives and a new digital trail. Each case brings the team closer to the truth.','Зимове Чикаго. Старі родини, знищені архіви й новий цифровий слід. Кожна справа наближає команду до розгадки.')+'</p>'+btn(next<0?t('Перечитать финал','Revisit finale','Перечитати фінал'):t('Продолжить расследование','Continue investigation','Продовжити розслідування'),next<0?'M.open(10);M.go(4)':'M.open('+next+')','go')+'</section>'+(chiProgress.cases[1].won?'<section class="m-unlock"><i class="m-eiden-avatar" aria-hidden="true"></i><div><small>'+t('СОЮЗНИК','ALLY','СОЮЗНИК')+'</small><h2>'+t('Эйден Брукс','Eiden Brooks','Ейден Брукс')+'</h2><p>'+t('Цифровая экспертиза · сверка записей и независимых копий.','Digital forensics · comparing records and independent copies.','Цифрова експертиза · звірка записів і незалежних копій.')+'</p></div></section>':'')+(chiDone()?'<div class="m-season-complete"><div><small>'+t('СЕЗОН ЗАВЕРШЁН','SEASON COMPLETE','СЕЗОН ЗАВЕРШЕНО')+'</small><h2>'+t('Следующая остановка — Манчестер','Next stop — Manchester','Наступна зупинка — Манчестер')+'</h2></div>'+btn(t('Открыть сезон V','Open season V','Відкрити сезон V'),'M.manchester()')+'</div>':'<div class="m-panel m-person">'+silhouette()+'<div><small>'+t('ГЛАВНАЯ ЦЕЛЬ','MAIN TARGET','ГОЛОВНА МЕТА')+'</small><h2>'+t('Личность неизвестна','Identity unknown','Особу не встановлено')+'</h2>'+badge(t('ЗАСЕКРЕЧЕНО','CLASSIFIED','ЗАСЕКРЕЧЕНО'))+'</div></div>')+'<div class="row"><h2>'+t('Архив дел','Case archive','Архів справ')+'</h2><small>'+solved+' / 11</small></div><div class="miami-case-list">'+cards+'</div>'+(chiDemo?btn(t('Скачать замечания','Download notes','Завантажити зауваження'),'M.exportNotes()'):'')+'<p class="dim">'+status()+'</p>';
}
function manchesterHTML(){
 const solved=manProgress.cases.filter(x=>x.won).length,next=manProgress.cases.findIndex(x=>!x.won),lost=manProgress.cases[5].won,done=manDone();
 const cards=MANCHESTER.map((m,i)=>{const allowed=i===0||manProgress.cases[i-1].won,win=manProgress.cases[i].won;return '<button class="item" '+(allowed?'onclick="M.open('+i+')"':'disabled')+'><span><b>'+String(i+1).padStart(2,'0')+'</b>　'+esc(allowed||i<3?tr(m.title):t('Засекречено','Classified','Засекречено'))+'</span><small>'+(win?t('✓ РЕШЕНО','✓ SOLVED','✓ РОЗКРИТО'):allowed?t('ОТКРЫТЬ','OPEN','ВІДКРИТИ'):'🔒')+'</small></button>'}).join('');
 return '<div class="row">'+btn(t('Все сезоны','All seasons','Усі сезони'),'M.series()')+btn(t('Архив Чикаго','Chicago archive','Архів Чикаго'),'M.chicago()')+'<small>'+t('СЕЗОН 05','SEASON 05','СЕЗОН 05')+' · '+solved+'/11</small></div><img class="miami-hero man-banner" src="series/man-banner.webp" alt=""><section class="box"><small>'+t('МАНЧЕСТЕР','MANCHESTER','МАНЧЕСТЕР')+'</small><h1>'+t('Последняя нить','The final thread','Остання нитка')+'</h1><p>'+t('Пять городов. Один неизвестный заказчик. Последнее расследование начинается с открытки из Чикаго.','Five cities. One unknown client. The last investigation begins with the Chicago postcard.','П’ять міст. Один невідомий замовник. Останнє розслідування починається з листівки з Чикаго.')+'</p>'+btn(next<0?t('Перечитать финал','Revisit finale','Перечитати фінал'):t('Продолжить расследование','Continue investigation','Продовжити розслідування'),next<0?'M.open(10);M.go(4)':'M.open('+next+')','go')+'</section>'+(lost?'<section class="m-unlock man-memorial"><i class="m-eiden-avatar"></i><div><small>'+t('ПАМЯТИ НАПАРНИКА','IN MEMORY','ПАМ’ЯТІ НАПАРНИКА')+'</small><h2>'+t('Эйден Брукс','Eiden Brooks','Ейден Брукс')+'</h2><p>'+t('Его последняя улика осталась в архиве. Шерлок и Патрик возвращаются в команду.','His last clue remains in the archive. Sherlock and Patrick return to the team.','Його останній доказ залишився в архіві. Шерлок і Патрік повертаються до команди.')+'</p></div></section>':'')+(done?'<div class="m-season-complete"><div><small>55 / 55</small><h2>'+t('История завершена','Story complete','Історію завершено')+'</h2></div>'+btn(t('Все сезоны','All seasons','Усі сезони'),'M.series()')+'</div>':'<div class="m-panel m-person">'+silhouette()+'<div><small>'+t('ГЛАВНАЯ ЦЕЛЬ','MAIN TARGET','ГОЛОВНА МЕТА')+'</small><h2>'+t('Архитектор','The Architect','Архітектор')+'</h2>'+badge(t('ЛИЧНОСТЬ НЕИЗВЕСТНА','IDENTITY UNKNOWN','ОСОБА НЕВІДОМА'))+'</div></div>')+'<div class="row"><h2>'+t('Архив дел','Case archive','Архів справ')+'</h2><small>'+solved+' / 11</small></div><div class="miami-case-list">'+cards+'</div>'+(manDemo?btn(t('Скачать замечания','Download notes','Завантажити зауваження'),'M.exportNotes()'):'')+'<p class="dim">'+status()+'</p>';
}
function sceneHTML(){if(activeSeason===5){if(j===10)return '<img class="miami-hero man-banner" src="series/man-banner.webp" alt="'+esc(tr(mission().points[0].name))+'">';return '<div class="man-scene '+(j<5?'man-scene-01':'man-scene-06')+'" style="background-position:center '+(j%5*25)+'%" role="img" aria-label="'+esc(tr(mission().points[0].name))+'"></div>';}if(activeSeason===4){if(j===10)return '<img class="miami-hero chi-banner" src="series/chi-final.png" alt="'+esc(tr(mission().points[0].name))+'">';return '<div class="chi-scene '+(j<5?'chi-scene-01':'chi-scene-06')+'" style="background-position:center '+(j%5*25)+'%" role="img" aria-label="'+esc(tr(mission().points[0].name))+'"></div>';}if(activeSeason===3){if(j===0)return '<img class="miami-hero cal-banner" src="series/california-banner.png" alt="'+esc(tr(mission().points[0].name))+'">';return '<div class="cal-scene '+(j<=5?'cal-scene-02':'cal-scene-07')+'" style="background-position:center '+((j-1)%5*25)+'%" role="img" aria-label="'+esc(tr(mission().points[0].name))+'"></div>';}let cls='m-scene',pos=0;if(j<4)pos=(j%2)*100;else if(j<8){cls+=' m-scene-05';pos=(j-4)*100/3}else{cls+=' m-scene-09';pos=(j-8)*50}return '<div class="'+cls+'" style="background-position:center '+pos+'%" role="img" aria-label="'+esc(tr(mission().points[0].name))+'"></div>'}
function caseHTML(){
 const label=[t('Карта','Map','Карта'),t('Досье','Dossier','Досьє'),t('Доска','Board','Дошка'),t('Блокнот','Notebook','Блокнот'),t('Финал','Finale','Фінал')];
 const idxTab={map:0,location:0,evidence:back==='dossier'?1:0,dossier:1,board:2,notes:3,final:4}[page];
 const nav='<div class="series-nav">'+label.map((x,i)=>btn(x,'M.go('+i+')',i===idxTab?'on':'')).join('')+'</div>';
 const header=(page==='map'?((teamActive()||activeSeason===4)?sceneHTML():'<img class="miami-hero" src="series/miami-banner.jpg" alt="">'):'')+'<div class="row">'+btn(t('Сезон','Season','Сезон'),activeSeason===5?'M.manchester()':activeSeason===4?'M.chicago()':activeSeason===3?'M.california()':'M.miami()')+'<small>'+t('ДЕЛО','CASE','СПРАВА')+' '+String(j+1).padStart(2,'0')+'</small></div><div class="case-title"><h1>'+(activeSeason===5?t('Последняя нить','The final thread','Остання нитка'):activeSeason===4?t('Холодное дело','Cold case','Холодна справа'):activeSeason===3?t('Отдых в Калифорнии','Vacation in California','Відпочинок у Каліфорнії'):t('Возвращение в Майами','Return to Miami','Повернення до Маямі'))+'</h1><small>'+esc(tr(mission().title))+'</small></div>';
 const body={map:mapHTML,location:locationHTML,evidence:evidenceHTML,dossier:dossierHTML,board:boardHTML,notes:notesHTML,final:finalHTML}[page]();
 return nav+header+(inDemo()?replayBar():'')+(teamActive()&&!(activeSeason===5&&page==='final'&&state().won&&mission().manFinal)?heroBar():'')+body;
}
function mapHTML(){
 const m=mission(),s=state();
 const pins=m.points.map((p,i)=>{
  const ids=m.evidence.map((e,k)=>e.location===i?k:-1).filter(k=>k>=0);
  const complete=ids.every(seen);
  return '<button class="map-pin '+(i===0?'scene ':'')+(complete?'visited':'')+'" style="left:'+p.x+'%;top:'+p.y+'%" aria-label="'+esc(tr(p.name))+'" onclick="M.location('+i+')">'+p.icon+'<span class="pin-label">'+esc(tr(p.name))+'</span></button>';
 }).join('');
 const list=m.points.map((p,i)=>{
  const ids=m.evidence.map((e,k)=>e.location===i?k:-1).filter(k=>k>=0);
  return '<button class="m-loc" onclick="M.location('+i+')"><span class="m-icon">'+p.icon+'</span><span class="m-name">'+esc(tr(p.name))+'</span><small class="m-count">'+ids.filter(seen).length+'/'+ids.length+'</small></button>';
 }).join('');
 return '<div class="miami-layout"><div><div class="miami-map" id="mMap"><div class="map-inner '+(activeSeason===5?'man-map-'+m.mapTheme:activeSeason===4?'chi-map-'+m.mapTheme:activeSeason===3?'cal-map-'+(m.mapTheme||'city'):'')+'" id="mMapInner">'+pins+'</div><div class="miami-zoom">'+btn('+','M.zoom(0.25)')+btn('−','M.zoom(-0.25)')+btn('⟲','M.resetMap()')+'</div><div class="miami-key"><span style="color:#ff91b4">● '+t('Место преступления','Crime scene','Місце злочину')+'</span><span style="color:#82e8d2">● '+t('Локация','Location','Локація')+'</span><span style="color:#dec08b">● '+t('Осмотрено','Examined','Оглянуто')+'</span></div></div><div class="dim">'+t('Художественная карта. Масштаб и положение объектов условны.','Illustrated map. Scale and positions are approximate.','Художня карта. Масштаб і розташування об’єктів умовні.')+'</div></div><aside class="miami-sidebar"><section class="m-panel"><div class="row"><h2>'+t('Локации','Locations','Локації')+'</h2><small>'+t('Улики','Clues','Докази')+' '+s.seen.length+'/'+m.evidence.length+'</small></div><div class="m-locations">'+list+'</div></section><section class="m-panel"><h2>'+t('Подозреваемый','Suspect','Підозрюваний')+'</h2><div class="m-person">'+(s.won?portrait(m.culprit):silhouette())+'<div><h3>'+esc(s.won?(m.reveal?t('Джеймс Мориарти','James Moriarty','Джеймс Моріарті'):tr(m.suspects[m.culprit].name)):t('Личность неизвестна','Identity unknown','Особу не встановлено'))+'</h3><span class="dim">'+t('Версия расследования','Investigation theory','Версія розслідування')+'</span></div></div></section></aside></div><div class="m-intro">'+esc(tr(m.intro))+'</div>'+teamRoles().map(i=>talk(i,tr(m.dialogue[i]))).join('');
}
function setupMap(){
 const map=document.getElementById('mMap');if(!map)return;
 setZoom();
 let start=null;
 map.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;if(zoomM<=1)return;start={x:e.clientX,y:e.clientY,px:panX,py:panY};map.setPointerCapture(e.pointerId)});
 map.addEventListener('pointermove',e=>{if(!start)return;panX=start.px+e.clientX-start.x;panY=start.py+e.clientY-start.y;setZoom()});
 map.addEventListener('pointerup',()=>start=null);map.addEventListener('pointercancel',()=>start=null);
 map.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();zoomM=Math.max(1,Math.min(2.6,zoomM+(e.deltaY<0?.15:-.15)));setZoom()}},{passive:false});
}
function setZoom(){
 const map=document.getElementById('mMap'),inner=document.getElementById('mMapInner');if(!map||!inner)return;
 const mx=(zoomM-1)*map.clientWidth/2,my=(zoomM-1)*map.clientHeight/2;
 panX=Math.max(-mx,Math.min(mx,panX));panY=Math.max(-my,Math.min(my,panY));
 inner.style.transform='translate('+panX+'px,'+panY+'px) scale('+zoomM+')';
}
const heroName=i=>[t('Декстер','Dexter','Декстер'),t('Скуби-Ду','Scooby-Doo','Скубі-Ду'),t('Шерлок','Sherlock','Шерлок'),t('Патрик','Patrick','Патрік'),t('Эйден','Eiden','Ейден')][i];
const heroSkill=i=>[t('Экспертиза','Forensics','Експертиза'),t('Поиск','Search','Пошук'),t('Дедукция','Deduction','Дедукція'),t('Анализ показаний','Statement analysis','Аналіз свідчень'),t('Цифровая экспертиза','Digital forensics','Цифрова експертиза')][i];
const heroClass=i=>['dx','sd','m-holmes-avatar','m-jane-avatar','m-eiden-avatar'][i];
function heroBar(){return '<section class="m-team"><div class="row"><small>'+t('КОМАНДА · ВЫБЕРИ ГЕРОЯ','TEAM · SELECT A HERO','КОМАНДА · ОБЕРИ ГЕРОЯ')+'</small><small>'+esc(heroSkill(state().hero))+'</small></div><div class="m-heroes">'+teamRoles().map(i=>'<button class="m-hero-button '+(state().hero===i?'active':'')+'" aria-pressed="'+(state().hero===i)+'" onclick="M.hero('+i+')"><i class="'+heroClass(i)+'" aria-hidden="true"></i><span><strong>'+esc(heroName(i))+'</strong><small>'+esc(heroSkill(i))+'</small></span></button>').join('')+'</div></section>'}
function portrait(i){if(activeSeason===5){const col=mission().portraitOrder[i];if(j===10&&i===mission().culprit)return silhouette();const group=j<3?'01':j<6?'04':j<9?'07':'10',y=j>=9?(j-9)*100:j%3*50;return '<span class="m-portrait man-portrait-'+group+'" role="img" aria-label="'+esc(tr(mission().suspects[i].name))+'" style="background-position:'+(col*50)+'% '+y+'%"></span>'}if(activeSeason===4){const group=j<3?'01':j<6?'04':j<9?'07':'10',col=mission().portraitOrder[i],y=j>=9?(j-9)*100:j%3*50;return '<span class="m-portrait chi-portrait-'+group+'" role="img" aria-label="'+esc(tr(mission().suspects[i].name))+'" style="background-position:'+(col*50)+'% '+y+'%"></span>'}if(activeSeason===3){
 let cls='cal-portrait',pos=['100% 0%','0% 100%','100% 100%'][i];
 if(j>0){const col=mission().portraitOrder?.[i]??i;cls+=' '+(j<=3?'cal-portrait-02':j<=6?'cal-portrait-05':j<=9?'cal-portrait-08':'cal-portrait-11');pos=(col*50)+'% '+(j===10?50:((j-1)%3)*50)+'%';}
 return '<span class="m-portrait '+cls+'" role="img" aria-label="'+esc(tr(mission().suspects[i].name))+'" style="background-position:'+pos+'"></span>';
}const cls=j<2?'':j<4?'next-portrait':j<8?'portrait-05':'portrait-09',y=j<4?(j%2)*100:j<8?(j-4)*100/3:(j-8)*50;return '<span class="m-portrait '+cls+'" role="img" aria-label="'+esc(tr(mission().suspects[i].name))+'" style="background-position:'+(i*50)+'% '+y+'%"></span>'}
function talk(who,line){return '<div class="talk"><i class="'+heroClass(who)+'" aria-hidden="true"></i><div><small>'+esc(heroName(who).toUpperCase())+'</small><br>'+esc(line)+'</div></div>'}
const replies={
 yes:[tri('Верная связь','Correct connection','Правильний зв’язок'),tri('Факты совпадают. Теперь у нас есть основание для вывода.','The facts match. Now we have grounds for a conclusion.','Факти збігаються. Тепер маємо підставу для висновку.'),tri('Ура, ниточка на месте!','Hooray, another thread!','Ура, ниточка на місці!')],
 no:[tri('Связь не подтверждена','Connection not proven','Зв’язок не підтверджено'),tri('Проверь, что именно подтверждает вторая улика.','Check exactly what the second clue proves.','Перевір, що саме підтверджує другий доказ.'),tri('Р-р-разве? Попробуем ещё.','R-really? Let’s try again.','Р-р-справді? Спробуємо ще.')],
 again:[tri('Связь уже есть','Connection already found','Зв’язок уже знайдено'),tri('Эта версия подтверждена. Ищи следующую.','This theory is proven. Find the next one.','Цю версію підтверджено. Шукай наступну.'),tri('Эту ниточку я помню!','I remember that thread!','Цю ниточку я пам’ятаю!')],
 won:[tri('Верный вывод','Correct conclusion','Правильний висновок'),tri('Доказательства выдержали проверку. Дело раскрыто.','The evidence holds up. Case solved.','Докази витримали перевірку. Справу розкрито.'),tri('Мы справились!','We did it!','Ми впоралися!')],
 short:[tri('Не хватает данных','Insufficient evidence','Бракує доказів'),tri('Нужно больше фактов, прежде чем подписывать протокол.','We need more facts before signing the report.','Потрібно більше фактів, перш ніж підписувати протокол.'),tri('Я ещё раз проверю улики.','I’ll check the clues again.','Я ще раз перевірю докази.')]
};
function response(kind,detail=''){
 const r=replies[kind], holmes={yes:t('Именно так. Связь подтверждают документы.','Precisely. The documents support the connection.','Саме так. Зв’язок підтверджують документи.'),no:t('Совпадение ещё не доказательство.','Coincidence is not evidence.','Збіг — ще не доказ.'),again:t('Перейдём к следующему противоречию.','On to the next contradiction.','Перейдімо до наступної суперечності.'),won:t('Теперь вывод следует из фактов.','Now the conclusion follows from the facts.','Тепер висновок випливає з фактів.'),short:t('В цепочке рассуждений пока есть пробелы.','There are still gaps in the chain of reasoning.','У ланцюгу міркувань поки є прогалини.')}[kind];return '<section class="response '+(kind==='no'?'no':kind==='short'?'short':'')+'" role="status"><b>'+esc(tr(r[0]))+'</b>'+(detail?'<p>'+esc(detail)+'</p>':'')+talk(0,tr(r[1]))+talk(1,tr(r[2]))+(teamRoles().includes(2)?talk(2,holmes):'')+(teamRoles().includes(4)?talk(4,kind==='yes'||kind==='won'?t('Независимые данные подтверждают вывод.','Independent data confirms the conclusion.','Незалежні дані підтверджують висновок.'):t('Проверь источник и сравни записи ещё раз.','Check the source and compare the records again.','Перевір джерело й зістав записи ще раз.')):'')+(teamRoles().includes(3)?talk(3,kind==='yes'||kind==='won'?t('Хороший вопрос, подкреплённый фактами.','A good question backed by facts.','Гарне запитання, підкріплене фактами.'):t('Не торопитесь: проверим, что действительно известно.','Don’t rush: let’s check what we actually know.','Не поспішайте: перевірмо, що справді відомо.')):'')+'</section>';
}
function evidenceButton(i,from){
 const e=mission().evidence[i],lab=e.lab&&!seen(i);
 return '<button class="m-evidence" onclick="M.read('+i+',\''+from+'\')">'+(e.suspect!==undefined?portrait(e.suspect):'')+'<span style="flex:1"><b>'+esc(tr(e.title))+'</b><br><span class="pin-detail">'+esc(tr(e.type))+'</span></span><span class="status">'+(seen(i)?'✓':e.role!==undefined?esc(heroSkill(e.role)):lab?t('Экспертиза','Lab','Експертиза'):t('Осмотреть','Inspect','Оглянути'))+'</span></button>';
}
function locationHTML(){
 const m=mission(),p=m.points[locationIndex];
 return btn(t('Карта','Map','Карта'),'M.go(0)')+'<div class="locbanner"><em>'+p.icon+'</em><div><h2>'+esc(tr(p.name))+'</h2><span class="dim">'+esc(tr(p.desc))+'</span></div></div>'+m.evidence.map((e,i)=>e.location===locationIndex?evidenceButton(i,'location'):'').join('')+'<div class="box"><small>'+t('ОСМОТР','INSPECTION','ОГЛЯД')+'</small><p>'+t('Открой материалы, чтобы перенести их на доску.','Open items to transfer them to the board.','Відкрий матеріали, щоб перенести їх на дошку.')+'</p></div>';
}
function evidenceHTML(){
 const m=mission(),e=m.evidence[evidenceIndex],s=state();
 let result=btn(t('Назад','Back','Назад'),back==='dossier'?'M.go(1)':'M.location('+e.location+')');
 if(e.role!==undefined&&!seen(evidenceIndex)&&e.role!==s.hero){
  return result+'<section class="box m-role-gate"><small>'+esc(heroSkill(e.role).toUpperCase())+'</small><h2>'+esc(tr(e.title))+'</h2>'+talk(e.role,t('Эту улику смогу проверить я. Переключись на меня.','I can examine this clue. Switch to me.','Цей доказ зможу перевірити я. Перемкнися на мене.'))+btn(t('Выбрать героя','Select hero','Обрати героя')+' · '+heroName(e.role),'M.hero('+e.role+')','go')+'</section>';
 }
 if(e.challenge&&!seen(evidenceIndex)){
  const ch=m.challenges[e.challenge], missing=ch.inputs.filter(i=>!seen(i));
  result+='<section class="box"><small>'+esc(heroSkill(e.role).toUpperCase())+'</small><h2>'+esc(tr(e.title))+'</h2>'+talk(e.role,tr(ch.question));
  if(missing.length)result+='<div class="notice">'+t('Сначала соберите материалы','First collect these materials','Спочатку зберіть матеріали')+'</div>'+missing.map(i=>btn(tr(m.evidence[i].title),'M.location('+m.evidence[i].location+')')).join('');
  else result+='<div class="m-lab-options">'+ch.choices.map((q,i)=>btn(tr(q),'M.challenge('+i+')')).join('')+'</div>'+(labMsg?'<div class="notice" role="status">'+esc(labMsg)+'</div>':'');
  return result+'</section>';
 }
 if(e.lab&&!seen(evidenceIndex)){
  let has=seen(m.lab.input)&&(!m.lab.extraInputs||m.lab.extraInputs.every(seen));const need=[m.lab.input,...(m.lab.extraInputs||[])].find(i=>!seen(i));
  result+='<section class="box"><small>'+t('ЭКСПЕРТИЗА','FORENSIC TEST','ЕКСПЕРТИЗА')+'</small><h2>'+esc(tr(e.title))+'</h2><p>'+esc(tr(m.lab.question))+'</p>';
  if(!has)result+='<div class="notice">'+t('Сначала найдите материал','First find the material','Спочатку знайдіть матеріал')+' «'+esc(tr(m.evidence[need].title))+'».</div>'+btn(t('Перейти к локации','Go to location','Перейти до локації'),'M.location('+m.evidence[need].location+')','go');
  else result+='<div class="m-lab-options">'+m.lab.choices.map((q,i)=>btn(tr(q),'M.lab('+i+')')).join('')+'</div>'+(labMsg?'<div class="notice" role="status">'+esc(labMsg)+'</div>':'');
  return result+'</section>';
 }
 if(e.suspect!==undefined){
  const person=m.suspects[e.suspect];
  result+='<div class="m-panel m-person">'+portrait(e.suspect)+'<div><h2>'+esc(tr(person.name))+'</h2><small>'+esc(tr(person.role))+'</small></div></div><div class="box"><small>'+t('ДОПРОС','INTERVIEW','ДОПИТ')+'</small><h3>'+t('Расскажите, что вам известно о деле.','Tell us what you know about the case.','Розкажіть, що вам відомо про справу.')+'</h3><blockquote>'+esc(tr(person.statement))+'</blockquote>';
  if(seen(e.requires)){
   result+=btn(t('Предъявить улику','Present evidence','Пред’явити доказ')+' · '+tr(m.evidence[e.requires].title),'M.follow('+evidenceIndex+')');
   if(s.follow.includes(evidenceIndex))result+='<blockquote>'+esc(tr(person.follow))+'</blockquote>';
  }else result+='<p class="dim">'+t('Для повторного вопроса нужна улика','Find the clue for a follow-up question','Для повторного запитання потрібен доказ')+' «'+esc(tr(m.evidence[e.requires].title))+'».</p>';
  result+='</div>';
 }
 return result+'<div class="paper"><small>'+esc(tr(e.type))+'</small><h2>'+esc(tr(e.title))+'</h2>'+esc(tr(e.body))+'</div><small>✓ '+t('НА ДОСКЕ','ON THE BOARD','НА ДОШЦІ')+'</small>'+btn(t('Сопоставить улики','Connect clues','Зіставити докази'),'M.go(2)','go');
}
function dossierHTML(){
 const m=mission();
 return '<div class="row"><h2>'+t('Фигуранты','Persons of interest','Фігуранти')+'</h2><small>'+t('ДОСЬЕ','DOSSIER','ДОСЬЄ')+'</small></div><div class="m-dossier">'+m.suspects.map((p,i)=>{
  const k=m.evidence.findIndex(e=>e.suspect===i);
  return '<button class="m-suspect" onclick="M.location('+m.evidence[k].location+')">'+portrait(i)+'<strong>'+esc(tr(p.name))+'</strong><small>'+esc(tr(p.role))+'</small>'+(!seen(k)?'<small>🔒 '+t('Нужно допросить','Interview needed','Потрібен допит')+'</small>':'')+'</button>';
 }).join('')+'</div><div class="row"><h2>'+t('Улики','Clues','Докази')+'</h2><small>'+state().seen.length+' / '+m.evidence.length+'</small></div>'+(state().seen.length?state().seen.slice().sort((a,b)=>a-b).map(i=>evidenceButton(i,'dossier')).join(''):'<p class="dim">'+t('Осмотри места на карте.','Inspect locations on the map.','Оглянь місця на карті.')+'</p>');
}
function boardHTML(){
 const m=mission(),s=state();
 return '<div class="row"><h2>'+t('Доска','Board','Дошка')+'</h2><small>'+s.pairs.length+' / '+Object.keys(m.pairs).length+' '+t('СВЯЗЕЙ','CONNECTIONS','ЗВ’ЯЗКІВ')+'</small></div>'+(feedback||'<p class="dim">'+t('Выбери две найденные карточки, чтобы проверить логическую связь.','Select two discovered cards to verify a logical connection.','Обери дві знайдені картки, щоб перевірити логічний зв’язок.')+'</p>')+'<div class="board m-board" id="mWall">'+m.evidence.map((e,i)=>'<button class="note '+(seen(i)?selected===i?'sel':'':'locked')+'" id="mCard'+i+'" '+(seen(i)?'onclick="M.pair('+i+')"':'disabled')+'>'+ (seen(i)?(e.suspect!==undefined?portrait(e.suspect):'')+esc(tr(e.title)):'№ '+(i+1))+'</button>').join('')+'<svg id="mThreads" aria-hidden="true"></svg></div>'+s.pairs.map(k=>'<div class="box"><small>'+k.split('-').map(i=>esc(tr(m.evidence[+i].title))).join(' × ')+'</small><br>'+esc(tr(m.pairs[k]))+'</div>').join('')+'<details class="box"><summary>'+t('Обсудить дело с напарниками','Discuss the case with partners','Обговорити справу з напарниками')+'</summary>'+(activeSeason===5?talk(0,t('Сверь контрольную запись с находкой.','Compare the reference record to the item.','Зістав контрольний запис зі знахідкою.'))+talk(1,t('Записка подскажет, где искать!','The note tells us where to look!','Записка підкаже, де шукати!'))+(teamRoles().includes(4)?talk(4,t('Сравним прошлые и новые записи.','Compare earlier and new records.','Зіставимо попередні й нові записи.')):teamRoles().includes(2)?talk(2,t('Сопоставь старые дела с независимым архивом.','Compare old cases with the independent archive.','Зістав старі справи з незалежним архівом.')):''):activeSeason===4?talk(0,t('Сравни находку с контрольным образцом.','Compare the item with its control sample.','Зістав знахідку з контрольним зразком.'))+talk(1,t('Проверим место из записки!','Let’s check the place from the note!','Перевірмо місце із записки!'))+(j>=2?talk(4,t('Сопоставь независимую цифровую копию с первичным документом.','Compare the independent digital copy with the original record.','Зістав незалежну цифрову копію з первинним документом.')):''):teamActive()?talk(0,t('Проверь материал в лаборатории, затем сопоставь результаты.','Examine the material in the lab, then compare results.','Перевір матеріал у лабораторії, потім зістав результати.'))+talk(1,t('Дай мне поискать спрятанную находку!','Let me search for the concealed clue!','Дай мені пошукати захований доказ!'))+talk(2,t('Сопоставь свидетельства с документами. Не пропусти противоречие.','Compare statements to documents. Do not miss the contradiction.','Зістав свідчення з документами. Не пропусти суперечність.')):talk(0,t('Сначала установи время, затем сравни номер пропуска с журналом. Проверь мотив и цепочку писем.','Establish the time, then compare the pass number with the register. Check the motive and the chain of messages.','Спочатку визнач час, потім зістав номер перепустки з журналом. Перевір мотив і ланцюг листів.'))+talk(1,j===1?t('А голос из рации? Старый план точно пригодится.','What about the radio voice? The old plan might help.','А голос із рації? Старий план точно стане в пригоді.'):t('А что было на бумаге? Поищи водяной знак.','What was on the paper? Look for the watermark.','А що було на папері? Пошукай водяний знак.')))+(teamRoles().includes(3)?talk(3,t('Сравни закрытый документ с показаниями фигуранта. Не подсказывай ответ.','Compare the sealed record with the suspect’s statement. Don’t give away the answer.','Зістав закритий документ зі свідченнями фігуранта. Не підказуй відповідь.')):'')+'</details>';
}
function drawM(){
 if(root.hidden||page!=='board')return;
 const wall=document.getElementById('mWall'),svg=document.getElementById('mThreads');if(!wall||!svg)return;
 svg.innerHTML=state().pairs.map(k=>{const [a,b]=k.split('-').map(i=>document.getElementById('mCard'+i));return !a||!b?'':'<path d="M'+(a.offsetLeft+a.offsetWidth/2)+' '+(a.offsetTop+5)+' L'+(b.offsetLeft+b.offsetWidth/2)+' '+(b.offsetTop+5)+'" stroke="#da5b41" stroke-width="3" fill="none" opacity=".88"/>'}).join('');
}
function notesHTML(){return '<h2>'+t('Блокнот','Notebook','Блокнот')+'</h2><textarea id="miamiNotes" aria-label="'+t('Блокнот','Notebook','Блокнот')+'" placeholder="'+(inDemo()?t('Что здесь стоит исправить?','What needs fixing here?','Що тут варто виправити?'):t('Версии, время, мотивы…','Theories, times, motives…','Версії, час, мотиви…'))+'" oninput="M.note(this.value)">'+esc(state().notes)+'</textarea><p class="dim">'+status()+'</p>'}
function selectField(name,title,items,v){return '<label>'+esc(title)+'<select id="m-'+name+'" onchange="M.answer(\''+name+'\',+this.value)"><option value="-1" '+sel(v,-1)+'>'+t('Выберите ответ','Choose an answer','Оберіть відповідь')+'</option>'+items.map((x,i)=>'<option value="'+i+'" '+sel(v,i)+'>'+esc(tr(x))+'</option>').join('')+'</select></label>'}
const endingTitles=[null,Tplaceholder('За закрытой дверью','Behind closed doors','За зачиненими дверима'),Tplaceholder('Нить разорвана','Thread broken','Нитку розірвано'),Tplaceholder('Тишина','Silence','Тиша')];
function Tplaceholder(...a){return a}
function memorialHTML(){
 return '<section class="m-unlock man-memorial"><i class="m-eiden-avatar"></i><div><small>'+t('ПАМЯТИ ЭЙДЕНА','IN MEMORY OF EIDEN','ПАМ’ЯТІ ЕЙДЕНА')+'</small><h2>'+t('Последний сигнал','Last signal','Останній сигнал')+'</h2><blockquote>'+t('Скуби, помнишь Чикаго? Тогда ты спас нас. Теперь моя очередь. Не ищи меня. Найди правду.','Scooby, remember Chicago? You saved us then. Now it’s my turn. Don’t look for me. Find the truth.','Скубі, пам’ятаєш Чикаго? Тоді ти врятував нас. Тепер моя черга. Не шукай мене. Знайди правду.')+'</blockquote></div></section>';
}
function manFinalHTML(s,m){
 const e=s.ending,bad=e===3,good=e===2;
 const desc=bad?t('Декстер, Скуби, Шерлок и Патрик отвергают помощь и выбирают месть. Архитектор обманывает их. Никто из команды не возвращается из Манчестера. Все пятеро погибли. Досье остаются в его коллекции.','Dexter, Scooby, Sherlock and Patrick reject help and choose revenge. The Architect deceives them. No one on the team returns from Manchester. All five are dead. Their files remain in his collection.','Декстер, Скубі, Шерлок і Патрік відмовляються від допомоги й обирають помсту. Архітектор обманює їх. Ніхто з команди не повертається з Манчестера. Усі п’ятеро загинули. Їхні досьє залишаються в його колекції.'):good?t('Команда передаёт независимые копии властям, раскрывает сеть и не поддаётся провокации. Архитектор задержан. Доказательства из всех пяти городов опубликованы. Все четверо возвращаются домой.','The team sends independent copies to the authorities, exposes the network and refuses the provocation. The Architect is arrested. Evidence from all five cities is released. All four return home.','Команда передає незалежні копії владі, викриває мережу й не піддається провокації. Архітектора затримано. Докази з усіх п’яти міст оприлюднено. Усі четверо повертаються додому.'):t('Архитектор задержан, но часть цепочки остаётся под судебной печатью. Команда выживает; некоторые вопросы о его сообщниках остаются без ответа.','The Architect is detained, but some of the chain remains under court seal. The team survives; questions about accomplices remain unanswered.','Архітектора затримано, але частина ланцюга залишається під судовою печаткою. Команда виживає; деякі питання про його спільників залишаються без відповіді.');
 const cast=[0,1,2,3,4].map(i=>'<div class="man-cast-status '+(bad||i===4?'fallen':'')+'"><i class="'+heroClass(i)+'"></i><strong>'+esc(heroName(i))+'</strong><small>'+((bad||i===4)?t('ПОГИБ','DECEASED','ЗАГИНУВ'):t('ЖИВ','ALIVE','ЖИВИЙ'))+'</small></div>').join('');
 return '<section class="man-ending '+(bad?'man-bad':good?'man-good':'man-neutral')+'"><small>'+t('ФИНАЛ СЕРИАЛА','SERIES FINALE','ФІНАЛ СЕРІАЛУ')+' · '+e+'/3</small><h1>'+esc(tr(endingTitles[e]))+'</h1><p>'+desc+'</p></section><section class="m-panel man-boss"><img src="series/man-boss.webp" alt="'+t('Вымышленный Архитектор','Fictional Architect','Вигаданий Архітектор')+'"><div><small>'+t('ГЛАВНЫЙ ЗЛОДЕЙ','MASTERMIND','ГОЛОВНИЙ ЛИХОДІЙ')+'</small><h2>'+t('Архитектор','The Architect','Архітектор')+'</h2>'+badge(bad?t('ПОБЕДИЛ','VICTORIOUS','ПЕРЕМІГ'):t('ЗАДЕРЖАН','DETAINED','ЗАТРИМАНО'))+'<p>'+esc(tr(m.ending))+'</p><p>'+t('Он собирал не только преступников. Он хотел доказать, что и детективы — всего лишь фигуры в его игре.','He collected more than criminals. He wanted to prove that the detectives were merely pieces in his game.','Він збирав не лише злочинців. Він хотів довести, що й детективи — лише фігури в його грі.')+'</p></div></section><div class="man-cast">'+cast+'</div>'+(bad?'<div class="box"><blockquote>'+t('«Никополь. Майами. Калифорния. Чикаго. Манчестер. Коллекция завершена».','“Nikopol. Miami. California. Chicago. Manchester. The collection is complete.”','«Нікополь. Маямі. Каліфорнія. Чикаго. Манчестер. Колекцію завершено».')+'</blockquote><small>'+t('КОНЕЦ · СВЯЗЬ ПОТЕРЯНА','THE END · CONNECTION LOST','КІНЕЦЬ · ЗВ’ЯЗОК ВТРАЧЕНО')+'</small></div>':memorialHTML()+talk(1,t('Мы закончили дело, Эйден.','We finished the case, Eiden.','Ми закінчили справу, Ейдене.'))+talk(0,t('Первый конверт. Последняя нить. Мы больше не фигуры на его доске.','The first envelope. The final thread. We are no longer pieces on his board.','Перший конверт. Остання нитка. Ми більше не фігури на його дошці.'))+talk(2,t('Цепочка замкнулась.','The chain is complete.','Ланцюг замкнувся.'))+talk(3,t('Пора домой.','Time to go home.','Час додому.')))+'<div class="m-season-complete"><div><small>55 / 55</small><h2>'+t('Тёмный след · Конец истории','Dark Trace · End of the story','Темний слід · Кінець історії')+'</h2></div></div>'+(manDemo?'<section class="box"><h2>'+t('Посмотреть другие концовки','View other endings','Переглянути інші кінцівки')+'</h2><div class="man-end-buttons">'+[2,1,3].map(i=>btn(tr(endingTitles[i]),'M.demoEnding('+i+')',i===e?'go':'')).join('')+'</div></section>':'')+'<section class="dt-finale-credits"><p>'+t('Конец истории','End of the story','Кінець історії')+'</p>'+btn(t('Смотреть финальные титры','Watch end credits','Дивитися фінальні титри'),'M.credits()','go')+'</section>'+btn(t('Все сезоны','All seasons','Усі сезони'),'M.series()')+btn(t('Вернуться в архив сезона','Return to season archive','Повернутися до архіву сезону'),'M.manchester()');
}
function finalHTML(){
 const m=mission(),s=state();
 if(s.won&&s.ending){
  if(m.manFinal)return manFinalHTML(s,m);
  let ending=s.answers.policy===1?t('Копии отправлены в независимый архив. Свидетельства не исчезнут.','Copies were sent to an independent archive. The evidence will survive.','Копії передано до незалежного архіву. Документи не зникнуть.'):t('Оригиналы под печатью полиции. Команда сохраняет осторожность.','The originals are sealed by police. The team remains cautious.','Оригінали під печаткою поліції. Команда зберігає обережність.');
  const rescue=activeSeason===2&&j===1?'<div class="box"><small>'+t('СПАСЕНИЕ','RESCUE','ПОРЯТУНОК')+'</small><blockquote>'+t('— Вы пришли на семнадцать минут позже, чем я рассчитывал. Впрочем, я рад, что не ошибся в вас. Шерлок Холмс.','“You arrived seventeen minutes later than I expected. Still, I am glad I was right about you. Sherlock Holmes.”','— Ви прийшли на сімнадцять хвилин пізніше, ніж я розраховував. Утім, я радий, що не помилився у вас. Шерлок Голмс.')+'</blockquote>'+talk(1,t('Р-р-ребята, он нас ждал!','R-r-guys, he was expecting us!','Р-р-хлопці, він на нас чекав!'))+'</div>'+unlockedCard():'';
  const reveal=m.reveal?'<div class="m-reveal"><section class="m-panel m-person">'+portrait(m.culprit)+'<div><small>'+t('ЛИЧНОСТЬ УСТАНОВЛЕНА','IDENTITY CONFIRMED','ОСОБУ ВСТАНОВЛЕНО')+'</small><h2>'+t('Джеймс Мориарти','James Moriarty','Джеймс Моріарті')+'</h2>'+badge(t('ЗАДЕРЖАН','DETAINED','ЗАТРИМАНО'))+'</div></section><section class="m-panel m-person">'+silhouette()+'<div><small>'+t('ВЫШЕ МОРИАРТИ','ABOVE MORIARTY','ВИЩЕ МОРІАРТІ')+'</small><h2>'+t('Личность неизвестна','Identity unknown','Особу не встановлено')+'</h2>'+badge(t('ЗАСЕКРЕЧЕНО','CLASSIFIED','ЗАСЕКРЕЧЕНО'))+'</div></section></div>':'';
  if(m.chiFinal){
   const preserved=chiProgress.cases.filter(x=>x.answers.policy===1).length>=6;
   return response('won')+'<div class="box"><small>'+t('ДЕЛО 11 РАСКРЫТО','CASE 11 SOLVED','СПРАВУ 11 РОЗКРИТО')+'</small><h2>'+esc(tr(m.title))+'</h2><p>'+esc(tr(m.ending))+'</p></div><div class="m-reveal"><section class="m-panel m-person">'+portrait(m.culprit)+'<div><small>'+t('ЛИЧНОСТЬ УСТАНОВЛЕНА','IDENTITY CONFIRMED','ОСОБУ ВСТАНОВЛЕНО')+'</small><h2>'+t('Брайан Мозер','Brian Moser','Браян Мозер')+'</h2>'+badge(t('ПОГИБ','DECEASED','ЗАГИНУВ'))+'</div></section><section class="m-panel m-person">'+silhouette()+'<div><small>'+t('НЕИЗВЕСТНЫЙ КУКЛОВОД','UNKNOWN MASTERMIND','НЕВІДОМИЙ ЛЯЛЬКОВОД')+'</small><h2>?</h2>'+badge(t('ЛИЧНОСТЬ НЕ УСТАНОВЛЕНА','IDENTITY UNKNOWN','ОСОБУ НЕ ВСТАНОВЛЕНО'))+'</div></section></div><section class="box"><h2>'+t('Спасение','Rescue','Порятунок')+'</h2>'+talk(1,t('Я не мог оставить вас. Мы же команда!','I couldn’t leave you. We’re a team!','Я не міг залишити вас. Ми ж команда!'))+talk(0,t('Ты спас нас, Скуби. Спасибо.','You saved us, Scooby. Thank you.','Ти врятував нас, Скубі. Дякую.'))+talk(4,t('Мы в безопасности. Но кто-то вёл эту игру с самого начала.','We’re safe. But someone was running this game from the start.','Ми в безпеці. Але хтось вів цю гру від самого початку.'))+'</section><div class="box"><small>'+t('КОНЦОВКА','ENDING','КІНЦІВКА')+' · '+(preserved?t('АРХИВ СОХРАНЁН','ARCHIVE PRESERVED','АРХІВ ЗБЕРЕЖЕНО'):t('ПОД ПЕЧАТЬЮ','UNDER SEAL','ПІД ПЕЧАТКОЮ'))+'</small><p>'+(preserved?t('В Манчестер команда везёт независимые копии и полную цепочку доказательств.','The team takes independent copies and the full evidence trail to Manchester.','До Манчестера команда везе незалежні копії й повний ланцюг доказів.'):t('В Манчестере придётся восстановить связи из уцелевших записей.','In Manchester, the team must rebuild links from surviving records.','У Манчестері доведеться відновити зв’язки з уцілілих записів.'))+'</p></div><div class="paper"><small>'+t('ПОСЛЕ ТИТРОВ · ОТКРЫТКА ИЗ МАНЧЕСТЕРА','AFTER CREDITS · POSTCARD FROM MANCHESTER','ПІСЛЯ ТИТРІВ · ЛИСТІВКА З МАНЧЕСТЕРА')+'</small><h2>'+esc(tr(m.next))+'</h2></div><div class="m-season-complete"><div><small>11 / 11</small><h2>'+t('Холодное дело — завершено','Cold case — complete','Холодна справа — завершено')+'</h2><p>'+t('Сезон V · Манчестер — Последняя нить','Season V · Manchester — The final thread','Сезон V · Манчестер — Остання нитка')+'</p></div></div>'+btn(t('Открыть сезон V','Open season V','Відкрити сезон V'),'M.manchester()','go')+btn(t('Вернуться в архив сезона','Return to season archive','Повернутися до архіву сезону'),'M.chicago()');
  }
  if(m.calFinal){
   const independent=calProgress.cases.filter(x=>x.won&&x.answers.policy===1).length;
   const preserved=independent>=6;
   return response('won')+'<div class="box"><small>'+t('ДЕЛО 11 РАСКРЫТО','CASE 11 SOLVED','СПРАВУ 11 РОЗКРИТО')+'</small><h2>'+esc(tr(m.title))+'</h2><p>'+esc(tr(m.ending))+'</p></div><div class="m-reveal"><section class="m-panel m-person m-red">'+portrait(m.culprit)+'<div><small>'+t('ЛИЧНОСТЬ УСТАНОВЛЕНА','IDENTITY CONFIRMED','ОСОБУ ВСТАНОВЛЕНО')+'</small><h2>'+t('Кровавый Джон','Red John','Кривавий Джон')+'</h2><p>'+esc(tr(m.suspects[m.culprit].name))+'</p>'+badge(t('ЗАДЕРЖАН','DETAINED','ЗАТРИМАНО'))+'</div></section><section class="m-panel m-person">'+silhouette()+'<div><small>'+t('НЕИЗВЕСТНЫЙ КУКЛОВОД','UNKNOWN PUPPETEER','НЕВІДОМИЙ ЛЯЛЬКОВОД')+'</small><h2>?</h2>'+badge(t('ЛИЧНОСТЬ ЗАСЕКРЕЧЕНА','IDENTITY CLASSIFIED','ОСОБУ ЗАСЕКРЕЧЕНО'))+'</div></section></div><div class="box"><small>'+t('КОНЦОВКА','ENDING','КІНЦІВКА')+' · '+(preserved?t('НЕЗАВИСИМЫЙ АРХИВ','INDEPENDENT ARCHIVE','НЕЗАЛЕЖНИЙ АРХІВ'):t('ПОД ПЕЧАТЬЮ','UNDER SEAL','ПІД ПЕЧАТКОЮ'))+'</small><p>'+(preserved?t('Копии большинства дел защищены. В Чикаго команда берёт проверенную цепочку доказательств.','Copies of most cases are protected. The team takes a verified chain of evidence to Chicago.','Копії більшості справ захищені. До Чикаго команда везе перевірений ланцюг доказів.'):t('Оригиналы защищены судебной печатью. Старые связи придётся восстановить из уцелевших копий в Чикаго.','The originals are protected under court seal. Old links must be reconstructed from surviving copies in Chicago.','Оригінали захищені судовою печаткою. Старі зв’язки доведеться відновити з уцілілих копій у Чикаго.'))+'</p></div><section class="box"><h2>'+t('Прощание','Farewell','Прощання')+'</h2>'+talk(3,t('Я получил ответы. Спасибо, что не дали мне забыть, зачем мы искали правду. Дальше вы сами.','I found my answers. Thank you for reminding me why we sought the truth. You’re on your own now.','Я отримав відповіді. Дякую, що не дали мені забути, навіщо ми шукали правду. Далі ви самі.'))+talk(2,t('Полагаю, теперь вы достаточно опытны. Дальше вы сами.','I think you have enough experience now. You’re on your own.','Гадаю, тепер ви достатньо досвідчені. Далі ви самі.'))+talk(1,t('Р-р-ребята… Увидимся когда-нибудь?','R-r-guys… Will we see you again?','Р-р-хлопці… Колись побачимося?'))+talk(0,t('Спасибо. Я не забуду, что мы сделали вместе.','Thank you. I won’t forget what we did together.','Дякую. Я не забуду, що ми зробили разом.'))+'</section><div class="paper"><small>'+t('ПОСЛЕ ТИТРОВ · ОТКРЫТКА ИЗ ЧИКАГО','AFTER CREDITS · POSTCARD FROM CHICAGO','ПІСЛЯ ТИТРІВ · ЛИСТІВКА З ЧИКАГО')+'</small><h2>'+esc(tr(m.next))+'</h2>'+talk(0,t('Семейные тайны… Откуда им известно?','Family secrets… How do they know?','Сімейні таємниці… Звідки їм відомо?'))+'</div><div class="m-season-complete"><div><small>11 / 11</small><h2>'+t('Отдых в Калифорнии — завершено','Vacation in California — complete','Відпочинок у Каліфорнії — завершено')+'</h2><p>'+t('Сезон IV · Чикаго — Холодное дело','Season IV · Chicago — Cold case','Сезон IV · Чикаго — Холодна справа')+'</p></div></div>'+btn(t('Открыть сезон IV','Open season IV','Відкрити сезон IV'),'M.chicago()','go')+btn(t('Вернуться в архив сезона','Return to season archive','Повернутися до архіву сезону'),'M.california()');
  }
  if(m.seasonFinal){
   const independent=progress.cases.filter(x=>x.answers.policy===1).length;
   const branch=independent>=6?t('АРХИВ СОХРАНЁН','ARCHIVE PRESERVED','АРХІВ ЗБЕРЕЖЕНО'):t('АРХИВ ПОД ПЕЧАТЬЮ','ARCHIVE SEALED','АРХІВ ПІД ПЕЧАТКОЮ');
   const consequence=independent>=6?t('Независимые копии подтверждают цепочку всех поручений. В Калифорнию команда берёт проверенный архив.','Independent copies corroborate the full chain of orders. The team takes a verified archive to California.','Незалежні копії підтверджують ланцюг доручень. Команда везе до Каліфорнії перевірений архів.'):t('Оригиналы остаются под печатью полиции. Команде предстоит восстановить часть цепочки с новым союзником в Калифорнии.','The originals remain sealed by police. The team must rebuild part of the chain with a new ally in California.','Оригінали залишаються під печаткою поліції. Команда відновить частину ланцюга з новим союзником у Каліфорнії.');
   return response('won')+'<div class="box"><small>'+t('ДЕЛО 11 РАСКРЫТО','CASE 11 SOLVED','СПРАВУ 11 РОЗКРИТО')+'</small><h2>'+esc(tr(m.title))+'</h2><p>'+esc(tr(m.ending))+'</p></div><div class="m-reveal"><section class="m-panel m-person">'+portrait(m.culprit)+'<div><small>'+t('ИСПОЛНИТЕЛЬ','AGENT','ВИКОНАВЕЦЬ')+'</small><h2>'+esc(tr(m.suspects[m.culprit].name))+'</h2>'+badge(t('ЗАДЕРЖАН','DETAINED','ЗАТРИМАНО'))+'</div></section><section class="m-panel m-person m-red">'+silhouette()+'<div><small>'+t('РУКОВОДИТЕЛЬ КРУГА','CIRCLE LEADER','КЕРІВНИК КОЛА')+'</small><h2>'+t('Кровавый Джон','Red John','Кривавий Джон')+'</h2>'+badge(t('ПСЕВДОНИМ УСТАНОВЛЕН · ЛИЦО НЕИЗВЕСТНО','ALIAS CONFIRMED · FACE UNKNOWN','ПСЕВДОНІМ ВСТАНОВЛЕНО · ОБЛИЧЧЯ НЕВІДОМЕ'))+'</div></section></div><div class="box"><small>'+branch+'</small><p>'+consequence+'</p></div>'+talk(0,t('Мориарти оказался лишь исполнителем. След ведёт дальше.','Moriarty was only an intermediary. The trail continues.','Моріарті був лише посередником. Слід веде далі.'))+talk(1,t('Р-р-ребята, мы едем в Калифорнию?','R-r-guys, are we going to California?','Р-р-хлопці, ми їдемо до Каліфорнії?'))+talk(2,t('Похоже, там нас ждёт человек, который уже охотится за ним.','It seems someone there is already hunting him.','Схоже, там нас чекає людина, яка вже полює на нього.'))+'<div class="paper"><small>'+t('ПОСЛЕ ТИТРОВ · ОТКРЫТКА ИЗ КАЛИФОРНИИ','AFTER CREDITS · POSTCARD FROM CALIFORNIA','ПІСЛЯ ТИТРІВ · ЛИСТІВКА З КАЛІФОРНІЇ')+'</small><h2>'+esc(tr(m.next))+'</h2></div><div class="m-season-complete"><div><small>'+t('11 / 11 ДЕЛ','11 / 11 CASES','11 / 11 СПРАВ')+'</small><h2>'+t('Возвращение в Майами — завершено','Return to Miami — complete','Повернення до Маямі — завершено')+'</h2></div></div>'+btn(t('Сезон III · Отдых в Калифорнии','Season III · Vacation in California','Сезон III · Відпочинок у Каліфорнії'),'M.california()','go')+btn(t('Вернуться в архив сезона','Return to the season archive','Повернутися до архіву сезону'),'M.miami()');
  }
  return response('won')+'<div class="box"><small>'+t('ДЕЛО РАСКРЫТО','CASE SOLVED','СПРАВУ РОЗКРИТО')+'</small><h2>'+esc(tr(m.title))+'</h2>'+esc(tr(m.ending))+'<p>'+ending+'</p></div>'+(m.manLoss?memorialHTML():'')+rescue+reveal+(!rescue?'<div class="paper"><small>'+t('СЛЕДУЮЩИЙ СЛЕД','NEXT LEAD','НАСТУПНИЙ СЛІД')+'</small><h2>'+esc(tr(m.next))+'</h2></div>':'')+btn(j+1<caseList().length?t('Открыть дело','Open case','Відкрити справу')+' '+String(j+2).padStart(2,'0')+' · '+tr(caseList()[j+1].title):t('Вернуться в архив сезона','Return to the season archive','Повернутися до архіву сезону'),j+1<caseList().length?'M.open('+(j+1)+')':activeSeason===5?'M.manchester()':activeSeason===4?'M.chicago()':activeSeason===3?'M.california()':'M.miami()','go')+btn(t('Перечитать улики','Review evidence','Перечитати докази'),'M.go(1)');

 }
 return '<h2>'+t('Последнее решение','Final decision','Останнє рішення')+'</h2><p>'+t('Установи виновного и мотив. Нужны все ключевые связи, три допроса и специальные улики.','Identify the culprit and motive. All key connections, three interviews and specialist clues are required.','Встанови винного й мотив. Потрібні всі ключові зв’язки, три допити й спеціальні докази.')+'</p><div class="box">'+selectField('suspect',t('Кого обвиняешь?','Who do you accuse?','Кого звинувачуєш?'),m.suspects.map(x=>x.name),s.answers.suspect)+selectField('motive',t('Зачем совершено преступление?','What was the motive?','Навіщо скоєно злочин?'),m.motives,s.answers.motive)+(m.rescue?selectField('rescue',(activeSeason===4?t('Где держат друзей?','Where are the friends held?','Де утримують друзів?'):t('Где держат пленника?','Where is the prisoner held?','Де утримують полоненого?')),m.rescue,s.answers.rescue):'')+(m.manFinal?'<div class="man-choice"><small>'+t('СОХРАНЁННЫЕ АРХИВЫ','PRESERVED ARCHIVES','ЗБЕРЕЖЕНІ АРХІВИ')+'</small><p>'+t('Предыдущие сезоны','Previous seasons','Попередні сезони')+' · '+priorArchive()+'/4 · '+t('Манчестер','Manchester','Манчестер')+' · '+currentArchive()+'/10</p><p>'+t('Независимые копии нужны для полного раскрытия сети. Последнее решение определит судьбу команды.','Independent copies are needed to expose the entire network. The final decision determines the team’s fate.','Незалежні копії потрібні для повного викриття мережі. Останнє рішення визначить долю команди.')+'</p>'+selectField('policy',t('Как завершить расследование?','How will you end the investigation?','Як завершити розслідування?'),[tri('Передать оригиналы полиции под печать','Give originals to police under seal','Передати оригінали поліції під печатку'),tri('Действовать вместе и раскрыть независимые копии','Stay together and release the independent copies','Діяти разом і розкрити незалежні копії'),tri('Отказаться от помощи и отомстить','Reject help and seek revenge','Відмовитися від допомоги й помститися')],s.answers.policy)+'</div>':selectField('policy',t('Что сделать с общими материалами?','What will you do with the shared evidence?','Що зробити зі спільними матеріалами?'),[tri('Передать оригиналы полиции','Give originals to police','Передати оригінали поліції'),tri('Отправить копии в независимый архив','Send copies to an independent archive','Надіслати копії до незалежного архіву')],s.answers.policy))+btn(t('Подписать протокол','Sign the report','Підписати протокол'),'M.submit()','go')+'</div>'+(feedback||'');
}
function endReplay(){if(replayTimer!==null){clearInterval(replayTimer);replayTimer=null}replay=null}
function replayBar(){
 if(!replay)return '<div class="m-replay"><span>'+t('Архив раскрыт: все улики и связи доступны.','Solved archive: all clues and connections are available.','Архів розкрито: усі докази й зв’язки доступні.')+'</span>'+btn(t('Смотреть прохождение','Watch walkthrough','Дивитися проходження'),'M.replayStart()','go')+'</div>';
 const a=replay.frames[replay.pos],len=replay.frames.length;
 return '<div class="m-replay m-replay-active"><div class="row"><b>'+t('ПРОХОЖДЕНИЕ','WALKTHROUGH','ПРОХОДЖЕННЯ')+' '+(replay.pos+1)+' / '+len+'</b><small>'+esc(tr(a.title))+'</small></div><div class="progress-track"><div class="progress-fill" style="width:'+((replay.pos+1)/len*100)+'%"></div></div><div class="m-replay-controls">'+btn(t('Предыдущий шаг','Previous step','Попередній крок'),'M.replayStep(-1)')+btn(replayTimer!==null?t('Пауза','Pause','Пауза'):t('Авто','Auto','Авто'),'M.replayPlay()','go')+btn(t('Следующий шаг','Next step','Наступний крок'),'M.replayStep(1)')+btn(t('Закрыть просмотр','Close replay','Закрити перегляд'),'M.replayEnd()')+'</div></div>';
}
function startReplay(){
 if(!inDemo()||mode!=='case')return;endReplay();const m=mission(),q=blank(),frames=[];
 const push=(page,title,extra={})=>frames.push({page,title:tri(...title),state:JSON.parse(JSON.stringify(q)),...extra});
 push('map',[ 'Введение','Introduction','Вступ']);
 const get=(i)=>{if(q.seen.includes(i))return;q.seen.push(i);push('evidence',m.evidence[i].title,{evidence:i})};
 // Visit ordinary clues in location order, then specialists in dependency order.
 [...m.evidence.keys()].sort((a,b)=>m.evidence[a].location-m.evidence[b].location).forEach(i=>{if(!m.evidence[i].lab&&!m.evidence[i].challenge)get(i)});
 const special=m.evidence.map((e,i)=>e.lab||e.challenge?i:-1).filter(i=>i>=0);
 let remaining=special.slice();while(remaining.length){
  const next=remaining.find(i=>{const e=m.evidence[i];return e.lab?q.seen.includes(m.lab.input)&&(!m.lab.extraInputs||m.lab.extraInputs.every(k=>q.seen.includes(k))):m.challenges[e.challenge].inputs.every(k=>q.seen.includes(k))});
  if(next===undefined)break;
  const e=m.evidence[next];q.hero=e.role??0;push('evidence',e.type,{evidence:next});get(next);remaining=remaining.filter(i=>i!==next);
 }
 m.evidence.forEach((e,i)=>{if(e.suspect!==undefined&&q.seen.includes(e.requires)){q.follow.push(i);push('evidence',e.title,{evidence:i})}});
 for(const k of Object.keys(m.pairs)){q.pairs.push(k);push('board',['Связь подтверждена','Connection proven','Зв’язок підтверджено'],{pair:k})}
 q.answers={suspect:m.culprit,motive:m.motive,rescue:m.rescue?0:-1,policy:1};push('final',['Протокол','Report','Протокол']);
 q.won=true;q.ending=2;push('final',['Дело раскрыто','Case solved','Справу розкрито']);
 replay={frames,pos:0};applyReplay();
}
function applyReplay(){if(!replay)return;const a=replay.frames[replay.pos];page=a.page;selected=-1;feedback=a.pair?response('yes',tr(mission().pairs[a.pair])):'';labMsg='';if(page==='evidence'){evidenceIndex=a.evidence;back='location';locationIndex=mission().evidence[evidenceIndex].location}render(false)}
function stepReplay(d){if(!replay)return;replay.pos=Math.max(0,Math.min(replay.frames.length-1,replay.pos+d));if(replay.pos===replay.frames.length-1&&replayTimer!==null){clearInterval(replayTimer);replayTimer=null}applyReplay()}
function toggleReplay(){if(!replay)return;if(replayTimer!==null){clearInterval(replayTimer);replayTimer=null;render(false);return}if(replay.pos===replay.frames.length-1)replay.pos=0;replayTimer=setInterval(()=>stepReplay(1),2500);applyReplay()}
const M={
 credits:()=>{if(mode==='case'&&activeSeason===5&&mission().manFinal&&state().won)traceCredits.open()},
 original,series:()=>showSeries(),miami:showMiami,open:showCase,california:()=>{if(!calAvailable())return;endReplay();activeSeason=3;mode='california';calProgress.visited=true;saveM();render()},
 chicago:()=>{if(!chiAvailable())return;endReplay();activeSeason=4;mode='chicago';chiProgress.visited=true;saveM();render()},
 manchester:()=>{if(!manAvailable())return;endReplay();activeSeason=5;mode='manchester';manProgress.visited=true;saveM();render()},
 demoEnding:i=>{if(!manDemo||activeSeason!==5||j!==10||![1,2,3].includes(i))return;endReplay();const a=manProgress.cases[10];a.ending=i;a.answers.policy=i===3?2:i===2?1:0;page='final';render()},
 replayStart:()=>startReplay(),replayStep:d=>stepReplay(d),replayPlay:()=>toggleReplay(),replayEnd:()=>{endReplay();render(false)},
 locked:i=>{showSeries(i>2&&available()?t('Данные этого сезона засекречены. Продолжите текущие расследования.','This season is classified. Continue your current investigations.','Дані цього сезону засекречені. Продовжіть поточні розслідування.'):t('Вы ещё не дошли сюда. Завершите предыдущий сезон.','You have not reached this season yet. Finish the previous season.','Ви ще не дійшли сюди. Завершіть попередній сезон.'))},
 go:i=>{endReplay();page=['map','dossier','board','notes','final'][i];selected=-1;feedback='';labMsg='';render()},
 location:i=>{endReplay();locationIndex=i;page='location';render()},
 read:(i,b)=>{evidenceIndex=i;back=b;page='evidence';labMsg='';if(!mission().evidence[i].lab&&!mission().evidence[i].challenge&&!seen(i)){state().seen.push(i);saveM()}render()},
 hero:i=>{if(!teamActive()||!teamRoles().includes(i))return;state().hero=i;labMsg='';saveM();render(false)},
 challenge:i=>{const e=mission().evidence[evidenceIndex],ch=mission().challenges?.[e.challenge];if(page!=='evidence'||!ch||e.role!==state().hero||!ch.inputs.every(seen))return;if(i!==ch.answer){labMsg=t('Эта версия не подтверждается уликами. Попробуй ещё.','The clues do not support that theory. Try again.','Докази не підтверджують цю версію. Спробуй ще.');render(false);return}if(!seen(ch.result))state().seen.push(ch.result);labMsg='';saveM();render(false)},
 lab:i=>{const l=mission().lab,e=mission().evidence[evidenceIndex];if(page!=='evidence'||!e.lab||e.role!==undefined&&e.role!==state().hero||!seen(l.input)||l.extraInputs&&!l.extraInputs.every(seen))return;if(i!==l.answer){labMsg=t('Гипотеза не подтверждена. Перечитайте материалы.','Hypothesis not supported. Read the materials again.','Гіпотезу не підтверджено. Перечитайте матеріали.');render(false);return}if(!seen(l.result))state().seen.push(l.result);saveM();render(false)},
 follow:i=>{const e=mission().evidence[i];if(e.requires!==undefined&&seen(e.requires)&&!state().follow.includes(i)){state().follow.push(i);saveM()}render(false)},
 pair:i=>{if(!seen(i))return;if(selected===i){selected=-1;feedback='';render(false);return}if(selected<0){selected=i;feedback='';render(false);return}
  const key=[selected,i].sort((a,b)=>a-b).join('-');selected=-1;
  if(state().pairs.includes(key))feedback=response('again');
  else if(mission().pairs[key]){state().pairs.push(key);saveM();feedback=response('yes',tr(mission().pairs[key]))}
  else feedback=response('no');
  render(false)
 },
 exportNotes:()=>{if(!inDemo())return;const lines=activeProgress().cases.map((s,i)=>String(i+1).padStart(2,'0')+' · '+tr(caseList()[i].title)+'\n'+(s.notes.trim()||'—')).join('\n\n'),blob=new Blob([lines],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=activeSeason===5?'DarkTrace_Manchester_Notes.txt':activeSeason===4?'DarkTrace_Chicago_Notes.txt':activeSeason===3?'DarkTrace_California_Notes.txt':'DarkTrace_Miami_Notes.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)},
 note:v=>{state().notes=v;saveM()},answer:(k,v)=>{if(Object.hasOwn(state().answers,k)){state().answers[k]=v;saveM()}},
 submit:()=>{const s=state(),m=mission(),a=s.answers;
 if(a.suspect<0||a.motive<0||a.policy<0||m.rescue&&a.rescue<0){feedback=response('short',t('Заполните все поля протокола.','Complete every field in the report.','Заповніть усі поля протоколу.'));render(false);return}
 if(!m.required.every(k=>s.pairs.includes(k))||!m.evidence.every((e,i)=>!(e.suspect!==undefined||e.lab||e.challenge)||seen(i))){feedback=response('short',t('Проверьте доску, допросите фигурантов и завершите экспертизу.','Check the board, interview the suspects and finish the forensic test.','Перевірте дошку, допитайте фігурантів і завершіть експертизу.'));render(false);return}
 if(a.suspect!==m.culprit||a.motive!==m.motive||(m.rescue&&a.rescue!==0)){feedback=response('no',t('Протокол возвращён. Сверьте выводы с доказательствами.','The report was returned. Check your conclusions against the evidence.','Протокол повернуто. Зіставте висновки з доказами.'));render(false);return}
 s.won=true;s.ending=m.manFinal?manOutcome(a.policy):a.policy===1?2:1;saveM();feedback='';render()
 },
 zoom:d=>{zoomM=Math.max(1,Math.min(2.6,zoomM+d));setZoom()},resetMap:()=>{zoomM=1;panX=0;panY=0;setZoom()}
};
// The profile derives achievements from existing saves. Statistics and backup
// metadata use independent versioned keys; previews never affect real progress.
function makeTraceProfile(){
 const keys=['nikopolSeason1b','darkTraceMiami1','darkTraceCalifornia1','darkTraceChicago1','darkTraceManchester1'];
 const statsKey='darkTracePlayerStats1',audioKey='darkTraceAudioSettings1',backupKey='darkTracePreviousSave1',format='dark-trace-save';
 const lists=[null,MIAMI,CALIFORNIA,CHICAGO,MANCHESTER];
 const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
 const natural=n=>integer(n,0,Number.MAX_SAFE_INTEGER)?n:0;
 const validLast=x=>x&&integer(x.season,1,5)&&integer(x.case,0,10)?{season:x.season,case:x.case}:null;
 const normalizeStats=a=>({seconds:natural(a?.seconds),wrongLinks:natural(a?.wrongLinks),wrongVersions:natural(a?.wrongVersions),lastCase:validLast(a?.lastCase)});
 function get(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}}
 let stats=normalizeStats(get(statsKey)),lastTick=Date.now(),lastAction=lastTick,ms=0,lastPersist=lastTick,dirty=false,replacing=false,tabName='settings',msg='',messageBad=false;
 const normalCases=()=>[files,progress.cases,calProgress.cases,chiProgress.cases,manProgress.cases];
 function summarize(seasons=normalCases()){
  return {clues:seasons.reduce((n,a)=>n+a.reduce((v,c)=>v+new Set(c.seen).size,0),0),pairs:seasons.reduce((n,a)=>n+a.reduce((v,c)=>v+new Set(c.pairs).size,0),0),solved:seasons.flat().filter(c=>c.won).length,finished:seasons.map(a=>a.length===11&&a.every(c=>c.won)),seasonCounts:seasons.map(a=>a.filter(c=>c.won).length)};
 }
 const cityNames=()=>[t('Никополь','Nikopol','Нікополь'),t('Майами','Miami','Маямі'),t('Калифорния','California','Каліфорнія'),t('Чикаго','Chicago','Чикаго'),t('Манчестер','Manchester','Манчестер')];
 function awards(q){
  return [
   ['clue1','⌕',t('Первый след','First trace','Перший слід'),t('Найдите первую улику','Find your first clue','Знайдіть перший доказ'),q.clues,1],
   ['clue25','⌕',t('Внимание к деталям','Eye for detail','Увага до деталей'),t('Найдите 25 улик','Find 25 clues','Знайдіть 25 доказів'),q.clues,25],
   ['clue100','⌕',t('Ничто не ускользнёт','Nothing escapes you','Ніщо не вислизне'),t('Найдите 100 улик','Find 100 clues','Знайдіть 100 доказів'),q.clues,100],
   ['pair1','◇',t('Красная нить','Red thread','Червона нитка'),t('Подтвердите первую связь','Confirm your first connection','Підтвердьте перший зв’язок'),q.pairs,1],
   ['pair10','◇',t('Логика безупречна','Flawless logic','Бездоганна логіка'),t('Подтвердите 10 связей','Confirm 10 connections','Підтвердьте 10 зв’язків'),q.pairs,10],
   ['pair50','◇',t('Мастер дедукции','Master of deduction','Майстер дедукції'),t('Подтвердите 50 связей','Confirm 50 connections','Підтвердьте 50 зв’язків'),q.pairs,50],
   ['case1','✓',t('Первое дело','First case','Перша справа'),t('Раскройте первое дело','Solve your first case','Розкрийте першу справу'),q.solved,1],
   ['case5','✓',t('По горячим следам','On the trail','По гарячих слідах'),t('Раскройте 5 дел','Solve 5 cases','Розкрийте 5 справ'),q.solved,5],
   ['case25','✓',t('Опытный детектив','Seasoned detective','Досвідчений детектив'),t('Раскройте 25 дел','Solve 25 cases','Розкрийте 25 справ'),q.solved,25],
   ...cityNames().map((name,i)=>['season'+i,'✦',name,t('Завершите сезон','Finish the season','Завершіть сезон'),q.seasonCounts[i],11]),
   ['all','★',t('Тёмный след','Dark Trace','Темний слід'),t('Раскройте все 55 дел','Solve all 55 cases','Розкрийте всі 55 справ'),q.solved,55]
  ];
 }
 let unlocked=new Set(testMode?[]:awards(summarize()).filter(a=>a[4]>=a[5]).map(a=>a[0]));
 const toolbar=document.getElementById('dtAudioSettings');
 const launch=document.createElement('button');launch.type='button';launch.className='dt-profile-launch';toolbar.append(launch);
 const dialog=document.createElement('dialog');dialog.className='dt-profile';dialog.id='dtPlayerProfile';dialog.setAttribute('aria-labelledby','dtProfileTitle');document.body.append(dialog);
 const toast=document.createElement('div');toast.className='dt-profile-toast';toast.hidden=true;toast.setAttribute('role','status');document.body.append(toast);
 let toastTimer;
 function notify(a){toast.textContent=t('Достижение открыто: ','Achievement unlocked: ','Досягнення відкрито: ')+a[2];toast.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,4500)}
 function flush(){
  if(testMode||replacing||!dirty)return;
  try{localStorage.setItem(statsKey,JSON.stringify(stats));dirty=false;lastPersist=Date.now()}catch{}
 }
 function playing(){
  if(testMode||replacing||replay||dialog.open||traceCredits?.isOpen()||document.hidden)return false;
  if(!(mode==='case'||mode==='original'&&tab>=0))return false;
  try{if(parent!==window&&(window.frameElement?.closest('[hidden]')||parent.location.hash&&!/^#game(?:\?|$)/.test(parent.location.hash)))return false}catch{}
  return true;
 }
 function tick(){
  const now=Date.now(),delta=Math.min(Math.max(now-lastTick,0),1500);lastTick=now;
  if(playing()&&now-lastAction<90000){ms+=delta;if(ms>=1000){stats.seconds+=Math.floor(ms/1000);ms%=1000;dirty=true}}
  if(now-lastPersist>=15000)flush();
 }
 const timer=setInterval(tick,1000);
 function touch(){tick();lastAction=Date.now()}
 document.addEventListener('pointerdown',touch,{capture:true,passive:true});
 document.addEventListener('keydown',touch,{capture:true});
 document.addEventListener('visibilitychange',()=>{tick();flush()});
 window.addEventListener('pagehide',()=>{tick();flush()});
 function visit(season,cas){if(testMode||replay||replacing)return;stats.lastCase={season,case:cas};dirty=true;touch();flush();changed()}
 function error(kind){if(testMode||replay||replacing)return;stats[kind]++;dirty=true;flush()}
 function changed(){
  if(testMode||replay||replacing)return;
  for(const a of awards(summarize()))if(a[4]>=a[5]&&!unlocked.has(a[0])){unlocked.add(a[0]);notify(a)}
 }
 function languageUpdate(){launch.textContent=t('Профиль детектива','Detective profile','Профіль детектива');launch.setAttribute('aria-haspopup','dialog');if(dialog.open)renderPanel()}
 const labels=()=>({settings:t('Настройки','Settings','Налаштування'),achievements:t('Достижения','Achievements','Досягнення'),stats:t('Статистика','Statistics','Статистика'),saves:t('Сохранения','Save files','Збереження')});
 function fullscreenDocument(){try{if(parent!==window&&parent.document.documentElement)return parent.document}catch{}return document}
 function fullscreenActive(){const d=fullscreenDocument();return !!(d.fullscreenElement||d.webkitFullscreenElement||document.fullscreenElement)}
 async function toggleFullscreen(){
  const d=fullscreenDocument(),e=d.documentElement;
  try{if(fullscreenActive()){const end=d.exitFullscreen||d.webkitExitFullscreen;if(!end)throw Error();await end.call(d)}else{const start=e.requestFullscreen||e.webkitRequestFullscreen;if(!start)throw Error();await start.call(e)}setMessage('')}
  catch{setMessage(t('Браузер не поддерживает полноэкранный режим. На ПК попробуйте F11.','Fullscreen is unavailable. On a PC, try F11.','Браузер не підтримує повноекранний режим. На ПК спробуйте F11.'),true)}
 }
 function exportData(){
  tick();flush();
  return {format,version:1,createdAt:new Date().toISOString(),seasons:JSON.parse(JSON.stringify([files,progress,calProgress,chiProgress,manProgress])),statistics:{...stats},audio:traceAudio.preferences()};
 }
 // Accept only canonical save objects, indices, links and fields. No imported HTML,
 // storage keys, prototype fields, or unrelated browser settings are applied.
 function validate(data){
  if(!data||data.format!==format||data.version!==1||!Array.isArray(data.seasons)||data.seasons.length!==5)throw Error('format');
  const check=v=>{if(!v)throw Error('invalid save')};
  const indexArray=(arr,n)=>{check(Array.isArray(arr)&&arr.length<=n&&arr.every(i=>integer(i,0,n-1)));return [...new Set(arr)]};
  function caseEntry(c,i,season){
   check(c&&typeof c==='object'&&typeof c.won==='boolean'&&typeof c.notes==='string'&&c.notes.length<=200000);
   const m=lists[season]?.[i],n=m?m.evidence.length:i===0?16:i===10?13:11;
   let links;
   if(m)links=Object.keys(m.pairs);else if(i===0)links=Object.keys(old[2]);else if(i===10)links=['0-11','1-6','2-7','3-8','4-9','5-10','3-12'];else{const order=[[7,11,9,13],[11,9,7,13],[13,9,11,7]][i%3];links=[...([7,11].map(x=>[order.indexOf(x)+3,order.indexOf(x+2)+3].sort().join('-'))),'9-10']}
   check(Array.isArray(c.pairs)&&c.pairs.length<=links.length&&c.pairs.every(k=>typeof k==='string'&&links.includes(k)));
   const common={seen:indexArray(c.seen,n),pairs:[...new Set(c.pairs)],notes:c.notes,won:c.won};
   if(!m){check(integer(c.end,0,4));return {...common,end:c.end,...(i===10?{edition:4}:{})}}
   check(integer(c.ending,0,3)&&integer(c.hero,0,4)&&c.answers&&['suspect','motive','rescue','policy'].every(k=>integer(c.answers[k],-1,100)));
   return {...common,ending:c.ending,hero:c.hero,answers:Object.fromEntries(['suspect','motive','rescue','policy'].map(k=>[k,c.answers[k]])),follow:indexArray(c.follow,n)};
  }
  const seasons=data.seasons.map((p,season)=>{
   const a=season?p?.cases:p;check(Array.isArray(a)&&a.length===11);
   const values=a.map((c,i)=>caseEntry(c,i,season));
   if(!season)return values;
   check(integer(p.current,0,10)&&typeof p.visited==='boolean');return {cases:values,current:p.current,visited:p.visited};
  });
  const a=data.audio;check(a&&typeof a.enabled==='boolean'&&['music','ambience','effects'].every(k=>Number.isFinite(a[k])&&a[k]>=0&&a[k]<=1));
  const q=data.statistics;check(q&&['seconds','wrongLinks','wrongVersions'].every(k=>integer(q[k],0,Number.MAX_SAFE_INTEGER))&&(!q.lastCase||validLast(q.lastCase)));
  return {format,version:1,createdAt:typeof data.createdAt==='string'?data.createdAt:'',seasons,statistics:normalizeStats(q),audio:{enabled:a.enabled,music:a.music,ambience:a.ambience,effects:a.effects}};
 }
 function setMessage(s,bad=false){msg=s;messageBad=bad;const status=dialog.querySelector('.dt-profile-message');if(status){status.textContent=msg;status.classList.toggle('bad',bad)}}
 function download(){
  if(testMode)return;
  try{const data=exportData();validate(data);const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='DarkTrace_Save_'+new Date().toISOString().slice(0,10)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);setMessage(t('Копия сохранения скачана.','Save file downloaded.','Копію збереження завантажено.'))}
  catch{setMessage(t('Не удалось создать копию сохранения.','Could not create a save file.','Не вдалося створити копію збереження.'),true)}
 }
 function restore(data){
  if(testMode||replacing)return;
  let p;try{p=validate(data)}catch{setMessage(t('Файл повреждён или несовместим. Прогресс не изменён.','Invalid or incompatible file. Progress is unchanged.','Файл пошкоджений або несумісний. Прогрес не змінено.'),true);return}
  const total=p.seasons.reduce((n,a,i)=>n+(i?a.cases:a).filter(c=>c.won).length,0);
  if(!window.confirm(t('Заменить текущий прогресс ('+summarize().solved+'/55) копией ('+total+'/55)? Предыдущий прогресс останется в резерве.','Replace current progress ('+summarize().solved+'/55) with this save ('+total+'/55)? Your previous progress will be backed up.','Замінити поточний прогрес ('+summarize().solved+'/55) копією ('+total+'/55)? Попередній прогрес залишиться в резерві.')))return;
  const previous=exportData(),all=[...keys,statsKey,audioKey,backupKey],prior=new Map();
  try{
   // Validate the current backup too before replacing any key.
   validate(previous);
   for(const k of all)prior.set(k,localStorage.getItem(k));
   localStorage.setItem(backupKey,JSON.stringify(previous));
   keys.forEach((k,i)=>localStorage.setItem(k,JSON.stringify(p.seasons[i])));
   localStorage.setItem(statsKey,JSON.stringify(p.statistics));localStorage.setItem(audioKey,JSON.stringify(p.audio));
  }catch{
   for(const [k,v] of prior)try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch{}
   setMessage(t('Восстановить сохранение не удалось. Проверьте свободное место и разрешения браузера.','Could not restore the save. Check storage space and browser permissions.','Не вдалося відновити збереження. Перевірте вільне місце й дозволи браузера.'),true);return;
  }
  replacing=true;location.reload();
 }
 async function importFile(file){if(!file||testMode)return;try{if(file.size>8*1024*1024)throw Error();restore(JSON.parse(await file.text()))}catch{setMessage(t('Файл повреждён или несовместим. Прогресс не изменён.','Invalid or incompatible file. Progress is unchanged.','Файл пошкоджений або несумісний. Прогрес не змінено.'),true)}}
 function renderPanel(){
  const l=labels(),cfg=traceAudio.preferences(),q=testMode?null:summarize();
  const section=html=>'<div class="dt-profile-body">'+html+'</div>';
  let body='';
  if(tabName==='settings'){
   body='<div class="dt-profile-setting"><span>'+t('Звук игры','Game audio','Звук гри')+'</span><button data-p-action="sound" aria-pressed="'+cfg.enabled+'">'+(cfg.enabled?t('Включён','On','Увімкнено'):t('Выключен','Off','Вимкнено'))+'</button></div>'+
    [['music',t('Музыка','Music','Музика')],['ambience',t('Окружение','Ambience','Оточення')],['effects',t('Звуковые эффекты','Sound effects','Звукові ефекти')]].map(([k,name])=>'<label class="dt-profile-volume"><span>'+name+'</span><input type="range" min="0" max="100" data-p-volume="'+k+'" value="'+Math.round(cfg[k]*100)+'"><output>'+Math.round(cfg[k]*100)+'%</output></label>').join('')+
    '<div class="dt-profile-setting"><span>'+t('Полноэкранный режим','Fullscreen','Повноекранний режим')+'</span><button data-p-action="fullscreen">'+(fullscreenActive()?t('Выйти','Exit','Вийти'):t('На весь экран','Enter fullscreen','На весь екран'))+'</button></div>';
  }else if(testMode){body='<p class="dim">'+t('Это демонстрационный режим. Профиль, достижения и перенос сохранений доступны в обычной игре.','This is a preview. Your profile, achievements and save transfers are available in the normal game.','Це демонстраційний режим. Профіль, досягнення й перенесення збережень доступні у звичайній грі.')+'</p>'}
  else if(tabName==='achievements'){
   const a=awards(q),n=a.filter(r=>r[4]>=r[5]).length;
   body='<div class="dt-profile-caption">'+t('Открыто','Unlocked','Відкрито')+' '+n+' / '+a.length+'</div><progress value="'+n+'" max="'+a.length+'"></progress><div class="dt-awards">'+a.map(r=>{const done=r[4]>=r[5];return '<article class="dt-award '+(done?'earned':'')+'"><div class="dt-award-icon" aria-hidden="true">'+(done?r[1]:'◇')+'</div><div><b>'+esc(r[2])+'</b><p>'+esc(r[3])+'</p><small>'+Math.min(r[4],r[5])+' / '+r[5]+' · '+(done?t('Открыто','Unlocked','Відкрито'):t('Закрыто','Locked','Закрито'))+'</small></div></article>'}).join('')+'</div>';
  }else if(tabName==='stats'){
   const time=Math.floor(stats.seconds/3600)+t(' ч ',' h ',' год ')+Math.floor(stats.seconds%3600/60)+t(' мин',' min',' хв');
   const rows=[[t('Время расследований','Investigation time','Час розслідувань'),time],[t('Дела раскрыты','Cases solved','Справ розкрито'),q.solved+' / 55'],[t('Сезоны завершены','Seasons completed','Сезонів завершено'),q.finished.filter(Boolean).length+' / 5'],[t('Улики найдены','Clues discovered','Доказів знайдено'),q.clues],[t('Связи подтверждены','Connections proven','Зв’язків підтверджено'),q.pairs],[t('Ошибочные связи','Incorrect connections','Помилкових зв’язків'),stats.wrongLinks],[t('Ошибочные версии','Incorrect verdicts','Помилкових версій'),stats.wrongVersions]];
   body='<div class="dt-stat-grid">'+rows.map(([a,b])=>'<article><small>'+a+'</small><strong>'+b+'</strong></article>').join('')+'</div><p class="dim">'+t('Время и ошибки учитываются с момента этого обновления. Время в меню и длинные паузы не учитываются.','Time and errors are tracked from this update. Menus and long idle periods are excluded.','Час і помилки враховуються з моменту цього оновлення. Час у меню та тривалі паузи не враховуються.')+'</p>';
  }else{
   body='<div class="dt-save-info"><b>'+t('Автосохранение','Autosave','Автозбереження')+'</b><span>'+q.solved+' / 55 '+t('дел раскрыто','cases solved','справ розкрито')+'</span><p>'+t('Улики, связи, блокнот и завершённые дела сохраняются в этом браузере. Скачайте файл для переноса на другое устройство.','Clues, connections, notes and completed cases are saved in this browser. Download a file to transfer progress to another device.','Докази, зв’язки, нотатки й завершені справи зберігаються в цьому браузері. Завантажте файл для перенесення на інший пристрій.')+'</p></div>'+
    (stats.lastCase?'<button class="dt-primary" data-p-action="continue">'+t('Продолжить расследование','Continue investigation','Продовжити розслідування')+' · '+esc(cityNames()[stats.lastCase.season-1])+' '+String(stats.lastCase.case+1).padStart(2,'0')+'</button>':'')+
    '<div class="dt-save-actions"><button data-p-action="download">'+t('Скачать сохранение','Download save','Завантажити збереження')+'</button><button data-p-action="import">'+t('Загрузить сохранение','Import save','Імпортувати збереження')+'</button><input type="file" accept=".json,application/json" hidden data-p-file></div>'+
    '<button data-p-action="restore" '+(get(backupKey)?'':'disabled')+'>'+t('Восстановить предыдущую копию','Restore previous backup','Відновити попередню копію')+'</button><p class="dim">'+t('Импорт заменяет текущий прогресс после подтверждения. Предыдущая копия сохраняется автоматически.','Import replaces current progress after confirmation. Your previous save is backed up automatically.','Імпорт замінює поточний прогрес після підтвердження. Попередня копія зберігається автоматично.')+'</p>';
  }
  dialog.innerHTML='<div class="dt-profile-head"><h2 id="dtProfileTitle">'+t('Профиль детектива','Detective profile','Профіль детектива')+'</h2><button type="button" data-p-action="close" aria-label="'+t('Закрыть','Close','Закрити')+'">×</button></div><div class="dt-profile-tabs" role="tablist">'+Object.entries(l).map(([k,v])=>'<button type="button" role="tab" aria-selected="'+(k===tabName)+'" data-p-tab="'+k+'">'+v+'</button>').join('')+'</div>'+section(body)+'<div class="dt-profile-message '+(messageBad?'bad':'')+'" role="status">'+esc(msg)+'</div>';
 }
 function close(){dialog.close();launch.focus()}
 function open(){tick();flush();msg='';messageBad=false;renderPanel();if(!dialog.open)dialog.showModal()}
 launch.addEventListener('click',open);
 dialog.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.pTab){tabName=b.dataset.pTab;msg='';messageBad=false;renderPanel();dialog.querySelector('[data-p-tab="'+tabName+'"]')?.focus();return}
  switch(b.dataset.pAction){
   case 'close':close();break;
   case 'sound':traceAudio.setEnabled(!traceAudio.preferences().enabled);renderPanel();break;
   case 'fullscreen':toggleFullscreen().then(renderPanel);break;
   case 'download':download();break;
   case 'import':dialog.querySelector('[data-p-file]').click();break;
   case 'restore':restore(get(backupKey));break;
   case 'continue':{const a=stats.lastCase;if(!a)break;close();if(a.season===1){M.original();enter(a.case)}else{[null,null,M.miami,M.california,M.chicago,M.manchester][a.season]();if(activeSeason===a.season)M.open(a.case)}break}
  }
 });
 dialog.addEventListener('input',e=>{const k=e.target.dataset.pVolume;if(k){traceAudio.setVolume(k,Number(e.target.value)/100);e.target.nextElementSibling.textContent=e.target.value+'%'}});
 dialog.addEventListener('change',e=>{if(e.target.hasAttribute('data-p-file')){const file=e.target.files[0];e.target.value='';importFile(file)}});
 dialog.addEventListener('close',()=>{lastTick=Date.now();lastAction=lastTick});
 const fd=fullscreenDocument();fd.addEventListener('fullscreenchange',()=>{if(dialog.open&&tabName==='settings')renderPanel()});
 languageUpdate();
 return {visit,error,changed,language:languageUpdate};
}

// Credits for every finale. This does not touch campaign progress.
function makeTraceCredits(){
 const dialog=document.createElement('dialog');
 dialog.className='dt-end-credits';
 dialog.setAttribute('aria-labelledby','dtEndCreditsTitle');
 document.body.append(dialog);
 let running=false,raf=0,last=0,pos=0,returnFocus=null;
 const reduced=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true;
 const viewport=()=>dialog.querySelector('.dt-credit-roll');
 function html(){
  const block=(role,name,desc='')=>'<section class="dt-credit-role"><small>'+esc(role)+'</small><h3>'+esc(name)+'</h3>'+(desc?'<p>'+esc(desc)+'</p>':'')+'</section>';
  return '<div class="dt-credit-top"><p>'+t('Финальные титры','End credits','Фінальні титри')+'</p><button type="button" data-credit-action="close" aria-label="'+t('Закрыть титры','Close credits','Закрити титри')+'">×</button></div>'+
   '<div class="dt-credit-roll" tabindex="0" aria-label="'+t('Титры проекта','Project credits','Титри проєкту')+'"><div class="dt-credit-content">'+
   '<h2 id="dtEndCreditsTitle">'+t('ТЁМНЫЙ','DARK','ТЕМНИЙ')+' <span>'+t('СЛЕД','TRACE','СЛІД')+'</span></h2><div class="dt-credit-thread" aria-hidden="true"></div>'+
   block(t('Авторская концепция и творческое руководство','Original concept and creative direction','Авторська концепція та творче керівництво'),'SizerS',t('Идея, сюжет и развитие проекта','Idea, story and project development','Ідея, сюжет і розвиток проєкту'))+
   block(t('Помощь в создании','Creation assistance','Допомога у створенні'),'ChatGPT',t('Разработка, тексты, визуальное и звуковое оформление','Development, writing, visual and sound design','Розробка, тексти, візуальне та звукове оформлення'))+
   block(t('Особая благодарность','Special thanks','Особлива подяка'),t('Всем игрокам','Every player','Усім гравцям'),t('За любопытство, замечания и каждое раскрытое дело.','For your curiosity, feedback and every case solved.','За допитливість, зауваження та кожну розкриту справу.'))+
   '<p class="dt-credit-note">'+t('Неофициальная фанатская вымышленная история. Права на упомянутые франшизы принадлежат их правообладателям.','An unofficial fictional fan project. Rights to the referenced franchises belong to their respective owners.','Неофіційна вигадана фанатська історія. Права на згадані франшизи належать їхнім правовласникам.')+'</p>'+
   '<section class="dt-credit-farewell"><div class="dt-credit-thread" aria-hidden="true"></div><h3>'+t('Спасибо, что дошли до конца.','Thank you for following the trail to the end.','Дякуємо, що дійшли до кінця.')+'</h3><p>'+t('Пять городов. Пять сезонов. Одна тайна.','Five cities. Five seasons. One mystery.','П’ять міст. П’ять сезонів. Одна таємниця.')+'</p></section></div></div>'+
   '<div class="dt-credit-controls"><button type="button" data-credit-action="toggle"></button><button type="button" data-credit-action="restart">'+t('Сначала','Restart','Спочатку')+'</button><button type="button" data-credit-action="close">'+t('К финалу','Back to finale','До фіналу')+'</button></div>';
 }
 function label(){
  const b=dialog.querySelector('[data-credit-action="toggle"]');
  const v=viewport();if(!b||!v)return;
  b.textContent=running?t('Пауза','Pause','Пауза'):v.scrollTop>=v.scrollHeight-v.clientHeight-2?t('Повторить','Replay','Повторити'):t('Продолжить','Resume','Продовжити');
  b.setAttribute('aria-pressed',String(running));
 }
 function pause(){running=false;cancelAnimationFrame(raf);raf=0;label()}
 function step(now){
  if(!running||!dialog.open)return;
  const v=viewport();if(!v){pause();return}
  const delta=last?Math.min(50,now-last):0;last=now;
  if(!document.hidden)pos+=delta*.025;
  v.scrollTop=pos;
  if(v.scrollTop>=v.scrollHeight-v.clientHeight-1){pause();return}
  raf=requestAnimationFrame(step);
 }
 function resume(reset=false){
  const v=viewport();if(!v)return;
  cancelAnimationFrame(raf);
  if(reset||v.scrollTop>=v.scrollHeight-v.clientHeight-2)v.scrollTop=0;
  pos=v.scrollTop;last=0;running=true;label();raf=requestAnimationFrame(step);
 }
 function close(){pause();if(dialog.open)dialog.close()}
 function open(){
  if(dialog.open)return;
  returnFocus=document.activeElement;
  dialog.innerHTML=html();dialog.showModal();viewport().scrollTop=0;label();
  if(!reduced())resume();else viewport().focus();
 }
 function language(){
  if(!dialog.open)return;
  const v=viewport(),ratio=v.scrollTop/Math.max(1,v.scrollHeight-v.clientHeight),was=running;
  pause();dialog.innerHTML=html();const next=viewport();next.scrollTop=ratio*Math.max(0,next.scrollHeight-next.clientHeight);label();
  if(was)resume();
 }
 dialog.addEventListener('click',e=>{
  const action=e.target.closest('button')?.dataset.creditAction;
  if(action==='close')close();
  if(action==='toggle')running?pause():resume();
  if(action==='restart'){viewport().scrollTop=0;if(reduced()){pause();label()}else resume(true)}
 });
 dialog.addEventListener('wheel',e=>{if(e.target.closest('.dt-credit-roll'))pause()},{passive:true});
 dialog.addEventListener('touchstart',e=>{if(e.target.closest('.dt-credit-roll'))pause()},{passive:true});
 dialog.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key)&&e.target.closest('.dt-credit-roll'))pause()});
 dialog.addEventListener('close',()=>{pause();if(returnFocus?.isConnected)returnFocus.focus()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&dialog.open)pause()});
 try{if(parent!==window)parent.addEventListener('hashchange',()=>{if(dialog.open&&!/^#game(?:\?|$)/.test(parent.location.hash))pause()})}catch{}
 return {open,language,isOpen:()=>dialog.open};
}

traceCredits=makeTraceCredits();
traceProfile=makeTraceProfile();
// Sound and profile feedback follow actual game state, never a guessed answer.
const previousRead=read,previousPair=pair,previousGo=go,previousJudge=judge,previousCloseCase=closeCase,previousEnter=enter;
enter=function(i){const r=previousEnter(i);if(mode==='original'&&idx===i&&tab>=0)traceProfile.visit(1,idx);return r};
read=function(i,b){const before=s,seenBefore=before.seen.length;const r=previousRead(i,b);if(s===before&&s.seen.length>seenBefore){traceAudio.effect('evidence');traceProfile.changed()}return r};
pair=function(i){const selectedBefore=pick,k=selectedBefore>=0?[selectedBefore,i].sort((a,b)=>a-b).join('-'):null,known=k&&s.pairs.includes(k),countBefore=s.pairs.length;const r=previousPair(i);if(selectedBefore>=0&&selectedBefore!==i&&!known){const correct=s.pairs.length>countBefore;traceAudio.effect(correct?'correct':'wrong');if(correct)traceProfile.changed();else traceProfile.error('wrongLinks')}return r};
go=function(i){const r=previousGo(i);if(i===1)traceAudio.effect('dossier');return r};
function reportSound(fn,complete){return function(){const w=s.won,ready=complete();const r=fn.apply(this,arguments);if(!w&&s.won){traceAudio.effect('solved');traceProfile.changed()}else if(ready&&s.end>0&&s.end<3){traceAudio.effect('wrong');traceProfile.error('wrongVersions')}return r}}
judge=reportSound(previousJudge,()=>{const last=idx===10,req=last?['0-11','1-6','2-7','3-8','4-9','5-10','3-12']:Object.keys(links).filter(k=>k!=='9-10');return !!(choice[0]&&choice[1]&&(!last||choice[2]&&choice[3]&&choice[4])&&(last||[0,1,2].every(has))&&req.every(k=>s.pairs.includes(k)))});
closeCase=reportSound(previousCloseCase,()=>!choice.includes(0)&&[1,2,5].every(has));
const laterRead=M.read,laterPair=M.pair,laterGo=M.go,laterSubmit=M.submit,laterChallenge=M.challenge,laterLab=M.lab,laterOpen=M.open;
M.open=function(i){const r=laterOpen(i);if(mode==='case'&&j===i)traceProfile.visit(activeSeason,j);return r};
M.read=function(i,b){const old=state().seen.length;const r=laterRead(i,b);if(state().seen.length>old){traceAudio.effect('evidence');traceProfile.changed()}return r};
M.pair=function(i){const a=selected,valid=seen(i),k=a>=0?[a,i].sort((x,y)=>x-y).join('-'):null,known=k&&state().pairs.includes(k),old=state().pairs.length;const r=laterPair(i);if(valid&&a>=0&&a!==i&&!known){const correct=state().pairs.length>old;traceAudio.effect(correct?'correct':'wrong');if(correct)traceProfile.changed();else traceProfile.error('wrongLinks')}return r};
M.go=function(i){const r=laterGo(i);if(i===1)traceAudio.effect('dossier');return r};
M.submit=function(){const won=state().won;const r=laterSubmit();if(!won&&state().won){traceAudio.effect('solved');traceProfile.changed()}else if(feedback.includes('class="response no"')){traceAudio.effect('wrong');traceProfile.error('wrongVersions')}else if(!state().won)traceAudio.effect('wrong');return r};
for(const [k,fn] of [['challenge',laterChallenge],['lab',laterLab]])M[k]=function(){const count=state().seen.length;const r=fn.apply(this,arguments);if(state().seen.length>count){traceAudio.effect('evidence');traceProfile.changed()}return r};

window.M=M;
window.addEventListener('resize',drawM);
if(manPreview||manDemo)M.manchester();else if(chiPreview||chiDemo)M.chicago();else if(calPreview||calDemo)M.california();else if(testMode)showMiami();else showSeries();
})();
