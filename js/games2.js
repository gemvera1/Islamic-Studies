/* More games: spell, word search, predict, lightning, flashcards, deeds, home, prayer tracker */

function mountSpell(el, o = {}) {
  const run = () => {
    const words = shuf(NQ.SPW).slice(0, 5); let i = 0, ok = 0;
    const next = () => {
      if (i >= words.length) { o.onFinish && o.onFinish(); return endCard(el, { emoji: '✏️', title: 'Spelling star!', sub: `${ok} of ${words.length} without a hint.`, stars: stars3(ok, words.length), actions: [['🔁 Play again', run, 1], ...(o.actions || [])] }); }
      const [w, hint] = words[i], L = shuf([...w.toLowerCase()]); let buf = [], hinted = false;
      const draw = () => {
        el.innerHTML = `<div class="card center"><h2>✏️ Spell it (${i + 1}/${words.length})</h2><p class="muted" dir="auto">Hint: ${esc(hint)}</p>
        <div class="slots">${[...w].map((_, k) => `<span class="slot">${buf[k] != null ? L[buf[k]] : ''}</span>`).join('')}</div>
        <div class="row center">${L.map((l, k) => `<button class="ltile" data-k="${k}" ${buf.includes(k) ? 'disabled' : ''}>${l}</button>`).join('')}<button class="ltile ghost" id="bk" aria-label="Backspace">⌫</button></div>
        <p><button class="btn alt sm" id="ht">💡 First letter</button></p></div>`;
        $$('.ltile[data-k]', el).forEach(b => b.onclick = () => {
          sfx.click(); buf.push(+b.dataset.k); draw();
          if (buf.length === w.length) {
            if (buf.map(k => L[k]).join('') === w.toLowerCase()) { cheer(); if (!hinted) ok++; addXp(3, null, 'sp:' + w); i++; setTimeout(next, 500); } else { oops(); buf = []; setTimeout(draw, 250); }
          }
        });
        $('#bk').onclick = () => { buf.pop(); draw(); };
        $('#ht').onclick = () => { hinted = true; buf = [L.findIndex(l => l === w[0].toLowerCase())]; draw(); };
      };
      draw();
    };
    next();
  };
  run();
}

function mountWordSearch(el, o = {}) {
  const run = () => {
    const W = shuf(['WUDU', 'SALAH', 'ADHAN', 'QIBLAH', 'HIJRAH', 'SIDQ', 'HILM', 'KAABA', 'QURAN', 'SHIRK']).slice(0, 6), N = 10, g = Array.from({ length: N }, () => Array(N).fill(''));
    const rnd = (a, b) => a + (Math.random() * (b - a + 1) | 0);
    W.forEach(w => { for (let t = 0; t < 100; t++) { const h = Math.random() < .5, x = rnd(0, h ? N - w.length : N - 1), y = rnd(0, h ? N - 1 : N - w.length); let ok = true; for (let i = 0; i < w.length; i++) { const c = g[y + (h ? 0 : i)][x + (h ? i : 0)]; if (c && c !== w[i]) ok = false; } if (ok) { for (let i = 0; i < w.length; i++) g[y + (h ? 0 : i)][x + (h ? i : 0)] = w[i]; break; } } });
    const A = 'ABCDEFGHIKLMNOPQRSTUVWXYZ'; g.forEach(r => r.forEach((c, i) => { if (!c) r[i] = A[rnd(0, A.length - 1)]; }));
    const found = new Set(), fc = {}; let a = null;
    const draw = () => {
      el.innerHTML = `<div class="card"><h2>🔍 Word search</h2><p class="muted">Tap the first and last letter of a word. Words go across or down, forwards or backwards.</p>
      <p class="chips">${W.map(w => `<span class="chip ${found.has(w) ? 'done' : ''}">${w}</span>`).join('')}</p>
      <div class="wsgrid">${g.map((r, y) => r.map((c, x) => `<button class="cell ${fc[y + ',' + x] ? 'hit' : ''} ${a && a[0] === y && a[1] === x ? 'start' : ''}" data-y="${y}" data-x="${x}">${c}</button>`).join('')).join('')}</div></div>`;
      $$('.cell', el).forEach(b => b.onclick = () => tap(+b.dataset.y, +b.dataset.x));
    };
    const tap = (y, x) => {
      if (!a) { a = [y, x]; sfx.click(); return draw(); }
      const b = [y, x], s0 = a; a = null; let s = '', cs = [];
      if (s0[0] === b[0] || s0[1] === b[1]) { const dy = Math.sign(b[0] - s0[0]), dx = Math.sign(b[1] - s0[1]); let py = s0[0], px = s0[1]; for (; ;) { s += g[py][px]; cs.push(py + ',' + px); if (py === b[0] && px === b[1]) break; py += dy; px += dx; } }
      const w = W.find(k => k === s || k === [...s].reverse().join(''));
      if (w && !found.has(w)) { found.add(w); cs.forEach(c => fc[c] = 1); cheer(); draw(); if (found.size === W.length) { o.onFinish && o.onFinish(); endCard(el, { emoji: '🔍', title: 'All words found!', actions: [['🔁 New puzzle', run, 1], ...(o.actions || [])] }); } }
      else { oops('Not a word — try again'); draw(); }
    };
    draw();
  };
  run();
}

