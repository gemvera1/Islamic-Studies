/* Surah recitation: verse-by-verse audio from EveryAyah.com (needs internet). Arabic text comes from the lessons. */
const RECITERS = [['Alafasy_128kbps', 'Mishary Alafasy'], ['Husary_128kbps', 'Mahmoud Khalil Al-Husary (slow, clear)'], ['Abdul_Basit_Murattal_192kbps', 'Abdul Basit (Murattal)'], ['Minshawy_Murattal_128kbps', 'Al-Minshawi (Murattal)']];
const ayahUrl = (rec, s, a) => `https://everyayah.com/data/${rec}/${String(s).padStart(3, '0')}${String(a).padStart(3, '0')}.mp3`;
// [surah no., English name, Arabic name, verses, heading pattern in the lessons (null = audio only), note]
const SURAH_LIST = [
  [1, 'Al-Fatihah', 'الفاتحة', 7, /Surah Al-Fatihah/, 'Lesson 1(c)'], [108, 'Al-Kawthar', 'الكوثر', 3, /Al-Kawthar/, 'Makki · lesson 1(b)'],
  [110, 'An-Nasr', 'النصر', 3, /An-Nasr/, 'Madani · lesson 1(b)'], [111, 'Al-Masad (Al-Lahab)', 'المسد', 5, /Al-Masad/, 'Makki · lesson 1(b)'],
  [109, 'Al-Kafirun', 'الكافرون', 6, /Al-Kafirun/, 'Makki · lesson 2(a)(1)'], [112, 'Al-Ikhlas', 'الإخلاص', 4, null, 'Makki · listen & repeat'],
  [113, 'Al-Falaq', 'الفلق', 5, null, 'Makki · listen & repeat'], [114, 'An-Nas', 'الناس', 6, null, 'Makki · listen & repeat'],
];
function surahData(n) {
  const e = SURAH_LIST.find(x => x[0] === n); if (!e) return null;
  const d = { n, name: e[1], ar: e[2], count: e[3], note: e[5], segs: null, tr: '' };
  if (e[4]) for (const code in NQ.LC) for (const [h, lines] of NQ.LC[code]) if (e[4].test(h) && lines[0] && lines[0].startsWith('AR:')) {
    const segs = lines[0].slice(3).split('۝').map(x => x.trim()).filter(Boolean);
    d.bism = n !== 1 && /^بِسْمِ/.test(segs[0]); d.segs = d.bism ? segs.slice(1) : segs; d.tr = (lines[1] || '').replace(/^TR:/, '');
    return d;
  }
  return d;
}
const surahFor = head => { const e = SURAH_LIST.find(x => x[4] && x[4].test(head)); return e ? e[0] : null; };

function viewSurahs() {
  pageShell(`${crumbs([['Home', '#/'], ['Surahs']])}<h1>🎧 Surahs with recitation</h1><p class="muted">Listen to a Qari verse by verse, repeat after them, then hide the text to test your memory. Needs an internet connection for the audio.</p>
  <section class="quick big">${SURAH_LIST.map(s => `<a class="tile" href="#/surah/${s[0]}"><span class="arname" lang="ar">${s[2]}</span><b>${s[1]}</b><small>${s[3]} verses · ${s[5]}</small></a>`).join('')}</section>`);
}

