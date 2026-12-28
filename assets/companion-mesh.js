/* Generate one character at a time, away from the timer's UI thread.
   Local coordinates use +Y up and +Z toward the camera. */
'use strict';
const pi=Math.PI,T=2*pi,{cos,sin,sqrt,abs,pow}=Math,S=[-1,1];
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,s)=>a.map(x=>x*s),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x],norm=a=>mul(a,1/(Math.hypot(...a)||1)),sp=(x,p)=>Math.sign(x)*pow(abs(x),p),mix=(a,b,t)=>add(mul(a,1-t),mul(b,t)),rgb=c=>c.match(/../g).map(h=>pow(parseInt(h,16)/255,2.2));
function rot([x,y,z],[a=0,b=0,c=0]){[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z];[x,z]=[cos(b)*x+sin(b)*z,cos(b)*z-sin(b)*x];return [cos(c)*x-sin(c)*y,sin(c)*x+cos(c)*y,z]}
const O=[0,0,0];let groups,g;
function start(n){groups=[];group(n,O,-1)}
function group(name,p,parent=0,wave=null){g={name,p,parent,wave,parts:[]};return groups.push(g)-1}
function grid(c,N,M,fn,loop=false,gloss=0){
 let pos=[],tri=[],n=[],col=[],color=typeof c=='string'?rgb(c):null;
 for(let j=0;j<(loop?M:M+1);j++)for(let i=0;i<N;i++){
   let k=j*N+i,a=j*N+(i+1)%N,b=(j+1)%M*N+i,d=(j+1)%M*N+(i+1)%N;if(!loop){b=k+N;d=a+N}
   pos.push(fn(i/N,j/M));n.push([0,0,0]);col.push(color||rgb(c(i/N,j/M)));if(j<M)tri.push(k,b,a,a,b,d)
 }
 for(let i=0;i<tri.length;i+=3){let a=tri[i],b=tri[i+1],d=tri[i+2],v=cross(sub(pos[b],pos[a]),sub(pos[d],pos[a]));for(let k of [a,b,d])n[k]=add(n[k],v)}
 if(!loop)for(let off of [0,M*N])if(Math.hypot(...sub(pos[off],pos[off+N/2]))<.0001){let u=n.slice(off,off+N).reduce(add,O);for(let i=0;i<N;i++)n[off+i]=u}
 g.parts.push({pos,n:n.map(norm),tri,col,gloss})
}
function ball(c,p,r,e=1,ang=[],N=24,M=16,gloss=0,bend=null){
 let [a,b]=Array.isArray(e)?e:[e,e];grid(c,N,M,(u,t)=>{let f=(t-.5)*pi,h=sp(sin(f),a),w=sp(cos(f),a),v=[w*sp(cos(u*T),b),h,w*sp(sin(u*T),b)].map((x,i)=>x*r[i]);return add(p,rot(bend?bend(v,h):v,ang))},false,gloss)}