function mountPredict(el, o = {}) {
  const run = () => {
    const qs = shuf(o.items || NQ.PRED).slice(0, o.count || 5); let i = 0, ok = 0, streak = 0, bestRun = 0;
    const draw = () => {
      if (i >= qs.length) { S.best.pred = Math.max(S.best.pred || 0, bestRun); save(); checkBadges(); o.onFinish && o.onFinish(ok); return endCard(el, { emoji: '🔮', title: `${ok} / ${qs.length} predicted`, stars: stars3(ok, qs.length), sub: 'Every story you read is a lesson from the Seerah.', actions: [['🔁 Play again', run, 1], ...(o.actions || [])] }); }
      const x = qs[i], opts = shuf(x[1]);
      el.innerHTML = `<div class="card"><p class="muted">🔮 Predict the story ${i + 1} / ${qs.length}</p><div class="progress"><i style="width:${i / qs.length * 100}%"></i></div><h2 class="qtext" dir="auto">${esc(x[0])}</h2>
      <div class="opts">${opts.map(t => `<button class="opt" dir="auto" data-ok="${t === x[1][0] ? 1 : 0}">${esc(t)}</button>`).join('')}</div><div id="pe"></div></div>`;
      $$('.opt', el).forEach(b => b.onclick = () => {
        const bs = $$('.opt', el); if (bs[0].disabled) return; bs.forEach(y => { y.disabled = true; if (y.dataset.ok === '1') y.classList.add('yes'); });
        const good = b.dataset.ok === '1'; if (good) { ok++; streak++; bestRun = Math.max(bestRun, streak); cheer(); addXp(4, null, 'pre:' + x[0].slice(0, 40)); } else { streak = 0; b.classList.add('no'); oops('Now you know!'); }
        $('#pe').innerHTML = `<div class="story" dir="auto">📖 ${esc(x[2])}</div><button class="btn" id="nx">${i + 1 >= qs.length ? 'See result' : 'Next story →'}</button>`;
        $('#nx').onclick = () => { i++; draw(); };
      });
    };
    draw();
  };
  run();
}

function mountLightning(el, o = {}) {
  const run = () => {
    const pool = shuf(allBank()); let i = 0, ok = 0, t = 60, timer, over = false;
    const finish = () => {
      over = true; clearInterval(timer); S.best.light = Math.max(S.best.light || 0, ok); save(); addXp(ok * 2, `Lightning: ${ok} correct`); checkBadges();
      endCard(el, { emoji: '⚡', title: `${ok} correct!`, stars: ok >= 12 ? 3 : ok >= 8 ? 2 : ok >= 4 ? 1 : 0, sub: `Your best is ${S.best.light}. Every correct answer is +2 XP.`, actions: [['⚡ Go again', run, 1], ...(o.actions || [])] });
    };
    const draw = () => {
      const q = pool[i % pool.length], opts = q.o.length > 3 ? shuf(q.o).slice(0, 4) : q.o; if (!opts.includes(q.a)) opts[0] = q.a;
      const text = q.kind === 'fill' ? (window.urFill && urFill(q.q, '＿＿＿')) || esc(q.q).replace('___', '＿＿＿') : esc(q.q);
      el.innerHTML = `<div class="card"><div class="qhead"><span class="pill">✔ ${ok}</span><span class="pill big" id="tm">⏱ ${t}s</span></div><div class="progress"><i id="tb" style="width:${t / 60 * 100}%"></i></div>
      <h2 class="qtext" dir="auto">${text}</h2><div class="opts">${shuf(opts).map((x, k) => `<button class="opt" dir="auto" data-ok="${x === q.a ? 1 : 0}"><kbd>${k + 1}</kbd>${esc(x)}</button>`).join('')}</div></div>`;
      $$('.opt', el).forEach(b => b.onclick = () => {
        if (over) return; if (b.dataset.ok === '1') { ok++; cheer(''); } else { oops(''); $$('.opt', el).forEach(y => { if (y.dataset.ok === '1') y.classList.add('yes'); }); b.classList.add('no'); }
        $$('.opt', el).forEach(y => y.disabled = true); i++; setTimeout(() => { if (!over) draw(); }, 450);
      });
    };
    timer = setInterval(() => { t--; const tm = $('#tm'); if (tm) tm.textContent = '⏱ ' + t + 's'; const tb = $('#tb'); if (tb) tb.style.width = t / 60 * 100 + '%'; if (t <= 0) finish(); }, 1000);
    draw();
  };
  el.innerHTML = `<div class="card center"><div class="end-emoji">⚡</div><h2>Lightning Round</h2><p class="muted">60 seconds. Answer as many as you can from every chapter. Wrong answers just move on!</p><button class="btn" id="go">Start!</button></div>`;
  $('#go').onclick = run;
}

