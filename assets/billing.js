(function(root){
  'use strict';
  // Opt in only in a test build with the billing function installed.
  const enabled=document.querySelector('meta[name="estudos-billing"]')?.content==='stripe-test';
  const money=cents=>(cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  function controls(data,button){
    if(!enabled||!data)return '';
    const actions=data.manage?button('portal','Gerenciar assinatura de teste'):
      button('month','Mensal · '+money(data.offers.month))+button('year','Anual · '+money(data.offers.year));
    return '<section class="billing-test"><h3>Stripe · Ambiente de teste</h3><p>Simulação sem cobrança real. Não informe dados de cartão real.</p>'+
      actions+button('retry','Atualizar assinatura')+'<p role="status"></p></section>';
  }
  async function redirect(dialog,action){
    const section=dialog.querySelector('.billing-test');
    if(!section||section.getAttribute('aria-busy')==='true')return;
    section.setAttribute('aria-busy','true');
    const msg=section.querySelector('[role=status]');
    msg.textContent='Abrindo o Stripe…';
    try{
      const result=await root.EstudosCloud.billing(action);
      const url=new URL(result.url);
      const expected=action==='portal'?'https://billing.stripe.com':'https://checkout.stripe.com';
      if(url.origin!==expected||url.username||url.password)throw Error();
      if(dialog.open&&section.isConnected&&root.StudyProfiles.current())location.assign(url.href);
    }catch{
      msg.textContent='Não foi possível abrir essa opção. Atualize a assinatura. Se já abriu outro plano, conclua ou aguarde a expiração daquela sessão.';
    }finally{section.removeAttribute('aria-busy');}
  }
  root.StudyBilling={enabled,controls,redirect};
})(window);
