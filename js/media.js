/* Islamic Studies media: YouTube videos (tap-to-play), Watch hub, lesson "Watch & See" tab, your own video links */
/* NOTE: video ids were found through web search and not watched by the builder: a parent/teacher should preview them. */
const SURAH_VID = { 1: ['aOUOmD5ZXqc', 'Xcfw4oRmQFQ', '_VE28i6geNA'], 108: ['gqvEyr6ENO0', 'Cerv7P6gFIM'], 110: ['qkFRz5SCURo', 'SPAVhho3QNQ', 'Whmi80k0de4'], 112: ['najMSt9vN3c', '0S65WQv8OHE'], 114: ['Y6SSdKEAo1Y'] };
const VID_FOR = {
  '1(a)': [['Surah Al-Fatihah', SURAH_VID[1][0]], ['Surah Al-Kawthar', SURAH_VID[108][0]], ['Surah An-Nasr', SURAH_VID[110][0]]],
  '1(b)': [['Surah Al-Ikhlas', SURAH_VID[112][0]], ['Surah An-Nas', SURAH_VID[114][0]], ['Surah Al-Kawthar', SURAH_VID[108][1]]],
  '1(c)': [['Surah Al-Fatihah (2)', SURAH_VID[1][1]], ['Surah An-Nasr (2)', SURAH_VID[110][1]], ['Surah Al-Ikhlas (2)', SURAH_VID[112][1]]],
  '1(f)': [['Asma-ul-Husna 1', 'JQ0epGntwzs'], ['Asma-ul-Husna 2', '4zseUfwHsRQ'], ['Asma-ul-Husna 3', 'r94EZPmNnvI']],
  '2(b)(1)': [['Five Pillars of Islam 1', 'nwoZA3cLoes'], ['Five Pillars of Islam 2', 'hxKmMacJtd4'], ['Five Pillars of Islam 3', '0MgOLmhbzUE']],
  '2(b)(2)': [['Bilal and the Adhan 1', 't_B3IB-DRpY'], ['Bilal and the Adhan 2', '-1QPt5XSAwY']],
  '2(b)(3)': [['How to make Wudu 1', 'LZWe0Xh-Hfc'], ['How to make Wudu 2', '5fgJ-YNUJoI'], ['How to make Wudu 3', 'RpHdTNj2VC4']],
  '2(b)(4)': [['How to pray 1', 'GZdmj9aoJQ8'], ['How to pray 2', '7FVCVAQRWbk'], ['How to pray 3', 'eR8FIOUBJZ4']],
  '3(1)': [['Cave of Hira', 'nT-0H1syueQ'], ['The Black Stone 1', '_5Wy63qnClQ'], ['The Black Stone 2', 'wQnwGo05JG8'], ['The Hijrah 1', 'JNG4__l7Qus'], ['The Hijrah 2', 'eOYW4vKaKpc']],
  '3(2)': [['Al-Amin: The Trustworthy', 'vq1x0GSwFI0'], ['The Black Stone 3', '4UxHAw087y0']],
  '4(2)': [['Backbiting (Urdu/Hindi cartoon)', 'GuYQeNzJzFI'], ['Salam and manners 1', 'XLibkyCXd-4'], ['Salam and manners 2', 'p4QaNPANiYM'], ['Salam and manners 3', 'wLlmBFJBzxs']],
  '6(1)': [['Prophet Ibrahim 1', 'bGq6N7NpA1k'], ['Prophet Ibrahim 2', 'JsGDqg4VEv0'], ['Prophet Ibrahim 3', 'BuDzZLxLdC8'], ['Prophet Ibrahim 4', 'Pe6PmQ5MIEA']],
  '6(2)': [['Abu Bakr 1', '-rxl6wUtUeM'], ['Abu Bakr 2', '5p_ddY369rw'], ['Abu Bakr 3', 'XkSsmuT3nxk']],
};
const SEARCH_FOR = { '2(a)(1)': ['Tawheed for kids islam cartoon', 'What is shirk for kids'], '2(a)(2)': ['Prophets of Islam for kids', 'Who is Prophet Muhammad for kids'], '2(b)(1)': ['Kalima Shahadah for kids'], '2(b)(5)': ['Qiblah and Kaaba for kids', 'Mosque manners for kids'], '3(3)': ['Prophet Muhammad Taif patience story for kids'], '4(1)': ['Truthfulness in Islam story for kids'], '5(1)': ['Rights of parents and neighbours in Islam for kids'], '1(d)': ['40 hadith for kids'], '1(e)': ['Daily duas for kids'], '7(1)': ['Honesty in Islam story for kids'], '7(2)': ['Islamic brotherhood for kids', 'Health and cleanliness in Islam for kids'] };
const ytUrl = id => `https://www.youtube.com/watch?v=${id}`;
const ytSearch = q => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const parseYT = s => { const m = /(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/.exec(s || '') || (/^[\w-]{11}$/.test((s || '').trim()) ? [0, s.trim()] : null); return m ? m[1] : null; };

function vidCard(id, title) {
  return `<div class="vid" data-id="${id}"><button class="vthumb" type="button" aria-label="Play video: ${esc(title)}"><img loading="lazy" src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" onerror="this.style.display='none'"><span class="play">▶</span></button><div class="vcap"><b dir="auto">${esc(title)}</b><a href="${ytUrl(id)}" target="_blank" rel="noopener">Open on YouTube ↗</a></div></div>`;
}
function bindVids(root) {
  $$('.vid .vthumb', root).forEach(b => b.onclick = () => {
    const box = b.closest('.vid'), id = box.dataset.id;
    b.outerHTML = `<div class="vframe"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>`;
    try { speechSynthesis.cancel(); } catch (e) {}
    addXp(3, 'Video watched', 'watch:' + id); track('watch');
  });
}
const searchBtns = qs => qs.map(q => `<a class="btn alt sm" href="${ytSearch(q)}" target="_blank" rel="noopener">🔎 ${esc(q)}</a>`).join('');
function mediaSearch(q) { return `<div class="row mediasearch"><span class="muted">🎬 Find a video:</span> ${searchBtns([q])}</div>`; }
const myVidsFor = code => (S.myvids || []).filter(v => v.code === code);

function myVidBox(code) {
  return `<div class="card"><h3>➕ Add your own YouTube video</h3><p class="muted">Found a good video? Paste the link here and it will be saved on this device${code ? ' for this lesson' : ''}.</p><div class="row"><input id="vurl" class="grow" placeholder="https://www.youtube.com/watch?v=…" aria-label="YouTube link"><input id="vname" placeholder="Name (optional)" aria-label="Video name"><button class="btn" id="vadd">Add</button></div><p class="fb" id="vmsg"></p></div>`;
}
function bindMyVid(code, redraw) {
  const add = $('#vadd'); if (!add) return;
  add.onclick = () => { const id = parseYT($('#vurl').value); if (!id) { $('#vmsg').textContent = 'That does not look like a YouTube link. Paste the whole link from the address bar.'; return; } S.myvids.push({ id, t: $('#vname').value.trim() || 'My video', code: code || '' }); save(); redraw(); };
  $$('.vrm').forEach(b => b.onclick = () => { S.myvids.splice(+b.dataset.i, 1); save(); redraw(); });
}
const myList = list => list.length ? `<div class="vids">${list.map(v => `<div>${vidCard(v.id, v.t)}<button class="btn alt sm vrm" data-i="${S.myvids.indexOf(v)}">🗑 Remove</button></div>`).join('')}</div>` : '';

/* ---- lesson tab ---- */
function viewWatchTab(m, code) {
  const l = lessonOf(code), vids = VID_FOR[code] || [], vis = (VIS_FOR[code] || []).map(id => VIS.find(v => v[0] === id)).filter(Boolean);
  const ideas = IDEAS.filter(i => i.lesson === code), heroes = HEROES.filter(h => h.lesson === code), sq = SEARCH_FOR[code] || [l.title + ' for kids islam'];
  const draw = () => {
    m.innerHTML = `<section class="card pattern"><h2>🎬 Watch &amp; see</h2><p class="lead">Seeing and hearing helps you remember. This tab is extra fun, and you can use it any time.</p><p class="muted">Videos come from YouTube. A parent or teacher should preview them first.</p></section>
    ${vids.length ? `<div class="vids">${vids.map(v => vidCard(v[1], v[0])).join('')}</div>` : '<section class="card"><p>No ready-made video for this lesson yet. Use the search buttons below.</p></section>'}
    ${myList(myVidsFor(code))}
    <section class="card"><h3>🔎 Search YouTube</h3><div class="row">${searchBtns(sq.concat(vids.length ? [] : [l.title + ' islam']))}</div></section>
    ${vis.length ? `<section class="card"><h3>🖼️ Pictures &amp; games</h3><div class="row">${vis.map(v => `<a class="btn" href="#/visual/${v[0]}">${v[1]} ${v[2]}</a>`).join('')}</div></section>` : ''}
    ${ideas.length || heroes.length ? `<section class="card"><h3>💡 Go deeper</h3><div class="row">${ideas.map(i => `<a class="btn" href="#/idea/${i.id}">${i.emoji} Big Idea: ${esc(i.term)}</a>`).join('')}${heroes.map(h => `<a class="btn alt" href="#/hero/${h.id}">${h.emoji} ${esc(heroName(h))}</a>`).join('')}</div></section>` : ''}
    ${myVidBox(code)}<div class="row"><a class="btn alt" href="#/lesson/${enc(code)}/learn">← Back to the lesson</a></div>`;
    bindVids(m); bindMyVid(code, draw);
  };
  draw();
}

/* ---- Watch hub ---- */
function viewWatch() {
  const draw = () => {
    const chs = CHAPTERS.map(c => [c, lessonsIn(c).filter(l => VID_FOR[l.code])]).filter(x => x[1].length);
    pageShell(`${crumbs([['Home', '#/'], ['Watch']])}<section class="card pattern"><h1>🎬 Watch</h1><p class="lead">Videos for your lessons. Tap a picture to play. Earn 3 XP for each new video.</p><p class="muted">Videos come from YouTube. A parent or teacher should preview them first. If a video does not play, tap “Open on YouTube”.</p></section>
    ${chs.map(([c, ls]) => `<h2 class="sec">${chEmoji(c)} Chapter ${c}: ${esc(chName(c))}</h2>${ls.map(l => `<h3 dir="auto"><a href="#/lesson/${enc(l.code)}/watch">${esc(l.code)} · ${esc(l.title)}</a></h3><div class="vids">${VID_FOR[l.code].map(v => vidCard(v[1], v[0])).join('')}</div>`).join('')}`).join('')}
    <h2 class="sec">🔎 More to explore</h2><section class="card"><div class="row">${searchBtns(['Islamic cartoons for kids', 'Stories of the Prophets for kids', 'Islamic inventions for kids', '1001 Inventions Muslim heritage kids', 'Quran for kids', 'Seerah for kids'])}</div></section>
    <h2 class="sec">⭐ My videos</h2>${myList((S.myvids || []).filter(v => !v.code))}${myVidBox('')}`);
    bindVids(app()); bindMyVid('', draw);
  };
  draw();
}
