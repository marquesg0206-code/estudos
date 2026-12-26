/* Os anexos são adicionados sem substituir arquivos locais de mesmo nome. */
window.EstudosBackup = (() => {
  'use strict';
  const stores = [[window.StudyProfiles.key('estudos_fc_media'),'m'],[window.StudyProfiles.key('estudos-materials-v1'),'pdf']];
  function access(i, write, run) {
    const [name,table] = stores[i];
    return new Promise((resolve,reject)=>{
      const req = indexedDB.open(name,1);
      req.onupgradeneeded = () => req.result.createObjectStore(table,i ? {keyPath:'id'} : undefined);
      req.onerror = () => reject(req.error);
      req.onsuccess = () => {
        const db=req.result, tx=db.transaction(table,write?'readwrite':'readonly');
        tx.onabort=()=>reject(tx.error || Error('Falha ao gravar anexos.'));
        try {
          const result=run(tx.objectStore(table));
          tx.oncomplete=()=>resolve(result());
        } catch(e){tx.abort();reject(e);}
        finally {db.close();}
      };
    });
  }
  async function files() {
    return (await Promise.all(stores.map((_,i)=>access(i,false,s=>{
      const keys=s.getAllKeys(), values=s.getAll();
      return ()=>values.result.map((v,k)=>i ?
        {i,key:v.id,name:v.name,topic:v.topic,blob:v.blob} :
        {i,key:keys.result[k],blob:v});
    })))).flat();
  }
  async function pack(state) {
    const zip=new JSZip(), list=[];
    zip.file('dados.json',JSON.stringify(state));
    for(const {blob,...entry} of await files()){
      if(!(blob instanceof Blob)) throw Error('Anexo ilegível.');
      zip.file('arquivos/'+list.length,blob);
      list.push({...entry,type:blob.type,size:blob.size});
    }
    zip.file('anexos.json',JSON.stringify(list));
    return zip.generateAsync({type:'blob'});
  }
  async function unpack(file) {
    const zip=await JSZip.loadAsync(file,{checkCRC32:true});
    const data=JSON.parse(await zip.file('dados.json').async('string'));
    const list=JSON.parse(await zip.file('anexos.json').async('string'));
    if(!Array.isArray(list)) throw Error('Índice inválido.');
    const existing=new Map((await files()).map(x=>[x.i+':'+x.key,x]));
    const additions=[], seen=new Set();
    for(const [n,item] of list.entries()){
      const {i,key,type,name,topic,size}=item, id=i+':'+key;
      if(![0,1].includes(i)||typeof key!=='string'||!key||seen.has(id)||typeof type!=='string'||
        (i===1&&(typeof name!=='string'||typeof topic!=='string'||type!=='application/pdf'))) throw Error('Anexo inválido.');
      seen.add(id);
      const bytes=await zip.file('arquivos/'+n).async('uint8array');
      if(bytes.length!==size) throw Error('Arquivo incompleto.');
      const prior=existing.get(id);
      if(prior){
        const local=new Uint8Array(await prior.blob.arrayBuffer());
        if(local.length!==size||!bytes.every((v,k)=>v===local[k])||prior.topic!==topic||prior.name!==name)
          throw Error('Conflito de anexos');
      }else additions.push({i,key,name,topic,blob:new Blob([bytes],{type})});
    }
    return {data,additions};
  }
  async function add(entries) {
    const done=[];
    async function undo(){
      for(const [i,group] of done) await access(i,true,s=>{
        group.forEach(x=>s.delete(x.key));return ()=>{};
      });
    }
    try {
      for(const i of [0,1]){
        const group=entries.filter(x=>x.i===i);
        if(!group.length) continue;
        await access(i,true,s=>{
          for(const {key,name,topic,blob} of group) {
            if(i) s.add({id:key,name,topic,blob}); else s.add(blob,key);
          }
          return ()=>{};
        });
        done.push([i,group]);
      }
      return undo;
    }catch(e){await undo();throw e;}
  }
  return {pack,unpack,add};
})();
