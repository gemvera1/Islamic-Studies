/* Islamic Studies Picture Lab: picture-based activities (SVG + emoji), with listening and games */
const VIS = [
  ['wudu', '🚿', 'Wudu step by step', 'Picture cards, listen, then put the steps in order', 'wudu'],
  ['salah', '🧎', 'Salah positions', 'Faceless pictures of every position, then a game', 'salah'],
  ['sun', '🌅', 'Prayer times and the sun', 'Slide the sun across the sky to find each prayer', 'sun'],
  ['hijrah', '🗺️', 'The Hijrah map', 'Follow the journey to Madinah, stop by stop', 'hijrah'],
  ['seerah', '⏳', 'Seerah timeline', 'The Prophet’s ﷺ life in order, with pictures', 'seerah'],
  ['pillars', '🏛️', 'Five Pillars building', 'Tap each pillar and see what holds Islam up', 'pillars'],
  ['names', '✨', 'Names of Allah in pictures', 'Match a picture and name to its meaning', 'names'],
  ['emoji', '🔤', 'Picture word quiz', 'Which Islamic word matches the picture?', 'emoji'],
];
const VIS_FOR = { '1(f)': ['names'], '2(b)(1)': ['pillars'], '2(b)(2)': ['sun'], '2(b)(3)': ['wudu'], '2(b)(4)': ['salah', 'sun'], '3(1)': ['seerah', 'hijrah'], '6(2)': ['hijrah'], '2(a)(1)': ['emoji'], '2(b)(5)': ['salah'] };
const visTitle = id => (VIS.find(v => v[0] === id) || [])[2];
function visDone(id, xp = 12) { addXp(xp, 'Picture Lab: ' + visTitle(id), 'vis:' + id); track('vis'); }
const visBack = [['🖼️ Picture Lab', () => go('#/visuals'), 1]];
const SAY = t => `<button class="btn alt sm say" data-say="${esc(t)}">🔊 Listen</button>`;
const bindSay = el => $$('.say', el).forEach(b => b.onclick = () => speak(b.dataset.say));

function viewVisuals() {
  const dn = VIS.filter(v => S.earned['vis:' + v[0]]).length;
  pageShell(`${crumbs([['Home', '#/'], ['Picture Lab']])}<section class="card pattern"><h1>🖼️ Picture Lab</h1><p class="lead">Seeing makes learning easier! Pictures, maps and animations for Wudu, Salah, the Hijrah and more. Finished: <b>${dn}/${VIS.length}</b></p></section>
  <section class="quick">${VIS.map(v => `<a class="tile ${S.earned['vis:' + v[0]] ? 'hot' : ''}" href="#/visual/${v[0]}"><span>${v[1]}</span><b>${v[2]}${S.earned['vis:' + v[0]] ? ' ✅' : ''}</b><small>${v[3]}</small></a>`).join('')}</section>
  <p class="muted">Also try 🎬 <a href="#/watch">Watch</a> for videos and 💡 <a href="#/ideas">Big Ideas</a> for picture stories.</p>`);
}
function viewVisual(id) {
  const v = VIS.find(x => x[0] === id); if (!v) return go('#/visuals');
  pageShell(`${crumbs([['Home', '#/'], ['Picture Lab', '#/visuals'], [v[2]]])}<h1>${v[1]} ${v[2]}</h1><div id="vm"></div>`);
  ({ wudu: vWudu, salah: vSalah, sun: vSun, hijrah: vHijrah, seerah: vSeerah, pillars: vPillars, names: vNames, emoji: vEmoji })[id]($('#vm'));
}

