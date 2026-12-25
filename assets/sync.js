(() => {
  'use strict';
  const url = 'https://yobgcotlupbrzpycrbyw.supabase.co';
  const key = 'sb_publishable_ngvKy04ovOjYpNXXNcuEQw_WjsX4uFu';
  const prefix = 'estudos.cloud.v1.';
  const fields = ['topics','cards','logs','sess','fc','workflow','knowledge','ach','foco','plus','rev','ans','myqs','sim','red','subj','exam','seq'];
  const read = k => JSON.parse(localStorage.getItem(prefix+k) || 'null');
  const write = (k,v) => localStorage.setItem(prefix+k,JSON.stringify(v));
  // Keep two bounded checkpoints. Publish the small slot pointer only after the
  // IndexedDB transaction commits and the local study state can be applied.
  function checkpoint(owner, slot, value){
    return new Promise((resolve,reject)=>{
      const open=indexedDB.open('estudos-sync-checkpoints',1);
      open.onupgradeneeded=()=>open.result.createObjectStore('base');
      open.onerror=()=>reject(open.error);
      open.onsuccess=()=>{
        const db=open.result;
        const tx=db.transaction('base',value===undefined?'readonly':'readwrite');
        const records=tx.objectStore('base'), key=[owner,slot];
        const request=value===undefined?records.get(key):records.put(value,key);
        tx.oncomplete=()=>{db.close();resolve(request.result);};
        tx.onabort=()=>{db.close();reject(tx.error||new Error('Falha ao salvar a referência local.'));};
      };
    });
  }
  async function loadCheckpoint(owner){
    const saved=read('base');
    if(saved==null)return {slot:null,base:null};
    if(saved===0||saved===1){
      const base=await checkpoint(owner,saved);
      return {slot:saved,base};
    }
    await checkpoint(owner,0,saved);
    write('base',0);
    return {slot:0,base:saved};
  }
  let staleTab = false;
  window.addEventListener('storage', e => {
    if(e.key==='estudos_soldado_pe_v1'||e.key===prefix+'session'||e.key===prefix+'base'){staleTab=true;status('Outra aba atualizou o app. Reabra esta aba antes de sincronizar.');}
  });
  let session = read('session'), busy = false, message = session ? (read('lastSuccess') || 'Pronto para sincronizar.') : '', pending = null;
  const choices = new Map();
  let preferAccount = false, reviewCopy=null;
  function equal(a,b){
    if(a===b)return true;
    if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
    const keys=Object.keys(a);
    return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&equal(a[k],b[k]));
  }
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
    if(preferAccount)return cloud;
    if(choices.has(signature))return choices.get(signature)==='local'?local:cloud;
    throw Object.assign(Error('Este aparelho e a conta têm versões diferentes. Compare os dois registros abaixo para continuar.'),{conflict:{path,local,cloud,signature}});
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
    window.__estudos.validateBackup(updated);
    localStorage.setItem('estudos_soldado_pe_v1',JSON.stringify(updated));

  }
  async function request(path,method,body,token){
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),20000);
    try {
      const r=await fetch(url+path,{signal:controller.signal,method,headers:{apikey:key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),Prefer:'return=representation'},body:body===undefined?undefined:JSON.stringify(body)});
      if(!r.ok){const e=await r.json().catch(()=>({}));if(r.status===401||e.error_code==='refresh_token_not_found'||e.error_code==='refresh_token_already_used')throw Error('Sessão expirada. Desconecte e entre novamente com a mesma conta.');throw Error((e.msg||e.message||e.error_description||'Falha de conexão.')+' (HTTP '+r.status+')');}
      return await r.json();
    }catch(err){
      if(controller.signal.aborted)throw Error('O servidor demorou para responder. Toque para tentar novamente.');
      if(err instanceof TypeError)throw Error('Sem resposta do servidor. Confira a conexão e tente novamente.');
      throw err;
    }finally{clearTimeout(timeout);}
  }
  async function token(){
    if(session.expires_at*1000>Date.now()+60000)return session.access_token;
    session=await request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:session.refresh_token});
    write('session',session);return session.access_token;
  }
  const editing=()=>document.querySelector('#vf[open]')||state().timer?.active||document.activeElement?.matches('textarea,input:not([type=button]),[contenteditable=true]')||document.querySelector('#modal.open');
  function sync(manual){
    if(!navigator.locks)return runSync(manual);
    return navigator.locks.request(prefix+'sync',{ifAvailable:true},lock=>{
      if(lock)return runSync(manual);
      if(manual)status('Outra sincronização está em andamento. Aguarde um instante.');
    });
  }
  async function runSync(manual){
    if(staleTab){if(manual)status('Outra aba atualizou os dados. Reabra o app e tente novamente.');return;}
    if(busy||!session||!window.__estudos||window.__estudos.restoring()||document.hidden||(!manual&&(pending||editing())))return;
    if(!navigator.onLine){status('Offline · alterações neste aparelho.');return;}
    busy=true;refreshButton();status('Sincronizando… Consultando a conta.');
    try{
      const auth=await token(), owner=session.user.id;
      if(read('owner')!==owner)throw Error('Esta conta não foi vinculada a este aparelho.');
      const {slot,base}=await loadCheckpoint(owner);
      const endpoint='/rest/v1/estudos_sync', filter='?owner=eq.'+encodeURIComponent(owner);
      // Só transfira os baralhos quando a revisão confirmada mudar.
      let remote;
      const cached=reviewCopy?.owner===owner?reviewCopy.data:base;
      if(cached?.state&&cached.revision!=null){
        const [head]=await request(endpoint+filter+'&select=revision','GET',undefined,auth);
        if(head&&head.revision===cached.revision)remote=cached;
      }
      if(!remote)[remote]=await request(endpoint+filter+'&select=revision,state','GET',undefined,auth);
      if(staleTab||read('owner')!==owner||session?.user?.id!==owner)return;
      reviewCopy=remote?{owner,data:remote}:null;
      const local=snapshot(), next=remote?merge(base?.state,local,remote.state,''):local;
      const changed=!equal(next,local);
      window.__estudos.validateBackup({...state(),...next});
      if(preferAccount&&changed)await checkpoint(owner,'before-account-merge',{state:local});
      if(changed&&editing()){status('Aguardando o fim da edição ou da sessão de foco.');return;}
      let revision=remote?.revision||0;
      if(!remote||!equal(remote.state,next)){
        status('Sincronizando… Enviando alterações.');
        const rows=remote?await request(endpoint+filter+'&revision=eq.'+revision+'&select=revision','PATCH',{revision:revision+1,state:next},auth):
          await request(endpoint+'?select=revision','POST',{owner,revision:1,state:next},auth);
        if(!rows.length)throw Error('Outro aparelho acabou de salvar. Tente novamente.');
        revision++;
      }
      if(staleTab||!equal(local,snapshot())||(changed&&editing())){status('Alterações locais pendentes.');return;}
      if(changed||base?.revision!==revision||!equal(base?.state,next)){
        const nextSlot=slot===0?1:0;
        await checkpoint(owner,nextSlot,{revision,state:next});
        if(staleTab||!equal(local,snapshot())||(changed&&editing())){status('Alterações locais pendentes.');return;}
        if(changed)apply(next);
        write('base',nextSlot);
      }
      choices.clear();preferAccount=false;pending=null;reviewCopy=null;
      const success='Sincronizado em '+new Date().toLocaleString('pt-BR');
      try{write('lastSuccess',success);}catch{}
      status(success);
      if(changed)window.location.reload();
    }catch(e){pending=e.conflict||null;status(e.name==='QuotaExceededError'?'Falta espaço no navegador para salvar esta versão. Exporte um backup antes de continuar. Não limpe os dados do site.':e.conflict?(choices.size?choices.size+' escolhas registradas. Ainda há diferenças para revisar.':e.message):'Sincronização pendente · '+e.message);}
    finally{busy=false;refreshButton();}
  }
  function refreshButton(){
    const b=document.querySelector('[data-cloud="sync"]');if(!b)return;
    b.disabled=busy;b.textContent=busy?'Sincronizando…':'Sincronizar agora';b.setAttribute('aria-busy',String(busy));
  }
  const labels = {ans:'Questões respondidas',qs:'Questão',alts:'Alternativas da questão',txt:'Enunciado',l:'Letra',t:'Texto',f:'Imagem',fc:'Flashcards',cards:'Cartões',knowledge:'Conhecimento',workflow:'Fluxo de estudo',note:'Anotação',recall:'Recuperação de memória',logs:'Registros de estudo',sess:'Sessões',topic:'Assunto',topics:'Assuntos',title:'Título',subj:'Disciplina',date:'Data',ok:'Acerto',qid:'Identificador da questão',rev:'Revisões'};
  function element(tag,text){
    const node=document.createElement(tag);
    if(text!==undefined)node.textContent=text;
    return node;
  }
  function describe(value,field){
    if(value===undefined)return element('p','Removido nesta versão');
    if(value===null||value==='')return element('p','Sem valor');
    if(field==='f' && typeof value==='string' && /^https?:\/\//i.test(value)){
      const link=element('a','Abrir imagem da alternativa');link.href=value;link.target='_blank';link.rel='noopener noreferrer';return link;
    }
    if(Array.isArray(value)){
      if(!value.length)return element('p','Lista vazia');
      const list=element('ul');
      for(const [index,item] of value.entries()){
        const line=element('li');
        if(field==='alts' && (typeof item==='string'||object(item))){
          line.append(element('strong',String(item.l||String.fromCharCode(65+index))+'. '),element('span',typeof item==='string'?item:item.t||''));
          if(item.f)line.append(element('br'),describe(item.f,'f'));
        }else line.append(describe(item,''));
        list.append(line);
      }
      return list;
    }
    if(object(value)){
      const list=element('dl');
      for(const [key,v] of Object.entries(value)){
        const dd=element('dd');dd.append(describe(v,key));list.append(element('dt',labels[key]||key),dd);
      }
      return list;
    }
    return element('span',typeof value==='boolean'?(value?'Sim':'Não'):String(value));
  }
  function status(text){
    message=text;
    const el=document.getElementById('cloud-status');
    if(el)el.textContent=text;
    const box=document.getElementById('cloud-conflict');
    if(!box)return;
    box.hidden=!pending;
    if(!pending){box.replaceChildren();return;}
    const parts=pending.path.replace(/\[[^\]]*\]/g,'').split('.'),field=parts.at(-1);
    box.replaceChildren(element('h4',labels[field]||labels[parts[0]]||'Dado de estudo'));
    const grid=element('div');grid.className='sync-compare';
    for(const [action,title,value] of [['local','Neste aparelho',pending.local],['remote','Na conta',pending.cloud]]){
      const card=element('section'),content=element('div'),button=element('button',action==='local'?'Usar versão deste aparelho':'Usar versão da conta');
      content.className='sync-value';content.tabIndex=0;content.setAttribute('aria-label','Conteúdo · '+title);
      content.append(describe(value,field));button.className='btn ghost';button.dataset.cloud=action;
      card.append(element('h5',title),content,button);grid.append(card);
    }
    const batch=element('button','Usar a conta nos conflitos restantes');
    batch.className='btn ghost';batch.dataset.cloud='remote-all';
    const help=element('p','O app combina os dados sem conflito e usa a versão da conta onde houver diferenças.');
    help.className='muted';
    box.append(grid,help,batch);
  }
  function panel(){
    queueMicrotask(()=>{refreshButton();status(message);});
    return '<section class="panel w"><h3>Sincronizar aparelhos</h3><p class="muted">Use a mesma conta no tablet e no PC. O progresso é salvo online. PDFs ficam neste aparelho.</p>'+
      (session?'<button class="btn" data-cloud="sync">Sincronizar agora</button> <button class="btn ghost" data-cloud="out">Desconectar</button>':
      '<label class="f" for="cloud-email">E-mail</label><input class="inp" id="cloud-email" type="email" autocomplete="email"><label class="f" for="cloud-pass">Senha da conta de estudos</label><input class="inp" id="cloud-pass" type="password" autocomplete="current-password"><div class="row"><button class="btn" data-cloud="login">Entrar e sincronizar</button><button class="btn ghost" data-cloud="signup">Criar conta</button></div>')+
      '<p id="cloud-status" role="status"></p><div id="cloud-conflict" hidden></div></section>';
  }
  document.addEventListener('click',async e=>{
    const button=e.target.closest('[data-cloud]');if(!button||busy)return;
    const action=button.dataset.cloud;
    if(action==='sync')return sync(true);
    if(action==='remote-all'){
      if(!pending||!window.confirm('Usar a versão da conta em todos os conflitos desta sincronização? As escolhas individuais já feitas serão substituídas.'))return;
      preferAccount=true;pending=null;
      try{await sync(true);}finally{preferAccount=false;}
      return;
    }
    if(action==='local'||action==='remote'){if(pending){choices.set(pending.signature,action);pending=null;await sync(true);}return;}
    if(action==='out'){write('session',null);write('lastSuccess',null);session=null;reviewCopy=null;choices.clear();preferAccount=false;pending=null;message='Desconectado.';window.__estudos.render();return;}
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
  function schedule(){sync(false);}
  window.EstudosCloud={panel,isBusy:()=>busy,isStale:()=>staleTab};setInterval(schedule,15000);window.addEventListener('online',schedule);window.addEventListener('focus',schedule);
})();
