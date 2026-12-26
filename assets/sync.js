(() => {
  'use strict';
  const url = 'https://yobgcotlupbrzpycrbyw.supabase.co';
  const key = 'sb_publishable_ngvKy04ovOjYpNXXNcuEQw_WjsX4uFu';
  const prefix = 'estudos.cloud.v1.';
  const profiles=window.StudyProfiles;
  const fields = ['name','topics','cards','logs','sess','fc','workflow','knowledge','ach','foco','plus','rev','ans','myqs','sim','red','subj','exam','seq'];
  const storageKey=k=>k==='session'?profiles.sessionKey:profiles.key(prefix+k);
  const read = k => JSON.parse(localStorage.getItem(storageKey(k)) || 'null');
  const write = (k,v) => localStorage.setItem(storageKey(k),JSON.stringify(v));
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
    if(e.key===profiles.main()||e.key===storageKey('base')){staleTab=true;status('Outra aba atualizou o app. Reabra esta aba antes de sincronizar.');}
  });
  let session = profiles.owner?read('session'):null, busy = false, message = session ? (read('lastSuccess') || 'Pronto para sincronizar.') : '', pending = null;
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
    localStorage.setItem(profiles.main(),JSON.stringify(updated));

  }
  async function request(path,method,body,token){
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),20000);
    try {
      const r=await fetch(url+path,{keepalive:path.startsWith('/auth/v1/logout'),signal:controller.signal,method,headers:{apikey:key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...(path.startsWith('/rest/')?{Prefer:'return=representation'}:{})},body:body===undefined?undefined:JSON.stringify(body)});
      if(!r.ok){const e=await r.json().catch(()=>({}));if(path.startsWith('/auth/v1/')&&!path.includes('refresh_token')){
          const reason={invalid_credentials:'E-mail ou senha incorretos.',email_not_confirmed:'Confirme seu e-mail antes de entrar.',weak_password:'Escolha uma senha mais forte.',same_password:'Escolha uma senha diferente da atual.'};
          throw Error(r.status===429?'Muitas tentativas. Aguarde alguns minutos.':reason[e.error_code]||(path==='/auth/v1/user'?'Link inválido ou expirado. Solicite outro.':'Não foi possível concluir. Confira os dados e tente novamente.'));
        }
        if(path.includes('grant_type=refresh_token')&&(r.status===401||['session_not_found','session_expired','refresh_token_not_found','refresh_token_already_used'].includes(e.error_code))){
          if(profiles.current()&&read('session')?.refresh_token===body.refresh_token){
            localStorage.removeItem(profiles.sessionKey);
            profiles.reload();
          }
          throw Error('Sessão expirada. Entre novamente.');
        }
        throw Error((e.msg||e.message||e.error_description||'Falha de conexão.')+' (HTTP '+r.status+')');}
      return r.status===204?null:await r.json();
    }catch(err){
      if(controller.signal.aborted)throw Error('O servidor demorou para responder. Toque para tentar novamente.');
      if(err instanceof TypeError)throw Error('Sem resposta do servidor. Confira a conexão e tente novamente.');
      throw err;
    }finally{clearTimeout(timeout);}
  }
  async function token(){
    if(session.expires_at*1000>Date.now()+60000)return session.access_token;
    const refreshed=await request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:session.refresh_token});
    if(!profiles.current()||read('session')?.refresh_token!==session.refresh_token||refreshed.user?.id!==profiles.owner)throw Error('A conta mudou. Reabra o aplicativo.');
    session=refreshed;
    write('session',session);return session.access_token;
  }
  const editing=()=>document.querySelector('dialog.study-start[open]')||document.querySelector('#vf[open]')||state().timer?.active||document.activeElement?.matches('textarea,input:not([type=button]),[contenteditable=true]')||document.querySelector('#modal.open');
  function sync(manual){
    if(!navigator.locks)return runSync(manual);
    return navigator.locks.request(prefix+'sync',{ifAvailable:true},lock=>{
      if(lock)return runSync(manual);
      if(manual)status('Outra sincronização está em andamento. Aguarde um instante.');
    });
  }
  async function runSync(manual){
    const saved=read('session');
    if(!profiles.owner||saved?.user?.id!==profiles.owner||!saved.access_token)return;
    session=saved;
    if(staleTab){if(manual)status('Outra aba atualizou os dados. Reabra o app e tente novamente.');return;}
    if(busy||!session||!window.__estudos||window.__estudos.restoring()||document.hidden||(!manual&&(pending||editing())))return;
    if(!navigator.onLine){status('Offline · alterações neste aparelho.');return;}
    busy=true;refreshButton();status('Sincronizando… Consultando a conta.');
    try{
      const auth=await token(), owner=session.user.id;
      if(profiles.owner!==owner)throw Error('Esta conta não foi vinculada a este aparelho.');
      const {slot,base}=await loadCheckpoint(owner);
      const endpoint='/rest/v1/estudos_sync', filter='?owner=eq.'+encodeURIComponent(owner);
      // Só transfira os baralhos quando a revisão confirmada mudar.
      let remote;
      const cached=reviewCopy?.owner===owner?reviewCopy.data:base;
      if(cached?.state&&cached.revision!=null){
        const [head]=await request(endpoint+filter+'&select=revision','GET',undefined,auth);
        if(head&&head.revision===cached.revision)remote=cached;
      }
      if(!remote){
        [remote]=await request(endpoint+filter+'&select=owner,revision,state','GET',undefined,auth);
        if(remote&&remote.owner!==owner)throw Error('Dados de outra conta rejeitados.');
      }
      if(!profiles.current()||staleTab||profiles.owner!==owner||session?.user?.id!==owner)return;
      reviewCopy=remote?{owner,data:remote}:null;
      const local=snapshot(), next=remote?merge(base?.state,local,remote.state,''):local;
      const changed=!equal(next,local);
      window.__estudos.validateBackup({...state(),...next});
      if(preferAccount&&changed)await checkpoint(owner,'before-account-merge',{state:local});
      if(changed&&editing()){status('Aguardando o fim da edição ou da sessão de foco.');return;}
      let revision=remote?.revision||0;
      if(!profiles.current()||staleTab)return;
      if(!remote||!equal(remote.state,next)){
        status('Sincronizando… Enviando alterações.');
        const rows=remote?await request(endpoint+filter+'&revision=eq.'+revision+'&select=revision','PATCH',{revision:revision+1,state:next},auth):
          await request(endpoint+'?select=revision','POST',{owner,revision:1,state:next},auth);
        if(!rows.length)throw Error('Outro aparelho acabou de salvar. Tente novamente.');
        revision++;
      }
      if(!profiles.current()||staleTab||!equal(local,snapshot())||(changed&&editing())){status('Alterações locais pendentes.');return;}
      if(changed||base?.revision!==revision||!equal(base?.state,next)){
        const nextSlot=slot===0?1:0;
        await checkpoint(owner,nextSlot,{revision,state:next});
        if(!profiles.current()||staleTab||!equal(local,snapshot())||(changed&&editing())){status('Alterações locais pendentes.');return;}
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
  // Capture the Supabase implicit callback before the app replaces its hash.
  function callback(){
    const params=new URLSearchParams(location.hash.slice(1));
    if(!params.has('access_token')&&!params.has('error'))return;
    history.replaceState(null,'',location.pathname+location.search);
    const type=params.get('type'),access=params.get('access_token');
    window.addEventListener('DOMContentLoaded',()=>{
      if(!access||params.has('error'))account(session?'connected':'login','Link inválido ou expirado. Para recuperar a senha, solicite um novo link.');
      else if(type==='recovery')account('reset','',access);
      else if(type==='signup')account(session?'connected':'login','E-mail confirmado. Você já pode entrar.');
    },{once:true});
  }
  callback();
  const redirect='?redirect_to='+encodeURIComponent(location.origin+location.pathname);
  async function revoke(access){
    try{await request('/auth/v1/logout?scope=local','POST',undefined,access);return true;}
    catch{return false;}
  }
  async function connect(res){
    const id=res.user?.id;
    if(!id||typeof id!=='string')throw Error('Conta inválida.');
    const target=profiles.main(id);
    // Never seed a new account from the visible guest or another profile.
    if(localStorage.getItem(target)===null){
      const rows=await request('/rest/v1/estudos_sync?owner=eq.'+encodeURIComponent(id)+'&select=owner,revision,state','GET',undefined,res.access_token);
      if(!Array.isArray(rows)||rows.length>1)throw Error('Resposta de sincronização inválida.');
      if(rows.length){
        const row=rows[0];
        if(row.owner!==id||!row.state)throw Error('Não foi possível identificar o dono do progresso.');
        const data={v:1};
        for(const k of fields)if(Object.hasOwn(row.state,k))data[k]=row.state[k];
        if(data.plus)delete data.plus.bk;
        window.__estudos.validateBackup(data);
        if(profiles.current()&&localStorage.getItem(target)===null)localStorage.setItem(target,JSON.stringify(data));
      }
    }
    if(staleTab||!profiles.current())throw Error('A conta mudou em outra aba. Reabra o aplicativo.');
    write('session',res);
    profiles.reload();
  }
  function account(mode=session?'connected':'login',notice='',access=null){
    if(document.querySelector('#study-account'))return;
    const box=element('dialog');
    box.className='study-start';box.id='study-account';
    box.setAttribute('aria-labelledby','account-title');
    document.body.append(box);
    let address='',working=false;
    box.oncancel=e=>{if(working)e.preventDefault();};
    box.onclose=()=>{box.remove();if(access)revoke(access);access=null;};
    const actions={login:'Entrar e sincronizar',signup:'Criar conta',forgot:'Enviar link',reset:'Salvar nova senha',connected:'Desconectar'};
    function show(step,info=''){
      mode=step;
      const fresh=mode==='signup'||mode==='reset',connected=mode==='connected';
      const title={login:'Entrar na conta',signup:'Criar conta',forgot:'Recuperar senha',reset:'Nova senha',connected:'Minha conta'}[mode];
      const email=!connected&&mode!=='reset',password=!connected&&mode!=='forgot';
      const link=(id,label)=>'<button type="button" class="btn ghost" data-step="'+id+'">'+label+'</button>';
      box.innerHTML='<form><small>ASTRA</small><h2 id="account-title">'+title+'</h2><p id="account-help"></p>'+
        (email?'<label>E-mail<input class="inp" type="email" required name="email" autocomplete="username"></label>':'')+
        (password?'<label>Senha<input class="inp" type="password" required name="password" autocomplete="'+(fresh?'new-password':'current-password')+'" '+(fresh?'minlength="8" placeholder="Pelo menos 8 caracteres"':'')+'></label>':'')+
        (fresh?'<label>Repita a senha<input class="inp" type="password" required name="repeat" autocomplete="new-password"></label>':'')+
        '<p role="status" aria-live="polite"></p><button class="btn" type="submit">'+actions[mode]+'</button>'+
        (mode==='login'?link('signup','Criar conta')+link('forgot','Esqueci minha senha'):email?link('login','Voltar para entrar'):'')+
        link('close','Fechar')+'</form>';
      const form=box.querySelector('form'),fields=form.elements,msg=form.querySelector('[role=status]');
      const help=form.querySelector('#account-help');
      help.textContent=connected?session.user.email+' • Ao sair, você volta ao modo visitante. A cópia local fica separada para o próximo acesso.':
        mode==='forgot'?'Informe o e-mail da conta para receber um link de recuperação.':
        mode==='reset'?'Verificando o link…':'Os estudos de visitante ficam separados. Para transferi-los, exporte um backup antes de entrar e importe na conta desejada.';
      msg.textContent=info;
      if(email)fields.email.value=address;
      const submit=form.querySelector('[type=submit]');
      if(mode==='reset'){
        submit.disabled=true;
        request('/auth/v1/user','GET',undefined,access).then(user=>{
          if(!user.email)throw Error();
          help.textContent='Alterar a senha de '+user.email;
          submit.disabled=false;
        }).catch(()=>{if(box.open){access=null;show('forgot','Não foi possível validar o link. Confira a conexão ou solicite outro.');}});
      }
      form.onclick=e=>{
        const next=e.target.dataset.step;
        if(!next||working)return;
        if(next==='close')return box.close();
        if(email)address=fields.email.value.trim();
        show(next);
      };
      form.onsubmit=async e=>{
        e.preventDefault();
        if(working||submit.disabled)return;
        if(mode==='connected'&&!profiles.current())return profiles.reload();
        if(busy){msg.textContent='Aguarde a sincronização e tente novamente.';return;}
        if(staleTab&&!connected&&mode!=='reset'&&mode!=='forgot'){msg.textContent='Reabra esta aba antes de continuar.';return;}
        if(email)address=fields.email.value.trim();
        if((connected||mode==='login'||mode==='signup')&&window.__estudos?.restoring?.()){
          msg.textContent='Aguarde o fim da restauração.';return;
        }
        const pass=fields.password?.value;
        if(fresh&&pass!==fields.repeat.value){msg.textContent='As senhas não coincidem.';return;}
        working=busy=true;submit.disabled=true;msg.textContent='Aguarde…';
        try{
          if(connected){
            if(!profiles.current())return profiles.reload();
            const old=read('session').access_token;
            localStorage.removeItem(profiles.sessionKey);
            session=null;
            // Local logout takes effect even when the network is slow or offline.
            revoke(old);
            profiles.reload();
            return;
          }
          if(mode==='forgot'){
            await request('/auth/v1/recover'+redirect,'POST',{email:address});
            show('login','Se houver uma conta com esse e-mail, você receberá um link. Confira também o spam.');return;
          }
          if(mode==='reset'){
            await request('/auth/v1/user','PUT',{password:pass},access);
            await revoke(access);access=null;
            show(session?'connected':'login','Senha atualizada.');return;
          }
          const res=await request(mode==='signup'?'/auth/v1/signup'+redirect:'/auth/v1/token?grant_type=password','POST',{email:address,password:pass});
          if(!res.access_token){show('login','Confira o e-mail de confirmação e depois entre aqui.');return;}
          try{await connect(res);}catch(err){await revoke(res.access_token);throw err;}
        }catch(err){msg.textContent=err.name==='QuotaExceededError'?'Espaço insuficiente. Exporte seus dados antes de liberar espaço.':err.message;}
        finally{working=busy=false;submit.disabled=false;}
      };
      if(box.open)form.querySelector('input,button').focus();
    }
    show(mode,notice);box.showModal();
  }
  function panel(){
    queueMicrotask(()=>{refreshButton();status(message);});
    return '<section class="panel w"><h3>Sincronizar aparelhos</h3><p class="muted">Cada conta tem seu próprio progresso. PDFs e mídias do Anki ficam neste aparelho.</p>'+
      (session?'<button class="btn" data-cloud="sync">Sincronizar agora</button> <button class="btn ghost" data-cloud="out">Desconectar</button>':
      '<button class="btn" data-cloud="account">Entrar ou criar conta</button>')+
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
    if(action==='out'||action==='account')account();
  });
  function schedule(){sync(false);}
  async function accountAccess(){
    async function credentials(){
      const saved=read('session');
      if(!profiles.owner||!profiles.current()||!saved?.access_token||saved.user?.id!==profiles.owner)throw Error('Entre novamente.');
      if(saved.expires_at*1000>Date.now()+60000)return saved.access_token;
      if(busy)throw Error('Aguarde a sincronização.');
      busy=true;
      try{session=saved;return await token();}finally{busy=false;}
    }
    return navigator.locks?navigator.locks.request(prefix+'sync',credentials):credentials();
  }
  async function billing(action){
    if(!window.StudyBilling.enabled)throw Error('Indisponível');
    const access=await accountAccess();
    const result=await request('/functions/v1/billing','POST',{action},access);
    if(!profiles.current())throw Error('Conta alterada.');
    return result;
  }
  async function planAccess(){
    const access=await accountAccess();
    const user=await request('/auth/v1/user','GET',undefined,access);
    if(!profiles.current())throw Error('Conta alterada.');
    return window.StudyPlans.entitlement(user,profiles.owner);
  }
  window.EstudosCloud={panel,account,planAccess,billing,isBusy:()=>busy,isStale:()=>staleTab};setInterval(schedule,15000);window.addEventListener('online',schedule);window.addEventListener('focus',schedule);
})();
