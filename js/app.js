/* ===== Métro des langues — application ===== */
(function () {
  'use strict';

  window.__errors = [];
  window.addEventListener('error', function (e) { window.__errors.push(String(e.message)); });

  var C = window.COURSE || { de: {}, es: {} };
  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var CECRL = { A1: 'Découverte', A2: 'Intermédiaire', B1: 'Seuil', B2: 'Avancé', C1: 'Autonome', C2: 'Maîtrise' };
  var LANGS = {
    de: { name: 'Allemand', native: 'Deutsch', code: 'de-DE', line: 'Ligne D', letter: 'D',
      chars: ['ä', 'ö', 'ü', 'ß'], upper: ['Ä', 'Ö', 'Ü', 'ß'] },
    es: { name: 'Espagnol', native: 'Español', code: 'es-ES', line: 'Ligne E', letter: 'E',
      chars: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'], upper: ['Á', 'É', 'Í', 'Ó', 'Ú', 'Ñ', 'Ü', '¿', '¡'] }
  };
  var PASS = 70;          // % pour valider un test de niveau
  var SERIES = 5;         // questions par série de placement
  var SERIES_OK = 4;      // bonnes réponses pour monter d'un niveau

  var $main = document.getElementById('main');

  /* ---------- Utilitaires ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function stripTags(s) { return String(s).replace(/<[^>]+>/g, ''); }
  function deaccent(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss'); }
  function norm(s) {
    return String(s).toLowerCase().replace(/[’`´]/g, "'")
      .replace(/^[\s¿¡"«»'.,;:!?-]+|[\s.!?,;:"«»]+$/g, '').replace(/\s+/g, ' ').trim();
  }
  function parseVocab(v) {
    return String(v || '').split('|').map(function (p) {
      var i = p.indexOf('='); return [p.slice(0, i).trim(), p.slice(i + 1).trim()];
    }).filter(function (p) { return p[0]; });
  }
  function parseTable(t) {
    var rows = String(t).trim().split('\n').map(function (r) { return r.split('|').map(function (c) { return c.trim(); }); });
    var h = rows.shift();
    return '<div class="tablewrap"><table><thead><tr>' + h.map(function (c) { return '<th>' + c + '</th>'; }).join('') +
      '</tr></thead><tbody>' + rows.map(function (r) {
        return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }
  function words(s) { var m = String(s).trim().match(/[^\s]+/g); return m ? m.length : 0; }
  function lvlData(lang, lvl) { return (C[lang] && C[lang][lvl]) || null; }
  function isLang(l) { return Object.prototype.hasOwnProperty.call(LANGS, l); }
  function isLevel(l) { return LEVELS.indexOf(l) >= 0; }

  var toastTimer;
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2800);
  }

  var ICON = {
    audio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
    cards: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6.5A2.5 2.5 0 0 1 5.5 4h9A2.5 2.5 0 0 1 17 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 17.5v-11zM19 7l1.2.3a2 2 0 0 1 1.4 2.4l-2.4 9a2 2 0 0 1-1.5 1.4L19 7z"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v16H6.5a1.5 1.5 0 0 0 0 3H20v1H6.5A2.5 2.5 0 0 1 4 19.5v-15zM8 6v2h8V6H8z"/></svg>',
    pen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zm17.7-10.2a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>',
    flag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3h2v18H5V3zm3 1h11l-2.5 4L19 12H8V4z"/></svg>'
  };
  function audioBtn(text, lang, label) {
    return '<button type="button" class="audio" data-say="' + esc(text) + '" data-lang="' + lang + '" aria-label="' + esc(label || 'Écouter') + '" title="Écouter">' + ICON.audio + '</button>';
  }

  /* ---------- Progression (localStorage) ---------- */
  var KEY = 'metro-progress';
  var P = load();
  function blank() { return { v: 1, lessons: {}, reading: {}, writing: {}, tests: {}, placement: {}, cards: {} }; }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { var o = JSON.parse(raw); var b = blank(); for (var k in b) if (!o[k]) o[k] = b[k]; return o; }
    } catch (e) {}
    return blank();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
  function lk(lang, lvl) { return lang + '-' + lvl; }

  function levelStats(lang, lvl) {
    var k = lk(lang, lvl), d = lvlData(lang, lvl), n = d ? d.lessons.length : 5, done = 0;
    for (var i = 0; i < n; i++) if (P.lessons[k + '-' + (i + 1)]) done++;
    var reading = P.reading[k] != null, writing = !!(P.writing[k] && P.writing[k].done);
    var t = P.tests[k] || null, passed = !!(t && t.passed);
    var steps = done + (reading ? 1 : 0) + (writing ? 1 : 0) + (passed ? 1 : 0);
    var pct = passed ? 100 : Math.round(steps / (n + 3) * 100);
    return { done: done, n: n, reading: reading, writing: writing, test: t, passed: passed, pct: pct };
  }
  function recommended(lang) {
    var hi = -1;
    LEVELS.forEach(function (l, i) { if (levelStats(lang, l).passed) hi = i; });
    var next = Math.min(hi + 1, LEVELS.length - 1);
    var pl = P.placement[lang];
    if (pl && LEVELS.indexOf(pl.level) > next) next = LEVELS.indexOf(pl.level);
    return LEVELS[next];
  }

  /* ---------- Audio (synthèse vocale du navigateur) ---------- */
  var playingBtn = null, warnedVoice = {};
  function pickVoice(lang) {
    if (!('speechSynthesis' in window)) return null;
    var vs = speechSynthesis.getVoices(), code = LANGS[lang].code, base = lang;
    return vs.filter(function (v) { return v.lang === code; })[0] ||
      vs.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(base) === 0; })[0] || null;
  }
  function clearPlaying() { if (playingBtn) playingBtn.classList.remove('playing'); playingBtn = null; }
  function speak(text, lang, btn) {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      toast('La lecture audio n’est pas disponible sur ce navigateur.'); return;
    }
    var wasPlaying = btn && btn === playingBtn;
    speechSynthesis.cancel(); clearPlaying();
    if (wasPlaying) return;
    var clean = stripTags(text).replace(/\([^)]*\)/g, ' ').replace(/_{2,}/g, '…').replace(/\s+/g, ' ').trim();
    if (!clean) return;
    var u = new SpeechSynthesisUtterance(clean);
    u.lang = LANGS[lang].code; u.rate = 0.9;
    var v = pickVoice(lang);
    if (v) u.voice = v;
    else if (speechSynthesis.getVoices().length && !warnedVoice[lang]) {
      warnedVoice[lang] = 1;
      toast('Aucune voix ' + (lang === 'de' ? 'allemande' : 'espagnole') + ' installée : la prononciation peut être approximative.');
    }
    if (btn) { playingBtn = btn; btn.classList.add('playing'); }
    u.onend = u.onerror = function () { if (playingBtn === btn) clearPlaying(); };
    speechSynthesis.speak(u);
  }
  if ('speechSynthesis' in window) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = function () { speechSynthesis.getVoices(); }; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-say],[data-say-el]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var text = b.getAttribute('data-say');
    if (b.hasAttribute('data-say-el')) { var el = document.getElementById(b.getAttribute('data-say-el')); text = el ? el.innerText : ''; }
    speak(text, b.getAttribute('data-lang'), b);
  });

  /* ---------- Clavier de caractères spéciaux ---------- */
  var kbd = document.getElementById('kbd'), kbdInner = document.getElementById('kbdInner');
  var kbdTarget = null, shift = false, kbdHide;
  function kbdChars(mode) {
    if (mode === 'all') return { low: LANGS.de.chars.concat(LANGS.es.chars.filter(function (c) { return c !== 'ü'; })), up: LANGS.de.upper.concat(LANGS.es.upper.filter(function (c) { return c !== 'Ü'; })) };
    return { low: LANGS[mode].chars, up: LANGS[mode].upper };
  }
  function renderKbd() {
    if (!kbdTarget) return;
    var set = kbdChars(kbdTarget.getAttribute('data-kbd')), list = shift ? set.up : set.low;
    kbdInner.innerHTML = list.map(function (c) { return '<button type="button" data-ch="' + c + '" aria-label="Insérer ' + c + '">' + c + '</button>'; }).join('') +
      '<button type="button" class="shift' + (shift ? ' on' : '') + '" data-shift aria-label="Majuscules" title="Majuscules">⇧</button>';
  }
  document.addEventListener('focusin', function (e) {
    var t = e.target;
    if (t.matches && t.matches('[data-kbd]')) { clearTimeout(kbdHide); kbdTarget = t; renderKbd(); kbd.hidden = false; }
  });
  document.addEventListener('focusout', function (e) {
    if (e.target.matches && e.target.matches('[data-kbd]')) kbdHide = setTimeout(function () { kbd.hidden = true; kbdTarget = null; }, 150);
  });
  kbd.addEventListener('pointerdown', function (e) { e.preventDefault(); }); // garde le focus dans le champ
  kbd.addEventListener('mousedown', function (e) { e.preventDefault(); });
  kbd.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || !kbdTarget) return;
    if (b.hasAttribute('data-shift')) { shift = !shift; renderKbd(); return; }
    insertAt(kbdTarget, b.getAttribute('data-ch'));
    if (shift) { shift = false; renderKbd(); }
  });
  function insertAt(el, ch) {
    var s = el.selectionStart == null ? el.value.length : el.selectionStart, en = el.selectionEnd == null ? s : el.selectionEnd;
    el.value = el.value.slice(0, s) + ch + el.value.slice(en);
    el.selectionStart = el.selectionEnd = s + ch.length;
    el.focus();
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  document.addEventListener('keydown', function (e) {
    if (!document.getElementById('flash') || (e.target.matches && e.target.matches('input,textarea,select'))) return;
    var id = e.key === 'ArrowRight' ? 'knew' : e.key === 'ArrowLeft' ? 'again' : null, b = id && document.getElementById(id);
    if (b && !b.disabled) b.click();
  });

  /* ---------- Thème ---------- */
  document.getElementById('themeBtn').addEventListener('click', function () {
    var cur = document.documentElement.getAttribute('data-theme');
    var dark = cur ? cur === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    var next = dark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('metro-theme', next); } catch (e) {}
  });

  /* ---------- Composants : exercices à correction immédiate ---------- */
  // QCM : [question, [options], indexBonneRéponse, explication]
  // À compléter : [question avec ___, "réponse|variante", explication]
  function isQcm(x) { return Array.isArray(x[1]); }
  function exerciseHTML(x, i, lang) {
    var h = '<div class="ex" data-i="' + i + '"><div class="q"><span class="n">' + (i + 1) + '</span><span>' + x[0].replace(/_{3,}/g, '<span class="tl">_____</span>') + '</span></div>';
    if (isQcm(x)) {
      var order = shuffle(x[1].map(function (_, k) { return k; }));
      h += '<div class="opts">' + order.map(function (k) { return '<button type="button" class="opt" data-k="' + k + '">' + x[1][k] + '</button>'; }).join('') + '</div>';
    } else {
      h += '<div class="fill"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-kbd="' + lang + '" aria-label="Votre réponse"><button type="button" class="btn primary sm" data-check>Vérifier</button></div>';
    }
    return h + '<div class="fb"></div></div>';
  }
  function checkFill(input, expected) {
    var alts = expected.split('|'), v = norm(input);
    if (!v) return 'empty';
    for (var i = 0; i < alts.length; i++) if (norm(alts[i]) === v) return 'ok';
    for (i = 0; i < alts.length; i++) if (deaccent(norm(alts[i])) === deaccent(v)) return 'accent';
    return 'ko';
  }
  function bindExercises(box, list, lang, onDone) {
    var answered = 0, score = 0;
    box.innerHTML = list.map(function (x, i) { return exerciseHTML(x, i, lang); }).join('');
    function finish(exEl, ok, msg) {
      answered++; if (ok) score++;
      var fb = exEl.querySelector('.fb');
      fb.innerHTML = '<div class="feedback ' + msg.cls + '">' + msg.html + '</div>';
      if (answered === list.length && onDone) onDone(score, list.length);
    }
    box.addEventListener('click', function (e) {
      var exEl = e.target.closest('.ex'); if (!exEl || exEl.dataset.done) return;
      var x = list[+exEl.dataset.i];
      var opt = e.target.closest('.opt');
      if (opt && isQcm(x)) {
        exEl.dataset.done = 1;
        var k = +opt.dataset.k, ok = k === x[2];
        exEl.querySelectorAll('.opt').forEach(function (b) {
          b.disabled = true;
          if (+b.dataset.k === x[2]) b.classList.add('correct');
        });
        if (!ok) opt.classList.add('wrong');
        finish(exEl, ok, { cls: ok ? 'ok' : 'ko', html: (ok ? '<b>Bravo !</b> ' : '<b>Pas tout à fait.</b> Bonne réponse : <b>' + x[1][x[2]] + '</b>. ') + (x[3] || '') });
        return;
      }
      if (e.target.closest('[data-check]')) checkOne(exEl, x);
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.matches('.fill input')) { e.preventDefault(); var exEl = e.target.closest('.ex'); if (!exEl.dataset.done) checkOne(exEl, list[+exEl.dataset.i]); }
    });
    function checkOne(exEl, x) {
      var inp = exEl.querySelector('input'), r = checkFill(inp.value, x[1]), good = x[1].split('|')[0];
      if (r === 'empty') { toast('Écrivez votre réponse d’abord.'); inp.focus(); return; }
      exEl.dataset.done = 1; inp.disabled = true; exEl.querySelector('[data-check]').disabled = true;
      inp.classList.add(r === 'ok' ? 'correct' : 'wrong');
      if (r === 'ok') finish(exEl, true, { cls: 'ok', html: '<b>Bravo !</b> ' + (x[2] || '') });
      else if (r === 'accent') finish(exEl, false, { cls: 'warn', html: '<b>Presque !</b> Attention aux accents ou à l’orthographe : <b>' + esc(good) + '</b>. ' + (x[2] || '') });
      else finish(exEl, false, { cls: 'ko', html: '<b>Pas tout à fait.</b> Réponse attendue : <b>' + esc(good) + '</b>. ' + (x[2] || '') });
    }
  }

  /* ---------- Composant : quiz question par question (tests) ---------- */
  // questions : [question, [options], indexBonneRéponse]
  function runQuiz(box, qs, opts) {
    var i = 0, answers = [];
    function show() {
      var q = qs[i], order = shuffle(q[1].map(function (_, k) { return k; }));
      box.innerHTML = '<div class="card"><div class="row small muted"><span>' + esc(opts.label || 'Question') + ' ' + (i + 1) + ' / ' + qs.length + '</span><span class="spacer"></span>' + (opts.tag || '') + '</div>' +
        '<div class="scorebar" style="margin:.6rem 0 1rem"><i style="width:' + Math.round(i / qs.length * 100) + '%"></i></div>' +
        '<div class="ex" style="border:0;padding:0"><div class="q"><span>' + q[0].replace(/_{3,}/g, '<span class="tl">_____</span>') + '</span></div>' +
        '<div class="opts">' + order.map(function (k) { return '<button type="button" class="opt" data-k="' + k + '">' + q[1][k] + '</button>'; }).join('') + '</div></div></div>';
      box.querySelector('.opts').addEventListener('click', function (e) {
        var b = e.target.closest('.opt'); if (!b) return;
        answers.push(+b.dataset.k); i++;
        if (i < qs.length) show(); else opts.onFinish(answers.filter(function (a, n) { return a === qs[n][2]; }).length, answers);
      });
    }
    show();
  }
  function reviewHTML(qs, answers) {
    return '<ol class="stack" style="padding-left:1.2rem">' + qs.map(function (q, n) {
      var ok = answers[n] === q[2];
      return '<li><div>' + q[0].replace(/_{3,}/g, '_____') + '</div><div class="small">' +
        (ok ? '<span class="pill ok">Correct</span> ' + q[1][q[2]] :
          '<span class="pill" style="background:var(--ko-soft);color:var(--ko)">Votre réponse</span> ' + q[1][answers[n]] + '<br><span class="pill ok">Bonne réponse</span> ' + q[1][q[2]]) +
        '</div></li>';
    }).join('') + '</ol>';
  }

  /* ---------- Vues ---------- */
  function crumbs(items) {
    return '<nav class="crumbs" aria-label="Fil d’Ariane">' + items.map(function (it, i) {
      return (i ? '<span aria-hidden="true">›</span>' : '') + (it[1] ? '<a href="' + it[1] + '">' + it[0] + '</a>' : '<span>' + it[0] + '</span>');
    }).join('') + '</nav>';
  }
  function setTitle(t) { document.title = t ? t + ' — Métro des langues' : 'Métro des langues — allemand et espagnol'; }

  function viewHome() {
    setTitle('');
    var h = '<section class="hero"><h1>Deux lignes, six stations, un terminus : C2.</h1>' +
      '<p class="lead">Apprenez l’allemand et l’espagnol du niveau A1 au C2 du CECRL. Chaque station se remplit au fil des leçons et devient pleine quand vous réussissez son test.</p>' +
      '<div class="row" style="margin:1rem 0 1.4rem"><a class="btn ink" href="#/placement">Trouver mon niveau</a><a class="btn" href="#/lexique">Lexique</a></div></section>';
    ['de', 'es'].forEach(function (lang) {
      var L = LANGS[lang], rec = recommended(lang), validated = LEVELS.filter(function (l) { return levelStats(lang, l).passed; }).length;
      h += '<section class="card metro lang-' + lang + '" aria-label="' + L.line + ' : ' + L.name + '"><div class="metro-head"><span class="linebadge" aria-hidden="true">' + L.letter + '</span><h2>' + L.line + ' · ' + L.name + '</h2>' +
        '<span class="meta">' + validated + ' / 6 stations validées · niveau conseillé : <b>' + rec + '</b></span></div><div class="line">';
      LEVELS.forEach(function (lvl) {
        var s = levelStats(lang, lvl), d = lvlData(lang, lvl);
        h += '<a class="station' + (s.passed ? ' done' : '') + '" href="#/' + lang + '/' + lvl + '" aria-label="' + L.name + ' ' + lvl + ', ' + (s.passed ? 'validé' : s.pct + ' %') + '">' +
          (rec === lvl ? '<span class="here">Vous êtes ici</span>' : '') +
          '<span class="dot" style="--p:' + s.pct + '"><span>' + lvl + '</span></span><span class="txt"><span class="name">' + (d ? d.name : CECRL[lvl]) + '</span>' +
          '<span class="sub">' + (s.passed ? 'Validé ✓' : s.pct + ' %') + '</span></span></a>';
      });
      h += '</div></section>';
    });
    h += '<div class="metro-legend"><span><i class="l1"></i>Station en cours : l’anneau se remplit (leçons, lecture, écriture)</span><span><i class="l2"></i>Station validée : test réussi à 70 % ou plus</span></div>';
    $main.innerHTML = h;
  }

  function viewLevel(lang, lvl) {
    var d = lvlData(lang, lvl), L = LANGS[lang]; if (!d) return notFound();
    var s = levelStats(lang, lvl), k = lk(lang, lvl), idx = LEVELS.indexOf(lvl);
    setTitle(L.name + ' ' + lvl);
    var h = crumbs([['Plan', '#/'], [L.line + ' · ' + L.name], [lvl]]) +
      '<div class="level-head' + (s.passed ? ' done' : '') + '"><div class="bigdot" style="--p:' + s.pct + '"><b>' + lvl + '</b></div><div><h1 style="margin:0">' + d.name + '</h1>' +
      '<div class="muted">' + L.name + ' · niveau ' + lvl + ' (' + CECRL[lvl] + ') · ' + (s.passed ? '<span class="pill ok">Station validée</span>' : '<span class="pill accent">' + s.pct + ' % du parcours</span>') + '</div></div></div>' +
      '<div class="card" style="margin-top:1.2rem"><h2>Objectifs du niveau</h2><ul class="goals">' + d.goals.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card"><h2>Leçons</h2><ol class="stops">' + d.lessons.map(function (ls, i) {
        var pr = P.lessons[k + '-' + (i + 1)];
        return '<li><a class="stop' + (pr ? ' done' : '') + '" href="#/' + lang + '/' + lvl + '/lecon/' + (i + 1) + '"><span class="sdot">' + (pr ? '✓' : i + 1) + '</span><span class="stxt"><b>' + ls.t + '</b><small>' +
          (pr ? 'Terminée · exercices ' + pr.best + ' / ' + pr.n : 'Grammaire · exemples · 8 mots · 4 exercices') + '</small></span></a></li>';
      }).join('') + '</ol></div>' +
      '<h2 style="margin-top:1.5rem">Sur la ligne</h2><div class="tools">' +
      tool('#/' + lang + '/' + lvl + '/cartes', ICON.cards, 'Cartes de vocabulaire', countVocab(d) + ' mots, dans les deux sens') +
      tool('#/' + lang + '/' + lvl + '/lecture', ICON.book, 'Compréhension écrite', s.reading ? 'Score : ' + P.reading[k] + ' / ' + d.reading.q.length : d.reading.title) +
      tool('#/' + lang + '/' + lvl + '/ecriture', ICON.pen, 'Expression écrite', s.writing ? 'Texte rédigé ✓' : 'Sujet + modèle de réponse') +
      tool('#/' + lang + '/' + lvl + '/test', ICON.flag, 'Test de niveau', s.test ? 'Meilleur score : ' + s.test.best + ' %' + (s.passed ? ' ✓' : '') : '12 questions · validé dès 70 %') +
      '</div><div class="pager">' +
      (idx > 0 ? '<a class="btn" href="#/' + lang + '/' + LEVELS[idx - 1] + '">← ' + LEVELS[idx - 1] + '</a>' : '<span></span>') +
      (idx < 5 ? '<a class="btn" href="#/' + lang + '/' + LEVELS[idx + 1] + '">' + LEVELS[idx + 1] + ' →</a>' : '<span class="pill">Terminus</span>') + '</div>';
    $main.innerHTML = h;
  }
  function tool(href, ico, title, sub) {
    return '<a class="tool" href="' + href + '"><span class="ico">' + ico + '</span><span><b>' + title + '</b><small>' + sub + '</small></span></a>';
  }
  function countVocab(d) { return d.lessons.reduce(function (n, l) { return n + parseVocab(l.v).length; }, 0); }

  function viewLesson(lang, lvl, n) {
    var d = lvlData(lang, lvl), L = LANGS[lang]; if (!d) return notFound();
    var i = parseInt(n, 10) - 1, ls = d.lessons[i]; if (!ls) return notFound();
    var key = lk(lang, lvl) + '-' + (i + 1), pr = P.lessons[key];
    setTitle(ls.t + ' (' + L.name + ' ' + lvl + ')');
    var tables = ls.tb ? (Array.isArray(ls.tb) ? ls.tb : [ls.tb]) : [];
    var h = crumbs([['Plan', '#/'], [L.name + ' ' + lvl, '#/' + lang + '/' + lvl], ['Leçon ' + (i + 1)]]) +
      '<div class="row"><span class="badge">' + lvl + '·' + (i + 1) + '</span>' + (pr ? '<span class="pill ok">Terminée · ' + pr.best + ' / ' + pr.n + '</span>' : '') + '</div>' +
      '<h1 style="margin-top:.5rem">' + ls.t + '</h1><div class="lesson-body">' +
      '<section class="card grammar"><h2>Grammaire</h2>' + ls.g + tables.map(parseTable).join('') + '</section>' +
      '<section class="card"><h2>Exemples</h2><ul class="examples">' + ls.ex.map(function (e) {
        return '<li>' + audioBtn(e[0], lang, 'Écouter l’exemple') + '<div><div class="tlx" lang="' + lang + '">' + e[0] + '</div><div class="fr">' + e[1] + '</div></div></li>';
      }).join('') + '</ul></section>' +
      '<section class="card"><h2>Vocabulaire</h2><div class="vocab">' + parseVocab(ls.v).map(function (w) {
        return '<div class="w">' + audioBtn(w[0], lang, 'Écouter ' + w[0]) + '<div><b lang="' + lang + '">' + w[0] + '</b><small>' + w[1] + '</small></div></div>';
      }).join('') + '</div></section>' +
      '<section class="card"><h2>Exercices</h2><p class="muted small">Correction immédiate. Les boutons de caractères spéciaux apparaissent quand vous écrivez.</p><div id="exs"></div><div id="exres"></div></section></div>' +
      '<div class="pager">' + (i > 0 ? '<a class="btn" href="#/' + lang + '/' + lvl + '/lecon/' + i + '">← Leçon ' + i + '</a>' : '<a class="btn" href="#/' + lang + '/' + lvl + '">← Niveau ' + lvl + '</a>') +
      (i < d.lessons.length - 1 ? '<a class="btn primary" href="#/' + lang + '/' + lvl + '/lecon/' + (i + 2) + '">Leçon ' + (i + 2) + ' →</a>' : '<a class="btn primary" href="#/' + lang + '/' + lvl + '/lecture">Compréhension →</a>') + '</div>';
    $main.innerHTML = h;
    var res = document.getElementById('exres');
    function start() {
      res.innerHTML = '';
      bindExercises(document.getElementById('exs'), ls.x, lang, function (sc, tot) {
        var old = P.lessons[key];
        P.lessons[key] = { done: true, best: Math.max(sc, old ? old.best : 0), n: tot, last: sc };
        save();
        res.innerHTML = '<div class="tip" style="margin-top:1rem"><b>' + sc + ' / ' + tot + '</b> — ' + (sc === tot ? 'Parfait ! ' : sc >= tot / 2 ? 'Bien joué. ' : 'Relisez la règle et réessayez. ') +
          'La leçon est marquée comme terminée.<div class="row" style="margin-top:.6rem"><button class="btn sm" type="button" id="redo">Refaire les exercices</button></div></div>';
        document.getElementById('redo').onclick = start;
      });
    }
    start();
  }

  function viewReading(lang, lvl) {
    var d = lvlData(lang, lvl), L = LANGS[lang]; if (!d) return notFound();
    var r = d.reading, k = lk(lang, lvl);
    setTitle('Compréhension ' + L.name + ' ' + lvl);
    var paras = r.text.split('\n').filter(Boolean);
    $main.innerHTML = crumbs([['Plan', '#/'], [L.name + ' ' + lvl, '#/' + lang + '/' + lvl], ['Compréhension']]) +
      '<h1>' + r.title + '</h1><p class="muted">Lisez (ou écoutez) le texte, puis répondez aux trois questions.' + (P.reading[k] != null ? ' Dernier score : <b>' + P.reading[k] + ' / ' + r.q.length + '</b>.' : '') + '</p>' +
      '<section class="card"><div class="row" style="margin-bottom:.8rem"><button type="button" class="btn sm" data-say-el="rtext" data-lang="' + lang + '">' + ICON.audio.replace('<svg', '<svg width="16" height="16"') + ' Écouter le texte</button></div>' +
      '<div class="reading-text" id="rtext" lang="' + lang + '">' + paras.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div></section>' +
      '<section class="card"><h2>Questions</h2><div id="rq"></div><div id="rres"></div></section>' +
      '<div class="pager"><a class="btn" href="#/' + lang + '/' + lvl + '">← Niveau ' + lvl + '</a><a class="btn primary" href="#/' + lang + '/' + lvl + '/ecriture">Écriture →</a></div>';
    bindExercises(document.getElementById('rq'), r.q, lang, function (sc, tot) {
      P.reading[k] = sc; save();
      document.getElementById('rres').innerHTML = '<div class="tip" style="margin-top:1rem"><b>' + sc + ' / ' + tot + '</b> — compréhension enregistrée.</div>';
    });
  }

  function viewWriting(lang, lvl) {
    var d = lvlData(lang, lvl), L = LANGS[lang]; if (!d) return notFound();
    var w = d.writing, k = lk(lang, lvl), st = P.writing[k] || {};
    var min = w.min || 40;
    setTitle('Écriture ' + L.name + ' ' + lvl);
    $main.innerHTML = crumbs([['Plan', '#/'], [L.name + ' ' + lvl, '#/' + lang + '/' + lvl], ['Écriture']]) +
      '<h1>Expression écrite</h1>' +
      '<section class="card"><h2>Sujet</h2><p>' + w.prompt + '</p><p class="small muted">Longueur conseillée : ' + w.words + ' mots.</p>' +
      (w.tips ? '<div class="tip small"><b>Pensez à utiliser :</b><ul class="checklist" style="margin:.3rem 0 0">' + w.tips.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>' : '') + '</section>' +
      '<section class="card"><label for="wtext"><h2>Votre texte</h2></label><textarea id="wtext" data-kbd="' + lang + '" lang="' + lang + '" spellcheck="false" placeholder="Écrivez ici…"></textarea>' +
      '<div class="row" style="margin-top:.6rem"><span class="small muted" id="wcount">0 mot</span><span class="spacer"></span><button type="button" class="btn" id="wshow">Voir le modèle</button><button type="button" class="btn primary" id="wdone">J’ai terminé</button></div></section>' +
      '<section class="card hidden" id="wmodel"><div class="row"><h2 style="margin:0">Modèle de réponse</h2><span class="spacer"></span>' + audioBtn(w.model, lang, 'Écouter le modèle') + '</div>' +
      '<div class="model" lang="' + lang + '" style="margin-top:.8rem">' + w.model.split('\n').map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>' +
      '<p class="small muted" style="margin-top:.8rem">Comparez : structure, connecteurs, temps verbaux, accords. Le modèle n’est qu’une réponse possible parmi d’autres.</p></section>' +
      '<div class="pager"><a class="btn" href="#/' + lang + '/' + lvl + '">← Niveau ' + lvl + '</a><a class="btn primary" href="#/' + lang + '/' + lvl + '/test">Test de niveau →</a></div>';
    var ta = document.getElementById('wtext'), cnt = document.getElementById('wcount');
    ta.value = st.text || '';
    function upd() { var n = words(ta.value); cnt.textContent = n + (n > 1 ? ' mots' : ' mot'); }
    upd();
    ta.addEventListener('input', function () { upd(); P.writing[k] = P.writing[k] || {}; P.writing[k].text = ta.value; save(); });
    function showModel() { var m = document.getElementById('wmodel'); m.classList.remove('hidden'); m.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    document.getElementById('wshow').onclick = showModel;
    document.getElementById('wdone').onclick = function () {
      var n = words(ta.value), need = Math.max(10, Math.round(min / 2));
      if (n < need) { toast('Écrivez au moins ' + need + ' mots pour valider (vous en avez ' + n + ').'); return; }
      P.writing[k] = { done: true, text: ta.value }; save();
      toast('Texte enregistré. Comparez-le avec le modèle.'); showModel();
    };
  }

  function viewTest(lang, lvl) {
    var d = lvlData(lang, lvl), L = LANGS[lang]; if (!d) return notFound();
    var k = lk(lang, lvl), prev = P.tests[k];
    setTitle('Test ' + L.name + ' ' + lvl);
    $main.innerHTML = crumbs([['Plan', '#/'], [L.name + ' ' + lvl, '#/' + lang + '/' + lvl], ['Test']]) +
      '<h1>Test de niveau ' + lvl + '</h1><p class="muted">' + d.test.length + ' questions sur les points du niveau. La station est validée à partir de ' + PASS + ' % (soit ' + Math.ceil(d.test.length * PASS / 100) + ' bonnes réponses).' +
      (prev ? ' Meilleur score : <b>' + prev.best + ' %</b>.' : '') + '</p><div id="tq"></div>';
    var box = document.getElementById('tq');
    function begin() {
      box.innerHTML = '<div class="card center"><p>Prêt ? Une seule réponse par question, correction à la fin.</p><button class="btn primary" type="button" id="go">Commencer le test</button></div>';
      document.getElementById('go').onclick = function () {
        runQuiz(box, d.test, { label: 'Question', onFinish: function (sc, ans) {
          var pct = Math.round(sc / d.test.length * 100), ok = pct >= PASS, old = P.tests[k];
          P.tests[k] = { best: Math.max(pct, old ? old.best : 0), last: pct, passed: ok || !!(old && old.passed), date: Date.now() };
          save();
          box.innerHTML = '<div class="card result"><div class="big">' + pct + ' %</div><p><b>' + sc + ' / ' + d.test.length + '</b> bonnes réponses.</p>' +
            (ok ? '<p class="feedback ok" style="display:inline-block">Station ' + lvl + ' validée ! Elle est maintenant pleine sur le plan.</p>' : '<p class="feedback ko" style="display:inline-block">Il faut ' + PASS + ' % pour valider. Revoyez les leçons puis retentez.</p>') +
            '<div class="row" style="justify-content:center;margin-top:1rem"><button class="btn" type="button" id="again">Recommencer</button><a class="btn primary" href="#/' + lang + '/' + lvl + '">Retour au niveau</a>' +
            (ok && LEVELS.indexOf(lvl) < 5 ? '<a class="btn primary" href="#/' + lang + '/' + LEVELS[LEVELS.indexOf(lvl) + 1] + '">Station suivante →</a>' : '') + '</div></div>' +
            '<div class="card"><h2>Correction</h2>' + reviewHTML(d.test, ans) + '</div>';
          document.getElementById('again').onclick = begin;
        } });
      };
    }
    begin();
  }

  function viewCards(lang, lvl) {
    var d = lvlData(lang, lvl), L = LANGS[lang]; if (!d) return notFound();
    var k = lk(lang, lvl), all = [];
    d.lessons.forEach(function (ls) { all = all.concat(parseVocab(ls.v)); });
    var known = (P.cards[k] && P.cards[k].known) || [];
    var dir = 'tl', deck = 'all';
    setTitle('Cartes ' + L.name + ' ' + lvl);
    $main.innerHTML = crumbs([['Plan', '#/'], [L.name + ' ' + lvl, '#/' + lang + '/' + lvl], ['Cartes']]) +
      '<h1>Cartes de vocabulaire</h1><p class="muted">Touchez la carte pour la retourner, puis dites honnêtement si vous saviez. Au clavier : ← à revoir, → je savais.</p>' +
      '<div id="fcwrap"><div class="row" style="margin-bottom:1rem"><div class="seg" role="group" aria-label="Sens"><button type="button" data-dir="tl" class="on">' + L.name + ' → français</button><button type="button" data-dir="fr">Français → ' + L.name.toLowerCase() + '</button></div>' +
      '<div class="seg" role="group" aria-label="Paquet"><button type="button" data-deck="all" class="on">Tout (' + all.length + ')</button><button type="button" data-deck="review">À revoir (<span id="nrev"></span>)</button></div></div>' +
      '<div id="fc"></div></div>';
    var fc = document.getElementById('fc'), queue = [], stats;
    function nrev() { document.getElementById('nrev').textContent = all.filter(function (w) { return known.indexOf(w[0]) < 0; }).length; }
    function persist() { P.cards[k] = { known: known }; save(); nrev(); }
    function start() {
      var src = deck === 'all' ? all : all.filter(function (w) { return known.indexOf(w[0]) < 0; });
      queue = shuffle(src); stats = { ok: 0, again: 0, total: src.length };
      if (!queue.length) { fc.innerHTML = '<div class="card center"><p>Aucune carte à revoir : vous connaissez tous les mots de ce niveau !</p><button class="btn" type="button" data-deck-all>Revoir tout le paquet</button></div>'; return; }
      card();
    }
    function card() {
      if (!queue.length) {
        fc.innerHTML = '<div class="card result"><div class="big">' + stats.ok + ' / ' + stats.total + '</div><p>mots connus du premier coup.</p><div class="row" style="justify-content:center"><button class="btn primary" type="button" id="fcagain">Recommencer</button><a class="btn" href="#/' + lang + '/' + lvl + '">Retour au niveau</a></div></div>';
        document.getElementById('fcagain').onclick = start; return;
      }
      var w = queue[0], front = dir === 'tl' ? w[0] : w[1], back = dir === 'tl' ? w[1] : w[0];
      fc.innerHTML = '<div class="flash-wrap"><p class="small muted center">' + queue.length + ' carte' + (queue.length > 1 ? 's' : '') + ' restante' + (queue.length > 1 ? 's' : '') + '</p>' +
        '<div class="flash" id="flash" role="button" tabindex="0" aria-label="Retourner la carte"><div class="face front"><span class="word"' + (dir === 'tl' ? ' lang="' + lang + '"' : '') + '>' + front + '</span>' +
        (dir === 'tl' ? audioBtn(w[0], lang) : '') + '<span class="hint">Touchez pour retourner</span></div>' +
        '<div class="face back"><span class="word"' + (dir === 'fr' ? ' lang="' + lang + '"' : '') + '>' + back + '</span>' + (dir === 'fr' ? audioBtn(w[0], lang) : '') + '<span class="hint">' + front + '</span></div></div>' +
        '<div class="row" style="justify-content:center;margin-top:1rem"><button type="button" class="btn ko" id="again" disabled>À revoir</button><button type="button" class="btn ok" id="knew" disabled>Je savais</button></div></div>';
      var f = document.getElementById('flash'), bA = document.getElementById('again'), bK = document.getElementById('knew');
      f.onclick = function () { f.classList.toggle('flipped'); bA.disabled = bK.disabled = false; };
      f.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } };
      bK.onclick = function () {
        if (!w.missed) stats.ok++;
        if (known.indexOf(w[0]) < 0) known.push(w[0]);
        queue.shift(); persist(); card();
      };
      bA.onclick = function () {
        w.missed = true; stats.again++;
        var i = known.indexOf(w[0]); if (i >= 0) known.splice(i, 1);
        queue.shift(); queue.splice(Math.min(3, queue.length), 0, w); persist(); card();
      };
    }
    document.getElementById('fcwrap').addEventListener('click', function (e) {
      var b = e.target.closest('[data-dir],[data-deck],[data-deck-all]'); if (!b) return;
      if (b.hasAttribute('data-deck-all')) { deck = 'all'; }
      else if (b.dataset.dir) dir = b.dataset.dir; else deck = b.dataset.deck;
      $main.querySelectorAll('[data-dir]').forEach(function (x) { x.classList.toggle('on', x.dataset.dir === dir); });
      $main.querySelectorAll('[data-deck]').forEach(function (x) { x.classList.toggle('on', x.dataset.deck === deck); });
      all.forEach(function (w) { delete w.missed; });
      start();
    });
    nrev(); start();
  }

  function allVocab() {
    var out = [];
    ['de', 'es'].forEach(function (lang) {
      LEVELS.forEach(function (lvl) {
        var d = lvlData(lang, lvl); if (!d) return;
        d.lessons.forEach(function (ls, i) {
          parseVocab(ls.v).forEach(function (w) { out.push({ lang: lang, lvl: lvl, n: i + 1, tl: w[0], fr: w[1], key: deaccent(norm(w[0] + ' ' + w[1])) }); });
        });
      });
    });
    return out;
  }
  function viewLexique() {
    setTitle('Lexique');
    var all = allVocab();
    $main.innerHTML = crumbs([['Plan', '#/'], ['Lexique']]) + '<h1>Lexique</h1><p class="muted">Tous les mots des leçons (' + all.length + '). La recherche ignore les accents et fonctionne dans les deux sens.</p>' +
      '<div class="card"><input type="search" class="search" id="q" placeholder="Rechercher : Buch, voiture, ciudad…" data-kbd="all" aria-label="Rechercher un mot">' +
      '<div class="row" style="margin-top:.7rem"><select id="fl" aria-label="Langue"><option value="">Les deux langues</option><option value="de">Allemand</option><option value="es">Espagnol</option></select>' +
      '<select id="fv" aria-label="Niveau"><option value="">Tous niveaux</option>' + LEVELS.map(function (l) { return '<option>' + l + '</option>'; }).join('') + '</select><span class="spacer"></span><span class="small muted" id="cnt"></span></div></div>' +
      '<div class="card"><ul class="lex" id="lex"></ul></div>';
    var q = document.getElementById('q'), fl = document.getElementById('fl'), fv = document.getElementById('fv'), ul = document.getElementById('lex'), cnt = document.getElementById('cnt');
    function render() {
      var t = deaccent(norm(q.value)), list = all.filter(function (w) {
        return (!fl.value || w.lang === fl.value) && (!fv.value || w.lvl === fv.value) && (!t || w.key.indexOf(t) >= 0);
      });
      cnt.textContent = list.length + ' résultat' + (list.length > 1 ? 's' : '');
      ul.innerHTML = list.length ? list.map(function (w) {
        return '<li class="lang-' + w.lang + '"><span class="tag ' + w.lang + '">' + w.lang.toUpperCase() + '</span>' + audioBtn(w.tl, w.lang) +
          '<span class="t"><b lang="' + w.lang + '">' + w.tl + '</b> <span class="fr">— ' + w.fr + '</span></span><a class="pill" href="#/' + w.lang + '/' + w.lvl + '/lecon/' + w.n + '" title="Voir la leçon">' + w.lvl + '·' + w.n + '</a></li>';
      }).join('') : '<li class="muted">Aucun mot ne correspond à cette recherche.</li>';
    }
    q.addEventListener('input', render); fl.addEventListener('change', render); fv.addEventListener('change', render);
    render();
  }

  function viewPlacementPick() {
    setTitle('Test de placement');
    $main.innerHTML = crumbs([['Plan', '#/'], ['Placement']]) + '<h1>Test de placement</h1>' +
      '<p class="muted" style="max-width:62ch">Le test est adaptatif : il commence au A1 par une série de ' + SERIES + ' questions. Avec au moins ' + SERIES_OK + ' bonnes réponses, vous montez à la station suivante ; sinon le test s’arrête et vous indique votre niveau conseillé.</p>' +
      '<div class="langpick">' + ['de', 'es'].map(function (lang) {
        var pl = P.placement[lang];
        return '<a class="card lang-' + lang + '" href="#/placement/' + lang + '"><span class="badge" style="width:48px;height:48px;border-radius:999px;font-size:1.1rem">' + LANGS[lang].letter + '</span><span><b style="font-size:1.15rem">' + LANGS[lang].name + '</b><br><span class="small muted">' +
          (pl ? 'Dernier résultat : ' + pl.level : 'Pas encore passé') + '</span></span></a>';
      }).join('') + '</div>';
  }
  function viewPlacement(lang) {
    var L = LANGS[lang];
    setTitle('Placement ' + L.name);
    $main.innerHTML = crumbs([['Plan', '#/'], ['Placement', '#/placement'], [L.name]]) + '<h1>Placement · ' + L.name + '</h1><div id="pl"></div>';
    var box = document.getElementById('pl'), li = 0, log = [];
    function intro() {
      box.innerHTML = '<div class="card center"><p>Jusqu’à 6 séries de ' + SERIES + ' questions (A1 → C2). Répondez sans dictionnaire ; si vous ne savez pas, choisissez la réponse qui vous semble la plus probable.</p><button class="btn primary" type="button" id="go">Commencer</button></div>';
      document.getElementById('go').onclick = series;
    }
    function series() {
      var lvl = LEVELS[li], d = lvlData(lang, lvl);
      var qs = shuffle(d.test).slice(0, SERIES);
      runQuiz(box, qs, { label: 'Série ' + lvl + ' · question', tag: '<span class="badge">' + lvl + '</span>', onFinish: function (sc) {
        log.push([lvl, sc]);
        if (sc >= SERIES_OK && li < LEVELS.length - 1) {
          li++;
          box.innerHTML = '<div class="card center"><p class="feedback ok" style="display:inline-block"><b>' + sc + ' / ' + SERIES + '</b> au niveau ' + lvl + ' : vous passez à la station <b>' + LEVELS[li] + '</b>.</p><div><button class="btn primary" type="button" id="nx">Continuer vers ' + LEVELS[li] + '</button></div></div>';
          document.getElementById('nx').onclick = series;
        } else done(sc >= SERIES_OK);
      } });
    }
    function done(top) {
      var lvl = LEVELS[li];
      P.placement[lang] = { level: lvl, date: Date.now(), log: log }; save();
      box.innerHTML = '<div class="card result lang-' + lang + '"><p class="muted">Niveau conseillé</p><div class="big">' + lvl + '</div><p>' +
        (top ? 'Impressionnant : vous avez franchi toutes les séries. Visez la station C2 et son test pour la valider.' : 'Commencez votre parcours à la station <b>' + lvl + '</b> (' + CECRL[lvl] + ').') + '</p>' +
        '<div class="tablewrap" style="max-width:360px;margin:1rem auto"><table><thead><tr><th>Série</th><th>Score</th></tr></thead><tbody>' +
        log.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + ' / ' + SERIES + (r[1] >= SERIES_OK ? ' ✓' : '') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<div class="row" style="justify-content:center"><a class="btn primary" href="#/' + lang + '/' + lvl + '">Aller à la station ' + lvl + '</a><a class="btn" href="#/">Voir le plan</a></div></div>';
    }
    intro();
  }

  function viewProgress() {
    setTitle('Progression');
    var h = crumbs([['Plan', '#/'], ['Progression']]) + '<h1>Ma progression</h1><p class="muted">Enregistrée dans ce navigateur, sur cet appareil.</p>';
    ['de', 'es'].forEach(function (lang) {
      var L = LANGS[lang], pl = P.placement[lang], tot = 0, cards = 0;
      var rows = LEVELS.map(function (lvl) {
        var s = levelStats(lang, lvl), d = lvlData(lang, lvl), k = lk(lang, lvl);
        tot += s.done; cards += ((P.cards[k] && P.cards[k].known) || []).length;
        return '<tr><td><a href="#/' + lang + '/' + lvl + '"><b>' + lvl + '</b></a></td><td>' + s.done + ' / ' + s.n + '</td><td>' + (s.reading ? P.reading[k] + ' / ' + d.reading.q.length : '–') + '</td><td>' + (s.writing ? '✓' : '–') +
          '</td><td>' + (s.test ? s.test.best + ' %' : '–') + '</td><td>' + (s.passed ? '<span class="pill ok">Validé</span>' : s.pct + ' %') + '</td></tr>';
      }).join('');
      h += '<section class="card lang-' + lang + '"><div class="row"><span class="badge">' + L.letter + '</span><h2 style="margin:0">' + L.name + '</h2></div>' +
        '<div class="grid" style="margin:1rem 0"><div class="stat"><b>' + recommended(lang) + '</b><span class="small muted">niveau conseillé</span></div><div class="stat"><b>' + tot + ' / 30</b><span class="small muted">leçons terminées</span></div>' +
        '<div class="stat"><b>' + cards + '</b><span class="small muted">mots marqués « Je savais »</span></div><div class="stat"><b>' + (pl ? pl.level : '–') + '</b><span class="small muted">résultat du placement</span></div></div>' +
        '<div class="tablewrap"><table class="progress-table"><thead><tr><th>Niveau</th><th>Leçons</th><th>Lecture</th><th>Écriture</th><th>Test</th><th>Statut</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>';
    });
    h += '<section class="card"><h2>Réinitialiser</h2><p class="muted small">Efface leçons, scores, textes, cartes et placement.</p><button class="btn ko" type="button" id="reset">Tout effacer</button></section>';
    $main.innerHTML = h;
    document.getElementById('reset').onclick = function () {
      if (confirm('Effacer toute la progression ? Cette action est définitive.')) { P = blank(); save(); toast('Progression effacée.'); viewProgress(); }
    };
  }

  function notFound() {
    setTitle('Page introuvable');
    $main.innerHTML = '<div class="card center"><h1>Station inconnue</h1><p class="muted">Cette page n’existe pas sur le plan.</p><a class="btn primary" href="#/">Retour au plan</a></div>';
  }

  /* ---------- Routeur ---------- */
  function route() {
    if ('speechSynthesis' in window) { speechSynthesis.cancel(); clearPlaying(); }
    kbd.hidden = true;
    var parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    var lang = parts[0], lvl = (parts[1] || '').toUpperCase(), nav = 'home';
    document.body.className = isLang(lang) ? 'lang-' + lang : (parts[0] === 'placement' && isLang(parts[1]) ? 'lang-' + parts[1] : '');
    if (!parts.length) viewHome();
    else if (lang === 'placement') { nav = 'placement'; if (parts[1] && isLang(parts[1])) viewPlacement(parts[1]); else if (!parts[1]) viewPlacementPick(); else notFound(); }
    else if (lang === 'lexique') { nav = 'lexique'; viewLexique(); }
    else if (lang === 'progression') { nav = 'progression'; viewProgress(); }
    else if (isLang(lang) && isLevel(lvl)) {
      var sub = parts[2];
      if (!sub) viewLevel(lang, lvl);
      else if (sub === 'lecon' && parts[3]) viewLesson(lang, lvl, parts[3]);
      else if (sub === 'cartes') viewCards(lang, lvl);
      else if (sub === 'lecture') viewReading(lang, lvl);
      else if (sub === 'ecriture') viewWriting(lang, lvl);
      else if (sub === 'test') viewTest(lang, lvl);
      else notFound();
    } else notFound();
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.classList.toggle('active', a.dataset.nav === nav); });
    window.scrollTo(0, 0);
    $main.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route);
  route();

  // Accès pour les tests automatisés
  window.__metro = { LEVELS: LEVELS, P: function () { return P; }, norm: norm, checkFill: checkFill, levelStats: levelStats, recommended: recommended };
})();
