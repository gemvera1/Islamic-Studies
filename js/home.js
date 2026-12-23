/* Home order: today's mission first, then the things he wants, unlocked by it. */
const hmHome = viewHome; viewHome = function () {
  hmHome();
  const lq = $('.lq'), bk = $('.bk'), more = $('.more'); if (!lq || !more) return;
  const done = $$('.lq-steps .on').length, open = done >= 3, n = nextBadge();
  lq.insertAdjacentHTML('afterend', `<section class="hm" aria-label="What you can win">
    <a href="#/me">${n ? `<img src="${badgeSrc(n[0][0])}" alt=""><b>Next badge: ${esc(n[0][2])}</b><small>${n[1][0]} of ${n[1][1]}</small>` : '<span>🏆</span><b>My badges</b>'}</a>
    <button type="button" data-build ${open ? '' : 'disabled'}><span>${open ? '🧱' : '🔒'}</span><b>Block building</b><small>${open ? '3 new choices today' : `Light ${3 - done} more lantern${done === 2 ? '' : 's'}`}</small></button>
    <a href="#/heroes"><span>🦸</span><b>Heroes</b><small>Meet and collect them</small></a></section>`);
  const bc = $('.bcase'); if (bc) more.append(bc);
  if (bk) { bk.hidden = true; $('[data-build]').onclick = () => { bk.hidden = !bk.hidden; if (!bk.hidden) bk.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); }; $('.hm').after(bk); }
};
const hmMount = lqMount; let hmLit = -1;
lqMount = function () { hmMount(); const n = $$('.lq-steps .on').length, changed = hmLit >= 0 && n !== hmLit && $('.hm'); hmLit = n; if (changed) viewHome(); };

/* Picture menus for every tab. Each picture: [file, focus point, zoom]. Learn is also grouped. */
const PMP = {
  salat: ['scenes/pray-qiyam', '50% 18%'], namaz: ['extra/6', '50% 60%'], duas: ['scenes/eating', '50% 45%'], rights: ['extra/53'], pillars: ['scenes/pillars'],
  quran: ['extra/49', '50% 58%'], hifz: ['banners/ch1', '80% 50%'], surahs: ['banners/ch2', '75% 50%'],
  journey: ['lab/hijrah-map'], ideas: ['extra/3', '50% 50%', 1, 'contain'], watch: ['extra/89'], visuals: ['extra/100'], glossary: ['extra/18'],
  lab: ['extra/42', '50% 45%'], rewards: ['ui/chest-open'], garden: ['extra/30'],
  heroes: ['heroes/ibnsina.jpg', '50% 30%'], character: ['scenes/hamdaan', '50% 18%'], city: ['city/mosque'],
  me: ['extra/10', '50% 50%', 1, 'contain'], parent: ['extra/81'] };
const PMG = [['Pray, practise and Quran', ['salat', 'namaz', 'duas', 'rights', 'pillars', 'quran', 'hifz', 'surahs']], ['Explore', ['journey', 'ideas', 'watch', 'visuals', 'glossary']]];
const pmOpen = navOpen; navOpen = function (g) {
  pmOpen(g);
  const s = $('#sheet'), grid = s && s.querySelector('.sgrid'); if (!grid) return;
  grid.classList.add('pm');
  const tiles = [...grid.children], key = a => a.getAttribute('href').slice(2);
  tiles.forEach(a => {
    if (PMP[key(a)]) a.querySelector('.si').innerHTML = `<img src="img/menu/${key(a)}.webp" width="480" height="360" alt="">`;
  });
  if (g !== 'learn') return;
  PMG.forEach(([title, keys]) => {
    const box = document.createElement('div'); box.className = 'sgrid pm';
    keys.forEach(k => { const t = tiles.find(a => key(a) === k); if (t) box.append(t); });
    if (box.children.length) { grid.before(Object.assign(document.createElement('h3'), { textContent: title })); grid.before(box); }
  });
  if (!grid.children.length) grid.remove();
};
