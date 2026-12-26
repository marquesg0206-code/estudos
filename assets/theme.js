(function(){'use strict';
  var KEY = window.StudyProfiles.key('estudos_soldado_pe_v1'); /* chave de dados: NÃO renomear (preserva os dados do usuário) */
  var root = document.documentElement;

  /* ---------- utilidades de cor ---------- */
  function hexRgb(h) { h = String(h).replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); var n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function rgbHex(c) { return '#' + c.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function mix(a, b, t) { a = hexRgb(a); b = hexRgb(b); return rgbHex([0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * t; })); }
  function lum(h) { var c = hexRgb(h).map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  function cr(a, b) { var x = lum(a), y = lum(b); if (x < y) { var t = x; x = y; y = t; } return (x + .05) / (y + .05); }
  function rgba(h, a) { var c = hexRgb(h); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function trip(h) { return hexRgb(h).join(','); }
  function validHex(h) { return typeof h === 'string' && /^#[0-9a-fA-F]{6}$/.test(h); }
  /* aproxima fg de "alvo" (preto/branco) até atingir o contraste mínimo contra todos os fundos */
  function ensure(fg, bgs, min, toward) {
    bgs = [].concat(bgs);
    for (var i = 0; i <= 40; i++) {
      var c = i ? mix(fg, toward, i / 40) : fg;
      if (bgs.every(function (b) { return cr(c, b) >= min; })) return c;
    }
    return toward;
  }
  var FAMILIES = {
    voonoturno: {
      name: 'Voo Noturno', cat: 'tec', shell: 'orbita', kind: 'new',
      desc: 'Cabine à noite e sinalização de aeroporto. Voo Diurno no modo claro.',
      dark: { bg:'#14121C', bg2:'#211C30', card:'#232228', ink:'#F4F2EA', muted:'#B0ADB8', ac:'#FBF8EE', acT:'#F2C230', glow:['#211C30','#14121C','#211C30'] },
      light:{ bg:'#EDEBE4', bg2:'#E3E6EF', card:'#FBF8EE', ink:'#22202A', muted:'#5E5B66', ac:'#232228', acT:'#8A6300', glow:['#E3E6EF','#EDEBE4','#E3E6EF'] }
    },

  };

  var DEFAULT = { v: 1, family: 'voonoturno', mode: 'dark', accent: '', fx: 'medium', glass: false, surface: 'solid', motion: 'auto', density: 'comfortable' };
  var FX = { none: 0, low: .5, medium: 1, high: 1.35 };

  function norm(l) {
    l = l && typeof l === 'object' ? l : {};
    var o = {};
    for (var k in DEFAULT) o[k] = DEFAULT[k];
    o.mode = l.mode === 'light' || (l.mode === 'auto' && !sysDark()) ? 'light' : 'dark';
    if (l.motion === 'reduced' || l.motion === 'auto') o.motion = l.motion;
    if (l.density === 'compact' || l.density === 'comfortable') o.density = l.density;
    return o;
  }
  function fromLegacy(s){return norm({mode:s && s.theme});}
  function sysDark() { try { return !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); } catch (e) { return false; } }
  function resolveMode(l) { return l.mode === 'auto' ? (sysDark() ? 'dark' : 'light') : l.mode; }

  /* ---------- derivação de todos os tokens ---------- */
  var VARS = [];
  function derive(look, mode) {
    var F = FAMILIES[look.family], s = F[mode], d = mode === 'dark', V = {};
    var bg = s.bg, bg2 = s.bg2, card = s.card, ink = s.ink;
    var ac = s.ac, acT = s.acT;
    if (look.accent) {
      ac = look.accent;
      acT = ensure(look.accent, [bg, bg2, card], 4.5, d ? '#FFFFFF' : '#000000');
    }
    /* texto sobre o destaque: claro ou escuro, o que tiver mais contraste; se nenhum chegar a 4,5, ajusta o destaque */
    var dark = d ? '#0B0F1A' : '#0B0F1A', light = '#FFFFFF', onAc = light;
    function worst(c, t) { return Math.min(cr(t, mix(c, '#000000', .16)), cr(t, mix(c, '#FFFFFF', .07)), cr(t, c)); }
    var wl = worst(ac, light), wd = worst(ac, dark);
    if (wl >= 4.5 || wl >= wd) { onAc = light; var g = 0; while (worst(ac, light) < 4.5 && g++ < 30) ac = mix(ac, '#000000', .05); }
    else { onAc = dark; var g2 = 0; while (worst(ac, dark) < 4.5 && g2++ < 30) ac = mix(ac, '#FFFFFF', .05); }
    var acD = mix(ac, '#000000', .16), acL = mix(ac, '#FFFFFF', .07), ac2 = mix(ac, '#FFFFFF', d ? .16 : .1), ac3 = d ? mix(ac, '#FFFFFF', .42) : mix(ac, '#FFFFFF', .5);
    if (look.accent === '' && s.glow) { /* tema original: a luz ambiente usa as cores da família */ }
    var glass = look.glass, solidCards = !glass || look.surface === 'solid';
    var A = function (a) { return glass ? a : 1; };
    var panel = solidCards ? mix(bg, card, .72) : rgba(card, d ? .62 : .66);
    var cardC = solidCards ? card : rgba(card, d ? .85 : .88);
    var cardh = solidCards ? mix(card, d ? '#FFFFFF' : acT, d ? .06 : .05) : (d ? rgba(mix(card, '#FFFFFF', .07), .92) : '#FFFFFF');
    var win = glass ? rgba(d ? mix(bg, card, .35) : '#FFFFFF', d ? .66 : .52) : mix(bg, bg2, .5);
    var side = glass ? rgba(d ? bg : bg2, d ? .78 : .84) : mix(bg, bg2, d ? .25 : .6);
    var modal = glass ? rgba(d ? mix(bg2, card, .2) : bg2, d ? .92 : .94) : (d ? mix(bg2, card, .2) : bg2);
    var field = glass ? (d ? rgba(mix(bg, '#000000', .4), .62) : 'rgba(255,255,255,.9)') : (d ? mix(bg, '#000000', .25) : '#FFFFFF');
    var line = d ? 'rgba(255,255,255,.09)' : rgba(ink, .11), lineh = rgba(acT, d ? .34 : .38);
    var red = d ? '#FF9AAB' : '#B03650', yellow = d ? '#EBC77A' : '#7C5A06', green = d ? '#7FD6B2' : '#17684A';
    var sidetxt = mix(ink, bg, d ? .12 : .1), sidemuted = ensure(mix(s.muted, bg, d ? .12 : .1), [bg, bg2], 4.5, d ? '#FFFFFF' : '#000000');
    var darkS = F.dark; /* as "folhas" do relógio seguem a paleta escura da família */
    var flip1 = mix(darkS.bg2, darkS.ac, .14), flip2 = mix(darkS.bg, darkS.bg2, .3);
    var shRgb = d ? trip(mix(bg, '#000000', .5)) : trip(mix(ink, bg, .55));
    var sEra = d ? mix(acT, '#FFFFFF', 0) : acT;

    V['--bg'] = bg; V['--bg2'] = bg2; V['--panel'] = panel; V['--card'] = cardC; V['--cardh'] = cardh; V['--win'] = win;
    V['--ink'] = ink; V['--muted'] = s.muted; V['--line'] = line; V['--lineh'] = lineh;
    V['--side'] = side; V['--sidetxt'] = sidetxt; V['--sidehover'] = rgba(d ? acT : ac, d ? .12 : .08); V['--sidemuted'] = sidemuted;
    V['--accent'] = acT; V['--blue'] = ac; V['--blue2'] = ac2; V['--btn'] = ac; V['--btntxt'] = onAc;
    V['--flip1'] = flip1; V['--flip2'] = flip2; V['--fliptxt'] = darkS.ink; V['--flipshadow'] = d ? 'rgba(0,0,0,.4)' : rgba(ink, .2);
    V['--red'] = red; V['--yellow'] = yellow; V['--green'] = green;
    V['--r'] = F.r || '20px'; V['--field'] = field; V['--modal'] = modal; V['--hole'] = d ? mix(card, bg, .15) : mix(bg2, bg, .4);
    V['--ttxt'] = ink; V['--tpill'] = rgba(acT, d ? .16 : .11);
    V['--t1'] = 'linear-gradient(145deg,' + rgba(ac, d ? .34 : .22) + ',' + (d ? cardC : '#FFFFFF') + ' ' + (d ? 62 : 66) + '%)';
    V['--t2'] = cardC; V['--t3'] = cardC; V['--t4'] = cardC;
    V['--vzgrid'] = d ? 'rgba(255,255,255,.08)' : rgba(ink, .09);
    V['--vzink'] = ink;
    V['--page'] = 'radial-gradient(120% 90% at 100% 0%,' + rgba(ac2, d ? .45 : .35) + ',transparent 60%),linear-gradient(160deg,' + bg2 + ',' + bg + ')';
    /* ambiente */
    V['--ac'] = ac; V['--ac-d'] = acD; V['--ac-l'] = acL; V['--ac2'] = ac2; V['--ac3'] = ac3; V['--on-ac'] = onAc;
    V['--ac-rgb'] = trip(ac); V['--ac2-rgb'] = trip(ac2); V['--ac3-rgb'] = trip(ac3); V['--acd-rgb'] = trip(acD);
    V['--glow1'] = trip(look.accent ? ac : s.glow[0]); V['--glow2'] = trip(look.accent ? acD : s.glow[1]); V['--glow3'] = trip(look.accent ? ac3 : s.glow[2]);
    V['--sh-rgb'] = shRgb; V['--bg-rgb'] = trip(bg); V['--ink-rgb'] = trip(ink);
    V['--fx'] = String(FX[look.fx]);
    /* estados e gráficos */
    /* séries de gráficos: categorias fixas (não mudam com a família, para não confundir áreas) */
    var SER = d ? ['#3987e5', '#d95926', '#199e70', '#c98500', '#d55181'] : ['#2570CC', '#eb6834', '#1baf7a', '#eda100', '#e87ba4'];
    SER.forEach(function (c, i) { V['--s' + (i + 1)] = c; V['--on-s' + (i + 1)] = cr('#FFFFFF', c) >= cr('#0B0F1A', c) ? '#FFFFFF' : '#0B0F1A'; });
    V['--ok-solid'] = '#1B7A55'; V['--warn-solid'] = '#966012';
    V['--bad-solid'] = '#B83250'; V['--on-bad'] = '#FFFFFF';
    V['--ok'] = green; V['--warn'] = yellow; V['--bad'] = red;
    V['--ok-bg'] = rgba(green, d ? .16 : .14); V['--warn-bg'] = rgba(yellow, d ? .16 : .16); V['--bad-bg'] = rgba(red, d ? .16 : .12);
    /* aliases semânticos (use estes em código novo) */
    V['--ds-bg'] = bg; V['--ds-bg-raised'] = bg2; V['--ds-surface'] = cardC; V['--ds-surface-soft'] = panel; V['--ds-surface-hover'] = cardh;
    V['--ds-text'] = ink; V['--ds-text-muted'] = s.muted; V['--ds-border'] = line; V['--ds-border-strong'] = lineh;
    V['--ds-accent'] = ac; V['--ds-accent-text'] = acT; V['--ds-on-accent'] = onAc; V['--ds-hover'] = V['--sidehover']; V['--ds-focus'] = ac2;
    V['--ds-success'] = green; V['--ds-warning'] = yellow; V['--ds-danger'] = red;
    V['color-scheme'] = d ? 'dark' : 'light';
    return V;
  }

  /* ---------- aplicação no <html> ---------- */
  var applied = [];
  function setMeta(color) { var m = document.getElementById('tcolor'); if (m && color) m.setAttribute('content', color); }
  function apply(look) {
    look = norm(look);
    var F = FAMILIES[look.family], mode = resolveMode(look);
    root.setAttribute('data-theme', mode);
    root.setAttribute('data-skin', F.shell);
    root.setAttribute('data-family', look.family);
    root.setAttribute('data-fx', look.fx);
    root.setAttribute('data-glass', look.glass ? 'on' : 'off');
    root.setAttribute('data-surface', look.glass ? look.surface : 'solid');
    root.setAttribute('data-density', look.density);
    root.setAttribute('data-motion', look.motion);
    root.style.colorScheme = mode;
    applied.forEach(function (k) { root.style.removeProperty(k); }); applied = [];
    var tokens = null;
  {
      tokens = derive(look, mode);
      for (var k in tokens) { if (k === 'color-scheme') continue; root.style.setProperty(k, tokens[k]); applied.push(k); }
      setMeta(tokens['--bg']);
  }
    var out = { mode: mode, shell: F.shell, family: look.family, tokens: tokens, look: look }; DS.cur = out; return out;
  }
  function boot() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    var look = s ? (s.look ? norm(s.look) : fromLegacy(s)) : norm(null);
    apply(look);
  }

  /* ---------- auditoria de contraste (usada nos testes) ---------- */
  function audit() {
    var out = [];
    Object.keys(FAMILIES).forEach(function (id) {
      if (FAMILIES[id].kind !== 'new') return;
      ['light', 'dark'].forEach(function (m) {
        var V = derive(norm({ family: id, mode: m }), m), s = FAMILIES[id][m];
        var surf = mix(s.bg, s.card, .85);
        var chk = function (name, a, b, min) { var r = cr(a, b); out.push({ fam: id, mode: m, pair: name, ratio: Math.round(r * 100) / 100, min: min, ok: r >= min }); };
        chk('texto/fundo', s.ink, s.bg, 7); chk('texto/superfície', s.ink, surf, 7); chk('secundário/fundo', V['--muted'], s.bg, 4.5); chk('secundário/superfície', V['--muted'], surf, 4.5);
        chk('destaque-texto/fundo', V['--accent'], s.bg, 4.5); chk('destaque-texto/superfície', V['--accent'], surf, 4.5);
        chk('texto-no-botão', V['--btntxt'], V['--ac'], 4.5); chk('texto-no-botão (claro do degradê)', V['--btntxt'], V['--ac-l'], 4.5);
        chk('erro/superfície', V['--red'], surf, 4.5); chk('alerta/superfície', V['--yellow'], surf, 4.5); chk('sucesso/superfície', V['--green'], surf, 4.5);
        chk('erro/fundo', V['--red'], s.bg, 4.5); chk('alerta/fundo', V['--yellow'], s.bg, 4.5); chk('sucesso/fundo', V['--green'], s.bg, 4.5);
        chk('menu-texto/fundo', V['--sidetxt'], s.bg, 4.5); chk('menu-secundário/fundo', V['--sidemuted'], s.bg, 4.5);
        [1, 2, 3, 4, 5].forEach(function (i) { chk('série ' + i + '/superfície', V['--s' + i], surf, 2); chk('texto na série ' + i, V['--on-s' + i], V['--s' + i], 4.5); });
      });
    });
    return out;
  }

  var DS = {
    KEY: KEY, FAMILIES: FAMILIES, DEFAULT: DEFAULT, FX: FX, norm: norm, fromLegacy: fromLegacy, apply: apply, boot: boot, derive: derive,
    resolveMode: resolveMode, audit: audit, contrast: cr, mix: mix, ensure: ensure, validHex: validHex, onSystemChange: null,
  };
  window.DS = DS;
  boot();
})();
