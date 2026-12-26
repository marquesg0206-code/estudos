/* ASTRA | Tempo de estudo. Totals follow Foco's editable daily ledger.
   Session history describes intervals, never a second copy of those minutes. */
(function () {
'use strict';
const SEC = 1000, MIN = 60*SEC, HOUR = 60*MIN;
const levels = [0,4,7,10,12];
const zero = n=>String(n).padStart(2,'0');
const dateKey = d=>[d.getFullYear(),zero(d.getMonth()+1),zero(d.getDate())].join('-');
const today = ()=>dateKey(new Date());
const parse = day=>new Date(day+'T12:00:00');
const offset = (day,n)=>{const d=parse(day); d.setDate(d.getDate()+n); return dateKey(d);};
const monthOf = day=>day.slice(0,7);
const shiftMonth = (month,n)=>{
  const d=parse(month+'-01');
  d.setMonth(d.getMonth()+n);
  return monthOf(dateKey(d));
};
const weekStart = day=>offset(day,-((parse(day).getDay()+6)%7));
const lengthOf = month=>parse(offset(shiftMonth(month,1)+'-01',-1)).getDate();
const tier = ms=>levels.reduce((v,h,i)=>ms>=h*HOUR?i:v,0);
function duration(ms,seconds=false) {
  const n=seconds?Math.floor(ms/SEC):Math.round(ms/MIN)*60;
  return zero(Math.floor(n/3600))+':'+zero(Math.floor(n/60)%60)+(seconds?':'+zero(n%60):'');
}
function clock(ts) {
  if(ts==null) return '—';
  const d=new Date(ts);
  return zero(d.getHours())+':'+zero(d.getMinutes());
}
function speech(ms) {
  const rounded=Math.round(ms/MIN), h=Math.floor(rounded/60), m=rounded%60;
  return h+' hora'+(h===1?'':'s')+' e '+m+' minuto'+(m===1?'':'s');
}
// Local calendar boundaries also work on 23- and 25-hour days.
function split(start,end,visit) {
  if(!Number.isFinite(start)||!Number.isFinite(end)||start>=end||start<0||end>8.64e15) return;
  for(let a=start;a<end;) {
    const d=new Date(a);
    const next=new Date(a);
    next.setHours(24,0,0,0);
    const b=Math.min(end,next.getTime());
    if(!(b>a)) break;
    visit(dateKey(d),a,b);
    a=b;
  }
}
const blank = ()=>({total:0, max:0, start:null, end:null, manual:0, uncertain:false});
function record(d,a,b) {
  d.start=d.start==null?a:Math.min(a,d.start);
  d.end=d.end==null?b:Math.max(b,d.end);
  d.max=Math.max(d.max,b-a);
}
function sessionParts(s) {
  const start=Number(s.t0), end=Number(s.t1);
  if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start||s.t0==null) return [];
  const active=s.sec!=null && Number.isFinite(+s.sec)?Math.round(+s.sec*SEC):end-start;
  if(active<=0) return [];
  const spans=[];
  let cursor=start;
  for(const span of Array.isArray(s.studyPauses)?s.studyPauses:[]) {
    if(!Array.isArray(span)) continue;
    const [pause,resume]=span;
    if(pause>=cursor && resume>pause && resume<=end) {
      if(pause>cursor) spans.push([cursor,pause]);
      cursor=resume;
    }
  }
  if(end>cursor) spans.push([cursor,end]);
  const known=spans.reduce((n,[a,b])=>n+b-a,0);
  // Foco rounds archived sessions to the nearest second.
  if(Math.abs(known-active)>501) return [{a:start,b:end,unknown:true,active}];
  return spans.map(([a,b])=>({a,b,active:b-a}));
}
function buildIndex(state) {
  const byDate=new Map(), timed=new Map(), seen=new Set(), subjects=new Set();
  const tag=(date,row)=>JSON.stringify([date,row.subj||'',row.topic||'']);
  function day(k) { if(!byDate.has(k)) byDate.set(k,blank()); return byDate.get(k); }
  const logs=state.logs;
  for(const l of logs || []) {
    const ms=Math.round(Number(l.min)*MIN);
    if(!(ms>0) || !Number.isFinite(ms) || !l.date) continue;
    const d=day(l.date);
    d.total+=ms;
    if(l.auto) {
      timed.set(l.date,(timed.get(l.date)||0)+ms);
      subjects.add(tag(l.date,l));
    }
    else d.manual+=ms;
  }
  // A native session already has ledger rows, including the two parts of
  // a midnight crossing. A removed row must never be restored by its history.
  const historyOnly=!Array.isArray(logs);
  const linked=new Map();
  for(const s of state.sess || []) {
    if(s.id && seen.has(s.id)) continue;
    if(s.id) seen.add(s.id);
    for(const part of sessionParts(s)) {
      split(part.a,part.b,(k,a,b)=>{
        if(!historyOnly && !subjects.has(tag(k,s))) return;
        const d=day(k);
        const ms=part.unknown ? Math.round(part.active*(b-a)/(part.b-part.a)) : b-a;
        if(historyOnly) d.total+=ms;
        linked.set(k,(linked.get(k)||0)+ms);
        if(part.unknown) {
          d.uncertain=true;
          if(a===part.a) d.start=d.start==null?a:Math.min(d.start,a);
          if(b===part.b) d.end=d.end==null?b:Math.max(d.end,b);
        } else record(d,a,b);
      });
    }
  }
  // A paused, unfinished session has logged minutes but is not in sess yet.
  const m=state.timer;
  if(m?.active && Array.isArray(m.studySpans) && (!m.pomo || m.pomo.phase==='focus')) {
    for(const [start,stop] of m.studySpans || []) split(start,stop,(k,a,b)=>{
      if(subjects.has(tag(k,m))) {
        record(day(k),a,b);
        linked.set(k,(linked.get(k)||0)+b-a);
      }
    });
  }
  for(const [k,ms] of timed) {
    const d=day(k);
    if(Math.abs((linked.get(k)||0)-ms)>1000) d.uncertain=true;
    if(d.max>ms+501) d.max=0;
  }
  return byDate;
}
// Stable monthly snapshots, with the running interval added only at read time.
function createLedger() {
  let source,refs=[],index,dirty=true;
  const months=new Map();
  function use(state) {
    const next=[state.logs,state.sess,state.logs?.length,state.sess?.length,state.sess?.at(-1),state.timer?.sess,state.timer?.start];
    if(dirty || state!==source || next.some((x,i)=>x!==refs[i])) {
      source=state;
      refs=next;
      dirty=false;
      months.clear();
      index=buildIndex(state);
    }
  }
  function month(id) {
    if(months.has(id)) return months.get(id);
    const first=id+'-01',start=weekStart(first),days=lengthOf(id);
    const count=Math.max(35,Math.ceil(((parse(first).getDay()+6)%7+days)/7)*7);
    const keys=Array.from({length:count},(_,i)=>offset(start,i));
    const total=keys.reduce((v,k)=>v+(monthOf(k)===id?(index.get(k)?.total||0):0),0);
    const result={keys,total};
    if(months.size>=24) months.delete(months.keys().next().value);
    months.set(id,result);
    return result;
  }
  function snapshot(now=Date.now()) {
    const live=new Map(), m=source.timer;
    if(m?.active && m.running && (!m.pomo || m.pomo.phase==='focus')) {
      const stop=m.pomo?Math.min(now,m.start+m.pomo.cfg.focus*MIN-(m.sess-m.pomo.pbase)):now;
      split(m.start,stop,(k,a,b)=>{
        const d={...(index.get(k)||blank())};
        record(d,a,b);
        d.total+=b-a;
        live.set(k,d);
      });
    }
    const read=k=>live.get(k)||index.get(k)||blank();
    function monthly(id) {
      const cached=month(id);
      let total=cached.total;
      for(const [k,d] of live) if(monthOf(k)===id) total+=d.total-(index.get(k)?.total||0);
      return {keys:cached.keys,total};
    }
    return {read,monthly};
  }
  return {use,snapshot,days:()=>index,invalidate(){dirty=true;}};
}
if(typeof module!=='undefined' && module.exports) {
  module.exports={buildIndex,createLedger,split,sessionParts,tier,offset,weekStart,duration};
  return;
}

const views=['Período','Dia','Semana','Mês','Tendência'];
const days=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const months=Array.from({length:12},(_,i)=>new Date(2024,i,1).toLocaleDateString('pt-BR',{month:'long'}));
const upper=s=>s[0].toLocaleUpperCase('pt-BR')+s.slice(1);
const titleMonth=m=>upper(months[+m.slice(5)-1])+' de '+m.slice(0,4);
const short=k=>k.slice(8)+'/'+k.slice(5,7);
const long=k=>+k.slice(8)+' de '+months[+k.slice(5,7)-1];
const dayName=k=>days[(parse(k).getDay()+6)%7];
const ico={
  prev:'M15 18l-6-6 6-6',next:'M9 6l6 6-6 6',
  calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z M3 10h18M8 3v4m8-4v4',
  time:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
  focus:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM10 2h4m-2 4V2m6 6 2-2m-8 8 3-3',
  start:'M5 18V6l14 6-14 6Z',end:'M6 6h12v12H6Z'
};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ico[k]}"/></svg>`;
const ledger=createLedger();
const stageHours=Object.freeze([0,1,2,5,8,10]);
function stageFor(ms) {
  let stage=0;
  while(stage+1<stageHours.length && ms>=stageHours[stage+1]*3600000) stage++;
  return stage;
}
const recordKey=window.StudyProfiles.key('estudos.daily-best.v1');
let best={};
try {best=JSON.parse(localStorage.getItem(recordKey))||{};} catch {}
let previousIndex,previousDate,baseHours=0,dailyMs=0,actual=0,preview=null,earned=0,peakStage=0;
const stages=window.StudyStages={
  stageFor,stageHours,
  get current(){return preview??actual;},
  get preview(){return preview;},
  get actual(){return actual;},
  get record(){return peakStage;},
  get ms(){return dailyMs;},
  get points(){return earned;},
  bestOn(k,ms){return Math.max(stageFor(ms),Number(best[k])||0);},
  simulate(ms){
    if(!new URLSearchParams(location.search).has('dev')) return;
    preview=ms===null?null:stageFor(ms);
    window.dispatchEvent(new CustomEvent('study-stage'));
  }
};
function refreshStages(){
  const state=window.__estudos.state(), date=today();
  ledger.use(state);
  const data=ledger.snapshot(),index=ledger.days(),old=actual,priorPoints=earned;
  let changed=false;
  function remember(k,total){
    const level=stageFor(total);
    if(level>(best[k]||0)){best[k]=level;changed=true;}
    peakStage=Math.max(peakStage,Number(best[k])||0);
  }
  if(previousIndex!==index || date!==previousDate){
    baseHours=0;
    for(const [k,d] of index) if(k<=date){
      remember(k,d.total);
      if(k!==date) baseHours+=Math.min(6,d.total/3600000);
    }
    if(!previousIndex)for(const n of Object.values(best))peakStage=Math.max(peakStage,Number(n)||0);
    previousIndex=index;
  }
  if(previousDate && date!==previousDate) remember(previousDate,data.read(previousDate).total);
  dailyMs=data.read(date).total;
  actual=stageFor(dailyMs);
  remember(date,dailyMs);
  if(changed)try{localStorage.setItem(recordKey,JSON.stringify(best));}catch{}
  earned=100*Object.keys(state.ach||{}).length+25*Math.floor(baseHours+Math.min(6,dailyMs/3600000)+1e-8);
  const up=previousDate===date && actual>old && preview===null;
  const notify=old!==actual || previousDate!==date || earned!==priorPoints;
  previousDate=date;
  if(notify)window.dispatchEvent(new CustomEvent('study-stage',{detail:{up}}));
}
function initStages(){
  refreshStages();
  // Read Foco's live interval, never count elapsed ticks.
  setInterval(()=>{if(!document.hidden){refreshStages();tick();}},1000);
  document.addEventListener('visibilitychange',refreshStages);
}
let page,root,selected=today(),month=monthOf(selected),view=1;
let range=[offset(selected,-6),selected],lastDate=selected;
const query=s=>root.querySelector(s);
const metric=(name,value,glyph)=>`<div><dt>${icon(glyph)}${name}</dt><dd>${value}</dd></div>`;
function header(title,label,disableNext) {
  return `<header class="st-head"><h2 aria-live="polite">${title}</h2><div>
    <button type="button" data-go="today">Hoje</button>
    <button type="button" data-go="prev" aria-label="${label} anterior">${icon('prev')}</button>
    <button type="button" data-go="next" aria-label="Próxim${view===2?'a':'o'} ${label.toLowerCase()}" ${disableNext?'disabled':''}>${icon('next')}</button>
  </div></header>`;
}
const compact=ms=>Math.floor(Math.round(ms/MIN)/60)+'h '+zero(Math.round(ms/MIN)%60)+'min';
function cellLabel(k,ms) {
  return long(k)+' de '+k.slice(0,4)+', '+speech(ms);
}
function dayCell(k,d) {
  const classes=['st-day','st-l'+tier(d.total)];
  const rest=window.__estudos.isRest(k);
  if(rest)classes.push('rest-day');
  if(monthOf(k)!==month) classes.push('st-other');
  const isToday=k===lastDate,active=selected===k;
  return `<button type="button" class="${classes.join(' ')}" data-day="${k}" aria-label="${cellLabel(k,d.total)}${rest?', descanso':''}"
    aria-pressed="${active}" tabindex="${active?0:-1}" ${isToday?'aria-current="date"':''}>
    <span>${+k.slice(8)}</span><b>${rest&&!d.total?'Folga':duration(d.total)}</b></button>`;
}
function calendar(data) {
  const {keys,total}=data.monthly(month);
  return `<section class="panel w st-card st-month" aria-label="Tempo de estudo por dia">
    ${header(titleMonth(month),'Mês',month>=monthOf(lastDate))}
    <div class="st-weekdays" aria-hidden="true">${days.map(d=>'<span>'+d+'</span>').join('')}</div>
    <div class="st-grid" role="group" aria-label="Calendário de estudo. Use as setas para mudar de dia.">
      ${keys.map(k=>dayCell(k,data.read(k))).join('')}
    </div>
    <div class="st-foot"><div class="st-key" aria-label="Intensidade em horas">
      ${levels.map((n,i)=>`<span class="st-l${i}">${n}h+</span>`).join('')}
    </div><span>Mês: <strong data-month-total>${compact(total)}</strong></span></div>
  </section><section class="panel w st-card st-detail" aria-labelledby="st-date">${details(data.read(selected))}</section>`;
}
function details(d) {
  const label=dayName(selected)+', '+long(selected)+(selected.slice(0,4)!==month.slice(0,4)?' de '+selected.slice(0,4):'');
  const rest=window.__estudos.isRest(selected);
  const title=`<h2 id="st-date" aria-live="polite">${label}</h2>
    <div class="rest-actions"><span>${rest?'Descanso · sequência preservada':'O descanso pausa a sequência sem somar um dia.'}</span>
    <button type="button" class="btn sm ghost" data-rest aria-pressed="${rest}">${rest?'Desfazer descanso':'Marcar descanso'}</button></div>`;
  if(rest&&!d.total)return title;
  if(!d.total){
    const peak=stages.bestOn(selected,0);
    return title+'<p class="st-empty">Nenhum estudo registrado neste dia.'+(peak?' Recorde do dia '+peak+'.':'')+'</p>';
  }
  let notes=[];
  const level=stageFor(d.total), peak=stages.bestOn(selected,d.total);
  notes.push('Estágio do dia '+level+(peak>level?' · Recorde do dia '+peak:'')+'.');
  if(d.manual) notes.push('O total inclui '+compact(d.manual)+' sem horários registrados.');
  if(d.uncertain) notes.push('O histórico não permite confirmar o foco contínuo de todo o dia.');
  return title+`<dl class="st-metrics">
    ${metric('Total',duration(d.total,true),'time')}
    ${metric('Foco máximo',d.max && !d.uncertain?duration(d.max,true):'—','focus')}
    ${metric('Início',clock(d.start),'start')}${metric('Fim',clock(d.end),'end')}
    </dl>`+(notes.length?'<p class="st-note">'+notes.join(' ')+'</p>':'');
}
function pick(k,focus=false) {
  const was=query('[data-day][aria-pressed="true"]');
  selected=k;
  let target=query('[data-day="'+k+'"]');
  if(!target) {
    if(monthOf(k)>monthOf(lastDate)) { selected=was.dataset.day; return; }
    month=monthOf(k);
    paint();
    target=query('[data-day="'+k+'"]');
  } else {
    if(was) { was.tabIndex=-1; was.setAttribute('aria-pressed','false'); }
    target.tabIndex=0;
    target.setAttribute('aria-pressed','true');
    query('.st-detail').innerHTML=details(ledger.snapshot().read(k));
  }
  if(focus) target.focus();
}
function move(action) {
  const next=action==='next'?1:-1;
  if(action==='today') selected=lastDate;
  else if(view===2) selected=offset(selected,7*next);
  else {
    const nextMonth=shiftMonth(month,next);
    if(nextMonth>monthOf(lastDate)) return;
    selected=nextMonth+'-'+zero(Math.min(+selected.slice(8),lengthOf(nextMonth)));
  }
  if(selected>lastDate && view!==1) { selected=lastDate; month=monthOf(selected); }
  month=monthOf(selected);
  paint();
  const button=query('[data-go="'+action+'"]');
  (button?.disabled?query('[data-go="today"]'):button)?.focus({preventScroll:true});
}
function keydown(e) {
  const k=e.target.dataset.day;
  if(!k || e.altKey || e.metaKey || e.ctrlKey) return;
  const dx=(parse(k).getDay()+6)%7;
  const shifts={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7,Home:-dx,End:6-dx};
  if(Object.hasOwn(shifts,e.key)) {
    e.preventDefault();
    pick(offset(k,shifts[e.key]),true);
  } else if(e.key==='PageDown'||e.key==='PageUp') {
    e.preventDefault();
    const action=e.key==='PageUp'?'prev':'next';
    if(!query('[data-go="'+action+'"]').disabled) move(action);
    query('[data-day][aria-pressed="true"]').focus({preventScroll:true});
  }
}


