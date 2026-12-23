/* Home: a centred header (greeting, three lanterns, one button), a feelings strip, then favourites. */
(() => {
const isHome = () => ['', '#', '#/'].includes(location.hash);
function header(hero, lq) {
  $$('.lp-next,.lp-status', hero).forEach(e => e.remove());
  const row = $('.row', hero), text = $('.hero-text', hero);
  const start = $('#app > p.center > a.btn.big');
  if (start) { const p = start.parentElement; row.append(start); p.remove(); }
  const intro = $('a[href^="#/start"]', row);
  [...row.children].forEach(c => c.classList.toggle('lp-off', c !== intro));
  if (!text.contains(lq)) row.before(lq);
  const steps = $$('.lq-steps button', lq), i = steps.findIndex(b => !b.classList.contains('on'));
  steps.forEach((b, n) => b.classList.toggle('now', n === i));
  if (intro) { intro.className = 'lp-intro'; intro.classList.toggle('lp-off', i !== 0 || !!S.start[intro.getAttribute('href').split('/')[2]]); }
  const lit = steps.filter(b => b.classList.contains('on')).length;
  row.insertAdjacentHTML('beforebegin', `<p class="lp-status">${i < 0 ? 'All three lit. Alhamdulillah!' : lit + ' of 3 lanterns lit'}</p>`);
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'lp-next';
  b.textContent = i < 0 ? '🎮 Play games' : ['📖 Start my lesson', '🌱 Answer a question', '❤️ I helped someone'][i];
  b.onclick = () => { if (i < 0) location.hash = '#/lab'; else steps[i].click(); };
  row.prepend(b);
}
/* The strip mirrors the card's own feeling buttons, so the card keeps doing the work. */
function feelings(hero, lq) {
  $('#app .lp-feel')?.remove();
  const src = $('.lq-feel', lq); if (!src) return;
  const box = document.createElement('section'); box.className = 'lp-feel';
  box.innerHTML = src.innerHTML;
  const note = $('[aria-live]', lq); if (note && note.innerHTML) box.append(note.cloneNode(true));
  box.onclick = e => { const b = e.target.closest('[data-feel]'); if (b) $(`[data-feel="${b.dataset.feel}"]`, lq).click(); };
  hero.after(box);
}
function arrange() {
  document.body.classList.toggle('lp', isHome());
  const hero = $('#app .hero'), lq = $('#app .lq'); if (!isHome() || !hero || !lq) return;
  header(hero, lq);
  feelings(hero, lq);
  $$('.doors2 a', document).forEach(a => {
    const k = a.getAttribute('href').slice(2), img = $('img', a);
    if (['quran', 'salat', 'duas'].includes(k) && img) img.src = `img/menu/${k}.webp`;
  });
  $('#app .lp-feel').after(...['.doors2', '.lq-deeds', '.hm', '.bk', '.lq-ask', '.more'].map(s => $('#app ' + s)).filter(Boolean));
}
const home = viewHome; viewHome = function () { home(); arrange(); };
const mount = lqMount; lqMount = function () { mount(); arrange(); };
const later = () => setTimeout(arrange, 150);
addEventListener('hashchange', later); addEventListener('DOMContentLoaded', later); later();
document.addEventListener('click', e => {
  const b = e.target.closest('#buddy'); if (!b) return;
  b.classList.add('open'); clearTimeout(b.lpT); b.lpT = setTimeout(() => b.classList.remove('open'), 5000);
});
})();
