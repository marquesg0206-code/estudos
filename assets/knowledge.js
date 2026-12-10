(function(){'use strict';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function markdown(x){const inline=v=>esc(v).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*([^*]+)\*/g,'<em>$1</em>');let out=[],code=false,list=false;for(const l of String(x||'').split(/\r?\n/)){if(/^```/.test(l)){if(list){out.push('</ul>');list=false;}out.push(code?'</code></pre>':'<pre><code>');code=!code;continue;}if(code){out.push(esc(l)+'\n');continue;}if(/^[-*] /.test(l)){if(!list){out.push('<ul>');list=true;}out.push('<li>'+inline(l.slice(2))+'</li>');continue;}if(list){out.push('</ul>');list=false;}const h=l.match(/^(#{1,4}) (.*)$/);out.push(h?'<h'+(h[1].length+2)+'>'+inline(h[2])+'</h'+(h[1].length+2)+'>':l.startsWith('> ')?'<blockquote>'+inline(l.slice(2))+'</blockquote>':'<div>'+inline(l)+'</div>');}if(list)out.push('</ul>');if(code)out.push('</code></pre>');return out.join('');}
function graph(d) {
  const current=String(d.topic.id), connected=new Set();
  for(const [a,b] of d.edges) {
    if(a===current)connected.add(b);
    if(b===current)connected.add(a);
  }
  const linked=d.topics.filter(t=>connected.has(String(t.id)));
  const atlas=d.companion==='atlas' ? '<span class="as-atlas" aria-hidden="true">'+EstudosCompanions.svg('atlas',d.level,'map')+'</span>' : '';
  if(!linked.length)return '<div class="as-empty-map">'+atlas+'<p class="muted">Adicione uma conexão para iniciar a constelação deste conteúdo.</p></div>';
  const visible=linked.slice(0,12);
  const stars=visible.map((t,i)=>{
    const theta=-Math.PI/2+2*Math.PI*i/visible.length;
    return {t,x: +(220+155*Math.cos(theta)).toFixed(1),y: +(112+75*Math.sin(theta)).toFixed(1)};
  });
  const lines=stars.map(n=>`<line data-link-to="${esc(n.t.id)}" pathLength="1" x1="220" y1="112" x2="${n.x}" y2="${n.y}"/>`).join('');
  const dots=stars.map((n,i)=>`<g role="button" tabindex="0" aria-label="${esc(n.t.title)}" data-as-star data-kn="goto" data-id="${esc(n.t.id)}" transform="translate(${n.x} ${n.y})"><title>${esc(n.t.title)}</title><circle class="as-hit" r="19"/><circle class="as-dot" r="11"/><text y="4">${i+1}</text></g>`).join('');
  return `<div class="as-sky">${atlas}<svg viewBox="0 0 440 224" role="group" aria-label="Constelação de ${esc(d.topic.title)}">${lines}<g class="as-center"><circle cx="220" cy="112" r="13"/><path d="m220 103 2.4 6.6 6.6 2.4-6.6 2.4-2.4 6.6-2.4-6.6-6.6-2.4 6.6-2.4z"/></g>${dots}</svg></div><p class="as-map-title">${esc(d.topic.title)}</p><div class="kn-graph-list">${linked.map((t,i)=>`<button class="btn ghost" data-kn="goto" data-id="${esc(t.id)}">${i+1}. ${esc(t.title)}</button>`).join('')}</div>${linked.length>12?'<p class="muted">As 12 primeiras conexões aparecem no mapa.</p>':''}`;
}
document.addEventListener('keydown',e=>{
  if(e.target.matches('[data-as-star]') && ['Enter',' '].includes(e.key)){
    e.preventDefault();
    e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));
  }
});
function finish(d, step) {
  const labels=['Concluir leitura','Concluir escuta','Concluir anotações','Concluir recuperação','Concluir flashcards','Concluir agendamento'];
  return d.nextStep===step ? `<button type="button" class="btn ghost as-step" data-as-finish="${step}">${labels[step]}</button>` : '';
}
function library(i){return (Array.isArray(i.library)?i.library:[]).map((m,n)=>{let u;try{u=new URL(m.url);if(!['http:','https:'].includes(u.protocol))return '';}catch{return '';}return `<div class="kn-link"><a href="${esc(u.href)}" target="_blank" rel="noopener noreferrer">${esc(m.title)}</a><button class="btn ghost" data-kn="material-remove" data-id="${n}">Remover</button></div>`;}).join('');}
const btn=(a,t)=>`<button type="button" class="btn ghost" data-kn="${a}">${t}</button>`;
const area=(id,label,v)=>`<label class="f" for="kn-${id}">${label}</label><textarea class="inp" id="kn-${id}" data-kn-field="${id}" rows="5" maxlength="20000">${esc(v)}</textarea>`;
function page(d){const i=d.item||{},k=String(d.topic.id), opts=d.topics.map(t=>`<option value="${esc(t.id)}" ${String(t.id)===k?'selected':''}>${esc(t.subject+' · '+t.title)}</option>`).join(''), links=d.topics.filter(t=>(Array.isArray(i.links)?i.links:[]).includes(String(t.id)));return `<div class="panel w kn"><h3>Central de conhecimento</h3><label class="f" for="kn-topic">Conteúdo</label><select class="inp" id="kn-topic">${opts}</select><p class="muted">${esc(d.subject)} · ${esc(d.status)}</p><div class="kn-metrics"><div><b>${d.stats.dn}/${d.stats.tot}</b><small>Atividades concluídas</small></div><div><b>${d.stats.n?d.stats.acc+'%':'—'}</b><small>Acertos (${d.stats.n})</small></div><div><b>${d.steps.filter(Boolean).length}/6</b><small>Etapas</small></div><div><b>${d.revisions.filter(r=>!r.done).length}</b><small>Revisões pendentes</small></div></div>${btn('flow','Abrir fluxo de estudo')} ${btn('report','Relatório semanal')}<div id="kn-report" hidden class="kn-preview"></div> <span id="kn-status" role="status" class="muted"></span></div>
<div class="panel w kn"><h3>Recuperação ativa</h3><p class="muted">Escreva de memória antes de consultar o resumo. Depois compare e registre lacunas.</p>${area('recall','O que consigo lembrar?',i.recall)}<button class="btn ghost" data-kn="reveal" aria-expanded="false" aria-controls="kn-reference">Comparar com minhas notas</button><div id="kn-reference" hidden class="kn-preview">${markdown(d.note)||'Nenhuma anotação ainda.'}</div>${area('reflection','Lacunas e próximos passos',i.reflection)}${btn('excerpt','Transformar trecho em flashcard')}${finish(d,3)}</div>
<div class="panel w kn"><h3>Anotações do conteúdo</h3><p class="muted">Mesmo resumo do mapa de domínio. Markdown: títulos, negrito, itálico, listas, citações e código.</p>${area('note','Resumo',d.note)}${btn('preview','Alternar prévia')} ${btn('excerpt','Transformar trecho em flashcard')}${finish(d,2)}<div id="kn-preview" class="kn-preview" hidden></div>${area('materials','Referências livres',i.materials)}</div><div class="panel w kn"><h3 tabindex="-1" id="as-materials">Biblioteca do conteúdo</h3><p class="muted">Links externos, sem armazenar arquivos no navegador.</p>${library(i)}<label for="kn-mtitle">Nome do material</label><input class="inp" id="kn-mtitle" maxlength="200"><label for="kn-murl">Endereço HTTPS ou HTTP</label><input class="inp" id="kn-murl" type="url" maxlength="2000">${btn('material-add','Adicionar material')}${finish(d,1)}</div>
<div class="panel w kn"><h3>Mapa de conhecimento</h3>${graph(d)}<h3>Conexões entre conteúdos</h3><label class="f" for="kn-related">Relacionar assunto</label><select class="inp" id="kn-related"><option value="">Selecione</option>${d.topics.filter(t=>String(t.id)!==k).map(t=>`<option value="${esc(t.id)}">${esc(t.subject+' · '+t.title)}</option>`).join('')}</select>${btn('link','Adicionar conexão')}${links.map(t=>`<div class="kn-link"><button class="btn ghost" data-kn="goto" data-id="${esc(t.id)}">${esc(t.title)}</button><button class="btn ghost" data-kn="unlink" data-id="${esc(t.id)}" aria-label="Remover conexão">Remover</button></div>`).join('')}</div>
<div class="panel w kn"><h3>Revisões e erros</h3>${btn('review','Programar revisão deste conteúdo')}${d.revisions.some(r=>r.kind==='knowledge')?finish(d,5):''}<p class="muted">${d.revisions.length} revisões associadas · ${d.errors.length} erros com assunto correspondente</p>${d.revisions.map(r=>`<div>${esc(r.due)} · ${r.done?'Concluída':'Pendente'}</div>`).join('')}${d.errors.map(e=>`<p>${esc(e.note||e.topic)}</p>`).join('')}</div>
<div class="panel w kn"><h3>Flashcards vinculados</h3><p class="muted">${d.cards.length} cards criados com vínculo explícito. Cards antigos continuam no baralho original.</p>${d.cards.map(c=>`<details><summary>${esc(c.f)}</summary><p>${esc(c.b)}</p></details>`).join('')}<label class="f" for="kn-front">Frente</label><textarea class="inp" id="kn-front" rows="2" maxlength="5000">${esc(i.draft?.front)}</textarea><label class="f" for="kn-back">Verso</label><textarea class="inp" id="kn-back" rows="3" maxlength="5000">${esc(i.draft?.back)}</textarea>${btn('flash','Criar flashcard')}${finish(d,4)}<span role="status" id="as-card-status"></span></div>`;}
// Cache the selection on its panel before a button takes focus (including touch and keyboard).
function remember(e) {
  const panel=e.target.closest?.('.kn');
  if(!panel)return;
  const area=e.target.closest('textarea[data-kn-field]');
  if(area && area.selectionEnd>area.selectionStart){
    panel.dataset.excerpt=area.value.slice(area.selectionStart,area.selectionEnd).trim();
    return;
  }
  const sel=window.getSelection();
  const preview=sel?.anchorNode?.parentElement?.closest('#kn-reference,#kn-preview');
  if(preview && !preview.hidden && panel.contains(preview) && preview.contains(sel.focusNode) && !sel.isCollapsed){
    panel.dataset.excerpt=sel.toString().trim();
  }
}
for(const event of ['select','pointerup','keyup','contextmenu'])document.addEventListener(event,remember);
document.addEventListener('selectionchange',()=>{
  const sel=window.getSelection(), target=sel?.anchorNode?.parentElement;
  if(target)remember({target});
});
document.addEventListener('input',e=>{
  if(e.target.matches('textarea[data-kn-field]'))delete e.target.closest('.kn').dataset.excerpt;
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-kn="excerpt"]');
  if(!b)return;
  const panel=b.closest('.kn'), text=panel.dataset.excerpt, back=document.getElementById('kn-back'),front=document.getElementById('kn-front');
  const status=document.getElementById('kn-status');
  let local=panel.querySelector('.as-excerpt-msg');
  if(!local){local=document.createElement('p');local.className='muted as-excerpt-msg';local.setAttribute('role','status');b.after(local);}
  if(!text){local.textContent='Selecione um trecho nas notas ou na sua resposta.';return;}
  if(back.value.trim() && back.value.trim()!==text){
    local.textContent='Há um verso em edição. Salve ou limpe o rascunho antes de usar outro trecho.';return;
  }
  if(text.length>back.maxLength){local.textContent='Selecione um trecho de até '+back.maxLength+' caracteres.';return;}
  back.value=text;back.dispatchEvent(new Event('input',{bubbles:true}));front.focus({preventScroll:true});front.scrollIntoView({block:'center',behavior:'instant'});
  local.textContent='';status.textContent='Trecho inserido no verso.';
});
window.EstudosKnowledge={page,markdown,finish};})();
