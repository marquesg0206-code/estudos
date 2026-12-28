/* One shared canvas for the collection, timer and celebration. The transparent
   portrait remains visible until the model or fallback video is ready. */
(function () {
'use strict';
const meshURL = new URL('./companion-mesh.js', document.currentScript.src);
const allowed = new Set(['pip','atlas','lumi','nox','pixel']);
const lite = (navigator.hardwareConcurrency||8)<=4 || (navigator.deviceMemory||8)<=4;
const media = matchMedia('(prefers-reduced-motion: reduce)');
const zero = [0,0,0], identity = [0,0,0,1];
const {sin,cos,PI} = Math;
const plus = (a,b) => a.map((x,i)=>x+b[i]);
const cross = ([x,y,z],[a,b,c]) => [y*c-z*b,z*a-x*c,x*b-y*a];
function rotate(p,q) {
  const v = cross(q,p), u = cross(q,v);
  return p.map((x,i)=>x+2*(q[3]*v[i]+u[i]));
}
function product(a,b) {
  const v = cross(a,b);
  return [...v.map((x,i)=>x+a[3]*b[i]+b[3]*a[i]),a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
}
function axis(i,angle) {
  const q = [0,0,0,cos(angle/2)];
  q[i] = sin(angle/2);
  return q;
}
function createRenderer(gl) {
  const program = gl.createProgram();
  function shader(type,src) {
    const s = gl.createShader(type);
    gl.shaderSource(s,'#version 300 es\n'+src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s);
    gl.deleteShader(s);
  }
  shader(gl.VERTEX_SHADER,`layout(location=0) in vec3 pos;
layout(location=1) in vec3 nor;
layout(location=2) in vec4 color;
uniform float center,gloss;
uniform vec4 q,pose,action;
uniform vec3 loc,tint;
uniform vec2 camera;
out vec3 n,c;
out float h;
mat2 spin(float a){float x=cos(a),y=sin(a);return mat2(x,y,-y,x);}
vec3 rotate(vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
vec3 crew(vec3 p){
 int tag=int(round(color.a*255.)),joint=tag&15;
 float phase=pose.x,id=pose.y,blink=pose.z,breath=pose.w;
 if(tag>=16 && tint.x>=0.){
  vec3 dye=pow(tint,vec3(.454545));
  c=clamp(dye*c.g/.73+vec3(max(c.r-.46,0.)*.44),0.,1.);
 }
 if(joint==1||joint==5||joint==6||joint==8){
  if(joint==6||joint==8){
   float line=id==4.?173.:(id>=2.?181.:184.);
   float tilt=id==0.?-.064:id==1.?.045:id==2.?.035:id==3.?-.031:.022;
   float base=line+(p.x-260.)*tilt,dx=abs(p.x-260.)-71.;
   p.y=mix(p.y,base+.08*(p.y-base)+1.+.006*dx*dx,blink);
   p.z+=blink*(joint==8?-32.:5.);
  }
  if(joint==5)p.x+=sin(phase*3.)*.16*(70.-p.y);
  p.xy=spin(action.x)*(p.xy-vec2(260.,186.))+vec2(260.,186.);
  p.yz=spin(-action.y)*(p.yz-vec2(186.,0.))+vec2(186.,0.);
  p.y-=breath*295.;
 }else if(joint==4){
  p.xy+=clamp((p.x-345.)/145.,0.,1.)*vec2(6.*sin(2.*phase),14.*sin(phase));
 }else if(joint!=7){
  float lift=7.*max(0.,sin(phase*2.));
  if(joint==2){
   float a=(412.-p.y)/124.;
   p+=vec3(action.z*(1.-.62*a),action.w+a*3.*sin(phase*4.),lift-action.z*.24+action.w*.27);
  }else if(joint==3){
   float w=clamp((p.z-93.)/85.,0.,1.)*clamp((p.y-305.)/70.,0.,1.);
   p+=w*vec3(action.z*.69,action.w,lift);
  }
  p.y-=(p.y<300.?480.-p.y:180.)*breath;
 }
 return vec3(p.x-260.,500.-p.y,p.z)/160.;
}
void main(){
 c=color.rgb;n=rotate(nor);
 vec3 v;
 if(gloss>1.5)v=crew(pos);else v=rotate(pos)+loc;
 h=v.y;
 gl_Position=vec4(v.x*camera.x,(v.y-center)*camera.x+camera.y,-v.z*.29,1.);
}`);
shader(gl.FRAGMENT_SHADER,`precision highp float;in vec3 n,c;in float h;out vec4 frag;uniform float gloss;
void main(){if(gloss>1.5){frag=vec4(c,1.);return;}vec3 N=normalize(n);vec3 L=normalize(vec3(-.54,.78,.63));float d=dot(N,L);
float rim=pow(max(0.,dot(N,normalize(vec3(.75,.42,-.55)))),2.);
float spec=pow(max(0.,dot(normalize(L+vec3(0,0,1)),N)),mix(25.,88.,gloss));
vec3 col=c*(vec3(.44,.445,.53)+vec3(.71,.68,.615)*pow(max(0.,(d+.27)/1.27),1.55)+vec3(.15,.13,.14)*max(0.,-N.y)+vec3(.48,.50,.67)*rim);
col+=vec3(.85,.9,1.)*(spec*(.057+.26*gloss)+.061*rim+.032*pow(1.-max(N.z,0.),3.));
col*=.73+.27*smoothstep(0.,.27,h);frag=vec4(pow(col,vec3(.454545)),1.);}`);

  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.disable(gl.CULL_FACE);
  const U = Object.fromEntries('camera pose action q loc gloss tint center'.split(' ').map(k=>[k,gl.getUniformLocation(program,k)]));
  const buffers = [], arrays = [];
  let nodes = [];
  function clear() {
    arrays.splice(0).forEach(v=>gl.deleteVertexArray(v));
    buffers.splice(0).forEach(b=>gl.deleteBuffer(b));
    nodes = [];
  }
  function load(mesh) {
    clear();
    function buffer(type,values) {
      const buf = gl.createBuffer();
      buffers.push(buf);
      gl.bindBuffer(type,buf);
      gl.bufferData(type,values,gl.STATIC_DRAW);
    }
    nodes = mesh.map(node=>({
      name:node.name, position:node.position, children:node.children,
      parts:node.parts.map(p=>{
        const vao = gl.createVertexArray();
        arrays.push(vao);
        gl.bindVertexArray(vao);
        p.attributes.forEach((values,i)=>{
          if(!values)return;
          buffer(gl.ARRAY_BUFFER,values);
          gl.enableVertexAttribArray(i);
          gl.vertexAttribPointer(i,i===2?4:3,i===2?gl.UNSIGNED_BYTE:gl.FLOAT,i===2,0,0);
        });
        buffer(gl.ELEMENT_ARRAY_BUFFER,p.faces);
        return {vao,count:p.faces.length,material:p.material};
      })
    }));
  }
  function render(state,t,now) {
    const {key,mood,progress,animate,tint,bpm,stage} = state;
    const rest=mood==='rest',done=mood==='done',id=[...allowed].indexOf(key);
    const phase=(t%4)*PI/2,beat=(now-beatOrigin)*bpm*PI/30000;
    const cycle=.5-.5*cos(phase);
    const blink=rest?1:Math.max(0,1-(((t%4)/4-.39-.047*id)/.033)**2)**2;
    const nod=animate&&key==='nox'&&mood==='run'?.038*(1-cos(beat)):0;
    const roll=rest?.09:[.071,-.066,.085,-.078,.052][id]*cycle+.01*sin(phase*2)+nod*.4;
    const pitch=rest?.09:.054*cycle+nod;
    const write=animate&&!rest&&!done;
    const jump=done&&animate?.068*(1-cos(phase*4)):0;
    gl.viewport(0,0,gl.canvas.width,gl.canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform4f(U.pose,phase,id,blink,animate?.0065*sin(phase*2-.33*id):0);
    gl.uniform4f(U.action,roll,pitch,write?-10+10*cos(phase*2)+2*sin(phase*11):0,
        write?-2.5*sin(phase*(10+id))+2*sin(phase*2):0);
    const zoom=stage>=4?.439:stage>=3?.493:stage>=1?.539:done?.55:320/549;
    gl.uniform1f(U.center,stage>=4?1.99:stage>=3?1.8:245.5/160);
    gl.uniform2f(U.camera,zoom,jump);
    gl.uniform3fv(U.tint,tint);
    function draw(index,parentP,parentQ) {
      const {name,position,parts,children} = nodes[index];
      let p = position, q = identity;
      switch(name) {
        case 'Nota': if(stage!==1)return;break;
        case 'Livros': if(stage<2)return;break;
        case 'Livros altos': if(stage<4)return;break;
        case 'Atento': if(rest || (stage!==1 && stage!==3 && stage!==4))return;break;
        case 'Animado': if(rest || (!done && stage!==2 && stage!==5 && !(key==='pixel'&&progress>=1)))return;break;
        case 'Fogo': case 'Fogo alto':
          if(rest || stage<3 || (stage===3)!==(name==='Fogo'))return;
          q=axis(2,.09*sin(t*4));break;
        case 'Centelhas extras': if(lite)return;
        case 'Centelhas':
          if(rest || stage<4)return;
          p=plus(p,[0,.08*sin(t*3+(name==='Centelhas'?0:2)),0]);break;
        case 'Aura': if(stage!==5)return;break;
        case 'Cabeca':
          q=axis(2,-roll); p=plus(p,[0,-pitch*.8,0]);break;
      }
      const worldP = plus(parentP,rotate(p,parentQ)), worldQ = product(parentQ,q);
      gl.uniform4fv(U.q,worldQ);
      gl.uniform3fv(U.loc,worldP);
      for (const part of parts) {
        gl.uniform1f(U.gloss,part.material);
        gl.bindVertexArray(part.vao);
        gl.drawElements(gl.TRIANGLES,part.count,part.material===2?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,0);
      }
      for (const child of children) draw(child,worldP,worldQ);
    }
    draw(0,zero,identity);
  }
  return {load,render,clear};
}
let canvas, engine, host, state, pending, model, observer;
let lost = false, unavailable = false, visible = true;
let frame = 0, last = 0, elapsed = 0, beatOrigin = 0;
let lastTap = 0, taps = [], failed = '', retryAfter = 0;
// Share one decoder. Keep the transparent still until the first frame is ready.
let video,videoHost,opaque=false;
function detachVideo(){
  video?.pause();
  video?.remove();
  videoHost?.classList.remove('ec-video');
  videoHost=null;
}
function fallback(){
  if(opaque||!host||!state||!motion()||state.mood==='rest'||state.mood==='done'){
    detachVideo();return;
  }
  if(!video){
    video=document.createElement('video');
    video.className='ec-model';
    video.setAttribute('aria-hidden','true');
    video.loop=video.muted=video.playsInline=true;
    video.addEventListener('playing',()=>{
      if(!videoHost||!video.videoWidth)return;
      // Some decoders ignore the VP9 alpha plane. Prefer the PNG to a black box.
      try{
        const probe=document.createElement('canvas');
        probe.width=probe.height=1;
        const ctx=probe.getContext('2d');
        ctx.drawImage(video,0,0,1,1,0,0,1,1);
        opaque=ctx.getImageData(0,0,1,1).data[3]!==0;
      }catch{opaque=true;}
      if(opaque)detachVideo();
      else videoHost.classList.add('ec-video');
    });
    video.addEventListener('error',()=>{failed=video.dataset.key;detachVideo();});
  }
  if(video.dataset.key===state.key&&video.error)return;
  if(video.dataset.key!==state.key){
    detachVideo();
    video.dataset.key=state.key;
    video.src=new URL('crew/'+state.key+'.webm',meshURL).href;
  }
  if(videoHost!==host||!video.isConnected){
    detachVideo();
    videoHost=host;
    host.append(video);
  }
  if(document.hidden||!visible)video.pause();
  else if(video.paused)video.play().catch(e=>{if(e.name!=='AbortError')detachVideo();});
}
function motion() {
  return state.motion && !media.matches && document.documentElement.dataset.motion!=='reduced';
}
function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  last = 0;
}
function hide() {
  detachVideo();
  stop();
  if (canvas) canvas.remove();
  if (host) host.classList.remove('ec-rendered');
}
function tick(now) {
  frame = 0;
  if (!host || !host.isConnected || document.hidden || !visible || lost || model!==state.key) return;
  const animate = motion();
  if (!last || now-last>=31 || !animate) {
    if (last && animate) elapsed += Math.min(.12,(now-last)/1000);
    last = now;
    try {
      state.animate = animate;
      if(videoHost)detachVideo();
      engine.render(state,animate?elapsed:0,now);
      if (canvas.parentNode!==host) host.appendChild(canvas);
      host.classList.add('ec-rendered');
    } catch (err) {
      hide();
      unavailable = true;fallback();
      console.warn('Prévia 3D indisponível',err);
      return;
    }
  }
  if (animate) frame = requestAnimationFrame(tick);
}
function refresh() {
  stop();
  if (host && (lost||unavailable||failed===state.key)){fallback();return;}
  if (host && !document.hidden && visible && !lost && model===state.key) frame = requestAnimationFrame(tick);
}
function init() {
  canvas = document.createElement('canvas');
  canvas.className = 'ec-model';
  canvas.setAttribute('aria-hidden','true');
  canvas.width = canvas.height = lite?448:640;
  const gl = canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'low-power'});
  if (!gl) { unavailable = true; return; }
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();
    lost = true;
    hide();
    model = null;fallback();
    if (pending) pending.abort();
    pending = null;
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    lost = false;
    try { engine = createRenderer(gl); if (host) update(host,state); }
    catch { unavailable = true;fallback(); }
  });
  engine = createRenderer(gl);
}
if ('IntersectionObserver' in window) {
  observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.target===host){
      visible=entry.isIntersecting;
      refresh();
    }
  });
}
// Only keep the last CPU mesh. Returning from the timer reuses it.
let recentKey, recentMesh;
async function request(key) {
  const controller = new AbortController();
  pending = controller;
  let worker;
  try {
    if (key!==recentKey) {
      worker = new Worker(meshURL);
      const mesh = await new Promise((resolve,reject)=>{
        worker.onmessage = e=>e.data.error?reject(Error(e.data.error)):resolve(e.data);
        worker.onerror = reject;
        controller.signal.onabort = ()=>reject(new Error('Cancelado'));
        worker.postMessage(key);
      });
      if (controller!==pending || !host || lost) return;
      recentKey = key;
      recentMesh = mesh;
    }
    engine.load(recentMesh);
    model = key;
    failed = '';
    elapsed = 0;
    refresh();
  } catch (err) {
    if (controller===pending && !controller.signal.aborted) {
      failed = key;
      retryAfter = performance.now()+60000;
      hide();fallback();
      console.warn('Modelo 3D indisponível',err);
    }
  } finally { worker?.terminate(); if (controller===pending) pending = null; }
}
function update(target,next) {
  if (!next || !allowed.has(next.key)) target = null;
  if (!target && !host) return;
  const changed = target!==host, switchModel = !state || !next || next.key!==state.key;
  const redraw = changed || switchModel || next.mood!==state.mood || next.motion!==state.motion ||
    next.stage!==state.stage || next.bpm!==state.bpm || String(next.tint)!==String(state.tint) ||
    (next.key==='pixel' && next.progress!==state.progress);
  if (changed || switchModel) {
    hide();
    observer?.disconnect();
    visible = true;
    host = target;
    if (!host || switchModel) {
      pending?.abort();
      pending = null;
      model = null;
      engine?.clear();
    }
  }
  state = next;
  if (!host) return;
  if (changed || switchModel) observer?.observe(host);
  if(typeof DecompressionStream!=='function')unavailable=true;
  if(unavailable||lost){fallback();return;}
  if (!engine) {
    try { init(); } catch { unavailable = true; }
    if (unavailable) {fallback();return;}
  }
  if (model===state.key) {
    if (redraw || canvas.parentNode!==host) refresh();
  } else if (!pending && (failed!==state.key || performance.now()>=retryAfter)) {
    request(state.key);
  } else if(failed===state.key)fallback();
}
function tap() {
  const now = performance.now(), delta = now-lastTap;
  if (!lastTap || delta>1600) taps = [];
  else if (delta>=250) taps = [...taps.slice(-4),delta];
  beatOrigin = lastTap = now;
  return taps.length ? Math.round(60000*taps.length/taps.reduce((a,b)=>a+b)) : null;
}
document.addEventListener('visibilitychange',refresh);
media.addEventListener?.('change',refresh);
new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});
window.addEventListener('online',()=>{ failed = ''; if (host) update(host,state); });

