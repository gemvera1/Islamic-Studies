/* Islamic Studies core: state, XP, sound, confetti, lantern buddy, themes, helpers */
const KEY = 'noorquest.v2';
const DEF = { xp: 0, earned: {}, prog: {}, stars: {}, streak: 0, last: '', sound: true, fs: 2, accent: '', autoread: false, voice: '', qari: '', myvids: [], gems: 0, shards: {}, ideas: {}, hdone: {}, dq: {}, gift: '', chests: 0, name: '', deeds: {}, pray: {}, home: {}, badges: [], best: {} };
let S;
try { S = { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) { S = { ...DEF }; }
const save = () => { try { window.recordMissionProgress?.('islamic', KEY, S); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => new Date().toLocaleDateString('en-CA');
const pick = a => a[Math.random() * a.length | 0];
const AR_RE = /[\u0600-\u06FF]/;
const TITLES = ['Seeker', 'Student', 'Reciter', 'Explorer', 'Learner of Light', 'Noor Star', 'Guide', 'Luminary'];
const level = () => Math.floor(S.xp / 100) + 1;
const levelTitle = l => TITLES[Math.min(l - 1, TITLES.length - 1)];

/* ---- streak: forgiving. Short gaps are rest days; long gaps soften the count, never wipe it ---- */
(function () {
  const t = today();
  if (S.last !== t) {
    const gap = S.last ? Math.round((new Date(t) - new Date(S.last)) / 864e5) : 0;
    S.streak = !S.last ? 1 : gap <= 3 ? S.streak + 1 : Math.max(1, Math.ceil(S.streak / 2));
    S.last = t; save();
  }
})();

/* ---- display: text size + accent colour ---- */
const FS = [18, 20, 22, 25, 28, 32], FS_NAMES = ['Small', 'Medium', 'Large', 'Extra large', 'Huge', 'Giant'];
function applyFs() { S.fs = Math.min(FS.length - 1, Math.max(0, S.fs == null ? 2 : S.fs)); document.documentElement.style.setProperty('--fs', FS[S.fs] + 'px'); }
const ACCENTS = [['', 'Theme colour'], ['#0e9a74', 'Emerald'], ['#1b72c4', 'Sapphire'], ['#c2355f', 'Ruby'], ['#d98200', 'Amber'], ['#6a47cf', 'Violet'], ['#0b8a9a', 'Teal'], ['#d1428f', 'Pink']];
function applyAccent() {
  const r = document.documentElement.style, c = S.accent;
  ['--acc', '--acc2', '--accsoft', '--onacc'].forEach(k => r.removeProperty(k));
  if (!c) return;
  const n = parseInt(c.slice(1), 16), lum = (.299 * (n >> 16) + .587 * ((n >> 8) & 255) + .114 * (n & 255)) / 255;
  r.setProperty('--acc', c); r.setProperty('--acc2', c); r.setProperty('--accsoft', `color-mix(in srgb, ${c} 20%, var(--card))`); r.setProperty('--onacc', lum > .6 ? '#111' : '#fff');
}
applyFs(); applyAccent();

/* ---- sound ---- */
let _ac;
function tone(f = 520, ms = 120, type = 'sine', vol = .06, delay = 0) {
  if (!S.sound) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    _ac = _ac || new AC(); if (_ac.state === 'suspended') _ac.resume();
    const o = _ac.createOscillator(), g = _ac.createGain(), t = _ac.currentTime + delay / 1000;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + ms / 1000);
    o.connect(g); g.connect(_ac.destination); o.start(t); o.stop(t + ms / 1000);
  } catch (e) {}
}
const sfx = {
  ok: () => { tone(660, 90, 'triangle'); tone(880, 120, 'triangle', .06, 80); },
  bad: () => tone(190, 200, 'sawtooth', .04),
  click: () => tone(420, 40, 'square', .025),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 160, 'triangle', .06, i * 110)),
};

