const fs=require('node:fs'), assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
for(const m of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) new Function(m[1]);
new Function(html.slice(html.indexOf('/* Plano de estudos:'),html.indexOf('</script>',html.indexOf('/* Plano de estudos:'))))();
const LS='test', S={v:1,exam:PLAN.EXAM,...PLAN.buildPlan(),logs:[],plus:{bk:{}}};
const old=JSON.stringify(S), data={...S,name:'Teste'};
let ok=true,full=false,broken=false,copy;
const storage=new Map([[LS,old]]);
const noop=()=>{};
const env={LS,S,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(full)throw Error('quota');storage.set(k,v)}},
 confirm:()=>ok,load:noop,render:()=>{if(broken){broken=false;throw Error('render')}},alert:noop,
 window:{EstudosCloud:{isBusy:()=>false,isStale:()=>false}},EstudosBackup:{add:async()=>noop},
 idb:async(mode,cb)=>cb({put:obj=>{copy=obj.data}}),PL:()=>S.plus,closeModal:noop,renderFocus:noop};
const run=new Function(...Object.keys(env),html.slice(html.indexOf('  function validateBackup'),html.indexOf("  $('#importfile').addEventListener"))+';return restoreBackup')(...Object.values(env));
(async()=>{
for(const patch of [{v:2},{logs:null},{topics:{}},{cards:[null]},{exam:'2027-02-30'},{topics:[]},{fc:{cards:1}}]){
 await assert.rejects(run({...data,...patch}),/incompatível/);assert.equal(storage.get(LS),old)
}
ok=false;await run(data);assert.equal(copy,undefined);ok=true;
full=true;await assert.rejects(run(data),/quota/);assert.equal(storage.get(LS),old);full=false;
broken=true;await assert.rejects(run(data),/render/);assert.equal(storage.get(LS),old);
await run(data);assert.equal(storage.get(LS),JSON.stringify(data));
await run(copy);assert.equal(storage.get(LS),old);
console.log('Backup OK',S.topics.length,S.cards.length)
})().catch(e=>{console.error(e.message.slice(0,200));process.exitCode=1});