/* ---- Wudu ---- */
const WUDU = [
  ['🤲', 'Make the intention and say Bismillah', 'In your heart you decide: “I am making Wudu for Allah.” Then say Bismillah.', 0],
  ['🧼', 'Wash both hands up to the wrists', 'Three times. Do not waste water.', 0],
  ['👄', 'Rinse the mouth', 'Three times.', 0],
  ['👃', 'Sniff water into the nose and blow it out', 'Three times.', 0],
  ['😊', 'Wash the whole face', 'From the forehead to the chin, and ear to ear.', 1],
  ['💪', 'Wash both arms including the elbows', 'Right arm first, then left arm.', 1],
  ['💆', 'Wipe the head with wet hands', 'Wipe a part of the head. Wiping all of it is the Sunnah.', 1],
  ['👂', 'Wipe the ears', 'Use the wet fingers to wipe the ears.', 0],
  ['🦶', 'Wash both feet including the ankles', 'Right foot first, then left. Between the toes too.', 1],
  ['🤲', 'Say the dua after Wudu', 'Thank Allah and ask Him to make you clean and pure.', 0],
];
function vWudu(el) {
  let i = -1;
  const draw = () => {
    if (i < 0) { el.innerHTML = `<section class="card"><p class="lead">Wudu makes you clean and bright before you meet Allah in prayer. Let us go through it picture by picture.</p>
      <div class="vgrid">${WUDU.map((s, k) => `<button class="vcard ${s[3] ? 'fard' : ''}" data-k="${k}"><span class="vn">${k + 1}</span><span class="ve"><img class="wico" src="img/wudu/${String(k + 1).padStart(2, '0')}.webp" alt="" width="160" height="100" loading="lazy"></span><small>${s[1]}</small></button>`).join('')}</div>
      <p class="muted">⭐ Gold cards are the <b>Fard</b> (must-do) parts in the Hanafi way. <small>Added by Islamic Studies for pictures: please check the details with your teacher.</small></p><div class="row"><button class="btn big" id="st">▶ Step-by-step with sound</button><button class="btn alt big" id="gm">🔢 Put in order game</button></div></section>`;
      $$('.vcard', el).forEach(b => b.onclick = () => { i = +b.dataset.k; draw(); });
      $('#st').onclick = () => { i = 0; draw(); }; $('#gm').onclick = game; return;
    }
    const s = WUDU[i];
    el.innerHTML = `<section class="card center"><p class="muted">Step ${i + 1} of ${WUDU.length}${s[3] ? ' · ⭐ Fard' : ''}</p><img class="wbig" src="img/wudu/${String(i + 1).padStart(2, '0')}.webp" alt="${s[1]}" width="800" height="500"><h2>${s[1]}</h2><p class="stext">${s[2]}</p>${SAY(s[1] + '. ' + s[2])}
      <div class="row between"><button class="btn alt" id="pv">← Back</button><button class="btn" id="nx">${i === WUDU.length - 1 ? 'Finish ✅' : 'Next →'}</button></div></section>`;
    bindSay(el); if (S.autoread) speak(s[1] + '. ' + s[2]);
    $('#pv').onclick = () => { i--; draw(); }; $('#nx').onclick = () => { if (i === WUDU.length - 1) { i = -1; game(); } else { i++; draw(); } };
  };
  const game = () => mountOrder(el, 'Put Wudu in order', WUDU.map(s => s[1]), { actions: [['↺ Review the cards', () => { i = -1; draw(); }], ...visBack], onFinish: () => visDone('wudu') });
  draw();
}

