/* Question banks built from the Islamic Studies content (no new facts are invented here). */
const CHN = NQ.CH; // {1:[emoji,title]...} or array
const chInfo = c => NQ.CH[c];
const LESSONS = NQ.LES.filter(l => l[1] !== 'Glossary').map(l => ({ ch: l[0], code: l[1], title: l[2], mcq: l[3], fill: l[4], short: l[5] }));
const GLOSS = NQ.LES.find(l => l[1] === 'Glossary');
const lessonOf = code => LESSONS.find(l => l.code === code);
const lessonsIn = c => LESSONS.filter(l => l.ch == c);
const CHAPTERS = [1, 2, 3, 4, 5, 6, 7];
const doneLessons = () => LESSONS.filter(l => lessonDone(l.code)).length;
const STAGES = [['learn', '📖', 'Learn'], ['quiz', '❓', 'Quiz'], ['fill', '✏️', 'Fill in'], ['recall', '🧠', 'Recall'], ['star', '⭐', 'Star challenge']];
const lessonDone = code => { const p = S.prog[code] || {}; return !!(p.learn && p.quiz && p.fill && p.recall && p.star); };
const lessonPct = code => { const p = S.prog[code] || {}; return ['learn', 'quiz', 'fill', 'recall', 'star'].filter(k => p[k]).length * 20; };

const FILL_POOL = { ar: [], la: [] };
LESSONS.forEach(l => l.fill.forEach(b => (AR_RE.test(b[1]) ? FILL_POOL.ar : FILL_POOL.la).push(b[1])));
function mcqItem(m) { // [q, opts, ansIdx]
  const ans = m[1][m[2]]; return { q: m[0], o: shuf(m[1]), a: ans, kind: 'mcq' };
}
function fillItem(b) { // [sentence with ___, answer]
  const pool = AR_RE.test(b[1]) ? FILL_POOL.ar : FILL_POOL.la;
  const wrong = shuf([...new Set(pool.filter(x => x.toLowerCase() !== b[1].toLowerCase()))]).slice(0, 3);
  return { q: b[0], o: shuf([b[1], ...wrong]), a: b[1], kind: 'fill' };
}
const chapterExtra = c => NQ.X.filter(x => x[0] == c).map(x => ({ q: x[1], o: shuf(x[2]), a: x[2][0], kind: 'mcq' }));
const lessonMcq = code => lessonOf(code).mcq.map(mcqItem);
const lessonFill = code => lessonOf(code).fill.map(fillItem);
function lessonStarSet(code) {
  const l = lessonOf(code); let q = [...lessonMcq(code), ...lessonFill(code)];
  if (q.length < 6) { const have = new Set(q.map(x => x.q)); q.push(...shuf([...chapterExtra(l.ch), ...lessonsIn(l.ch).filter(x => x.code !== code).flatMap(x => [...x.mcq.map(mcqItem)])].filter(x => !have.has(x.q))).slice(0, 6 - q.length)); }
  return shuf(q).slice(0, 8);
}
function chapterBank(c) { return [...lessonsIn(c).flatMap(l => [...l.mcq.map(mcqItem), ...l.fill.map(fillItem)]), ...chapterExtra(c)]; }
function allBank() { return CHAPTERS.flatMap(chapterBank); }
function pretty(c) { const i = chInfo(c); return i; }
