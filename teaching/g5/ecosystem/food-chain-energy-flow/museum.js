'use strict';
const $=s=>document.querySelector(s), root=$('#root'), modal=$('#modal');
const modules=[
 ['explore','Explore','探索食物链','tit'],['build','Build','构建食物链','zebra'],
 ['energy-flow','Energy Flow','能量流动','hopper'],['pyramid','Energy Pyramid','能量金字塔','hawk'],
 ['challenge','Challenge','食物链挑战','lion']];
const paths={
 leaf:'M5 19C1 6 16 7 20 2c2 16-5 21-15 17Zm-3 3L17 8M8 16v-4m3 1h5',
 home:'M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9',
 explore:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 7 7',
 build:'M9 14l6-6M7 10l-3 3a5 5 0 0 0 7 7l3-3m-4-10 3-3a5 5 0 0 1 7 7l-3 3',
 'energy-flow':'M13 2 4 14h7l-1 8 10-13h-8Z',
 pyramid:'M12 2 1 21h22ZM5 15h14M8 10h8',
 challenge:'M6 3h12v5a6 6 0 0 1-12 0ZM6 5H2q0 6 5 6m11-6h4q0 6-5 6m-5 3v6m-5 1h10',
 right:'M3 12h18m-7-7 7 7-7 7',left:'M21 12H3m7-7-7 7 7 7',
 sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 close:'M5 5l14 14M19 5 5 19',check:'M4 13l5 5L20 6',
 reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',play:'M6 3v18l14-9Z',pause:'M8 4v16m8-16v16',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 settings:'M2 6h4m4 0h12M2 18h12m4 0h4M6 3h4v6H6zm8 12h4v6h-4Z',
 forest:'M9 2 3 11h3l-5 7h16l-5-7h3ZM9 18v4m8-17 5 9h-3l4 5h-4',
 ocean:'M2 8q3-4 7 0t7 0q3-3 6-1M2 14q3-4 7 0t7 0q3-3 6-1M2 20q3-4 7 0t7 0q3-3 6-1',
 grassland:'M2 20h20M8 20Q8 12 2 9m10 11Q10 8 6 3m7 17Q13 8 20 4m-4 16q2-6 6-7',
 mangrove:'M12 14V8m0 4L8 9m4 5 5-5M4 14C-1 12 2 5 6 6q6-9 12 0c5 0 6 7 2 8M4 21l8-7 8 7m-10 0 2-7 2 7',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 teacher:'M2 4h20v13H12M4 14a3 3 0 1 0 0-.1M1 21q1-4 6-4l7-7',student:'M1 9l11-6 11 6-11 6ZM5 12v5q7 6 14 0v-5M22 10v7'};
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let route='',lang='bi',mode='teacher',sound=false,hero=0,chain,order,x,b,choice=null;
const org=ECO.organisms,roles=ECO.rolesInOrder;
const t=(en,zh)=>lang==='zh'?zh:lang==='en'?en:'<span class="bi">'+en+'<small lang="zh">'+zh+'</small></span>';
const plain=(en,zh)=>lang==='zh'?zh:lang==='en'?en:en+' · '+zh;
const tr=o=>t(o.en,o.zh), nameOf=id=>tr(org[id].name);
const photo=(id,attr='')=>'<img draggable="false" alt="" class="pic '+id+'" src="'+PHOTOS[org[id]?.asset||id].src+'" '+attr+'>';
function btn(a,label,cls='',disabled=false,extra=''){return `<button data-a="${a}" class="${cls}" ${disabled?'disabled':''} ${extra}>${label}</button>`}
const tool=(a,k,en,zh)=>btn(a,icon(k),'tool',false,'title="'+plain(en,zh)+'" aria-label="'+plain(en,zh)+'"');
const toggle=(a,label,on,disabled=false)=>btn(a,'<i>'+ (on?icon('check'):'')+'</i>'+label,'switch '+(on?'on':''),disabled,'aria-pressed="'+!!on+'"');
const row=s=>'<div class="row">'+s+'</div>',dock=s=>'<div class="dock">'+row(s)+'</div>';
const heading=(s,sub='')=>'<div class="heading"><h1>'+s+'</h1>'+sub+'</div>';
let toastTimer;
function notify(s){$('#toast').innerHTML=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').innerHTML='',3500)}
let opener;
function dialog(title,body,cls=''){
 if(!modal.open)opener=document.activeElement;
 modal.className=cls;
 modal.innerHTML='<header><h2 id="mt">'+title+'</h2>'+tool('close','close','Close','关闭')+'</header>'+body;
 if(!modal.open)modal.showModal();modal.scrollTop=0;modal.querySelector('button').focus({preventScroll:true});
}
modal.onclose=()=>{if(modal.open)return;modal.innerHTML='';const target=opener?.isConnected?opener:[...root.querySelectorAll('button')].find(el=>el.dataset.a===opener?.dataset?.a);target?.focus?.({preventScroll:true})};
let audio;
function ping(){
 if(!sound)return;
 try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume();
 const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=620;g.gain.value=.06;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.16);
 o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.17)}
 catch{sound=false;notify(t('Audio unavailable','无法播放声音'))}
}
function header(){
 const logo=btn('go:','<span class="seal">'+icon(route?'home':'leaf')+'</span><span class="wordmark">'+(lang==='zh'?'明湾科学':'Mingwan Science')+'</span>','brand',false,'aria-label="'+plain('Home','首页')+'"');
 const nav=modules.map(([id,en,zh])=>btn('go:'+id,t(en,zh),route===id?'active':'')).join('');
 return '<header class="top">'+logo+(route?'<nav>'+nav+'</nav>':'')+
 '<div class="tools">'+btn('mode',icon(mode)+(mode==='teacher'?t('Teacher','教师'):t('Student','学生')),'mode')+
 '<div class="langs">'+['bi','en','zh'].map((l,i)=>btn('lang:'+l,['双语','EN','中文'][i],l===lang?'current':'')).join('')+'</div>'+
 tool('sound',sound?'sound':'mute','Sound','声音')+tool('full','full','Full screen','全屏')+'</div></header>'
}
function home(){
 const id=['egret','lion','hawk'][hero];
 return '<div class="hero">'+photo(id)+'<div class="story"><div class="kicker">'+plain('GRADE 5   /   ECOSYSTEMS','五年级   /   生态系统')+'</div>'+
 (lang==='zh'?'<h1>食物链与<br><em>能量流动</em>探索器</h1>':'<h1>Food Chain &amp;<br><em>Energy Flow</em> Explorer</h1>')+
 (lang==='bi'?'<div class="subtitle">食物链与能量流动探索器</div>':'')+'<div class="question">'+t('How does energy travel through an ecosystem?','能量如何在生态系统中传递？')+'</div></div>'+
 '<div class="caption">'+nameOf(id)+tool('hero:-1','left','Previous photo','上一张')+tool('hero:1','right','Next photo','下一张')+'</div></div>'+
 '<section class="portals">'+modules.map(([k,en,zh,img],i)=>btn('go:'+k,
 '<div class="cover">'+photo(img)+'<b>0'+(i+1)+'</b></div><div class="portalBody"><i>'+icon(k)+'</i>'+t(en,zh)+icon('right')+'</div>','portal')).join('')+'</section>'+
 '<footer><span>G516 &nbsp; / &nbsp; 01</span>'+btn('credits',icon('book')+plain('Photo credits','图片署名'),'bare')+'</footer>';
}
function credits(){
 dialog(t('Photo credits','图片署名'),'<p>'+t('The photos illustrate organisms in the model. Images have been resized and may be cropped for display.','照片用于展示模型中的生物。图片已缩放，显示时可能裁切。')+'</p>'+
 Object.entries(PHOTOS).map(([id,p])=>{
 const link=(url,s)=>url?'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+s+'</a>':s;
 return '<div class="credit">'+photo(id)+'<span>'+link(p.source,esc(p.title||id))+' · '+esc(p.author)+'<br>'+link(p.licenseUrl,p.license)+'</span></div>'}).join(''))
}
const getChain=id=>ECO.chains.find(c=>c.id===id)||ECO.chains[0];
function environments(){
 const short=chain.id==='savanna';
 return '<section class="eco">'+[0,2,3,4].map(i=>{
 const c=ECO.chains[i];return btn('eco:'+c.id,icon(c.ecosystem)+tr(c.label),chain.ecosystem===c.ecosystem?'active':'')}).join('')+
 (chain.ecosystem==='grassland'?'<div class="variant">'+btn('eco:meadow',t('Meadow · 5','草甸 · 5'),short?'':'current')+btn('eco:savanna',t('Savanna · 3','稀树草原 · 3'),short?'current':'')+'</div>':'')+'</section>'
}
function fragment(id){return '#'+id+'?chain='+chain.id+'&mode='+mode+'&lang='+lang}
function syncURL(){try{history.replaceState(null,'',fragment(route))}catch{}}
// Explicit links carry presentation preferences. Route changes stop unfinished transfers.
function navigate(){
 if(modal.open)modal.close();stopMotion();choice=null;
 let [id,q]=location.hash.slice(1).split('?'),p=new URLSearchParams(q);
 route=modules.some(m=>m[0]===id)?id:'';
 lang=['bi','en','zh'].includes(p.get('lang'))?p.get('lang'):'bi';
 mode=['teacher','student'].includes(p.get('mode'))?p.get('mode'):route==='challenge'?'student':'teacher';
 const c=getChain(p.get('chain'));
 if(chain!==c){chain=c;order=c.order;resetExplore();resetBuild();resetEnergy()}
 if(route==='challenge')openQuiz(p.get('form'));
 render();window.scrollTo(0,0)
}
window.addEventListener('hashchange',navigate);
function render(){
 const key=document.activeElement?.dataset?.a;
 document.documentElement.lang=lang==='zh'?'zh':'en';
 root.className=route||'home';
 root.innerHTML=header()+(!route?home():route==='challenge'?quizView():environments()+'<main>'+({explore,build,'energy-flow':flow,pyramid}[route])()+'</main>');
 if(key)Array.from(root.querySelectorAll('button')).find(el=>el.dataset.a===key)?.focus({preventScroll:true});
}
function resetExplore(){x={names:true,sun:false,arrows:false,levels:false,show:[],edges:[],next:0}}
const arrow=(show=true,cls='')=>'<div class="arrow '+cls+'" '+(show?'role="img" aria-label="'+plain('Energy to','能量传给')+'"':'')+'>'+(show?icon('right'):'')+'</div>';
function strip(ids,card,link=()=>arrow()){
 return '<div class="chain" style="--n:'+ids.length+'">'+ids.map((id,i)=>(i?link(i):'')+card(id,i)).join('')+'</div>'
}
function tile(id,inside='',action='',cls='',extra=''){
 const html=photo(id,'data-photo="'+id+'"')+'<div class="label">'+inside+'</div>';
 return action?btn(action,html,'card '+cls,false,extra):'<div class="card '+cls+'">'+html+'</div>'
}
const role=(i)=>'<span class="role '+(i?'consumer':'')+'">'+tr(roles[i])+'</span>';
const level=i=>t('Level '+(i+1),'第 '+(i+1)+' 营养级');
function explore(){
 const controls=[['names','Names','名称'],['roles','Roles','角色'],['levels','Trophic levels','营养级'],['arrows','Arrows','箭头'],['sun','Sun','太阳']];
 return heading(t('Who gets energy from whom?','谁从谁那里获得能量？'))+
 row(controls.map(([k,en,zh])=>toggle('field:'+k,t(en,zh),k==='roles'?order.every((_,i)=>x.show[i]):x[k])).join(''))+
 '<div class="stage">'+strip(order,(id,i)=>'<div class="specimen">'+(!i&&x.sun?sun():'')+
 tile(id,(x.names?nameOf(id):'◦ ◦ ◦')+(x.levels?'<div class="lvl">'+level(i)+'</div>':'')+(x.show[i]?role(i):''),'detail:'+i,'','aria-label="'+(x.names?plain(org[id].name.en,org[id].name.zh):plain('Card','卡片')+' '+(i+1))+'"')+'</div>',
 i=>arrow(x.arrows||x.edges[i]))+'</div>'+
 dock(btn('xreset',icon('reset')+t('Reset view','重置展示'))+btn('all',t('Reveal all','全部显示'))+btn('reveal',t('Reveal next','下一步')+icon('right'),'primary',x.next>=order.length))
}
function detail(i){
 const id=order[i],visible=x.show[i],n=x.names;
 const title=n?nameOf(id):t('Card '+(i+1),'卡片 '+(i+1));
 let s=photo(id)+(x.levels?'<p>'+level(i)+'</p>':'')+(visible?role(i):'');
 if(visible&&n){
 if(i?x.arrows||x.edges[i]:x.sun)s+='<p>'+tr(org[id].diet)+'</p>';
 if((i&&(x.arrows||x.edges[i]))||(!i&&x.sun))s+='<p>'+t('Energy from','能量来自')+' <b>'+(i?nameOf(order[i-1]):t('Sunlight','阳光'))+'</b></p>';
 if(x.arrows||x.edges[i+1])s+='<p>'+(order[i+1]?t('Eaten by','被谁取食')+' <b>'+nameOf(order[i+1])+'</b>':t('No predator shown here','本图未展示捕食者'))+'</p>';
 if(id==='lion')s+='<p>'+t('Apex predator here. Adult lions have few natural predators.','这里的顶级捕食者。成年狮子很少有天敌。')+'</p>';
 }
 if(n&&id==='frog'&&x.sun)s+='<p>'+t('Can sunlight help a frog even if it eats no plants?','蛙不吃植物，也能间接获得来自阳光的能量吗？')+'</p>';
 if(n&&id==='egret'&&x.sun)s+='<p>'+t('How could sunlight help a little egret fly?','阳光怎样帮助小白鹭飞起来？')+'</p>';
 dialog(title,s+row(btn('one:'+i,visible?t('Hide role','隐藏角色'):t('Reveal role','揭示角色'),'primary')),'detail')
}
function mix(arr,rnd=Math.random){
 const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a
}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function shuffled(ids,answer,rnd){const a=mix(ids,rnd);if(same(a,answer))a.push(a.shift());return a}
function board(bank){return {bank,slots:bank.map(()=>null),undo:[]}}
function resetBuild(){choice=null;b={...board(shuffled(order,order)),tries:0,pair:-1,dirs:mix(order.slice(1).map((_,i)=>i%2===0))}}
// The bank is immutable. Only IDs absent from slots can appear in the pool.
function arrange(g,errors=[]){
 const slots=g.slots,unused=g.bank.filter(id=>!slots.includes(id));
 const cell=(id,key,i)=>btn('cell:'+key,id?photo(id)+nameOf(id):i+1,'cell '+(id?'filled':'empty')+(choice===key?' chosen':'')+(errors.includes(i)?' bad':''),false,'data-cell="'+key+'"');
 return '<div class="arrange" style="--n:'+slots.length+'"><div class="slots">'+slots.map((id,i)=>cell(id,'s'+i,i)).join('')+'</div>'+
 '<div class="pool" data-cell="pool">'+unused.map(id=>cell(id,id)).join('')+(!unused.length?t('All placed','已排满'):'')+'</div></div>'+
 row('<strong>'+slots.filter(Boolean).length+' / '+slots.length+'</strong>'+btn('undo',icon('reset')+t('Undo','撤回'),'',!g.undo.length)+btn('cell:pool',t('Return to bank','回到卡池'),'',!choice?.match(/^s\d$/)))
}
function move(g,key){
 const a=choice,slot=k=>/^s\d+$/.test(k),idx=k=>Number(k[1]),s=g.slots;
 if(a===key){choice=null;return}
 if(!a){if(key!=='pool'&&(!slot(key)||s[idx(key)]))choice=key;return}
 if(!slot(a)&&!slot(key)){choice=key==='pool'?null:key;return}
 g.undo.push(s.slice());
 if(slot(key)){
 const prev=s[idx(key)];s[idx(key)]=slot(a)?s[idx(a)]:a;
 if(slot(a))s[idx(a)]=prev
 }else s[idx(a)]=key==='pool'?null:key;
 choice=null;g.feedback=false;g.hint=false
}
function evidence(id){return '<div>'+tr(org[id].clue)+' '+tr(org[id].diet)+'</div>'}
function pairView(ids,middle){return '<div class="pair">'+tile(ids[0],nameOf(ids[0]))+'<div>'+middle+'</div>'+tile(ids[1],nameOf(ids[1]))+'</div>'}
function build(){
 if(b.pair<0){
 const errors=b.hint&&b.tries>=2?order.map((v,i)=>v!==b.slots[i]?i:-1).filter(i=>i>=0):[];
 return heading(t('Arrange the organisms','排列生物'),t('Drag a card, or select it and then a space.','拖动卡片，或先选卡片再点位置。'))+
 arrange(b,errors)+'<div class="feedback" role="status">'+(b.hint?(b.tries===1?t('Check your chain again.','请再检查一次。'):b.tries===2?t('Recheck the marked positions.','检查标出的位置。'):evidence(order[errors[0]])):'')+'</div>'+
 dock(btn('newbuild',t('Shuffle','重新打乱'))+btn('solution',t('View answer','查看答案'))+btn('checkbuild',t('Check order','检查顺序'),'primary',b.slots.includes(null)))
 }
 const j=b.pair,done=j===order.length-1,ids=order.slice(j,j+2);
 if(!b.dirs[j])ids.reverse();
 return heading(done?t('Your food chain','你的食物链'):t('Which way does energy move?','能量向哪里传递？'),done?'':(j+1)+' / '+(order.length-1))+
 '<div class="stage">'+(done?strip(order,id=>tile(id,nameOf(id))):pairView(ids,
 row(btn('dir:left',icon('left')+t('Left','向左'),'',b.ok)+btn('dir:right',t('Right','向右')+icon('right'),'',b.ok))))+'</div>'+
 '<div class="feedback" role="status">'+(b.ok&&!done?sentence(j):b.wrong?t('Which organism receives energy?','哪个生物获得了能量？'):'')+'</div>'+
 dock(btn('modify',t('Edit order','修改顺序'))+(done?btn('newbuild',t('Try again','再练一次'),'primary'):btn('pairnext',t('Next','下一步'),'primary',!b.ok)))
}
function sentence(j){
 const f=org[order[j]].name,e=org[order[j+1]].name;
 const noun=id=>({grass:'grass',phyto:'phytoplankton',zoo:'zooplankton',small_fish:'a small fish',oak:'oak leaves',anchovy:'an anchovy',egret:'a little egret'}[id]||'a '+org[id].name.en.toLowerCase());
 const food=noun(order[j]),eater=order[j+1]==='zoo'?'a zooplankton grazer':noun(order[j+1]);
 return t('Energy moves from '+food+' to '+eater+' when '+eater.replace(/^(a|an) /,'the ')+' eats '+food.replace(/^(a|an) /,'the ')+'.','当'+e.zh+'吃'+f.zh+'时，能量从'+f.zh+'传给'+e.zh+'。')
}
function act(action){
 const [a,v]=action.split(':'),i=Number(v);
 if(!['pause','sound','full'].includes(a))ping();
 switch(a){
 case 'go':if(v!==route)location.hash=fragment(v);return;
 case 'eco':if(v!==chain.id){location.hash='#'+route+'?chain='+v+'&mode='+mode+'&lang='+lang}return;
 case 'mode':stopMotion();choice=null;mode=mode==='teacher'?'student':'teacher';if(route==='challenge')openQuiz();syncURL();break;
 case 'lang':stopMotion(true);lang=v;syncURL();break;
 case 'hero':hero=(hero+i+3)%3;break;
 case 'credits':return credits();
 case 'close':return modal.close();
 case 'sound':sound=!sound;ping();$('.top').outerHTML=header();return;
 case 'full':{
 const unavailable=()=>notify(t('Use the browser’s full screen or landscape view.','可使用浏览器全屏或横屏浏览。'));
 try{const d=document.documentElement;
 if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document);
 else (d.requestFullscreen||d.webkitRequestFullscreen).call(d)?.catch(unavailable)}catch{unavailable()}return}
 case 'field':
 if(v==='arrows'&&x.arrows)x.next=0;
 if(v==='roles'){x.show=order.map(()=>!order.every((_,j)=>x.show[j]));x.next=0}
 else if(v==='arrows'){x.arrows=!(x.arrows||order.slice(1).every((_,j)=>x.edges[j+1]));x.edges=[]}
 else x[v]=!x[v];break;
 case 'detail':return detail(i);
 case 'one':x.show[i]=!x.show[i];if(!x.show[i])x.next=Math.min(i,x.next);render();return detail(i);
 case 'xreset':resetExplore();break;
 case 'all':x={names:true,show:order.map(()=>true),levels:true,arrows:true,edges:[],sun:true,next:order.length};break;
 case 'reveal':x.show[x.next]=true;if(x.next)x.edges[x.next]=true;if(++x.next===order.length)x.arrows=true;break;
 case 'cell':case 'undo':{
 const g=route==='challenge'?record().board:b;
 if(!g)return;
 if(a==='undo'){if(g.undo.length)g.slots=g.undo.pop();choice=null;g.hint=false}
 else move(g,v);
 if(route==='challenge'){record().feedback=false;saveQuiz()}break}
 case 'newbuild':resetBuild();break;
 case 'solution':return dialog(t('Correct order','正确顺序'),strip(order,id=>tile(id,nameOf(id)),()=>arrow(false)),'wide');
 case 'checkbuild':if(same(b.slots,order)){choice=null;b.pair=0;b.hint=false}else{b.tries++;b.hint=true}break;
 case 'dir':b.ok=(v==='right')===b.dirs[b.pair];b.wrong=!b.ok;break;
 case 'pairnext':if(b.ok){b.pair++;b.ok=false}break;
 case 'modify':b.pair=-1;b.ok=b.wrong=false;b.tries=0;break;
 default:if(route==='challenge')return quizAct(a,v);return energyAct(a,v)
 }
 render()
}
let drag,ignoreUntil=0;
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-a]');
 if(el&&!el.disabled&&!(e.detail&&performance.now()<ignoreUntil))act(el.dataset.a)
});
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest('.cell.filled');if(!el||!e.isPrimary||e.button)return;
 drag={el,x:e.clientX,y:e.clientY,id:e.pointerId};el.setPointerCapture(e.pointerId)
});
document.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const {el,x,y}=drag;
 if(!drag.ghost&&Math.hypot(e.clientX-x,e.clientY-y)>9){
 const ghost=drag.ghost=el.cloneNode(true);ghost.classList.add('ghost');ghost.style.width=el.offsetWidth+'px';document.body.append(ghost)}
 if(drag.ghost){drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px'}
});
function endDrag(e){
 if(!drag||drag.id!==e.pointerId)return;
 const {el,ghost}=drag;drag=null;if(!ghost)return;
 ghost.remove();ignoreUntil=performance.now()+350;
 const dest=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-cell]');
 if(el.isConnected&&dest&&e.type==='pointerup'){choice=el.dataset.cell;act('cell:'+dest.dataset.cell)}
}
document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag);
document.addEventListener('keydown',e=>{
 if(modal.open||e.target.tagName==='INPUT')return;
 if(e.key==='Escape'&&choice){choice=null;render()}
 if(choice&&e.key.match(/^[1-5]$/)&&$('.slots').children.length>=+e.key)act('cell:s'+(e.key-1))
 if(choice&&e.key==='Backspace'){e.preventDefault();act('cell:pool')}
});
