(() => {
  'use strict';
  const url = 'https://yobgcotlupbrzpycrbyw.supabase.co';
  const key = 'sb_publishable_ngvKy04ovOjYpNXXNcuEQw_WjsX4uFu';
  const prefix = 'estudos.cloud.v1.';
  const fields = ['topics','cards','logs','sess','fc','workflow','knowledge','ach','foco','plus','rev','ans','myqs','sim','red','subj','exam','seq'];
  const read = k => JSON.parse(localStorage.getItem(prefix+k) || 'null');
  const write = (k,v) => localStorage.setItem(prefix+k,JSON.stringify(v));
  let staleTab = false;
  window.addEventListener('storage', e => {
    if(e.key==='estudos_soldado_pe_v1'||e.key===prefix+'session'||e.key===prefix+'base'){staleTab=true;status('Outra aba atualizou o app. Reabra esta aba antes de sincronizar.');}
  });
  let session = read('session'), busy = false, message = '', pending = null;
  const choices = new Map();
  const equal = (a,b) => JSON.stringify(a)===JSON.stringify(b);
  const object = v => v && typeof v==='object' && !Array.isArray(v);
  function merge(base, local, cloud, path) {
    if(equal(local,cloud)||equal(base,cloud))return local;
    if(equal(base,local))return cloud;
    if(path==='seq'||path==='fc.seq')return Math.max(local||0,cloud||0);
    if(object(local)&&object(cloud)&&(base===undefined||object(base))){
      const out=Object.create(null);
      for(const k of new Set([...Object.keys(local),...Object.keys(cloud)])){
        if(['__proto__','prototype','constructor'].includes(k))throw Error('Campo incompatível no backup.');
        const v=merge(base?.[k],local[k],cloud[k],path?path+'.'+k:k);
        if(v!==undefined)out[k]=v;
      }
      return out;
    }
    if(Array.isArray(local)&&Array.isArray(cloud)&&(base===undefined||Array.isArray(base))){
      const lists=[base||[],local,cloud];
      if(lists.every(a=>a.every(v=>object(v)&&v.id!=null)&&new Set(a.map(v=>v.id)).size===a.length)){
        const [b,l,c]=lists.map(a=>new Map(a.map(v=>[v.id,v])));
        return [...new Set([...l.keys(),...c.keys()])].map(id=>merge(b.get(id),l.get(id),c.get(id),path+'['+id+']')).filter(v=>v!==undefined);
      }
    }
    const signature=JSON.stringify([path,base,local,cloud]);
    if(choices.has(signature))return choices.get(signature)==='local'?local:cloud;
    throw Object.assign(Error('Há duas versões. Compare em Metas → Backup.'),{conflict:{path,local,cloud,signature}});
  }
  const state = () => window.__estudos.state();
  function snapshot(){
    const s=state(), data={};
    for(const k of fields)if(s[k]!==undefined)data[k]=structuredClone(s[k]);
    if(data.plus)delete data.plus.bk;
    return data;
  }
  function apply(data){
    const s=state(), bk=s.plus?.bk, updated={...s};
    for(const k of fields){if(k in data)updated[k]=data[k];else delete updated[k];}
    if(bk)updated.plus={...updated.plus,bk};
    localStorage.setItem('estudos_soldado_pe_v1',JSON.stringify(updated));
    window.location.reload();
  }
  async function request(path,method,body,token){
    const r=await fetch(url+path,{method,headers:{apikey:key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),Prefer:'return=representation'},body:body===undefined?undefined:JSON.stringify(body)});
    if(!r.ok){const e=await r.json().catch(()=>({}));throw Error(e.msg||e.message||e.error_description||'Falha de conexão.');}
    return r.json();
  }
  async function token(){
    if(session.expires_at*1000>Date.now()+60000)return session.access_token;
    session=await request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:session.refresh_token});
    write('session',session);return session.access_token;
  }
  const editing=()=>state().timer?.active||document.activeElement?.matches('textarea,input:not([type=button]),[contenteditable=true]')||document.querySelector('#modal.open');
  async function sync(manual){
    if(staleTab||busy||!session||!window.__estudos||document.hidden||(!manual&&(pending||editing())))return;
    if(!navigator.onLine){status('Offline · alterações neste aparelho.');return;}
    busy=true;
    try{
      const auth=await token(), owner=session.user.id;
      if(read('owner')!==owner)throw Error('Esta conta não foi vinculada a este aparelho.');
      const base=read('base'), endpoint='/rest/v1/estudos_sync', filter='?owner=eq.'+encodeURIComponent(owner);
      const [remote]=await request(endpoint+filter+'&select=revision,state','GET',undefined,auth);
      const local=snapshot(), next=remote?merge(base?.state,local,remote.state,''):local;
      const changed=!equal(next,local);
      if(changed&&editing()){status('Aguardando o fim da edição ou da sessão de foco.');return;}
      let revision=remote?.revision||0;
      if(!remote||!equal(remote.state,next)){
        const rows=remote?await request(endpoint+filter+'&revision=eq.'+revision,'PATCH',{revision:revision+1,state:next},auth):
          await request(endpoint,'POST',{owner,revision:1,state:next},auth);
        if(!rows.length)throw Error('Outro aparelho acabou de salvar. Tente novamente.');
        revision++;
      }
      if(staleTab||!equal(local,snapshot())||(changed&&editing())){status('Alterações locais pendentes.');return;}
      if(changed){
        // Persist the merged study state before advancing its reconciliation baseline.
        const previous=read('base');
        try{apply(next);write('base',{revision,state:next});}
        catch(e){if(previous)write('base',previous);throw e;}
      }else if(base?.revision!==revision||!equal(base?.state,next))write('base',{revision,state:next});
      choices.clear();pending=null;status('Sincronizado às '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}));
    }catch(e){pending=e.conflict||null;status(e.conflict?e.message:'Sincronização pendente · '+e.message);}
    finally{busy=false;}
  }
  function status(text){message=text;const el=document.getElementById('cloud-status');if(el)el.textContent=text;const box=document.getElementById('cloud-conflict');if(box){
    box.hidden=!pending;if(pending)box.querySelector('pre').textContent=pending.path+'\n\nNeste aparelho:\n'+JSON.stringify(pending.local??'(removido)',null,2)+'\n\nNa conta:\n'+JSON.stringify(pending.cloud??'(removido)',null,2);
  }}
  function panel(){
    queueMicrotask(()=>status(message));
    return '<section class="panel w"><h3>Sincronizar aparelhos</h3><p class="muted">Use a mesma conta no tablet e no PC. O progresso é salvo online. PDFs ficam neste aparelho.</p>'+
      (session?'<button class="btn" data-cloud="sync">Sincronizar agora</button> <button class="btn ghost" data-cloud="out">Desconectar</button>':
      '<label class="f" for="cloud-email">E-mail</label><input class="inp" id="cloud-email" type="email" autocomplete="email"><label class="f" for="cloud-pass">Senha da conta de estudos</label><input class="inp" id="cloud-pass" type="password" autocomplete="current-password"><div class="row"><button class="btn" data-cloud="login">Entrar e sincronizar</button><button class="btn ghost" data-cloud="signup">Criar conta</button></div>')+
      '<p id="cloud-status" role="status"></p><div id="cloud-conflict" hidden><pre style="white-space:pre-wrap;overflow:auto;max-height:260px"></pre><button class="btn ghost" data-cloud="local">Usar versão deste aparelho</button> <button class="btn ghost" data-cloud="remote">Usar versão da conta</button></div></section>';
  }
  document.addEventListener('click',async e=>{
    const button=e.target.closest('[data-cloud]');if(!button||busy)return;
    const action=button.dataset.cloud;
    if(action==='sync')return sync(true);
    if(action==='local'||action==='remote'){if(pending){choices.set(pending.signature,action);pending=null;await sync(true);}return;}
    if(action==='out'){write('session',null);session=null;choices.clear();pending=null;message='Desconectado.';window.__estudos.render();return;}
    const email=document.getElementById('cloud-email').value.trim(),password=document.getElementById('cloud-pass').value;
    if(!email||!password){status('Preencha o e-mail e a senha.');return;}
    busy=true;
    try{
      const res=await request(action==='signup'?'/auth/v1/signup':'/auth/v1/token?grant_type=password','POST',{email,password});
      if(!res.access_token){status('Confira o e-mail de confirmação e depois entre aqui.');return;}
      if(read('owner')&&read('owner')!==res.user.id)throw Error('Este perfil do navegador já tem dados de outra conta. Use outro perfil para a nova conta.');
      write('owner',res.user.id);write('session',res);session=res;message='Conta conectada.';window.__estudos.render();
    }catch(err){status(err.message);}finally{busy=false;}
    if(session)sync(true);
  });
  function schedule(){if(navigator.locks)navigator.locks.request(prefix+'sync',{ifAvailable:true},lock=>lock&&sync(false));else sync(false);}
  window.EstudosCloud={panel};setInterval(schedule,15000);window.addEventListener('online',schedule);window.addEventListener('focus',schedule);
})();
