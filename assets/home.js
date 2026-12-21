/* Início — reuse the planner's status control and Foco's session actions. */
(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s), app=window.__estudos, plan=window.PLAN;
const page=$('#page'), html=document.documentElement;
if(!app || !page || !plan)return;
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pad=n=>String(n).padStart(2,'0');
const date=()=>{const d=new Date();return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')};
const short=d=>d.slice(8)+'/'+d.slice(5,7);
const subject=k=>plan.SUBJECTS.find(s=>s.k===k)?.name||k;
const clockKey='estudos.home.clock';
let chosen,day,shown,dialog,clockOn=true;
try{clockOn=localStorage.getItem(clockKey)!=='0'}catch{}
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
function queue(){
 const f=app.fc(),used=f.rev[day]||{},end=new Date().setHours(24,0,0,0);
 let fresh=0,reviews=0,learning=0;
 for(const c of f.cards){
   if(c.st===0)fresh++;
   else if(c.st===2){if(c.due<end)reviews++;}
   else if(c.due<=Date.now())learning++;
 }
 return learning+Math.min(fresh,Math.max(0,f.cfg.nw-(used.nw||0)))+Math.min(reviews,Math.max(0,f.cfg.rv-(used.rv||0)));
}
function progress(){
 const s=app.state(),goal=s.plus?.goal||{h:10,q:100},monday=plan.addDays(day,-((new Date().getDay()+6)%7));
 let minutes=0,q=0,today=0;
 for(const l of s.logs)if(l.date>=monday&&l.date<=day){
   if(l.date===day)today+=Number(l.min)||0;else minutes+=Number(l.min)||0;
   q+=Number(l.q)||0;
 }
 today=window.StudyStages?.ms/60000||today;
 const planned=s.cards.reduce((n,c)=>n+(c.date===day&&!c.event?Number(c.min)||0:0),0);
 const target=planned||Math.round(goal.h*60/7),hours=(minutes+today)/60;
 const hm=n=>Math.floor(n/60)+'h'+pad(Math.floor(n%60));
 const meter=(name,text,v,max)=>'<div><div><b>'+name+'</b><span>'+text+'</span></div><progress aria-label="'+name+'" max="'+Math.max(1,max)+'" value="'+Math.min(max,v)+'"></progress></div>';
 return meter(planned?'Hoje':'Hoje · estimativa',hm(today)+' de '+hm(target),today,target)+meter('Semana',hours.toFixed(1).replace('.',',')+' de '+goal.h+' h · '+q+' de '+goal.q+' questões',hours,goal.h);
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
 const rest=list.filter(c=>c!==shown),reviews=due(s),late=reviews.filter(r=>r.due<day).length;
 const sim=all.find(c=>c.date>=day&&c.subj==='SIM'&&/simulado/i.test(c.title));
 const reason=ongoing?'Sessão em andamento':!current?'Plano em dia':current.date===day?'Hoje':current.date<day?'Pendente · '+short(current.date):'Próximo ciclo · '+short(current.date);
 const tile=(type,name,info,label,attrs)=>'<button class="panel w hn-tile" '+attrs+'><span>'+icon(type)+name+'</span><strong>'+info+'</strong>'+(label?'<small>'+label+icon('arrow')+'</small>':'')+'</button>';
 const check=(c,label)=>'<label><input type="checkbox" data-c="status" value="done" data-id="'+esc(c.id)+'">'+label+'</label>';
 const picker=ongoing?'<button class="btn ghost" data-a="nav" data-p="timer">Abrir Foco</button>':'<button class="btn ghost" data-hn="choose">Escolher outro conteúdo</button>';
 const block=document.createElement('div');block.id='hn';
 block.innerHTML='<section class="panel w hn-main"><div class="hn-heading"><span>'+icon('book')+'Estudar agora</span><span>'+reason+'</span></div>'+
 '<div class="hn-task" aria-live="polite">'+(task?'<div class="hn-sub">'+esc(subject(task.subj))+(task.min?' <span>'+icon('time')+Number(task.min)+' min</span>':'')+'</div><h2 title="'+esc(task.title)+'">'+esc(task.title)+'</h2>':'<h2>Planejamento concluído</h2>')+
 '<div class="hn-actions">'+(task?'<button class="btn" '+(m.active?'data-t="open"':'data-hn="start"')+'>'+icon('play')+(m.active?(ongoing?'Retomar foco':'Voltar à sessão ativa'):'Começar')+'</button>':'<button class="btn" data-a="nav" data-p="timer">Abrir Foco</button>')+picker+
 (shown?check(shown,'Concluir tópico'):'')+'</div></div>'+
 (rest.length?'<div class="hn-next"><div class="hn-heading"><b>A seguir hoje</b><button data-a="nav" data-p="plan">Ver plano'+(rest.length>4?' (+'+(rest.length-4)+')':'')+icon('arrow')+'</button></div>'+
 rest.slice(0,4).map(c=>check(c,'<b>'+esc(subject(c.subj))+'</b><span title="'+esc(c.title)+'">'+esc(c.title)+'</span><small>'+Number(c.min||0)+' min</small>')).join('')+'</div>':'')+'</section>'+
 '<div class="hn-tiles">'+tile('review','Revisões',late+(late===1?' atrasada':' atrasadas')+' · '+(reviews.length-late)+' para hoje','Revisar agora','data-hn="review"')+
 tile('cards','Flashcards',queue()+' na fila','Abrir Cards','data-a="nav" data-p="cards"')+
 '<div class="hn-duo">'+tile('quiz','Questões e simulado',sim?'Simulado · '+short(sim.date):'Sem simulado agendado','','data-a="nav" data-p="sim"')+'<button class="hn-qs" data-a="nav" data-p="qs">Meta de '+(s.plus?.goal?.q??100)+' questões na semana'+icon('arrow')+'</button></div></div>'+
 '<div class="panel w hn-progress">'+progress()+'</div>';
 const welcome=document.createElement('section');
 welcome.className='panel w hn-welcome';
 welcome.innerHTML='<button data-pf="open" aria-label="Editar perfil"><span class="hn-avatar"></span><span class="hn-person"><small>Bem-vindo,</small><span class="hn-sign"><b>'+esc(s.name||'Gabriel')+'</b><small><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16 16 4l4 4L8 20l-5 1zM14 6l4 4"/></svg>editar</small></span></span></button><time id="hn-clock"><b></b><span></span></time>';
 $('.hn-avatar',welcome).replaceChildren(...Array.from($('#avchip').childNodes,n=>n.cloneNode(true)));
 block.prepend(welcome);
 page.replaceChildren(block);
 $('#hn-hi').textContent=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
 updateClock();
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
page.addEventListener('click',e=>{
 const b=e.target.closest('[data-hn]');if(!b)return;
 if(b.dataset.hn!=='start'){openList(b.dataset.hn);return;}
 const s=app.state(),c=shown;
 if(!c||app.foco.T().active)return;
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
function sync(){
 const p=app.state().ui.page;
 html.classList.toggle('hn-home',p==='home');
 if(p==='home'&&!$('#hn'))render();
 if(p==='ind')activity();
}
function updateClock(){
 const time=$('#hn-clock'),now=new Date();
 time.hidden=!clockOn;
 if(!clockOn)return;
 const hm=pad(now.getHours())+':'+pad(now.getMinutes());
 if(time.firstChild.textContent!==hm)time.firstChild.textContent=hm;
 time.lastChild.textContent=':'+pad(now.getSeconds());
}
function update(){
 if(!$('#hn')||document.hidden)return;
 if(day!==date())render();
 updateClock();
 if(app.foco.T().running&&new Date().getSeconds()%10===0)$('.hn-progress').innerHTML=progress();
}
$('.top').insertAdjacentHTML('afterbegin','<div id="hn-hi"></div>');
new MutationObserver(sync).observe(page,{childList:true});
new MutationObserver(()=>{
 const sw=$('#ap-motion');
 if(!sw||$('#hn-toggle'))return;
 sw.insertAdjacentHTML('afterend','<button type="button" id="hn-toggle" class="ap-sw" role="switch" aria-checked="'+clockOn+'"><span class="t">Mostrar relógio na Início<small>Preferência deste dispositivo</small></span><i></i></button>');
 $('#hn-toggle').onclick=e=>{
   clockOn=!clockOn;try{localStorage.setItem(clockKey,clockOn?'1':'0')}catch{}
   e.currentTarget.setAttribute('aria-checked',clockOn);update();
 };
}).observe(document.body,{childList:true});
sync();update();setInterval(update,1000);
})();
