/* Islamic Studies: Big Ideas (concept quests), Hall of Heroes, Noor City, gems / shards / chests / daily quests */
window.IDEAS = window.IDEAS || []; window.HEROES = window.HEROES || [];
const DISTRICTS = [
  ['aqeedah', '🕋', 'Aqeedah Fort', 'What we believe', 'Strong walls: a strong heart that knows Allah.'],
  ['ibadah', '🕌', 'Ibadah Masjid', 'How we worship', 'Where we meet Allah: prayer, purity and dua.'],
  ['akhlaq', '🌳', 'Akhlaq Garden', 'How we behave', 'Good character grows like flowers.'],
  ['haqooq', '🤝', 'Haqooq Market', 'How we treat people', 'Rights of parents, family, neighbours and creation.'],
  ['ilm', '📚', 'Ilm Library', 'Learn and serve', 'Knowledge and trust in Allah build a successful life.'],
];
const ideaById = id => IDEAS.find(i => i.id === id), heroById = id => HEROES.find(h => h.id === id);
const ideasIn = d => IDEAS.filter(i => i.district === d);
const ideaDone = id => !!(S.ideas[id] && S.ideas[id].done);
const RARITY = { legend: ['🟡', 'Legend'], epic: ['🟣', 'Epic'], rare: ['🔵', 'Rare'] };
const chapterDone = c => { const l = lessonsIn(c); return l.length > 0 && l.every(x => lessonDone(x.code)); };
const heroUnlocked = h => {
  if (S.hlock && S.hlock[h.id]) return false;
  if ((S.shards[h.id] || 0) >= 3) return true;
  if (h.id === 'muhammad' && S.shards.muhammad === undefined) return true;
  if (h.lesson && lessonDone(h.lesson)) return true;
  if (h.link && h.link.type === 'idea' && ideaDone(h.link.id)) return true;
  return h.kind === 'scholar' && chapterDone(6);
};
const jump = h => { location.hash = h; };

