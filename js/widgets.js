/* Interactive widgets. Each takes a mount element and options; all are tap-friendly. */
const stars3 = (ok, total) => ok >= total ? 3 : ok >= Math.ceil(total * .8) ? 2 : ok >= Math.ceil(total * .6) ? 1 : 0;
const starRow = (n, max = 3) => `<span class="stars">${Array.from({ length: max }, (_, i) => `<b class="${i < n ? 'on' : ''}">★</b>`).join('')}</span>`;
function shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }

function endCard(el, o) {
  el.innerHTML = `<div class="card end"><div class="end-emoji">${o.emoji || '🌟'}</div><h2>${o.title}</h2>${o.stars != null ? `<div class="end-stars">${starRow(o.stars)}</div>` : ''}<p class="muted">${o.sub || ''}</p>
  ${o.extra || ''}${typeof nextBadgeHint === 'function' ? nextBadgeHint() : ''}<div class="row center">${(o.actions || []).map((a, i) => `<button class="btn ${a[2] ? '' : 'alt'}" data-act="${i}">${a[0]}</button>`).join('')}</div></div>`;
  $$('[data-act]', el).forEach(b => b.onclick = () => o.actions[+b.dataset.act][1]());
  if (o.confetti !== false) win(o.say);
  el.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

/* ---------- Multiple choice / fill-in quiz ---------- */
function mountQuiz(el, qs, o = {}) {
  let i = 0, ok = 0, missed = [], locked = false, fired = false;
  const draw = () => {
    if (i >= qs.length) return finish();
    const q = qs[i];
    const text = q.kind === 'fill' ? (window.urFill && urFill(q.q, '<span class="gap" id="gap">&nbsp;?&nbsp;</span>')) || esc(q.q).replace('___', '<span class="gap" id="gap">&nbsp;?&nbsp;</span>') : esc(q.q);
    el.innerHTML = `<div class="card quiz"><div class="qhead"><span class="muted">${o.label || 'Question'} ${i + 1} / ${qs.length}</span><span class="pill">✔ ${ok}</span></div>
      <div class="progress"><i style="width:${i / qs.length * 100}%"></i></div>
      <h2 class="qtext" dir="auto">${text}</h2>
      <div class="opts">${q.o.map((x, k) => `<button class="opt" dir="auto" data-k="${k}" data-ok="${x === q.a ? 1 : 0}"><kbd>${k + 1}</kbd>${esc(x)}</button>`).join('')}</div>
      <div class="fb" id="fb" aria-live="polite"></div></div>`;
    locked = false;
    $$('.opt', el).forEach(b => b.onclick = () => choose(b));
  };
  const choose = b => {
    if (locked || b.disabled) return; const q = qs[i], good = b.dataset.ok === '1';
    if (good) {
      locked = true; ok++; b.classList.add('yes'); cheer(); addXp(2, null, 'q:' + q.q.slice(0, 60));
      const gap = $('#gap'); if (gap) { gap.textContent = q.a; gap.classList.add('filled'); }
      $$('.opt', el).forEach(x => x.disabled = true);
      $('#fb').innerHTML = `<span class="good">✅ Correct!</span> <button class="btn sm" id="nx">${i + 1 >= qs.length ? 'Finish' : 'Next →'}</button>`;
      $('#nx').onclick = () => { i++; draw(); }; $('#nx').focus();
    } else {
      b.disabled = true; b.classList.add('no'); oops(); shake(b);
      if (!q._m) { q._m = 1; missed.push(q); }
      $('#fb').innerHTML = `<span class="bad">Not that one — try again!</span>`;
    }
  };
  const finish = () => {
    const st = stars3(ok, qs.length);
    if (!fired) { fired = true; o.onFinish && o.onFinish(ok, qs.length, st); }
    endCard(el, {
      emoji: st >= 2 ? '🌟' : '💪', title: `${ok} / ${qs.length} first-try correct`, stars: st,
      sub: st >= 2 ? 'MashaAllah! Great work.' : 'Good effort — every try makes you stronger.',
      extra: missed.length ? `<div class="review"><h3>Review these</h3>${missed.map(q => `<p dir="auto">❓ ${esc(q.q)}<br>✅ <b>${esc(q.a)}</b></p>`).join('')}</div>` : '',
      actions: [['🔁 Play again', () => { qs = qs.map(x => ({ ...x, o: shuf(x.o), _m: 0 })); i = 0; ok = 0; missed = []; draw(); }, 1], ...(o.actions || [])]
    });
  };
  el.onkeydown = null;
  if (!el._kb) { el._kb = 1; document.addEventListener('keydown', e => { if (!el.isConnected || !/^[1-6]$/.test(e.key) || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return; const b = $$('.opt', el)[+e.key - 1]; if (b) choose(b); }); }
  draw();
}

/* ---------- Recall: think, reveal, self-check ---------- */
function mountRecall(el, items, o = {}) {
  let i = 0, got = 0;
  const draw = () => {
    if (i >= items.length) { o.onFinish && o.onFinish(got, items.length); return endCard(el, { emoji: '🧠', title: `You recalled ${got} of ${items.length}`, sub: 'Reading the answer again later helps it stay in memory.', actions: [['🔁 Again', () => { i = 0; got = 0; draw(); }, 1], ...(o.actions || [])] }); }
    const [q, a] = items[i];
    el.innerHTML = `<div class="card recall"><div class="qhead"><span class="muted">Recall ${i + 1} / ${items.length}</span></div><div class="progress"><i style="width:${i / items.length * 100}%"></i></div>
      <h2 class="qtext" dir="auto">${esc(q)}</h2><p class="muted">Think of your answer — or write it here — then reveal the model answer.</p>
      <textarea id="mine" rows="3" placeholder="Type what you remember (optional)…"></textarea>
      <div id="rv"><button class="btn" id="rvb">👀 Reveal the answer</button></div></div>`;
    $('#rvb').onclick = () => {
      $('#rv').innerHTML = `<div class="model" dir="auto"><b>Model answer</b><p>${esc(a)}</p></div><p class="muted">How did you do?</p>
        <div class="row"><button class="btn" id="g1">👍 I remembered</button><button class="btn alt" id="g0">🔁 Need more practice</button></div>`;
      $('#g1').onclick = () => { got++; addXp(3, null, 'rc:' + q.slice(0, 50)); cheer(); i++; draw(); };
      $('#g0').onclick = () => { say('That’s fine — read it once more! 💛'); i++; draw(); };
    };
  };
  draw();
}

/* ---------- Sorter ---------- */
function mountSorter(el, data, o = {}) {
  const [title, cats, items] = data; let list, i, mist;
  const start = () => { list = shuf(items); i = 0; mist = 0; draw(); };
  const draw = () => {
    if (i >= list.length) {
      const st = mist === 0 ? 3 : mist <= 2 ? 2 : 1; o.onFinish && o.onFinish(st, mist);
      return endCard(el, { emoji: '🧩', title: 'All sorted!', stars: st, sub: `${mist} mistake${mist === 1 ? '' : 's'}.`, actions: [['🔁 Play again', start, 1], ...(o.actions || [])] });
    }
    el.innerHTML = `<div class="card center"><h2>${esc(title)}</h2><p class="muted">${i + 1} / ${list.length} · tap the right box</p><div class="progress"><i style="width:${i / list.length * 100}%"></i></div>
      <div class="sortcard" id="sc" dir="auto">${esc(list[i][0])}</div>
      <div class="buckets" style="--n:${cats.length}">${cats.map((c, k) => `<button class="bucket" data-k="${k}" data-ok="${k === list[i][1] ? 1 : 0}"><kbd>${k + 1}</kbd>${esc(c)}</button>`).join('')}</div><p class="muted" id="sm" style="min-height:1.4em"></p></div>`;
    $$('.bucket', el).forEach(b => b.onclick = () => {
      if (b.dataset.ok === '1') { cheer(); i++; draw(); } else { mist++; oops('Try another box!'); shake($('#sc')); $('#sm').textContent = 'Not that box — try another!'; }
    });
  };
  if (!el._kb) { el._kb = 1; document.addEventListener('keydown', e => { if (!el.isConnected || !/^[1-4]$/.test(e.key)) return; const b = $$('.bucket', el)[+e.key - 1]; if (b) b.click(); }); }
  start();
}

/* ---------- Match pairs ---------- */
function mountMatch(el, title, pairs, o = {}) {
  const run = () => {
    const p = shuf(pairs).slice(0, 6), right = shuf(p.map((_, i) => i)); let sel = null, done = 0, mist = 0;
    el.innerHTML = `<div class="card"><h2>🔗 ${esc(title)}</h2><p class="muted">Tap a word, then tap its meaning.</p><div class="two"><div>${p.map((x, i) => `<button class="opt" data-l="${i}" dir="auto">${esc(x[0])}</button>`).join('')}</div><div>${right.map(i => `<button class="opt" data-r="${i}" dir="auto">${esc(p[i][1])}</button>`).join('')}</div></div></div>`;
    $$('[data-l]', el).forEach(b => b.onclick = () => { if (b.disabled) return; sfx.click(); sel = +b.dataset.l; $$('[data-l]', el).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); });
    $$('[data-r]', el).forEach(b => b.onclick = () => {
      if (sel == null || b.disabled) return;
      if (+b.dataset.r === sel) { const l = $(`[data-l="${sel}"]`, el); [l, b].forEach(x => { x.classList.remove('sel'); x.classList.add('yes'); x.disabled = true; }); sel = null; cheer(); if (++done === p.length) { const st = mist === 0 ? 3 : mist <= 3 ? 2 : 1; o.onFinish && o.onFinish(st); endCard(el, { emoji: '🔗', title: 'All pairs matched!', stars: st, sub: `${mist} slip${mist === 1 ? '' : 's'}.`, actions: [['🔁 Play again', run, 1], ...(o.actions || [])] }); } }
      else { mist++; oops(); shake(b); }
    });
  };
  run();
}

/* ---------- Memory flip (big flip cards: match each word with its meaning) ---------- */
function mountMemory(el, title, pairs, o = {}) {
  const run = () => {
    const p = shuf(pairs).slice(0, 6), cards = shuf(p.flatMap((x, i) => [[x[0], i, 0], [x[1], i, 1]]));
    let open = [], found = {}, n = 0, tries = 0, peeked = 0, lock = false;
    el.innerHTML = `<div class="card memwrap"><h2>🃏 ${esc(title)}</h2>
      <p class="muted">Tap two cards. Match each <b class="mk0">word or dua</b> (gold edge) with its <b class="mk1">meaning</b> (green edge).</p>
      <div class="memtop"><span class="pill">🧩 <b id="mp">0</b>/${p.length} pairs</span><span class="pill">👣 <b id="mt2">0</b> tries</span><button class="btn alt sm" id="peek">👀 Peek once</button></div>
      <div class="memgrid2">${cards.map((c, i) => `<button class="mcard k${c[2]} ${c[0].length > 34 ? 'long' : ''}" data-i="${i}" aria-label="Card ${i + 1}, face down"><span class="mi"><span class="mf mback"><img src="img/brand/logo-mark.webp" alt="" width="64" height="64"></span><span class="mf mfront" dir="auto">${esc(c[0])}</span></span></button>`).join('')}</div>
      <div class="memnote" id="mn" aria-live="polite">Good luck, bismillah!</div></div>`;
    const cs = $$('.mcard', el);
    const setOpen = (i, v) => { cs[i].classList.toggle('open', v); cs[i].setAttribute('aria-label', v ? `Card ${i + 1}: ${cards[i][0]}` : `Card ${i + 1}, face down`); };
    cs.forEach((btn, i) => btn.onclick = () => {
      if (lock || found[i] || open.includes(i)) return; sfx.click(); setOpen(i, true); open.push(i);
      if (open.length < 2) return;
      const [a, b] = open; tries++; $('#mt2', el).textContent = tries; lock = true;
      setTimeout(() => {
        if (cards[a][1] === cards[b][1]) {
          found[a] = found[b] = 1; cs[a].classList.add('yes'); cs[b].classList.add('yes'); cheer(); n++; $('#mp', el).textContent = n;
          const w = p[cards[a][1]]; $('#mn', el).innerHTML = `✅ <b dir="auto">${esc(w[0])}</b> = <span dir="auto">${esc(w[1])}</span>`;
        } else { setOpen(a, false); setOpen(b, false); oops('Not a pair. Try again!'); $('#mn', el).textContent = 'Remember where they are and try again 💪'; }
        open = []; lock = false;
        if (n === p.length) { let st = tries <= 8 ? 3 : tries <= 12 ? 2 : 1; if (peeked) st = Math.min(st, 2); o.onFinish && o.onFinish(st); endCard(el, { emoji: '🃏', title: 'Memory master!', stars: st, sub: `Done in ${tries} tries.`, actions: [['🔁 Play again', run, 1], ...(o.actions || [])] }); }
      }, 850);
    });
    $('#peek', el).onclick = () => { if (peeked || lock) return; peeked = 1; lock = true; $('#peek', el).disabled = true; cs.forEach((_, i) => { if (!found[i]) setOpen(i, true); }); setTimeout(() => { cs.forEach((_, i) => { if (!found[i]) setOpen(i, false); }); lock = false; }, 1800); };
  };
  run();
}

/* ---------- Put in order ---------- */
function mountOrder(el, title, steps, o = {}) {
  const run = () => {
    const s = shuf(steps); let n = 0, mist = 0; const done = {};
    const draw = () => {
      el.innerHTML = `<div class="card"><h2>🔢 ${esc(title)}</h2><p class="muted">Tap the steps in the correct order, first to last.</p>${s.map((x, i) => `<button class="opt wide ${done[i] ? 'yes' : ''}" data-i="${i}" data-ok="${x === steps[n] ? 1 : 0}" dir="auto" ${done[i] ? 'disabled' : ''}>${done[i] ? `<b class="num">${done[i]}</b>` : ''}${esc(x)}</button>`).join('')}</div>`;
      $$('.opt', el).forEach(b => b.onclick = () => {
        if (b.dataset.ok === '1') { done[b.dataset.i] = ++n; cheer(); draw(); if (n === s.length) { const st = mist === 0 ? 3 : mist <= 2 ? 2 : 1; o.onFinish && o.onFinish(st); endCard(el, { emoji: '🔢', title: 'Perfect order!', stars: st, sub: `${mist} slip${mist === 1 ? '' : 's'}.`, actions: [['🔁 Play again', run, 1], ...(o.actions || [])] }); } }
        else { mist++; oops(); shake(b); }
      });
    };
    draw();
  };
  run();
}

/* ---------- Tap all that apply ---------- */
function mountMulti(el, data, o = {}) {
  const [title, items0] = data; const items = shuf(items0); const sel = {};
  const draw = (msg = '') => {
    el.innerHTML = `<div class="card"><h2>☑️ ${esc(title)}</h2><p class="muted">Tap every correct answer, then press Check.</p><div class="opts">${items.map(x => `<button class="opt ${sel[x[0]] ? 'sel' : ''}" data-t="${esc(x[0])}" data-ok="${x[1]}" dir="auto">${esc(x[0])}</button>`).join('')}</div>
    <p><button class="btn" id="chk">Check</button></p><p class="fb" id="mm">${msg}</p></div>`;
    $$('.opt', el).forEach(b => b.onclick = () => { sel[b.dataset.t] = !sel[b.dataset.t]; sfx.click(); draw(); });
    $('#chk').onclick = () => {
      let wrong = 0, miss = 0; items.forEach(x => { if (sel[x[0]] && !x[1]) { wrong++; sel[x[0]] = false; } if (!sel[x[0]] && x[1]) miss++; });
      if (!wrong && !miss) { o.onFinish && o.onFinish(); endCard(el, { emoji: '☑️', title: 'You got them all!', actions: [['🔁 Again', () => { Object.keys(sel).forEach(k => delete sel[k]); draw(); }, 1], ...(o.actions || [])] }); }
      else { oops(); draw(`Almost! ${wrong} wrong (removed) and ${miss} still to find.`); }
    };
  };
  draw();
}
