const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const src=['profiles','sync'].map(file=>fs.readFileSync(__dirname+'/../assets/'+file+'.js','utf8')).join(';');
const sessionKey='estudos.cloud.v1.session';
async function test(kind){
  const storage=new Map([[sessionKey,JSON.stringify({user:{id:'ana'},access_token:'mock',refresh_token:'mock',expires_at:0})]]);
  let reloads=0,timer;
  const ctx={AbortController,setTimeout,clearTimeout,URLSearchParams,
    location:{origin:'https://example.org',pathname:'/',hash:'',reload(){reloads++}},
    navigator:{onLine:true},document:{documentElement:{},querySelector:()=>null,getElementById:()=>null,addEventListener(){}},
    localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
    __estudos:{state:()=>({}),restoring:()=>false},addEventListener(){},setInterval(fn){timer=fn;},
    fetch:async()=>{
      if(kind==='offline')throw new TypeError();
      if(kind==='changed')storage.set(sessionKey,JSON.stringify({user:{id:'bia'},access_token:'other'}));
      return Response.json({error_code:'refresh_token_not_found'},{status:400});
    }};
  ctx.window=ctx;vm.runInNewContext(src,ctx);
  const key=ctx.StudyProfiles.main();
  storage.set(key,'progresso');
  timer();await new Promise(resolve=>setImmediate(resolve));
  assert.equal(storage.get(key),'progresso');
  assert.equal(reloads,kind==='expired'?1:0);
  assert.equal(JSON.parse(storage.get(sessionKey)||'null')?.user.id,kind==='expired'?undefined:kind==='changed'?'bia':'ana');
}
Promise.all(['expired','offline','changed'].map(test)).then(()=>console.log('Expiração, troca de conta e modo offline OK')).catch(e=>{console.error(e);process.exitCode=1;});
