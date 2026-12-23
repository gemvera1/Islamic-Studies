/* Islamic Studies app: router + views */
const app = () => $('#app');
const go = h => { location.hash = h; };
const enc = encodeURIComponent;
const chEmoji = c => chInfo(c)[0], chName = c => chInfo(c)[1];

function pageShell(html) { app().innerHTML = html; window.scrollTo(0, 0); }
const crumbs = items => `<nav class="crumbs">${items.map(([t, h]) => h ? `<a href="${h}">${t}</a>` : `<span>${t}</span>`).join(' <i>›</i> ')}</nav>`;

/* ---------- progress helpers ---------- */
function nextTarget() {
  for (const l of LESSONS) { if (!lessonDone(l.code)) { const p = S.prog[l.code] || {}; const st = STAGES.find(s => !p[s[0]]); return { l, st: st[0], label: st[2] }; } }
  return null;
}
const chapterPct = c => { const ls = lessonsIn(c); return Math.round(ls.reduce((a, l) => a + lessonPct(l.code), 0) / ls.length); };
function ring(pct, label) { const r = 26, C = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 64 64" role="img" aria-label="${pct}% done"><circle cx="32" cy="32" r="${r}" class="ring-bg"/><circle cx="32" cy="32" r="${r}" class="ring-fg" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct / 100)}" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle">${label ?? pct + '%'}</text></svg>`; }

/* ---------- HOME ---------- */
function viewHome() {
  const nt = nextTarget(), total = LESSONS.length, done = doneLessons();
  const hello = S.name ? `Assalamu alaikum, ${esc(S.name)}!` : 'Assalamu alaikum!';
  pageShell(`
  <section class="hero card wb">
    <div class="hero-text"><h1>${hello} <img class="wave mini" src="img/mascot/happy.webp" alt="" width="44" height="44"></h1>
    <p class="lead">Welcome to <b>Islamic Studies</b> — your Islamiyat adventure. Read each lesson, play with it, and collect stars and badges. ${done ? `You have finished <b>${done}</b> of ${total} lessons.` : 'Start with the first lesson — it only takes a few minutes!'}</p>
    <div class="row">${nt ? `<button class="btn big" id="cont">${done || Object.keys(S.prog).length ? '▶ Continue' : '🚀 Start learning'}: ${nt.l.code} · ${nt.label}</button>` : `<button class="btn big" id="lab">🎉 All lessons done! Play the Game Lab</button>`}
    <button class="btn alt" id="lightning">⚡ Lightning round</button></div></div>
    <div class="hero-ring">${ring(Math.round(done / total * 100))}<small>${done}/${total} lessons</small></div>
  </section>
  <section class="quick">
    <a class="tile hot" href="#/ideas"><span>💡</span><b>Big Ideas</b><small>Tawheed, Shirk, Salah… as stories</small></a>
    <a class="tile hot" href="#/heroes"><span>🦸</span><b>Hall of Heroes</b><small>Collect heroes &amp; inventors</small></a>
    <a class="tile" href="#/city"><span>🏙️</span><b>Noor City</b><small>Watch your city grow</small></a>
    <a class="tile" href="#/rewards"><span>🎁</span><b>Gifts &amp; daily quests</b><small>Free chest every day</small></a>
    <a class="tile" href="#/watch"><span>🎬</span><b>Watch</b><small>Videos for every lesson</small></a>
    <a class="tile" href="#/visuals"><span>🖼️</span><b>Picture Lab</b><small>Wudu, Salah, Hijrah maps…</small></a>
    <a class="tile hot" href="#/surahs"><span>🎧</span><b>Surahs with recitation</b><small>Listen, repeat, memorise</small></a>
    <a class="tile" href="#/lab/lightning"><span>⚡</span><b>Lightning</b><small>60 seconds, every chapter</small></a>
    <a class="tile" href="#/lab/predict"><span>🔮</span><b>Predict the story</b><small>Guess, then read what happened</small></a>
    <a class="tile" href="#/lab/flash/glossary"><span>🃏</span><b>Flashcards</b><small>Words, names &amp; duas</small></a>
    <a class="tile" href="#/lab"><span>🎮</span><b>Game Lab</b><small>11 games from your lessons</small></a>
  </section>
  <h2 class="sec">Your chapters</h2>
  <section class="chapters">${CHAPTERS.map(c => { const p = chapterPct(c), st = S.stars[c] || 0, ls = lessonsIn(c); return `<a class="chcard card" href="#/ch/${c}"><div class="chtop"><span class="chem">${chEmoji(c)}</span>${ring(p)}</div><h3>Chapter ${c}</h3><p class="chname">${esc(chName(c))}</p><p class="muted">${ls.length} lesson${ls.length > 1 ? 's' : ''} · ${starRow(st)}${st >= 2 ? ' 🎓' : ''}</p></a>`; }).join('')}</section>
  <section class="card"><h2>🕌 Prayer tracker <small class="muted">(resets each day)</small></h2>${prayerTracker()}</section>`);
  const c = $('#cont'); if (c) c.onclick = () => go(`#/lesson/${enc(nt.l.code)}/${nt.st}`);
  if ($('#lab')) $('#lab').onclick = () => go('#/lab');
  $('#lightning').onclick = () => go('#/lab/lightning');
  bindPrayer(app());
}

/* ---------- CHAPTER ---------- */
function viewChapter(c) {
  c = +c; const ls = lessonsIn(c), st = S.stars[c] || 0;
  const sorts = NQ.SORT[c] || [], rid = NQ.RID[c] || [], preds = NQ.PRED.filter(p => p[3] === c);
  pageShell(`${crumbs([['Home', '#/'], [`Chapter ${c}`]])}
  <section class="card chhead chbn" style="background-image:linear-gradient(90deg,rgba(6,18,30,.9) 0%,rgba(6,18,30,.6) 42%,rgba(6,18,30,0) 78%),url(img/banners/ch${c}.webp)"><div class="chem big">${chEmoji(c)}</div><div><h1>Chapter ${c}: ${esc(chName(c))}</h1><p class="muted">${ls.length} lesson${ls.length > 1 ? 's' : ''} · Chapter challenge ${starRow(st)} ${st >= 2 ? '<b class="good">🎓 Mastered</b>' : '(win 2 stars to master it)'}</p></div></section>
  <h2 class="sec">Lessons</h2>
  <section class="lessons">${ls.map(l => { const p = S.prog[l.code] || {}; return `<a class="lesson card ${lessonDone(l.code) ? 'is-done' : ''}" href="#/lesson/${enc(l.code)}/${(STAGES.find(s => !p[s[0]]) || STAGES[0])[0]}"><div class="lcode">${esc(l.code)}</div><div class="ltitle"><b dir="auto">${esc(l.title)}</b><div class="dots">${STAGES.map(s => `<i class="${p[s[0]] ? 'on' : ''}" title="${s[2]}">${s[1]}</i>`).join('')}</div></div><div class="lgo">${lessonDone(l.code) ? '✅' : '▶'}</div></a>`; }).join('')}</section>
  <h2 class="sec">Chapter games</h2>
  <section class="quick">
    ${sorts.map((s, k) => `<a class="tile" href="#/ch/${c}/sort/${k}"><span>🧩</span><b>${esc(s[0])}</b><small>Sorting game</small></a>`).join('')}
    <a class="tile" href="#/ch/${c}/riddles"><span>💡</span><b>Facts &amp; riddles</b><small>${rid.length} riddles + 3 facts</small></a>
    ${preds.length ? `<a class="tile" href="#/ch/${c}/predict"><span>🔮</span><b>Predict the story</b><small>${preds.length} stories</small></a>` : ''}
    <a class="tile hot" href="#/ch/${c}/challenge"><span>⭐</span><b>Chapter challenge</b><small>8 questions · win stars</small></a>
  </section>`);
}
function viewChapterGame(c, kind, k) {
  c = +c; const back = `#/ch/${c}`;
  pageShell(`${crumbs([['Home', '#/'], [`Chapter ${c}`, back], [kind === 'sort' ? 'Sort it' : kind === 'riddles' ? 'Facts & riddles' : kind === 'predict' ? 'Predict' : 'Challenge']])}<div id="mount"></div>`);
  const m = $('#mount'), actions = [['← Chapter ' + c, () => go(back)]];
  if (kind === 'sort') mountSorter(m, NQ.SORT[c][+k], { actions, onFinish: st => addXp(10 + st * 3, 'Sorted!', 'sort:' + c + ':' + k) });
  else if (kind === 'predict') mountPredict(m, { items: NQ.PRED.filter(p => p[3] === c), count: 4, actions });
  else if (kind === 'riddles') {
    m.innerHTML = `<h2>${chEmoji(c)} Did you know?</h2>${NQ.FACT[c].map(f => `<div class="dk" dir="auto">💡 ${esc(f)}</div>`).join('')}<div id="rm" style="margin-top:16px"></div>`;
    mountQuiz($('#rm'), NQ.RID[c].map(mcqItem), { label: 'Riddle', actions, onFinish: (ok, n) => addXp(8, 'Riddles done', 'rid:' + c) });
  } else {
    mountQuiz(m, shuf([...shuf((window.hardFor || (() => []))(c)), ...shuf(chapterBank(c)).slice(0, 4)]), { label: '⭐ Challenge', actions, onFinish: (ok, n, st) => {
      if (st >= 3) { S.aced = S.aced || {}; (S.aced[c] = S.aced[c] || {})[today()] = 1; } if (st > (S.stars[c] || 0)) S.stars[c] = st; save();
      if (st >= 2) addXp(30, `Chapter ${c} mastered!`, 'master:' + c); else addXp(5, 'Keep going!', 'chal:' + c + ':' + st); checkBadges(); renderHeader();
    } });
  }
}

/* ---------- LESSON ---------- */
const SEC_ICON = [[/goals/i, '🎯'], [/did you know|do you know/i, '💡'], [/teacher/i, '👩‍🏫'], [/exercise/i, '📝'], [/activit/i, '🛠️'], [/hadith/i, '📜'], [/surah|verse|quran/i, '📖'], [/etiquette/i, '🤲']];
const secIcon = h => (SEC_ICON.find(x => x[0].test(h)) || [0, '✨'])[1];
function blocks(lines) {
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i]; if (t === 'TRACK') { out.push({ k: 'track' }); continue; }
    const m = /^(AR|TR|DK):/.exec(t);
    if (m && m[1] === 'AR') {
      const nx = lines[i + 1]; let mean = null;
      if (nx && (/^TR:/.test(nx) || /^(Surah |Al-[A-Z])/.test(nx))) { mean = nx.replace(/^TR:/, ''); i++; }
      out.push({ k: 'ar', t: t.slice(3), m: mean });
    } else if (m && m[1] === 'DK') out.push({ k: 'dk', t: t.slice(3) });
    else if (m) out.push({ k: 'tr', t: t.slice(3) });
    else out.push({ k: 'p', t });
  }
  return out;
}
function blockHtml(b) {
  if (b.k === 'track') return prayerTracker();
  if (b.k === 'dk') return `<div class="dk" dir="auto">💡 ${esc(b.t)}</div>`;
  if (b.k === 'tr') return `<p class="tr" dir="auto">${esc(b.t)}</p>`;
  if (b.k === 'ar') return `<div class="arbox"><p class="ar" lang="ar" dir="rtl">${esc(b.t)}</p><div class="row center"><button class="btn alt sm hear" data-t="${esc(b.t)}">🔊 Hear</button>${b.m ? `<button class="btn alt sm reveal">👁 Show meaning</button>` : ''}</div>${b.m ? `<p class="mean hidden" dir="auto">${esc(b.m)}</p>` : ''}</div>`;
  const m = /^([A-Z][^:]{1,30}):\s(.+)$/.exec(b.t);
  return `<p class="pt-line" dir="auto"><i>✦</i><span>${m ? `<b>${esc(m[1])}:</b> ${esc(m[2])}` : esc(b.t)}</span></p>`;
}
function stageRail(code, cur) {
  const p = S.prog[code] || {};
  return `<div class="rail" role="tablist">${STAGES.map((s, i) => `<a class="stage ${s[0] === cur ? 'cur' : ''} ${p[s[0]] ? 'done' : ''}" href="#/lesson/${enc(code)}/${s[0]}" role="tab"><span class="sic">${p[s[0]] ? '✓' : s[1]}</span><span class="slabel">${s[2]}</span></a>`).join('<i class="rline"></i>')}<i class="rline"></i><a class="stage extra ${cur === 'watch' ? 'cur' : ''}" href="#/lesson/${enc(code)}/watch" role="tab"><span class="sic">🎬</span><span class="slabel">Watch &amp; See</span></a></div>`;
}
function nextStageHref(code, cur) {
  const i = STAGES.findIndex(s => s[0] === cur); const n = STAGES[i + 1];
  return n ? `#/lesson/${enc(code)}/${n[0]}` : null;
}
function completeStage(code, stage, xp, msg) {
  S.prog[code] = S.prog[code] || {}; const was = lessonDone(code); S.prog[code][stage] = 1; save();
  addXp(xp, msg, `stage:${code}:${stage}`); track('lesson');
  if (!was && lessonDone(code)) { setTimeout(() => { confetti(200); say(`Lesson ${code} complete! 🌟`, 4500); showBanner('🌟 Lesson complete: ' + lessonOf(code).title); }, 400); addXp(20, 'Lesson complete!', 'done:' + code); }
  checkBadges(); renderHeader();
}
function viewLesson(code, stage) {
  const l = lessonOf(code); if (!l) return go('#/');
  stage = stage || 'learn';
  pageShell(`${crumbs([['Home', '#/'], [`Chapter ${l.ch}`, `#/ch/${l.ch}`], [esc(code)]])}
  <section class="card lhead"><div class="lcode big">${esc(code)}</div><div><h1 dir="auto">${esc(l.title)}</h1><p class="muted">${chEmoji(l.ch)} ${esc(chName(l.ch))}</p></div></section>${stageRail(code, stage)}<div id="mount"></div>`);
  const m = $('#mount'), nxt = nextStageHref(code, stage);
  const nextAct = nxt ? [[`Next: ${STAGES[STAGES.findIndex(s => s[0] === stage) + 1][2]} →`, () => go(nxt), 1]] : [];
  const lessonEnd = [['📚 Chapter ' + l.ch, () => go('#/ch/' + l.ch)]];
  const nl = LESSONS[LESSONS.findIndex(x => x.code === code) + 1]; if (nl) lessonEnd.unshift([`Next lesson ${nl.code} →`, () => go(`#/lesson/${enc(nl.code)}/learn`), 1]);
  if (stage === 'watch') return viewWatchTab(m, code);
  if (stage === 'learn') return learnSlides(m, code, nxt);
  if (stage === 'quiz') mountQuiz(m, lessonMcq(code), { label: 'Quiz', actions: nextAct, onFinish: () => completeStage(code, 'quiz', 10, 'Quiz finished') });
  if (stage === 'fill') mountQuiz(m, lessonFill(code), { label: 'Fill in', actions: nextAct, onFinish: () => completeStage(code, 'fill', 10, 'Fill-ins finished') });
  if (stage === 'recall') mountRecall(m, l.short, { actions: nextAct, onFinish: () => completeStage(code, 'recall', 10, 'Recall finished') });
  if (stage === 'star') mountQuiz(m, lessonStarSet(code), { label: '⭐ Star', actions: lessonEnd, onFinish: (ok, n, st) => { if (st >= 1) { S.prog[code] = S.prog[code] || {}; S.prog[code].starN = Math.max(S.prog[code].starN || 0, st); completeStage(code, 'star', 10 + st * 5, `${st} star${st > 1 ? 's' : ''}!`); } else say('Get at least 1 star to finish the lesson — you can do it!'); } });
}
function learnSlides(m, code, nxt) {
  const sl = NQ.LC[code]; let i = 0;
  const draw = () => {
    const [head, lines] = sl[i], bl = blocks(lines), last = i === sl.length - 1;
    const hasAr = bl.some(b => b.k === 'ar' && b.m);
    m.innerHTML = `<div class="card slide"><div class="dots2">${sl.map((_, k) => `<i class="${k < i ? 'seen' : k === i ? 'cur' : ''}"></i>`).join('')}</div><p class="muted">Page ${i + 1} of ${sl.length}</p>
      <h2 class="sh" dir="auto"><span>${secIcon(head)}</span> ${esc(head)}</h2>${bl.map(blockHtml).join('')}
      <div class="row">${hasAr ? '<button class="btn alt sm" id="allm">👁 Show all meanings</button>' : ''}<button class="btn alt sm" id="rd">🔊 Read aloud (English)</button>${surahFor(head) ? `<a class="btn sm" href="#/surah/${surahFor(head)}">🎧 Recite with a Qari</a>` : ''}</div></div>
      <div class="row between"><button class="btn alt" id="pv" ${i ? '' : 'disabled'}>← Back</button>${last ? '<button class="btn" id="fin">✅ Finish reading</button>' : '<button class="btn" id="nx">Got it →</button>'}</div>`;
    $$('.reveal', m).forEach(b => b.onclick = () => { b.closest('.arbox').querySelector('.mean').classList.toggle('hidden'); sfx.click(); });
    $$('.hear', m).forEach(b => b.onclick = () => { const ok = speechSynthesis.getVoices().some(v => /^ar/i.test(v.lang)); if (!ok) say('This device has no Arabic voice. Ask a parent or teacher to recite with you! 🤲', 4500); speak(b.dataset.t, 'ar-SA'); });
    if ($('#allm')) $('#allm').onclick = () => $$('.mean', m).forEach(x => x.classList.remove('hidden'));
    $('#rd').onclick = () => speak(bl.filter(b => b.k !== 'ar' && b.k !== 'track').map(b => b.t).join('. ').replace(/[✦]/g, ''));
    bindPrayer(m);
    $('#pv').onclick = () => { i--; draw(); window.scrollTo(0, 0); };
    if ($('#nx')) $('#nx').onclick = () => { addXp(2, null, `slide:${code}:${i}`); sfx.click(); i++; draw(); window.scrollTo(0, 0); };
    if ($('#fin')) $('#fin').onclick = () => {
      addXp(2, null, `slide:${code}:${i}`); completeStage(code, 'learn', 15, 'Lesson read');
      endCard(m, { emoji: '📖', title: 'Lesson read!', sub: 'Now test what you learned.', actions: [['❓ Take the quiz →', () => go(nxt), 1], ['↺ Read again', () => { i = 0; draw(); }]], say: 'MashaAllah! On to the quiz.' });
    };
  };
  draw();
}

/* ---------- GAME LAB ---------- */
const LAB = [
  ['⚡', 'Lightning round', 'Fast questions from every chapter', 'lightning'], ['🔮', 'Predict the story', 'Guess what happened, then read it', 'predict'],
  ['🔗', 'Match pairs', 'Words and meanings', 'match'], ['🃏', 'Memory flip', 'Find the matching cards', 'memory'],
  ['🔢', 'Put in order', 'Pillars, prayers, the Seerah', 'order'], ['✏️', 'Spell it', 'Unscramble Islamic words', 'spell'],
  ['🔍', 'Word search', 'Find the hidden words', 'ws'], ['☑️', 'Tap all that apply', 'Choose every right answer', 'multi'],
  ['🃏', 'Flashcards', 'Words, names, duas & Q&A', 'flash'], ['🌙', 'Daily good deeds', 'A gentle check-in', 'deeds'],
  ['🏠', 'Do at home', 'Activities from your book', 'home'],
];
function viewLab(game, arg) {
  if (!game) return pageShell(`${crumbs([['Home', '#/'], ['Game Lab']])}<h1>🎮 Game Lab</h1><p class="muted">Pick any game. Every one is built from your lessons.</p><section class="quick big">${LAB.map(g => `<a class="tile" href="#/lab/${g[3]}"><span>${g[0]}</span><b>${g[1]}</b><small>${g[2]}</small></a>`).join('')}</section>`);
  const g = LAB.find(x => x[3] === game); const back = [['← Game Lab', () => go('#/lab')]];
  const chooser = (sets, label) => pageShell(`${crumbs([['Home', '#/'], ['Game Lab', '#/lab'], [g[1]]])}<h1>${g[0]} ${g[1]}</h1><p class="muted">${label}</p><div class="row">${sets.map((s, k) => `<a class="btn" href="#/lab/${game}/${k}">${esc(s)}</a>`).join('')}</div>`);
  const shell = () => { pageShell(`${crumbs([['Home', '#/'], ['Game Lab', '#/lab'], [g[1]]])}<div id="mount"></div>`); return $('#mount'); };
  const xp = (n, k) => st => addXp(n, 'Nice work!', `lab:${game}:${k}`);
  if (game === 'lightning') return mountLightning(shell(), { actions: back });
  if (game === 'predict') return mountPredict(shell(), { actions: back });
  if (game === 'spell') return mountSpell(shell(), { actions: back });
  if (game === 'ws') return mountWordSearch(shell(), { actions: back, onFinish: () => addXp(10, 'Word search', 'lab:ws:' + Date.now()) });
  if (game === 'deeds') return mountDeeds(shell());
  if (game === 'home') return mountHome(shell());
  if (game === 'match') { if (arg == null) return chooser(NQ.MAT.map(x => x[0]), 'Choose a set'); return mountMatch(shell(), NQ.MAT[+arg][0], NQ.MAT[+arg][1], { actions: back, onFinish: xp(15, arg) }); }
  if (game === 'memory') { if (arg == null) return chooser(NQ.MAT.map(x => x[0]), 'Choose a set'); return mountMemory(shell(), NQ.MAT[+arg][0], NQ.MAT[+arg][1], { actions: back, onFinish: xp(15, arg) }); }
  if (game === 'order') { if (arg == null) return chooser(NQ.ORD.map(x => x[0]), 'Choose a puzzle'); return mountOrder(shell(), NQ.ORD[+arg][0], NQ.ORD[+arg][1], { actions: back, onFinish: xp(15, arg) }); }
  if (game === 'multi') { if (arg == null) return chooser(NQ.MUL.map(x => x[0]), 'Choose a puzzle'); return mountMulti(shell(), NQ.MUL[+arg], { actions: back, onFinish: xp(12, arg) }); }
  if (game === 'flash') { if (arg == null) arg = 'glossary'; return viewFlash(arg); }
}
function glossaryPairs() {
  return NQ.LC.Glossary.flatMap(s => s[1]).map(t => { const i = t.indexOf(': '); return [t.slice(0, i), t.slice(i + 2)]; });
}
function viewFlash(deck) {
  const decks = { glossary: ['Glossary words', glossaryPairs()], names: ['Names, phrases & titles', NQ.MAT.filter(x => x[0] !== 'Glossary words').flatMap(x => x[1])], qa: ['Study questions & answers', LESSONS.flatMap(l => l.short)] };
  pageShell(`${crumbs([['Home', '#/'], ['Game Lab', '#/lab'], ['Flashcards']])}<div class="row">${Object.entries(decks).map(([k, d]) => `<a class="btn ${k === deck ? '' : 'alt'} sm" href="#/lab/flash/${k}">${d[0]}</a>`).join('')}</div><div id="mount" style="margin-top:14px"></div>`);
  mountFlash($('#mount'), decks[deck][0], decks[deck][1], { actions: [['← Game Lab', () => go('#/lab')]], onFinish: () => addXp(8, 'Flashcards', 'lab:flash:' + deck) });
}

/* ---------- GLOSSARY ---------- */
function viewGlossary() {
  const pairs = glossaryPairs();
  pageShell(`${crumbs([['Home', '#/'], ['Glossary']])}<h1>📖 Glossary (فرہنگ)</h1><p class="muted">Words from your book. Search, flip flashcards, or take the glossary quiz.</p>
  <div class="row"><input id="q" type="search" placeholder="Search a word…" aria-label="Search glossary"><a class="btn sm" href="#/lab/flash/glossary">🃏 Flashcards</a><button class="btn alt sm" id="gq">❓ Quiz me</button></div>
  <section id="gl" class="glist"></section><div id="mount"></div>`);
  const draw = (f = '') => { $('#gl').innerHTML = pairs.filter(p => (p[0] + p[1]).toLowerCase().includes(f.toLowerCase())).map(p => `<div class="card gl"><b dir="auto">${esc(p[0])}</b><span dir="auto">${esc(p[1])}</span></div>`).join('') || '<p class="muted">No match.</p>'; };
  draw(); $('#q').oninput = e => draw(e.target.value);
  $('#gq').onclick = () => { $('#gl').innerHTML = ''; mountQuiz($('#mount'), GLOSS[3].map(mcqItem), { label: 'Glossary', actions: [['← Glossary', () => viewGlossary()]], onFinish: () => addXp(10, 'Glossary quiz', 'gloss') }); };
}

/* ---------- ME ---------- */
function viewMe() {
  const l = level();
  pageShell(`${crumbs([['Home', '#/'], ['My Noor']])}<h1>🏆 My Noor</h1>
  <section class="card"><label class="lbl">Your name <input id="nm" maxlength="14" value="${esc(S.name)}" placeholder="Student"></label>
  <div class="stats"><div><b>${l}</b>Level · ${levelTitle(l)}</div><div><b>${S.xp}</b>XP</div><div><b>${doneLessons()}/${LESSONS.length}</b>Lessons done</div><div><b>${CHAPTERS.filter(c => (S.stars[c] || 0) >= 2).length}/7</b>Chapters mastered</div><div><b>${S.best.light || 0}</b>Best lightning</div></div></section>
  <h2 class="sec">Badges</h2><section class="badges">${BADGES.map(b => { const on = S.badges.includes(b[0]); return `<div class="badge ${on ? '' : 'off'}" title="${esc(b[3])}"><span class="bwrap">${badgeSrc(b[0]) ? `<img class="bimg ${on ? '' : 'bdim'}" src="${badgeSrc(b[0])}" alt="" width="96" height="96" loading="lazy">${on ? '' : '<i class="bwl">🔒</i>'}` : (on ? b[1] : '🔒')}</span><b>${esc(b[2])}</b><small>${esc(b[3])}</small></div>`; }).join('')}</section>
  <section class="card"><h2>🗣️ Reading voice</h2><p class="muted">“Read aloud” uses a voice built into your device. Pick the most natural one — names with <b>Natural</b>, <b>Neural</b>, <b>Online</b>, <b>Premium</b> or <b>Enhanced</b> sound the most human.</p><div class="row"><select id="vc" aria-label="English voice"></select><button class="btn alt sm" id="vt">▶ Test voice</button></div><p class="muted" id="vinfo"></p></section>
  <section class="card"><h2>🔊 Read stories aloud automatically</h2><label class="tick"><input type="checkbox" id="ar" ${S.autoread ? 'checked' : ''}> <span>Read each story scene and picture card out loud</span></label></section>
  <section class="card"><h2>Settings</h2><p class="muted">Change colours with the 🎨 button at the top. Progress is saved on this device only.</p><div id="rst"><button class="btn alt sm" id="rs">Reset all progress</button></div></section>`);
  const fillV = () => { const vs = englishVoices(), best = pickVoice('en-US'); $('#vc').innerHTML = vs.length ? vs.map(v => `<option value="${esc(v.name)}" ${best && v.name === best.name ? 'selected' : ''}>${esc(v.name)} (${v.lang})</option>`).join('') : '<option>No voices found yet</option>'; $('#vinfo').textContent = `Arabic voice on this device: ${voices().some(v => /^ar/i.test(v.lang)) ? 'yes' : 'no'} (the Surahs page plays real Qari recitation instead).`; };
  fillV(); try { speechSynthesis.onvoiceschanged = fillV; } catch (e) {}
  $('#vc').onchange = e => { S.voice = e.target.value; save(); speak('Assalamu alaikum! This is how I will read your lessons.'); };
  $('#vt').onclick = () => speak('Assalamu alaikum! This is how I will read your lessons aloud. Bismillah, let us begin.');
  $('#ar').onchange = e => { S.autoread = e.target.checked; save(); };
  $('#nm').oninput = e => { S.name = e.target.value; save(); };
  $('#rs').onclick = () => { $('#rst').innerHTML = `<p>Erase all XP, stars and badges on this device?</p><div class="row"><button class="btn sm" id="yes">Yes, reset</button><button class="btn alt sm" id="no">Keep my progress</button></div>`; $('#yes').onclick = () => { localStorage.removeItem(KEY); localStorage.removeItem('noorquest_theme'); location.hash = '#/'; location.reload(); }; $('#no').onclick = viewMe; };
}

/* ---------- router ---------- */
function route() {
  speechSynthesis && speechSynthesis.cancel && speechSynthesis.cancel();
  const h = (location.hash || '#/').slice(2).split('/').map(decodeURIComponent);
  if (window.guardHidden && guardHidden(h)) return;
  const NAVMAP = { ch: '', lesson: '', idea: 'ideas', hero: 'heroes', visual: 'visuals', surah: 'surahs', me: 'me' }; const navk = h[0] in NAVMAP ? NAVMAP[h[0]] : (h[0] || '');
  $$('.nav a').forEach(a => a.classList.toggle('cur', a.getAttribute('href') === '#/' + navk));
  try {
    if (!h[0]) viewHome();
    else if (h[0] === 'ch') h[2] ? viewChapterGame(h[1], h[2], h[3]) : viewChapter(h[1]);
    else if (h[0] === 'lesson') viewLesson(h[1], h[2]);
    else if (h[0] === 'lab') viewLab(h[1], h[2]);
    else if (h[0] === 'ideas') viewIdeas();
    else if (h[0] === 'idea') viewIdea(h[1]);
    else if (h[0] === 'heroes') viewHeroes();
    else if (h[0] === 'hero') viewHero(h[1]);
    else if (h[0] === 'city') viewCity();
    else if (h[0] === 'rewards') viewRewards();
    else if (h[0] === 'watch') viewWatch();
    else if (h[0] === 'visuals') viewVisuals();
    else if (h[0] === 'visual') viewVisual(h[1]);
    else if (h[0] === 'surahs') viewSurahs();
    else if (h[0] === 'surah') viewSurah(h[1]);
    else if (h[0] === 'glossary') viewGlossary();
    else if (h[0] === 'garden') viewGarden();
    else if (h[0] === 'parent') viewParent();
    else if (h[0] === 'journey') viewJourney();
    else if (h[0] === 'character') viewCharacter();
    else if (h[0] === 'me') viewMe();
    else viewHome();
  } catch (e) { console.error(e); pageShell(`<div class="card"><h2>Oops</h2><p>Something went wrong. <a href="#/">Go home</a></p></div>`); }
}
addEventListener('hashchange', route);
document.addEventListener('DOMContentLoaded', () => {
  $('#soundBtn').onclick = () => { S.sound = !S.sound; save(); renderHeader(); sfx.click(); };
  $('#badgePill').onclick = () => go('#/me'); $('#gemPill').onclick = () => go('#/rewards'); $('#streakPill').onclick = () => go('#/me'); $('#brand').onclick = () => go('#/');
  renderHeader(); route(); checkBadges();
  setTimeout(() => say(S.name ? `Welcome back, ${S.name}!` : 'Assalamu alaikum! I’m Noor, your lantern buddy.', 3500), 800);
});
