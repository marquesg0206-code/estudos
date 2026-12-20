/* Estudos • StudyIcons 2D. Only this add-on owns the collection key. */
(()=>{
'use strict';
const base=new URL('.',document.currentScript.src);
const api=window.__estudos, stages=window.StudyStages;
const page=document.getElementById('page'),focus=document.getElementById('focus');
const key='estudos.studyicons.v1',dev=new URLSearchParams(location.search).has('dev');
const $=(s,r=document)=>r.querySelector(s);
let data={owned:['capi'],stars:[],uses:{},active:''};
try{Object.assign(data,JSON.parse(localStorage.getItem(key))||{});}catch{}
let two=!!data.active,chosen=data.active||'capi',tab=0,tag='',catalog=[],loading;
let awardCount=Object.keys(api.state().ach||{}).length,announcement;
const find=id=>catalog.find(c=>c.id===id);
const active=()=>find(data.active);
const balance=()=>Math.max(0,stages.points-catalog.reduce((n,c)=>n+(data.owned.includes(c.id)?c.custo:0),0));
const tabs=['Início','Novidades','Populares','Favoritos'];
const artCache=new Map();
function message(t){
 let el=$('#si-message');
 if(!el){el=document.createElement('div');el.id='si-message';el.setAttribute('role','status');document.body.append(el);}
 el.textContent=t;el.hidden=false;
 clearTimeout(announcement);announcement=setTimeout(()=>el.hidden=true,1900);
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(data));}
 catch{message('Sem espaço para salvar a coleção neste dispositivo.');}
}
function ensureCatalog(){
 if(!loading)loading=fetch(new URL('catalog.json',base)).then(r=>{
   if(!r.ok)throw Error();return r.json();
 }).then(list=>{catalog=list;sync();}).catch(()=>{
   loading=null;
   const el=$('.si-store');if(el)el.innerHTML='<button class="btn ghost" data-si="retry">Carregar catálogo novamente</button>';
 });
}
function mood(){
 const m=api.foco.T();
 return m.active && (!m.running || (m.mode==='pomo' && m.pomo?.phase!=='focus'))?'descansando':'estudando';
}
function layers(el){
 const n=stages.current,s=el.dataset.pose||mood(),rest=s==='descansando',joy=s==='comemorando';
 if(el.dataset.stage===String(n)&&el.dataset.state===s)return;
 el.dataset.stage=n;el.dataset.state=s;
 const show={eyes:!rest&&!joy&&n!==2&&n!==5,rest,happy:joy||(!rest&&n===5),shine:!rest&&!joy&&n===2,
   brows:!rest&&!joy&&[1,3,4].includes(n),extra:n===1||n===5,stack:n>=2,high:n>=4,
   fire:n>=3&&!rest,sparks:!rest&&(joy||n>=4),legend:n===5,aura:n===5};
 for(const g of el.querySelectorAll('g[class]')){
   const part=g.getAttribute('class').slice(3);
   if(part in show)g.setAttribute('display',show[part]?'inline':'none');
 }
 el.setAttribute('aria-label',find(el.dataset.icon).nome+', '+s+', estágio '+n);
}
async function load(el){
 const c=find(el.dataset.icon);
 if(!c)return;
 if(!artCache.has(c.id)){
   artCache.set(c.id,fetch(new URL(c.arquivo,base)).then(r=>{
     if(!r.ok)throw Error();return r.text();
   }).then(text=>{
     const svg=new DOMParser().parseFromString(text,'image/svg+xml').documentElement;
     if(svg.localName!=='svg'||svg.querySelector(':not(title,g,path,ellipse)'))throw Error();
     return svg;
   }));
 }
 try{
   const svg=await artCache.get(c.id);
   if(!el.isConnected || el.dataset.icon!==c.id)return;
   el.replaceChildren(document.importNode(svg,true));delete el.dataset.stage;layers(el);
 }catch{artCache.delete(c.id);el.textContent='…';el.title='Arte indisponível. Reconecte e tente novamente.';delete el.dataset.bound;}
}
const lazy=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){lazy.unobserve(target);load(target);}
},{rootMargin:'70px'});
function hydrate(root){
 if(!catalog.length)return;
 for(const el of root.querySelectorAll('.si-art:not([data-bound])')){
   el.dataset.bound='1';if(el.closest('.si-row'))lazy.observe(el);else load(el);
 }
}
function art(id,pose=''){return '<div role="img" class="si-art" data-icon="'+id+'" data-pose="'+pose+'"></div>';}
function label(){return (stages.preview===null?'Hoje':'Simulação')+' · Estágio '+stages.current+(stages.current===5?' · Lendário':'');}
function status(){
 return '<span class="si-status">'+label()+'</span><span class="si-best">Recorde · '+stages.record+'</span>';
}
const heart='<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 21 3 12C-3 4 7-1 12 6 17-1 27 4 21 12Z"/></svg>';
const pill=(type,val,title,on)=>'<button type="button" data-si="'+type+'" data-value="'+val+'" aria-pressed="'+on+'">'+title+'</button>';
function controls(){
 return '<div class="si-pills" role="group" aria-label="Tipo de companheiro">'+pill('type',0,'Companheiros 3D',!two)+pill('type',1,'StudyIcons <b>2D</b>',two)+'</div>';
}
function simulator(){
 return '<details class="si-dev"><summary>Simular evolução · Desenvolvedor</summary><p>Prévia local nos dois estilos. Não altera o histórico nem os pontos.</p><div class="si-pills">'+[30,90,120,300,480,605,null].map((m,i)=>pill('simulate',m,['30 min','1h30','2h','5h','8h','10h05','Tempo real'][i],(m===null?null:i)===stages.preview)).join('')+'</div><div class="si-pair">'+art(chosen)+'<div class="si-status">'+label()+'</div></div></details>';
}
function detail(c){
 const owned=data.owned.includes(c.id),diff=c.custo-balance();
 return '<aside class="si-detail">'+art(c.id)+'<div class="si-kicker">'+c.linha+' · '+c.raridade+'</div><h3>'+c.nome+'</h3><p>'+c.descricao+'</p><div class="si-meta">'+status()+'</div><p class="si-small">'+c.especie+' · '+c.tags.map(t=>'#'+t).join(' ')+'<br>Lendário · '+c.lenda+'</p>'+
 '<button class="btn" data-si="choose" '+(data.active===c.id||(!owned&&diff>0)?'disabled':'')+'>'+(data.active===c.id?'Em uso':owned?'Usar no Foco':diff>0?'Faltam '+diff+' PE':'Desbloquear por '+c.custo+' PE')+'</button></aside>';
}
function draw(){
 const store=$('.si-store');if(!store||!two||!catalog.length)return;
 const list=catalog.filter(c=>(!tag||c.tags.includes(tag))&&(tab!==3||data.stars.includes(c.id)));
 if(tab===1)list.reverse();
 if(tab===2)list.sort((a,b)=>(data.uses[b.id]||0)-(data.uses[a.id]||0));
 if(!list.some(c=>c.id===chosen)&&list.length)chosen=list[0].id;
 const tags=[...new Set(catalog.flatMap(c=>c.tags))];
 const scroll=$('.si-rows',store)?.scrollTop||0,help=$('.si-help',store)?.open;
 lazy.disconnect();
 store.innerHTML='<div class="si-head"><div class="si-pills" role="group" aria-label="Catálogo">'+tabs.map((t,i)=>pill('tab',i,t,tab===i)).join('')+'</div><strong>'+balance().toLocaleString('pt-BR')+' PE</strong></div>'+
 '<details class="si-help"><summary>Como ganhar pontos de estudo?</summary><p>Você ganha 100 PE por conquista e 25 PE por hora acumulada, contando até 6 horas por dia. Seu histórico já conta. Cada desbloqueio é permanente e desconta o valor uma única vez. Coleção salva neste dispositivo.</p></details>'+
 '<div class="si-pills si-tags" role="group" aria-label="Filtrar por tema">'+['',...tags].map(t=>pill('tag',t,t?'#'+t:'Todos',t===tag)).join('')+'</div>'+
 (tab===2?'<p class="si-small">Por número de escolhas neste dispositivo.</p>':'')+
 (list.length?'<div class="si-grid"><div class="si-rows">'+list.map((c,i)=>{
 const star=data.stars.includes(c.id),owned=data.owned.includes(c.id);
 return '<div class="si-row"><button class="si-pick" data-si="pick" data-value="'+c.id+'" aria-pressed="'+(chosen===c.id)+'"><span>'+(i+1)+'</span>'+art(c.id,'estudando')+'<span><strong>'+c.nome+'</strong><small>'+c.custo+' PE'+(owned?' · Adquirido':'')+(data.active===c.id?' · Em uso':'')+'</small></span></button><button class="si-heart" data-si="star" data-value="'+c.id+'" aria-pressed="'+star+'" aria-label="Favorito · '+c.nome+'">'+heart+'</button></div>';
 }).join('')+'</div>'+detail(find(chosen))+'</div>':'<p class="si-empty">Nenhum ícone por aqui. Use o coração para guardar seus favoritos ou mude o filtro.</p>');
 $('.si-help',store).open=!!help;
 const rows=$('.si-rows',store);if(rows)rows.scrollTop=scroll;
 hydrate(store);
}