/* ---- confetti + lantern buddy ---- */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let _cv, _cx, _parts = [], _raf = 0;
function confetti(n = 110) {
  if (reduceMotion) return;
  if (!_cv) { _cv = document.createElement('canvas'); _cv.id = 'confetti'; document.body.appendChild(_cv); _cx = _cv.getContext('2d'); }
  _cv.width = innerWidth; _cv.height = innerHeight;
  const cols = ['#10a37f', '#f5b301', '#38bdf8', '#f472b6', '#a78bfa', '#fb923c'];
  for (let i = 0; i < n; i++) _parts.push({ x: innerWidth / 2 + (Math.random() - .5) * 240, y: innerHeight * .62, vx: (Math.random() - .5) * 14, vy: -Math.random() * 15 - 4, s: 6 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[i % cols.length] });
  const f = () => {
    _cx.clearRect(0, 0, _cv.width, _cv.height);
    _parts.forEach(p => { p.vy += .2; p.x += p.vx; p.y += p.vy; p.r += p.vr; _cx.save(); _cx.translate(p.x, p.y); _cx.rotate(p.r); _cx.fillStyle = p.c; _cx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); _cx.restore(); });
    _parts = _parts.filter(p => p.y < _cv.height + 20);
    if (_parts.length) _raf = requestAnimationFrame(f); else { _cx.clearRect(0, 0, _cv.width, _cv.height); _raf = 0; }
  };
  if (!_raf) _raf = requestAnimationFrame(f);
}
let _bt, _mt;
const MOODS = ['happy', 'curious', 'proud', 'sleepy', 'thinking', 'calm', 'wow', 'reading', 'party'];
const PAGE_MOOD = { lab: 'thinking', ch: 'thinking', lesson: 'reading', glossary: 'reading', quran: 'reading', hifz: 'reading', surah: 'calm', surahs: 'calm', salat: 'calm', duas: 'calm', rewards: 'party' };
const pageMood = () => PAGE_MOOD[(location.hash || '#/').slice(2).split('/')[0]] || 'happy';
addEventListener('hashchange', () => mood(pageMood()));
addEventListener('DOMContentLoaded', () => mood(pageMood()));
function mood(m) { const i = $('#buddyImg'); if (!i || !MOODS.includes(m)) return; const s = 'img/mascot/' + m + '.webp'; if (!i.src.endsWith(s)) i.src = s; }
function say(msg, ms = 2600, m = 'happy') {
  const b = $('#buddyBubble'); if (!b) return;
  mood(m); b.textContent = msg; b.classList.add('show'); clearTimeout(_bt); clearTimeout(_mt);
  _bt = setTimeout(() => b.classList.remove('show'), ms); _mt = setTimeout(() => mood(pageMood()), ms + 500);
}
const PRAISE = ['MashaAllah!', 'Great job!', 'Keep going!', 'You’re a star!', 'SubhanAllah, nice!', 'Well done!'];
const OOPS = ['Not quite, try again!', 'Almost! Think once more.', 'Have another go!'];
const cheer = m => { sfx.ok(); say(m || pick(PRAISE), 1800); };
const oops = m => { sfx.bad(); say(m || pick(OOPS), 2200, 'curious'); };
const win = m => { sfx.win(); confetti(); say(m || 'MashaAllah! 🎉', 3500, 'party'); };

