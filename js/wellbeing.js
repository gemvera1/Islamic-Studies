/* Islamic Studies wellbeing layer: autonomy, spaced review (Memory Garden), weekly goal with rest days, break cues. No loss-framing, no chance rewards. */
S.garden = S.garden || {}; S.days = S.days || {}; S.gdone = S.gdone || {};
S.goal = S.goal || 4; S.brk = S.brk == null ? 20 : S.brk;
const WB_INTENT = ['Begin with Bismillah. Learn to please Allah and to help others.', 'Every small step of learning counts. Take it at your own pace.', 'Mistakes are how we learn. Try again, calmly.', 'Learn something today that you can teach someone at home.', 'Be kind to yourself and to others as you learn.', 'Learning and then doing good is better than learning alone.'];
const WB_STEPS = [1, 2, 4, 8, 16];
const dayKey = d => d.toLocaleDateString('en-CA');
const addDays = (n) => dayKey(new Date(Date.now() + n * 864e5));
function markDay() { const t = today(); if (!S.days[t]) { S.days[t] = 1; save(); } }
const _addXp = addXp; addXp = function (...a) { markDay(); return _addXp.apply(this, a); };

function weekDays() { const n = new Date(), dow = (n.getDay() + 6) % 7; return [...Array(7)].map((_, i) => { const d = new Date(n.getTime() + (i - dow) * 864e5); return { k: dayKey(d), n: 'MTWTFSS'[i], now: dayKey(d) === today() }; }); }
const weekCount = () => weekDays().filter(d => S.days[d.k]).length;

