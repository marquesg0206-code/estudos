/* Plano de estudos: Soldado PM-PE / CBM-PE (AOCP). Gera matérias, assuntos e cartões semanais. */
(function (root) {
  'use strict';

  var START = '2026-11-02';   // segunda-feira
  var EXAM = '2027-02-28';    // domingo
  var WEEKS = 17;             // 17 semanas x 7 dias = 119 dias (02/11/2026 a 28/02/2027)

  var SUBJECTS = [
    { k: 'LP',  name: 'Língua Portuguesa',                      short: 'Português',           color: '#F2A7C3' },
    { k: 'DA',  name: 'Noções de Direito Administrativo',       short: 'Dir. Administrativo', color: '#A9C4F5' },
    { k: 'DC',  name: 'Noções de Direito Constitucional',       short: 'Dir. Constitucional', color: '#F5D44E' },
    { k: 'HP',  name: 'História de Pernambuco',                 short: 'Hist. Pernambuco',    color: '#F7B98B' },
    { k: 'DP',  name: 'Direito',                                short: 'Direito',             color: '#B7A6F0' },
    { k: 'RL',  name: 'Raciocínio Lógico',                      short: 'Rac. Lógico',         color: '#9AD9C0' },
    { k: 'INF', name: 'Informática',                            short: 'Informática',         color: '#8FD0EA' },
    { k: 'DH',  name: 'Direitos Humanos e Legislação Extravagante', short: 'Dir. Humanos',   color: '#E5A3A3' },
    { k: 'RED', name: 'Redação',                                short: 'Redação',             color: '#C8D98A' },
    { k: 'SIM', name: 'Simulado / Revisão',                     short: 'Simulado',            color: '#D9D2BE' }
  ];

  // [título, incidência]  (alta | media | baixa) na ordem do edital
  var SYL = {
    LP: [
      ['Compreensão e interpretação de textos', 'alta'],
      ['Tipologia e gêneros textuais', 'media'],
      ['Ortografia oficial e acentuação gráfica', 'media'],
      ['Emprego das classes de palavras', 'alta'],
      ['Estrutura e formação de palavras', 'baixa'],
      ['Sintaxe: termos da oração, período simples e composto', 'alta'],
      ['Pontuação', 'alta'],
      ['Concordância verbal e nominal', 'alta'],
      ['Regência verbal e nominal; crase', 'alta'],
      ['Colocação pronominal', 'media'],
      ['Significação das palavras: sinonímia, antonímia, polissemia, denotação e conotação', 'media'],
      ['Coesão, coerência e reescrita de frases', 'alta'],
      ['Figuras de linguagem', 'baixa'],
      ['Variação linguística e níveis de linguagem', 'baixa']
    ],
    DA: [
      ['Estado, governo e administração pública; princípios', 'alta'],
      ['Organização administrativa: administração direta e indireta', 'media'],
      ['Poderes administrativos', 'alta'],
      ['Ato administrativo', 'alta'],
      ['Agentes públicos: regime jurídico e disciplina', 'media'],
      ['Responsabilidade civil do Estado', 'alta'],
      ['Improbidade administrativa', 'media'],
      ['Licitações e contratos: noções', 'baixa'],
      ['Controle da administração pública', 'baixa'],
      ['Serviços públicos', 'baixa'],
      ['Bens públicos', 'baixa']
    ],
    DC: [
      ['Princípios fundamentais', 'alta'],
      ['Direitos e deveres individuais e coletivos (art. 5º)', 'alta'],
      ['Direitos sociais, nacionalidade e direitos políticos', 'media'],
      ['Organização político-administrativa do Estado', 'media'],
      ['Administração pública (arts. 37 a 41)', 'alta'],
      ['Poderes Legislativo, Executivo e Judiciário: noções', 'media'],
      ['Funções essenciais à Justiça', 'baixa'],
      ['Defesa do Estado e das instituições democráticas', 'media'],
      ['Segurança pública (art. 144)', 'alta'],
      ['Forças Armadas, polícias militares e corpos de bombeiros militares', 'media']
    ],
    HP: [
      ['Pernambuco colonial: capitania de Duarte Coelho e economia açucareira', 'media'],
      ['Invasão holandesa e governo de Maurício de Nassau', 'alta'],
      ['Insurreição Pernambucana e Restauração', 'media'],
      ['Guerra dos Mascates', 'baixa'],
      ['Revolução Pernambucana de 1817', 'alta'],
      ['Confederação do Equador (1824)', 'alta'],
      ['Revolta Praieira (1848)', 'media'],
      ['Abolição da escravidão e movimentos sociais do século XIX', 'baixa'],
      ['República Velha: coronelismo, cangaço e oligarquias', 'media'],
      ['Era Vargas, Interventoria e Ligas Camponesas', 'media'],
      ['Regime militar e redemocratização em Pernambuco', 'baixa'],
      ['Aspectos geográficos, regiões e cultura de Pernambuco', 'media'],
      ['Economia pernambucana: cana, algodão, polo industrial e Suape', 'media']
    ],
    DP: [
      ['Princípios e aplicação da lei penal', 'alta'],
      ['Teoria do crime: fato típico, ilicitude e culpabilidade', 'alta'],
      ['Excludentes de ilicitude e de culpabilidade', 'alta'],
      ['Tentativa, desistência voluntária e arrependimento', 'media'],
      ['Imputabilidade penal e erro', 'media'],
      ['Crimes contra a pessoa', 'alta'],
      ['Crimes contra o patrimônio', 'alta'],
      ['Crimes contra a administração pública', 'alta'],
      ['Penas, medidas de segurança e extinção da punibilidade', 'media'],
      ['Noções de processo penal: inquérito e prisão em flagrante', 'media'],
      ['Código Penal Militar: crime militar e parte geral', 'media'],
      ['Código de Processo Penal Militar: noções', 'baixa']
    ],
    RL: [
      ['Proposições, conectivos e estruturas lógicas', 'alta'],
      ['Tabelas-verdade, equivalências e negações', 'alta'],
      ['Argumentação e diagramas lógicos', 'alta'],
      ['Sequências e padrões', 'media'],
      ['Teoria dos conjuntos', 'media'],
      ['Análise combinatória e probabilidade', 'media'],
      ['Razão, proporção, regra de três e porcentagem', 'alta'],
      ['Resolução de problemas e contagem', 'media'],
      ['Operações numéricas, MMC e MDC', 'baixa'],
      ['Geometria básica e unidades de medida', 'baixa']
    ],
    INF: [
      ['Hardware, software e sistemas operacionais (Windows)', 'media'],
      ['Editor de textos (Word / Writer)', 'alta'],
      ['Planilhas eletrônicas (Excel / Calc)', 'alta'],
      ['Apresentações (PowerPoint / Impress)', 'baixa'],
      ['Internet, navegadores e correio eletrônico', 'alta'],
      ['Redes de computadores, intranet e extranet', 'media'],
      ['Segurança da informação: vírus, malwares e backup', 'alta'],
      ['Computação em nuvem e ferramentas de colaboração', 'media'],
      ['Noções de Linux', 'baixa']
    ],
    DH: [
      ['Declaração Universal dos Direitos Humanos', 'alta'],
      ['Convenção Americana de Direitos Humanos (Pacto de São José)', 'media'],
      ['Direitos humanos e atividade policial: uso da força', 'alta'],
      ['Lei de Tortura (Lei 9.455/97)', 'alta'],
      ['Abuso de autoridade (Lei 13.869/19)', 'alta'],
      ['Lei de Drogas (Lei 11.343/06)', 'alta'],
      ['Estatuto do Desarmamento (Lei 10.826/03)', 'media'],
      ['Estatuto da Criança e do Adolescente (Lei 8.069/90)', 'media'],
      ['Lei Maria da Penha (Lei 11.340/06)', 'media'],
      ['Organizações criminosas (Lei 12.850/13)', 'baixa'],
      ['Crimes hediondos (Lei 8.072/90)', 'baixa'],
      ['Juizados Especiais Criminais (Lei 9.099/95)', 'baixa'],
      ['Crimes de racismo e igualdade racial (Lei 7.716/89)', 'media'],
      ['Estatuto do Idoso e da Pessoa com Deficiência', 'baixa']
    ],
    // [título, incidência, modo, rótulo da sessão]
    RED: [
      ['Estrutura do texto dissertativo-argumentativo', 'alta', 'Aula', 'Teoria'],
      ['Tema, tese e seleção de argumentos', 'alta', 'Aula', 'Teoria'],
      ['Treino 1: texto completo (15 a 20 linhas) e autocorreção', 'alta', 'Questões', 'Prática'],
      ['Coesão: conectivos e referenciação', 'alta', 'Aula', 'Teoria'],
      ['Coerência, progressão textual e paragrafação', 'media', 'Aula', 'Teoria'],
      ['Treino 2: tema de segurança pública', 'alta', 'Questões', 'Prática'],
      ['Norma culta aplicada: erros mais comuns na redação', 'alta', 'Leitura', 'Teoria'],
      ['Introdução e conclusão: modelos de parágrafo', 'media', 'Aula', 'Teoria'],
      ['Treino 3: tema de atualidade social', 'alta', 'Questões', 'Prática'],
      ['Proposta de intervenção e fechamento do texto', 'media', 'Aula', 'Teoria'],
      ['Repertório sociocultural: dados, leis e exemplos', 'media', 'Leitura', 'Teoria'],
      ['Treino 4: tema de direitos humanos e cidadania', 'alta', 'Questões', 'Prática'],
      ['Critérios de avaliação da banca AOCP', 'alta', 'Leitura', 'Teoria'],
      ['Treino 5: simulado de redação cronometrado', 'alta', 'Questões', 'Prática'],
      ['Reescrita e revisão de textos próprios', 'media', 'Leitura', 'Prática'],
      ['Treino 6: redação completa com correção detalhada', 'alta', 'Questões', 'Prática']
    ]
  };

  var ORDER = ['LP', 'DA', 'DC', 'HP', 'DP', 'RL', 'INF', 'DH'];

  function utc(s) { var p = s.split('-').map(Number); return Date.UTC(p[0], p[1] - 1, p[2]); }
  function addDays(s, n) {
    var d = new Date(utc(s) + n * 86400000);
    return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
  }

  function sessionsOf(topic) {
    var t = topic.title;
    if (topic.imp === 'alta') {
      return [
        { topic: topic, mode: 'Aula', label: 'Teoria (1/3)' },
        { topic: topic, mode: 'Questões', label: 'Questões (2/3)' },
        { topic: topic, mode: 'Leitura', label: 'Revisão ativa (3/3)' }
      ];
    }
    if (topic.imp === 'media') {
      return [
        { topic: topic, mode: 'Aula', label: 'Teoria (1/2)' },
        { topic: topic, mode: 'Questões', label: 'Questões (2/2)' }
      ];
    }
    return [{ topic: topic, mode: 'Aula', label: 'Teoria + questões' }];
  }

  // distribui os itens de uma semana entre segunda e sábado (0..5)
  function assignWeek(items) {
    var bySubj = {};
    items.forEach(function (it) { (bySubj[it.subj] = bySubj[it.subj] || []).push(it); });
    var keys = Object.keys(bySubj).sort(function (a, b) {
      function rank(k) { return k === 'RED' ? -3 : (k === 'LP' ? -2 : (k === 'INF' ? -1 : 0)); }
      var ra = rank(a), rb = rank(b);
      if (ra !== rb) return ra - rb;
      return bySubj[b].length - bySubj[a].length;
    });
    var best = null, bestScore = 1e9;
    for (var off = 0; off < 12; off++) {
      var days = [[], [], [], [], [], []];
      var fail = 0;
      keys.forEach(function (k) {
        var list = bySubj[k];
        if (k === 'RED') { list.forEach(function (it) { days[5].push(it); }); return; }
        list.forEach(function (it) {
          var pick = -1, ps = 1e9;
          for (var d = 0; d < 6; d++) {
            var day = days[d];
            if (day.length >= 3) continue;
            var subs = day.map(function (x) { return x.subj; });
            if (subs.indexOf(k) >= 0) continue;
            if (k === 'LP' && subs.indexOf('INF') >= 0) continue;
            if (k === 'INF' && subs.indexOf('LP') >= 0) continue;
            var near = 0;
            [d - 1, d + 1].forEach(function (n) {
              if (n >= 0 && n < 6 && days[n].some(function (x) { return x.subj === k; })) near += 4;
            });
            var sc = day.length * 10 + near + ((d + off) % 6) * 0.3;
            if (sc < ps) { ps = sc; pick = d; }
          }
          if (pick < 0) { fail++; for (var d2 = 0; d2 < 6; d2++) if (days[d2].length < 3) { pick = d2; break; } if (pick < 0) pick = 0; }
          days[pick].push(it);
        });
      });
      var min = Math.min.apply(null, days.map(function (x) { return x.length; }));
      var score = fail * 100 + (min < 2 ? 50 : 0) + off * 0.01;
      if (score < bestScore) { bestScore = score; best = days; }
      if (fail === 0 && min >= 2) break;
    }
    // preserva a ordem pedagógica (teoria -> questões -> revisão) dentro da semana
    Object.keys(bySubj).forEach(function (k) {
      if (k === 'RED') return;
      var seq = bySubj[k];
      var pos = [];
      best.forEach(function (day, d) { day.forEach(function (it) { if (it.subj === k) pos.push({ d: d, it: it }); }); });
      pos.sort(function (a, b) { return a.d - b.d; });
      pos.forEach(function (p, i) {
        var src = seq[i];
        var cur = best[p.d].indexOf(p.it);
        best[p.d][cur] = src;
      });
    });
    return best;
  }

  function buildPlan() {
    var topics = [], tid = 0, queues = {};
    ORDER.forEach(function (k) {
      queues[k] = [];
      SYL[k].forEach(function (t) {
        var topic = { id: 't' + (++tid), subj: k, title: t[0], imp: t[1] };
        topics.push(topic);
        sessionsOf(topic).forEach(function (s) { queues[k].push(s); });
      });
    });
    var redTopics = SYL.RED.map(function (t) {
      var topic = { id: 't' + (++tid), subj: 'RED', title: t[0], imp: t[1], mode: t[2], label: t[3] };
      topics.push(topic);
      return topic;
    });

    var cards = [], cid = 0;
    function card(topic, subj, title, imp, date, order, mode, label, min, extra) {
      var c = {
        id: 'c' + (++cid), topicId: topic ? topic.id : null, subj: subj, title: title, imp: imp,
        date: date, order: order, status: 'todo', mode: mode, session: label, min: min
      };
      if (extra) Object.keys(extra).forEach(function (k) { c[k] = extra[k]; });
      cards.push(c);
    }

    var counts = {};
    ORDER.forEach(function (k) { counts[k] = 0; });
    var W = WEEKS - 1; // 16 semanas de conteúdo
    for (var w = 0; w < W; w++) {
      var items = [];
      ORDER.forEach(function (k) {
        var S = queues[k].length;
        var n = Math.floor(S * (w + 1) / W) - Math.floor(S * w / W);
        for (var i = 0; i < n; i++) {
          var s = queues[k][counts[k]++];
          items.push({ subj: k, topic: s.topic, mode: s.mode, label: s.label });
        }
      });
      var rt = redTopics[w];
      items.push({ subj: 'RED', topic: rt, mode: rt.mode, label: rt.label });
      var days = assignWeek(items);
      var wstart = addDays(START, w * 7);
      days.forEach(function (list, d) {
        var min = list.length ? Math.round(240 / list.length / 5) * 5 : 0;
        list.forEach(function (it, i) {
          card(it.topic, it.subj, it.topic.title, it.topic.imp, addDays(wstart, d), i, it.mode, it.label, min);
        });
      });
      var sun = addDays(wstart, 6);
      var subs = ORDER.filter(function (k) { return items.some(function (x) { return x.subj === k; }); })
        .map(function (k) { return SUBJECTS.filter(function (s) { return s.k === k; })[0].short; }).join(', ');
      card(null, 'SIM', 'Simulado semanal (questões no estilo AOCP)', 'alta', sun, 0, 'Questões', 'Simulado', 150);
      card(null, 'SIM', 'Revisão da semana: ' + subs, 'alta', sun, 1, 'Leitura', 'Revisão', 90);
    }

    // Semana 17: revisão final
    var ws = addDays(START, 16 * 7);
    function rev(subj, d, order, min, text, mode) {
      var sj = SUBJECTS.filter(function (s) { return s.k === subj; })[0];
      card(null, subj, text || ('Revisão final: ' + sj.name), 'alta', addDays(ws, d), order, mode || 'Leitura', 'Revisão final', min);
    }
    var plan17 = [
      [['LP'], ['DC'], ['DH']],
      [['DA'], ['DP'], ['HP']],
      [['RL'], ['INF'], ['RED']],
      [['SIM', 'Revisão do caderno de erros'], ['HP', 'Revisão rápida de datas e fatos: História de Pernambuco'], ['RL', 'Questões finais: Raciocínio Lógico', 'Questões']],
      [['LP', 'Questões finais: Língua Portuguesa', 'Questões'], ['DA', 'Questões finais: Direito Administrativo', 'Questões'], ['DP', 'Questões finais: Direito', 'Questões']],
      [['RED', 'Redação: revisão dos modelos de parágrafo e conectivos'], ['INF', 'Revisão leve: Informática'], ['SIM', 'Organização do material, sono e descanso']]
    ];
    plan17.forEach(function (list, d) {
      var min = Math.round(240 / list.length / 5) * 5;
      list.forEach(function (x, i) { rev(x[0], d, i, min, x[1], x[2]); });
    });
    card(null, 'SIM', 'Dia da prova: boa sorte!', 'alta', EXAM, 0, 'Leitura', 'Prova', 0, { event: true });

    return { topics: topics, cards: cards };
  }

  var api = { START: START, EXAM: EXAM, WEEKS: WEEKS, SUBJECTS: SUBJECTS, buildPlan: buildPlan, utc: utc, addDays: addDays };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.PLAN = api;
})(typeof window !== 'undefined' ? window : globalThis);