/* ---- XP, badges, banner ---- */
const BADGES = [
  ['first', '🌱', 'First Step', 'Finish any lesson stage', () => Object.keys(S.prog).length > 0],
  ['learn5', '📚', 'Bookworm', 'Read 5 lessons', () => Object.values(S.prog).filter(p => p.learn).length >= 5],
  ['lessons', '🏅', 'Lesson Collector', 'Finish 10 lessons completely', () => doneLessons() >= 10],
  ['all', '👑', 'Noor Master', 'Finish all 23 lessons', () => doneLessons() >= 23],
  ['star3', '⭐', 'Triple Star', 'Get 3 stars on any challenge', () => Object.values(S.prog).some(p => p.star >= 3) || Object.values(S.stars).some(s => s >= 3)],
  ['streak3', '🔥', '3-Day Streak', 'Come back 3 days in a row', () => S.streak >= 3],
  ['streak7', '🌙', 'Week of Noor', 'Come back 7 days in a row', () => S.streak >= 7],
  ['xp500', '💎', '500 XP', 'Earn 500 XP', () => S.xp >= 500],
  ['light', '⚡', 'Lightning Mind', 'Score 8+ in Lightning Round', () => (S.best.light || 0) >= 8],
  ['pred', '🔮', 'Story Seer', 'Predict 5 stories right in a row', () => (S.best.pred || 0) >= 5],
  ['reciter', '🎧', 'Listener', 'Listen to 3 full Surahs with a Qari', () => Object.keys(S.earned).filter(k => k.startsWith('listen')).length >= 3],
  ['cinema', '🎬', 'Movie Fan', 'Watch 5 lesson videos', () => Object.keys(S.earned).filter(k => k.startsWith('watch:')).length >= 5],
  ['artist', '🖼️', 'Picture Explorer', 'Finish 5 Picture Lab activities', () => Object.keys(S.earned).filter(k => k.startsWith('vis:')).length >= 5],
  ['deeds', '💛', 'Kind Heart', 'Tick 10 good deeds', () => Object.keys(S.earned).filter(k => k.startsWith('deed')).length >= 10],
  ['pray', '🕌', 'Prayer Tracker', 'Tick 5 prayers', () => Object.keys(S.earned).filter(k => k.startsWith('pray')).length >= 5],
  ...[1, 2, 3, 4, 5, 6, 7].map(c => ['m' + c, '🎓', 'Chapter ' + c + ' Master', 'Win 2+ stars in the chapter ' + c + ' challenge', () => (S.stars[c] || 0) >= 2]),
];
function checkBadges() {
  BADGES.forEach(b => { if (!S.badges.includes(b[0]) && b[4]()) { S.badges.push(b[0]); save(); setTimeout(() => { badgeAward(b); say('A new badge!', 3200, 'wow'); }, 700); } });
}
function showBanner(msg) { const b = $('#banner'); if (!b) return; b.textContent = msg; b.classList.add('show'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('show'), 3200); }
function addXp(n, msg, key) {
  if (key) { if (S.earned[key]) return false; S.earned[key] = 1; }
  const before = level(); S.xp += n; S.gems = (S.gems || 0) + Math.floor(n / 5); save(); tone(640, 110);
  if (msg) showBanner(`+${n} XP · ${msg}`);
  renderHeader();
  if (level() > before) { confetti(160); sfx.win(); say(`LEVEL UP! You are now ${levelTitle(level())}!`, 5000); }
  checkBadges();
  return true;
}
function renderHeader() {
  const l = level(); $('#lvl').textContent = 'L' + l; $('#lvlTitle').textContent = levelTitle(l); $('#xpTxt').textContent = S.xp + ' XP';
  $('#xpBar').style.width = (S.xp % 100) + '%'; $('#streak').textContent = S.streak; $('#badgeCnt').textContent = S.badges.length + '/' + BADGES.length;
  if ($('#gemCnt')) $('#gemCnt').textContent = S.gems || 0; $('#soundIcon').textContent = S.sound ? '🔊' : '🔇';
}

/* ---- speech: picks the most natural voice the device has, speaks in short phrases ---- */
const voices = () => { try { return speechSynthesis.getVoices() || []; } catch (e) { return []; } };
const voiceScore = v => (/natural|neural|online/i.test(v.name) ? 50 : 0) + (/premium|enhanced|siri/i.test(v.name) ? 40 : 0) + (/google/i.test(v.name) ? 30 : 0)
  + (/aria|jenny|ava|emma|samantha|allison|serena|karen|moira|libby|sonia|daniel|guy|andrew|jessica|zoe/i.test(v.name) ? 15 : 0) + (/^en[-_](US|GB|AU)/i.test(v.lang) ? 10 : 0)
  - (/espeak|compact|novelty|david|zira|mark\b/i.test(v.name) ? 25 : 0) + (v.localService ? 0 : 5);
