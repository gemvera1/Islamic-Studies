/* Islamic Studies pictorial layer: Journey Map, hero traits, role model, Character Garden */
S.traits = S.traits || {}; S.tdays = S.tdays || {}; S.role = S.role || '';
const TRAIT_ICON = { Mercy: '🤲', Faith: '🌟', Patience: '⏳', Loyalty: '🤝', Truthfulness: '🗣️', Courage: '🦁', Steadfastness: '⛰️', Diligence: '🐜', Resourcefulness: '🧰', Generosity: '🎁', 'Problem-solving': '🧩', Curiosity: '🔍', Ingenuity: '💡', Precision: '🎯', Exploration: '🧭', Craftsmanship: '🛠️', Kindness: '💛', Honesty: '✅', Wisdom: '🦉', Gratitude: '🙏' };
/* two extra traits per hero besides the signature quality (teacher: please review) */
const EXTRA = { muhammad: 'Honesty,Kindness', ibrahim: 'Courage,Wisdom', ayyub: 'Gratitude,Faith', khadijah: 'Generosity,Kindness', abubakr: 'Loyalty,Generosity', ali: 'Wisdom,Honesty', bilal: 'Courage,Faith', zayd: 'Wisdom,Honesty', asma: 'Courage,Loyalty', fatimaalfihri: 'Faith,Wisdom', khwarizmi: 'Diligence,Wisdom', haytham: 'Patience,Precision', jazari: 'Craftsmanship,Curiosity', zahrawi: 'Kindness,Craftsmanship', ibnsina: 'Curiosity,Wisdom', idrisi: 'Curiosity,Precision', maryam: 'Ingenuity,Diligence' };
const TRAIT_FILE = {"Mercy": "mercy", "Faith": "faith", "Patience": "patience", "Loyalty": "loyalty", "Truthfulness": "truthfulness", "Courage": "courage", "Steadfastness": "steadfastness", "Diligence": "diligence", "Resourcefulness": "resourcefulness", "Generosity": "generosity", "Problem-solving": "problem-solving", "Curiosity": "curiosity", "Ingenuity": "ingenuity", "Precision": "precision", "Exploration": "exploration", "Craftsmanship": "craftsmanship", "Kindness": "kindness", "Honesty": "honesty", "Wisdom": "wisdom", "Gratitude": "gratitude"};
const tIc = t => TRAIT_FILE[t] ? `<img class="tico" src="img/traits/${TRAIT_FILE[t]}.webp" alt="" width="28" height="28" loading="lazy">` : (TRAIT_ICON[t] || '');
const traitsOf = h => [h.quality, ...(EXTRA[h.id] || '').split(',').filter(Boolean)].filter((t, i, a) => TRAIT_ICON[t] && a.indexOf(t) === i);
const tStage = n => n >= 15 ? 3 : n >= 7 ? 2 : n >= 3 ? 1 : 0, T_NAMES = ['Seed', 'Sprout', 'Growing', 'Tall tree'];
function plant(st, c) {
  const g = `<ellipse cx="40" cy="80" rx="26" ry="6" fill="var(--soft2)"/>`;
  const body = [`<circle cx="40" cy="76" r="5" fill="${c}"/>`,
    `<path d="M40 78V56" stroke="${c}" stroke-width="3"/><ellipse cx="32" cy="56" rx="9" ry="5" fill="${c}" transform="rotate(-25 32 56)"/><ellipse cx="48" cy="52" rx="9" ry="5" fill="${c}" transform="rotate(25 48 52)"/>`,
    `<path d="M40 78V34" stroke="${c}" stroke-width="4"/>${[[30, 60, -25], [50, 52, 25], [31, 44, -25], [49, 38, 25]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="5" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`).join('')}`,
    `<rect x="36" y="42" width="8" height="38" rx="3" fill="#8a5a2b"/><circle cx="40" cy="30" r="20" fill="${c}"/><circle cx="26" cy="40" r="12" fill="${c}"/><circle cx="54" cy="40" r="12" fill="${c}"/><text x="40" y="22" text-anchor="middle" font-size="14">⭐</text>`][st];
  return `<svg viewBox="0 0 80 90" class="plant" aria-hidden="true">${g}${body}</svg>`;
}
function practise(trait) { const t = today(), k = trait; if ((S.tdays[k] || '') === t) return false; S.tdays[k] = t; S.traits[k] = (S.traits[k] || 0) + 1; save(); addXp(3, `${trait} grows`, `trait:${k}:${t}`); const n = S.traits[k]; if ([3, 7, 15].includes(n)) { confetti(50); say(`Your ${trait} is now a ${T_NAMES[tStage(n)]}!`); } return true; }
BADGES.push(['seed', '🌱', 'Trait Seed', 'Practise any trait on 3 days', () => Object.values(S.traits).some(n => n >= 3)], ['tree', '🌳', 'Character Tree', 'Grow any trait into a tall tree (15 days)', () => Object.values(S.traits).some(n => n >= 15)], ['follower', '⭐', 'Role Model', 'Choose a hero to be like', () => !!S.role]);

/* ---- Journey Map ---- */
function viewJourney() {
  const pts = CHAPTERS.map((c, i) => [i % 2 ? 270 : 90, 580 - i * 80]), cur = CHAPTERS.find(c => chapterPct(c) < 100);
  let d = `M180 625 C 180 600 ${pts[0][0]} 615 ${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) d += ` C ${pts[i - 1][0]} ${pts[i][1] + 40} ${pts[i][0]} ${pts[i - 1][1] - 40} ${pts[i][0]} ${pts[i][1]}`;
  const R = 29, C = 2 * Math.PI * R;
  const st = CHAPTERS.map((c, i) => { const [x, y] = pts[i], p = chapterPct(c), full = p >= 100;
    return `<a href="#/ch/${c}" aria-label="Chapter ${c}: ${esc(chName(c))}, ${p}% done"><g class="jst ${full ? 'full' : ''}">${full ? `<circle cx="${x}" cy="${y}" r="40" fill="var(--goldsoft)"/>` : ''}<circle cx="${x}" cy="${y}" r="${R}" fill="var(--card)" stroke="var(--soft2)" stroke-width="7"/><circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="${full ? 'var(--gold)' : 'var(--acc)'}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p / 100)}" transform="rotate(-90 ${x} ${y})"/><text x="${x}" y="${y + 8}" text-anchor="middle" font-size="24">${full ? '🏮' : chEmoji(c)}</text><text x="${x}" y="${y + 52}" text-anchor="middle" font-size="12" fill="var(--ink2)">${esc(chName(c).slice(0, 22))}</text>${c === cur ? `<text x="${x}" y="${y - 38}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--acc2)">You are here ▼</text>` : ''}</g></a>`; }).join('');
  const stars = [[40, 30], [120, 60], [300, 40], [330, 110], [60, 150], [220, 20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="var(--gold)"/>`).join('');
  pageShell(`${crumbs([['Home', '#/'], ['Journey']])}<section class="card center"><h1>🧭 Journey of the Seekers</h1><p class="muted">Walk the path from bottom to top. Each lantern lights as you learn the chapter. Your path is always here, however long you rest.</p>
  <svg viewBox="0 0 360 680" class="journey" role="group" aria-label="Journey map of 7 chapters"><rect width="360" height="680" rx="22" fill="var(--soft)"/>${stars}<text x="300" y="70" font-size="34">🌙</text><path d="${d}" fill="none" stroke="var(--line)" stroke-width="14" stroke-linecap="round"/><path d="${d}" fill="none" stroke="var(--card)" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 12"/><text x="180" y="662" text-anchor="middle" font-size="12" fill="var(--ink3)">🌱 Start here</text><text x="180" y="42" text-anchor="middle" font-size="30">🕌</text>${st}</svg></section>`);
}

/* ---- Traits on the hero page + role model ---- */
const _viewHero = viewHero;
viewHero = function (id) {
  _viewHero(id); const h = heroById(id), head = $('.herohead'); if (!h || !head || !$('#mt')) return;
  const tr = traitsOf(h), mine = S.role === id;
  head.insertAdjacentHTML('afterend', `<section class="card"><h2>🌱 ${esc(heroName(h))}’s traits</h2><div class="tmedrow">${tr.map(traitBtn).join('')}</div><p class="muted">Which of these would you like to grow in yourself?</p><div class="row"><button class="btn ${mine ? '' : 'alt'}" id="beLike">${mine ? '⭐ My role model' : '⭐ I want to be like ' + esc(heroName(h))}</button><a class="btn alt" href="#/character">🌳 My character garden</a></div></section>`);
  $('#beLike').onclick = () => { S.role = id; save(); sfx.click(); confetti(40); say(`You chose ${heroName(h)} as your role model!`); checkBadges(); viewHero(id); };
};

/* ---- Character Garden ---- */
function traitCard(t, c, hint) { const n = S.traits[t] || 0, s = tStage(n), done = S.tdays[t] === today(), nx = [3, 7, 15][s];
  return `<div class="tcard"><span class="tmed" data-trait="${esc(t)}" role="button" tabindex="0" aria-label="About ${esc(t)}">${tIc(t)}</span>${plant(s, c)}<b>${esc(t)}</b><small class="muted">${T_NAMES[s]} · ${n} day${n === 1 ? '' : 's'}${nx ? ` · ${nx - n} to grow` : ''}</small>${hint ? `<small dir="auto">${esc(hint)}</small>` : ''}<button class="btn sm ${done ? 'alt' : ''}" data-t="${esc(t)}" ${done ? 'disabled' : ''}>${done ? '✅ Practised today' : '🌱 I practised this'}</button></div>`; }
function viewCharacter() {
  const un = HEROES.filter(heroUnlocked), role = heroById(S.role), seen = {}, list = [];
  un.forEach(h => traitsOf(h).forEach(t => { if (!seen[t]) { seen[t] = 1; list.push([t, h.color, heroName(h)]); } }));
  const rm = role ? `<section class="card herohead rolecard" data-hid="${role.id}" style="--hc:${role.color}"><div class="hem big">${role.emoji}</div><div><div class="hrar">My role model</div><h2>${esc(heroName(role))}</h2><div class="tmedrow">${traitsOf(role).map(traitBtn).join('')}</div><p class="stext" dir="auto">🎯 ${esc(role.mission)}</p></div></section>` : `<section class="card center"><p class="lead">Who inspires you? Open a hero and tap <b>“I want to be like…”</b>.</p><a class="btn" href="#/heroes">🦸 Meet the heroes</a></section>`;
  pageShell(`${crumbs([['Home', '#/'], ['My character']])}<section class="card pattern"><h1>🌳 My Character Garden</h1><p class="lead">Heroes become heroes by practising good traits again and again. Water a trait once a day and watch it grow. Rest days are fine; your plants never wilt.</p></section>${rm}
  <h2 class="sec">${role ? 'Role model traits' : 'Traits from your heroes'}</h2><section class="tgrid">${(role ? traitsOf(role).map(t => [t, role.color, heroName(role)]) : list).map(([t, c, n]) => traitCard(t, c, 'From ' + n)).join('') || '<p class="muted">Unlock a hero to find traits.</p>'}</section>
  ${role && list.length > 3 ? `<h2 class="sec">Other traits</h2><section class="tgrid">${list.filter(x => !traitsOf(role).includes(x[0])).map(([t, c, n]) => traitCard(t, c, 'From ' + n)).join('')}</section>` : ''}`);
  $$('.tcard button[data-t]').forEach(b => b.onclick = () => { practise(b.dataset.t); viewCharacter(); });
}

/* ---- Home: role model strip + links ---- */
const _vh2 = viewHome;
viewHome = function () {
  _vh2(); const a = $('.wb-home') || $('.hero'); if (!a) return; const r = heroById(S.role), t = r && r.quality;
  a.insertAdjacentHTML('afterend', `<section class="card wb-role"><a class="wb-path" href="#/journey"><span>🧭</span><b>Journey map</b><small>${CHAPTERS.filter(c => chapterPct(c) >= 100).length} of 7 lanterns lit</small></a>${r ? `<div class="wb-path"><span>${r.emoji}</span><b>I am growing like ${esc(heroName(r))}</b><small>${tIc(t)} ${esc(t)}</small><button class="btn sm" id="hmP" ${S.tdays[t] === today() ? 'disabled' : ''}>${S.tdays[t] === today() ? '✅ Practised today' : '🌱 I practised ' + esc(t)}</button></div>` : `<a class="wb-path" href="#/heroes"><span>⭐</span><b>Pick a role model</b><small>Who inspires you?</small></a>`}<a class="wb-path" href="#/character"><span>🌳</span><b>Character garden</b><small>Grow good traits</small></a></section>`);
  const b = $('#hmP'); if (b) b.onclick = () => { practise(t); viewHome(); };
};
