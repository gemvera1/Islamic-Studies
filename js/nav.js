/* Friendly main menu: five big tabs. Tap one to open a sheet of large tiles. (Bottom bar on phones, top bar on bigger screens.) */
const NAVG = [
  ['home', '🏠', 'Home', '#/', []],
  ['learn', '📚', 'Learn', '', [['🧭', 'Journey', '#/journey'], ['💡', 'Big Ideas', '#/ideas'], ['🎧', 'Surahs', '#/surahs'], ['🎬', 'Watch', '#/watch'], ['🖼️', 'Picture Lab', '#/visuals'], ['📖', 'Glossary', '#/glossary']]],
  ['play', '🎮', 'Play', '', [['🎮', 'Game Lab', '#/lab'], ['🎁', 'Gifts & Quests', '#/rewards'], ['🌿', 'Garden', '#/garden']]],
  ['heroes', '🦸', 'Heroes', '', [['🦸', 'Heroes', '#/heroes'], ['🌳', 'My Character', '#/character'], ['🏙️', 'Noor City', '#/city']]],
  ['me', '🏆', 'Me', '', [['🏆', 'Badges & Progress', '#/me'], ['👪', 'Parent', '#/parent']]]
];
const NAV_OF = { '': 'home', ch: 'learn', lesson: 'learn', journey: 'learn', ideas: 'learn', idea: 'learn', surahs: 'learn', surah: 'learn', watch: 'learn', visuals: 'learn', visual: 'learn', glossary: 'learn', lab: 'play', rewards: 'play', garden: 'play', heroes: 'heroes', hero: 'heroes', character: 'heroes', city: 'heroes', me: 'me', parent: 'me' };
function navBuild() {
  const t = $('#tabs'); if (!t) return;
  t.innerHTML = NAVG.map(g => g[3] ? `<a class="tab" data-g="${g[0]}" href="${g[3]}"><span class="ti">${g[1]}</span><span class="tl">${g[2]}</span></a>` : `<button type="button" class="tab" data-g="${g[0]}" aria-haspopup="true" aria-expanded="false"><span class="ti">${g[1]}</span><span class="tl">${g[2]}</span></button>`).join('');
  navMark();
}
function navMark() { const k = NAV_OF[(location.hash || '#/').slice(2).split('/')[0]] || 'home'; $$('#tabs .tab').forEach(b => b.classList.toggle('cur', b.dataset.g === k)); }
function navClose() { const s = $('#sheet'); if (!s) return; s.hidden = true; $$('#tabs .tab').forEach(b => b.setAttribute('aria-expanded', 'false')); }
function navOpen(g) {
  const s = $('#sheet'), grp = NAVG.find(x => x[0] === g); if (!s || !grp) return;
  const items = grp[4].filter(i => !(S.hide && S.hide[i[2].toLowerCase() === 'picture lab' ? 'visuals' : i[2].toLowerCase() === 'game lab' ? 'lab' : i[2].toLowerCase().split(' ')[0]]));
  s.innerHTML = `<div class="shead"><b>${grp[1]} ${grp[2]}</b><button type="button" class="sx" aria-label="Close menu">✕</button></div><div class="sgrid">${items.map(i => `<a class="stile" href="${i[2]}"><span class="si">${i[0]}</span><b>${i[1]}</b></a>`).join('')}</div>`;
  s.hidden = false; s.querySelector('.sx').onclick = navClose; $$('#tabs .tab').forEach(b => b.setAttribute('aria-expanded', String(b.dataset.g === g)));
}
document.addEventListener('click', e => {
  const tab = e.target.closest('#tabs button.tab');
  if (tab) { const open = !$('#sheet').hidden && tab.getAttribute('aria-expanded') === 'true'; open ? navClose() : navOpen(tab.dataset.g); return; }
  if (e.target.closest('#sheet a')) { navClose(); return; }
  if (!e.target.closest('#sheet') && !e.target.closest('#tabs')) navClose();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') navClose(); });
window.addEventListener('hashchange', () => { navClose(); navMark(); });
navBuild();
