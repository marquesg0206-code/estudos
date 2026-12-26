/* Início — reuse the planner's status control and Foco's session actions. */
window.createAstraHome=function(app){
'use strict';
const $=(s,r=document)=>r.querySelector(s), plan=window.PLAN;
const page=$('#page'), html=document.documentElement;
if(!app || !page || !plan)return;
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pad=n=>String(n).padStart(2,'0');
const date=()=>{const d=new Date();return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')};
const short=d=>d.slice(8)+'/'+d.slice(5,7);
const subject=k=>plan.SUBJECTS.find(s=>s.k===k)?.name||k;
let chosen,day,shown,dialog;
const icons={
 play:'M7 4 20 12 7 20Z', arrow:'M5 12h14m-6-6 6 6-6 6',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 review:'M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 1',
 cards:'M3 9h18v12H3zM5 6h14M8 3h8',
 quiz:'M8 5H5v16h14V5h-3M9 3h6v4H9zM9 14l2 2 4-5',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>';
function pending(s){return s.cards.filter(c=>!c.event&&c.status!=='done').sort((a,b)=>a.date.localeCompare(b.date)||a.order-b.order||String(a.id).localeCompare(String(b.id)))}
function due(s){return (s.plus?.rv||[]).filter(r=>!r.done&&r.due<=day).sort((a,b)=>a.due.localeCompare(b.due))}
const air=()=>html.dataset.family==='voonoturno';
const jet='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M29 16q0-2-5-2h-5L11 2H8l4 12-7 1-3-4H1l1 5-1 5h1l3-4 7 1-4 12h3l8-12h5q5 0 5-2Z"/></svg>';
const net='<svg class="vn-world" viewBox="0 0 620 280" aria-hidden="true"><defs><pattern id="vn-dot" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.4"/></pattern></defs><path fill="url(#vn-dot)" d="M8 57 49 37 88 40 99 24 160 41 150 62 174 73 149 93 126 118 131 131 112 119 98 122 102 141 128 151 109 151 78 126 57 82 36 68 21 82 16 68ZM155 30 213 9 242 18 219 52 189 64 185 40ZM124 151 158 141 179 157 218 171 207 199 189 207 174 240 163 251 168 264 151 255 148 217 135 195 112 170ZM266 69 292 39 317 53 347 40 404 31 421 21 447 36 511 33 547 51 529 62 499 58 477 89 491 103 470 141 451 132 444 145 458 157 435 151 417 120 396 128 382 151 369 122 346 107 359 131 334 140 323 114 289 100 279 109 259 100 268 84 289 83 297 68 289 57 276 77ZM268 106 304 110 326 143 352 144 336 162 334 187 318 204 303 207 291 173 292 157 264 158 247 138ZM471 189 500 179 506 165 527 183 537 206 519 223 503 211 474 217ZM524 146 555 156 570 171 542 165ZM490 104 508 81 505 96ZM559 235 577 215 581 219 566 240Z"/><path d="M12 210Q233 -76 503 112M151 199Q319 6 559 210" fill="none" stroke="currentColor" stroke-dasharray="4 5"/></svg>';
const bars='<svg aria-hidden="true" viewBox="0 0 150 34" preserveAspectRatio="none">'+Array.from({length:55},(_,i)=>'<rect x="'+(i*2.75)+'" width="'+[2,1,.7,2.3,1.5,2,1][(i*i+3*i)%7]+'" height="34"/>').join('')+'</svg>';
let lastBoard=new Map(),slotDay,slotStart;
const duration=n=>pad(Math.floor(n/60))+':'+pad(Math.floor(n%60));
const flightTime=n=>pad(Math.floor(n/60)%24)+':'+pad(n%60);
const daysBetween=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/86400000);
function numbers(s){
 const studied=new Set(s.logs.filter(x=>+x.min>0).map(x=>x.date));
 const time=window.StudyStages?.ms/60000||s.logs.reduce((m,l)=>m+(l.date===day?+l.min||0:0),0);
 if(time>0)studied.add(day);
 const streak=EstudosAdaptive.streak([...studied],s.plus?.daysOff,day,plan.addDays).cur;
 const target=s.cards.reduce((n,c)=>n+(c.date===day&&!c.event?Number(c.min)||0:0),0)||Math.round((s.plus?.goal?.h??10)*60/7);
 const val=(title,n,unit,svg)=>'<article><div>'+svg+title+'</div><strong>'+n+'</strong><span>'+unit+'</span></article>';
 const left=Math.max(0,daysBetween(day,s.exam||plan.EXAM));
 return (app.isRest(day)?val('Descanso',duration(time),' registrados',icon('time')):val('Tempo hoje',duration(time),' / '+duration(target)+'<progress aria-label="Meta diária de estudo em minutos" max="'+Math.max(1,target)+'" value="'+Math.max(0,Math.min(time,target))+'"></progress>',icon('time')))+val('Sequência',streak,streak===1?' dia':' dias',icon('review'))+val('Até a prova',left,left===1?' dia':' dias',jet);
}
// Identidade estável entre ciclos, sem escrever no cronograma.
function syllabus(s){
 const groups=new Map(), cards=new Map();
 for(const c of s.cards){
   if(c.event||!c.topicId)continue;
   if(!cards.has(c.topicId))cards.set(c.topicId,[]);
   cards.get(c.topicId).push(c);
 }
 for(const t of s.topics){
   const list=cards.get(t.id);
   if(!list?.length)continue;
   const key=t.subj+'|'+String(t.title||'').normalize('NFC').trim().replace(/\s+/g,' ').toLocaleLowerCase('pt-BR');
   const item=groups.get(key)||{title:t.title,subj:t.subj,done:false,when:'9999'};
   for(const c of list)if(c.date<item.when)item.when=c.date;
   const core=list.filter(c=>/\(\d+\s*\/\s*\d+\)/.test(c.session||'')||!/(revisão|revisar|revisao)/i.test(c.session||''));
   const steps=new Map();
   for(const c of core.length?core:list){
     const stage=String(c.session||'').replace(/ciclo\s*\d+/ig,'').trim();
     steps.set(stage,steps.get(stage)||c.status==='done');
   }
   item.done=item.done||[...steps.values()].every(Boolean);
   groups.set(key,item);
 }
 return [...groups.values()].sort((a,b)=>a.when.localeCompare(b.when));
}
const percent=(v,n)=>n?Math.round(v*100/n):0;
function routePanel(s,elapsed){
 const items=syllabus(s),count=items.filter(t=>t.done).length,total=items.length;
 const pct=percent(count,total),delta=pct-Math.round(elapsed);
 const pace=!total?'Sem tópicos':delta>2?'Adiantado':delta< -2?'Atrasado':'No horário';
 const btn=document.createElement('section');
 btn.className='vn-route vn-content';
 btn.innerHTML='<header><h3><button type="button" aria-haspopup="dialog">Rota dos conteúdos '+icon('arrow')+'</button></h3><span>'+pct+'% · '+count+' de '+total+' tópicos</span></header>'+
 '<div class="vn-track"><i></i>'+Array.from({length:9},(_,i)=>'<b style="left:'+10*(i+1)+'%"></b>').join('')+'<em>'+jet+'</em></div><footer><strong>'+pace+'</strong><span>'+pct+'% visto · '+Math.round(elapsed)+'% do tempo</span></footer>';
 btn.classList.toggle('behind',pace==='Atrasado');
 btn.classList.toggle('at-origin',!pct);btn.querySelector('.vn-track').style.setProperty('--progress',pct+'%');
 btn.onclick=()=>showScales(items);return btn;
}
function showScales(items){
 const box=document.createElement('dialog');box.className='air-scales';box.setAttribute('aria-label','Rota dos conteúdos');
 const by=new Map();
 for(const t of items){if(!by.has(t.subj))by.set(t.subj,[]);by.get(t.subj).push(t)}
 box.innerHTML='<header><h2>Rota dos conteúdos</h2><button aria-label="Fechar">×</button></header><p>Âmbar indica uma escala visitada. O avião marca o próximo tópico de cada matéria.</p>'+
 ([...by].map(([k,list])=>{
   const next=list.find(x=>!x.done),done=list.filter(x=>x.done).length;
   return '<details '+(k===(shown?.subj||items[0]?.subj)?'open':'')+'><summary><b>'+esc(k)+'</b> '+esc(subject(k))+' <small>'+done+'/'+list.length+'</small></summary>'+
   list.map(t=>'<div tabindex="0" class="air-stop '+(t.done?'visited':next===t?'current':'')+'" title="'+esc(t.title)+'"><i>'+(next===t?jet:'')+'</i><span>'+esc(t.title)+'</span><small>'+(t.done?'Visitado':next===t?'Atual':'Pendente')+'</small></div>').join('')+'</details>';
 }).join('')||'<p>Adicione tópicos ao plano para começar.</p>');
 box.querySelector('button').onclick=()=>box.close();box.onclose=()=>box.remove();
 document.body.append(box);box.showModal();
}
let entered=false, boardingNow=false;
const reduced=()=>html.dataset.motion==='reduced'||html.classList.contains('vn-light')||matchMedia('(prefers-reduced-motion:reduce)').matches;
const positions=new Map();
function revealHome(block){
 if(!block?.isConnected||$('#astra-takeoff'))return;
 const first=!entered;
 entered=true;
 const cards=[...block.querySelectorAll(':scope > section,.vn-nums article')];
 cards.forEach((card,index)=>{
   const track=$('.vn-track',card),delay=first?index:0;
   card.style.setProperty('--order',delay);
   if(first&&!reduced())card.classList.add('arrival-card');
   if(!track)return;
   const key=card.classList.contains('vn-content')?'content':'exam';
   const pct=parseFloat(track.style.getPropertyValue('--progress')),from=positions.get(key)??0;
   positions.set(key,pct);
   if(reduced()||from===pct)return;
   track.style.setProperty('--from',from+'%');
   track.style.setProperty("--ratio",from/100);
   track.style.setProperty("--target",pct/100);
   track.classList.add('in-flight');
 });
}
window.addEventListener('astra-ready',()=>revealHome($('#hn.vn')),{once:true});
function boarding(block,s,task,ongoing,reason){
 const now=new Date(),minute=now.getHours()*60+now.getMinutes();
 if(slotDay!==day||slotStart<minute){slotDay=day;slotStart=Math.ceil(minute/5)*5}
 const today=s.cards.filter(c=>c.date===day&&!c.event).sort((a,b)=>a.order-b.order);
 const doneRow=$('.vn-stub input:checked');
 const completed=doneRow && s.cards.find(c=>c.id===doneRow.dataset.id && c.status==='done');
 const line=today.filter(c=>c.status==='done'||c!==shown);
 if(completed && !line.includes(completed))line.unshift(completed);
 if(task)line.splice(Math.max(0,line.findLastIndex(c=>c.status==='done')+1),0,{...task,depart:true});
 let start=slotStart;
 const next=new Map();
 const rows=line.map(c=>{
   const done=c.status==='done',status=done?'Concluído':c.depart?'Embarcando':'Previsto';
   const at=done?'—':flightTime(start);
   if(!done)start+=Number(c.min)||0;
   const changed=lastBoard.has(c.id)&&lastBoard.get(c.id)!==status;
   next.set(c.id,status);
   const label=changed&&!reduced()?[...status].map((ch,i)=>'<i style="--letter:'+i+'">'+ch+'</i>').join(''):status;
   const name=plan.SUBJECTS.find(x=>x.k===c.subj)?.short||subject(c.subj);
   return '<div class="vn-row"><time>'+at+'</time><span title="'+esc(c.title)+'">'+esc(name)+'</span><span>'+Number(c.min||0)+'m</span><b class="'+(changed?'vn-change ':'')+(done?(c===completed?'done just-done':'done'):c.depart?'now':'')+'">'+label+'</b></div>';
 }).join('');
 lastBoard=next;
 const exam=s.exam||plan.EXAM,span=Math.max(1,daysBetween(plan.START,exam)),pct=Math.max(0,Math.min(100,daysBetween(plan.START,day)*100/span));
 const rank=plan.SUBJECTS.findIndex(x=>x.k===task?.subj);
 const tone=rank>=0?rank%10:[...(task?.subj||'')].reduce((v,c)=>(31*v+c.charCodeAt(0))%10,0);
 const mono=(label,value)=>'<div><small>'+label+'</small><b>'+value+'</b></div>';
 const code=task?.subj||'OK';
 const active=app.foco.T().active,stats=numbers(s);
 const oldStub=doneRow?.closest('.vn-stub');
 const drop=oldStub?.cloneNode(true),rect=oldStub?.getBoundingClientRect();
 const action=active?'data-t="open"':task?'data-hn="start"':'data-a="nav" data-p="timer"';
 block.className='vn';block.innerHTML='<section class="vn-pass"><div class="vn-body">'+net+
 '<div class="vn-kicker">'+jet+' Cartão de embarque</div><div class="vn-dest"><span style="--chip:var(--seal-'+tone+')">'+icon('book')+esc(code)+'</span><h2>'+esc(task?subject(task.subj):'Plano em dia')+'</h2><p>'+esc(task?.title||'Nenhuma partida pendente.')+'</p></div>'+
 '<div class="vn-data">'+mono('Partida sugerida',ongoing?'Em curso':task?flightTime(slotStart):'—')+mono('Duração',task?.min?Number(task.min)+' min':'Livre')+'</div></div>'+
 '<div class="vn-stub"><div class="vn-tag">'+esc(reason)+'</div>'+bars+'<button class="vn-btn" '+action+'>'+jet+(active?'Retomar':task?'Embarcar':'Abrir Foco')+'</button>'+
 (shown?'<label><input type="checkbox" data-c="status" value="done" data-id="'+esc(shown.id)+'"> Concluir tópico</label>':'')+'</div></section>'+
 '<section class="vn-board"><header><h3>Partidas de hoje</h3><button data-a="nav" data-p="plan">Plano '+icon('arrow')+'</button></header><div class="vn-row vn-cols"><span>Hora</span><span>Matéria</span><span>Min</span><span>Status</span></div><div class="vn-rows">'+(rows||'<p>Sem partidas hoje. Céu limpo.</p>')+'</div><button class="vn-pick" data-hn="choose">Escolher outro conteúdo '+icon('arrow')+'</button></section>'+
 '<div class="vn-nums">'+stats+'</div><section class="vn-route"><header><h3>Rota até a prova</h3><span>'+Math.round(pct)+'%</span></header><div class="vn-track"><i></i>'+Array.from({length:Math.min(80,Math.floor((span-1)/7))},(_,i)=>'<b style="left:'+((i+1)*700/span)+'%"></b>').join('')+'<em>'+jet+'</em></div><footer><span>Início · '+short(plan.START)+'</span><span>Prova · '+short(exam)+'</span></footer></section>';
 $('.vn-nums',block).dataset.value=stats;
 const resting=app.isRest(day);
 const row=document.createElement('div');
 row.className='rest-actions';
 row.innerHTML='<button type="button" class="btn sm ghost" aria-pressed="'+resting+'">'+(resting?'Desfazer descanso':'Marcar descanso hoje')+'</button>';
 row.firstChild.onclick=()=>{app.toggleRest(day);render();$('#hn-hi .rest-link')?.focus({preventScroll:true});};
 if(resting && !ongoing){
   $('.vn-pass',block).remove();$('.vn-board',block).remove();
   row.insertAdjacentHTML('afterbegin','<div><h2>Hoje é dia de descanso</h2><p>Sua sequência está preservada. As atividades continuam no plano.</p></div>');
 }
 if(row.firstElementChild!==row.lastElementChild)block.prepend(row);
 block.append(routePanel(s,pct));
 const track=$('.vn-track',block);
 track.style.setProperty('--progress',pct+'%');

 try{html.classList.toggle('vn-light',!!JSON.parse(localStorage.getItem(window.StudyProfiles.key('estudos.flight.cabin.v1')))?.light)}catch{}
 page.replaceChildren(block);
 revealHome(block);
 const badge=$('.vn-row .just-done',block);
 if(badge){
   const list=$('.vn-rows',block);
   const bottom=badge.parentElement.getBoundingClientRect().bottom-list.getBoundingClientRect().bottom;
   if(bottom>0)list.scrollTop+=bottom;
 }
 if(drop&&rect&&html.dataset.motion!=='reduced'&&!html.classList.contains('vn-light')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
   drop.inert=true;drop.setAttribute('aria-hidden','true');
   drop.style.cssText='position:fixed;pointer-events:none;z-index:3;left:'+rect.left+'px;top:'+rect.top+'px;width:'+rect.width+'px;height:'+rect.height+'px';
   block.append(drop);drop.animate([{transform:'none',opacity:1},{transform:'translateY(64px) rotate(6deg)',opacity:0}],{duration:parseFloat(getComputedStyle(html).getPropertyValue('--motion-long')),easing:getComputedStyle(html).getPropertyValue('--motion-in')}).onfinish=()=>drop.remove();
 }
 const hi=$('#hn-hi');
 hi.textContent='Olá, '+(s.name||'Estudante');
 if(!s.name || s.name==='Estudante'){
   hi.textContent='';
   const edit=document.createElement('button');
   edit.className='btn sm ghost';edit.dataset.pf='open';edit.textContent='Configurar perfil';
   hi.append(edit);
 }
 const rest=row.querySelector('button');
 rest.className='rest-link';
 rest.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M20 15a9 9 0 0 1-11-11A9 9 0 1 0 20 15Z"/></svg>');
 const link=document.createElement('span');
 link.className='rest-actions';
 link.append(rest);hi.append(link);
}
function render(){
 const s=app.state(),today=date();
 if(day!==today)chosen=null;
 day=today;
 const all=pending(s),list=all.filter(c=>c.date===day);
 const current=all.find(c=>c.id===chosen)||list[0]||all[0];
 const m=app.foco.T();
 shown=m.active?(list.find(c=>c.subj===m.subj&&c.title===m.topic)||all.find(c=>c.subj===m.subj&&c.title===m.topic)):current;
 const ongoing=m.active&&(!current||shown||!s.cards.some(c=>c.status==='done'&&c.subj===m.subj&&c.title===m.topic));
 if(!ongoing)shown=current;
 const task=ongoing?{subj:m.subj,title:m.topic||'Sessão de estudo',min:shown?.min||m.goal}:current;
 const reason=ongoing?'Sessão em andamento':!current?'Plano em dia':current.date===day?'Hoje':current.date<day?'Pendente · '+short(current.date):'Próximo ciclo · '+short(current.date);
 const block=document.createElement('div');block.id='hn';
 if(air())return boarding(block,s,task,ongoing,reason);
}
function openList(mode){
 const s=app.state(),review=mode==='review',list=review?due(s):pending(s);
 dialog=document.createElement('dialog');dialog.className='hn-dialog';
 dialog.innerHTML='<header><b>'+(review?'Revisões pendentes':'Escolher conteúdo')+'</b><button aria-label="Fechar" autofocus>×</button></header>'+
 (review?'':'<input type="search" placeholder="Buscar matéria ou tópico" aria-label="Buscar matéria ou tópico">')+
 '<div class="hn-list"></div><button class="btn ghost" data-a="nav" data-p="'+(review?'plus':'plan')+'">'+(review?'Metas e revisão':'Abrir planejamento')+'</button>';
 function fill(filter=''){
   $('.hn-list',dialog).innerHTML=list.map((r,i)=>{
     const info=subject(r.subj)+' · '+short(review?r.due:r.date);
     if(filter&&!(info+' '+r.title).toLowerCase().includes(filter))return '';
     const text='<span>'+esc(r.title)+'<small>'+esc(info)+'</small></span>';
     return review?'<label><input type="checkbox" data-x="rvdone" data-id="'+esc(r.id)+'">'+text+'</label>':'<button data-pick="'+i+'">'+text+'</button>';
   }).join('')||'<p>'+(review?'Nenhuma revisão pendente.':'Nenhum tópico pendente encontrado.')+'</p>';
 }
 fill();document.body.append(dialog);
 $('header button',dialog).onclick=()=>dialog.close();
 dialog.onclose=e=>e.target.remove();
 dialog.onclick=e=>{
   const b=e.target.closest('[data-pick]');
   if(b){chosen=list[+b.dataset.pick].id;dialog.close();render();$('[data-hn=start]')?.focus();}
   if(e.target.closest('[data-a]'))dialog.close();
   if(e.target.matches('[data-x]')){
     e.target.parentNode.hidden=true;
     if(!$('.hn-list label:not([hidden])',dialog))$('.hn-list',dialog).innerHTML='<p>Nenhuma revisão pendente.</p>';
   }
 };
 if(!review)$('input',dialog).oninput=e=>fill(e.target.value.trim().toLowerCase());
 dialog.showModal();
}
page.addEventListener('click',async e=>{
 const b=e.target.closest('[data-hn]');if(!b)return;
 if(b.dataset.hn!=='start'){openList(b.dataset.hn);return;}
 const s=app.state(),c=shown;
 if(!c||app.foco.T().active)return;
 if(boardingNow)return;
 if(!reduced()){
   boardingNow=true;
   const stub=b.closest('.vn-stub');
   stub.classList.add('departing');
   const tear=stub.getAnimations().find(a=>a.animationName==='astra-tear');
   try{await tear?.finished} catch{return}
   finally{boardingNow=false;stub.classList.remove('departing')}
   if(!b.isConnected||shown!==c||app.foco.T().active||app.state()!==s)return;
 }
 if(s.ui.editLog){
   // Keep an in-progress log edit intact. Delegate directly to the native start handler.
   const fields=document.createElement('div');fields.hidden=true;
   fields.innerHTML='<input id="z-subjsel"><input id="z-topic"><button data-t="start"></button>';
   page.append(fields);$('#z-subjsel').value=c.subj;$('#z-topic').value=c.title;
   $('[data-t=start]',fields).click();fields.remove();
   if(!app.foco.T().open)queueMicrotask(()=>$('#hn [data-t=open]')?.click());
   return;
 }
 (s.ui.tabs??={}).timer='cron';
 $('#nav [data-p=timer]').click();
 const sel=$('#z-subjsel');
 if(!sel)return;
 sel.value=c.subj;
 if(sel.value!==c.subj)return;
 $('#z-topic').value=c.title;
 $('[data-t=start]',page).click();
});

function activity(){
 if($('#hn-activity'))return;
 const s=app.state();
 const rec=s.logs.map(l=>[l.date,subject(l.subj),Math.round(l.min||0)+' min','timer']);
 for(const r of s.sim?.list||[])rec.push([r.date,'Simulado',r.status==='done'?'Concluído':'Em andamento','sim']);
 for(const r of s.red?.list||[])rec.push([r.date,r.red?.theme||'Redação',r.red?.comp?'Corrigida':'Redação','red']);
 const a=document.createElement('section');a.id='hn-activity';a.className='panel w';
 a.innerHTML='<h3>Atividade recente</h3>'+(rec.reverse().sort((a,b)=>String(b[0]).localeCompare(String(a[0]))).slice(0,5).map(([d,n,t,p])=>'<button data-a="nav" data-p="'+p+'">'+esc(n)+'<small>'+esc(t)+' · '+short(d||'')+'</small></button>').join('')||'<p>Suas atividades aparecerão aqui.</p>');
 page.append(a);
}
function update(){
 if(!$('#hn')||document.hidden)return;
 if(day!==date())render();
 if(air()){if(slotStart<new Date().getHours()*60+new Date().getMinutes()&&!$('#hn :focus')){render();return}if(new Date().getSeconds()%10===0&&$('.vn-nums')){const el=$('.vn-nums'),v=numbers(app.state());if(el.dataset.value!==v){el.dataset.value=v;el.innerHTML=v}}return}
}
const asleep=new IntersectionObserver(entries=>{for(const e of entries)e.target.classList.toggle('air-asleep',!e.isIntersecting)});
function observeAnimations(){
 asleep.disconnect();
 for(const el of document.querySelectorAll('.air-window,.as-scene,.fo-scene,.fo-ringw,.ac-ic,.fo-env,.vn-track'))asleep.observe(el)
}
new MutationObserver(observeAnimations).observe(document.querySelector('#focus'),{childList:true});
new MutationObserver(observeAnimations).observe(page,{childList:true});
$('.top').insertAdjacentHTML('afterbegin','<div id="hn-hi"></div>');
new MutationObserver(()=>{if(app.state().ui.page==='ind')activity()}).observe(page,{childList:true});
observeAnimations();
setInterval(update,1000);
return render;
};
