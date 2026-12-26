(function(root){
 const MIN=60000;
 function stops(goal,text){
   if(goal<=60||!text.trim())return [];
   let last=0;
   return text.split(',').map(pair=>{
     if(!/^\s*\d+\s*:\s*\d+\s*$/.test(pair))throw Error('Use minuto:duração. Exemplo 40:10, 80:5');
     const [at,len]=pair.split(':').map(Number);
     if(at<=last||at>=goal||len<1||len>120)throw Error('Ordene as escalas dentro da sessão. Pausas de 1 a 120 minutos.');
     last=at;return {at:at*MIN,len:len*MIN};
   });
 }
 // Process every crossed boundary, including those crossed while suspended.
 function advance(m,now,pause){
   const r=m.radar;
   while(true){
     if(r.ground){
       if(now<r.ground)return;
       m.running=true;m.start=m.seen=r.ground;r.ground=0;
     }
     if(!m.running)return;
     const next=r.stops[r.index],at=m.start+(next?next.at:m.goal*MIN)-m.sess;
     if(now<at)return;
     if(!next)return at;
     pause(at);r.index++;r.ground=at+next.len;
   }
 }
 function mount(el,m){
   const d=m.goal>60?'M18 55 Q180 -19 342 55':'M18 42 H342';
   el.classList.add('radar-on');
   el.querySelector('.fo-ringw').insertAdjacentHTML('afterbegin','<div class="scope-disc"><i></i></div>');
   el.querySelector('#fo-time').insertAdjacentHTML('afterend','<div class="a-route"><svg viewBox="0 0 360 78" aria-hidden="true"><path d="'+d+'" stroke-dasharray="4 6"/><path id="a-solid" d="'+d+'" pathLength="1"/><g id="a-stops"></g><path id="a-air" d="M14 0 Q12 -2 5 -2 L-4 -11 H-7 L-3 -2 L-10 -1 L-13 -5 H-15 L-13 0 L-15 5 H-13 L-10 1 L-3 2 L-7 11 H-4 L5 2 Q12 2 14 0"/></svg><div><span>Partida</span><span>Destino</span></div><p id="a-stats"></p></div>');
   const path=el.querySelector('#a-solid'),length=path.getTotalLength();
   el.querySelector('#a-stops').innerHTML=[0,...m.radar.stops.map(s=>s.at/(m.goal*MIN)),1].map(v=>{
     const p=path.getPointAtLength(v*length);
     return '<circle r="4" cx="'+p.x+'" cy="'+p.y+'"/>';
   }).join('');
 }
 function draw(m,now,elapsed,set,fmt){
   const r=m.radar,total=m.goal*MIN,remaining=Math.max(0,total-elapsed);
   const wait=Math.max(0,r.ground-now),eta=now+remaining+wait+r.stops.slice(r.index).reduce((n,s)=>n+s.len,0);
   const leg=elapsed-(r.stops[r.index-1]?.at||0);
   const phase=wait?'Em solo · escala '+r.index:!m.running?'Em espera':(r.stops[r.index]?.at??total)-elapsed<15000?'Pouso':leg<15000?'Decolagem':'Em cruzeiro';
   set('fo-phase',phase);set('z-phase',phase);
   const txt=fmt(Math.ceil((wait||remaining)/1000));
   set('fo-time',txt);set('z-psess',txt);
   set('a-stats',fmt(elapsed/1000)+' de foco · Chegada '+new Date(eta).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})+(wait?' · Restam '+fmt(Math.ceil(remaining/1000)):''));
   const path=document.getElementById('a-solid');if(!path)return;
   const f=Math.min(1,elapsed/total),l=path.getTotalLength()*f;
   const p=path.getPointAtLength(l),q=path.getPointAtLength(l+1);
   path.setAttribute('stroke-dasharray',f+' 1');
   document.getElementById('a-air').setAttribute('transform','translate('+p.x+' '+p.y+') rotate('+Math.atan2(q.y-p.y,q.x-p.x)*57.296+')');
 }
 root.AstraRadar={advance,stops,mount,draw};
})(globalThis);
