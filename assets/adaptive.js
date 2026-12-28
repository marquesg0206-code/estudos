/* Cálculos locais. Nenhuma função altera os registros recebidos. */
(function(root){
  'use strict';
  const key=(subj,title)=>JSON.stringify([subj,String(title||'').trim().toLowerCase()]);
  function streak(days,off,today,addDays){
    const active=new Set(days.filter(d=>d<=today&&!off?.[d]));
    const calendar=[...new Set([...active,...Object.keys(off||{}).filter(d=>off[d]&&d<=today)])].sort();
    let cur=0,best=0,prev;
    for(const d of calendar){
      if(prev&&addDays(prev,1)!==d)cur=0;
      if(active.has(d))cur++;
      best=Math.max(best,cur);prev=d;
    }
    if(prev && prev<addDays(today,-1))cur=0;
    return {cur,best,total:active.size};
  }
  function analyze(s,today,start,daysLeft){
    const stats=new Map(), pending=new Map(), goal=s.plus?.goal||{h:10,q:100};
    const limit=Number.isInteger(s.plus?.dailyLimit)?Math.max(15,Math.min(720,s.plus.dailyLimit)):240;
    const final=daysLeft>0 && daysLeft<=30;
    for(const a of s.ans||[]){
      if(typeof a.ok!=='boolean'||!a.subj)continue;
      const id=key(a.subj,a.topic);
      const t=stats.get(id)||{subj:a.subj,title:a.topic||'Sem assunto',total:0,correct:0};
      t.total++; t.correct+=Number(a.ok); t.errors=t.total-t.correct;
      t.rate=Math.round(t.correct*100/t.total);
      stats.set(id,t);
    }
    let studied=0,minutes=0,questions=0;
    for(const l of s.logs){
      if(l.date<start||l.date>today)continue;
      minutes+=Number(l.min)||0;questions+=Number(l.q)||0;
      if(l.date===today)studied+=Number(l.min)||0;
    }
    const off=s.plus?.daysOff||{}, resting=!!off[today];
    let days=Math.max(1,Math.min(daysLeft,7-Math.round((Date.parse(today)-Date.parse(start))/86400000)));
    const horizon=days;
    for(let i=0;i<horizon;i++)if(off[new Date(Date.parse(today)+i*86400000).toISOString().slice(0,10)])days--;
    days=Math.max(1,days);
    const required=Math.max(0,Math.ceil((goal.h*60-minutes)/days));
    const budget=daysLeft>0&&!resting?Math.min(required,Math.max(0,Math.floor(limit-studied))):0;
    const due=(s.plus?.rv||[]).filter(r=>!r.done&&r.due<=today);
    const review=Math.min(budget,Math.max(due.length*10,final?Math.ceil(budget/2):0));
    const byTopic=new Map(s.topics.map(t=>[t.id,t]));
    function score(c){
      const row=stats.get(key(c.subj,byTopic.get(c.topicId)?.title||c.title));
      const weak=row?.total>=3&&row.rate<70;
      return (weak?(final?10:5):0)+(c.imp==='alta'?4:c.imp==='media'?2:0)+(c.date<today?2:0);
    }
    const cards=s.cards.filter(c=>!c.event&&c.status!=='done');
    const scores=new Map(cards.map(c=>[c,score(c)]));
    cards.sort((a,b)=>scores.get(b)-scores.get(a)||a.date.localeCompare(b.date)||a.order-b.order);
    for(const c of cards){
      if(c.date>today||pending.has(c.subj))continue;
      pending.set(c.subj,c);
    }
    const ranking=[...stats.values()].sort((a,b)=>b.errors-a.errors||a.rate-b.rate);
    return {off,resting,ranking,limit,studied,final,budget,review,required,due:due.length,cards,
      next:resting?[]:[...pending.values()].slice(0,3),questions:daysLeft>0&&!resting?Math.ceil(Math.max(0,goal.q-questions)/days):0};
  }
  function pendingKind(c,today){
    if(c.event||c.status==='done'||!c.date)return null;
    return c.date===today?'today':c.date<today?'late':null;
  }
  function priority(a,b){
    return Number(b.imp==='alta')-Number(a.imp==='alta')||
      a.date.localeCompare(b.date)||(a.order||0)-(b.order||0);
  }
  function schedule(model,today,exam,addDays){
    const load=new Map(),moves=[],left=[];
    const minutes=c=>Math.max(1,Number(c.min)||60);
    const pending=model.cards.filter(c=>pendingKind(c,today)==='late').sort(priority);
    if(!pending.length)return {moves,left};
    for(const c of model.cards)if(!c.event&&c.status!=='done'&&c.date>today)
      load.set(c.date,(load.get(c.date)||0)+minutes(c));
    const dates=[];
    // Later empty days cannot win against enough earlier empty days.
    let empty=0;
    for(let day=addDays(today,1);day<exam;day=addDays(day,1)){
      if(model.off?.[day])continue;
      dates.push(day);
      if(!load.has(day)&&++empty===pending.length)break;
    }
    for(const card of pending){
      let day=null,least=Infinity;
      const cost=minutes(card);
      for(const date of dates){
        const used=load.get(date)||0;
        if(used<least&&used+cost<=model.limit){day=date;least=used;}
        if(!least)break;
      }
      if(!day){left.push(card);continue;}
      load.set(day,least+cost);
      moves.push({card,day});
    }
    return {moves,left};
  }
  root.EstudosAdaptive={analyze,schedule,streak,pendingKind,priority};
})(typeof window==='undefined'?globalThis:window);
