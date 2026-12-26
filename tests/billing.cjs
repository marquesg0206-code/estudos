const assert=require('node:assert/strict');
(async()=>{
  const {billing}=await import('../supabase/functions/billing/service.mjs');
  const id='aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',site='https://example.org/estudos/';
  const owner={estudos_owner:id},customer={id:'cus_1',livemode:false,metadata:owner};
  const prices={month:'price_month',year:'price_year'};
  let open=[],customers=[],subs=[],created=0;
  const stripe={
    customers:{search:async()=>({data:customers}),create:async p=>{assert.deepEqual(p.metadata,owner);customers=[customer];return customer;}},
    prices:{retrieve:async key=>({active:true,currency:'brl',livemode:false,unit_amount:100,recurring:{interval:key.split('_')[1],interval_count:1,usage_type:'licensed'}})},
    subscriptions:{list:async()=>({data:subs})},
    checkout:{sessions:{list:async()=>({data:open}),create:async (p,o)=>{
      assert.equal(p.line_items[0].price,prices.month);assert.equal(p.customer,'cus_1');
      assert.equal(p.client_reference_id,id);assert.deepEqual(p.subscription_data.metadata,owner);
      assert.ok(o.idempotencyKey);assert.ok(p.cancel_url.startsWith(site));
      created++;open=[{...p,url:'https://checkout.stripe.com/mock'}];return open[0];
    }}},
    billingPortal:{sessions:{create:async p=>{assert.equal(p.customer,'cus_1');return {url:'https://billing.stripe.com/mock'};}}}
  };
  const service=billing({stripe,site,prices,clock:()=>100000,authenticate:async a=>a==='Bearer mock'?{id}:null});
  const send=(action,auth='Bearer mock',origin='https://example.org')=>service(new Request(site,{method:'POST',headers:{authorization:auth,origin},body:JSON.stringify({action,id:'another',price:'fake'})}));
  assert.equal((await send('month','Bearer wrong')).status,401);
  assert.equal((await send('month','Bearer mock','https://other.org')).status,403);
  assert.equal((await send('other')).status,400);
  assert.deepEqual((await (await send('status')).json()).offers,{month:100,year:100});
  assert.equal((await send('month')).status,200);
  assert.equal((await send('month')).status,200);assert.equal(created,1);
  assert.equal((await send('year')).status,409);
  const sub={customer:'cus_1',livemode:false,status:'active',metadata:owner,latest_invoice:{status:'paid'},items:{data:[{price:{id:prices.month},current_period_end:200}]}};
  async function check(change,until=0){
    subs=[{...sub,...change}];assert.equal((await (await send('status')).json()).until,until);
  }
  await check({},200000);assert.equal((await send('year')).status,409);
  await check({cancel_at_period_end:true},200000);
  await check({status:'canceled'});await check({status:'past_due'});
  await check({latest_invoice:{status:'open'}});await check({metadata:{estudos_owner:'other'}});
  await check({items:{data:[{price:{id:prices.month},current_period_end:99}]}});
  assert.equal((await send('portal')).status,200);
  customers=[{...customer,livemode:true}];assert.equal((await send('portal')).status,403);
  console.log('Checkout, portal, renovação e isolamento simulados OK');
})().catch(e=>{console.error(e);process.exitCode=1;});