function dates(start,end,data) {
  const rows=[];
  for(let k=start;k<=end;k=offset(k,1)) rows.push({k,ms:data.read(k).total});
  return rows;
}
const sum=rows=>rows.reduce((a,r)=>a+r.ms,0);
function summary(rows) {
  const total=sum(rows);
  return `<dl class="st-summary">
    ${metric('Total',compact(total),'time')}
    ${metric('Dias com estudo',String(rows.filter(x=>x.ms>0).length),'calendar')}
    ${metric('Média diária',compact(total/(rows.length||1)),'focus')}
  </dl>`;
}
function chart(rows) {
  const max=Math.max(...rows.map(x=>x.ms),1);
  return '<div class="st-bars">'+rows.map(r=>`<button type="button" data-jump="${r.k}" aria-label="${r.label}, ${speech(r.ms)}">
    <span>${r.label}</span><i><i style="width:${r.ms/max*100}%"></i></i><b>${duration(r.ms)}</b>
  </button>`).join('')+'</div>';
}
function report(data) {
  let content;
  if(view===0) {
    content=`<div class="st-range">
      <label>De<input class="inp" type="date" min="1900-01-01" max="${range[1]}" value="${range[0]}" data-range="0"></label>
      <label>Até<input class="inp" type="date" min="${range[0]}" max="${lastDate}" value="${range[1]}" data-range="1"></label>
      </div>${summary(dates(range[0],range[1],data))}`;
  } else if(view===2) {
    const start=weekStart(selected),end=offset(start,6);
    const rows=dates(start,end,data);
    content=header(short(start)+' – '+short(end)+' / '+end.slice(0,4),'Semana',end>=lastDate)+
      summary(rows.filter(r=>r.k<=lastDate))+chart(rows.map((r,i)=>({...r,label:days[i]+' '+short(r.k)})));
  } else if(view===3) {
    const rows=dates(month+'-01',month+'-'+lengthOf(month),data),weeks=[];
    for(const row of rows) {
      if(!weeks.length||row.k===weekStart(row.k)) weeks.push({k:row.k,ms:0});
      const w=weeks.at(-1);
      w.ms+=row.ms;
      w.label=short(w.k)+' – '+short(row.k);
    }
    content=header(titleMonth(month),'Mês',month>=monthOf(lastDate))+
      summary(rows.filter(r=>r.k<=lastDate))+chart(weeks);
  } else {
    const rows=Array.from({length:6},(_,i)=>{
      const m=shiftMonth(month,i-5);
      return {k:m+'-01',ms:data.monthly(m).total,label:titleMonth(m).slice(0,3)+' '+m.slice(0,4)};
    });
    content=header('Últimos 6 meses','Mês',month>=monthOf(lastDate))+chart(rows);
  }
  return '<section class="panel w st-card st-report">'+content+'</section>';
}
function paint() {
  const state=window.__estudos.state();
  ledger.use(state);
  root.dataset.mode=view===0?'period':'alternate';
  root.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.view===view)));
  const data=ledger.snapshot();
  query('.st-body').innerHTML=view===1?calendar(data):report(data);
}
function selectView(index) {
  view=index;
  if(monthOf(selected)!==month && monthOf(selected)<=monthOf(lastDate)) month=monthOf(selected);
  if(view!==1 && selected>lastDate) { selected=lastDate; month=monthOf(selected); }
  paint();
  const active=query('[data-view="'+index+'"]'),strip=query('.st-views');
  const offset=active.getBoundingClientRect().left-strip.getBoundingClientRect().left;
  if(offset<0||offset+active.offsetWidth>strip.clientWidth) strip.scrollLeft+=offset-(strip.clientWidth-active.offsetWidth)/2;
}
function click(e) {
  const b=e.target.closest('button');
  if(!b || b.disabled) return;
  if(b.hasAttribute('data-rest')){
    window.__estudos.toggleRest(selected);
    paint();query('[data-rest]')?.focus({preventScroll:true});return;
  }
  const {day,view:tab,go,jump}=b.dataset;
  if(day) pick(day);
  else if(go) move(go);
  else if(tab!=null) selectView(+tab);
  else if(jump) { selected=jump; selectView(1); query('[aria-pressed="true"][data-day]')?.focus({preventScroll:true}); }
}
function rangeChange(e) {
  const input=e.target;
  if(input.dataset.range==null) return;
  if(!input.value || !input.validity.valid) { input.value=range[+input.dataset.range]; return; }
  range[+input.dataset.range]=input.value;
  paint();
  query('[data-range="'+input.dataset.range+'"]').focus({preventScroll:true});
}
function tick() {
  if(document.hidden||!root?.isConnected) return;
  const state=window.__estudos.state(), current=today();
  if(current!==lastDate) {
    if(selected===lastDate) { selected=current; month=monthOf(current); }
    if(range[1]===lastDate) range[1]=current;
    lastDate=current;
    paint();
    return;
  }
  if(!state.timer?.running) return;
  const note=query('.st-detail .st-note');
  if(note && selected===current && view===1 && !note.textContent.startsWith('Estágio do dia '+actual)) query('.st-detail').innerHTML=details(ledger.snapshot().read(current));
  const data=ledger.snapshot();
  if(view!==1) {
    if(!query('.st-body').contains(document.activeElement) && new Date().getSeconds()===0) paint();
    return;
  }
  const cell=query('[data-day="'+current+'"]');
  if(cell) {
    const {total}=data.read(current);
    if(cell.lastElementChild.textContent!==duration(total)) {
      cell.lastElementChild.textContent=duration(total);
      cell.setAttribute('aria-label',cellLabel(current,total));
      cell.className='st-day st-l'+tier(total)+(monthOf(current)!==month?' st-other':'');
    }
  }
  const text=compact(data.monthly(month).total);
  if(query('[data-month-total]').textContent!==text) query('[data-month-total]').textContent=text;
  if(selected===current) {
    const d=data.read(current), values=query('.st-detail').querySelectorAll('dd');
    if(!values.length) query('.st-detail').innerHTML=details(d);
    else {
      const entries=[duration(d.total,true),d.max&&!d.uncertain?duration(d.max,true):'—',clock(d.start),clock(d.end)];
      entries.forEach((s,i)=>{ if(values[i].textContent!==s) values[i].textContent=s; });
    }
  }
}


