'use strict';
const model={initial:10000,rate:10,values:false,percent:false,advanced:false,predict:false};
const energy=i=>model.initial*(model.rate/100)**i;
const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:9});
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let frame=-1,target=null,auto=false,paused=false,delay,started,remaining,pred=null;
let tower=false,selected=0,question=0,answered=false;
function resetEnergy(){stopMotion();frame=-1;tower=false;selected=0;answered=false;question=0}
function stopMotion(keep=false){
 clearTimeout(delay);target=null;auto=paused=false;if(!keep)pred=null
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&route==='energy-flow'&&(target!==null||auto)){stopMotion();render()}
});
function value(i){
 return model.values?'<strong class="value">'+fmt(energy(i))+(model.percent?' · '+fmt(100*energy(i)/model.initial)+'%':'')+'</strong>':''
}
function controls(){
 return row(toggle('setting:values',t('Energy units','能量数值'),model.values)+
 toggle('setting:percent',t('% of base','占初始量'),model.percent, !model.values)+
 (route==='energy-flow'?toggle('setting:predict',t('Predict','预测'),model.predict):'')+
 btn('setting:advanced',icon('settings')+t('Advanced','拓展'),model.advanced?'active':''))+
 (model.advanced&&model.values?'<section class="sliders">'+
 [['initial','Producer energy','生产者能量',1000,100000,1000],['rate','Transfer efficiency','传递效率',5,20,1]].map(([k,en,zh,min,max,step])=>
 '<label>'+t(en,zh)+'<input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+model[k]+'" data-range="'+k+'"><b id="'+k+'">'+fmt(model[k])+(k==='rate'?'%':'')+'</b></label>').join('')+'</section>':'')+
 (model.values?'<div class="note">'+plain('Illustrative units over equal area and time. Efficiency varies.','同面积、同时段的假设能量单位，真实传递效率会变化。')+'</div>':'')
}
function prediction(){
 const E=energy(frame);
 pred={options:mix(model.values?[E,E/2,energy(frame+1),0]:['more','less','equal']),pick:null}
}
function predictUI(){
 const words={more:t('More','更多'),less:t('Less','更少'),equal:t('The same','相同')};
 const correct=model.values?energy(frame+1):'less';
 return '<div class="prediction">'+(model.values?t('From '+fmt(energy(frame))+' units at '+model.rate+'%, how much reaches the next level?','这一层有 '+fmt(energy(frame))+' 单位，按 '+model.rate+'% 传递，下一层有多少？'):t('How much energy is available at the next level?','下一营养级可利用的总能量会怎样变化？'))+
 row(pred.options.map((v,i)=>btn('guess:'+i,model.values?fmt(v):words[v],pred.pick===v?'chosen':'')).join(''))+
 (pred.pick===null?'':pred.pick===correct?t('That’s right!','正确！'):t('Think about energy used for life processes.','想想生命活动消耗的能量。'))+'</div>'
}
function sun(){return '<div class="sun">'+icon('sun')+t('Light energy','光能')+'<div class="beam"><i></i></div></div>'}
function flow(){
 const done=frame===order.length-1,busy=target!==null;
 const message=pred?predictUI():busy?(target===0?t('Light reaches the producer.','光照到生产者。'):t('Follow the energy arrow.','沿箭头追踪能量。')):
 frame<0?t('Where does the energy come from?','能量从哪里来？'):frame===0?t('Producers use light to make sugars that store energy.','生产者利用光能制造糖，把能量储存在糖中。'):
 sentence(frame-1)+(done?'<div>'+t('Less energy is available at higher levels.','较高营养级可利用的总能量更少。')+'</div>':'');
 return '<div class="flowhead">'+heading(t('Follow the energy','追踪能量'))+
 btn('focus',icon('explore')+(order.includes('hopper')?t('Inside a grasshopper','聚焦蚱蜢'):t('Grasshopper · switch to meadow','聚焦蚱蜢 · 切到草地示例')),'accent')+controls()+'</div>'+
 '<div class="stage flowarea '+(paused?'paused':'')+'">'+strip(order,(id,i)=>
 '<div class="specimen '+(target===i?'receiving':'')+'">'+(!i?sun():'')+
 tile(id,nameOf(id)+(i<=frame?value(i):''),'',i>frame?'pending':i===frame?'lit':'')+'</div>',
 i=>arrow(true,(i>frame?'future ':'')+(target===i?'moving':'')))+'</div>'+
 '<div class="feedback" aria-live="polite">'+message+'</div>'+
 dock(tool('resetflow','reset','Reset','重置')+btn('back',icon('left')+t('Back','上一步'),'',frame<0&&!busy)+
 btn('replay',icon('reset')+t('Replay','重播'),'',frame<0&&!busy)+
 btn('pause',icon((auto||busy)&&!paused?'pause':'play')+((auto||busy)&&!paused?t('Pause','暂停'):t('Play','播放')),'',!!pred)+
 (done&&!busy?btn('go:pyramid',icon('pyramid')+t('Energy pyramid','能量金字塔'),'primary'):
 btn('nextflow',(pred?t('Reveal','揭示'):frame<0?t('Start','开始'):t('Next','下一步'))+icon('right'),'primary',busy&&!paused)))
}
// Only the completion callback commits a level. Playback never accumulates units.
function arm(){
 started=performance.now();delay=setTimeout(()=>{
 frame=target;target=null;ping();
 if(frame===order.length-1)auto=false;
 render();if(auto)delay=setTimeout(()=>advance(),2000)
 },remaining)
}
function advance(skip=false){
 if(target!==null)return;
 clearTimeout(delay);
 if(frame===order.length-1)frame=-1;
 if(frame>=0&&model.predict&&!skip&&!pred){auto=false;prediction();render();if(matchMedia('(max-width:700px)').matches)$('.prediction')?.scrollIntoView({block:'center'});return}
 pred=null;target=frame+1;remaining=reduced()?250:1200;render();if(matchMedia('(max-width:700px)').matches)$('.receiving')?.scrollIntoView({block:'center',behavior:reduced()?'instant':'smooth'});arm()
}
function pauseOrPlay(){
 if(target!==null){
 if(!paused){clearTimeout(delay);remaining=Math.max(1,remaining-performance.now()+started);paused=true}
 else {paused=false;arm()}
 $('.flowarea').classList.toggle('paused',paused);
 const markup=flow();$('.dock').outerHTML=markup.slice(markup.lastIndexOf('<div class="dock">'));$('[data-a="pause"]').focus({preventScroll:true});return
 }
 if(auto){stopMotion();render();return}
 auto=true;advance()
}
function focusHopper(part=''){
 const texts={
 growth:t('Some energy is stored in new tissue.','部分能量储存在新生组织中。')+row(btn('branch:predator',icon('right')+t('Predator','捕食者'))),
 predator:'<div class="detritus">'+t('New tissue','新生组织')+icon('right')+photo('frog')+t('Frog','蛙')+'</div>'+t('The frog can get this energy only if it eats the tissue.','蛙吃到这些组织时，才可能获得其中的能量。'),
 life:t('Movement uses energy. What happens to that energy?','运动需要能量。这些能量去了哪里？')+row(btn('branch:heat',t('Heat','热量'))),
 heat:'<div class="heat"><i></i><i></i><i></i></div>'+t('Life processes release heat into the surroundings.','生命活动产生的热量散入环境。'),
 waste:'<div class="detritus">'+t('Droppings','粪便')+icon('right')+photo('fungi1')+t('Decomposers','分解者')+'</div>'+t('Droppings still contain chemical energy. Decomposers can use it and release heat.','排泄物中仍有化学能。分解者可以利用这些能量，也会散热。')
 };
 dialog(t('Where does the energy go?','能量去了哪里？'),
 '<div class="boundary"><div>'+photo('grass')+t('Grass','草')+'<aside>'+t('Uneaten grass stays outside.','未吃掉的草留在外面。')+'</aside></div>'+arrow()+
 '<div class="inside">'+photo('hopper')+t('Food eaten by one grasshopper','一只蚱蜢吃进去的食物')+'</div></div>'+
 '<div class="fork"><svg viewBox="0 0 300 32" preserveAspectRatio="none" aria-hidden="true"><path d="M224 1 V11 H50 V29 M150 11 V29 M224 11 H250 V29 M46 25l4 5 4-5 M146 25l4 5 4-5 M246 25l4 5 4-5"/></svg></div>'+row([['growth','Growth','生长','predator'],['life','Life processes','生命活动','heat'],['waste','Waste','排泄物']].map(([k,en,zh,sub])=>btn('branch:'+k,t(en,zh),k+' '+(part===k||part===sub?'active':''))).join(''))+
 '<div class="branch '+part+'">'+(texts[part]||t('Choose a path to investigate.','选择一种去向进行探究。'))+'</div><p>'+t('Did the energy disappear? Where did it go?','能量消失了吗？它去了哪里？')+'</p>','hopperView')
}
function pyramid(){
 const questions=[
 [t('Why is the base wider?','为什么底部更宽？'),t('More energy is available at the producer level. Width does not count animals.','生产者层级可利用的总能量更多。层宽不能用来数动物只数。')],
 [t('Why are food chains limited in length?','为什么食物链通常不会无限延长？'),t('Less energy is available at each step.','逐级可用的能量越来越少。')]];
 return '<div class="flowhead">'+heading(t('Energy pyramid','能量金字塔'))+btn('transform',icon(tower?'build':'pyramid')+(tower?t('Back to chain','返回食物链'):t('Transform into energy pyramid','转换为能量金字塔')),'primary')+controls()+'</div>'+
 '<div class="stage">'+(!tower?strip(order,(id,i)=>tile(id,nameOf(id)+value(i),'select:'+i,i===selected?'selected':'')):
 '<div class="tower">'+order.map((id,i)=>{
 const step=46/order.length;
 return btn('select:'+i, '<span class="towerlabel">'+photo(id,'data-photo="'+id+'"')+nameOf(id)+'</span>'+
 '<span class="shape" style="--gap:'+step*i+'%;--tip:'+step*(i+1)+'%;--fill:'+['#28684d','#508568','#987329','#b35c30','#98452f'][i]+'"></span>'+
 '<span class="towerinfo">'+tr(roles[i])+value(i)+'</span>','layer '+(selected===i?'selected':''))
 }).reverse().join('')+'</div>')+'</div>'+
 '<div class="note">'+plain('Schematic. Widths are not to scale.','示意图，层宽不按数值比例绘制。')+'</div>'+
 row('<b>'+nameOf(order[selected])+'</b>'+level(selected)+role(selected)+value(selected))+
 '<div class="feedback" role="status">'+(answered?questions[question][1]:'')+'</div>'+
 dock(btn('ask',questions[question][0]+icon('explore'),'accent')+btn('other',t('Next question','下一问')+icon('right')))
}
// FLIP the same specimen between its horizontal position and the corresponding pyramid row.
function transform(){
 const rects=()=>Array.from(root.querySelectorAll('[data-photo]'),el=>[el.dataset.photo,el.getBoundingClientRect()]);
 const from=Object.fromEntries(rects());tower=!tower;render();
 if(reduced())return;
 const easing='cubic-bezier(.3,.05,.15,1)';
 // A fixed overlay lets the crop change without distorting the animal or clipping its flight.
 for(const [id,end] of rects()){
 const start=from[id],el=$('[data-photo="'+id+'"]'),delay=order.indexOf(id)*65;
 if(!el.animate)continue;
 const flyer=el.cloneNode();flyer.removeAttribute('data-photo');
 flyer.style.cssText='position:fixed;pointer-events:none;object-fit:cover;z-index:12;max-width:none;background:white';
 root.append(flyer);
 const pose=(rect,round)=>({left:rect.x+'px',top:rect.y+'px',width:rect.width+'px',height:rect.height+'px',borderRadius:round?'50%':'14px'});
 const animation=flyer.animate([pose(start,!tower),pose(end,tower)],{duration:810,delay,easing,fill:'both'});
 el.style.visibility='hidden';
 animation.onfinish=()=>{flyer.remove();el.style.visibility=''};
 }
 root.querySelectorAll('.shape').forEach((el,i)=>el.animate?.([{transform:'scaleX(.05)',opacity:0},{transform:'scaleX(1)',opacity:1}],{duration:480,delay:300+(order.length-i-1)*62,easing,fill:'backwards'}));
 root.querySelectorAll('.towerinfo,.towerlabel .bi,.label,.arrow').forEach(el=>el.animate?.([{opacity:0},{opacity:1}],{duration:420,delay:520,fill:'backwards'}))
}
function parametersChanged(){
 const predicting=!!pred;stopMotion();
 if(!model.values){model.percent=false;model.advanced=false}
 if(predicting)prediction()
}
document.addEventListener('input',e=>{
 const key=e.target.dataset.range;if(!key)return;
 model[key]=+e.target.value;parametersChanged();
 const original=$('.sliders'),temp=document.createElement('div');
 temp.innerHTML=route==='pyramid'?pyramid():flow();
 $('#'+key).textContent=fmt(model[key])+(key==='rate'?'%':'');
 // Keep the range element under the pointer during a continuous drag.
 let next=original.parentNode.nextElementSibling;while(next){const n=next.nextElementSibling;next.remove();next=n}
 while(temp.querySelector('.flowhead').nextElementSibling)original.parentNode.parentNode.append(temp.querySelector('.flowhead').nextElementSibling)
});
function energyAct(a,v){
 switch(a){
 case 'setting':model[v]=!model[v];if(v==='advanced'&&model.advanced)model.values=true;
 if(v==='predict'&&!model.predict)pred=null;
 if(v==='values'||(v==='advanced'&&pred&&typeof pred.options[0]==='string'))parametersChanged();else stopMotion(true);break;
 case 'transform':return transform();
 case 'select':selected=+v;break;
 case 'ask':answered=!answered;break;
 case 'other':answered=false;question=1-question;break;
 case 'focus':stopMotion(true);render();return focusHopper();
 case 'branch':return focusHopper(v);
 case 'guess':pred.pick=pred.options[+v];break;
 case 'pause':return pauseOrPlay();
 case 'nextflow':if(paused){auto=false;return pauseOrPlay()}auto=false;return advance();
 case 'resetflow':stopMotion();frame=-1;break;
 case 'back':if(target===null&&!pred)frame=Math.max(-1,frame-1);stopMotion();break;
 case 'replay':if(target===null)frame=Math.max(-1,frame-1);stopMotion();return advance(true)
 }
 render()
}
