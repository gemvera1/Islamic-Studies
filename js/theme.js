/* Look & feel menu: 11 colour themes, accent colour, text size. */
const THEMES = [['light', '☀️ Light', '#f3f7f5'], ['cream', '📜 Cream (paper)', '#f6efe0'], ['mint', '🌿 Mint', '#e4f2ea'], ['ocean', '🌊 Ocean (blue)', '#e6f1fb'], ['rose', '🌸 Rose (pink)', '#fdeef0'], ['lavender', '💜 Lavender', '#efeafb'],
  ['dusk', '🌆 Dusk (dark blue)', '#1c2438'], ['forest', '🌲 Forest (dark green)', '#0f1f18'], ['sunset', '🌇 Sunset (dark warm)', '#2a1620'], ['midnight', '🌙 Midnight (darkest)', '#0a0d14'], ['contrast', '◼️ High contrast', '#000000']];
function applyTheme(t) {
  const d = document.documentElement;
  if (t === 'light') d.removeAttribute('data-theme'); else d.setAttribute('data-theme', t);
  try { localStorage.setItem('noorquest_theme', t); } catch (e) {}
  applyAccent();
}
function bumpFs(d) { S.fs = Math.min(FS.length - 1, Math.max(0, (S.fs == null ? 2 : S.fs) + d)); save(); applyFs(); say(`Text size: ${FS_NAMES[S.fs]}`, 1500); const sl = $('#fsr'); if (sl) sl.value = S.fs; }
document.addEventListener('DOMContentLoaded', () => {
  const btn = $('#themeBtn'), menu = $('#themeMenu'), cur = () => document.documentElement.getAttribute('data-theme') || 'light';
  const draw = () => {
    menu.innerHTML = `<h4>Theme</h4>` + THEMES.map(([id, name, c]) => `<button type="button" role="menuitemradio" aria-checked="${id === cur()}" data-t="${id}" class="${id === cur() ? 'on' : ''}"><span class="sw" style="background:${c}"></span>${name}${id === cur() ? ' ✓' : ''}</button>`).join('')
      + `<h4>Accent colour</h4><div class="accents">${ACCENTS.map(([c, n]) => `<button type="button" class="ac ${S.accent === c ? 'on' : ''}" data-c="${c}" title="${n}" aria-label="${n}" style="background:${c || 'conic-gradient(#0e9a74,#1b72c4,#c2355f,#d98200,#6a47cf,#0e9a74)'}"></button>`).join('')}</div>`
      + `<h4>Text size: <span id="fsn">${FS_NAMES[S.fs]}</span></h4><div class="fsrow">A <input id="fsr" type="range" min="0" max="${FS.length - 1}" value="${S.fs}" aria-label="Text size"> <span style="font-size:1.3em">A</span></div>`;
    $$('button[data-t]', menu).forEach(b => b.onclick = () => { applyTheme(b.dataset.t); draw(); });
    $$('button.ac', menu).forEach(b => b.onclick = () => { S.accent = b.dataset.c; save(); applyAccent(); draw(); });
    $('#fsr').oninput = e => { S.fs = +e.target.value; save(); applyFs(); $('#fsn').textContent = FS_NAMES[S.fs]; };
  };
  btn.onclick = e => { e.stopPropagation(); const open = menu.classList.toggle('hidden') === false; btn.setAttribute('aria-expanded', open); if (open) draw(); };
  document.addEventListener('click', e => { if (!menu.contains(e.target) && e.target !== btn) { menu.classList.add('hidden'); btn.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') menu.classList.add('hidden'); });
  $('#fsUp').onclick = () => bumpFs(1); $('#fsDown').onclick = () => bumpFs(-1);
  applyAccent();
});
