/* Primeiro acesso local. A criação de atividades só é oferecida no perfil novo. */
(function(root){
  'use strict';
  const P=root.PLAN;
  function firstWeek({today,exam,hours,limit,subjects,known,colors}){
    const names=subjects.split(',').map(n=>n.trim()).filter(Boolean);
    if(!names.length||names.length>7||names.some(n=>n.length>55)||new Set(names.map(n=>n.toLowerCase())).size!==names.length)
      throw Error('Informe de uma a sete matérias diferentes, com até 55 caracteres cada.');
    const days=Math.min(7,Math.round((P.utc(exam)-P.utc(today))/86400000));
    if(P.utc(exam)-P.utc(today)>365*5*86400000)throw Error('Escolha uma data nos próximos cinco anos.');
    if(!(days>0))throw Error('Escolha uma data posterior a hoje.');
    const add=[],topics=[],cards=[];
    const min=Math.min(limit,Math.floor(hours*60/7));
    names.forEach((name,i)=>{
      const match=known.find(s=>s.name.toLowerCase()===name.toLowerCase());
      const base=name.normalize('NFD').toUpperCase().replace(/[^A-Z]/g,'').slice(0,3)||'MAT';
      let subj=match?.k||base,serial=1;
      while(!match&&[...known,...add].some(x=>x.k===subj))subj=base+(serial++);
      if(!match)add.push({k:subj,name,short:name.slice(0,18),color:colors[i%colors.length]});
      topics.push({subj,title:'Fundamentos de '+name,id:'start-t'+i,imp:'media'});
    });
    for(let i=0;i<days;i++){
      const t=topics[i%topics.length];
      cards.push({id:'start-c'+i,subj:t.subj,title:t.title,topicId:t.id,imp:t.imp,date:P.addDays(today,i),
        status:'todo',order:0,min,mode:'Aula',session:'Primeira semana'});
    }
    return {add,topics,cards};
  }
  function show({state:s,first,today,save,colors}){
    const dialog=document.createElement('dialog');
    dialog.className='study-start';
    dialog.setAttribute('aria-labelledby','start-heading');
    dialog.innerHTML=`<form>
      <small>ASTRA &nbsp; / &nbsp; ${first?'PRIMEIRO ACESSO':'PREFERÊNCIAS'}</small>
      <h2 id="start-heading">${first?'Monte sua primeira semana':'Perfil e metas'}</h2>
      <p>${first?'Comece com uma sessão por dia. Depois, ajuste as atividades no Plano.':'As atividades e os registros existentes serão mantidos.'}</p>
      <label>Como quer ser chamado?<input class="inp" name="student" maxlength="40" required autocomplete="given-name"></label>
      <label>Objetivo<input class="inp" name="goal" maxlength="200" placeholder="Ex.: ENEM ou concurso"></label>
      ${first?'<label>Matérias separadas por vírgula<input class="inp" name="subjects" required maxlength="400" placeholder="Ex.: Português, Matemática, Física"></label>':''}
      <label>Data da prova ou da meta<input class="inp" name="exam" type="date" required max="9999-12-31"></label>
      <div class="start-grid">
      <label>Horas por semana<input class="inp" name="hours" type="number" min="1" max="100" step="0.5" required></label>
      <label>Questões por semana<input class="inp" name="questions" type="number" min="0" max="2000" required></label>
      <label>Minutos por dia (máx.)<input class="inp" name="limit" type="number" min="15" max="720" required></label></div>
      <p role="status"></p><button class="btn" type="submit">${first?'Criar minha semana':'Salvar alterações'}</button>
      <button type="button" class="btn ghost">${first?'Usar modelo PM-PE / CBM-PE':'Cancelar'}</button>
      </form>`;
    const form=dialog.querySelector('form'), f=form.elements, note=form.querySelector('[role=status]');
    f.student.value=first?'':s.name;f.goal.value=s.profile?.goal||'';
    f.exam.value=first?P.addDays(today,90):s.exam;
    if(first){f.exam.min=P.addDays(today,1);f.exam.max=P.addDays(today,365*5);}
    f.hours.value=s.plus?.goal?.h??10;f.questions.value=s.plus?.goal?.q??100;
    f.limit.value=s.plus?.dailyLimit??240;
    function preview(){
      const daily=Math.floor(f.hours.valueAsNumber*60/7);
      note.textContent=f.hours.valueAsNumber*60>f.limit.valueAsNumber*7?'A meta semanal ultrapassa o limite diário. Ajuste um dos valores.':
        first&&daily?'Sessões de '+daily+' min, a partir de hoje, por até sete dias.':'';
    }
    form.oninput=preview;preview();
    form.querySelector('[type=button]').onclick=()=>dialog.close();
    if(first&&!window.StudyProfiles.owner){
      const login=document.createElement('button');
      login.type='button';login.className='btn ghost';login.textContent='Entrar ou criar conta';
      login.onclick=()=>window.EstudosCloud.account();
      form.append(login);
    }
    dialog.onclose=()=>dialog.remove();
    form.onsubmit=e=>{
      e.preventDefault();
      try{
        const name=f.student.value.trim(),hours=f.hours.valueAsNumber,limit=f.limit.valueAsNumber,exam=f.exam.value;
        if(!name)throw Error('Informe um nome.');
        if(hours*60>limit*7 && (first||hours!==s.plus?.goal?.h||limit!==(s.plus?.dailyLimit??240)))throw Error('A meta semanal ultrapassa o limite diário.');
        const patch={name,exam,profile:{...s.profile,goal:f.goal.value.trim()},plus:{...s.plus,goal:{...s.plus?.goal,h:hours,q:f.questions.valueAsNumber},dailyLimit:limit}};
        if(first){
          const week=firstWeek({today,exam,hours,limit,subjects:f.subjects.value,known:P.SUBJECTS,colors});
          patch.plus.planStart=P.addDays(today,-((new Date(today+'T12:00:00').getDay()+6)%7));
          patch.subj={ed:{},add:week.add};patch.topics=week.topics;patch.cards=week.cards;
          patch.fc={seeded:1,cards:[],cfg:{},rev:{}};
          patch.ui={...s.ui,week:0,mat:week.topics[0].subj};
        }
        save(patch);dialog.close();
      }catch(error){note.textContent=error.message;}
    };
    document.body.append(dialog);dialog.showModal();
  }
  root.StudyStart={firstWeek,show};
})(typeof window==='undefined'?globalThis:window);
