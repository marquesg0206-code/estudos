const assert=require('node:assert/strict');
const P=require('../assets/plan.js');
require('../assets/plans.js');
const {entitlement,report,example}=StudyPlans;
const now=Date.parse('2026-12-25T10:00:00Z');
const grant={estudos_plan:'pro',estudos_pro_until:'2026-12-25T11:00:00Z'};
const user={id:'a',app_metadata:grant};
assert.equal(entitlement(user,'a',now),now+3600000);
assert.equal(entitlement(user,'a',now+3600000),0);
assert.throws(()=>entitlement(user,'b',now));
assert.equal(entitlement({id:'a',user_metadata:grant},'a',now),0);
assert.equal(entitlement({id:'a',app_metadata:{estudos_plan:'pro'}},'a',now),0);
const today='2026-12-30';
const demo=example(today,P.addDays);
assert.equal(demo.recent.rate,80);assert.equal(demo.previous.rate,70);
assert.equal(demo.future[1].date,'2027-01-01');assert.equal(demo.future[1].excess,30);
const s={logs:[{date:'2026-12-16',min:999},{date:'2026-12-17',min:40},{date:'2026-12-24',min:30},{date:'2026-12-31',min:999}],
  plus:{daysOff:{'2027-01-01':true}},cards:[{date:'2027-01-01',min:45},{date:'2027-01-01',min:45,status:'done'},{date:'2027-01-01',min:45,event:true}]};
const before=JSON.stringify(s),model=report(s,today,P.addDays);
assert.equal(model.recent.rate,null);assert.equal(model.previous.min,40);assert.equal(model.recent.min,30);
assert.equal(model.future[1].excess,45);assert.equal(JSON.stringify(s),before);
console.log('Planos, validade, comparativo e descansos OK');
const fs=require('node:fs'),vm=require('node:vm');
async function verifyAccess(){
  const source=fs.readFileSync('assets/sync.js','utf8');
  const saved={user,access_token:'mock',expires_at:0};
  const calls=[];
  const ctx={StudyPlans,StudyProfiles:{owner:'a',current:()=>true,key:k=>k,sessionKey:'session'},
    document:{addEventListener(){}},location:{hash:''},URLSearchParams,AbortController,setTimeout,clearTimeout,
    localStorage:{getItem:k=>k==='session'?JSON.stringify(saved):null,setItem(){}},
    navigator:{locks:{request:(_,f)=>f()}},setInterval(){},addEventListener(){},
    fetch:async u=>{
      calls.push(new URL(u).pathname);
      if(u.includes('refresh_token'))return Response.json({...saved,access_token:'renewed'});
      return Response.json({id:'a',app_metadata:{}});
    }};
  ctx.window=ctx;vm.runInNewContext(source,ctx);
  assert.equal(await ctx.EstudosCloud.planAccess(),0);
  assert.deepEqual(calls,['/auth/v1/token','/auth/v1/user']);
}
verifyAccess().catch(err=>{console.error(err);process.exitCode=1;});
