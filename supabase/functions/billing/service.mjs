// Sandbox only. The account ID comes from Auth, never from the request body.
export function billing({stripe,authenticate,site,prices,clock=Date.now}){
  const origin=new URL(site).origin;
  const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization,apikey,content-type',
    'Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store'};
  const reply=(data,status=200)=>Response.json(data,{headers,status});
  return async req=>{
    if(req.headers.get('origin')!==origin)return reply({},403);
    if(req.method==='OPTIONS')return new Response(null,{headers,status:204});
    if(req.method!=='POST')return reply({},405);
    try{
      const auth=req.headers.get('authorization');
      if(!auth?.startsWith('Bearer '))return reply({},401);
      const user=await authenticate(auth);
      if(!/^[a-f0-9-]{36}$/i.test(user?.id||''))return reply({},401);
      const {action}=await req.json();
      if(!['status','month','year','portal'].includes(action))return reply({},400);
      const id=user.id, now=Math.floor(clock()/1000);
      const found=await stripe.customers.search({query:"metadata['estudos_owner']:'"+id+"'",limit:2});
      if(found.data.length>1)return reply({},409);
      let customer=found.data[0];
      if(!customer&&['month','year'].includes(action)){
        customer=await stripe.customers.create({metadata:{estudos_owner:id}},{idempotencyKey:'estudos-customer-'+id});
      }
      if(customer&&(customer.livemode!==false||customer.metadata.estudos_owner!==id))return reply({},403);
      const back=new URL(site);
      back.searchParams.set('estudos_planos','retorno');
      if(action==='portal'){
        if(!customer)return reply({},409);
        const portal=await stripe.billingPortal.sessions.create({customer:customer.id,return_url:back.href});
        return reply({url:portal.url});
      }
      const subs=customer?await stripe.subscriptions.list({customer:customer.id,status:'all',limit:100,expand:['data.latest_invoice']}):{data:[]};
      if(subs.has_more)return reply({},409);
      const pending=subs.data.filter(s=>s.customer===customer.id&&!s.livemode&&!['canceled','incomplete_expired'].includes(s.status));
      let until=0;
      for(const sub of pending){
        if(sub.status!=='active'||sub.latest_invoice?.status!=='paid'||sub.metadata.estudos_owner!==id)continue;
        for(const item of sub.items.data){
          if(Object.values(prices).includes(item.price.id)&&item.current_period_end>now)until=Math.max(until,item.current_period_end);
        }
      }
      if(pending.length){
        return action==='status'?reply({until:until*1000,manage:true}):reply({},409);
      }
      const offers={};
      for(const interval of ['month','year']){
        const price=await stripe.prices.retrieve(prices[interval]);
        if(price.livemode!==false||!price.active||price.currency!=='brl'||price.recurring?.interval!==interval||
           price.recurring.interval_count!==1||price.recurring.usage_type!=='licensed'||!Number.isSafeInteger(price.unit_amount)||price.unit_amount<=0)return reply({},503);
        offers[interval]=price.unit_amount;
      }
      if(action==='status')return reply({offers,until:0,manage:false});
      const sessions=await stripe.checkout.sessions.list({customer:customer.id,status:'open',limit:10});
      const open=sessions.data.find(s=>s.mode==='subscription');
      if(open){
        if(open.client_reference_id!==id||open.metadata?.price!==prices[action])return reply({conflict:true},409);
        return reply({url:open.url});
      }
      const cancel=new URL(back);cancel.searchParams.set('estudos_planos','cancelado');
      const session=await stripe.checkout.sessions.create({
        mode:'subscription',customer:customer.id,client_reference_id:id,metadata:{price:prices[action]},
        subscription_data:{metadata:{estudos_owner:id}},line_items:[{price:prices[action],quantity:1}],
        success_url:back.href,cancel_url:cancel.href
      },{idempotencyKey:'estudos-checkout-'+id+'-'+Math.floor(now/600)});
      return reply({url:session.url});
    }catch{return reply({},503);}
  };
}