function mountCollection(section){
 if(!section)return;
 if(!$('.si-switch',section)){
   $('.as-choices',section).insertAdjacentHTML('beforebegin','<div class="si-switch">'+controls()+'</div><div class="si-store"></div>');
   $('.as-custom h3',section).insertAdjacentHTML('afterend','<div class="si-meta">'+status()+'</div>');
   section.insertAdjacentHTML('beforeend','<details class="si-about"><summary>Como funciona a evolução diária?</summary><ol>'+stages.stageHours.map((h,i)=>'<li data-step="'+i+'">'+h+'h · '+['Estudo','Atenção','Livros','Chama','Faíscas','Lendário'][i]+'</li>').join('')+'</ol><p>O estágio muda com o tempo registrado no Foco, inclusive o tempo manual. À meia-noite ele volta a zero. Seu recorde e o nível acumulado continuam salvos.</p></details>');
   if(dev)section.insertAdjacentHTML('beforeend',simulator());
 }
 section.classList.toggle('si-two',two);
 if(active()&&!$('.si-three-hint',section))$('.as-choices',section).insertAdjacentHTML('beforebegin','<p class="si-three-hint">Você está usando '+active().nome+'. Escolha um companheiro abaixo para voltar ao 3D.</p>');
 for(const el of section.querySelectorAll('[data-step]'))el.setAttribute('aria-current',String(+el.dataset.step===stages.current));
 const store=$('.si-store',section);
 if(two&&!store.childElementCount)draw();
 if(!two&&store.childElementCount){lazy.disconnect();store.replaceChildren();}
}
function sync(){
 const section=$('.as-collection',page);
 if(!catalog.length&&(data.active||section))ensureCatalog();
 const c=active();
 document.documentElement.classList.toggle('si-active',!!c);
 document.documentElement.classList.toggle('si-still',api.foco.FO().companionMotion===false);
 mountCollection(section);
 const hero=$('.fo-hero',page),ring=$('.fo-ringw',focus),home=$('.home-wrap .welcome',page),ach=$('.ac-grid',page);
 if(hero && c && !$('.si-info',hero))$('.fo-hinfo .si-meta',hero)?.remove();
 if(hero&&!$('.si-meta',hero)){
   if(c)hero.insertAdjacentHTML('beforeend',art(c.id)+'<div class="si-info"><div class="si-kicker">StudyIcons 2D</div><h3>'+c.nome+'</h3><p>'+c.descricao+'</p><div class="si-meta">'+status()+'</div></div>');
   else {
     const level=$('.fo-stage .tag',hero);
     if(level)level.textContent=level.textContent.replace('Estágio','Nível acumulado');
     $('.fo-hinfo',hero)?.insertAdjacentHTML('beforeend','<div class="si-meta">'+status()+'</div>');
   }
 }
 if(c){
   const change=$('[data-as-collection]',page);
   if(change)change.textContent='Companheiro e ambiente · '+c.nome;
   if(ring&&!$('.si-art',ring))ring.insertAdjacentHTML('beforeend',art(c.id));
   if((home||ach)&&!$('.si-banner',page)){
     const anchor=home||$('.tiles',page)||ach;
     anchor.insertAdjacentHTML('afterend','<div class="si-banner panel w">'+art(c.id,ach?'comemorando':'')+'<div><div class="si-kicker">StudyIcons 2D</div><strong>'+c.nome+'</strong><div class="si-meta">'+status()+'</div></div></div>');
   }
   const saved=$('#modal h3');
   if(saved?.textContent.includes('Sessão salva')&&!$('#modal .si-art')){
     $('#modal .ec-celebrate')?.remove();
     saved.insertAdjacentHTML('afterend',art(c.id,'comemorando'));
     hydrate($('#modal'));
   }
 }
 if(ring&&!$('.si-status',ring))ring.insertAdjacentHTML('beforeend','<span class="si-status">'+label()+'</span>');
 hydrate(page);hydrate(focus);
 for(const el of document.querySelectorAll('.si-art[data-stage]'))layers(el);
 const count=Object.keys(api.state().ach||{}).length;
 if(c&&count>awardCount){
   for(const el of document.querySelectorAll('.si-art[data-pose=""]')){
     el.dataset.pose='comemorando';layers(el);
     setTimeout(()=>{if(el.isConnected){el.dataset.pose='';layers(el);}},1900);
   }
 }
 awardCount=count;
}
function resync(){window.dispatchEvent(new CustomEvent('study-stage'));}
document.addEventListener('click',e=>{
 if(e.target.closest('.as-choices [data-comp]')&&data.active){
   data.active='';two=false;save();queueMicrotask(resync);
 }
},true);
page.addEventListener('click',e=>{
 const btn=e.target.closest('[data-si]');if(!btn)return;
 const {si,value:v}=btn.dataset;
 if(si==='retry'){ensureCatalog();return;}
 if(si==='simulate'){
   stages.simulate(v==='null'?null:+v*60000);
   for(const b of document.querySelectorAll('[data-si="simulate"]'))b.setAttribute('aria-pressed',String(b===btn));
   return;
 }
 if(si==='type'){
   two=v==='1';$('.si-switch').innerHTML=controls();
   if(two)chosen=data.active||chosen;
   sync();resync();
 }else{
   if(si==='tab')tab=+v;
   if(si==='tag')tag=v;
   if(si==='pick')chosen=v;
   if(si==='star'){
     data.stars=data.stars.includes(v)?data.stars.filter(id=>id!==v):[...data.stars,v];
     save();
   }
   if(si==='choose'){
     const c=find(chosen);
     if(!data.owned.includes(chosen)){
       if(balance()<c.custo)return;
       data.owned.push(chosen);message(c.nome+' · Adquirido');
     }else{
       data.active=chosen;data.uses[chosen]=(data.uses[chosen]||0)+1;
       message(c.nome+' está no Foco!');
     }
     save();
     document.documentElement.classList.toggle('si-active',!!active());
   }
   draw();
   if(si==='tab'||si==='tag')$('.si-rows')?.scrollTo(0,0);
   if(si==='choose')resync();
   if(si==='pick'&&matchMedia('(max-width:700px)').matches)$('.si-detail')?.scrollIntoView({block:'nearest'});
 }
 const next=$('[data-si="'+si+'"]'+(v!==undefined?'[data-value="'+v+'"]':''));
 (next&&!next.disabled?next:$('[data-si="tab"][aria-pressed="true"]'))?.focus({preventScroll:true});
});
window.addEventListener('study-stage',e=>{
 sync();
 for(const el of document.querySelectorAll('.si-status'))el.textContent=label();
 for(const el of document.querySelectorAll('.si-best'))el.textContent='Recorde · '+stages.record;
 if(e.detail&&two&&$('.si-store')){
   const item=document.activeElement?.closest('.si-store [data-si]')?.dataset;
   draw();
   if(item)$('[data-si="'+item.si+'"]'+(item.value!==undefined?'[data-value="'+item.value+'"]':''))?.focus({preventScroll:true});
 }
 if(e.detail?.up){
   message('Evoluiu: Estágio '+stages.current+'!');
   for(const el of document.querySelectorAll('.si-detail .si-art,.fo-ringw .si-art,.si-banner .si-art,.fo-hero .si-art,.as-art,#fo-char')){
     el.classList.add('si-up');setTimeout(()=>el.classList.remove('si-up'),1500);
   }
 }
});
const observer=new MutationObserver(sync);
observer.observe(page,{childList:true});
observer.observe(focus,{childList:true,attributes:true,attributeFilter:['class']});
observer.observe(document.getElementById('modal'),{childList:true});
document.addEventListener('change',e=>{if(e.target.id==='ec-motion')queueMicrotask(sync);});
window.addEventListener('online',sync);
sync();resync();
})();