function viewSurah(n) {
  n = +n; const d = surahData(n); if (!d) return go('#/surahs');
  const rec0 = RECITERS.some(r => r[0] === S.qari) ? S.qari : RECITERS[0][0];
  const total = d.count; let cur = -1, mode = 'one', playing = false, rep = 1, repLeft = 1, hide = false;
  const audio = new Audio(); audio.preload = 'auto'; let seq = [], seqI = 0;
  pageShell(`${crumbs([['Home', '#/'], ['Surahs', '#/surahs'], [esc(d.name)]])}
  <section class="card pattern chhead"><div class="arname big" lang="ar">${d.ar}</div><div><h1>Surah ${esc(d.name)}</h1><p class="muted">${d.count} verses · ${esc(d.note)}</p></div></section>
  <section class="card player"><div class="row"><button class="btn" id="pa">▶ Play whole Surah</button><button class="btn alt" id="ps" disabled>⏹ Stop</button></div>
  <div class="row"><label class="lbl">Qari <select id="rec">${RECITERS.map(r => `<option value="${r[0]}" ${r[0] === rec0 ? 'selected' : ''}>${r[1]}</option>`).join('')}</select></label>
  <label class="lbl">Repeat each verse <select id="rep"><option value="1">1×</option><option value="3">3×</option><option value="5">5×</option></select></label>
  <label class="lbl">Speed <select id="spd"><option value="1">Normal</option><option value=".8">Slow</option><option value=".65">Slower</option></select></label></div>
  <div class="row">${d.segs ? '<button class="btn alt sm" id="hd">🙈 Hide text (memorise)</button><button class="btn alt sm" id="tr">🇬🇧 Show translation</button>' : ''}</div><p class="fb" id="st" aria-live="polite">Tap a verse to hear it, or play the whole Surah.</p></section>
  ${d.tr ? `<div class="card hidden" id="trbox" dir="auto"><b>Translation</b><p>${esc(d.tr)}</p></div>` : ''}
  <section class="card ayahs" id="ay">${d.bism ? `<div class="ayah bism" data-i="-1"><p class="ar" lang="ar" dir="rtl">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ</p></div>` : ''}
  ${Array.from({ length: total }, (_, i) => `<button class="ayah" data-i="${i}" aria-label="Play verse ${i + 1}"><span class="vn">${i + 1}</span>${d.segs ? `<span class="ar" lang="ar" dir="rtl">${esc(d.segs[i] || '')}</span>` : `<span class="muted">Verse ${i + 1} — tap to listen &amp; repeat</span>`}</button>`).join('')}</section>`);
  if (typeof SURAH_VID !== 'undefined' && SURAH_VID[n]) { const w = document.createElement('section'); w.innerHTML = `<h2 class="sec">🎬 Watch &amp; learn this Surah</h2><div class="vids">${SURAH_VID[n].map((id, k) => vidCard(id, `Surah ${d.name} video ${k + 1}`)).join('')}</div>`; app().appendChild(w); bindVids(w); }
  const st = t => { $('#st').textContent = t; };
  const rec = () => $('#rec').value, ay = i => (n === 1 ? i + 1 : i + 1); // verse numbers equal index+1 once bismillah is removed
  const urlFor = i => i === -1 ? ayahUrl(rec(), 1, 1) : ayahUrl(rec(), n, n === 1 ? i + 1 : i + 1);
  const mark = i => $$('.ayah', app()).forEach(b => b.classList.toggle('now', +b.dataset.i === i));
  const stop = (msg) => { audio.pause(); playing = false; mark(-99); $('#ps').disabled = true; $('#pa').textContent = '▶ Play whole Surah'; if (msg) st(msg); };
  const playSeq = () => {
    if (seqI >= seq.length) { const full = mode === 'all'; stop(full ? 'MashaAllah! You listened to the whole Surah.' : 'Done.'); if (full) { addXp(8, `Listened to Surah ${d.name}`, 'listen:' + n); cheer('MashaAllah!'); } return; }
    cur = seq[seqI]; mark(cur); const b = $(`.ayah[data-i="${cur}"]`); if (b) { b.classList.add('revealed'); b.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    audio.src = urlFor(cur); audio.playbackRate = +$('#spd').value; playing = true; $('#ps').disabled = false;
    st(cur === -1 ? 'Bismillah…' : `Verse ${cur + 1} of ${total}${rep > 1 ? ` · repeat ${rep - repLeft + 1}/${rep}` : ''}`);
    audio.play().catch(() => stop('Could not play the audio. Check your internet connection and try again.'));
  };
  audio.onended = () => { if (repLeft > 1) { repLeft--; return playSeq(); } repLeft = rep; seqI++; playSeq(); };
  audio.onerror = () => stop('Could not load the recitation. Check your internet connection and try again.');
  const start = (list, m) => { audio.pause(); mode = m; seq = list; seqI = 0; rep = +$('#rep').value; repLeft = rep; S.qari = rec(); save(); playSeq(); };
  $('#pa').onclick = () => { if (playing) return stop('Paused.'); start([...(d.bism || n === 1 ? [] : []), ...(d.bism ? [-1] : []), ...Array.from({ length: total }, (_, i) => i)], 'all'); $('#pa').textContent = '⏸ Pause'; };
  $('#ps').onclick = () => stop('Stopped.');
  $$('.ayah', app()).forEach(b => b.onclick = () => { sfx.click(); const i = +b.dataset.i; start([i], 'one'); });
  $('#spd').onchange = () => { audio.playbackRate = +$('#spd').value; };
  if ($('#hd')) $('#hd').onclick = () => { hide = !hide; $('#ay').classList.toggle('hide-text', hide); $$('.ayah', app()).forEach(b => b.classList.remove('revealed')); $('#hd').textContent = hide ? '👁 Show text' : '🙈 Hide text (memorise)'; st(hide ? 'Say each verse from memory, then tap it to hear and check.' : 'Text is visible again.'); };
  if ($('#tr')) $('#tr').onclick = () => { const t = $('#trbox').classList.toggle('hidden'); $('#tr').textContent = t ? '🇬🇧 Show translation' : '🇬🇧 Hide translation'; };
  window.__surahAudio = audio;
  const prev = location.hash; addEventListener('hashchange', function once() { audio.pause(); removeEventListener('hashchange', once); });
}