/* ---- Memory Garden: items from lessons already read, resurfaced at growing gaps ---- */
function gardenPool() { const out = []; LESSONS.forEach(l => { if ((S.prog[l.code] || {}).learn) (l.mcq || []).forEach((q, i) => out.push({ id: l.code + '#' + i, q: q[0], a: q[1][q[2]], from: l.title })); }); return out; }
function gardenDue() {
  const t = today(), left = Math.max(0, 8 - (S.gdone[t] || 0)), pool = gardenPool();
  const due = pool.filter(x => S.garden[x.id] && S.garden[x.id].due <= t), fresh = pool.filter(x => !S.garden[x.id]);
  return shuf(due).concat(shuf(fresh)).slice(0, left);
}
function viewGarden() {
  const list = gardenDue(), grown = Object.values(S.garden).filter(g => g.box >= 3).length;
  if (!list.length) {
    pageShell(`<section class="card center wb-garden"><div class="wb-big">🌿</div><h1>Your Memory Garden</h1><p class="lead">${gardenPool().length ? 'All watered for today. Come back tomorrow and it will have grown.' : 'Read a lesson first. Then its questions will grow in your garden.'}</p><p class="muted">🌳 ${grown} well-grown memories</p><div class="row center"><a class="btn" href="#/">Home</a></div></section>${wbSettings()}`); wbBind(); return;
  }
  let i = 0;
  const show = () => {
    const x = list[i];
    $('#gm').innerHTML = `<p class="muted">${i + 1} of ${list.length} · from ${esc(x.from)}</p><h2 dir="auto">${esc(x.q)}</h2><div id="gans" class="wb-ans hidden"><b dir="auto">${esc(x.a)}</b></div><div class="row center"><button class="btn" id="gshow">Think, then show the answer</button></div><div class="row center hidden" id="grate"><button class="btn" id="gok">🌱 I knew it</button><button class="btn alt" id="gno">🔁 Show me again later</button></div>`;
    $('#gshow').onclick = () => { $('#gans').classList.remove('hidden'); $('#gshow').classList.add('hidden'); $('#grate').classList.remove('hidden'); sfx.click(); };
    const rate = ok => { const g = S.garden[x.id] || { box: 0 }; g.box = ok ? Math.min(g.box + 1, WB_STEPS.length - 1) : 0; g.due = addDays(ok ? WB_STEPS[g.box] : 1); S.garden[x.id] = g; S.gdone[today()] = (S.gdone[today()] || 0) + 1; save(); if (ok) tone(660, 90); addXp(2, ok ? 'Memory grows' : 'Good try, we will practise it again'); i++; i < list.length ? show() : done(); };
    $('#gok').onclick = () => rate(true); $('#gno').onclick = () => rate(false);
  };
  const done = () => { confetti(40); $('#gm').innerHTML = `<div class="wb-big">🌳</div><h2>Garden watered!</h2><p class="muted">Spacing your practice like this helps memory last. See you tomorrow, insha’Allah.</p><div class="row center"><a class="btn" href="#/">Home</a></div>`; };
  pageShell(`<section class="card wb-garden"><h1>🌿 Memory Garden</h1><p class="muted">Quick practice, at most 8 questions a day. Nothing here can be lost.</p><div id="gm"></div></section>${wbSettings()}`); show(); wbBind();
}
function wbSettings() { return `<section class="card"><h2>🌙 Learning rhythm</h2><p class="muted">Short, regular learning works best. You decide the rhythm.</p><div class="row"><label>Weekly goal <select id="wbGoal">${[3, 4, 5].map(n => `<option value="${n}" ${S.goal === n ? 'selected' : ''}>${n} days</option>`).join('')}</select></label><label>Break reminder <select id="wbBrk">${[[0, 'Off'], [15, 'Every 15 min'], [20, 'Every 20 min'], [30, 'Every 30 min']].map(([v, t]) => `<option value="${v}" ${S.brk === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div></section>`; }
function wbBind() { const g = $('#wbGoal'), b = $('#wbBrk'); if (g) g.onchange = () => { S.goal = +g.value; save(); }; if (b) b.onchange = () => { S.brk = +b.value; save(); wbActive = 0; }; }

/* ---- Home: welcome, weekly goal, choose-your-path ---- */
const _viewHome = viewHome;
viewHome = function () {
  _viewHome();
  const hero = $('.hero'); if (!hero) return;
  const wk = weekCount(), met = wk >= S.goal, nd = gardenDue().length, nt = nextTarget(), gap = S.last && S.days && Object.keys(S.days).length > 1 ? 0 : 0;
  const days = weekDays().map(d => `<i class="wb-day ${S.days[d.k] ? 'on' : ''} ${d.now ? 'now' : ''}" title="${d.k}">${d.n}</i>`).join('');
  const intent = WB_INTENT[Math.floor(Date.now() / 864e5) % WB_INTENT.length];
  hero.insertAdjacentHTML('afterend', `<section class="card wb-home"><p class="wb-intent">🤲 ${esc(intent)}</p>
  <div class="wb-week"><div class="wb-days" aria-label="Days learned this week">${days}</div><p>${met ? `🌙 Weekly goal reached: ${wk} days. Rest days are part of learning.` : `${wk} of ${S.goal} learning days this week. Rest days are fine.`}</p></div>
  <h2>What would you like to do today?</h2><div class="wb-paths">
  <a class="wb-path" href="#/garden"><span>🌿</span><b>Quick 5 minutes</b><small>${nd ? `${nd} memories to water` : 'Garden is all watered'}</small></a>
  <a class="wb-path" href="${nt ? `#/lesson/${enc(nt.l.code)}/${nt.st}` : '#/lab'}"><span>📖</span><b>Learn something new</b><small>${nt ? esc(nt.l.code) + ' · ' + nt.label : 'Play the Game Lab'}</small></a>
  <a class="wb-path" href="#/surahs"><span>🎧</span><b>Listen and relax</b><small>Surahs with a Qari</small></a></div></section>`);
};

/* ---- gentle break cue (never punishing, always your choice) ---- */
let wbActive = 0, wbLast = Date.now();
['pointerdown', 'keydown', 'scroll'].forEach(e => addEventListener(e, () => { wbLast = Date.now(); }, { passive: true }));
setInterval(() => {
  if (!S.brk || document.hidden || Date.now() - wbLast > 60000 || $('#wbBreak')) return;
  wbActive += 30; if (wbActive < S.brk * 60) return;
  wbActive = 0; const o = document.createElement('div'); o.id = 'wbBreak'; o.className = 'wb-overlay'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Break time');
  o.innerHTML = `<div class="card center"><img class="wb-img" src="img/mascot/sleepy.webp" alt="" width="120" height="120"><h2>Great work! Time for a little rest</h2><p class="lead">Rest your eyes, drink some water, stretch, or pray. Your progress is saved.</p><div class="row center"><button class="btn" id="wbRest">Take a break</button><button class="btn alt" id="wbMore">5 more minutes</button></div></div>`;
  document.body.appendChild(o); $('#wbRest').focus();
  $('#wbRest').onclick = () => { o.remove(); go('#/'); }; $('#wbMore').onclick = () => { o.remove(); wbActive = S.brk * 60 - 300; };
}, 30000);
