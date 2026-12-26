/* Voo de Foco • etapa 5. Dados de aeroportos médios e grandes:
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
const root=$('#page'),KEY=window.StudyProfiles.key('estudos.flight.active.v1'),MAIN=window.StudyProfiles.key('estudos_soldado_pe_v1'),BACKUP=window.StudyProfiles.key('estudos.flight.backup.v1');
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const button=(action,title,primary=false)=>'<button type="button" class="btn '+(primary?'':'ghost')+'" data-vf="'+action+'">'+title+'</button>';
const fmt=ms=>{let n=Math.ceil(ms/1000);return pad(Math.floor(n/60))+':'+pad(n%60)};
const city=k=>ports.get(k)?.city||k;
function lastPort(){
 const last=(state().sess||[]).filter(s=>s.flight?.status==='completed').sort((a,b)=>b.t1-a.t1)[0];
 return ports.has(last?.flight.to)?last.flight.to:'JPA';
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
function message(error){if(error.name==='QuotaExceededError')error=Error('Espaço local insuficiente. Exporte um backup do ASTRA antes de continuar.');const el=$('#vf-error');if(el)el.textContent=error.message||'Não foi possível salvar. Seu voo continua disponível.';}
const mapURL=new URL('flight-map.js',document.currentScript?.src||new URL('assets/flight.js',document.baseURI));
let journalLines=[],atlas,loader,hideTimer,lastSecond,hoverPort;
function mapView(){
 if(!dialog.open)return;
 if(!window.createFlightMap){
   if(loader)return;
   loader=document.createElement('script');loader.src=mapURL.href;
   loader.onload=()=>{if(window.createFlightMap)mapView()};
   loader.onerror=()=>{loader.remove();loader=null};document.head.append(loader);return;
 }
 const f=screen==='route'?{from,to:hoverPort}:flight||choice||{from};
 try{
   if(!atlas){
     const root=document.createElement('div');root.className='vf-atlas';dialog.prepend(root);
     atlas=window.createFlightMap(root,ports,reduce,!!prefs.light);
   }
   atlas.show(f,screen,screen==='flying'?elapsed(f,Date.now()):0);
   if(screen==='journal')atlas.book(journalLines);
 }catch{atlas?.destroy();atlas=null;$('.vf-atlas')?.remove()}
}
function reveal(){
 if(screen!=='flying')return;
 clearTimeout(hideTimer);dialog.classList.remove('vf-idle');
 if(flight.status==='flying')hideTimer=setTimeout(()=>dialog.classList.add('vf-idle'),4000);
}
for(const type of ['pointermove','pointerdown','focusin','keydown'])dialog.addEventListener(type,reveal);
for(const type of ['pointerover','focusin'])dialog.addEventListener(type,e=>{
 if(screen!=='route')return;
 const to=e.target.closest('[data-to]')?.dataset.to;
 if(to&&hoverPort!==to){hoverPort=to;mapView()}
});
function render(view,body,back=false){
 clearTimeout(departure);departure=null;anchor=null;
 dialog.classList.remove('vf-depart');dialog.classList.toggle('vf-cabin',view==='cabin');
 dialog.classList.toggle('vf-still',reduce());
 dialog.classList.remove('vf-dim');
 dialog.classList.toggle('vf-boarding',view==='pass'||view==='setup');
 dialog.classList.toggle('vf-closed',view==='setup');
 screen=view;clearInterval(timer);
 dialog.dataset.page=view;clearTimeout(hideTimer);dialog.classList.remove('vf-idle');hoverPort=null;
 let wrap=$('.vf-wrap',dialog);if(!wrap){wrap=document.createElement('div');wrap.className='vf-wrap';dialog.append(wrap)}
 wrap.innerHTML='<header>'+(back?button('back','‹'):'')+'<span>✈　Voo de Foco</span>'+button('close','Fechar')+'</header>'+body+'<div id="vf-error" role="alert"></div>';
 if(!dialog.open)dialog.showModal();
 const backBtn=$('[data-vf=back]',dialog);if(backBtn)backBtn.setAttribute('aria-label','Voltar');
 dialog.scrollTop=0;wrap.scrollTop=0;mapView();
}
let audio,noise;
function hush(){
 if(noise){noise.stop();noise.disconnect();noise=null}
}
function sound(cue){
 hush();
 if(prefs.muted)return;
 try{
   if(!audio&&(!cue&&screen!=='flying'))return;
   if(!audio)audio=new AudioContext();
   if(audio.state==='suspended')audio.resume().catch(()=>{});
   const start=audio.currentTime;
   if(cue){
     for(const [i,hz] of (cue==='land'?[784,523]:[523,784]).entries()){
       const tone=audio.createOscillator(),vol=audio.createGain(),t=start+i*.19;
       tone.frequency.value=hz;vol.gain.setValueAtTime(0,t);
       vol.gain.linearRampToValueAtTime(.065,t+.025);vol.gain.exponentialRampToValueAtTime(.0001,t+.76);
       tone.connect(vol).connect(audio.destination);tone.start(t);tone.stop(t+.8);
     }
   }
   if(screen!=='flying'||flight?.status!=='flying'||cue==='land')return;
   const buf=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate),data=buf.getChannelData(0);
   let level=0;
   for(let i=0;i<data.length;i++){
     level=.975*level+.025*(Math.random()*2-1);
     data[i]=level*Math.min(1,i/500,(data.length-i)/500);
   }
   noise=audio.createBufferSource();noise.buffer=buf;noise.loop=true;
   const gain=audio.createGain();gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(.21,start+1.2);
   noise.connect(gain).connect(audio.destination);noise.start();
 }catch{hush()}
}
function stopAudio(){hush();audio?.close().catch(()=>{});audio=null}
function audioButton(){return '<button class="btn ghost" data-vf="sound" type="button">'+(prefs.muted?'Som desligado':'Som ligado')+'</button>'}
function journal(){
 const flights=(state().sess||[]).filter(s=>s.kind==='flight'&&ports.has(s.flight?.from)&&ports.has(s.flight?.to)).map(s=>s.flight).sort((a,b)=>b.start-a.start);
 const done=flights.filter(f=>f.status==='completed');
 const visited=new Set(done.flatMap(f=>[f.from,f.to]));
 const km=flights.reduce((sum,f)=>sum+(Number(f.travelled) || (f.status==='completed'?f.km:0)),0);
 const lines=new Map();
 for(const f of flights){
   const key=f.from+f.to;
   const ratio=f.status==='completed'?1:Math.min(.999,Math.max(0,f.focused/(f.minutes*MIN)));
   if(!lines.has(key)||lines.get(key).ratio<ratio)lines.set(key,{from:f.from,to:f.to,ratio});
 }
 const stat=(n,label)=>'<div><b>'+n.toLocaleString('pt-BR')+'</b><small>'+label+'</small></div>';
 render('journal','<h2>Diário de bordo</h2><div class="vf-stats">'+stat(done.length,'Pousos')+stat(km,'km voados')+stat(visited.size,'Aeroportos')+'</div>'+
 '<div class="vf-bookmap" aria-label="Rotas voadas" role="img"></div>'+
 (flights.length?'<small>Tracejado indica trecho interrompido · Natural Earth</small>':'<p>Seu primeiro voo aparecerá aqui depois de salvo.</p>')+
 '<div class="vf-history"></div>',true);
 const list=$('.vf-history');let limit=0;
 function more(){
   list.querySelector('button')?.remove();
   for(const f of flights.slice(limit,limit+24)){
     const item=document.createElement('details');
     item.innerHTML='<summary><b>'+f.from+' → '+f.to+'</b><span>'+fmt(f.focused)+'</span><small>'+new Date(f.start).toLocaleDateString('pt-BR')+' · '+esc(f.subject)+(f.status==='completed'?'':' · Interrompido')+'</small></summary>'+
       '<p>'+city(f.from)+' → '+city(f.to)+' · '+(f.travelled??f.km)+' km · '+esc(f.seat||'')+'</p><p>'+esc(f.topic)+' · '+(f.pauses?.length||0)+' pausa(s)</p>'+(f.note?'<p>'+esc(f.note)+'</p>':'');
     list.append(item);
   }
   limit+=24;
   if(limit<flights.length){
     const b=document.createElement('button');b.textContent='Mostrar mais';b.onclick=more;list.append(b);
   }
 }
 more();journalLines=[...lines.values()];atlas?.book(journalLines);
}
function route(){
 if(flight)return resumePrompt();
 const list=routes(from),suggested=list.filter(d=>d.minutes===minutes);
 const options=minutes? (suggested.length?suggested:list.slice().sort((a,b)=>Math.abs(a.minutes-minutes)-Math.abs(b.minutes-minutes)).slice(0,3)):list;
 render('route','<div class="vf-options">'+button('journal','Diário de bordo')+audioButton()+button('light',prefs.light?'Modo leve ligado':'Modo leve')+'</div><p>Partida</p><h2>'+from+' · '+city(from)+'</h2>'+(from!=='JPA'?button('home','Voltar para casa · JPA'):'')+
 '<p>Tempo de foco</p><div class="vf-times">'+[25,35,50,60,90,120,0].map(m=>'<button data-min="'+m+'" aria-pressed="'+(m===minutes)+'">'+(m?m+' min':'Livre')+'</button>').join('')+'</div>'+
 (!minutes?'<label>Minutos livres<input id="vf-custom" type="number" min="1" max="1440" value="45"></label>':'')+
 '<p>'+(minutes&&!suggested.length?'Rotas mais próximas · seu foco continua em '+minutes+' min':'Escolha o destino · duração estimada')+'</p><div class="vf-list">'+
 options.map(d=>'<button data-to="'+d.code+'"><b>'+d.code+'</b><span>'+d.city+'</span><small>'+d.km+' km · '+d.minutes+' min</small></button>').join('')+'</div><small>Dados de aeroportos · OurAirports</small>');
}
function itinerary(f){return (f.seat?'<small>Assento '+esc(f.seat)+'</small>':'')+'<div class="vf-route"><strong>'+f.from+'</strong><span>— ✈ —</span><strong>'+f.to+'</strong></div><p>'+city(f.from)+' → '+city(f.to)+' · '+f.km+' km · '+f.minutes+' min</p>';}
const colors=['#f8d883','#b9c9ff','#f1b5cc','#b3e5bc','#9ee6dc','#d3b9fb','#ffbf9b','#a6dcfa','#f8c7b7','#c7da91','#b9b9fc','#f7d2eb'];
const symbols=[
 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 'M3 9l9-6 9 6H3M5 12v6m7-6v6m7-6v6M2 21h20',
 'M12 3v18m-5 0h10M4 6h16M6 6l-4 9h8L6 6m12 0-4 9h8l-4-9',
 'M5 4h14v16H5zM9 8h6m-6 4h6m-6 4h4',
 'M12 2l9 4v6q-2 7-9 10-7-3-9-10V6zM8 12l3 3 5-6',
 'M5 4l14 16M19 4 5 20M4 7h4M6 5v4m10 9h5',
 'M3 4h18v13H3zM8 21h8m-4-4v4',
 'M4 18V8l8-5 8 5v10l-8 4-8-4zM4 8l8 5 8-5m-8 5v9',
 'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
 'M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v6l3 2',
 'M4 6l2 2 4-5m3 4h8M4 16l2 2 4-5m3 4h8',
 'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z'
];
const glyph=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+symbols[i%12]+'"/></svg>';
const preferences=window.StudyProfiles.key('estudos.flight.cabin.v1');
let prefs={blur:false,extra:[]};
try{Object.assign(prefs,JSON.parse(localStorage.getItem(preferences))||{})}catch{}
function storePrefs(){try{localStorage.setItem(preferences,JSON.stringify(prefs))}catch{message(Error('Preferência disponível só nesta sessão.'))}}
function reduce(){return prefs.light||matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.dataset.motion==='reduced'}
let selected,anchor,scrollTop=0,items=[],departure;
function cabin(){
 const row=(n,seat)=>'<div class="vf-row">'+seat('A')+seat('C')+'<span>'+n+'</span>'+seat('D')+seat('F')+'</div>';
 let seats=row('',c=>'<b>'+c+'</b>');
 for(let i=1;i<=30;i++){
   const num=pad(i);
   seats+=row(num,c=>'<button type="button" data-seat="'+num+c+'" aria-haspopup="dialog" aria-label="Assento '+num+c+'" aria-pressed="false"></button>');
 }
 render('cabin','<div class="vf-deck"><div class="vf-hull"><div class="vf-nose"><svg viewBox="0 0 210 70" aria-hidden="true"><path d="M7 62Q32 12 99 7V38Q48 39 7 62M203 62Q178 12 111 7V38Q162 39 203 62"/></svg></div>'+seats+'</div></div>'+
 '<div class="vf-tools"><label><input id="vf-blur" type="checkbox" '+(prefs.blur?'checked':'')+'> Suavizar rolagem</label></div>'+
 '<footer hidden><span></span>'+button('confirm','Confirmar',true)+'</footer>',true);
 const header=$('header span',dialog);
 header.textContent=choice.from+'  ✈  '+choice.to+'  ·  '+choice.minutes+' min';
 const deck=$('.vf-deck',dialog),blur=$('#vf-blur');
 blur.disabled=reduce();blur.onchange=()=>{prefs.blur=blur.checked;storePrefs()};
 deck.scrollTop=scrollTop;
 let last=scrollTop,time=performance.now(),idle;
 deck.onscroll=()=>{
   const now=performance.now();
   if(anchor&&Math.abs(deck.scrollTop-Number(anchor.dataset.openY))>6)hidePop(false);
   if(blur.checked&&!reduce()&&Math.abs(deck.scrollTop-last)>Math.max(26,(now-time)*1.6)){
     deck.classList.add('vf-fast');clearTimeout(idle);idle=setTimeout(()=>deck.classList.remove('vf-fast'),100);
   }
   last=deck.scrollTop;time=now;
 };
 if(selected)paintSeat();
}
function hidePop(restore=true){
 $('.vf-pop',dialog)?.remove();
 if(anchor){anchor.removeAttribute('aria-expanded');if(restore)anchor.focus({preventScroll:true});}
 anchor=null;
}
function paintSeat(){
 const prev=$('[data-seat][aria-pressed=true]',dialog);
 if(prev){prev.replaceChildren();prev.setAttribute('aria-pressed','false');prev.setAttribute('aria-label','Assento '+prev.dataset.seat)}
 const b=$('[data-seat="'+selected.seat+'"]',dialog);
 b.style.setProperty('--chip',colors[selected.i%12]);b.innerHTML=glyph(selected.i);
 b.setAttribute('aria-pressed','true');b.setAttribute('aria-label','Assento '+selected.seat+', '+selected.name);
 $('footer span',dialog).textContent=selected.seat+' · '+selected.name;
 $('footer',dialog).hidden=false;
}
function placePop(){
 const pop=$('.vf-pop',dialog);
 if(!anchor||!pop)return;
 const a=anchor.getBoundingClientRect(),h=pop.offsetHeight;
 const x=Math.max(10,Math.min(innerWidth-pop.offsetWidth-10,a.left+a.width/2-pop.offsetWidth/2));
 const y=Math.max(8,Math.min(innerHeight-h-8,a.bottom+h+14<=innerHeight?a.bottom+8:a.top-h-8));
 pop.style.left=x+'px';pop.style.top=y+'px';pop.style.transformOrigin=(a.left+a.width/2-x)+'px '+(y>a.top?'top':'bottom');
}
window.addEventListener('resize',placePop);
function openPop(b){
 hidePop(false);anchor=b;b.dataset.openY=$('.vf-deck',dialog).scrollTop;b.setAttribute('aria-expanded','true');
 const subjects=window.PLAN.SUBJECTS.filter(s=>s.k!=='SIM'&&s.k!=='RED');
 items=subjects.map((s,i)=>({key:s.k,name:s.name,label:s.short||s.name,i:i%8}));
 items.push({key:'SIM',name:'Revisão',i:9},{key:'SIM',name:'Questões',i:10},{key:'RED',name:'Redação',i:8});
 for(const x of prefs.extra)if(window.PLAN.SUBJECTS.some(s=>s.k===x.key))items.push({...x,i:11});
 const pop=document.createElement('section');pop.className='vf-pop';pop.setAttribute('role','dialog');pop.setAttribute('aria-label','Escolher matéria');
 pop.innerHTML='<button data-vf="dismiss" aria-label="Fechar matérias">×</button><small>Assento · '+b.dataset.seat+'</small><h3>No que você vai focar?</h3><div class="vf-chips">'+
 items.map((s,i)=>'<button data-chip="'+i+'" style="--chip:'+colors[s.i]+'" title="'+esc(s.name)+'">'+glyph(s.i)+esc(s.label||s.name)+'</button>').join('')+
 '<button data-vf="add" aria-label="Criar outro foco">＋</button></div>';
 dialog.append(pop);placePop();$('[data-chip]',pop).focus({preventScroll:true});
}
function custom(){
 const pop=$('.vf-pop',dialog);
 $('.vf-chips',pop).innerHTML='<label>Novo foco<input id="vf-name" maxlength="38" placeholder="Ex.: Leitura"></label><label>Registrar na matéria<select id="vf-link">'+window.PLAN.SUBJECTS.map(s=>'<option value="'+esc(s.k)+'">'+esc(s.name)+'</option>').join('')+'</select></label>'+button('create','Criar e selecionar',true);
 placePop();$('#vf-name').focus();
}
function selectItem(item){
 selected={...item,seat:anchor.dataset.seat};
 hidePop();paintSeat();
}
function confirmCabin(){
 if(!selected||departure)return;
 scrollTop=$('.vf-deck').scrollTop;
 hidePop(false);dialog.classList.add('vf-depart');
 departure=setTimeout(()=>{
   departure=null;
   if(screen==='cabin'&&dialog.open)pass();
 },reduce()?0:520);
}
// Cartão e canhoto são transitórios. Somente IR cria a sessão.
function barcode(){
 let d='',seed=173;
 for(let y=0;y<14;y++){
   d+='M0 '+y+'h6v1H0zM8 '+y+'h2v1H8zM247 '+y+'h2v1h-2zM251 '+y+'h5v1h-5z';
   for(let x=12;x<245;x++){
     seed=(seed*16807)%2147483647;
     if(seed%2)d+='M'+x+' '+y+'h1v1h-1z';
   }
 }
 return '<svg aria-hidden="true" viewBox="0 0 256 14" preserveAspectRatio="none" shape-rendering="crispEdges"><path fill="currentColor" d="'+d+'"/></svg>';
}
function paperSound(){
 if(prefs.muted)return;
 try{
   const ctx=new AudioContext(),buf=ctx.createBuffer(1,Math.round(ctx.sampleRate*.24),ctx.sampleRate),a=buf.getChannelData(0);
   for(let i=0;i<a.length;i++){
     const t=i/a.length;
     a[i]=(Math.random()*2-1)*.12*Math.sin(Math.PI*t)*(.6+.4*Math.sin(t*85+t*t*90));
   }
   const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
   filter.type='bandpass';filter.frequency.value=2700;src.buffer=buf;
   src.connect(filter).connect(ctx.destination);src.onended=()=>ctx.close();src.start();
 }catch{/* Áudio opcional */}
}
function pass(mode='print'){
 const {from:a,to:b,km,minutes:m}=choice;
 const station=k=>'<div><strong>'+k+'</strong>'+city(k)+'</div>';
 const data=(key,v)=>'<div><small>'+key+'</small>'+v+'</div>';
 render('pass','<div class="vf-sky" aria-hidden="true"></div>'+
 '<div class="vf-frame"><div class="vf-path" aria-hidden="true"><b>✈ '+a+'</b><i></i><b>✈ '+b+'</b></div>'+
 '<div class="vf-printer"><article class="vf-ticket" aria-label="Cartão de embarque">'+
 '<div class="vf-paper"><div class="vf-codes">'+station(a)+'<div><span>✈</span>'+m+'m</div>'+station(b)+'</div>'+
 '<div class="vf-facts">'+data('Assento',selected.seat)+data('Distância',km+' km')+data('Embarque','Agora')+data('Data',day(Date.now()).replaceAll('-','/'))+'</div>'+
 '<div class="vf-course">'+esc(selected.name)+'</div></div>'+
 '<div class="vf-stub">'+barcode()+'</div><button type="button" class="vf-rip" aria-label="Destacar canhoto com Enter" hidden></button></article></div>'+
 '<div class="vf-action" aria-live="polite"></div></div>',true);
 const frame=$('.vf-frame'),ticket=$('.vf-ticket'),rip=$('.vf-rip'),action=$('.vf-action');
 const mute=document.createElement('button');
 mute.className='vf-mute';mute.type='button';
 const label=()=>{mute.textContent=prefs.muted?'Som desligado':'Som ligado'};
 label();mute.onclick=()=>{prefs.muted=!prefs.muted;label();storePrefs()};
 $('#vf header span').replaceWith(mute);
 const show=(key,name)=>{action.innerHTML=button(key,name,true);action.firstChild.focus({preventScroll:true})};
 const ready=()=>{if(ticket.isConnected&&screen==='pass')show('check','Fazer check-in')};
 if(mode==='print'&&!reduce()){
   frame.classList.add('vf-print');ticket.onanimationend=e=>{if(e.animationName==='vf-feed')ready()};
   setTimeout(()=>{if(!action.firstChild)ready()},2900);
 }else if(mode==='stub')checkIn();
 else if(mode==='torn'){checkIn();detach(false)}
 else ready();
}
function checkIn(){
 screen='stub';
 dialog.classList.add('vf-dim');
 $('.vf-frame').classList.remove('vf-print');
 const rip=$('.vf-rip'),ticket=$('.vf-ticket');
 $('.vf-action').innerHTML='<p>Arraste o círculo para a direita<br>ou pressione Enter para destacar.</p>';
 rip.hidden=false;rip.focus({preventScroll:true});
 let pointer=null,progress=0;
 function track(e){
   if(e.pointerId!==pointer)return;
   const r=ticket.getBoundingClientRect();
   progress=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
   ticket.style.setProperty('--cut',progress*100+'%');
   ticket.style.setProperty('--offset',28*progress+'px');
   ticket.style.setProperty('--tilt',-8*progress+'deg');
   if(progress>=.85){pointer=null;detach(true)}
 }
 rip.onpointerdown=e=>{
   if(pointer!==null||e.button!==0||e.clientX>ticket.getBoundingClientRect().left+46)return;
   pointer=e.pointerId;rip.setPointerCapture(pointer);ticket.classList.add('vf-pulling');track(e);
 };
 rip.onpointermove=track;
 rip.onpointerup=e=>{track(e);if(pointer===e.pointerId)reset(e)};
 function reset(e){
   if(e.pointerId!==pointer)return;
   pointer=null;ticket.classList.remove('vf-pulling');ticket.style.removeProperty('--cut');ticket.style.removeProperty('--offset');ticket.style.removeProperty('--tilt');
 }
 rip.onlostpointercapture=rip.onpointercancel=reset;
 rip.onclick=e=>{if(e.detail===0)detach(true)};
}
function detach(animate){
 if(screen!=='stub')return;
 screen='torn';
 const ticket=$('.vf-ticket'),stub=$('.vf-stub'),action=$('.vf-action');
 $('.vf-rip').hidden=true;action.textContent='';
 const origin=getComputedStyle(stub).transform;
 ticket.classList.remove('vf-pulling');ticket.classList.add('vf-torn');
 const done=()=>{
   if(!ticket.isConnected||screen!=='torn')return;
   action.innerHTML=button('board','Embarcar',true);action.firstChild.focus({preventScroll:true});
 };
 if(animate)paperSound();
 if(!animate||reduce())done();
 else{
   const start=origin;
   stub.animate([{transform:start},{transform:'translateY(68px) rotate(-6deg)',offset:.62},{transform:'translateY(56px) rotate(-2deg)',offset:.83},{transform:'translateY(60px) rotate(-3deg)'}],{duration:parseFloat(getComputedStyle(stub).getPropertyValue('--motion-long'))||680,easing:getComputedStyle(stub).getPropertyValue('--motion-in').trim()||'ease-out'}).onfinish=done;
 }
}
function setup(){
 render('setup','<div class="vf-sky"></div><div class="vf-doors"><div class="vf-ready"><span aria-hidden="true">✈</span><h2>Portas da cabine fechadas,<br>Pronto para decolar.</h2>'+
 '<small>'+choice.from+' → '+choice.to+' · '+choice.minutes+' min · Assento '+selected.seat+'</small><p>'+esc(selected.name)+'</p>'+
 '<label>Conteúdo opcional<input id="vf-topic" maxlength="200" value="'+esc(topic)+'" placeholder="O que você vai estudar?"></label></div>'+button('go','IR',true)+'</div>',true);
}
function start(){
 if(state().timer?.active)throw Error('Encerre a sessão em andamento antes de decolar.');
 subj=selected.key;topic=$('#vf-topic').value.trim();
 const subject=selected.name;
 const detail=[subject,topic].filter(Boolean).join(' · ');
 persist({...choice,id:'vf-'+crypto.randomUUID(),start:Date.now(),status:'flying',subj,subject,topic:detail,seat:selected.seat,pauses:[]});
 active('takeoff');
}
dialog.addEventListener('pointerdown',e=>{
 if(anchor&&!e.target.closest('.vf-pop,[data-seat]'))hidePop(false);
});
function resumePrompt(){
 if(!flight)return route();
 if(flight.end)return summary();
 if(elapsed(flight,Date.now())>=flight.minutes*MIN)return land();
 render('resume',itinerary(flight)+'<h2>Retomar seu voo?</h2><p>'+esc(flight.subject)+' · '+fmt(elapsed(flight,Date.now()))+' de foco</p>'+button('resume','Retomar voo',true)+button('emergency','Encerrar antes do destino')+button('later','Decidir depois'));
}
function active(cue){
 const paused=flight.status==='paused';
 const control=(key,title,icon)=>'<button type="button" data-vf="'+key+'" aria-label="'+title+'" title="'+title+'">'+icon+'</button>';
 render('flying','<div class="vf-tools-air">'+control('toggle',paused?'Continuar':'Pausar',paused?'▶':'Ⅱ')+control('center','Centralizar no avião','◎')+'</div>'+
 '<div class="vf-stop">' +control('emergency','Encerrar voo','×')+audioButton()+'</div>'+
 '<section class="vf-hud"><div class="vf-leg">'+flight.from+'　✈　'+flight.to+'　·　'+(flight.seat||'')+'</div><div class="vf-time"></div><div id="vf-info"></div><div class="vf-study">'+esc(flight.subject)+'</div></section>');
 sound(cue);lastSecond=null;reveal();timer=setInterval(tick,prefs.light?500:100);tick();
}
function tick(){
 if(!flight||flight.end||screen!=='flying'||!dialog.open)return;
 const ms=elapsed(flight,Date.now()),total=flight.minutes*MIN;
 if(ms>=total){try{land()}catch(e){clearInterval(timer);message(e)}return}
 if(document.hidden)return;
 atlas?.tick(ms);
 const sec=Math.ceil((total-ms)/1000);
 if(lastSecond===sec)return;
 lastSecond=sec;
 $('.vf-time',dialog).textContent=sec>=60?Math.ceil(sec/60)+' min':sec+' s';
 const phase=flight.status==='paused'?'Pausado':ms<8000?'Decolagem':total-ms<16000?'Aproximação':'Em voo';
 $('#vf-info').textContent=phase+' · '+Math.ceil(flight.km*(1-ms/total))+' km restantes';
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
 persist(result);if(screen==='flying')sound('land');atlas?.tick(result.focused);summary();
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
// Uma cópia verificada no IndexedDB evita duplicar os baralhos no localStorage.
const backupRef='indexeddb:estudos-flight/backup/v1';
async function flightBackup(raw){
 const legacy=localStorage.getItem(BACKUP);
 const db=await new Promise((resolve,reject)=>{
   const op=indexedDB.open(window.StudyProfiles.key('estudos-flight'),1);
   op.onupgradeneeded=()=>op.result.createObjectStore('backup');
   op.onerror=()=>reject(op.error);op.onsuccess=()=>resolve(op.result);
 });
 const access=value=>new Promise((resolve,reject)=>{
   const tx=db.transaction('backup',value?'readwrite':'readonly'),store=tx.objectStore('backup');
   const op=value?store.add(value,'v1'):store.get('v1');
   tx.oncomplete=()=>resolve(op.result);
   tx.onabort=()=>reject(tx.error||Error('Não foi possível verificar o backup local.'));
 });
 try{
   const prior=await access();
   if(!prior){
     const value=legacy&&legacy!==backupRef?legacy:raw;
     await access(value);
     if(await access()!==value)throw Error('Não foi possível verificar o backup local.');
   }else if(legacy&&legacy!==backupRef&&legacy!==prior)return;
   if(legacy!==backupRef&&localStorage.getItem(BACKUP)===legacy)localStorage.setItem(BACKUP,backupRef);
 }finally{db.close()}
}
if((localStorage.getItem(BACKUP)||'').length>50000)flightBackup().catch(()=>{});
let saving=false;
async function commitFlight(form){
 if(saving||!flight?.end)return;
 const id=flight.id;saving=true;
 try{
   await flightBackup(localStorage.getItem(MAIN)||JSON.stringify(state()));
   if(form.isConnected&&dialog.open&&flight?.id===id)save(form);
 }catch(e){message(e)}finally{saving=false}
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

 localStorage.setItem(MAIN,JSON.stringify(next));
 s.sess=next.sess;s.logs=next.logs;
 localStorage.removeItem(KEY);flight=null;from=lastPort();
 app.render();window.__ach?.();
 const days=new Set(s.logs.filter(l=>l.min>0).map(l=>l.date));
 let streak=0;for(let d=day(f.end);days.has(d);d=window.PLAN.addDays(d,-1))streak++;
 render('saved','<p>Registrado em Foco · Sessões</p><h2>Voo salvo</h2><p>'+fmt(ms)+' de foco · '+f.travelled+' km · sequência de '+streak+' dia(s)</p>'+
 '<p>Que tal uma pausa de '+(ms>=50*MIN?10:5)+' minutos?</p>'+button('next','Próximo voo · '+from,true)+button('close','Encerrar'));
}
function close(){stopAudio();clearTimeout(hideTimer);atlas?.destroy();atlas=null;clearTimeout(departure);departure=null;anchor=null;clearInterval(timer);dialog.close();mount();}
function leave(){
 if(screen==='flying'){
   if(elapsed(flight,Date.now())>=flight.minutes*MIN)return land();
   render('exit','<h2>Encerrar antes do destino?</h2><p>O tempo estudado poderá ser salvo. O destino não contará como visitado.</p>'+button('land','Pousar agora',true)+button('continue','Voltar ao voo'),true);
 }else close();
}
dialog.addEventListener('cancel',e=>{e.preventDefault();if(anchor)hidePop();else if(screen==='cabin'||screen==='journal')route();else leave()});
dialog.addEventListener('submit',e=>{
 e.preventDefault();commitFlight(e.target);
});
dialog.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 try{
   if(departure)return;
   if(b.dataset.seat){openPop(b);return;}
   if(b.dataset.chip!==undefined){selectItem(items[+b.dataset.chip]);return;}
   if(b.dataset.min!==undefined){minutes=+b.dataset.min;route();return;}
   if(b.dataset.to){
     const d=routes(from).find(x=>x.code===b.dataset.to),duration=minutes||Number($('#vf-custom').value);
     if(!Number.isInteger(duration)||duration<1||duration>1440)throw Error('Escolha entre 1 e 1440 minutos.');
     choice={from,to:d.code,minutes:duration,km:d.km};selected=null;scrollTop=0;cabin();return;
   }
   switch(b.dataset.vf){
     case 'sound':prefs.muted=!prefs.muted;storePrefs();if(prefs.muted)stopAudio();else if(screen==='flying')sound();b.textContent=prefs.muted?'Som desligado':'Som ligado';break;
     case 'light':prefs.light=!prefs.light;storePrefs();atlas?.destroy();atlas=null;route();break;
     case 'journal':journal();break;
     case 'home':from='JPA';route();break;
     case 'next':topic='';route();break;
     case 'check':checkIn();break;
     case 'board':setup();break;
     case 'go':start();break;
     case 'resume':case 'continue':active();break;
     case 'center':atlas?.center();break;
     case 'toggle':toggle();break;
     case 'land':land();break;
     case 'back':if(screen==='exit')active();else if(screen==='setup'){topic=$('#vf-topic').value;pass('torn')}else if(screen==='torn')pass('stub');else if(screen==='stub')pass('ready');else if(screen==='pass')cabin();else route();break;
     case 'dismiss':hidePop();break;
     case 'add':custom();break;
     case 'create':{
       const name=$('#vf-name').value.trim(),key=$('#vf-link').value;
       if(!name){$('#vf-name').focus();return;}
       if(!prefs.extra.some(x=>x.name===name&&x.key===key))prefs.extra.push({name,key});
       storePrefs();selectItem({name,key,i:11});break;
     }
     case 'confirm':confirmCabin();break;
     case 'emergency':if(screen==='resume')screen='flying';leave();break;
     case 'later':close();break;
     case 'close':leave();break;
   }
 }catch(err){message(err)}
});
dialog.addEventListener('keydown',e=>{
 if(screen==='stub'&&e.key==='Enter'&&!e.repeat&&e.target===$('.vf-rip')){e.preventDefault();detach(true);return}
 if(screen==='cabin'){
   const pop=$('.vf-pop',dialog);
   if(pop&&e.key==='Tab'){
     const nodes=pop.querySelectorAll('button,input,select'),first=nodes[0],last=nodes[nodes.length-1];
     if(e.shiftKey&&e.target===first){e.preventDefault();last.focus()}
     if(!e.shiftKey&&e.target===last){e.preventDefault();first.focus()}
   }
   if(e.target.dataset.seat){
     const seats=[...dialog.querySelectorAll('[data-seat]')],move={ArrowUp:-4,ArrowDown:4,ArrowLeft:-1,ArrowRight:1}[e.key];
     if(move){e.preventDefault();seats[seats.indexOf(e.target)+move]?.focus()}
   }
   return;
 }
 if(screen!=='flying'||e.repeat||e.target.matches('input,textarea'))return;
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
