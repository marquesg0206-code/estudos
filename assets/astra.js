(()=>{
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 try{if(JSON.parse(localStorage.getItem(StudyProfiles.main()))?.look?.motion==='reduced')return}catch{}
 const el=document.createElement('div');
 el.id='astra-takeoff';el.setAttribute('popover','manual');
 el.style.setProperty('--zoom',Math.ceil(1.9*Math.max(innerWidth,innerHeight)/Math.min(.6*innerWidth,.39*innerHeight)));
 el.innerHTML='<div class="a-pane"><div class="a-cloud"></div><div class="a-blind"></div></div>';
 document.body.append(el);
 const close=()=>{el.remove();window.dispatchEvent(new Event('astra-ready'))};
 el.addEventListener('click',close);
 el.onanimationend=e=>{if(e.target===el)close()};
 el.showPopover?.();
 el.onanimationcancel=e=>{if(e.target===el&&el.isConnected)close()};
})();
window.astraZip=function(apply){
 const doc=document.documentElement,b=document.getElementById('themebtn');
 if(b.disabled)return;
 if(!document.startViewTransition)return apply();
 b.disabled=true;
 const reverse=doc.dataset.theme==='dark';
 const jet=document.createElement('div');jet.id='astra-jet';
 jet.innerHTML='<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0L100 100M0 200L100 100" fill="none" stroke="#e6fbff" stroke-opacity=".75" stroke-width="3" vector-effect="non-scaling-stroke"/></svg><span>✈</span>';
 document.body.append(jet);
 doc.dataset.zip=reverse?'west':'east';
 const nav=document.querySelector('#nav');
 let tr;
 const skip=()=>tr?.skipTransition();
 const done=()=>{
   nav?.removeEventListener('click',skip,true);
   document.removeEventListener('visibilitychange',skip);
   jet.remove();delete doc.dataset.zip;b.disabled=false;
 };
 try{tr=document.startViewTransition(apply)}catch{done();return apply()}
 nav?.addEventListener('click',skip,true);
 document.addEventListener('visibilitychange',skip);
 tr.ready.catch(()=>{}); // Uma navegação pode interromper a captura do tema.
 tr.finished.then(done,done);
};

// Medir apenas quando muda a seleção ou a geometria da barra.
document.addEventListener('DOMContentLoaded',()=>{
 const nav=document.querySelector('#nav');
 if(!nav)return;
 let target, centered;
 const resize=new ResizeObserver(place);
 function place(){
  const item=nav.querySelector('a.on');
  if(item!==target){
   if(target)resize.unobserve(target);
   target=item;
   if(item)resize.observe(item);
  }
  if(!item||!item.offsetWidth){delete nav.dataset.marker;return}
  if (!matchMedia('(max-width:760px)').matches) centered = null;
  else if (centered !== item.dataset.p) {
   centered = item.dataset.p;
   item.scrollIntoView({inline:'center', block:'nearest'});
  }
  const values={x:item.offsetLeft,y:item.offsetTop,w:item.offsetWidth,h:item.offsetHeight};
  for(const [key,value] of Object.entries(values))nav.style.setProperty('--nav-'+key,value+'px');
  nav.style.setProperty('--nav-radius',getComputedStyle(item).borderRadius);
  nav.dataset.marker='';
 }
 resize.observe(nav);
 new MutationObserver(place).observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 place();
});

// Não redesenhar marcas que já estavam salvas ao montar um formulário.
document.addEventListener('input',event=>{
 const box=event.target;
 if(box.matches('input[type=checkbox]'))box.classList.toggle('draw-check',box.checked);
},true);