// Use the resolved theme, including classic skins and custom accents. Opaque
// swatches keep contrast stable even when the glass panel sits over an image.
function palette() {
  if(!root?.isConnected) return;
  const css=getComputedStyle(document.documentElement);
  const token=(...names)=>names.map(n=>css.getPropertyValue('--'+n).trim()).find(Boolean);
  const channels=s=>{
    if(s.startsWith('#')) {
      let h=s.slice(1);
      if(h.length===3) h=h.replace(/./g,x=>x+x);
      return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16));
    }
    return (s.match(/[\d.]+/g)||[]).slice(0,3).map(Number);
  };
  const hex=rgb=>'#'+rgb.map(x=>Math.min(255,Math.max(0,Math.round(x))).toString(16).padStart(2,'0')).join('');
  const color=(...names)=>hex(channels(token(...names)));
  const {mix,contrast}=window.DS;
  const surface=color('ds-surface','card'), ink=color('ds-text','ink');
  const accent=color('ds-accent','accent'), bg=color('ds-bg','bg');
  const dark=document.documentElement.dataset.theme==='dark';
  const end=mix(accent,ink,dark ? .23 : .22);
  function textColor(fill,soft=false) {
    // Move the chosen token toward its luminance limit only if needed.
    const choices=[ink,surface,bg,color('ds-on-accent','btntxt')];
    let c=choices.sort((a,b)=>contrast(fill,b)-contrast(fill,a))[0];
    if(contrast(fill,c)<4.5) {
      // Middle tones can require the opposite polarity from the closest
      // theme token. Test lighter and darker variants, keeping the first fit.
      const {light,dark}=choices.reduce((ends,value)=>{
        const sum=channels(value).reduce((a,b)=>a+b,0);
        if(sum<ends.min){ends.dark=channels(value);ends.min=sum;}
        if(sum>ends.max){ends.light=channels(value);ends.max=sum;}
        return ends;
      },{min:Infinity,max:-Infinity});
      for(let i=1;i<=32;i++) {
        const bright=hex(light.map(v=>v+i*8)),deep=hex(dark.map(v=>v-i*8));
        c=contrast(fill,bright)>contrast(fill,deep)?bright:deep;
        if(contrast(fill,c)>=4.5) break;
      }
    }
    if(soft) for(let i=32;i>0;i-=2) {
      const muted=mix(c,fill,i/100);
      if(contrast(fill,muted)>=4.5) return muted;
    }
    return c;
  }
  const set=(k,c)=>root.style.setProperty('--st-'+k,c);
  set('accent',accent);
  set('on',textColor(accent));
  set('surface',surface);
  set('sub',textColor(surface,true));
  set('label',window.DS.ensure(color('ds-accent-text','accent'),surface,4.5,ink));
  [.035,.275,.53,.77,1].forEach((fraction,i)=>{
    const fill=mix(surface,end,fraction);
    set('bg'+i,fill);
    set('ink'+i,textColor(fill));
    set('dim'+i,textColor(fill,true));
  });
}

