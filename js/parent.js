/* Islamic Studies Parent Mode: PIN, overview, hero review + suggest/unlock, limits, feature switches, backup */
S.time = S.time || {}; S.hide = S.hide || {}; S.extra = S.extra || {}; S.plimit = S.plimit || 0; S.quiet = S.quiet || ''; S.pin = S.pin || ''; S.rec = S.rec || '';
let pOK = false, pTab = 'over', pFails = 0, pWait = 0;
const ph = s => { let h = 5381; for (const c of String(s) + 'noor') h = ((h << 5) + h + c.charCodeAt(0)) | 0; return String(h); };
const FEAT = [['watch', '🎬 Watch videos'], ['lab', '🎮 Game Lab'], ['rewards', '🎁 Gifts & chests'], ['visuals', '🖼️ Picture Lab'], ['surahs', '🎧 Surahs'], ['city', '🏙️ Noor City']];
function applyHide() { let s = $('#pHide'); if (!s) { s = document.createElement('style'); s.id = 'pHide'; document.head.appendChild(s); } s.textContent = FEAT.filter(f => S.hide[f[0]]).map(f => `a[href="#/${f[0]}"],a[href^="#/${f[0]}/"]{display:none!important}`).join('\n'); }
window.guardHidden = h => { const k = { visual: 'visuals', surah: 'surahs' }[h[0]] || h[0]; if (S.hide[k] && FEAT.some(f => f[0] === k)) { go('#/'); return true; } if (h[0] !== 'parent') pOK = false; return false; };
applyHide();

/* ---- time limit and quiet hours (set by parent) ---- */
const mins = t => Math.round((S.time[t] || 0) / 60);
setInterval(() => { if (document.hidden || Date.now() - wbLast > 60000) return; const t = today(); S.time[t] = (S.time[t] || 0) + 30; save(); lockCheck(); }, 30000); setTimeout(lockCheck, 1500);
function lockCheck() {
  if ($('#pLock') || (pOK && location.hash.startsWith('#/parent')) || !S.pin) return;
  const t = today(), lim = S.plimit ? (S.plimit + (S.extra[t] || 0)) * 60 : 0, q = S.quiet && S.quiet.split('-').map(Number); let why = '';
  if (lim && (S.time[t] || 0) >= lim) why = 'Learning time is finished for today. Great effort!';
  if (q) { const hr = new Date().getHours(); if (q[0] > q[1] ? (hr >= q[0] || hr < q[1]) : (hr >= q[0] && hr < q[1])) why = 'It is rest time now. See you soon, insha’Allah.'; }
  if (!why) return;
  const o = document.createElement('div'); o.id = 'pLock'; o.className = 'wb-overlay'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Rest time');
  o.innerHTML = `<div class="card center"><div class="wb-big">🌙</div><h2>${why}</h2><p class="muted">Your progress is saved. Parents can unlock with their PIN.</p><div class="row center"><input id="pLockPin" type="password" inputmode="numeric" maxlength="6" placeholder="Parent PIN" aria-label="Parent PIN"><button class="btn sm" id="pLockGo">Unlock</button></div><p id="pLockMsg" class="bad"></p></div>`;
  document.body.appendChild(o);
  $('#pLockGo').onclick = () => { if (ph($('#pLockPin').value) === S.pin) { S.extra[t] = (S.extra[t] || 0) + 15; save(); pOK = true; o.remove(); go('#/parent'); } else $('#pLockMsg').textContent = 'That PIN is not right.'; };
}

