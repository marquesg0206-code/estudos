(function(root){
  'use strict';
  // Only use the fresh Auth response. Never read a plan from backups or editable profile fields.
  function entitlement(user,owner,now=Date.now()){
    if(!owner||user?.id!==owner)throw Error('Conta alterada. Reabra o aplicativo.');
    const data=user.app_metadata;
    const until=Date.parse(data?.estudos_pro_until);
    return data?.estudos_plan==='pro'&&Number.isFinite(until)&&until>now?until:0;
  }
  const positive=n=>Number.isFinite(n)&&n>0?n:0;
  function report(s,today,add){
    const limit=positive(s.plus?.dailyLimit)||240;
    function period(start,end){
      let min=0,q=0,errors=0;
      const days=new Set();
      for(const l of s.logs){
        if(!(l.date>=start&&l.date<=end))continue;
        min+=positive(l.min);q+=positive(l.q);errors+=Math.min(positive(l.q),positive(l.err));
        if(positive(l.min)||positive(l.q))days.add(l.date);
      }
      return {min,q,days:days.size,rate:q?Math.round(100*(q-errors)/q):null};
    }
    const future=Array.from({length:7},(_,i)=>{
      const date=add(today,i+1),off=!!s.plus?.daysOff?.[date];
      const min=s.cards.reduce((n,c)=>n+(c.date===date&&!c.event&&c.status!=='done'?positive(c.min)||60:0),0);
      return {date,min,off,excess:Math.max(0,min-(off?0:limit))};
    });
    return {previous:period(add(today,-13),add(today,-7)),recent:period(add(today,-6),today),future,limit};
  }
  function example(today,add){
    return report({logs:[{date:today,min:90,q:30,err:6},{date:add(today,-2),min:80,q:20,err:4},
      {date:add(today,-8),min:120,q:40,err:12}],plus:{dailyLimit:90,daysOff:{[add(today,3)]:true}},
      cards:[60,120,0,80,45,90,30].flatMap((min,i)=>min?[{date:add(today,i+1),min}]:[])},today,add);
  }
  function renderReport(model){
    const {previous,recent,future,limit}=model;
    const row=(name,k,fmt=n=>n)=>'<tr><th scope="row">'+name+'</th><td>'+fmt(previous[k])+'</td><td>'+fmt(recent[k])+'</td></tr>';
    const excess=future.reduce((n,d)=>n+d.excess,0);
    return '<h3>Últimos 14 dias</h3><table><thead><tr><th>Indicador</th><th>7 dias anteriores</th><th>Últimos 7 dias</th></tr></thead><tbody>'+
      row('Estudo','min',n=>Math.round(n)+' min')+row('Dias ativos','days')+row('Questões','q')+row('Acertos','rate',n=>n==null?'—':n+'%')+
      '</tbody></table><h3>Próximos 7 dias</h3><p>Limite diário de '+limit+' min. '+
      (excess?'Redistribua '+excess+' min para respeitar o limite e os descansos.':'As atividades previstas cabem nos dias disponíveis.')+'</p>'+
      future.map(d=>'<div class="study-load"><span>'+d.date.slice(8)+'/'+d.date.slice(5,7)+'</span><progress aria-label="Carga prevista em minutos" max="'+limit+'" value="'+Math.min(limit,d.min)+'"></progress><span>'+
      (d.off?'Descanso':d.min+' min')+(d.excess?' · +'+d.excess+' min':'')+'</span></div>').join('');
  }
  async function open(getState,today,add){
    if(document.getElementById('study-plans'))return;
    const dialog=document.createElement('dialog');
    dialog.id='study-plans';dialog.className='study-start';
    dialog.setAttribute('aria-labelledby','plans-title');
    document.body.append(dialog);
    dialog.onclose=()=>dialog.remove();
    const button=(key,title)=>'<button type="button" class="btn ghost" data-plan-action="'+key+'">'+title+'</button>';
    const finish=button('close','Fechar');
    let until=0,failed=false,subscription=null;
    const billing=root.StudyBilling;
    function menu(){
      const active=until>Date.now();
      dialog.innerHTML='<form><small>ASTRA</small><h2 id="plans-title">Planos</h2>'+
        (failed?'<p role="alert">Não foi possível confirmar o plano. Confira a conexão e tente novamente.</p>': '')+
        '<section><h3>Gratuito '+(!failed&&!active?'· Atual':'')+'</h3><p>Planejamento, foco, questões, simulados, redações, flashcards, análises e backups. A sincronização requer uma conta.</p></section>'+
        '<section class="plans-pro"><h3>Pro '+(active?'· Ativo':'')+'</h3><p>Tudo do Gratuito, mais o comparativo de desempenho dos últimos 14 dias e a previsão de carga dos próximos 7 dias.</p>'+
        (active?'<p>Acesso até '+new Date(until).toLocaleDateString('pt-BR')+'.</p>':subscription?'<p>Pro inativo.</p>':'<p>Assinaturas ainda não disponíveis.</p>')+'</section>'+
        billing.controls(subscription,button)+
        (failed?button('retry','Verificar novamente'):'')+button('report',active?'Ver meu relatório':'Ver exemplo do Pro')+finish+'</form>';
      dialog.querySelector('button').focus();
    }
    async function verify(){
      failed=false;until=0;subscription=null;
      dialog.innerHTML='<form><h2 id="plans-title">Planos</h2><p role="status">Verificando acesso…</p>'+finish+'</form>';
      if(root.StudyProfiles.owner){
        try{
          if(billing.enabled){
            subscription=await root.EstudosCloud.billing('status');
            until=subscription.until;
          }else until=await root.EstudosCloud.planAccess();
        }catch{failed=true;}
      }
      if(dialog.open)menu();
    }
    dialog.onclick=e=>{
      const action=e.target.closest('[data-plan-action]')?.dataset.planAction;
      if(['month','year','portal'].includes(action))return billing.redirect(dialog,action);
      if(action==='close')dialog.close();
      if(action==='retry')verify();
      if(action==='back')menu();
      if(action!=='report')return;
      if(!root.StudyProfiles.current())return root.StudyProfiles.reload();
      if(until&&until<=Date.now())return verify();
      const model=until?report(getState(),today,add):example(today,add);
      dialog.innerHTML='<form><small>ASTRA PRO</small><h2 id="plans-title">'+(until?'Meu relatório':'Exemplo com dados fictícios')+'</h2>'+
        renderReport(model)+button('back','Voltar aos planos')+finish+'</form>';
      dialog.querySelector('button').focus({preventScroll:true});dialog.scrollTop=0;
    };
    dialog.showModal();await verify();
  }
  root.StudyPlans={open,entitlement,report,example};
})(typeof window==='undefined'?globalThis:window);