// Older sessions have no pause boundaries. For new pauses retain just the
// timing boundaries on the active timer, then on the newly completed session.
// Normal app saves handle these optional fields. No external store or migration.
let prior;
function trackTimer(state) {
  const m=state.timer;
  if(!m) { prior=null; return; }
  const block=m.mode==='pomo' && m.pomo ? m.pomo.bstart : m.t0;
  const last=state.sess?.at(-1);
  const before=prior;
  if(before && before.timer===m) {
    const ended=last && last!==before.last && last.t0===before.block;
    if(ended && m.studySpans?.length) {
      const spans=m.studySpans.slice();
      if(before.running && last.t1>before.start) spans.push([before.start,last.t1]);
      const pauses=[];
      for(let i=1;i<spans.length;i++) if(spans[i][0]>spans[i-1][1]) pauses.push([spans[i-1][1],spans[i][0]]);
      if(spans.length && spans.at(-1)[1]<last.t1) pauses.push([spans.at(-1)[1],last.t1]);
      if(pauses.length) last.studyPauses=pauses;
    }
    if(!m.active || before.block!==block || ended || (m.pomo && m.pomo.phase!=='focus')) {
      if(m.studySpans) delete m.studySpans;
    } else if(before.running && !m.running && m.sess>before.elapsed) {
      (m.studySpans??=[]).push([before.start,before.start+(m.sess-before.elapsed)]);
    }
    if(before.running!==m.running || before.elapsed!==m.sess || before.last!==last) ledger.invalidate();
  }
  prior={timer:m,block,last,running:m.running,elapsed:m.sess,start:m.start};
}

