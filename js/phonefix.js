/* Phone usability: one start button, shorter Watch page. */
(() => {
  const main = () => [...document.querySelectorAll('#app button, #app a')].find(e => /Start my lesson|میرا سبق شروع/.test(e.textContent));
  const link = () => document.querySelector('#app a[href^="#/start/"]');
  addEventListener('click', e => {
    const m = main(), l = link();
    if (m && l && m.contains(e.target)) { e.preventDefault(); e.stopImmediatePropagation(); location.hash = l.getAttribute('href'); }
  }, true);
  function apply() {
    const l = link(); if (l && main()) l.style.display = 'none';
    if (!location.hash.startsWith('#/watch') || !matchMedia('(max-width:700px)').matches) return;
    document.querySelectorAll('#app > h2.sec').forEach((h, i) => {
      const d = document.createElement('details'), s = document.createElement('summary'); d.className = 'more'; d.open = i === 0;
      s.textContent = h.textContent; d.append(s);
      for (let n = h.nextElementSibling; n && !n.matches('h2'); ) { const next = n.nextElementSibling; d.append(n); n = next; }
      h.replaceWith(d);
    });
  }
  let t; new MutationObserver(() => { clearTimeout(t); t = setTimeout(apply, 80); }).observe(document.getElementById('app'), { childList: true, subtree: true });
  apply();
})();