// Integrate with the focus API after the main document is initialized.
// The shell replaces #page and #focus contents on navigation and timer changes.
function mount() {
  const api = window.__estudos?.foco;
  const page = document.getElementById('page'), focus = document.getElementById('focus');
  if (!api || !page || !focus) return;
  const style = document.createElement('style');
  style.textContent = `
.ec-model{display:block;width:100%;height:auto;aspect-ratio:1;pointer-events:none;filter:drop-shadow(0 6px 6px rgba(11,13,28,.19))}
.ec-rendered>.crew-code,.ec-video>.crew-code,video.ec-model:not(.ec-video>video){display:none}
.as-choice>img{display:block;width:min(100%,76px);aspect-ratio:1;object-fit:contain}
.crew-code>img{display:block;width:100%;aspect-ratio:1;object-fit:contain}
html[data-family][data-skin] .ec-video>.crew-code{display:none}
.ec-tempo{display:flex;align-items:center;gap:9px;margin-top:12px;flex-wrap:wrap;font-size:12px}
#focus .ec-tempo{margin:0;justify-content:center}
.ec-tempo button{font-size:12px;padding:6px 11px;touch-action:manipulation}
.ec-tempo output{font-variant-numeric:tabular-nums}
.ec-no-motion .ec-tempo,html[data-motion="reduced"] .ec-tempo{display:none}
@media(prefers-reduced-motion:reduce){.ec-tempo{display:none}}`;
  document.head.appendChild(style);
  const prefKey = window.StudyProfiles.key('estudos.companions3d.v1');
  let enabled = true, bpm = 90, timer = 0;
  const artwork = new MutationObserver(records=>{
    if (records.some(r=>Array.from(r.removedNodes).some(n=>n===canvas||n===video))) sync();
  });
  try {
    const saved = JSON.parse(localStorage.getItem(prefKey));

    if (Number.isInteger(saved?.bpm) && saved.bpm>=38 && saved.bpm<=240) bpm = saved.bpm;
  } catch { /* Keep session defaults if local storage is unavailable. */ }
  function persist() {
    try { localStorage.setItem(prefKey,JSON.stringify({enabled,bpm})); } catch {}
  }
  function tempo(before,show) {
    if (!before) return;
    const prev = before.parentElement.querySelector('.ec-tempo');
    if (!show) { prev?.remove(); return; }
    if (prev) return;
    const row = document.createElement('div');
    row.className = 'ec-tempo';
    row.innerHTML = '<button type="button" class="btn ghost" data-ec-tap title="Toque várias vezes acompanhando a música">Marcar batida</button><output></output>';
    row.querySelector('output').textContent = bpm+' BPM';
    row.querySelector('button').addEventListener('click',()=>{
      const value = tap();
      if (value) { bpm = value; persist(); sync(); }
      document.querySelectorAll('.ec-tempo output').forEach(o=>o.textContent = value ? bpm+' BPM' : 'Toque de novo');
    });
    before.before(row);
  }
  function sync() {
    artwork.disconnect();
    const collection = page.querySelector('.as-studio');
    const immersive = focus.classList.contains('on');
    const hero=page.querySelector('#fo-hchar'),celebration=document.querySelector('#modal .ec-celebrate');
if (!collection && !immersive && !hero && !celebration) {
      clearInterval(timer); timer = 0;
      update(null,null);
      return;
    }
    const f = api.FO(), m = api.T();
    const key = allowed.has(f.companion) ? f.companion : 'pip';
    const pomo = m.mode==='pomo' && m.pomo;
    const mood = celebration?'done':!m.active ? 'idle' : m.running && (!pomo || pomo.phase==='focus') ? 'run' : 'rest';

    const target = celebration || (immersive ? (f.minimal ? null : focus.querySelector('#fo-char')) : collection?.querySelector('.as-art') || hero);
    if (collection) {
      const motionBox = collection.querySelector('#ec-motion')?.closest('label');
      tempo(motionBox,enabled && !unavailable && key==='nox');
    }
    tempo(focus.querySelector('#fo-phase'),enabled && !unavailable && key==='nox' && !f.minimal && mood==='run');
    const track = enabled && target && key==='pixel' && mood==='run';
    if (track && !timer) timer = setInterval(sync,1000);
    if (!track && timer) { clearInterval(timer); timer = 0; }
    if (!enabled || !target) { update(null,null); return; }
    artwork.observe(target,{childList:true});
    let tint = [-1,0,0], progress = 0;
    if (key==='pip' && f.variant!=='original') {
      const color=api.VARIANTS[f.variant]?.c1;
      if (/^#[0-9a-f]{6}$/i.test(color)) tint = color.slice(1).match(/../g).map(x=>(parseInt(x,16)/255)**2.2);
    }
    if (track) {
      const seconds = api.dispSec();
      progress = pomo ? 1-seconds/(pomo.cfg.focus*60) : seconds/((m.goal || 60)*60);
    }
    const stage=window.StudyStages?.current||0;
    if(stage>Number(target.dataset.dailyStage)&&state&&motion()){
      target.classList.add('crew-up');
      setTimeout(()=>target.classList.remove('crew-up'),800);
    }
    target.dataset.dailyStage=stage;
    update(target,{key,tint,stage,motion:f.companionMotion!==false,bpm,progress,mood});
  }
  window.addEventListener('study-stage',sync);
  const observer = new MutationObserver(sync);
  observer.observe(page,{childList:true});
  observer.observe(document.querySelector('#modal'),{childList:true});
  observer.observe(focus,{childList:true,attributes:true,attributeFilter:['class']});
  document.addEventListener('change',e=>{ if (e.target.id==='ec-motion') queueMicrotask(sync); });
  sync();
}
if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
else mount();
})();