/* ---- entry: setup, unlock, forgot ---- */
function viewParent() {
  if (!S.pin) return pSetup();
  if (!pOK) return pAsk();
  pRender();
}
function pSetup(code) {
  if (code) { pageShell(`<section class="card center"><h1>👪 Parent mode is ready</h1><p class="lead">Write down your recovery code. It is shown only once:</p><p class="wb-code">${code}</p><button class="btn big" id="pgo">Open parent mode</button></section>`); $('#pgo').onclick = () => { pOK = true; pRender(); }; return; }
  pageShell(`<section class="card center"><h1>👪 Set up Parent Mode</h1><p class="muted">Choose a 4 to 6 digit PIN. Parent Mode lets you see progress, review heroes, set limits and manage the site.</p><div class="row center"><input id="np" type="password" inputmode="numeric" maxlength="6" placeholder="New PIN" aria-label="New PIN"></div><div class="row center"><button class="btn" id="ps">Save PIN</button></div><p id="pe" class="bad"></p></section>`);
  $('#ps').onclick = () => { const v = $('#np').value; if (!/^\d{4,6}$/.test(v)) return $('#pe').textContent = 'Use 4 to 6 digits.'; const c = String(100000 + Math.random() * 900000 | 0); S.pin = ph(v); S.rec = ph(c); save(); pSetup(c); };
}
function pAsk(forgot) {
  pageShell(`<section class="card center"><h1>🔒 Parent Mode</h1><div class="row center"><input id="pp" type="password" inputmode="numeric" maxlength="6" placeholder="${forgot ? 'Recovery code' : 'Parent PIN'}" aria-label="${forgot ? 'Recovery code' : 'Parent PIN'}"><button class="btn" id="pu">${forgot ? 'Reset PIN' : 'Unlock'}</button></div><p id="pe" class="bad"></p><button class="btn alt sm" id="pf">${forgot ? 'Back' : 'Forgot PIN?'}</button></section>`);
  $('#pf').onclick = () => pAsk(!forgot); $('#pp').focus();
  $('#pu').onclick = () => {
    if (Date.now() < pWait) return $('#pe').textContent = 'Please wait a little and try again.';
    const v = $('#pp').value;
    if (ph(v) === (forgot ? S.rec : S.pin)) { pFails = 0; if (forgot) { S.pin = ''; save(); return pSetup(); } pOK = true; pRender(); }
    else { if (++pFails >= 5) { pWait = Date.now() + 30000; pFails = 0; } $('#pe').textContent = 'That is not right.'; }
  };
}