/* ---------- gems, shards, daily quests ---------- */
function addGems(n, msg) { S.gems = (S.gems || 0) + n; save(); renderHeader(); if (msg) showBanner(`💎 +${n} gems · ${msg}`); }
function addShard(id, n = 1) {
  const h = heroById(id); if (!h || h.id === 'muhammad') return false;
  const was = heroUnlocked(h); S.shards[id] = Math.min(3, (S.shards[id] || 0) + n); save();
  if (!was && heroUnlocked(h)) { setTimeout(() => { confetti(160); sfx.win(); say(`New hero unlocked: ${h.name.split('(')[0]}!`, 4500); showBanner(`🦸 Hero unlocked: ${h.name.split('(')[0]}`); }, 500); } else showBanner(`🧩 Shard for ${h.name.split('(')[0]} (${S.shards[id]}/3)`);
  return true;
}
function lockedHeroes() { return HEROES.filter(h => !heroUnlocked(h)); }
function randomShard() { const l = lockedHeroes(); if (!l.length) return null; const h = pick(l); addShard(h.id); return h; }
const DQTYPES = [['lesson', '📖', 'Finish one lesson step'], ['idea', '💡', 'Play a Big Idea quest'], ['hero', '🦸', 'Read a hero story'], ['watch', '🎬', 'Watch a video'], ['vis', '🖼️', 'Do a Picture Lab activity'], ['game', '🎮', 'Finish a game']];
function ensureDq() {
  const t = today();
  if (S.dq.d !== t) { const n = Math.floor(Date.now() / 864e5) % 6; S.dq = { d: t, q: [DQTYPES[n][0], DQTYPES[(n + 2) % 6][0], DQTYPES[(n + 4) % 6][0]], done: {}, bonus: 0 }; save(); }
  return S.dq;
}
function track(type) {
  const d = ensureDq(); if (!d.q.includes(type) || d.done[type]) return;
  d.done[type] = 1; save(); addGems(5, 'Daily quest done!');
  if (d.q.every(x => d.done[x]) && !d.bonus) { d.bonus = 1; save(); setTimeout(() => { addGems(10, 'All 3 daily quests!'); const h = randomShard(); confetti(120); say('All daily quests done! Bonus gems' + (h ? ' and a hero shard!' : '!'), 4500); }, 900); }
}
const _endCard = endCard;
endCard = function (el, o) { _endCard(el, o); if (/^#\/(lab|ch\/)/.test(location.hash)) track('game'); };

/* ---------- little helpers ---------- */
const lis = t => { speak(t); };
const heroName = h => h.name.replace(/\s*\(.*\)/, '');
function miniQ(el, q, done) { // q: {q, opts, a (index), why}. one try each; calls done(firstTry)
  const order = shuf(q.opts.map((o, i) => [o, i])); let first = true;
  el.innerHTML = `<div class="think"><h3 dir="auto">🤔 ${esc(q.q)}</h3><div class="opts">${order.map(([o, i]) => `<button class="opt" dir="auto" data-ok="${i === q.a ? 1 : 0}">${esc(o)}</button>`).join('')}</div><div class="fb" aria-live="polite"></div></div>`;
  $$('.opt', el).forEach(b => b.onclick = () => {
    if (b.disabled) return;
    if (b.dataset.ok === '1') { b.classList.add('yes'); cheer(); $$('.opt', el).forEach(x => x.disabled = true); $('.fb', el).innerHTML = `<p class="good">✅ ${esc(q.why || 'Yes!')}</p>`; done && done(first); }
    else { first = false; b.disabled = true; b.classList.add('no'); oops(); shake(b); $('.fb', el).innerHTML = `<p class="bad">Think again…</p>`; }
  });
}

/* ================= BIG IDEAS ================= */
function viewIdeas() {
  const done = IDEAS.filter(i => ideaDone(i.id)).length;
  pageShell(`${crumbs([['Home', '#/'], ['Big Ideas']])}
  <section class="card pattern"><h1>💡 Big Ideas</h1><p class="lead">Some words in Islam are big: <b>Aqeedah, Tawheed, Shirk…</b> Here every big word becomes a <b>story</b>, a <b>picture</b> and a <b>mission</b>. Finish a quest to earn 💎 gems, a hero shard 🧩 and a title. Done: <b>${done}/${IDEAS.length}</b></p>
  <div class="progress"><i style="width:${done / IDEAS.length * 100}%"></i></div><a class="btn alt sm" href="#/city">🏙️ See your Noor City</a></section>
  ${DISTRICTS.map(([id, em, name, sub, desc]) => { const l = ideasIn(id); return `<h2 class="sec">${em} ${name} <small class="muted">${sub}</small></h2><p class="muted">${desc}</p><section class="quick">${l.map(i => `<a class="tile ${ideaDone(i.id) ? 'hot' : ''}" href="#/idea/${i.id}"><span>${i.emoji}</span><b>${esc(i.term)}${ideaDone(i.id) ? ' ✅' : ''}</b><small>${esc(i.tagline)}</small></a>`).join('')}</section>`; }).join('')}`);
}
function viewIdea(id) {
  const I = ideaById(id); if (!I) return go('#/ideas');
  const hero = heroById(I.hero), steps = ['intro', 'story', 'crux', 'act'].concat(I.sort ? ['sort'] : [], ['mission']);
  let st = 0, fr = 0, scn = 0, firstOk = 0;
  const rec = S.ideas[id] = S.ideas[id] || {};
  pageShell(`${crumbs([['Home', '#/'], ['Big Ideas', '#/ideas'], [esc(I.term)]])}<div id="im"></div>`);
  const m = $('#im');
  const rail = () => `<div class="dots2">${steps.map((_, k) => `<i class="${k < st ? 'seen' : k === st ? 'cur' : ''}"></i>`).join('')}</div>`;
  const labels = { intro: 'Meet the idea', story: 'Story', crux: 'The crux', act: 'What would you do?', sort: 'Sort it', mission: 'Your mission' };
  const next = () => { st++; fr = 0; scn = 0; draw(); window.scrollTo(0, 0); };
  const head = `<div class="ihead"><span class="iem">${I.emoji}</span><div><h1>${esc(I.term)} ${I.ar ? `<span class="ar2" lang="ar" dir="rtl">${esc(I.ar)}</span>` : ''}</h1><p class="muted">${esc(I.tagline)}</p></div></div>`;
  function draw() {
    const s = steps[st];
    if (s === 'intro') {
      m.innerHTML = `<section class="card pattern">${rail()}${head}<div class="bigq"><b>🧠 Think of it like this</b><p dir="auto">${esc(I.analogy)}</p><button class="btn alt sm" id="ls">🔊 Listen</button></div>
      ${hero ? `<p class="muted">Your guide on this quest: <b>${hero.emoji} ${esc(heroName(hero))}</b></p>` : ''}<div class="row"><button class="btn big" id="go">📖 Start the story →</button></div></section>`;
      $('#ls').onclick = () => lis(I.analogy); $('#go').onclick = next;
    } else if (s === 'story') {
      const f = I.story.frames[fr], last = fr === I.story.frames.length - 1;
      m.innerHTML = `<section class="card story">${rail()}<p class="muted">${esc(I.story.title)} · scene ${fr + 1}/${I.story.frames.length} · ${esc(I.story.cast.join('  '))}</p>
      ${storyPic(I.id, fr, I.story.frames.length) || `<div class="scene" aria-hidden="true">${esc(f.scene)}</div>`}<p class="stext" dir="auto">${esc(f.text)}</p>
      <div class="row"><button class="btn alt sm" id="ls">🔊 Listen</button></div><div id="th"></div>
      <div class="row between"><button class="btn alt" id="pv" ${fr ? '' : 'disabled'}>← Back</button><button class="btn" id="nx" ${f.think ? 'disabled' : ''}>${last ? 'The crux →' : 'Next scene →'}</button></div></section>`;
      $('#ls').onclick = () => lis(f.text); if (S.autoread) lis(f.text);
      $('#pv').onclick = () => { fr--; draw(); };
      $('#nx').onclick = () => { if (last) { addXp(8, 'Story finished', 'story:' + id); next(); } else { fr++; draw(); } };
      if (f.think) miniQ($('#th'), f.think, ok => { $('#nx').disabled = false; if (ok) addXp(1, null, `th:${id}:${fr}`); });
    } else if (s === 'crux') {
      m.innerHTML = `<section class="card crux">${rail()}${head}<div class="cruxbox"><small>THE CRUX</small><p dir="auto">${esc(I.crux)}</p><button class="btn alt sm" id="ls">🔊 Say it with me</button></div>
      <h3>🗝️ Key words</h3><div class="words">${I.words.map(w => `<div class="word"><b dir="auto">${esc(w[0])}</b><span dir="auto">${esc(w[1])}</span></div>`).join('')}</div>
      ${I.ayat ? `<div class="ayat"><b>📜 From the Quran / Hadith</b><p dir="auto">Meaning: ${esc(I.ayat.tr.replace(/^meaning:\s*/i, ''))}</p><small class="muted">${esc(I.ayat.ref || '')}</small></div>` : ''}
      ${typeof mediaSearch === 'function' ? mediaSearch(I.term + ' Islam for kids') : ''}<div class="row"><button class="btn" id="go">Now try it →</button></div></section>`;
      $('#ls').onclick = () => lis(I.crux); $('#go').onclick = next;
    } else if (s === 'act') {
      const sc = I.scenarios[scn];
      m.innerHTML = `<section class="card">${rail()}<p class="muted">What would you do? ${scn + 1}/${I.scenarios.length}</p><div id="sq"></div><div class="row"><button class="btn" id="nx" disabled>${scn === I.scenarios.length - 1 ? 'Continue →' : 'Next →'}</button></div></section>`;
      miniQ($('#sq'), sc, ok => { if (ok) firstOk++; $('#nx').disabled = false; addXp(2, null, `sc:${id}:${scn}`); });
      $('#nx').onclick = () => { if (scn === I.scenarios.length - 1) next(); else { scn++; draw(); } };
    } else if (s === 'sort') {
      m.innerHTML = `<section class="card">${rail()}</section><div id="so"></div>`;
      mountSorter($('#so'), [I.sort.title, [I.sort.left, I.sort.right], I.sort.items], { actions: [['Final step →', next, 1]], onFinish: st => addXp(6 + st * 2, 'Sorted!', 'isort:' + id) });
    } else { // mission
      const first = !rec.done;
      m.innerHTML = `<section class="card pattern">${rail()}<h2>🎯 Your real-life mission</h2><div class="bigq"><b>Try today</b><p dir="auto">${esc(I.tryToday)}</p></div>
      <label class="tick"><input type="checkbox" id="t1" ${rec.try ? 'checked' : ''}> <span>I tried my mission (+10 XP)</span></label>
      <div class="bigq"><b>Teach it back</b><p dir="auto">${esc(I.teachBack)}</p></div>
      <label class="tick"><input type="checkbox" id="t2" ${rec.teach ? 'checked' : ''}> <span>I explained it to someone (+10 XP)</span></label>
      <div id="rw"></div><div class="row"><button class="btn big" id="fin">${first ? '🏆 Claim my reward' : '✅ Done'}</button></div>
      ${I.teacherNote ? `<details class="tnote"><summary>👩‍🏫 Note for parent / teacher</summary><p>${esc(I.teacherNote)}</p></details>` : ''}</section>`;
      $('#t1').onchange = e => { rec.try = e.target.checked ? 1 : 0; save(); if (rec.try) addXp(10, 'Mission tried!', 'try:' + id); };
      $('#t2').onchange = e => { rec.teach = e.target.checked ? 1 : 0; save(); if (rec.teach) addXp(10, 'You taught it!', 'teach:' + id); };
      $('#fin').onclick = () => {
        if (!rec.done) {
          rec.done = 1; save(); addXp(25, `${I.term} quest complete!`, 'idea:' + id); addGems(10, 'Quest reward'); track('idea');
          const h = hero && hero.id !== 'muhammad' ? (addShard(hero.id), hero) : null;
          endCard(m, { emoji: I.emoji, title: `Title earned: Guardian of ${esc(I.term)}!`, sub: `+25 XP · +10 💎${h ? ` · 🧩 shard of ${esc(heroName(h))}` : ''}. Your city just grew!`, actions: [['🏙️ See Noor City', () => go('#/city'), 1], ['💡 More ideas', () => go('#/ideas')], hero ? [`${hero.emoji} ${heroName(hero)}`, () => go('#/hero/' + hero.id)] : ['Home', () => go('#/')]] });
        } else go('#/ideas');
      };
    }
  }
  draw();
}

/* ================= HEROES ================= */
function viewHeroes() {
  const un = HEROES.filter(heroUnlocked).length;
  const card = h => { const u = heroUnlocked(h), sh = S.shards[h.id] || 0, r = RARITY[h.rarity] || RARITY.rare; return `<a class="hcard ${u ? '' : 'locked'}" href="#/hero/${h.id}" style="--hc:${h.color}"><div class="hrar">${r[0]} ${r[1]}</div>${u ? `<div class="hem">${h.emoji}</div>` : '<img class="hcardimg tall lockimg" src="img/heroes/locked.jpg" alt="A hero waiting to be unlocked" loading="lazy" width="520" height="780">'}<b>${u ? esc(heroName(h)) : '???'}</b><small>${u ? esc(h.title) : 'Collect 3 shards'}</small>${u ? `<span class="hq">${esc(h.quality)}</span>` : `<span class="pips">${[0, 1, 2].map(k => `<i class="${k < sh ? 'on' : ''}">🧩</i>`).join('')}</span>`}</a>`; };
  pageShell(`${crumbs([['Home', '#/'], ['Hall of Heroes']])}
  <section class="card pattern"><h1>🦸 Hall of Heroes</h1><p class="lead">Choose your heroes wisely! Meet the Prophets ﷺ and their friends, then the Muslim scholars who built the world’s first universities, hospitals and maps. <b>Heroes unlock as you study:</b> finish a hero’s lesson or Big Idea and they join you with a celebration. You can also collect <b>3 shards 🧩</b> from treasure chests. Unlocked: <b>${un}/${HEROES.length}</b></p><a class="btn sm" href="#/rewards">🎁 Open gifts &amp; chests</a></section>
  <h2 class="sec">🌙 Heroes of Faith</h2><section class="hgrid">${HEROES.filter(h => h.kind === 'faith').map(card).join('')}</section>
  <h2 class="sec">🏛️ The Golden Age: Scholars &amp; Inventors <small class="muted">(inspired by the 1001 Inventions exhibition)</small></h2><section class="hgrid">${HEROES.filter(h => h.kind === 'scholar').map(card).join('')}</section>`);
}
function viewHero(id) {
  const h = heroById(id); if (!h) return go('#/heroes');
  const sh = S.shards[id] || 0;
  if (!heroUnlocked(h)) {
    pageShell(`${crumbs([['Home', '#/'], ['Heroes', '#/heroes'], ['Locked']])}<section class="card center"><img class="lockbig" src="img/heroes/locked.jpg" alt="A hero waiting to be unlocked" width="520" height="780"><h1>A hero is waiting…</h1><p>${[0, 1, 2].map(k => `<span class="shd ${k < sh ? 'on' : ''}">🧩</span>`).join('')}</p><p class="lead">You have <b>${sh}/3</b> shards. Rarity: ${(RARITY[h.rarity] || [])[1] || ''}.</p>
    <div class="unlockbox"><b>📚 Study to unlock this hero</b><ul>${h.lesson && lessonOf(h.lesson) ? `<li>Finish the lesson <a href="#/lesson/${h.lesson}">${esc(h.lesson)} · ${esc((lessonOf(h.lesson) || {}).title || '')}</a> (all five stages)</li>` : ''}${h.link ? `<li>Or finish the Big Idea <a href="#/idea/${h.link.id}">${esc((ideaById(h.link.id) || {}).term || '')}</a></li>` : ''}${h.kind === 'scholar' ? '<li>Or finish every lesson in Chapter 6 (Luminaries)</li>' : ''}<li>Or collect 3 shards 🧩 from <a href="#/rewards">Gifts</a></li></ul></div>
    <div class="row center"><a class="btn" href="#/rewards">🎁 Gifts</a><a class="btn alt" href="#/ideas">💡 Big Ideas</a></div></section>`);
    return;
  }
  const r = RARITY[h.rarity] || RARITY.rare, rec = S.hdone[id] = S.hdone[id] || {}, link = h.link && ideaById(h.link.id), les = h.lesson && lessonOf(h.lesson);
  pageShell(`${crumbs([['Home', '#/'], ['Heroes', '#/heroes'], [esc(heroName(h))]])}
  <section class="card herohead" style="--hc:${h.color}"><div class="hem big">${h.emoji}</div><div><div class="hrar">${r[0]} ${r[1]} · ${esc(h.era)}</div><h1>${esc(h.name)}</h1><p class="lead">${esc(h.title)} · Gift: <b>${esc(h.quality)}</b></p></div></section>
  <section class="card"><h2>👋 Meet ${esc(heroName(h))}</h2>${h.kind === 'scholar' ? '<p class="muted">🎭 Imagined voice: this greeting is written for kids, it is not a real quote.</p>' : ''}<p class="stext" dir="auto">${esc(h.intro)}</p></section>
  <section class="card"><h2>📜 The story</h2>${h.story.map(p => `<p class="stext" dir="auto">${esc(p)}</p>`).join('')}<div class="row"><button class="btn alt sm" id="ls">🔊 Listen to the story</button><button class="btn" id="rd" ${rec.read ? 'disabled' : ''}>${rec.read ? '✅ Story read' : '✅ I read it (+8 XP)'}</button></div></section>
  ${h.demo ? `<section class="card"><h2>🔬 Try the idea</h2><div id="demo"></div></section>` : ''}
  <section class="card"><h2>${h.kind === 'scholar' ? '🏺 Inventions &amp; gifts to the world' : '🎁 Gifts we can learn'}</h2><div class="gifts">${h.gifts.map(g => `<div class="gift"><span>${g.emoji}</span><b dir="auto">${esc(g.name)}</b><p dir="auto">${esc(g.what)}</p><p class="today" dir="auto"><b>Today:</b> ${esc(g.today)}</p></div>`).join('')}</div></section>
  <section class="card cruxbox"><small>REMEMBER</small><p dir="auto">${esc(h.lesson_line)}</p><p class="muted">💡 Wow: ${esc(h.fact)}</p></section>
  <section class="card"><h2>🎯 Hero mission</h2><p class="stext" dir="auto">${esc(h.mission)}</p><label class="tick"><input type="checkbox" id="mt" ${rec.mission ? 'checked' : ''}> <span>I did my hero mission (+10 XP, +5 💎)</span></label></section>
  <h2 class="sec">❓ Hero quiz</h2><div id="hq"></div>
  <section class="card"><div class="row">${link ? `<a class="btn" href="#/idea/${link.id}">${link.emoji} Big Idea: ${esc(link.term)}</a>` : ''}${les ? `<a class="btn alt" href="#/lesson/${enc(les.code)}/learn">📖 Book lesson ${esc(les.code)}</a>` : ''}<a class="btn alt" href="#/heroes">🦸 All heroes</a></div>${h.teacherNote ? `<details class="tnote"><summary>👩‍🏫 Note for parent / teacher</summary><p>${esc(h.teacherNote)}</p></details>` : ''}</section>`);
  $('#ls').onclick = () => lis(h.intro + ' ' + h.story.join(' '));
  $('#rd').onclick = e => { rec.read = 1; save(); addXp(8, 'Hero story read', 'hread:' + id); track('hero'); e.target.disabled = true; e.target.textContent = '✅ Story read'; };
  $('#mt').onchange = e => { rec.mission = e.target.checked ? 1 : 0; save(); if (rec.mission && addXp(10, 'Hero mission!', 'hmis:' + id)) addGems(5); };
  mountQuiz($('#hq'), h.quiz.map(q => ({ q: q.q, o: shuf(q.opts), a: q.opts[q.a], kind: 'mcq' })), { label: 'Hero quiz', actions: [['🦸 All heroes', () => go('#/heroes'), 1]], onFinish: (ok, n, s) => { rec.q = Math.max(rec.q || 0, s); save(); if (s >= 2) addXp(12, 'Hero quiz!', 'hq:' + id); } });
  if (h.demo === 'balance') demoBalance($('#demo')); if (h.demo === 'camera') demoCamera($('#demo'));
}
function demoBalance(el) {
  let n = 3, solved = false;
  const draw = () => { el.innerHTML = `<p class="muted">Al-Khwarizmi’s algebra is a balance! Find the secret number <b>x</b>: keep both sides balanced.</p>
  <div class="scale"><div class="pan">${'<span class="blk x">x</span>' + '<span class="blk">1</span>'.repeat(n)}</div><div class="fulcrum">⚖️</div><div class="pan">${'<span class="blk">1</span>'.repeat(n + 5)}</div></div>
  <p class="eq">x + ${n} = ${n + 5}</p><div class="row center">${n > 0 ? `<button class="btn" id="rm">➖ Take 1 away from BOTH sides</button>` : ''}</div><p class="fb">${n === 0 ? '🎉 x = 5! You solved it by keeping the balance.' : ''}</p>`;
    if ($('#rm')) $('#rm').onclick = () => { n--; sfx.click(); draw(); if (n === 0 && !solved) { solved = true; cheer('x = 5!'); addXp(6, 'Algebra balance', 'demo:balance'); } }; };
  draw();
}
function demoCamera(el) {
  el.innerHTML = `<p class="muted">Ibn al-Haytham studied how light travels in straight lines. In a dark room with a <b>tiny hole</b>, the outside world appears <b>upside down</b> on the wall. Slide the hole size!</p>
  <div class="cam"><div class="outside">🌳☀️🏠</div><div class="wall"><i></i></div><div class="inside" id="img">🌳☀️🏠</div></div>
  <label class="tick">Hole size: tiny <input type="range" id="hole" min="0" max="10" value="1" aria-label="Hole size"> big</label><p class="fb" id="cf"></p>`;
  const f = () => { const v = +$('#hole').value; $('#img').style.filter = `blur(${v * 1.6}px)`; $('#cf').textContent = v <= 2 ? '✨ Tiny hole = sharp picture (but dim).' : v >= 7 ? '🌫️ Big hole = bright but blurry!' : 'A medium hole makes it a little blurry.'; if (v <= 1) addXp(6, 'Pinhole camera', 'demo:camera'); };
  $('#hole').oninput = f; f();
}

/* ================= NOOR CITY ================= */
const DIMG = { aqeedah: 'observatory', ibadah: 'mosque', akhlaq: 'garden', haqooq: 'market', ilm: 'library' };
function viewCity() {
  const tot = IDEAS.filter(i => ideaDone(i.id)).length, un = HEROES.filter(heroUnlocked).length, lessons = doneLessons();
  const stage = tot + lessons / 2; const lvl = Math.floor(stage / 6) + 1;
  const bld = [['🚧', '⛺', '🏠', '🏡', '🏢', '🏰'], ['🚧', '⛺', '🕌', '🕌', '🕌', '🕌'], ['🚧', '🌱', '🌷', '🌳', '🌸', '🌳'], ['🚧', '⛺', '🏪', '🏬', '🛍️', '🏬'], ['🚧', '📄', '📚', '🏛️', '🏫', '🎓']];
  pageShell(`${crumbs([['Home', '#/'], ['Noor City']])}
  <section class="card cityhero cityjig">${cityPuzzleHtml(tot, lessons)}<h1>🏙️ ${esc(S.name || 'Your')} Noor City</h1><p>City level <b>${lvl}</b> · ${tot} Big Ideas built · ${un} heroes guard the gates · ${lessons} lessons learned</p><div class="guards">${HEROES.filter(heroUnlocked).map(h => `<a href="#/hero/${h.id}" ><img src="img/hero/${h.id}.webp" alt=""><span>${esc(heroName(h))}</span></a>`).join('')}</div></section>
  <p class="muted">Every Big Idea you finish builds a house in your city. The more you understand, the bigger it grows. 🚧 = not built yet.</p>
  <section class="districts">${DISTRICTS.map(([id, em, name, sub], di) => { const l = ideasIn(id), d = l.filter(i => ideaDone(i.id)).length, lv = Math.min(5, Math.ceil(d / l.length * 5)); return `<div class="card district ${d === l.length ? 'lit' : ''}"><button class="dimgwrap" data-lb="${id}" aria-label="Open ${esc(name)}"><img class="dimg" src="img/city/${DIMG[id]}.webp" alt="${esc(name)}" loading="lazy" width="480" height="270" style="filter:grayscale(${(1 - lv / 5).toFixed(2)}) brightness(${(.5 + lv * .1).toFixed(2)})"><span class="dlv">${lv ? `Level ${lv}/5` : '🚧 Not built yet'}</span><span class="dtap">👆 Tap to explore</span></button><div class="dtop"><span class="dem">${bld[di][lv]}</span><div><h3>${em} ${name}</h3><small class="muted">${sub} · level ${lv}/5</small></div></div><div class="progress"><i style="width:${d / l.length * 100}%"></i></div><div class="houses">${l.map(i => `<a href="#/idea/${i.id}" class="house ${ideaDone(i.id) ? 'on' : ''}" title="${esc(i.term)}"><span>${ideaDone(i.id) ? i.emoji : '🚧'}</span><small>${esc(i.term.split(' ')[0])}</small></a>`).join('')}</div></div>`; }).join('')}</section>
  <section class="districts landmarks">${[['fountain', '⛲', 'Noor Fountain', 'Unlocks at city level 2', lvl >= 2], ['school', '🏫', 'Noor School', 'Unlocks after 12 lessons', lessons >= 12]].map(([im, em, nm, hint, ok]) => `<div class="card district ${ok ? 'lit' : ''}"><button class="dimgwrap" data-lb="${im}" data-ok="${ok ? 1 : 0}" aria-label="Open ${nm}"><img class="dimg" src="img/city/${im}.webp" alt="${nm}" loading="lazy" width="480" height="270" style="${ok ? '' : 'filter:grayscale(1) brightness(.45)'}"><span class="dlv">${ok ? '✅ Built' : '🔒 ' + hint}</span><span class="dtap">👆 Tap</span></button><h3>${em} ${nm}</h3></div>`).join('')}</section>
  <section class="card"><h2>🏅 Your titles</h2><div class="titles">${IDEAS.filter(i => ideaDone(i.id)).map(i => `<span class="pill big">${i.emoji} Guardian of ${esc(i.term)}</span>`).join('') || '<p class="muted">Finish a Big Idea quest to earn your first title.</p>'}</div></section>`);
  $$('.dimgwrap[data-lb]').forEach(b => b.onclick = () => { if (b.dataset.ok === '0') { sfx.bad && sfx.bad(); return say(b.querySelector('.dlv').textContent.replace('🔒 ', '') + ' to open it!', 2600, 'curious'); } cityLb(b.dataset.lb); });
}

/* ================= GIFTS ================= */
function openChest(kind) {
  const el = $('#chestbox'), d = kind === 'daily';
  if (d) { if (S.gift === today()) return; S.gift = today(); } else { if ((S.gems || 0) < 20) return say('You need 20 💎 for a treasure chest. Keep learning!'); S.gems -= 20; S.chests = (S.chests || 0) + 1; }
  save(); renderHeader();
  el.innerHTML = `<img class="rimg shake" src="img/rewards/gift-closed.webp" alt="" width="160" height="160"><p>Opening…</p>`; sfx.click(); tone(300, 200, 'triangle'); tone(400, 200, 'triangle', .05, 200);
  setTimeout(() => {
    const g = 10, wantShard = !d, xp = d ? 5 : 0; /* fixed rewards: no chance, exactly what the label says */
    addGems(g); if (xp) addXp(xp);
    const h = wantShard ? randomShard() : null;
    el.innerHTML = `<img class="rimg burst" src="img/rewards/${h ? 'hero-shard' : 'gem'}.webp" alt="" width="160" height="160">${h ? `<div class="chest burst sm">${h.emoji}</div>` : ''}<h3>You got <b>${g} 💎</b>${xp ? ` and <b>${xp} XP</b>` : ''}${h ? ` and a <b>🧩 shard of ${esc(heroName(h))}</b>!` : '!'}</h3>`;
    win('A gift for you!'); setTimeout(viewRewards, 3200);
  }, 1200);
}
function viewRewards() {
  const d = ensureDq(), got = S.gift === today(), all = d.q.every(x => d.done[x]);
  const un = HEROES.filter(heroUnlocked).length;
  pageShell(`${crumbs([['Home', '#/'], ['Gifts']])}<h1>🎁 Gifts &amp; Daily Quests</h1>
  <section class="card pattern"><div class="stats gemstats"><div><b>${S.gems || 0}</b><img class="pic" src="img/rewards/gem.webp" alt="">Gems</div><div><b>${un}/${HEROES.length}</b><img class="pic" src="img/extra/46.webp" alt="">Heroes</div><div><b>${S.chests || 0}</b><img class="pic" src="img/ui/chest-open.webp" alt="">Chests opened</div></div></section>
  <section class="card center"><div id="chestbox"><img class="rimg" src="img/rewards/${got ? 'gift-open' : 'gift-closed'}.webp" alt="" width="160" height="160"></div>
    <div class="row center"><button class="btn big" id="dg" ${got ? 'disabled' : ''}>${got ? '✅ Daily gift taken. Come back tomorrow!' : '🎁 Open today’s free gift'}</button><button class="btn alt big" id="tc" ${(S.gems || 0) < 20 ? 'disabled' : ''}><img class="chestimg" src="img/ui/chest-closed.webp" alt="" width="40" height="24"> Treasure chest (20 💎 = 1 hero shard 🧩)</button></div><div class="gemfaq"><b>💎 What are gems?</b><p>Gems are your Noor treasure. You earn them for learning, playing games and the daily gift. Collect 20 to open a <b>Treasure chest</b> and get 10 gems back plus a hero shard 🧩. Three shards unlock a hero. (Heroes also unlock when you finish their lesson, no gems needed!)</p></div></section>
  <section class="card"><h2>📅 Today’s quests</h2>${d.q.map(t => { const x = DQTYPES.find(a => a[0] === t); return `<div class="dq ${d.done[t] ? 'ok' : ''}"><span>${d.done[t] ? '✅' : x[1]}</span><b>${x[2]}</b><small>+5 💎</small></div>`; }).join('')}<p class="muted">${all ? '🎉 All done! Bonus gems and a shard were given.' : 'Finish all 3 for a bonus: +10 💎 and a hero shard.'}</p></section>
  <section class="card"><h2>🧭 What next?</h2><div class="row"><a class="btn" href="#/ideas">💡 Big Ideas</a><a class="btn alt" href="#/heroes">🦸 Heroes</a><a class="btn alt" href="#/watch">🎬 Watch</a><a class="btn alt" href="#/visuals">🖼️ Picture Lab</a></div></section>`);
  $('#dg').onclick = () => openChest('daily'); $('#tc').onclick = () => openChest('treasure');
}

/* ---- Noor City: big picture viewer (complete districts glow) ---- */
function cityLb(key) {
  const D = DISTRICTS.find(x => x[0] === key); let img = key, name, sub, lv = 5, d = 0, n = 1, list = [], lit = true;
  if (D) { list = ideasIn(key); d = list.filter(i => ideaDone(i.id)).length; n = list.length; lv = Math.min(5, Math.ceil(d / n * 5)); img = DIMG[key]; name = D[1] + ' ' + D[2]; sub = D[3]; lit = d === n; }
  else { const m = { fountain: ['⛲ Noor Fountain', 'The heart of your city. It sparkles because you keep learning.'], school: ['🏫 Noor School', 'Every lesson you finish adds a classroom.'] }[key]; name = m[0]; sub = m[1]; }
  const old = document.querySelector('.lb'); if (old) old.remove();
  const el = document.createElement('div'); el.className = 'lb'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', name);
  const sp = lit ? Array.from({ length: 14 }, (_, i) => `<i class="spk" style="--x:${(i * 37 + 8) % 96}%;--d:${(i % 7) * .45}s" aria-hidden="true">✨</i>`).join('') : '';
  el.innerHTML = `<div class="lbbox ${lit ? 'lit' : ''}"><button class="lbx" aria-label="Close">✕</button>
  <div class="lbimg" id="lbimg"><img src="img/city/${img}.webp" alt="${esc(name)}" style="${D ? `filter:grayscale(${(1 - lv / 5).toFixed(2)}) brightness(${(.55 + lv * .09).toFixed(2)})` : ''}"><div class="lbglow"></div>${sp}</div>
  <h2>${name}</h2><p class="muted">${sub}</p>
  ${D ? `<div class="progress"><i style="width:${d / n * 100}%"></i></div><p>${lit ? '🌟 <b>Complete!</b> MashaAllah, this district is shining.' : `Level ${lv}/5 · ${d}/${n} Big Ideas built. Finish more to make it glow!`}</p><div class="houses">${list.map(i => `<a href="#/idea/${i.id}" class="house ${ideaDone(i.id) ? 'on' : ''}"><span>${ideaDone(i.id) ? i.emoji : '🚧'}</span><small>${esc(i.term.split(' ')[0])}</small></a>`).join('')}</div>` : ''}
  <div class="row center"><button class="btn alt" id="lbn">🌙 Night view</button></div></div>`;
  document.body.appendChild(el);
  const close = () => { el.remove(); document.removeEventListener('keydown', key2); window.removeEventListener('hashchange', close); }, key2 = e => { if (e.key === 'Escape') close(); };
  el.onclick = e => { if (e.target === el) close(); }; el.querySelector('.lbx').onclick = close; document.addEventListener('keydown', key2); window.addEventListener('hashchange', close);
  $('#lbn', el).onclick = () => { const x = $('#lbimg', el).classList.toggle('night'); $('#lbn', el).textContent = x ? '☀️ Day view' : '🌙 Night view'; sfx.click(); };
  el.querySelector('.lbx').focus(); sfx.click(); if (lit) { confetti(36); say('MashaAllah! Look how it shines!', 2600, 'proud'); }
}
