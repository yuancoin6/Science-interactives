'use strict';
const storageKey='mingwan.g516.challenge.v2';
const stages=[['Identify roles','识别角色'],['Build a chain','排列食物链'],['Fix the arrows','修正箭头'],['Energy detective','能量侦探']];
let student,demo,qz,volatile=false,corrupt=false,reporting=false;
// Shuffle once per session, retaining option IDs, positions and the initial arrow orientation.
function newQuiz(form){
 const seed=crypto.getRandomValues(new Uint32Array(1))[0];
 let s=seed;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
 if(!['A','B'].includes(form))form=rnd()<.5?'A':'B';
 const qs=stages.flatMap((_,i)=>mix(FORMS[form].filter(q=>q.level===i+1),rnd));
 const preset=mix([true,true,false,false,false],rnd),records={};
 for(const q of qs){
 const r=records[q.id]={attempts:[],assisted:false,feedback:false,pick:[]};
 if(q.type==='order')r.board=board(shuffled(q.bank,q.answer,rnd));
 if(q.type==='direction'){r.pick=preset.pop()?q.answer.slice():q.answer.slice().reverse();r.initial=r.pick.slice()}
 if(q.options)r.keys=mix(q.options.map(o=>o.id??o),rnd)
 }
 return {version:2,form,seed,ids:qs.map(q=>q.id),records,pos:0,nick:'',date:new Date().toLocaleDateString('sv-SE')}
}
const task=(id=qz.ids[qz.pos])=>FORMS[qz.form].find(q=>q.id===id);
const record=(q=task())=>qz.records[q.id];
function correct(q,a){
 if(q.type==='role')return a.length===1&&a[0]===q.answer;
 return q.type==='multi'?same([...a].sort(),[...q.answer].sort()):same(q.answer,a)
}
function valid(z){
 if(z.version!==2||!['A','B'].includes(z.form)||!Number.isInteger(z.pos)||z.pos<0||z.pos>=13||typeof z.nick!=='string'||typeof z.date!=='string'||!Array.isArray(z.ids)||z.ids.length!==13||new Set(z.ids).size!==13)return false;
 return FORMS[z.form].every(q=>{
 const r=z.records[q.id],opts=q.options?.map(o=>o.id??o)||q.bank||q.leftRight;
 const ok=a=>Array.isArray(a)&&a.every(k=>opts.includes(k))&&new Set(a).size===a.length;
 const slots=a=>Array.isArray(a)&&a.length===4&&ok(a.filter(k=>k!==null));
 return z.ids.includes(q.id)&&typeof r.assisted==='boolean'&&typeof r.feedback==='boolean'&&ok(r.pick)&&Array.isArray(r.attempts)&&r.attempts.every(h=>ok(h.a)&&h.ok===correct(q,h.a))&&
 (!q.options||ok(r.keys)&&r.keys.length===opts.length)&&
 (!q.bank||ok(r.board.bank)&&r.board.bank.length===4&&slots(r.board.slots)&&r.board.undo.every(slots))
 })
}
function openQuiz(form){
 reporting=false;
 if(mode==='teacher'){demo??=newQuiz(form);qz=demo;return}
 if(!student){
 try{const raw=localStorage.getItem(storageKey);if(raw!==null){
 try{const z=JSON.parse(raw);if(!valid(z))throw Error();student=z}catch{corrupt=true}
 }}catch{volatile=true}
 student??=newQuiz(form)
 }
 qz=student;saveQuiz()
}
function saveQuiz(){
 if(qz!==student||corrupt)return;
 try{localStorage.setItem(storageKey,JSON.stringify(student))}catch{volatile=true}
}
// Derive both scores from attempts. A reveal cannot change an earlier correct answer.
const solved=r=>r.attempts.some(h=>h.ok);
const first=r=>r.attempts[0]?.ok;
const earned=r=>!r.assisted&&solved(r);
const total=(check,level)=>FORMS[qz.form].reduce((n,q)=>n+((!level||q.level===level)&&check(record(q))?q.points:0),0);
const complete=()=>qz.ids.every(id=>qz.records[id].attempts.length);
const countDone=()=>qz.ids.filter(id=>qz.records[id].attempts.length).length;
function option(q,k){
 if(q.type==='role')return roles[k];
 if(q.options)return q.options.find(o=>o.id===k);
 return org[k].name
}
const answers=q=>q.type==='role'?[q.answer]:q.answer;
function answerText(q,a,l){return a.map(k=>option(q,k)[l]).join(q.type==='multi'?' + ':' → ')}
function explanation(q){
 return '<b>'+t(answerText(q,answers(q),'en'),answerText(q,answers(q),'zh'))+'</b>'+tr(q.explanation)
}
function hint(q,r){
 const n=r.attempts.length;
 if(n===1)return [null,t('Start at the producer and count feeding steps.','从生产者开始数取食环节。'),t('Check your chain again.','请再检查一次。'),t('Which organism receives energy?','哪个生物获得了能量？'),t('Trace where energy enters and where it goes.','追踪能量的来源和去向。')][q.level];
 if(n===2)return [null,t('Your role does not match this position. Is it a producer or an eater?','角色与位置不符。它自己制造食物还是取食？'),t('Recheck the marked positions.','请核对标出的位置。'),t('Your arrow points at the food.','你的箭头指向了食物。'),t('Check your choice against energy stored in food and energy released as heat.','核对你的选择是否符合食物储能、生命活动散热的规律。')][q.level];
 if(q.type==='order')return evidence(q.answer.find((v,i)=>r.attempts.at(-1).a[i]!==v));
 if(q.organism)return tr(org[q.organism].diet);
 if(q.leftRight)return tr(org[q.answer[1]].diet);
 return t('Producers use light. Only some energy reaches new tissue. Each higher level has less available energy.','生产者利用光能。只有部分能量进入新组织。每上升一级，可利用的总能量减少。')
}
function quizBody(q,r){
 const lock=solved(r),ids=q.chain&&getChain(q.chain).order;
 if(q.type==='order')return lock?strip(q.answer,id=>tile(id,nameOf(id))):arrange(r.board,
 r.feedback&&r.attempts.length>=2?q.answer.map((v,i)=>r.board.slots[i]===v?-1:i).filter(i=>i>=0):[]);
 if(q.type==='direction')return pairView(q.leftRight,btn('flip',icon(r.pick[0]===q.leftRight[0]?'right':'left')+t('Flip arrow','翻转箭头'),'flip',lock,'aria-label="'+esc(plain(answerText(q,r.pick,'en'),answerText(q,r.pick,'zh')))+'"'));
 return (q.type==='role'?strip(ids,id=>tile(id,nameOf(id),'',q.organism===id?'selected':'')):'')+
 '<div class="options">'+r.keys.map((k,i)=>btn('pick:'+i,'<i>'+String.fromCharCode(65+i)+'</i>'+tr(option(q,k)),r.pick.includes(k)?'chosen':'',lock,'aria-pressed="'+r.pick.includes(k)+'"')).join('')+'</div>'
}
function quizView(){
 const q=task(),r=record(q),lock=solved(r),attempted=!!r.attempts.length;
 const ready=q.type==='order'?!r.board.slots.includes(null):r.pick.length===(q.type==='multi'?2:1)||q.type==='direction';
 const head='<div class="quizbar">'+btn('form',plain('Form '+qz.form,qz.form+' 卷')+' ▾')+
 (mode==='teacher'?'<b>'+plain('Demo','演示')+'</b>':'')+'<div class="steps">'+stages.map(([en,zh],i)=>'<span class="'+(q.level===i+1?'now':'')+'">'+(i+1)+' '+t(en,zh)+'</span>').join('')+'</div>'+
 '<b class="pace">'+t('~'+[2,3,3,4][q.level-1]+' min','约 '+[2,3,3,4][q.level-1]+' 分钟')+'</b>'+btn('report',icon('book')+t('Report','报告'))+'</div>';
 const warn=(volatile||corrupt)&&mode==='student'?'<div class="warning">'+(corrupt?t('Damaged save. Working in memory. Clear the old record to save again.','旧记录损坏，暂存于内存。清除旧记录后可重新存档。'):t('Storage unavailable. Progress lasts only in this tab.','无法存储，进度仅在当前页面内有效。'))+'</div>':'';
 if(reporting)return warn+reportHTML();
 return warn+head+'<main>'+heading(tr(q.prompt),'<b>'+(qz.pos+1)+' / 13</b>')+
 quizBody(q,r)+'<div class="feedback" aria-live="polite">'+
 (lock||r.assisted?((r.assisted?t('Assisted','已看答案'):t('Correct','正确'))+' · '+explanation(q)):r.feedback?hint(q,r):'')+'</div>'+
 dock(btn('previous',icon('left')+t('Back','上一题'),'',qz.pos===0)+
 (!lock&&!r.assisted?btn('showanswer',t('See answer','查看答案'),'',!attempted&&mode==='student'):'')+
 (!lock?btn('submit',attempted?t('Try again','重新提交'):t('Confirm','确认作答'),'primary',!ready):'')+
 (attempted||mode==='teacher'?btn('forward',(qz.pos===12?t('Report','报告'):t('Next','下一题'))+icon('right'),lock?'primary':''):''))
 +'</main>'
}
function quizAct(a,v){
 const q=task(),r=record(q);
 switch(a){
 case 'pick':{
 if(solved(r))return;
 const k=r.keys[+v];if(q.type!=='multi')r.pick=[k];
 else if(r.pick.includes(k))r.pick=r.pick.filter(x=>x!==k);
 else if(r.pick.length<2)r.pick.push(k);
 else return notify(t('Deselect one first.','请先取消一个选项。'));
 r.feedback=false;break}
 case 'flip':if(!solved(r))r.pick.reverse();r.feedback=false;break;
 case 'submit':{
 if(solved(r))return;
 const pick=(r.board?r.board.slots:r.pick).slice();
 if(pick.includes(null)||pick.length!==answers(q).length)return;
 r.attempts.push({a:pick,ok:correct(q,pick)});r.feedback=true;choice=null;break}
 case 'previous':case 'forward':case 'review':
 choice=null;
 if(a==='review'){reporting=false;qz.pos=+v}
 else if(a==='forward'&&qz.pos===12)reporting=true;
 else qz.pos+=a==='previous'?-1:1;
 window.scrollTo(0,0);break;
 case 'showanswer':
 if(!r.attempts.length&&mode==='student')return;
 return dialog(t('Show the full answer?','查看完整答案？'),'<p>'+t('This task will be marked assisted and cannot earn correction points.','本题将标记为已看答案，之后答对也不补订正分。')+'</p>'+row(btn('close',t('Cancel','取消'))+btn('assist',t('Show answer','查看答案'),'primary')));
 case 'assist':modal.close();if(!solved(r))r.assisted=true;break;
 case 'form':return dialog(t('Challenge settings','挑战设置'),'<p>'+t('Changing forms starts a new session and clears this record on this device.','更换试卷会清除本机当前记录，开始新一轮。')+'</p>'+row(btn('restart:A','A '+t('Form','卷'))+btn('restart:B','B '+t('Form','卷'))+btn('restart:random',t('Clear record','清除记录'))));
 case 'restart':return dialog(t('Clear this record?','清除当前记录？'),'<p>'+t('Export your report first if needed. This cannot be undone.','如有需要请先导出报告。清除后无法恢复。')+'</p>'+row(btn('close',t('Cancel','取消'))+btn('confirmclear:'+v,t('Clear and restart','清除并重新开始'),'primary')));
 case 'confirmclear':modal.close();choice=null;reporting=false;
 if(mode==='teacher')qz=demo=newQuiz(v);
 else {corrupt=false;volatile=false;qz=student=newQuiz(v)}break;
 case 'report':reporting=true;break;
 case 'resume':reporting=false;break;
 case 'mistakes':{
 const ids=qz.ids.map((id,i)=>[qz.records[id],i]).filter(([r])=>r.attempts.length&&!first(r));
 return dialog(t('Review mistakes','回顾错题'),row(ids.map(([r,i])=>btn('jump:'+i,(i+1)+' · '+(r.assisted?t('Assisted','已看答案'):solved(r)?t('Corrected','已订正'):t('Retry','再试')))).join('')||t('No mistakes yet.','暂无错题。')))}
 case 'jump':modal.close();return quizAct('review',v);
 case 'print':return window.print();
 case 'image':return exportPNG();
 }
 saveQuiz();render()
}
function lines(){
 const out=[],add=(a,b,style='')=>out.push([plain(a,b),style]);
 add('My food chain report','我的食物链报告','title');
 add((mode==='teacher'?'Demo · ':'')+(complete()?'Complete':'In progress'),(mode==='teacher'?'演示 · ':'')+(complete()?'已完成':'未完成'),'sub');
 out.push([[qz.nick,qz.date,plain('Form '+qz.form,qz.form+' 卷'),countDone()+' / 13'].filter(Boolean).join('  ·  '),'']);
 if(countDone()){
 add('First '+total(first)+' / 100    Corrected '+total(earned)+' / 100','初答 '+total(first)+' / 100    订正 '+total(earned)+' / 100','sub');
 stages.forEach(([en,zh],i)=>{
 const score='    '+total(first,i+1)+' → '+total(earned,i+1)+' / '+[20,25,25,30][i];
 add(en+score,zh+score)
 })
 }
 add('Attempts & review','尝试次数与回顾','sub');
 qz.ids.forEach((id,i)=>{
 const q=task(id),r=record(q),n=r.attempts.length;
 const status=r.assisted?['Assisted','已看答案']:first(r)?['Correct','正确']:solved(r)?['Corrected','已订正']:n?['Retry','待订正']:['Pending','未作答'];
 add((i+1)+'. '+id+'   × '+n+'   '+status[0],status[1],'item');
 if(n&&!first(r)){
 add(q.prompt.en,q.prompt.zh);
 const response=(h)=>plain(answerText(q,h.a,'en'),answerText(q,h.a,'zh'));
 out.push([plain('First','初答')+'   '+response(r.attempts[0]),'']);
 if(n>1)out.push([plain('Latest','最近一次')+'   '+response(r.attempts.at(-1)),'']);
 if(solved(r)||r.assisted){
 out.push([plain('Answer','答案')+'   '+plain(answerText(q,answers(q),'en'),answerText(q,answers(q),'zh')),'']);
 add(q.explanation.en,q.explanation.zh)
 }else add('Try again or reveal the answer to see the explanation.','订正答对或主动查看答案后显示解释。')
 }
 });
 return out
}
function reportHTML(){
 return '<div class="reportTools">'+row(btn('resume',icon('left')+t('Resume','返回答题'))+btn('mistakes',t('Review mistakes','回顾错题'))+
 btn('print',t('Print or save PDF','打印或存为 PDF'))+btn('image',t('Save image','保存图片'),'primary')+
 '<label>'+plain('Nickname (optional)','昵称（选填）')+' <input id="nick" maxlength="48" value="'+esc(qz.nick)+'"></label>')+'</div>'+
 '<article id="paper">'+paper()+'</article>'
}
function paper(){return lines().map(([s,cls])=>'<div class="'+cls+'">'+esc(s)+'</div>').join('')}
document.addEventListener('input',e=>{if(e.target.id==='nick'){qz.nick=e.target.value;saveQuiz();$('#paper').innerHTML=paper()}});
function exportPNG(){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 const rows=[];let y=62;
 for(const [line,style] of lines()){
 const size=style==='title'?39:style==='sub'?30:23;
 ctx.font=(style?'bold ':'')+size+'px sans-serif';let part='';
 const push=()=>{rows.push([part,y,ctx.font]);y+=size+11;part=''};
 if(style)y+=14;
 for(const token of line.match(/[A-Za-z0-9.]{1,48}|./gu)||[]){
 if(ctx.measureText(part+token).width>1260)push();part+=token
 }push()
 }
 canvas.width=1360;canvas.height=y+32;ctx.fillStyle='#faf9f3';ctx.fillRect(0,0,1360,canvas.height);ctx.fillStyle='#143f35';
 for(const [s,top,font] of rows){ctx.font=font;ctx.fillText(s,50,top)}
 try{
 const src=canvas.toDataURL(),a=document.createElement('a');a.href=src;a.download='G516-'+qz.form+'-'+qz.date+'.png';
 dialog(t('Save or long-press the image','可长按图片保存'),'<img style="width:100%" src="'+src+'">','wide');
 if('download'in a)a.click()
 }catch{notify(t('Print or take a screenshot instead.','可打印或截屏保存。'))}
}
