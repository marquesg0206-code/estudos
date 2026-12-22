/* Voo de Foco • etapa 1. Dados de aeroportos médios e grandes:
   https://ourairports.com/data/ (domínio público). */
(()=>{
'use strict';
const airports=[["REC","Recife",-8.12747,-34.922961],["JPA","João Pessoa",-7.148691,-34.950554],["MCZ","Maceió",-9.512559,-35.791839],["CPV","Campina Grande",-7.269662,-35.896057],["NAT","Natal",-5.769822,-35.36661],["AJU","Aracaju",-10.98394,-37.072873],["PNZ","Petrolina",-9.362422,-40.569098],["FOR","Fortaleza",-3.776177,-38.533197],["SSA","Salvador",-12.908611,-38.322498],["SDU","Rio de Janeiro",-22.910397,-43.16282],["GRU","São Paulo",-23.431274,-46.469954],["BSB","Brasília",-15.869167,-47.920834],["GIG","Rio de Janeiro",-22.809999,-43.250557],["CNF","Belo Horizonte",-19.63571,-43.966928],["POA","Porto Alegre",-29.993984,-51.167482],["BEL","Belém",-1.379279,-48.476207],["THE","Teresina",-5.06025,-42.823712],["BPS","Porto Seguro",-16.438426,-39.080584],["IOS","Ilhéus",-14.815929,-39.033458],["MAB","Marabá",-5.36859,-49.138],["PLU","Belo Horizonte",-19.85074,-43.950316],["CGR","Campo Grande",-20.469998,-54.673988],["CWB","Curitiba",-25.5285,-49.1758],["FLN","Florianópolis",-27.670279,-48.552502],["VIX","Vitória",-20.258,-40.285],["MAO","Manaus",-3.03861,-60.049702],["SLZ","São Luís",-2.586386,-44.235008],["PVH","Porto Velho",-8.708491,-63.902338],["GYN","Goiânia",-16.632,-49.220699],["IGU","Foz do Iguaçu",-25.594167,-54.489444],["VCP","Campinas",-23.007404,-47.134502],["IMP","Imperatriz",-5.53129,-47.459999],["PMW","Palmas",-10.2915,-48.356998],["BVB","Boa Vista",2.84615,-60.690648],["STM","Santarém",-2.422423,-54.79306],["LDB","Londrina",-23.334375,-51.128365],["NCE","Nice",43.658401,7.21587],["LIN","Milão",45.445099,9.27674],["LIS","Lisboa",38.7813,-9.13592],["EZE","Buenos Aires",-34.8222,-58.5358],["MVD","Montevidéu",-34.835647,-56.026497],["SCL","Santiago",-33.390252,-70.794697],["MCP","Macapá",0.050664,-51.072201],["BZC","Cabo Frio",-22.770881,-41.96308],["UDI","Uberlândia",-18.883579,-48.225936]];
const ports=new Map(airports.map(([code,city,lat,lon])=>[code,{code,city,lat,lon}]));
const MIN=60000, pad=n=>String(n).padStart(2,'0');
function day(t){
 const d=new Date(t);
 return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
}
function routes(from){
 const a=ports.get(from),rad=Math.PI/180;
 return [...ports.values()].filter(b=>b!==a).map(b=>{
   const h=Math.sin((a.lat-b.lat)*rad/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((a.lon-b.lon)*rad/2)**2;
   const km=12742*Math.asin(Math.sqrt(Math.min(1,h)));
   return {...b,km:Math.round(km),minutes:5*Math.round((15+km*60/800)/5)};
 }).sort((a,b)=>a.km-b.km);
}
// Pauses are half-open intervals. A null end represents a paused flight.
function elapsed(f,now){
 return Math.max(0,Math.min(f.minutes*MIN,(f.end??now)-f.start-f.pauses.reduce((s,[a,b])=>s+((b??now)-a),0)));
}
function finish(f,now){
 const ms=elapsed(f,now),end=f.start+ms+f.pauses.reduce((s,[a,b])=>s+((b??now)-a),0);
 return {...f,end,pauses:f.pauses.map(([a,b])=>[a,b??end]),focused:ms,status:ms>=f.minutes*MIN?'completed':'emergency'};
}
function records(f){
 const {id,start,end,subj,topic,focused,questions,correct}=f;
 const title='Voo '+f.from+' → '+f.to+(topic?' · '+topic:'');
 const days=new Map(),pauses=f.pauses.map(p=>p.slice());
 let left=focused,cursor=start;
 for(const [stop,resume] of [...pauses,[end,end]]){
   for(let t=cursor;t<stop&&left>0;){
     const midnight=new Date(t);midnight.setHours(24,0,0,0);
     const dt=Math.min(left,stop-t,midnight.getTime()-t);
     days.set(day(t),(days.get(day(t))||0)+dt);
     t+=dt;left-=dt;
   }
   cursor=resume;
 }
 if(left!==0||!days.size)throw Error('Confira o tempo focado.');
 const logs=Array.from(days,([date,ms],i)=>({id:id+'-'+date,date,subj,topic:title,auto:true,min:ms/MIN,
   q:i===days.size-1?questions:0,err:i===days.size-1?questions-correct:0}));
 const session={id,t0:start,t1:end,date:day(start),subj,topic:title,kind:'flight',plan:f.minutes*60,
   sec:focused/1000,studyPauses:pauses,done:f.status==='completed',flight:{...f,focusedMinutes:focused/MIN}};
 return {logs,session};
}
if(typeof module!=='undefined'&&module.exports){module.exports={routes,elapsed,finish,records,airports};return;}
const app=window.__estudos, state=()=>app.state(), $=(s,r=document)=>r.querySelector(s);
const root=$('#page'),KEY='estudos.flight.active.v1',MAIN='estudos_soldado_pe_v1',BACKUP='estudos.flight.backup.v1';
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const button=(action,title,primary=false)=>'<button type="button" class="btn '+(primary?'':'ghost')+'" data-vf="'+action+'">'+title+'</button>';
const fmt=ms=>{let n=Math.ceil(ms/1000);return pad(Math.floor(n/60))+':'+pad(n%60)};
const city=k=>ports.get(k)?.city||k;
function lastPort(){
 const last=(state().sess||[]).filter(s=>s.flight?.status==='completed').sort((a,b)=>b.t1-a.t1)[0];
 return ports.has(last?.flight.to)?last.flight.to:'REC';
}
function read(){
 const f=JSON.parse(localStorage.getItem(KEY)||'null');
 if(f&&state().sess?.some(s=>s.id===f.id)){localStorage.removeItem(KEY);return null;}
 return f;
}
let flight=read(),from=lastPort(),minutes=25,choice,screen='route',subj=state().timer?.subj||'LP',topic='',timer;
const dialog=document.createElement('dialog');dialog.id='vf';dialog.setAttribute('aria-label','Voo de Foco');document.body.append(dialog);
function persist(next){
 const stored=read();
 if((stored?.id||null)!==(flight?.id||null)||stored?.revision!==flight?.revision)throw Error('O voo mudou em outra janela. Recarregue para continuar.');
 next.revision=(next.revision||0)+1;
 localStorage.setItem(KEY,JSON.stringify(next));flight=next;
}
function message(error){const el=$('#vf-error');if(el)el.textContent=error.message||'Não foi possível salvar. Seu voo continua disponível.';}
function render(view,body,back=false){
 screen=view;clearInterval(timer);
 dialog.innerHTML='<div class="vf-wrap"><header>'+(back?button('back','‹'):'')+'<span>✈　Voo de Foco</span>'+button('close','Fechar')+'</header>'+body+'<div id="vf-error" role="alert"></div></div>';
 if(!dialog.open)dialog.showModal();
}
function route(){
 if(flight)return resumePrompt();
 const list=routes(from),suggested=list.filter(d=>d.minutes===minutes);
 const options=minutes? (suggested.length?suggested:list.slice().sort((a,b)=>Math.abs(a.minutes-minutes)-Math.abs(b.minutes-minutes)).slice(0,3)):list;
 render('route','<p>Partida</p><h2>'+from+' · '+city(from)+'</h2>'+(from!=='REC'?button('home','Voltar para casa · REC'):'')+
 '<p>Tempo de foco</p><div class="vf-times">'+[25,35,50,60,90,120,0].map(m=>'<button data-min="'+m+'" aria-pressed="'+(m===minutes)+'">'+(m?m+' min':'Livre')+'</button>').join('')+'</div>'+
 (!minutes?'<label>Minutos livres<input id="vf-custom" type="number" min="1" max="1440" value="45"></label>':'')+
 '<p>'+(minutes&&!suggested.length?'Rotas mais próximas · seu foco continua em '+minutes+' min':'Escolha o destino · duração estimada')+'</p><div class="vf-list">'+
 options.map(d=>'<button data-to="'+d.code+'"><b>'+d.code+'</b><span>'+d.city+'</span><small>'+d.km+' km · '+d.minutes+' min</small></button>').join('')+'</div><small>Dados de aeroportos · OurAirports</small>');
}
function itinerary(f){return '<div class="vf-route"><strong>'+f.from+'</strong><span>— ✈ —</span><strong>'+f.to+'</strong></div><p>'+city(f.from)+' → '+city(f.to)+' · '+f.km+' km · '+f.minutes+' min</p>';}
function setup(){
 const subjects=window.PLAN.SUBJECTS;
 render('setup',itinerary(choice)+'<label>Matéria<select id="vf-sub">'+subjects.map(s=>'<option value="'+esc(s.k)+'" '+(subj===s.k?'selected':'')+'>'+esc(s.name)+'</option>').join('')+'</select></label>'+
 '<label>Conteúdo opcional<input id="vf-topic" maxlength="200" value="'+esc(topic)+'" placeholder="O que você vai estudar?"></label><p>O tempo só começa quando você clicar em IR.</p>'+button('go','IR',true),true);
}
function start(){
 if(state().timer?.active)throw Error('Encerre a sessão em andamento antes de decolar.');
 subj=$('#vf-sub').value;topic=$('#vf-topic').value.trim();
 const subject=$('#vf-sub').selectedOptions[0]?.textContent;
 if(!subj)throw Error('Selecione uma matéria.');
 persist({...choice,id:'vf-'+crypto.randomUUID(),start:Date.now(),status:'flying',subj,subject,topic,seat:null,pauses:[]});
 active();
}
function resumePrompt(){
 if(!flight)return route();
 if(flight.end)return summary();
 if(elapsed(flight,Date.now())>=flight.minutes*MIN)return land();
 render('resume',itinerary(flight)+'<h2>Retomar seu voo?</h2><p>'+esc(flight.subject)+' · '+fmt(elapsed(flight,Date.now()))+' de foco</p>'+button('resume','Retomar voo',true)+button('emergency','Encerrar antes do destino')+button('later','Decidir depois'));
}
function active(){
 const paused=flight.status==='paused';
 render('flying',itinerary(flight)+'<h2>'+esc(flight.subject)+'</h2><p>'+esc(flight.topic)+'</p><div class="vf-time"></div><progress max="'+(flight.minutes*MIN)+'"></progress><p id="vf-info"></p>'+
 button('toggle',paused?'Continuar':'Pausar',true)+button('emergency','Encerrar voo'));
 timer=setInterval(tick,500);tick();
}
function tick(){
 if(!flight||flight.end||screen!=='flying'||!dialog.open)return;
 const ms=elapsed(flight,Date.now()),total=flight.minutes*MIN;
 if(ms>=total){try{land()}catch(e){clearInterval(timer);message(e)}return;}
 if(document.hidden)return;
 $('.vf-time',dialog).textContent=fmt(total-ms);
 $('progress',dialog).value=ms;
 $('#vf-info').textContent=(flight.status==='paused'?'Pausado':'Em voo')+' · '+Math.ceil(flight.km*(1-ms/total))+' km restantes';
}
function toggle(){
 const now=Date.now();
 if(elapsed(flight,now)>=flight.minutes*MIN)return land();
 const pauses=flight.pauses.map(p=>p.slice()),paused=flight.status==='paused';
 if(paused)pauses.at(-1)[1]=now;else pauses.push([now,null]);
 persist({...flight,status:paused?'flying':'paused',pauses});active();
}
function land(){
 const result=finish(flight,Date.now());
 if(!result.focused)throw Error('Aguarde o início da contagem.');
 persist(result);summary();
}

function summary(){
 const f=flight;
 render('summary',itinerary(f)+'<h2>'+(f.status==='completed'?'Bem-vindo a '+city(f.to):'Pouso de emergência')+'</h2>'+
 '<p>'+esc(f.subject)+' · '+f.pauses.length+' pausa(s)</p><form id="vf-save"><label>Tempo focado (minutos:segundos)<input name="duration" value="'+fmt(f.focused)+'" required></label>'+
 '<small>Confira o tempo se o computador ficou suspenso. Reduzir a duração registra um pouso antecipado.</small>'+
 '<div class="vf-fields"><label>Questões<input type="number" name="questions" min="0" max="99999"></label><label>Acertos<input type="number" name="correct" min="0" max="99999"></label></div>'+
 '<label>Anotação<input name="note" maxlength="1000"></label><button class="btn" type="submit">Salvar voo</button></form>');
 const form=$('#vf-save');
 for(const [name,value] of Object.entries(f.draft||{}))if(form.elements.namedItem(name))form.elements.namedItem(name).value=value;
 form.oninput=()=>{
   try{persist({...flight,draft:Object.fromEntries(new FormData(form))})}catch(e){message(e)}
 };
}
function save(form){
 const fields=new FormData(form),match=/^(\d{1,4}):([0-5]\d)$/.exec(fields.get('duration').trim());
 const focused=match?(+match[1]*60+ +match[2])*1000:0,questions=Number(fields.get('questions')),correct=Number(fields.get('correct'));
 if(!focused||focused>Math.ceil(flight.focused/1000)*1000)throw Error('Use minutos:segundos, até '+fmt(flight.focused)+'.');
 if(correct>questions)throw Error('Os acertos não podem ultrapassar o total de questões.');
 const ms=Math.min(focused,flight.focused);
 const f={...flight,focused:ms,questions,correct,note:fields.get('note').trim(),status:ms===flight.minutes*MIN?'completed':'emergency'};
 if(ms<flight.focused){
   let remaining=ms,t=f.start;
   const pauses=[];
   for(const [a,b] of f.pauses){
     if(remaining<=a-t)break;
     remaining-=a-t;t=b;pauses.push([a,b]);
   }
   pauses.push([t+remaining,f.end]);f.pauses=pauses;
 }
 delete f.draft;
 f.travelled=Math.round(f.km*ms/(f.minutes*MIN));
 const {session,logs}=records(f),s=state(),raw=localStorage.getItem(MAIN),disk=JSON.parse(raw||'{}');
 if(disk.sess?.some(x=>x.id===f.id)||s.sess?.some(x=>x.id===f.id)||read()?.revision!==flight.revision)
   throw Error('Voo já salvo ou alterado. Recarregue o app.');
 if(s.timer?.active||disk.timer?.active)throw Error('Há outra sessão ativa. Encerre-a antes de salvar.');
 if(raw&&['logs','sess','cards','topics','ans'].some(k=>JSON.stringify(disk[k]||[])!==JSON.stringify(s[k]||[])))
   throw Error('Os registros mudaram em outra janela. Reabra o app para recuperar o voo.');
 const next={...s,sess:[...(s.sess||[]),session],logs:[...s.logs,...logs]};
 if(!localStorage.getItem(BACKUP))localStorage.setItem(BACKUP,raw||JSON.stringify(s));
 localStorage.setItem(MAIN,JSON.stringify(next));
 s.sess=next.sess;s.logs=next.logs;
 localStorage.removeItem(KEY);flight=null;from=lastPort();
 app.render();window.__ach?.();
 const days=new Set(s.logs.filter(l=>l.min>0).map(l=>l.date));
 let streak=0;for(let d=day(f.end);days.has(d);d=window.PLAN.addDays(d,-1))streak++;
 render('saved','<p>Registrado em Foco · Sessões</p><h2>Voo salvo</h2><p>'+fmt(ms)+' de foco · '+f.travelled+' km · sequência de '+streak+' dia(s)</p>'+
 '<p>Que tal uma pausa de '+(ms>=50*MIN?10:5)+' minutos?</p>'+button('next','Próximo voo · '+from,true)+button('close','Encerrar'));
}
function close(){clearInterval(timer);dialog.close();mount();}
function leave(){
 if(screen==='flying'){
   if(elapsed(flight,Date.now())>=flight.minutes*MIN)return land();
   render('exit','<h2>Encerrar antes do destino?</h2><p>O tempo estudado poderá ser salvo. O destino não contará como visitado.</p>'+button('land','Pousar agora',true)+button('continue','Voltar ao voo'),true);
 }else close();
}
dialog.addEventListener('cancel',e=>{e.preventDefault();leave()});
dialog.addEventListener('submit',e=>{
 e.preventDefault();try{save(e.target)}catch(err){message(err)}
});
dialog.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 try{
   if(b.dataset.min!==undefined){minutes=+b.dataset.min;route();return;}
   if(b.dataset.to){
     const d=routes(from).find(x=>x.code===b.dataset.to),duration=minutes||Number($('#vf-custom').value);
     if(!Number.isInteger(duration)||duration<1||duration>1440)throw Error('Escolha entre 1 e 1440 minutos.');
     choice={from,to:d.code,minutes:duration,km:d.km};setup();return;
   }
   switch(b.dataset.vf){
     case 'home':from='REC';route();break;
     case 'next':topic='';route();break;
     case 'go':start();break;
     case 'resume':case 'continue':active();break;
     case 'toggle':toggle();break;
     case 'land':land();break;
     case 'back':if(screen==='exit')active();else route();break;
     case 'emergency':if(screen==='resume')screen='flying';leave();break;
     case 'later':close();break;
     case 'close':leave();break;
   }
 }catch(err){message(err)}
});
dialog.addEventListener('keydown',e=>{
 if(screen!=='flying'||e.repeat)return;
 if(e.code==='Space'){e.preventDefault();try{toggle()}catch(err){message(err)}}
 if(e.key.toLowerCase()==='f'){
   if(document.fullscreenElement)document.exitFullscreen().catch(message);
   else dialog.parentNode.requestFullscreen?.().catch(message);
 }
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
function mount(){
 const anchor=$('[data-pt=timer][data-v=cron]',root);
 if(!anchor)return;
 if(!$('#vf-launch',root)){
   const b=document.createElement('button');b.id='vf-launch';b.type='button';b.title='Voo de Foco';
   b.onclick=()=>{flight=read();from=lastPort();flight?resumePrompt():route()};
   anchor.after(b);
 }
 $('#vf-launch').textContent=flight?'✈ Retomar voo':'✈ Voo de Foco';
 $('#vf-launch').disabled=!!state().timer?.active;
 $('#vf-launch').title=state().timer?.active?'Encerre a sessão atual antes de decolar.':'Voo de Foco';
 for(const el of root.querySelectorAll('.fo-sess .muted')){
   if(/^Livre.* · Voo [A-Z]{3} → [A-Z]{3}/.test(el.textContent))el.textContent=el.textContent.replace(/^Livre.*? · Voo /,'Voo de Foco · ');
 }
}
document.addEventListener('click',e=>{
 if(flight&&e.target.closest('[data-t=start],[data-hn=start]')){
   e.preventDefault();e.stopImmediatePropagation();resumePrompt();
 }
},true);
window.addEventListener('storage',e=>{
 if(e.key===KEY){flight=read();close();}
});
new MutationObserver(mount).observe(root,{childList:true});
mount();if(flight&&!state().timer?.active)resumePrompt();
})();
