/* Shorter pages, one Quran entry, clearer names, focus during lessons, phone-first Today. */
const tdPhone = () => matchMedia('(max-width:700px)').matches;
function tdFold(heads) {
  heads.forEach((h, i) => {
    const d = document.createElement('details'), s = document.createElement('summary'); d.className = 'more'; d.open = i === 0;
    s.textContent = h.textContent; d.append(s); let n = h.nextElementSibling;
    while (n && !n.matches('h2,h3,details')) { const next = n.nextElementSibling; d.append(n); n = next; }
    h.replaceWith(d);
  });
}
const tdOpen = navOpen; navOpen = function (g) {
  tdOpen(g); const s = $('#sheet'); if (g !== 'learn' || !s) return;
  ['#/hifz', '#/surahs'].forEach(h => s.querySelector(`a[href="${h}"]`)?.remove());
  [['#/quran', 'Quran'], ['#/journey', 'Lesson path'], ['#/namaz', 'Salah journey']].forEach(([h, t]) => { const b = s.querySelector(`a[href="${h}"] b`); if (b) b.textContent = t; });
};
function tdPage() {
  const k = location.hash.slice(2).split('/')[0], app = $('#app');
  document.body.classList.toggle('focus', ['lesson', 'ch', 'idea', 'start', 'lab'].includes(k));
  if (k === 'watch') tdFold($$('#app > h3'));
  if (k === 'ideas') tdFold($$('#app > h2.sec'));
  if (k === 'city' || k === 'me') $$(k === 'city' ? '#app > .districts' : '#app > .badges').forEach((el, i) => { const d = document.createElement('details'); d.className = 'more'; d.innerHTML = `<summary>${k === 'me' ? '🏆 All badges' : i ? '🕌 Landmarks' : '🏙️ Districts'}</summary>`; el.before(d); d.append(el); });
  if (k === 'quran' && !$('.td-q')) app.insertAdjacentHTML('afterbegin', '<p class="center td-q"><a class="btn alt" href="#/hifz">Memorise</a> <a class="btn alt" href="#/surahs">Listen to Surahs</a></p>');
  if (!k) {
    const more = $('.more');
    if (more && tdPhone()) $$('.lq-deeds, .lq-ask').forEach(e => more.append(e));
    if ($$('.lq-steps .on').length === 3) $('.lq').insertAdjacentHTML('beforeend', '<p><b>Say Alhamdulillah. See you tomorrow!</b></p>');
    else if (LESSONS.every(l => lessonDone(l.code))) $('.lq').insertAdjacentHTML('beforeend', `<p>Today’s mission: revisit “${esc(LESSONS[Math.floor(Date.now() / 864e5) % LESSONS.length].title)}” and teach it to Mommy.</p>`);
  }
}
addEventListener('hashchange', () => setTimeout(tdPage, 30));
document.addEventListener('DOMContentLoaded', () => { setTimeout(tdPage, 80); const t = $('#tabs [data-g=home] .tl'); if (t) t.textContent = 'Today'; });
