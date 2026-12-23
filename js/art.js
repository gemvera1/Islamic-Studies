/* Islamic Studies hero art. RULES: no Prophet or Companion (faith heroes) is ever drawn as a person: symbolic scenes only.
   Golden-Age scholars get FACELESS imagined characters (parents can switch these off). Colours are hex so the SVG works anywhere. */
const SK = '#e6c6a2', WH = '#fffaf0', GD = '#f0b429';
const wrap = (id, c, inner, label) => `<svg viewBox="0 0 120 120" role="img" aria-label="${label}"><defs><clipPath id="cp-${id}"><circle cx="60" cy="60" r="58"/></clipPath></defs><circle cx="60" cy="60" r="58" fill="${c}" fill-opacity=".16"/><g clip-path="url(#cp-${id})">${inner}</g><circle cx="60" cy="60" r="57" fill="none" stroke="${c}" stroke-width="3"/></svg>`;
const SCENE = {
  muhammad: c => `<g stroke="${GD}" stroke-width="2.5">${[-50, -25, 0, 25, 50].map(a => `<line x1="60" y1="26" x2="${60 + a * .9}" y2="${8 + Math.abs(a) * .2}"/>`).join('')}</g><path d="M34 90Q34 56 60 50Q86 56 86 90Z" fill="${c}"/><rect x="24" y="54" width="9" height="36" fill="${c}"/><rect x="87" y="54" width="9" height="36" fill="${c}"/><path d="M24 54l4.5-10 4.5 10zM87 54l4.5-10 4.5 10z" fill="${GD}"/><path d="M66 22a13 13 0 1 0 0 22a10 10 0 1 1 0-22z" fill="${GD}"/><rect x="20" y="90" width="80" height="6" fill="${c}"/>`,
  ibrahim: c => `<g fill="${GD}">${[[22, 24], [98, 30], [30, 50], [92, 56], [60, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g><path d="M60 98C34 88 44 62 60 36C76 62 86 88 60 98Z" fill="#2aa5a0"/><path d="M60 98C46 90 52 74 60 62C68 74 74 90 60 98Z" fill="#8fe3d6"/><g fill="#f08fb0">${[[36, 98], [84, 98], [48, 104], [72, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/>`).join('')}</g>`,
  ayyub: c => `<path d="M60 20C48 40 48 52 60 52C72 52 72 40 60 20Z" fill="#4aa3df"/><path d="M60 104V74" stroke="${c}" stroke-width="4"/><ellipse cx="48" cy="78" rx="12" ry="6" fill="${c}" transform="rotate(-25 48 78)"/><ellipse cx="72" cy="70" rx="12" ry="6" fill="${c}" transform="rotate(25 72 70)"/><path d="M26 100q17-12 34 0t34 0" fill="none" stroke="#4aa3df" stroke-width="4"/>`,
  khadijah: c => `<polygon points="36,54 50,36 70,36 84,54 60,92" fill="${c}"/><path d="M36 54H84M50 36L60 54L70 36M60 54V92" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none"/><g fill="${GD}"><circle cx="26" cy="34" r="3"/><circle cx="96" cy="40" r="4"/><circle cx="90" cy="86" r="3"/></g><rect x="30" y="100" width="60" height="5" rx="2" fill="${c}"/>`,
  abubakr: c => `<path d="M26 104V66Q26 30 60 30Q94 30 94 66V104Z" fill="#3a3550"/><path d="M42 104V72Q42 50 60 50Q78 50 78 72V104Z" fill="#1d1a2b"/><g stroke="#fff" stroke-opacity=".75" stroke-width="1.2" fill="none"><path d="M60 52V78M44 62L76 70M76 62L44 70"/><circle cx="60" cy="65" r="6"/><circle cx="60" cy="65" r="12"/></g><circle cx="60" cy="18" r="6" fill="${GD}"/>`,
  ali: c => `<path d="M60 18L92 30V60Q92 86 60 104Q28 86 28 60V30Z" fill="${c}"/><path d="M60 30L82 38V60Q82 78 60 92Q38 78 38 60V38Z" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/><circle cx="60" cy="58" r="11" fill="${GD}"/><circle cx="60" cy="58" r="5" fill="${c}"/>`,
  bilal: c => `<g fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"><path d="M76 44q10 9 0 18M84 36q17 17 0 34M44 44q-10 9 0 18M36 36q-17 17 0 34"/></g><rect x="52" y="38" width="16" height="64" fill="${c}"/><rect x="47" y="56" width="26" height="6" fill="${c}"/><path d="M52 38L60 16L68 38Z" fill="${GD}"/><rect x="56" y="72" width="8" height="12" rx="4" fill="#fff" fill-opacity=".7"/>`,
  zayd: c => `<rect x="30" y="34" width="60" height="58" rx="6" fill="#f5ecd2" stroke="${c}" stroke-width="4"/><g stroke="${c}" stroke-width="3" stroke-linecap="round" fill="none"><path d="M40 50q6-6 12 0t12 0t12 0M40 64q6-6 12 0t12 0t12 0M40 78q6-6 12 0t12 0"/></g><path d="M96 24L68 72" stroke="${GD}" stroke-width="5" stroke-linecap="round"/><path d="M68 72l-4 8l9-4z" fill="${c}"/>`,
  asma: c => `<path d="M10 100L50 38L70 68L86 50L112 100Z" fill="${c}" fill-opacity=".8"/><path d="M30 108Q80 98 52 80T60 58" stroke="#fff" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round" fill="none"/><circle cx="62" cy="50" r="8" fill="#8a5a2b"/><path d="M56 46q6-6 12 0" stroke="${GD}" stroke-width="3" fill="none"/><circle cx="94" cy="26" r="6" fill="${GD}"/>`,
  fatimaalfihri: c => `<path d="M16 100V64a13 13 0 0 1 26 0V100M42 100V64a13 13 0 0 1 26 0V100M68 100V64a13 13 0 0 1 26 0V100" fill="none" stroke="${c}" stroke-width="5"/><path d="M16 100H94M30 40Q55 14 80 40Z" fill="${c}"/><circle cx="55" cy="14" r="4" fill="${GD}"/>`,
  khwarizmi: c => `<rect x="22" y="34" width="76" height="52" rx="8" fill="#f5ecd2" stroke="${c}" stroke-width="4"/><text x="60" y="68" text-anchor="middle" font-size="22" font-weight="700" fill="${c}" font-family="sans-serif">x² + 1</text><circle cx="22" cy="60" r="8" fill="${c}"/><circle cx="98" cy="60" r="8" fill="${c}"/>`,
  haytham: c => `<g stroke="${GD}" stroke-width="3" stroke-linecap="round"><path d="M10 34L46 54M10 60H44M10 86L46 66"/></g><ellipse cx="54" cy="60" rx="9" ry="26" fill="#bfe8f5" stroke="${c}" stroke-width="3"/><g stroke="${GD}" stroke-width="3" stroke-linecap="round"><path d="M62 54L108 60M62 66L108 60"/></g><circle cx="108" cy="60" r="4" fill="${c}"/>`,
  jazari: c => `<g fill="${c}">${[...Array(8)].map((_, i) => `<rect x="54" y="20" width="12" height="16" rx="2" transform="rotate(${i * 45} 60 60)"/>`).join('')}<circle cx="60" cy="60" r="28"/></g><circle cx="60" cy="60" r="12" fill="#fff"/><circle cx="60" cy="60" r="5" fill="${GD}"/>`,
  zahrawi: c => `<rect x="38" y="52" width="44" height="46" rx="10" fill="${c}"/><rect x="44" y="40" width="32" height="12" rx="4" fill="#fff" stroke="${c}" stroke-width="3"/><rect x="46" y="64" width="28" height="22" rx="4" fill="#fff" fill-opacity=".8"/><path d="M60 82V68M60 72q-8-4-8-10q8 0 8 10M60 76q8-4 8-10q-8 0-8 10" stroke="#4f9a5b" fill="#4f9a5b" stroke-width="2"/>`,
  ibnsina: c => `<path d="M60 38Q40 30 18 38V92Q40 84 60 92Z" fill="#f5ecd2" stroke="${c}" stroke-width="4" stroke-linejoin="round"/><path d="M60 38Q80 30 102 38V92Q80 84 60 92Z" fill="#fffaf0" stroke="${c}" stroke-width="4" stroke-linejoin="round"/><g stroke="${c}" stroke-width="2.5" stroke-linecap="round"><path d="M28 52Q44 48 52 52M28 62Q44 58 52 62M28 72Q44 68 52 72M68 52Q76 48 92 52M68 62Q76 58 92 62M68 72Q76 68 92 72"/></g>`,
  idrisi: c => `<circle cx="60" cy="60" r="32" fill="#bfe8f5" stroke="${c}" stroke-width="4"/><g fill="none" stroke="${c}" stroke-width="2.5"><ellipse cx="60" cy="60" rx="14" ry="32"/><path d="M28 60H92M32 44H88M32 76H88"/></g><path d="M60 8l5 12h-10z" fill="${GD}"/><path d="M44 52q8-10 16-4q-4 10-14 8z" fill="#4f9a5b"/>`,
  maryam: c => `<circle cx="60" cy="62" r="34" fill="${GD}" stroke="${c}" stroke-width="4"/><circle cx="60" cy="62" r="24" fill="#fffaf0" stroke="${c}" stroke-width="2"/><g stroke="${c}" stroke-width="2">${[...Array(12)].map((_, i) => `<line x1="60" y1="30" x2="60" y2="37" transform="rotate(${i * 30} 60 62)"/>`).join('')}</g><path d="M60 62L78 44" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="62" r="4" fill="${c}"/><circle cx="60" cy="22" r="6" fill="none" stroke="${c}" stroke-width="3"/>`
};
/* faceless character: no eyes, nose or mouth. Headwear shows who they are. */
const WEAR = { fatimaalfihri: 'hijab', maryam: 'hijab', jazari: 'cap', zahrawi: 'cap' };
function figure(c, wear) {
  const body = `<path d="M8 120Q8 78 40 72Q72 78 72 120Z" fill="${c}"/><path d="M28 74Q40 88 52 74" fill="${WH}" fill-opacity=".85"/>`;
  const head = wear === 'hijab'
    ? `<path d="M20 52Q20 24 40 24Q60 24 60 52Q62 76 40 80Q18 76 20 52Z" fill="${c}" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><ellipse cx="40" cy="52" rx="11" ry="14" fill="${SK}"/>`
    : `<ellipse cx="40" cy="50" rx="14" ry="16" fill="${SK}"/>` + (wear === 'cap' ? `<path d="M25 44Q26 26 40 26Q54 26 55 44Q40 38 25 44Z" fill="${WH}" stroke="${c}" stroke-width="2"/>` : `<ellipse cx="40" cy="36" rx="19" ry="12" fill="${WH}" stroke="${c}" stroke-width="2"/><path d="M24 40Q40 48 56 40" fill="none" stroke="${c}" stroke-width="3"/>`);
  return body + head;
}
function heroArt(h) {
  const id = h.id, c = h.color, label = `${heroName(h)}: imagined illustration`;
  const scene = (SCENE[id] || (() => ''))(c);
  if (h.kind === 'faith' || S.noFig) return wrap(id, c, scene, label);
  return wrap(id, c, `<g transform="translate(46 22) scale(.62)">${scene}</g><g transform="translate(-6 10) scale(.88)">${figure(c, WEAR[id])}</g>`, label);
}
const PROPHETS = ['muhammad', 'ibrahim', 'ayyub'];
const CARD = Object.fromEntries(['muhammad', 'ibrahim', 'ayyub', 'khadijah', 'abubakr', 'bilal', 'ali', 'zayd', 'asma', 'khwarizmi', 'fatimaalfihri', 'jazari', 'zahrawi', 'ibnsina', 'haytham', 'idrisi', 'maryam'].map(k => [k, `img/heroes/${k}.jpg`]));
const cardOf = id => ((PROPHETS.includes(id) || !S.noFig) && CARD[id]) || null;
/* put the art in every hero picture slot (.hem), skipping locked "?" cards */
function hidOf(el) {
  const a = el.closest('a.hcard'); if (a) { const m = (a.getAttribute('href') || '').match(/hero\/(\w+)/); return m && m[1]; }
  const d = el.closest('[data-hid]'); if (d) return d.dataset.hid;
  if (el.closest('.herohead') && /^#\/hero\//.test(location.hash)) return location.hash.slice(7);
  return null;
}
function enhanceArt() { $$('.hem:not([data-art])').forEach(el => { if (el.closest('.locked')) return; const id = hidOf(el), h = id && heroById(id); if (!h || !SCENE[id] || !el.textContent.trim() || el.textContent.trim() === '❓') return; el.dataset.art = 1; const img = cardOf(id), nm = esc(heroName(h));
    if (img && el.closest('a.hcard')) el.innerHTML = `<img class="hcardimg${PROPHETS.includes(id) ? ' tall' : ''}" src="${img}" alt="${nm}: imagined illustration" loading="lazy">`;
    else if (img) el.innerHTML = `<span class="avimg" role="img" aria-label="${nm}" style="background-image:url(${img})"></span>`;
    else el.innerHTML = heroArt(h); }); }
new MutationObserver(enhanceArt).observe($('#app') || document.body, { childList: true, subtree: true });
const _vh4 = viewHero;
viewHero = function (id) {
  _vh4(id); const h = heroById(id), hd = $('.herohead'); if (!h || !hd || !$('#mt') || $('.artnote')) return;
  const img = cardOf(id), note = PROPHETS.includes(id) ? 'The Prophets ﷺ are never drawn as people, so this shows a symbol of their story.' : h.kind === 'faith' ? 'The Companions رضي الله عنهم are shown without a face. Nobody knows exactly how they looked.' : 'Nobody knows exactly how they looked. This is an imagined picture of what they were known for.';
  hd.insertAdjacentHTML('afterend', `${img ? `<section class="card center heroimg"><img src="${img}" alt="${esc(heroName(h))}: imagined illustration"></section>` : ''}<p class="muted artnote">🎨 An imagined picture. ${note}</p>`);
};