/* ---- Salah positions (faceless stick figures) ---- */
const POSES = {
  qiyam: ['Qiyam: standing', 'Stand straight, look at the place of sujood, hands folded. We say Allahu Akbar and recite Surah Al-Fatihah.', '<circle cx="60" cy="22" r="11"/><path d="M60 33V80M60 80L50 120M60 80L70 120M60 48L72 62L52 62"/>'],
  ruku: ['Ruku: bowing', 'Bend with a straight back, hands on knees. We say “Subhana Rabbiyal Azeem”: Glory to my Lord, the Great.', '<circle cx="104" cy="62" r="11"/><path d="M40 70H93M40 70V120M93 70L58 100"/>'],
  qawmah: ['Qawmah: rising up', 'Stand up again after ruku and say “Sami Allahu liman hamidah”: Allah hears the one who praises Him.', '<circle cx="60" cy="22" r="11"/><path d="M60 33V80M60 80L50 120M60 80L70 120M60 45L48 85M60 45L72 85"/>'],
  sujud: ['Sujud: prostration', 'Forehead, nose, palms, knees and toes touch the ground. We say “Subhana Rabbiyal A’la”: Glory to my Lord, the Most High. We are closest to Allah here.', '<circle cx="112" cy="106" r="11"/><path d="M18 122H60M60 122L68 80M68 80L98 98M98 98L106 118"/>'],
  jalsa: ['Jalsa: sitting', 'Sit calmly between the two sujood with hands on the thighs, and ask Allah for forgiveness and mercy.', '<circle cx="62" cy="40" r="11"/><path d="M62 51V96M62 96H20M62 96L78 120M62 60L78 92M62 60L48 92"/>'],
};
function poseSvg(k, big) { return `<img class="posepic ${big ? 'big' : ''}" src="img/lab/salah-${k}.webp" alt="${POSES[k][0]}" width="800" height="500" loading="lazy">`; }
function vSalah(el) {
  const keys = Object.keys(POSES);
  const learn = () => {
    el.innerHTML = `<section class="card"><p class="lead">Each rak’ah follows the same pictures. Tap one to hear what we do and say. <small class="muted">(The pictures are simple faceless figures.)</small></p><div class="vgrid">${keys.map((k, n) => `<button class="vcard" data-k="${k}">${poseSvg(k)}<small>${n + 1}. ${POSES[k][0]}</small></button>`).join('')}</div><div id="pi" class="card pattern" style="display:none"></div>
    <div class="row"><button class="btn big" id="g1">🎯 Name the position</button><button class="btn alt big" id="g2">🔢 One rak’ah in order</button></div></section>`;
    $$('.vcard', el).forEach(b => b.onclick = () => { const k = b.dataset.k, p = $('#pi'); p.style.display = ''; p.innerHTML = `<div class="center">${poseSvg(k, 1)}<h3>${POSES[k][0]}</h3><p class="stext">${POSES[k][1]}</p>${SAY(POSES[k][0] + '. ' + POSES[k][1])}</div>`; bindSay(p); sfx.click(); p.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
    $('#g1').onclick = quiz; $('#g2').onclick = () => mountOrder(el, 'One rak’ah, from first to last', ['Qiyam: standing', 'Ruku: bowing', 'Qawmah: rising up', 'Sujud: prostration', 'Jalsa: sitting', 'Sujud: prostration (second time)'].map((x, i) => x), {});
  };
  const quiz = () => {
    const qs = shuf(keys.concat(shuf(keys).slice(0, 3))); let i = 0, ok = 0;
    const draw = () => {
      if (i >= qs.length) { visDone('salah'); return endCard(el, { emoji: '🧎', title: `${ok}/${qs.length} on the first try`, stars: stars3(ok, qs.length), actions: [['🔁 Again', quiz, 1], ['📚 Review', learn], ...visBack] }); }
      const k = qs[i], opts = shuf(keys); let first = true;
      el.innerHTML = `<section class="card center"><p class="muted">${i + 1} / ${qs.length}</p><h2>Which position is this?</h2>${poseSvg(k, 1)}<div class="opts">${opts.map(o => `<button class="opt" data-ok="${o === k ? 1 : 0}">${POSES[o][0].split(':')[0]}</button>`).join('')}</div></section>`;
      $$('.opt', el).forEach(b => b.onclick = () => { if (b.disabled) return; if (b.dataset.ok === '1') { if (first) ok++; cheer(); i++; draw(); } else { first = false; b.disabled = true; b.classList.add('no'); oops(); } });
    };
    draw();
  };
  learn();
}
/* the rak'ah order game must end with 'Sujud' twice: handled by mountOrder matching text, so duplicates are distinct strings */

/* ---- Sun and prayer times ---- */
const SUNP = [['Fajr', .08, '🌌', 'From dawn until sunrise.', 'Fajr (2 Fard)'], ['Zuhr', .5, '☀️', 'After the sun passes its highest point (midday).', 'Zuhr (4 Fard)'], ['Asr', .72, '🌤️', 'From the end of Zuhr until sunset.', 'Asr (4 Fard)'], ['Maghrib', .9, '🌇', 'From sunset until the twilight fades.', 'Maghrib (3 Fard)'], ['Isha', 1, '🌃', 'After the twilight has gone, when the sky is dark.', 'Isha (4 Fard, then Witr 3)']];
function vSun(el) {
  const sky = f => { // f: 0..1 position along day. returns svg
    const x = 20 + f * 360, y = 160 - Math.sin(Math.min(1, Math.max(0, (f - .12) / .8)) * Math.PI) * 120, night = f < .06 || f > .94;
    return `<svg viewBox="0 0 400 190" class="sky2" role="img" aria-label="Sun position"><defs><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stop-color="#25306b"/><stop offset=".2" stop-color="#f3a46b"/><stop offset=".5" stop-color="#7cc4f2"/><stop offset=".8" stop-color="#f7b267"/><stop offset=".92" stop-color="#d9566d"/><stop offset="1" stop-color="#12183a"/></linearGradient></defs><rect width="400" height="190" rx="16" fill="url(#sg)"/><path d="M20 160Q200 -60 380 160" fill="none" stroke="#fff" stroke-opacity=".4" stroke-dasharray="5 6"/><rect y="160" width="400" height="30" fill="#2e4a3a"/>${SUNP.map(p => `<circle cx="${20 + p[1] * 360}" cy="172" r="4" fill="#ffd166"/>`).join('')}<text x="${x}" y="${y + 8}" font-size="34" text-anchor="middle">${night ? '🌙' : '☀️'}</text></svg>`;
  };
  const explore = () => {
    el.innerHTML = `<section class="card"><p class="lead">Slide the sun across the sky and see which prayer time it is!</p><div id="sk">${sky(.5)}</div><div id="sunpic" class="center"></div><input type="range" id="sl" min="0" max="100" value="50" aria-label="Move the sun" style="width:100%"><p class="stext" id="sc"></p><div class="row" id="pb">${SUNP.map((p, k) => `<button class="btn alt sm" data-k="${k}">${p[2]} ${p[0]}</button>`).join('')}</div><div class="row"><button class="btn big" id="g">🎯 Which prayer now?</button></div></section>`;
    const upd = v => { $('#sk').innerHTML = sky(v); const near = SUNP.reduce((a, p) => Math.abs(p[1] - v) < Math.abs(a[1] - v) ? p : a); $('#sc').innerHTML = `Closest prayer: <b>${near[2]} ${near[0]}</b>. ${near[3]} <small class="muted">(${near[4]})</small>`; $('#sunpic').innerHTML = `<img class="sunimg" src="img/lab/sun-${near[0].toLowerCase()}.webp" alt="Picture of ${near[0]} time" width="800" height="600" loading="lazy">`; };
    $('#sl').oninput = e => upd(e.target.value / 100); $$('#pb button', el).forEach(b => b.onclick = () => { const p = SUNP[+b.dataset.k]; $('#sl').value = p[1] * 100; upd(p[1]); speak(`${p[0]}. ${p[3]}`); });
    upd(.5); $('#g').onclick = game;
  };
  const game = () => {
    const qs = shuf(SUNP.concat(shuf(SUNP).slice(0, 3))); let i = 0, ok = 0;
    const draw = () => {
      if (i >= qs.length) { visDone('sun'); return endCard(el, { emoji: '🌅', title: `${ok}/${qs.length} first try`, stars: stars3(ok, qs.length), actions: [['🔁 Again', game, 1], ['🌞 Explore', explore], ...visBack] }); }
      const p = qs[i]; let first = true;
      el.innerHTML = `<section class="card center"><p class="muted">${i + 1}/${qs.length}</p>${sky(p[1])}<h2>Which prayer is it?</h2><div class="opts">${SUNP.map(x => `<button class="opt" data-ok="${x === p ? 1 : 0}">${x[0]}</button>`).join('')}</div></section>`;
      $$('.opt', el).forEach(b => b.onclick = () => { if (b.disabled) return; if (b.dataset.ok === '1') { if (first) ok++; cheer(); i++; draw(); } else { first = false; b.disabled = true; b.classList.add('no'); oops(); } });
    };
    draw();
  };
  explore();
}

/* ---- Hijrah map (a simple schematic, not to scale) ---- */
const HSTOPS = [['Makkah', 70, 300, '🕋', 'The Prophet ﷺ leaves Makkah with Abu Bakr (RA) at night.'], ['Cave of Thawr', 85, 345, '⛰️', 'They stay three days in the Cave of Thawr.'], ['On the road', 170, 215, '🐎', 'Suraqah’s horse sinks in the sand as he chases them.'], ['Quba', 300, 105, '🕌', 'They reach Quba and Masjid Quba is built.'], ['Banu Salim', 335, 78, '🕌', 'The first Jumu’ah is prayed at Banu Salim ibn Awf.'], ['Madinah', 350, 40, '🌴', 'They enter Madinah on the camel Qaswa. Masjid Nabawi is founded.']];
function vHijrah(el) {
  let i = 0, timer = 0;
  const draw = () => {
    const pts = HSTOPS.map(s => `${s[1]},${s[2]}`).join(' ');
    el.innerHTML = `<section class="card"><img class="hpic" src="img/lab/hijrah-map.webp" alt="Painted map of the Hijrah: from Makkah, to a cave in the hills, to Quba, to Madinah" width="800" height="600" loading="lazy"><p class="muted">A simple picture map, not to scale: Makkah is in the south and Madinah is in the north.</p><svg viewBox="0 0 420 390" class="hmap" role="img" aria-label="Hijrah journey map"><rect width="420" height="390" rx="16" fill="#e9d8a6" opacity=".55"/><polyline points="${pts}" fill="none" stroke="#b5651d" stroke-width="5" stroke-dasharray="3 9" stroke-linecap="round"/>
      ${HSTOPS.map((s, k) => `<g class="stop ${k <= i ? 'on' : ''}" data-k="${k}" tabindex="0"><circle cx="${s[1]}" cy="${s[2]}" r="${k === i ? 20 : 15}" fill="${k <= i ? '#10a37f' : '#bbb'}"/><text x="${s[1]}" y="${s[2] + 6}" text-anchor="middle" font-size="18">${s[3]}</text><text x="${s[1] + (k > 2 ? -26 : 26)}" y="${s[2] - 18}" text-anchor="${k > 2 ? 'end' : 'start'}" class="mapl">${s[0]}</text></g>`).join('')}
      <text x="${HSTOPS[i][1]}" y="${HSTOPS[i][2] - 28}" text-anchor="middle" font-size="26">🐪</text></svg>
      <div class="card pattern center"><h3>${HSTOPS[i][3]} ${HSTOPS[i][0]}</h3><p class="stext">${HSTOPS[i][4]}</p>${SAY(HSTOPS[i][4])}</div>
      <div class="row between"><button class="btn alt" id="pv" ${i ? '' : 'disabled'}>← Back</button><button class="btn alt" id="pl">▶ Play journey</button><button class="btn" id="nx">${i === HSTOPS.length - 1 ? '🎮 Order game' : 'Next stop →'}</button></div></section>`;
    bindSay(el); $$('.stop', el).forEach(g => g.onclick = () => { clearInterval(timer); i = +g.dataset.k; draw(); });
    $('#pv').onclick = () => { clearInterval(timer); i--; draw(); };
    $('#nx').onclick = () => { clearInterval(timer); if (i === HSTOPS.length - 1) game(); else { i++; draw(); } };
    $('#pl').onclick = () => { i = 0; draw(); timer = setInterval(() => { if (i >= HSTOPS.length - 1) { clearInterval(timer); return; } i++; draw(); }, 2200); };
  };
  const game = () => mountOrder(el, 'The Hijrah journey in order', NQ.ORD[3][1], { actions: [['🗺️ Back to the map', () => { i = 0; draw(); }], ...visBack], onFinish: () => visDone('hijrah') });
  draw();
}

/* ---- Seerah timeline ---- */
const SEER_EM = ['🕋', '💍', '🪨', '🏔️', '📣', '🏜️', '🌧️', '🌠', '🐪'];
function vSeerah(el) {
  const ev = NQ.ORD[2][1];
  el.innerHTML = `<section class="card"><p class="lead">The Prophet’s ﷺ life, from birth to the Hijrah. Tap an event.</p><div class="tline">${ev.map((e, k) => `<button class="tev" data-k="${k}"><span class="te">${SEER_EM[k] || '⭐'}</span><b>${k + 1}</b><small>${esc(e)}</small></button>`).join('')}</div><p class="stext" id="td" aria-live="polite">Tap an event to hear it.</p><div class="row"><button class="btn big" id="g">🎮 Put the events in order</button></div></section>`;
  $$('.tev', el).forEach(b => b.onclick = () => { const e = ev[+b.dataset.k]; $('#td').innerHTML = `<b>${SEER_EM[+b.dataset.k] || '⭐'} ${esc(e)}</b> ${SAY(e)}`; bindSay(el); sfx.click(); });
  $('#g').onclick = () => mountOrder(el, 'The Prophet’s ﷺ life in order', ev, { actions: visBack, onFinish: () => visDone('seerah') });
}

/* ---- Five Pillars ---- */
const PILLARS = [['Shahadah', '☝️', 'Declaring that there is none worthy of worship except Allah and that Muhammad ﷺ is His Messenger. This holds up everything else.'], ['Salah', '🕌', 'The five daily prayers. Our meeting with Allah every day.'], ['Zakah', '💰', 'Giving a share of our wealth to the poor and needy.'], ['Sawm', '🌙', 'Fasting in the month of Ramadan from dawn until sunset.'], ['Hajj', '🕋', 'The pilgrimage to the Ka’bah in Makkah for those who are able.']];
function vPillars(el) {
  const draw = (k = -1) => {
    el.innerHTML = `<section class="card center"><p class="muted">Islam is like a building. Tap each pillar.</p><svg viewBox="0 0 400 230" class="pil" role="img" aria-label="Five pillars of Islam"><polygon points="20,70 200,10 380,70" fill="var(--gold)"/><text x="200" y="58" text-anchor="middle" font-size="22" fill="#222" font-weight="700">ISLAM</text><rect x="20" y="190" width="360" height="26" rx="6" fill="var(--soft2)"/>${PILLARS.map((p, n) => { const x = 40 + n * 68; return `<g class="pcol ${k === n ? 'on' : ''}" data-k="${n}" tabindex="0"><rect x="${x}" y="76" width="50" height="114" rx="8" fill="${k === n ? 'var(--acc)' : 'var(--accsoft)'}" stroke="var(--acc)" stroke-width="3"/><text x="${x + 25}" y="140" text-anchor="middle" font-size="26">${p[1]}</text><text x="${x + 25}" y="172" text-anchor="middle" font-size="11" fill="var(--ink)">${n + 1}</text></g>`; }).join('')}</svg>
    ${k >= 0 ? `<div class="card pattern"><h3>${PILLARS[k][1]} Pillar ${k + 1}: ${PILLARS[k][0]}</h3><p class="stext">${PILLARS[k][2]}</p>${SAY(PILLARS[k][0] + '. ' + PILLARS[k][2])}</div>` : ''}<div class="row center"><button class="btn big" id="g1">🎯 Which pillar?</button><button class="btn alt big" id="g2">🔢 Pillars in order</button></div></section>`;
    $$('.pcol', el).forEach(g => g.onclick = () => { sfx.click(); draw(+g.dataset.k); }); bindSay(el);
    $('#g1').onclick = () => { const q = [['A Muslim fasts from dawn until sunset in Ramadan.', 3], ['Praying five times a day.', 1], ['Giving part of your wealth to people in need.', 2], ['Travelling to Makkah to visit the Ka’bah.', 4], ['Saying “There is no god but Allah, and Muhammad ﷺ is His Messenger.”', 0]].map(([t, a]) => ({ q: t + ' Which pillar is it?', o: shuf(PILLARS.map(p => p[0])), a: PILLARS[a][0], kind: 'mcq' })); mountQuiz(el, shuf(q), { label: 'Pillar', actions: [['🏛️ Building', () => draw()], ...visBack], onFinish: () => visDone('pillars') }); };
    $('#g2').onclick = () => mountOrder(el, 'The Five Pillars in order', NQ.ORD[0][1], { actions: [['🏛️ Building', () => draw()], ...visBack], onFinish: () => visDone('pillars') });
  };
  draw();
}

/* ---- Names of Allah in pictures ---- */
const NAME_EM = { 'Al-Muhaymin': '🛡️', 'Al-Aziz': '👑', 'Al-Khabeer': '🔎', 'Al-Mutakabbir': '⛰️', 'Al-Khaliq': '🌍', 'Al-Bari': '✨' };
function vNames(el) {
  const pairs = NQ.MAT[0][1].map(([n, m]) => [`${NAME_EM[n] || '✨'} ${n}`, m]);
  el.innerHTML = `<section class="card"><p class="lead">Each Name of Allah tells us something beautiful about Him. Picture it, then match it.</p><div class="vgrid">${pairs.map(p => `<div class="vcard"><span class="ve">${p[0].split(' ')[0]}</span><b>${esc(p[0].split(' ').slice(1).join(' '))}</b><small>${esc(p[1])}</small>${SAY(p[0].split(' ').slice(1).join(' ') + ': ' + p[1])}</div>`).join('')}</div><div class="row"><button class="btn big" id="g">🔗 Match game</button></div></section>`;
  bindSay(el); $('#g').onclick = () => mountMatch(el, 'Match the Name with its meaning', pairs, { actions: visBack, onFinish: () => visDone('names') });
}

/* ---- Picture word quiz ---- */
const WORD_EM = { Wudu: '🚿', Salah: '🤲', Qiblah: '🧭', Adhan: '📢', Muezzin: '🗣️', Tawheed: '☝️', Shirk: '⚠️', Hijrah: '🐪', Amanat: '🔐', Gheebat: '🤐', Siddiq: '🤝', Masjid: '🕌', Durood: '💌', Hadith: '📜', Sidq: '✅', Hilm: '😌', Quran: '📖', Kaaba: '🕋' };
function vEmoji(el) {
  const words = NQ.SPW.filter(w => WORD_EM[w[0]]);
  const qs = shuf(words).slice(0, 10).map(w => ({ q: `${WORD_EM[w[0]]}  ${w[1]}. Which word is this?`, o: shuf([w[0], ...shuf(words.filter(x => x !== w)).slice(0, 3).map(x => x[0])]), a: w[0], kind: 'mcq' }));
  mountQuiz(el, qs, { label: 'Picture', actions: visBack, onFinish: () => visDone('emoji') });
}
