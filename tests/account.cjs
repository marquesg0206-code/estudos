// Exercise the account handlers without contacting a server or using browser data.
const assert=require('node:assert/strict'),vm=require('node:vm');
const src=require('node:fs').readFileSync(__dirname+'/../assets/profiles.js','utf8')+';'+require('node:fs').readFileSync(__dirname+'/../assets/sync.js','utf8');
const tick=()=>new Promise(resolve=>setImmediate(resolve));
async function setup(hash='',owner=null,store=new Map(),remote=[]){
  const calls=[],events={},prefix='estudos.cloud.v1.';
  if(owner)store.set(prefix+'owner',JSON.stringify(owner));
  let form,submit,msg,help;
  const box={
    setAttribute(){},showModal(){this.open=true;},
    set innerHTML(html){
      this.html=html;
      submit={};msg={};help={};
      form={elements:{email:{},password:{},repeat:{}},
        querySelector:q=>q.includes('status')?msg:q.includes('submit')?submit:q.includes('help')?help:{focus(){}}};
    },querySelector:()=>form
  };
  const location={reload(){this.reloaded=true;},origin:'https://example.org',pathname:'/estudos/',search:'',hash};
  const ctx={location,URLSearchParams,AbortController,setTimeout,clearTimeout,setInterval(){},
    history:{replaceState(){location.hash='';}},
    navigator:{},document:{documentElement:{},hidden:true,addEventListener(){},querySelector:()=>null,body:{append(){}},createElement:()=>box},
    localStorage:{removeItem:k=>store.delete(k),getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},
    addEventListener:(n,f)=>events[n]=f,__estudos:{validateBackup:d=>assert.ok(Array.isArray(d.cards)),render(){},restoring:()=>false},
    fetch:async(u,o)=>{
      const url=new URL(u);
      calls.push([o.method,url.pathname,url.searchParams.get('redirect_to')]);
      if(url.pathname.endsWith('/estudos_sync'))return Response.json(remote);
      if(url.pathname.endsWith('/logout'))return new Response(null,{status:204});
      if(url.pathname.endsWith('/token'))return Response.json({access_token:'mock',user:{id:'demo',email:'demo@example.org'}});
      return Response.json({email:'demo@example.org'});
    }};
  ctx.window=ctx;vm.runInNewContext(src,ctx);
  if(hash)events.DOMContentLoaded();else ctx.EstudosCloud.account();
  await tick();
  return {profiles:ctx.StudyProfiles,calls,location,store,box,step:step=>form.onclick({target:{dataset:{step}}}),
    message:()=>msg.textContent,send:async(repeat='test1234')=>{
      form.elements.email.value='demo@example.org';form.elements.password.value='test1234';form.elements.repeat.value=repeat;
      await form.onsubmit({preventDefault(){}});
    }};
}
(async()=>{
  const a=await setup();
  a.step('signup');await a.send('different');assert.equal(a.calls.length,0);
  await a.send();assert.deepEqual(a.calls[0],['POST','/auth/v1/signup','https://example.org/estudos/']);
  a.step('forgot');await a.send();assert.equal(a.calls[1][1],'/auth/v1/recover');
  await a.send();assert.ok(a.location.reloaded);
  const active=await setup('',null,a.store);
  assert.equal(active.profiles.owner,'demo');
  await active.send();assert.ok(active.location.reloaded);
  assert.equal(a.store.has('estudos.cloud.v1.session'),false);
  const b=await setup('#access_token=mock&type=recovery');
  assert.equal(b.location.hash,'');await b.send();
  assert.deepEqual(b.calls.map(c=>c.slice(0,2)),[['GET','/auth/v1/user'],['PUT','/auth/v1/user'],['POST','/auth/v1/logout']]);
  assert.equal(b.store.size,0);
  const expired=await setup('#error=access_denied&error_code=otp_expired');
  assert.match(expired.message(),/expirado/);assert.equal(expired.calls.length,0);
  const main='estudos_soldado_pe_v1',disk=new Map([[main,'legacy']]);
  const guest=await setup('','another',disk,[{owner:'demo',state:{cards:[],name:'Ana'}}]);
  assert.notEqual(guest.profiles.main(),main);
  await guest.send();
  assert.equal(disk.get(main),'legacy');
  const user=await setup('',null,disk);
  assert.equal(JSON.parse(disk.get(user.profiles.main())).name,'Ana');
  assert.notEqual(user.profiles.key('estudos_fc_media'),guest.profiles.key('estudos_fc_media'));
  assert.equal(user.profiles.main('another'),main);
  assert.equal(guest.profiles.current(),false);
  await user.send();
  assert.equal(user.profiles.current(),false);
  assert.equal((await setup('',null,disk)).profiles.main(),guest.profiles.main());
  for(const row of [{owner:'other',state:{cards:[]}},{owner:'demo',state:{}}]){
    const failed=await setup('',null,new Map(),[row]);await failed.send();
    assert.equal(failed.store.size,0);
  }
  console.log('Conta, recuperação e vínculo simulados OK');
})().catch(err=>{console.error(err);process.exitCode=1;});
