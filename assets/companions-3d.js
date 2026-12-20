/* Renderer for the five procedural meshes. One canvas is shared between
   the collection and the timer. Keep the SVG in place until the first frame. */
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
  shader(gl.VERTEX_SHADER,`layout(location=0) in vec3 pos;layout(location=1) in vec3 nor;layout(location=2) in vec4 color;
uniform float center;uniform vec4 view,q;uniform vec3 loc,scale,tint;out vec3 n,c;out float h;
vec3 turn(vec3 p){float a=cos(view.x),b=sin(view.x),d=cos(view.y),e=sin(view.y);float z=p.z*a-p.x*b;return vec3(p.x*a+p.z*b,p.y*d-z*e,z*d+p.y*e);}
vec3 rotate(vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
void main(){vec3 v=(rotate(pos)+loc)*scale;h=v.y;v.y-=center;vec3 f=turn(v);gl_Position=vec4(f.xy*view.zw,-f.z*.29,1.);n=turn(rotate(nor)/scale);c=color.rgb;
 if(tint.r>=0. && c.g>1.45*c.r && c.g>1.12*c.b) c=mix(c,tint*c.g/.48,.95);
}`);
shader(gl.FRAGMENT_SHADER,`precision highp float;in vec3 n,c;in float h;out vec4 frag;uniform float gloss;
void main(){vec3 N=normalize(n);vec3 L=normalize(vec3(-.54,.78,.63));float d=dot(N,L);
float rim=pow(max(0.,dot(N,normalize(vec3(.75,.42,-.55)))),2.);
float spec=pow(max(0.,dot(normalize(L+vec3(0,0,1)),N)),mix(25.,88.,gloss));
vec3 col=c*(vec3(.44,.445,.53)+vec3(.71,.68,.615)*pow(max(0.,(d+.27)/1.27),1.55)+vec3(.15,.13,.14)*max(0.,-N.y)+vec3(.48,.50,.67)*rim);
col+=vec3(.85,.9,1.)*(spec*(.057+.26*gloss)+.061*rim+.032*pow(1.-max(N.z,0.),3.));
col*=.73+.27*smoothstep(0.,.27,h);frag=vec4(pow(col,vec3(.454545)),1.);}`);

  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  const U = Object.fromEntries('view q loc scale gloss tint center'.split(' ').map(k=>[k,gl.getUniformLocation(program,k)]));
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
    const rest = mood==='rest', study = animate && !rest;
    const breath = .011*(1-cos(t*PI/2));
    const beat = (now-beatOrigin)*bpm*PI/30000;
    const swing = sin(t*1.28);
    const gesture = (start,duration,cycle) => {
      const u = (t%cycle-start)/duration;
      return study && u>0 && u<1 ? sin(PI*u)**2 : 0;
    };
    const adjust = gesture(5.4,1.7,9);
    const hug = rest ? 1 : gesture(2.5,3.4,8);
    const face = rest?'Sono':stage===5?'Estrelas':stage===2?'Sorriso':stage>=3?'Foco':progress>=1?'Estrelas':progress>=.5 || mood==='idle'?'Sorriso':'Foco';
    const yaw = (key==='pip'||key==='atlas'?.13:-.18) + .026*swing;
    gl.viewport(0,0,gl.canvas.width,gl.canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const zoom=stage>=4?.447:stage>=3?.49:stage>=1?.525:.564;
    gl.uniform1f(U.center,stage>=4?1.95:stage>=3?1.78:1.52);
    gl.uniform4f(U.view,yaw,.082,zoom,zoom);
    gl.uniform3fv(U.tint,tint);
    gl.uniform3f(U.scale,1-.26*breath,1+breath,1-.26*breath);
    function draw(index,parentP,parentQ) {
      const {name,position,parts,children} = nodes[index];
      let p = position, q = identity;
      switch(name) {
        case 'Caneta': q=axis(2,study?.066*sin(t*4):0);break;
        case 'Nota': if(stage!==1)return;break;
        case 'Livros': if(stage<2)return;break;
        case 'Livros altos': if(stage<4)return;break;
        case 'Atento': if(rest || (stage!==1 && stage!==3 && stage!==4))return;break;
        case 'Animado': if(rest || (stage!==2 && stage!==5))return;break;
        case 'Fogo': case 'Fogo alto':
          if(rest || stage<3 || (stage===3)!==(name==='Fogo'))return;
          q=axis(2,.09*sin(t*4));break;
        case 'Centelhas extras': if(lite)return;
        case 'Centelhas':
          if(rest || stage<4)return;
          p=plus(p,[0,.08*sin(t*3+(name==='Centelhas'?0:2)),0]);break;
        case 'Aura': if(stage!==5)return;break;
        case 'Cabeca e fones': {
          const nod = study ? .5-.5*cos(beat) : 0;
          q = product(axis(2,rest?.12:.034*swing+(study?.067*sin(beat*.5):0)),axis(0,rest?.15:.083*nod));
          p = plus(p,[0,-.039*nod,0]);
          break;
        }
        case 'Cabeca':
          q = product(axis(2,rest?.095:.037*swing + .075*hug),axis(0,rest?.13:.063*hug+.06*adjust));
          break;
        case 'Cauda':
          q = axis(2,(rest?.028:.14)*sin(t*(key==='lumi'?2.35:1.4)));
          break;
        case 'Leitura':
          p = plus(p,[0,.123*hug,-.076*hug]);
          q = axis(0,-.105*hug);
          break;
        case 'Livro aberto': q = axis(0,.05*swing); break;
        case 'Folha': {
          const u = (t%7-2)/1.36;
          if (!study || u<=0 || u>=1) return;
          q = product(axis(0,-.31*sin(PI*u)),axis(1,-PI*(.5-.5*cos(PI*u))));
          break;
        }
        case 'Oculos':
          p = plus(p,[0,.084*adjust,.025*adjust]);
          q = axis(2,.046*adjust);
          break;
        case 'Asa':
          p = plus(p,[-.17*adjust,1.207*adjust,.04*adjust]);
          break;
        case 'Lapis': {
          const writing = study && (t%9)<5.4;
          q = axis(2,writing?.096*sin(10*t):.2);
          p = plus(p,writing?[.15*sin(2.7*t),.054*sin(10*t),0]:[.156,.046,0]);
          break;
        }
        case 'Caderno': q = axis(2,.09*swing); break;
        case 'Foco': case 'Sorriso': case 'Sono': case 'Estrelas':
          if (name!==face) return;
          break;
      }
      const worldP = plus(parentP,rotate(p,parentQ)), worldQ = product(parentQ,q);
      gl.uniform4fv(U.q,worldQ);
      gl.uniform3fv(U.loc,worldP);
      for (const part of parts) {
        gl.uniform1f(U.gloss,part.material);
        gl.bindVertexArray(part.vao);
        gl.drawElements(gl.TRIANGLES,part.count,gl.UNSIGNED_SHORT,0);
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
function motion() {
  return state.motion && !media.matches && document.documentElement.dataset.motion!=='reduced';
}
function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  last = 0;
}
function hide() {
  stop();
  if (canvas) canvas.remove();
  if (host) host.classList.remove('ec-rendered');
}
function tick(now) {
  frame = 0;
  if (!host || !host.isConnected || document.hidden || !visible || lost || model!==state.key) return;
  const animate = motion() && state.mood!=='rest';
  if (!last || now-last>=40 || !animate) {
    if (last && animate) elapsed += Math.min(.12,(now-last)/1000);
    last = now;
    try {
      state.animate = animate;
      engine.render(state,animate?elapsed:0,now);
      if (canvas.parentNode!==host) host.appendChild(canvas);
      host.classList.add('ec-rendered');
    } catch (err) {
      hide();
      unavailable = true;
      console.warn('Prévia 3D indisponível',err);
      return;
    }
  }
  if (animate) frame = requestAnimationFrame(tick);
}
function refresh() {
  stop();
  if (host && !document.hidden && visible && !lost && model===state.key) frame = requestAnimationFrame(tick);
}
function init() {
  canvas = document.createElement('canvas');
  canvas.className = 'ec-model';
  canvas.setAttribute('aria-hidden','true');
  canvas.width = canvas.height = 448;
  const gl = canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'low-power'});
  if (!gl) { unavailable = true; return; }
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();
    lost = true;
    hide();
    model = null;
    if (pending) pending.abort();
    pending = null;
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    lost = false;
    try { engine = createRenderer(gl); if (host) update(host,state); }
    catch { unavailable = true; }
  });
  engine = createRenderer(gl);
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries=>{
      for (const entry of entries) if (entry.target===host) {
        visible = entry.isIntersecting;
        refresh();
      }
    });
  }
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
        worker.onmessage = e=>resolve(e.data);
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
      hide();
      console.warn('Usando a ilustração 2D',err);
    }
  } finally { worker?.terminate(); if (controller===pending) pending = null; }
}
function update(target,next) {
  if (unavailable) return;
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
  if (!host || lost) return;
  if (!engine) {
    try { init(); } catch { unavailable = true; }
    if (unavailable) return;
  }
  if (changed || switchModel) observer?.observe(host);
  if (model===state.key) {
    if (redraw || canvas.parentNode!==host) refresh();
  } else if (!pending && (failed!==state.key || performance.now()>=retryAfter)) {
    request(state.key);
  }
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
.ec-rendered>svg{display:none!important}
.ec-tempo{display:flex;align-items:center;gap:9px;margin-top:12px;flex-wrap:wrap;font-size:12px}
#focus .ec-tempo{margin:0;justify-content:center}
.ec-tempo button{font-size:12px;padding:6px 11px;touch-action:manipulation}
.ec-tempo output{font-variant-numeric:tabular-nums}
.ec-no-motion .ec-tempo,html[data-motion="reduced"] .ec-tempo{display:none}
@media(prefers-reduced-motion:reduce){.ec-tempo{display:none}}`;
  document.head.appendChild(style);
  const prefKey = 'estudos.companions3d.v1';
  let enabled = true, bpm = 90, timer = 0;
  const artwork = new MutationObserver(records=>{
    if (records.some(r=>Array.from(r.removedNodes).includes(canvas))) sync();
  });
  try {
    const saved = JSON.parse(localStorage.getItem(prefKey));
    enabled = saved?.enabled !== false;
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
    if (!collection && !immersive) {
      clearInterval(timer); timer = 0;
      update(null,null);
      return;
    }
    const f = api.FO(), m = api.T();
    const key = allowed.has(f.companion) ? f.companion : 'pip';
    const pomo = m.mode==='pomo' && m.pomo;
    const mood = !m.active ? 'idle' : m.running && (!pomo || pomo.phase==='focus') ? 'run' : 'rest';
    const useIcon=immersive?document.documentElement.classList.contains('si-active'):!!collection?.closest('.si-two');
    const target = useIcon?null:immersive ? (f.minimal ? null : focus.querySelector('#fo-char')) : collection?.querySelector('.as-art');
    if (collection) {
      const motionBox = collection.querySelector('#ec-motion')?.closest('label');
      if (motionBox && !collection.querySelector('#ec-3d')) {
        const label = document.createElement('label');
        label.className = 'fo-chk';
        label.innerHTML = '<input type="checkbox" id="ec-3d"> Exibir em 3D';
        const input = label.firstElementChild;
        input.checked = enabled;
        input.onchange = ()=>{ enabled = input.checked; persist(); sync(); };
        motionBox.before(label);
      }
      tempo(motionBox,enabled && !unavailable && key==='nox');
    }
    tempo(focus.querySelector('#fo-phase'),!useIcon && enabled && !unavailable && key==='nox' && !f.minimal && mood==='run');
    const track = enabled && target && key==='pixel' && mood==='run';
    if (track && !timer) timer = setInterval(sync,1000);
    if (!track && timer) { clearInterval(timer); timer = 0; }
    if (!enabled || !target) { update(null,null); return; }
    artwork.observe(target,{childList:true});
    let tint = [-1,0,0], progress = 0;
    if (key==='pip' && f.variant!=='musgo') {
      const color = target.querySelector('svg.pip linearGradient stop')?.getAttribute('stop-color');
      if (/^#[0-9a-f]{6}$/i.test(color)) tint = color.slice(1).match(/../g).map(x=>(parseInt(x,16)/255)**2.2);
    }
    if (track) {
      const seconds = api.dispSec();
      progress = pomo ? 1-seconds/(pomo.cfg.focus*60) : seconds/((m.goal || 60)*60);
    }
    const stage=window.StudyStages?.current||0;
    target.dataset.dailyStage=stage;
    update(target,{key,tint,stage,motion:f.companionMotion!==false,bpm,progress,mood});
  }
  window.addEventListener('study-stage',sync);
  const observer = new MutationObserver(sync);
  observer.observe(page,{childList:true});
  observer.observe(focus,{childList:true,attributes:true,attributeFilter:['class']});
  document.addEventListener('change',e=>{ if (e.target.id==='ec-motion') queueMicrotask(sync); });
  sync();
}
if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
else mount();
})();