const englishVoices = () => voices().filter(v => /^en/i.test(v.lang)).sort((a, b) => voiceScore(b) - voiceScore(a));
function pickVoice(lang) {
  const vs = voices().filter(v => v.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
  if (lang.startsWith('en') && S.voice) { const v = vs.find(x => x.name === S.voice); if (v) return v; }
  return vs.sort((a, b) => voiceScore(b) - voiceScore(a))[0] || null;
}
function speak(text, lang = 'en-US') {
  try {
    speechSynthesis.cancel();
    const v = pickVoice(lang), isAr = lang.startsWith('ar');
    const parts = (text.replace(/\s+/g, ' ').match(/[^.!?;:…]+[.!?;:…]?/g) || [text]).map(x => x.trim()).filter(Boolean);
    parts.forEach(t => { const u = new SpeechSynthesisUtterance(t); u.lang = v ? v.lang : lang; if (v) u.voice = v; u.rate = isAr ? .8 : .94; u.pitch = isAr ? 1 : 1.03; speechSynthesis.speak(u); });
  } catch (e) {}
}
try { speechSynthesis.onvoiceschanged = () => {}; speechSynthesis.getVoices(); } catch (e) {}

/* ---- badge pictures: badge id -> file in img/badges ---- */
const BADGE_IMG = {"first": "bronze-first-step", "learn5": "bronze-bookworm", "streak3": "bronze-streak3", "reciter": "bronze-listener", "cinema": "bronze-movie-fan", "artist": "bronze-picture-explorer", "deeds": "bronze-kind-heart", "pray": "bronze-prayer-tracker", "seed": "bronze-trait-seed", "follower": "bronze-role-model", "lessons": "silver-lesson-collector", "star3": "silver-triple-star", "streak7": "silver-week-of-noor", "xp500": "silver-500xp", "light": "silver-lightning-mind", "pred": "silver-story-seer", "tree": "silver-character-tree", "all": "gold-noor-master", "m1": "gold-ch1", "m2": "gold-ch2", "m3": "gold-ch3", "m4": "gold-ch4", "m5": "gold-ch5", "m6": "gold-ch6", "m7": "gold-ch7"};
const badgeSrc = id => BADGE_IMG[id] ? `img/badges/${BADGE_IMG[id]}.webp` : '';

/* ---- tap the lantern buddy to shrink or grow it ---- */
document.addEventListener('click', e => {
  const l = e.target.closest('.budtog'); if (!l) return; const b = $('#buddy'); b.classList.toggle('min'); S.buddyMin = b.classList.contains('min') ? 1 : 0; save();
  if (!S.buddyMin) say(pick(['Here I am! ✨', 'Bismillah, let’s learn!', 'Ready for a new quest?']), 2400, 'happy');
});
setTimeout(() => { if (S.buddyMin && $('#buddy')) $('#buddy').classList.add('min'); }, 0);

/* ---- stop reading aloud as soon as the thing being read leaves the screen ---- */
let _lastTap = null, _speakEl = null;
document.addEventListener('click', e => { _lastTap = e.target.closest('button,a,[role=button]'); }, true);
const _speak0 = speak;
speak = function (text, lang) { _speakEl = _lastTap; return _speak0(text, lang); };
const stopSpeak = () => { try { speechSynthesis.cancel(); } catch (e) {} _speakEl = null; };
new MutationObserver(() => { if (_speakEl && !document.body.contains(_speakEl)) stopSpeak(); }).observe(document.body, { childList: true, subtree: true });
window.addEventListener('hashchange', stopSpeak); document.addEventListener('visibilitychange', () => { if (document.hidden) stopSpeak(); });

(function () { const b = $('#buddy'); if (b && !$('#budTog')) { const t = document.createElement('button'); t.id = 'budTog'; t.type = 'button'; t.className = 'budtog'; t.setAttribute('aria-label', 'Make the lantern buddy smaller or bigger'); t.title = 'Smaller / bigger'; t.textContent = '↕'; b.appendChild(t); } })();
