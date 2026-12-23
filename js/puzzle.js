/* Noor City puzzle: every Big Idea and lesson you finish snaps one more piece of the city into place. */
const PZ = { cols: 8, rows: 5, W: 1600, H: 900 };
const PZ_STAGES = ['Foundations', 'Streets & shops', 'The dome rises', 'The mosque stands', 'Lights come on', 'The square is ready', 'Noor City celebrates!'];
const pzRand = seed => () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
const PZ_ORDER = (() => { const n = PZ.cols * PZ.rows, a = [...Array(n).keys()], r = pzRand(11); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
const PZ_TABS = (() => { const r = pzRand(5), h = [], v = []; for (let y = 0; y < PZ.rows; y++) { h.push([]); v.push([]); for (let x = 0; x < PZ.cols; x++) { h[y].push(r() < .5 ? 1 : -1); v[y].push(r() < .5 ? 1 : -1); } } return { h, v }; })();
function pzEdge(x0, y0, x1, y1, dir) {
  if (!dir) return `L${x1} ${y1}`;
  const dx = x1 - x0, dy = y1 - y0, nx = dy * dir, ny = -dx * dir, P = (t, u) => `${(x0 + dx * t + nx * u).toFixed(1)} ${(y0 + dy * t + ny * u).toFixed(1)}`;
  return `L${P(.36, 0)} C${P(.36, .04)} ${P(.3, .14)} ${P(.35, .2)} C${P(.4, .27)} ${P(.6, .27)} ${P(.65, .2)} C${P(.7, .14)} ${P(.64, .04)} ${P(.64, 0)} L${x1} ${y1}`;
}
function pzPath(r, c) {
  const w = PZ.W / PZ.cols, h = PZ.H / PZ.rows, x0 = c * w, y0 = r * h, x1 = x0 + w, y1 = y0 + h, T = PZ_TABS;
  const top = r > 0 ? -T.v[r - 1][c] : 0, right = c < PZ.cols - 1 ? T.h[r][c] : 0, bottom = r < PZ.rows - 1 ? T.v[r][c] : 0, left = c > 0 ? -T.h[r][c - 1] : 0;
  return `M${x0} ${y0} ${pzEdge(x0, y0, x1, y0, top)} ${pzEdge(x1, y0, x1, y1, right)} ${pzEdge(x1, y1, x0, y1, bottom)} ${pzEdge(x0, y1, x0, y0, left)} Z`;
}
function cityPuzzleHtml(ideas, lessons) {
  const N = PZ.cols * PZ.rows, goal = 26 + 23, units = ideas + lessons, m = Math.min(N, Math.round(units / goal * N));
  const prev = Math.min(S.cityPcs === undefined ? 0 : S.cityPcs, m), open = new Set(PZ_ORDER.slice(0, m)), fresh = PZ_ORDER.slice(prev, m), next = PZ_ORDER[m];
  S.cityPcs = m; save();
  let defs = '', body = '';
  for (let k = 0; k < N; k++) {
    const r = Math.floor(k / PZ.cols), c = k % PZ.cols, d = pzPath(r, c);
    if (open.has(k)) { const fi = fresh.indexOf(k); defs += `<clipPath id="pc${k}"><path d="${d}"/></clipPath>`; body += `<g class="pc ${fi >= 0 ? 'new' : ''}" style="--d:${Math.max(0, fi) * .18}s"><g clip-path="url(#pc${k})"><image href="img/brand/city-puzzle.webp" x="0" y="0" width="${PZ.W}" height="${PZ.H}" preserveAspectRatio="xMidYMid slice"/></g><path d="${d}" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="2"/></g>`; }
    else body += `<path d="${d}" class="pzl ${k === next ? 'next' : ''}"/>`;
  }
  const need = Math.max(1, Math.ceil((m + .5) / N * goal - 1e-9) - units), done = m === N;
  const msg = done ? '🌟 <b>Your Noor City is complete!</b> MashaAllah. Every light is on.' : `Finish <b>${need}</b> more Big Idea${need > 1 ? 's' : ''} or lesson${need > 1 ? 's' : ''} to snap in the next piece.`;
  return `<div class="pzwrap ${done ? 'done' : ''}"><svg viewBox="0 0 ${PZ.W} ${PZ.H}" class="pz" role="img" aria-label="Noor City puzzle: ${m} of ${N} pieces built"><defs>${defs}</defs><rect width="${PZ.W}" height="${PZ.H}" fill="#0a1a23"/>${body}</svg>${done ? '<div class="pzlights"></div>' + Array.from({ length: 12 }, (_, i) => `<i class="spk" style="--x:${(i * 41 + 6) % 94}%;--d:${(i % 6) * .5}s" aria-hidden="true">✨</i>`).join('') : ''}${pzStages(m / N)}<div class="pzbar"><div class="pzcount"><b>${m}</b>/${N} pieces built</div><div class="progress"><i style="width:${m / N * 100}%"></i></div><p>${msg}</p></div></div>`;
}

function pzStages(p) {
  const cur = p >= 1 ? 7 : 1 + Math.floor(p * 6);
  return `<div class="pzst" role="list" aria-label="Building stages">${PZ_STAGES.map((n, i) => { const on = i + 1 <= cur; return `<button type="button" role="listitem" class="pzs ${on ? 'on' : ''} ${i + 1 === cur ? 'cur' : ''}" data-st="${i + 1}" ${on ? '' : 'aria-disabled="true"'}><img src="img/cityst/${i + 1}.webp" alt="" loading="lazy" width="160" height="90"><small>${i + 1}. ${n}</small></button>`; }).join('')}</div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('.pzs[data-st]'); if (!b) return; const i = +b.dataset.st;
  if (!b.classList.contains('on')) return say('Keep learning to reach stage ' + i + '!', 2400, 'curious');
  const el = lbShell('citylb', `<div class="lbimg"><img src="img/cityst/${i}.webp" alt="${PZ_STAGES[i - 1]}"><div class="lbglow"></div></div><h2>Stage ${i}: ${PZ_STAGES[i - 1]}</h2><p class="muted">Your Noor City is growing with every lesson and Big Idea.</p>`, PZ_STAGES[i - 1]);
  sfx.click(); if (i === 7) confetti(60);
  const open = () => [...document.querySelectorAll('.pzs.on[data-st]')].map(x => +x.dataset.st), list = open(), box = el.querySelector('.lbimg');
  let at = list.indexOf(i);
  const go = d => { at = (at + d + list.length) % list.length; const n = list[at], img = box.querySelector('img'); img.src = `img/cityst/${n}.webp`; img.alt = PZ_STAGES[n - 1]; el.querySelector('h2').textContent = `Stage ${n}: ${PZ_STAGES[n - 1]}`; };
  if (list.length > 1) [[-1, '‹', 'Previous stage'], [1, '›', 'Next stage']].forEach(([d, t, l]) => { const n = document.createElement('button'); n.type = 'button'; n.className = 'stnav ' + (d < 0 ? 'prev' : 'next2'); n.textContent = t; n.setAttribute('aria-label', l); n.onclick = ev => { ev.stopPropagation(); go(d); }; box.append(n); });
  el.tabIndex = -1; el.focus(); el.onkeydown = ev => { if (ev.key === 'ArrowLeft') go(-1); if (ev.key === 'ArrowRight') go(1); };
});