function mountFlash(el, title, cards, o = {}) {
  let deck = shuf(cards), i = 0, flipped = false, know = 0;
  const draw = () => {
    if (i >= deck.length) { o.onFinish && o.onFinish(know); return endCard(el, { emoji: '🃏', title: `${know} of ${deck.length} known`, sub: 'Cards you missed come around again if you replay.', actions: [['🔁 Replay', () => { deck = shuf(cards); i = 0; know = 0; draw(); }, 1], ...(o.actions || [])] }); }
    const [f, b] = deck[i];
    el.innerHTML = `<div class="card center"><h2>🃏 ${esc(title)}</h2><p class="muted">Card ${i + 1} / ${deck.length}</p><div class="progress"><i style="width:${i / deck.length * 100}%"></i></div>
    <button class="flash ${flipped ? 'flip' : ''}" id="fc" dir="auto" aria-label="Flip card">${flipped ? `<small>Meaning</small>${esc(b)}` : `<small>Tap to flip</small>${esc(f)}`}</button>
    <div class="row center">${flipped ? '<button class="btn" id="k1">👍 I know it</button><button class="btn alt" id="k0">🔁 Again later</button>' : '<button class="btn alt" id="fl">Flip</button>'}</div>${AR_RE.test(f) ? '' : `<p><button class="btn alt sm" id="sp">🔊 Hear it</button></p>`}</div>`;
    $('#fc').onclick = () => { flipped = !flipped; sfx.click(); draw(); };
    if ($('#fl')) $('#fl').onclick = () => { flipped = true; draw(); };
    if ($('#k1')) $('#k1').onclick = () => { know++; addXp(1, null, 'fl:' + f.slice(0, 40)); flipped = false; i++; draw(); };
    if ($('#k0')) $('#k0').onclick = () => { deck.push(deck[i]); flipped = false; i++; draw(); };
    if ($('#sp')) $('#sp').onclick = () => speak(f);
  };
  draw();
}

function mountDeeds(el) {
  const t = today(); if (S.deeds.d !== t) S.deeds = { d: t };
  el.innerHTML = `<div class="card"><h2>🌙 Daily good deeds</h2><p class="muted">Tick what you did today. +2 XP each. No pressure — Allah knows your effort.</p>${NQ.DEEDS.map((x, i) => `<label class="check"><input type="checkbox" ${S.deeds[i] ? 'checked' : ''} data-i="${i}"><span>${esc(x)}</span></label>`).join('')}</div>`;
  $$('input', el).forEach(c => c.onchange = () => { S.deeds[c.dataset.i] = c.checked; save(); if (c.checked) { addXp(2, null, 'deed' + c.dataset.i + t); cheer('Jazakallahu Khairan!'); } });
}
function mountHome(el) {
  el.innerHTML = `<div class="card"><h2>🏠 Do at home</h2><p class="muted">Real-life activities from your book. +5 XP each (once).</p></div>` + CHAPTERS.map(c => `<div class="card"><h3>${chInfo(c)[0]} Chapter ${c}: ${esc(chInfo(c)[1])}</h3>${NQ.HOME[c].map((x, i) => `<label class="check"><input type="checkbox" data-k="${c}_${i}" ${S.home[c + '_' + i] ? 'checked' : ''}><span>${esc(x)}</span></label>`).join('')}</div>`).join('');
  $$('input', el).forEach(c => c.onchange = () => { S.home[c.dataset.k] = c.checked; save(); if (c.checked) { addXp(5, 'Home activity', 'home' + c.dataset.k); cheer(); } });
}
function prayerTracker() {
  const t = today(); if (S.pray.d !== t) S.pray = { d: t };
  const H = ['Prayer', 'Sunnah Mu’akkadah', 'Sunnah Ghayr Mu’akkadah', 'Fard', 'Sunnah Mu’akkadah', 'Nawafil', 'Witr', 'Total rak’ahs', 'Prayed today'];
  return `<div class="tablewrap"><table class="pt"><tr>${H.map(h => `<th>${h}</th>`).join('')}</tr>${NQ.PR.map(r => `<tr>${r.map((c, i) => `<td class="${i === 0 ? 'l' : ''}">${esc(c)}</td>`).join('')}<td><input type="checkbox" class="pray" data-p="${r[0]}" ${S.pray[r[0]] ? 'checked' : ''} aria-label="Prayed ${r[0]}"></td></tr>`).join('')}</table></div>`;
}
function bindPrayer(root) {
  $$('.pray', root).forEach(c => c.onchange = () => { S.pray[c.dataset.p] = c.checked; save(); if (c.checked) { addXp(2, null, 'pray' + c.dataset.p + today()); cheer('MashaAllah!'); } });
}