function attach() {
  const state=window.__estudos.state();
  trackTimer(state);
  refreshStages();
  if(root?.isConnected) return;
  root=null;
  if(state.ui.page!=='ind') return;
  const original=page.querySelector('[data-pt="ind"]')?.closest('.sgm');
  if(!original) return;

  const current=today();
  if((current!==lastDate && selected===lastDate) || month>monthOf(current)) { selected=current; month=monthOf(current); }
  if(current!==lastDate && range[1]===lastDate) range=[offset(current,-6),current];
  lastDate=current;
  root=document.createElement('div');
  root.className='st-insights';
  root.innerHTML='<div class="st-views" role="group" aria-label="Visões da análise">'+views.map((label,i)=>
    `<button type="button" data-view="${i}" aria-pressed="false">${label}</button>`
  ).join('')+'</div><div class="st-body"></div>';
  original.before(root);
  root.addEventListener('click',click);
  root.addEventListener('keydown',keydown);
  root.addEventListener('change',rangeChange);
  palette();
  selectView(view);
}

function init() {
  page=document.getElementById('page');
  if(!page || !window.__estudos || !window.DS) return;
  initStages();
  new MutationObserver(attach).observe(page,{childList:true});
  new MutationObserver(palette).observe(document.documentElement,{
    attributes:true,attributeFilter:['data-theme','data-skin','data-family','data-surface','data-glass','style']
  });
  // Edits to existing rows keep their IDs and array lengths.
  const changed=e=>{
    if(e.target.closest('[data-dl], [data-a="saveLog"], [data-a="doDelLog"], [data-a="editLog"], #l-time, #l-date')) ledger.invalidate();
  };
  document.addEventListener('click',changed,true);
  document.addEventListener('change',changed,true);
  document.addEventListener('visibilitychange',tick);
  attach();
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
else init();
})();

