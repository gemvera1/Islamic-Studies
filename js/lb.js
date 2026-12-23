/* Big viewers: hero cards, traits, badges. Plus the badge case, badge progress and the "new badge" celebration. */
const TRAIT_INFO = {
  Mercy: ['Being gentle and forgiving, even when someone makes a mistake.', 'Forgive someone today, or help someone who is struggling.'],
  Faith: ['Trusting Allah with all your heart, in easy times and hard times.', 'Say Bismillah before you start, and thank Allah at the end.'],
  Patience: ['Staying calm and trying again while you wait for good things.', 'When you want to give up, take a deep breath and try once more.'],
  Loyalty: ['Standing by your family and friends, especially on hard days.', 'Send a kind message to a friend who needs cheering up.'],
  Truthfulness: ['Saying what is true, even when it is hard.', 'Tell the truth today, even about a small mistake.'],
  Courage: ['Doing what is right even when you feel afraid.', 'Kindly speak up when you see something unfair.'],
  Steadfastness: ['Staying firm on what is right, like a mountain.', 'Keep your good habit for one more day.'],
  Diligence: ['Working hard, one small step at a time, like the ant.', 'Finish one task properly before you play.'],
  Resourcefulness: ['Using what you have in a clever way to solve a problem.', 'Solve one small problem with things you already have.'],
  Generosity: ['Sharing what you have with a happy heart.', 'Share a snack, a toy or a smile with someone.'],
  'Problem-solving': ['Looking at a hard thing and finding a way, piece by piece.', 'Break one hard task into three small steps.'],
  Curiosity: ['Asking good questions because you really want to understand.', 'Ask one “why” question today and find the answer.'],
  Ingenuity: ['Coming up with new and clever ideas.', 'Invent a better way to do a daily job, like packing your bag.'],
  Precision: ['Being careful and exact so your work is done well.', 'Check your homework once more before you hand it in.'],
  Exploration: ['Being brave enough to discover new places and new ideas.', 'Learn one new thing about the world today.'],
  Craftsmanship: ['Making things with care, skill and pride.', 'Make something with your hands and do your very best.'],
  Kindness: ['Doing small caring things that make others feel happy.', 'Do three kind things before bedtime.'],
  Honesty: ['Being fair and truthful in what you say and do.', 'Return anything that is not yours and say what is true.'],
  Wisdom: ['Knowing what to do, and doing it at the right time.', 'Think before you speak, and ask a wise person for advice.'],
  Gratitude: ['Noticing your blessings and saying thank you to Allah and to people.', 'Say Alhamdulillah for three blessings today.']
};
function lbShell(cls, inner, label) {
  const old = document.querySelector('.lb'); if (old) old.remove();
  const el = document.createElement('div'); el.className = 'lb ' + cls; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', label || '');
  el.innerHTML = `<div class="lbbox ${cls}Box"><button class="lbx" aria-label="Close">✕</button>${inner}</div>`;
  document.body.appendChild(el);
  const close = () => { el.remove(); document.removeEventListener('keydown', onk); window.removeEventListener('hashchange', close); if (el._onclose) el._onclose(); };
  const onk = e => { if (e.key === 'Escape') close(); };
  el.onclick = e => { if (e.target === el) close(); }; el.querySelector('.lbx').onclick = close;
  document.addEventListener('keydown', onk); window.addEventListener('hashchange', close); el.querySelector('.lbx').focus(); el.close = close; return el;
}
const traitBtn = t => `<button type="button" class="tmedc" data-trait="${esc(t)}"><span class="tmed">${tIc(t)}</span><b>${esc(t)}</b></button>`;
/* ---- hero card viewer: the card flips open, glows and tilts ---- */
function heroLb(id, award) {
  const h = heroById(id); if (!h) return; const img = typeof cardOf === 'function' ? cardOf(id) : null;
  const front = img ? `<img src="${img}" alt="${esc(heroName(h))} card">` : `<div class="hfallback">${heroArt(h)}</div>`;
  const el = lbShell('herolb' + (award ? ' awardlb' : ''), `${award ? '<div class="awtitle">🎉 New hero unlocked!</div>' : ''}<div class="hscene" id="hsc"><div class="hrays"></div><div class="htilt" id="hti"><div class="hcard3d" id="hc3"><div class="hface hback"><img src="img/heroes/locked.jpg" alt=""></div><div class="hface hfront">${front}<i class="shine"></i></div></div></div></div><h2>${esc(heroName(h))}</h2><p class="muted">${esc(h.title)}</p><p class="muted small">Tap a trait to learn more</p><div class="tmedrow">${traitsOf(h).map(traitBtn).join('')}</div><div class="row center"><a class="btn" href="#/hero/${id}">📖 Read the story</a></div>`, heroName(h));
  const sc = el.querySelector('#hsc'), ti = el.querySelector('#hti');
  sc.onpointermove = e => { const r = sc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; ti.style.transform = `rotateX(${(-y * 14).toFixed(1)}deg) rotateY(${(x * 18).toFixed(1)}deg)`; };
  sc.onpointerleave = () => { ti.style.transform = ''; };
  setTimeout(() => el.querySelector('#hc3').classList.add('open'), 60); sfx.click(); setTimeout(() => confetti(award ? 90 : 22), 700); if (award) { sfx.win(); el._onclose = () => setTimeout(nextAward, 350); }
}
/* ---- trait viewer ---- */
function traitLb(t) {
  const i = TRAIT_INFO[t] || ['A good quality to grow in yourself.', 'Practise it a little today.'];
  const who = HEROES.filter(h => traitsOf(h).includes(t) && heroUnlocked(h));
  const el = lbShell('traitlb', `<div class="tbig"><div class="hrays"></div>${tIc(t).replace('class="tico"', 'class="tico tbigimg"').replace(/width="28" height="28"/, 'width="256" height="256"')}</div><h2>${esc(t)}</h2><p class="lead">${esc(i[0])}</p><div class="cruxbox"><small>TRY THIS TODAY</small><p>${esc(i[1])}</p></div>${who.length ? `<p class="muted">Heroes you have unlocked who show ${esc(t)}:</p><div class="row center">${who.map(h => `<a class="chip" href="#/hero/${h.id}">${h.emoji} ${esc(heroName(h))}</a>`).join('')}</div>` : ''}<div class="row center"><a class="btn" href="#/character">🌳 Grow it in my garden</a></div>`, t);
  sfx.click(); const p = el.querySelector('.tbigimg'); if (p) p.classList.add('tpop');
}
/* ---- badge progress, viewer, celebration, badge case ---- */
const _cnt = p => Object.keys(S.earned).filter(k => k.startsWith(p)).length;
function badgeProg(id) {
  const learned = Object.values(S.prog).filter(p => p.learn).length, dl = doneLessons();
  const m = { first: [Object.keys(S.prog).length, 1], learn5: [learned, 5], lessons: [dl, 10], all: [dl, 23], streak3: [S.streak, 3], streak7: [S.streak, 7], xp500: [S.xp, 500], reciter: [_cnt('listen'), 3], cinema: [_cnt('watch:'), 5], artist: [_cnt('vis:'), 5], deeds: [_cnt('deed'), 10], pray: [_cnt('pray'), 5], light: [S.best.light || 0, 8], pred: [S.best.pred || 0, 5] };
  for (let c = 1; c <= 7; c++) m['m' + c] = [S.stars[c] || 0, 2];
  const r = m[id]; return r ? [Math.min(r[0], r[1]), r[1]] : null;
}
const badgeById = id => BADGES.find(b => b[0] === id);
function nextBadge() {
  let best = null; BADGES.forEach(b => { if (S.badges.includes(b[0])) return; const p = badgeProg(b[0]); if (!p) return; const r = p[0] / p[1]; if (!best || r > best[2]) best = [b, p, r]; }); return best;
}
function nextBadgeHint() {
  const n = nextBadge(); if (!n) return ''; const [b, p] = n;
  return `<button type="button" class="nbhint" data-bid="${b[0]}"><img class="bdim" src="${badgeSrc(b[0])}" alt="" width="52" height="52"><span>🏅 Next badge: <b>${esc(b[2])}</b><br><small>${p[0]}/${p[1]} · ${esc(b[3])}</small></span></button>`;
}
function badgeLb(id, award) {
  const b = badgeById(id); if (!b) return; const on = S.badges.includes(id), tier = (BADGE_IMG[id] || '').split('-')[0], pr = badgeProg(id);
  const tn = { bronze: '🥉 Bronze badge', silver: '🥈 Silver badge', gold: '🥇 Gold badge' }[tier] || '';
  const status = on ? '<p class="good"><b>✅ You earned this badge!</b></p>' : pr ? `<div class="progress"><i style="width:${(pr[0] / pr[1] * 100).toFixed(0)}%"></i></div><p><b>${pr[0]}/${pr[1]}</b> · ${esc(b[3])}</p>` : `<p>${esc(b[3])}</p>`;
  const el = lbShell('badgelb' + (award ? ' awardlb' : ''), `${award ? '<div class="awtitle">🎉 New badge!</div>' : ''}<div class="bbig ${on ? '' : 'dim'}"><div class="hrays"></div><img src="${badgeSrc(id)}" alt="${esc(b[2])} badge" width="320" height="320"></div><h2>${esc(b[2])}</h2><p class="muted">${tn}</p>${status}<div class="row center">${award ? '<button class="btn" id="awok">✨ Keep going</button>' : ''}<a class="btn ${award ? 'alt' : ''}" href="#/me">🏆 All my badges</a></div>`, b[2]);
  if (award) { sfx.win(); confetti(120); say(`You earned ${b[2]}! MashaAllah!`, 3600, 'proud'); el.querySelector('#awok').onclick = () => el.close(); el._onclose = () => setTimeout(nextAward, 350); }
  else sfx.click();
}
let _aw = [];
function nextAward() { if (!_aw.length || document.querySelector('.awardlb')) return; const [k, id] = _aw.shift().split(':'); k === 'h' ? heroLb(id, true) : badgeLb(id, true); }
function badgeAward(b) { _aw.push('b:' + b[0]); const p = $('#badgePill'); if (p) { p.classList.add('pulse'); setTimeout(() => p.classList.remove('pulse'), 5000); } nextAward(); }
function badgeCaseHtml() {
  const got = S.badges.slice(-5).reverse(), n = nextBadge();
  return `<section class="card bcase"><div class="bchead"><h2>🏆 Your badges <small>${S.badges.length}/${BADGES.length}</small></h2><a class="btn alt sm" href="#/me">See all</a></div><div class="bcrow">${got.length ? got.map(id => { const b = badgeById(id); return `<button type="button" class="bcmini" data-bid="${id}"><img src="${badgeSrc(id)}" alt="" width="84" height="84"><small>${esc(b[2])}</small>${tierChip(id)}</button>`; }).join('') : '<p class="muted bcempty">Your first badge is waiting. Finish any lesson stage to earn it!</p>'}${n ? `<button type="button" class="bcnext" data-bid="${n[0][0]}"><img class="bdim" src="${badgeSrc(n[0][0])}" alt="" width="72" height="72"><span><small>NEXT BADGE</small><b>${esc(n[0][2])}</b><span class="progress"><i style="width:${(n[2] * 100).toFixed(0)}%"></i></span><small>${n[1][0]}/${n[1][1]} · ${esc(n[0][3])}</small></span></button>` : ''}</div></section>`;
}
const _vhome = viewHome;
viewHome = function () { _vhome(); const hero = $('.hero'); if (hero && !$('.bcase')) hero.insertAdjacentHTML('afterend', badgeCaseHtml()); };
const _vme = viewMe;
viewMe = function () {
  _vme();
  $$('.badge').forEach((el, i) => { const b = BADGES[i]; if (!b) return; el.dataset.bid = b[0]; el.setAttribute('role', 'button'); el.tabIndex = 0; el.insertAdjacentHTML('beforeend', tierChip(b[0])); const p = badgeProg(b[0]); if (p && !S.badges.includes(b[0])) el.insertAdjacentHTML('beforeend', `<span class="progress mini"><i style="width:${(p[0] / p[1] * 100).toFixed(0)}%"></i></span><small>${p[0]}/${p[1]}</small>`); });
};
/* ---- one place that listens for every tap ---- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-trait]'); if (t) { e.preventDefault(); return traitLb(t.dataset.trait); }
  const b = e.target.closest('[data-bid]'); if (b) { e.preventDefault(); return badgeLb(b.dataset.bid); }
  const a = e.target.closest('a.hcard'); if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey) { const id = (a.getAttribute('href') || '').split('/').pop(), h = heroById(id); if (h && heroUnlocked(h)) { e.preventDefault(); return heroLb(id); } }
  const im = e.target.closest('.heroimg img'); if (im && /^#\/hero\//.test(location.hash)) return heroLb(location.hash.slice(7));
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.badge[data-bid], .tmed[data-trait]')) { e.preventDefault(); e.target.dataset.trait ? traitLb(e.target.dataset.trait) : badgeLb(e.target.dataset.bid); } });

const _vi = viewIdeas;
viewIdeas = function () { _vi(); if (S.noSP) return; $$('a[href^="#/idea/"]').forEach(a => { if (a.querySelector('.icover')) return; const id = a.getAttribute('href').split('/').pop(), p = PIC[id], e = p && p.find(x => x); if (e) a.insertAdjacentHTML('afterbegin', `<img class="icover" src="${e[0]}" alt="" loading="lazy" width="380" height="240">`); }); };

/* ---- heroes unlock as you study: celebrate each new one ---- */
function checkHeroUnlocks() {
  S.hseen = S.hseen || {}; if (!S.hseen.muhammad) S.hseen.muhammad = 1; let any = false;
  HEROES.forEach(h => { if (heroUnlocked(h) && !S.hseen[h.id]) { S.hseen[h.id] = 1; _aw.push('h:' + h.id); any = true; } });
  if (any) { save(); nextAward(); }
}
if (typeof checkBadges === 'function') { const _cb = checkBadges; checkBadges = function () { _cb.apply(this, arguments); checkHeroUnlocks(); }; }
const _vheroes = viewHeroes; viewHeroes = function () { checkHeroUnlocks(); _vheroes(); };
const _vh0 = viewHome; viewHome = function () { _vh0(); checkHeroUnlocks(); };
const TIERS = { bronze: ['🥉', 'Bronze'], silver: ['🥈', 'Silver'], gold: ['🥇', 'Gold'] };
const tierChip = id => { const t = TIERS[(BADGE_IMG[id] || '').split('-')[0]]; return t ? `<span class="tier ${(BADGE_IMG[id] || '').split('-')[0]}">${t[0]} ${t[1]}</span>` : ''; };