function line(c,pts,r,steps=16,N=10,caps=true,loop=false){
 let path=t=>{let x=t*(pts.length-1),i=Math.min(Math.floor(x),pts.length-2),f=x-i,v=pts[i],w=pts[i+1],l=pts[i-1]||v,h=pts[i+2]||w;return v.map((a,k)=>a+.5*f*(w[k]-l[k]+f*(2*l[k]-5*a+4*w[k]-h[k]+f*(-l[k]+3*a-3*w[k]+h[k]))))};
 let rr=typeof r=='function'?r:()=>r, ref,frame=[];for(let j=0;j<=steps;j++){let t=j/steps,d=norm(sub(path(Math.min(1,t+.001)),path(Math.max(0,t-.001))));if(!ref)ref=abs(d[2])>.92?[1,0,0]:[0,0,1];let b=norm(cross(ref,d));ref=cross(d,b);frame.push([path(t),b,ref])}
 grid(c,N,steps,(u,t)=>{let [p,x,z]=frame[Math.round(t*steps)];return add(p,mul(add(mul(x,cos(u*T)),mul(z,-sin(u*T))),rr(t)))},loop)
 if(caps)for(let i of [0,1]){let q=rr(i);if(q>.003)ball(typeof c=='string'?c:c(0,i),path(i),[q,q,q],1,[],10,6)}
}
function ring(c,p,w,h,r,axis=0){grid(c,10,48,(u,t)=>add(p,rot([(w+r*cos(u*T))*cos(t*T),(h+r*cos(u*T))*sin(t*T),r*sin(u*T)],[0,axis])),true)}
function dot3(c,x,y,z,r,rx=1){ball(c,[x,y,z],[r*rx,r,r],1,[],14,10)}
function star(c,p,r,angle=0){grid(c,32,8,(u,t)=>{let l=r*pow(.5+.5*cos(4*T*u),2)*.51+r*.49;return add(p,rot([l*cos(T*u)*sin(pi*t),-.26*r*cos(pi*t),l*sin(T*u)*sin(pi*t)],[pi/2,angle]))})}
// Merge the shapes in each moving part into a draw call per material.
function pack(group, transfer) {
  const parts = [];
  for (const material of [0,1]) {
    const vertices=[], normals=[], colors=[], indices=[];
    for (const shape of group.parts) {
      if (shape.gloss!==material) continue;
      const base=vertices.length/3;
      for (let i=0;i<shape.pos.length;i++) {
        vertices.push(...sub(shape.pos[i],group.p));
        normals.push(...shape.n[i]);
        colors.push(...shape.col[i].map(x=>Math.min(255,Math.round(255*x))),255);
      }
      for (const i of shape.tri) indices.push(i+base);
    }
    if (!vertices.length) continue;
    const attributes=[new Float32Array(vertices),new Float32Array(normals),new Uint8Array(colors)];
    const faces=new Uint16Array(indices);
    for (const a of [...attributes,faces]) transfer.push(a.buffer);
    parts.push({attributes,faces,material});
  }
  return parts;
}
function dailyGear(key){
 const [cover,fire,x,y,z,lean,side]={
   pip:['59896a','f8863c',.46,2.17,1.06,.075,1],
   atlas:['496aa8','55c8f5',.46,2.17,1.06,-.06,1],
   nox:['79689e','b084ff',.44,2.17,.94,.12,-1],
   lumi:['b96049','fc6844',.44,2.17,.94,-.09,-1],
   pixel:['34638f','44dadb',.39,2.27,1.06,.01,-1]
 }[key];
 const head=groups.findIndex(a=>a.name.startsWith('Cabeca'));
 const gold='ffd373',ivory='fff1c0',bx=side*1.27;
 group('Nota',[bx,.35,1.38]);
 ball(gold,[bx,.35,1.38],[.22,.22,.025],.21,[0,0,-lean],12,6);
 for(let j=0;j<2;j++)ball(cover,[bx,.41-.09*j,1.41],[.14-.04*j,.012,.01],.5,[],10,5);
 group('Livros',[bx,.05,1.38]);
 for(let j=0;j<5;j++){
   if(j===2)group('Livros altos',[bx,.46,1.38]);
   const a=lean*(j%2?2:-1),c=[cover,fire,cover,gold,cover][j];
   const pos=[bx+(j%2)*lean,.164+j*.219,1.38];
   ball(c,pos,[.39,.112,.31],.22,[0,a],16,8);
   ball(ivory,add(pos,[.02,.0,.024]),[.38,.068,.31],.23,[0,a],16,8);
 }
 group('Atento',[0,y,z],head);
 for(const s of S)line(key==='pixel'?'aceafe':key==='nox'?'fff1ff':'553537',[[s*(x-.105),y-.03,z],[s*(x+.1),y+.054,z-.042]],.026,6,6);
 group('Animado',[0,y,z],head);
 for(const s of S)star(gold,[s*(x+.19),y-.41,z+.05],.083);
 for(const large of [false,true]){
   const base=3.03;
   group(large?'Fogo alto':'Fogo',[0,base,.12],head);
   const r=large?.46:.29;
   function tongue(c,dx,h,d,slant){
     ball(c,[dx,base+h,.17+d],[h*.68,h,h*.44],1,[],16,12,0,([x,y,z],t)=>[x*(1-.85*t)+slant*t*t,y,z*(1-.7*t)]);
   }
   tongue(fire,0,r,0,lean*1.7);
   tongue(gold,.012,r*.66,r*.25,-lean*.8);
   if(large)for(const s of S)tongue(fire,s*.22,.27,-.06,s*.115);
 }
 for(let j=0;j<2;j++){
   group(j?'Centelhas extras':'Centelhas',[0,2,0]);
   for(const s of S)star(j?fire:gold,[s*(j?1.47:1.23),j?1.47:2.64+s*lean,.27],j?.071:.111,s*.2);
 }
 group('Aura',[0,1.62,-.62]);
 ring(fire,[0,1.62,-.62],1.72,1.72,.021);
 if(key==='nox'){
   // Crescent moon above the headphones.
   line(gold,[[.96,3.27,.13],[.81,3.02,.13],[.93,2.85,.13],[1.14,2.9,.13]],t=>.085*sin(pi*t),16,8);
 }else if(key==='pixel'){
   for(let i=-1;i<=1;i++)ball(gold,[i*.19,2.54,.49],[.056,.06,.04],.19,[],10,6);
 }else if(key==='lumi'){
   for(let j=0;j<5;j++)ball('ffa595',[1.02+.12*sin(j*T/5),2.95+.12*cos(j*T/5),.2],[.07,.07,.06],1,[],10,6);
   dot3(gold,1.02,2.95,.26,.074);
 }else if(key==='atlas'){
   for(const s of S)ring(gold,[s*.46,1.96,1.06],.37,.37,.018,s*.122);
 }else for(const s of S)for(let j=0;j<3;j++)ball(gold,[s*(1.06+.13*j),2.35-.17*j,.04],[.075,.19,.053],1,[0,0,-s*.6],12,6);
}
// Local coordinates use +Y up, +Z toward camera. The studio mesh stores
// prelit sRGB, plus an articulation index and a tint flag on each part.
async function loadCrew(key,transfer){
 const res=await fetch(new URL('crew/'+key+'.mesh',self.location.href));
 if(!res.ok)throw Error('Modelo indisponível');
 const stream=res.body.pipeThrough(new DecompressionStream('gzip'));
 const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
 const view=new DataView(bytes.buffer);
 const positions=[],colors=[],indices=[];
 let offset=0;
 while(offset<bytes.length){
  const count=view.getUint16(offset,true),faces=view.getUint16(offset+2,true),joint=bytes[offset+4];
  offset+=5;
  const base=positions.length/3;
  for(let i=0;i<count;i++){positions.push(0,0,0);colors.push(0,0,0,joint);}
  // Three delta-coded position planes followed by three color planes.
  for(let axis=0;axis<3;axis++){
   let coordinate=0;
   for(let i=0;i<count;i++){
    coordinate+=view.getInt16(offset,true);offset+=2;
    positions[(base+i)*3+axis]=coordinate/40;
   }
  }
  for(let channel=0;channel<3;channel++){
   let color=0;
   for(let i=0;i<count;i++){
    color=(color+bytes[offset++])&255;
    colors[(base+i)*4+channel]=color;
   }
  }
  let vertex=0;
  for(let i=0;i<faces*3;i++){
   let delta=0,shift=0,b;
   do {
    if(offset>=bytes.length||shift>21)throw Error('Índice inválido');
    b=bytes[offset++];delta|=(b&127)<<shift;shift+=7;
   }while(b&128);
   vertex+=(delta>>>1)^-(delta&1);
   if(vertex<0||vertex>=count)throw Error('Vértice inválido');
   indices.push(base+vertex);
  }
 }
 const attributes=[new Float32Array(positions),null,new Uint8Array(colors)],faces=new Uint32Array(indices);
 transfer.push(attributes[0].buffer,attributes[2].buffer,faces.buffer);
 return {material:2,attributes,faces};
}
self.onmessage=async({data:key})=>{
 try{
  if(!['pip','atlas','lumi','nox','pixel'].includes(key))throw Error('Tripulante desconhecido');
  const transfer=[],body=await loadCrew(key,transfer);
  start(key);
  group('Cabeca',[0,1.96,0]);
  dailyGear(key);
  const nodes=groups.map((group,i)=>({
   name:group.name,position:i?sub(group.p,groups[group.parent].p):O,
   children:[],parts:i?pack(group,transfer):[body]
  }));
  groups.forEach((group,i)=>{if(i)nodes[group.parent].children.push(i);});
  self.postMessage(nodes,transfer);
 }catch(e){self.postMessage({error:String(e)});}
};