/* ---- parent area ---- */
function pRender() {
  const T = [['over', '📊 Overview'], ['heroes', '🦸 Heroes'], ['ctl', '⚙️ Controls'], ['data', '💾 Data']];
  pageShell(`<section class="card"><h1>👪 Parent Mode</h1><div class="row ptabs" role="tablist">${T.map(t => `<button class="btn sm ${pTab === t[0] ? '' : 'alt'}" role="tab" aria-selected="${pTab === t[0]}" data-tab="${t[0]}">${t[1]}</button>`).join('')}<button class="btn alt sm" id="plock">🔒 Lock</button></div></section><div id="pbody"></div>`);
  $$('[data-tab]').forEach(b => b.onclick = () => { pTab = b.dataset.tab; pRender(); }); $('#plock').onclick = () => { pOK = false; go('#/'); };
  ({ over: pOver, heroes: pHeroes, ctl: pCtl, data: pData })[pTab]($('#pbody'));
}
function pOver(m) {
  const l = level(), days = [...Array(7)].map((_, i) => { const d = new Date(Date.now() - (6 - i) * 864e5), k = d.toLocaleDateString('en-CA'); return { k, m: mins(k), n: 'SMTWTFS'[d.getDay()] }; }), mx = Math.max(10, ...days.map(d => d.m));
  const grown = Object.values(S.garden || {}).filter(g => g.box >= 3).length, tr = Object.entries(S.traits || {}).sort((a, b) => b[1] - a[1]).slice(0, 3), role = heroById(S.role);
  m.innerHTML = `<section class="card"><h2>${S.name ? esc(S.name) + '’s' : 'Your child’s'} progress</h2><div class="stats"><div><b>${l}</b>Level · ${levelTitle(l)}</div><div><b>${S.xp}</b>XP</div><div><b>${doneLessons()}/${LESSONS.length}</b>Lessons done</div><div><b>${CHAPTERS.filter(c => (S.stars[c] || 0) >= 2).length}/7</b>Chapters mastered</div><div><b>${weekCount()}/${S.goal}</b>Days this week</div><div><b>${mins(today())}</b>Minutes today</div><div><b>${grown}</b>Memories grown</div><div><b>${S.badges.length}/${BADGES.length}</b>Badges</div></div></section>
  <section class="card"><h2>⏱️ Minutes, last 7 days</h2><svg viewBox="0 0 280 90" class="pchart" role="img" aria-label="Minutes per day">${days.map((d, i) => `<rect x="${i * 40 + 6}" y="${70 - d.m / mx * 60}" width="28" height="${d.m / mx * 60}" rx="5" fill="var(--acc)"/><text x="${i * 40 + 20}" y="84" text-anchor="middle" font-size="11" fill="var(--ink3)">${d.n}</text><text x="${i * 40 + 20}" y="${65 - d.m / mx * 60}" text-anchor="middle" font-size="10" fill="var(--ink2)">${d.m || ''}</text>`).join('')}</svg></section>
  <section class="card"><h2>📚 Chapters</h2>${CHAPTERS.map(c => `<div class="prow"><span>${chEmoji(c)} Ch ${c}: ${esc(chName(c))}</span><div class="pbar"><i style="width:${chapterPct(c)}%"></i></div><b>${chapterPct(c)}%</b></div>`).join('')}</section>
  <section class="card"><h2>🌳 Character</h2><p>Role model: <b>${role ? role.emoji + ' ' + esc(heroName(role)) : 'not chosen yet'}</b></p><p class="muted">Most practised traits: ${tr.length ? tr.map(([t, n]) => `${tIc(t)} ${esc(t)} (${n} days)`).join(' · ') : 'none yet'}</p></section>`;
}
function pHeroes(m) {
  m.innerHTML = `<section class="card"><p class="muted">Read every hero, suggest one to your child, or unlock or lock one. Your suggestion appears on your child’s Home page. Items written by the builder should be reviewed by a teacher.</p></section>` + HEROES.map(h => { const un = heroUnlocked(h), sug = S.psug && S.psug.id === h.id;
    return `<details class="card phero" data-hid="${h.id}"><summary><span class="hem">${h.emoji}</span> <b>${esc(heroName(h))}</b> <span class="chip">${un ? 'Unlocked' : 'Locked'}</span>${sug ? ' <span class="chip">⭐ Suggested</span>' : ''}<br><small class="muted">${esc(h.title)} · ${traitsOf(h).map(t => tIc(t) + ' ' + esc(t)).join(' · ')}</small></summary>
    <p class="muted">${esc(h.era)}${h.kind === 'scholar' ? ' · greeting is an imagined voice, not a real quote' : ''}</p><p dir="auto">${esc(h.intro)}</p>${h.story.map(p => `<p dir="auto">${esc(p)}</p>`).join('')}<p><b>Mission:</b> ${esc(h.mission)}</p><p class="muted">💡 ${esc(h.fact)}</p>${h.teacherNote ? `<p class="muted"><b>Teacher note:</b> ${esc(h.teacherNote)}</p>` : ''}
    <div class="row"><button class="btn sm" data-sug="${h.id}">${sug ? '✖ Remove suggestion' : '⭐ Suggest to my child'}</button><button class="btn alt sm" data-un="${h.id}">${un ? '🔒 Lock again' : '🔓 Unlock for my child'}</button></div></details>`; }).join('');
  $$('[data-sug]').forEach(b => b.onclick = () => { const id = b.dataset.sug; S.psug = S.psug && S.psug.id === id ? null : { id }; save(); pRender(); });
  $$('[data-un]').forEach(b => b.onclick = () => { const id = b.dataset.un, h = heroById(id); if (heroUnlocked(h)) { S.hlock = S.hlock || {}; S.hlock[id] = 1; S.shards[id] = 0; } else { if (S.hlock) delete S.hlock[id]; S.shards[id] = 3; } save(); pRender(); });
}
function pCtl(m) {
  const sel = (id, opts, cur) => `<select id="${id}">${opts.map(([v, t]) => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
  m.innerHTML = `<section class="card"><h2>👦 Child and rhythm</h2><div class="row"><label>Child’s name<input id="cn" value="${esc(S.name || '')}" maxlength="20"></label><label>Weekly goal ${sel('cg', [[3, '3 days'], [4, '4 days'], [5, '5 days']], S.goal)}</label><label>Break reminder ${sel('cb', [[0, 'Off'], [15, 'Every 15 min'], [20, 'Every 20 min'], [30, 'Every 30 min']], S.brk)}</label></div></section>
  <section class="card"><h2>⏱️ Limits</h2><div class="row"><label>Daily time limit ${sel('cl', [[0, 'No limit'], [15, '15 min'], [30, '30 min'], [45, '45 min'], [60, '1 hour'], [90, '1.5 hours']], S.plimit)}</label><label>Quiet hours ${sel('cq', [['', 'Off'], ['20-6', '8pm to 6am'], ['21-6', '9pm to 6am'], ['22-6', '10pm to 6am']], S.quiet)}</label></div><p class="muted">When a limit is reached, a rest screen appears. Your PIN unlocks it (+15 min).</p></section>
  <section class="card"><h2>🧩 Show or hide sections</h2><div class="chips">${FEAT.map(f => `<label class="tick"><input type="checkbox" data-f="${f[0]}" ${S.hide[f[0]] ? '' : 'checked'}> <span>${f[1]}</span></label>`).join('')}</div><p class="muted">Tip: hide Watch until you have previewed the videos.</p></section>
  <section class="card"><h2>▶️ Video links</h2><label class="tick"><input type="checkbox" id="vl" ${S.noVid ? '' : 'checked'}> <span>Show “Watch &amp; learn” YouTube links on hero pages (they open in a new tab)</span></label></section>
  <section class="card"><h2>🖼️ Story pictures</h2><label class="tick"><input type="checkbox" id="sp" ${S.noSP ? '' : 'checked'}> <span>Show painted pictures in the Big Idea stories (imagined children and families)</span></label></section>
  <section class="card"><h2>🎨 Hero pictures</h2><label class="tick"><input type="checkbox" id="cf" ${S.noFig ? '' : 'checked'}> <span>Show illustrated hero cards (Companions and scholars)</span></label><p class="muted">The Prophets ﷺ are never drawn as people; they always show a symbol. Companions are shown without a face. Turn this off to show symbols for every hero.</p></section>
  <section class="card"><h2>💌 Message and task for your child</h2><label>Message on Home<input id="cm" value="${esc(S.pmsg || '')}" maxlength="120" placeholder="e.g. Proud of you for reciting Al-Fatihah!"></label><label>A task (+10 XP when ticked)<input id="ct" value="${esc(S.ptask ? S.ptask.text : '')}" maxlength="100" placeholder="e.g. Teach me one thing you learned today"></label><div class="row"><button class="btn sm" id="csv">Save message and task</button></div></section>`;
  const on = (id, fn) => { $(id).onchange = () => { fn($(id).value); save(); applyHide(); renderHeader(); }; };
  $('#cn').onchange = () => { S.name = $('#cn').value.trim(); save(); }; on('#cg', v => S.goal = +v); on('#cb', v => { S.brk = +v; wbActive = 0; }); on('#cl', v => S.plimit = +v); on('#cq', v => S.quiet = v);
  $$('[data-f]').forEach(c => c.onchange = () => { S.hide[c.dataset.f] = c.checked ? 0 : 1; save(); applyHide(); });
  $('#cf').onchange = () => { S.noFig = $('#cf').checked ? 0 : 1; save(); };
  $('#sp').onchange = () => { S.noSP = $('#sp').checked ? 0 : 1; save(); };
  $('#vl').onchange = () => { S.noVid = $('#vl').checked ? 0 : 1; save(); };
  $('#csv').onclick = () => { S.pmsg = $('#cm').value.trim(); const t = $('#ct').value.trim(); S.ptask = t ? (S.ptask && S.ptask.text === t ? S.ptask : { text: t, done: 0 }) : null; save(); showBanner('Saved'); };
}
function pData(m) {
  m.innerHTML = `<section class="card"><h2>💾 Backup</h2><p class="muted">Progress lives in this browser only. Save a backup file to move it to another device.</p><div class="row"><button class="btn sm" id="ex">⬇️ Download backup</button><label class="btn alt sm">⬆️ Restore backup<input id="im" type="file" accept=".json" hidden></label></div></section>
  <section class="card"><h2>🔑 Security</h2><div class="row"><button class="btn alt sm" id="cp">Change PIN</button></div><p class="muted">The PIN is stored on this device. It keeps children out of Parent Mode but is not bank-level security.</p></section>
  <section class="card"><h2>🧹 Reset</h2><p class="muted">Erase your child’s progress but keep your PIN and settings.</p><div class="row"><button class="btn alt sm" id="rp">Reset progress…</button></div><div id="rc"></div></section>`;
  $('#ex').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([localStorage.getItem(KEY) || '{}'], { type: 'application/json' })); a.download = 'noorquest-backup-' + today() + '.json'; a.click(); };
  $('#im').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const o = JSON.parse(t); if (typeof o !== 'object' || o.xp == null) throw 0; localStorage.setItem(KEY, JSON.stringify(o)); location.reload(); } catch (x) { showBanner('That file is not an Islamic Studies backup'); } }); };
  $('#cp').onclick = () => { S.pin = ''; save(); pOK = false; viewParent(); };
  $('#rp').onclick = () => { $('#rc').innerHTML = `<p>Erase all XP, stars, badges and traits?</p><div class="row"><button class="btn sm" id="y">Yes, reset</button><button class="btn alt sm" id="n">Keep</button></div>`; $('#n').onclick = () => $('#rc').innerHTML = ''; $('#y').onclick = () => { const keep = {}; ['pin', 'rec', 'plimit', 'quiet', 'hide', 'brk', 'goal', 'name', 'fs', 'accent', 'sound'].forEach(k => keep[k] = S[k]); localStorage.setItem(KEY, JSON.stringify(keep)); location.hash = '#/'; location.reload(); }; };
}

/* ---- child Home: parent message, task, suggested hero ---- */
const _vh3 = viewHome;
viewHome = function () {
  _vh3(); const a = $('.wb-role') || $('.wb-home') || $('.hero'), h = S.psug && heroById(S.psug.id); if (!a || !(S.pmsg || S.ptask || h)) return;
  a.insertAdjacentHTML('afterend', `<section class="card wb-parent"><h2>👪 From your parent</h2>${S.pmsg ? `<p>💌 ${esc(S.pmsg)}</p>` : ''}${S.ptask ? `<label class="tick"><input type="checkbox" id="pt" ${S.ptask.done ? 'checked disabled' : ''}> <span>🎯 ${esc(S.ptask.text)} (+10 XP)</span></label>` : ''}${h ? `<p><a class="btn sm" href="#/hero/${h.id}">${h.emoji} Meet ${esc(heroName(h))}</a> <span class="muted">suggested for you</span></p>` : ''}</section>`);
  const t = $('#pt'); if (t && !S.ptask.done) t.onchange = () => { S.ptask.done = 1; save(); addXp(10, 'Task done!'); confetti(60); viewHome(); };
};
