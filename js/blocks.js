/* Block Builder: original blocky world. Every 10 XP gives one block. Blocks are never taken away. */
S.world = S.world || {}; if (S.blocky == null) S.blocky = 1;
const BK = { grass: 'Grass', stone: 'Stone', wood: 'Wood', water: 'Water', glass: 'Window', dome: 'Dome', gold: 'Gold' };
let bkPick = 'grass';
/* Three building choices a day; each keeps its own blocks. */
const BUILDS = { masjid: ['🕌', 'Masjid', 'Add a dome and a tall minaret.'], home: ['🏠', 'Family home', 'Make a door and two windows.'], garden: ['🌳', 'Garden', 'Plant trees and add water.'], ark: ['🚢', 'Prophet Nuh’s (AS) ark', 'Build a big wooden boat on the water.'], bridge: ['🌉', 'Bridge', 'Help people cross the river.'], well: ['💧', 'Water well', 'Share clean water with neighbours.'], school: ['📚', 'School', 'Make a place to learn.'] };
S.worlds = S.worlds || { masjid: S.world };
const bkToday = () => { const k = Object.keys(BUILDS), d = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5); return [0, 1, 2].map(i => k[(d * 3 + i) % k.length]); };
let bkSite = bkToday()[0];
S.world = S.worlds[bkSite] = S.worlds[bkSite] || {};
const bkLook = () => document.body.classList.toggle('blocky', !!S.blocky);
function bkDraw(box) {
  const have = Math.floor(S.xp / 10), used = Object.values(S.worlds).reduce((t, w) => t + Object.keys(w).length, 0);
  box.innerHTML = `<h2>🧱 What will you build today?</h2><div class="bk-pick">${bkToday().map(k => `<button type="button" data-site="${k}" aria-pressed="${k === bkSite}">${BUILDS[k][0]} ${BUILDS[k][1]}</button>`).join('')}</div><p class="lead">${BUILDS[bkSite][2]}</p><p>Blocks left: <b>${Math.max(0, have - used)}</b>. Learn and do good deeds to earn more.</p>
  <div class="bk-pick">${Object.keys(BK).map(k => `<button type="button" data-k="${k}" aria-pressed="${k === bkPick}"><i class="bk-${k}"></i>${BK[k]}</button>`).join('')}</div>
  <div class="bk-grid">${Array.from({ length: 80 }, (_, i) => `<button type="button" data-i="${i}" class="${S.world[i] ? 'bk-' + S.world[i] : ''}" aria-label="Row ${(i / 10 | 0) + 1}, column ${i % 10 + 1}, ${BK[S.world[i]] || 'empty'}"></button>`).join('')}</div>
  <p class="muted">Tap a space to place a block. Tap the block again to take it back.</p>
  <button type="button" class="btn alt sm" data-look>Block look: ${S.blocky ? 'on' : 'off'}</button>`;
  box.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const { k, i, site } = b.dataset;
    if (site) { bkSite = site; S.world = S.worlds[site] = S.worlds[site] || {}; }
    else if (k) bkPick = k;
    else if (i != null) {
      if (S.world[i]) delete S.world[i];
      else if (have > used) { S.world[i] = bkPick; sfx.click(); }
      else return say('Finish an activity to earn more blocks!', 2600, 'curious');
    } else { S.blocky = S.blocky ? 0 : 1; bkLook(); }
    save(); bkDraw(box);
  };
}
const bkHome = viewHome; viewHome = function () {
  bkHome(); const lq = $('.lq'); if (!lq) return;
  lq.insertAdjacentHTML('afterend', '<section class="card bk"></section>'); bkDraw($('.bk'));
};
bkLook();
