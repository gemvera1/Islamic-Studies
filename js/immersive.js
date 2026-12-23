/* Lantern Path: greeting sky, feelings check-in, three daily steps. No penalties, no timers. */
S.lq = S.lq || {};
const lqDay = () => S.lq[today()] || (S.lq[today()] = {});
const LQ_FEEL = [
  ['happy', '😊', 'Happy', 'Alhamdulillah! Share that happiness with someone today.'],
  ['calm', '😌', 'Calm', 'Lovely. A calm heart is ready to learn.'],
  ['sad', '😢', 'Sad', 'It is okay to feel sad. Tell a grown-up you trust. Let’s take three slow breaths.'],
  ['cross', '😠', 'Cross', 'Everyone feels cross sometimes. Let’s take three slow breaths.'],
  ['worried', '😟', 'Worried', 'You can make du’a and tell a grown-up you trust. Let’s take three slow breaths.']];
const lqXp = addXp; addXp = function (...a) { if (/^#\/(lesson|ch|idea)\//.test(location.hash)) { lqDay().learn = 1; save(); } return lqXp.apply(this, a); };
function lqCard() {
  const d = lqDay(), h = new Date().getHours(), sky = h < 11 ? 'dawn' : h < 17 ? 'day' : 'night';
  const nt = nextTarget(), feel = LQ_FEEL.find(f => f[0] === d.feel);
  const steps = [['learn', 'Learn', 'Get one lesson answer right'], ['recall', 'Remember', 'Answer one question in your garden'], ['kind', 'Be kind', 'Help someone at home, then tap here']];
  const lit = { learn: d.learn, recall: (S.gdone || {})[today()], kind: d.kind };
  const n = steps.filter(s => lit[s[0]]).length;
  return `<section class="lq ${sky}" aria-label="Today’s lantern path">
  <h2>${{ dawn: 'Good morning', day: 'Good afternoon', night: 'Good evening' }[sky]}${S.name ? ', ' + esc(S.name) : ''}</h2>
  <p>${n === 3 ? 'All three lanterns are glowing. MashaAllah! Now is a good time to rest or play.' : 'Light three lanterns today.'}</p>
  <div class="lq-steps">${steps.map(s => `<button type="button" data-step="${s[0]}" class="${lit[s[0]] ? 'on' : ''}"><span aria-hidden="true"><img src="img/mascot/${{ learn: 'reading', recall: 'thinking', kind: 'proud' }[s[0]]}.webp" alt=""></span><b>${s[1]}${lit[s[0]] ? ' ✓' : ''}</b><small>${s[2]}</small></button>`).join('')}</div>
  <div class="lq-feel"><span>How are you feeling?</span>${LQ_FEEL.map(f => `<button type="button" data-feel="${f[0]}" aria-pressed="${d.feel === f[0]}">${f[1]}<small>${f[2]}</small></button>`).join('')}</div>
  <div aria-live="polite">${['sad', 'cross', 'worried'].includes(d.feel) ? '<div class="lq-breath" aria-hidden="true"></div><p>Breathe slowly, then tell Mommy or Baba.</p>' : ''}</div>
  </section>`;
}
function lqMount() {
  const old = $('.lq'), hero = $('.hero'); if (!hero) return;
  if (old) old.outerHTML = lqCard(); else hero.insertAdjacentHTML('afterend', lqCard());
  const el = $('.lq');
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = lqDay();
    if (b.dataset.feel) { d.feel = b.dataset.feel; save(); lqMount(); }
    else if (b.hasAttribute('data-say')) speak(LQ_FEEL.find(f => f[0] === d.feel)[3]);
    else if (b.dataset.step === 'kind') { if (!$('.lq-who')) el.insertAdjacentHTML('beforeend', `<p>Who did you help today?</p><div class="lq-who">${LQ_WHO.map(w => `<button type="button" data-who="${w[1]}">${w[0]} ${w[1]}</button>`).join('')}</div>`); }
    else if (b.dataset.who) { d.kind = b.dataset.who; save(); win('You noticed someone and helped. Tell Mommy or Baba what you did!'); lqMount(); }
    else if (b.dataset.step === 'recall') location.hash = '#/garden';
    else if ($('#cont')) $('#cont').click(); else location.hash = '#/journey';
  };
}
const lqHome = viewHome; viewHome = function () { lqHome(); lqMount(); };
if (['', '#', '#/'].includes(location.hash)) lqMount();

/* Revision lessons earn no new XP, so a right answer also lights the Learn lantern. */
const lqOk = sfx.ok; sfx.ok = function (...a) { if (/^#\/(lesson|ch|idea)\//.test(location.hash) && !lqDay().learn) { lqDay().learn = 1; save(); } return lqOk.apply(this, a); };
/* Locked badges: one button that opens the activity which earns it. */
function lqGoal(id) {
  const lesson = () => { const nt = nextTarget(); if (nt) { location.hash = '#/'; setTimeout(() => $('#cont') && $('#cont').click(), 80); } else location.hash = '#/journey'; };
  const to = { reciter: '#/surahs', cinema: '#/watch', artist: '#/visuals', deeds: '#/lab/deeds', light: '#/lab/lightning', pred: '#/lab/predict', xp500: '#/lab', star3: '#/lab' };
  if (/^m\d$/.test(id)) location.hash = '#/ch/' + id.slice(1) + '/challenge';
  else if (id === 'pray') { location.hash = '#/'; setTimeout(() => { const t = $('.pt'); if (t) { const m = t.closest('details'); if (m) m.open = true; t.scrollIntoView({ block: 'center' }); } }, 80); }
  else if (to[id]) location.hash = to[id];
  else lesson();
}
const lqLb = badgeLb; badgeLb = function (id, award) {
  lqLb(id, award); if (award || S.badges.includes(id)) return;
  const box = $$('.badgelb').pop(), h = box && box.querySelector('h2'); if (!h) return;
  h.insertAdjacentHTML('afterend', `<button type="button" class="btn big">▶ Start this now</button>`);
  h.nextElementSibling.onclick = () => { box.close(); lqGoal(id); };
};

const LQ_WHO = [['👩', 'Fizza Mommy'], ['👨', 'Baba'], ['👧', 'Shahba'], ['👦', 'Mahbir'], ['👴', 'Dada Abu'], ['👵', 'Dado'], ['🧒', 'A friend'], ['🤝', 'Someone else']];

/* No streaks: drop the streak badges. */
for (let i = BADGES.length - 1; i >= 0; i--) if (BADGES[i][0].startsWith('streak')) BADGES.splice(i, 1);
S.badges = S.badges.filter(id => !id.startsWith('streak'));

/* Praise the effort, not the child. */
PRAISE.splice(0, PRAISE.length, 'You kept trying. MashaAllah!', 'You thought carefully!', 'Your effort is paying off!', 'You listened well!', 'Good trying, keep going!');

/* One family question a week. */
const LQ_ASK = [['Dada Abu', 'What was your favourite du’a when you were little?'], ['Baba', 'When did someone’s kindness help you?'], ['Fizza Mommy', 'What are you thankful to Allah for today?'], ['Dado', 'Which story of a Prophet do you love, and why?'], ['Baba', 'How can our family help a neighbour this week?'], ['Dada Abu', 'How did you learn to pray?']];

/* Calmer home: greeting, lanterns, deeds, family question. Everything else folds away. */
const lqFull = viewHome; viewHome = function () {
  lqFull();
  const app = $('#app'), lq = $('.lq'); if (!lq) return;
  const rest = [...app.children].filter(c => !c.matches('.hero, .lq'));
  const q = LQ_ASK[Math.floor((Date.now() / 864e5 + 3) / 7) % LQ_ASK.length];
  lq.insertAdjacentHTML('afterend', `<div class="lq-deeds"></div><section class="card lq-ask"><h2>👪 This week, ask ${q[0]}</h2><p class="lead">${q[1]}</p></section><details class="more"><summary>✨ More to explore</summary></details>`);
  mountDeeds($('.lq-deeds'));
  $('.more').append(...rest);
};

/* Triple Star: lesson stars are saved as starN, which the old rule never read. */
const lqStar = BADGES.find(b => b[0] === 'star3'), lqStarOld = lqStar[4];
lqStar[4] = () => lqStarOld() || Object.values(S.prog).some(p => p.starN >= 3);
BADGES.filter(b => /^m\d$/.test(b[0])).forEach(b => { b[3] = 'Get 2 stars or more in the ⭐ Challenge for Chapter ' + b[0].slice(1) + ' (lesson stars do not count)'; });

/* Badge ladder: bronze = start, silver = keep going, gold = remember it on another day. */
const lqAced = c => Math.min(2, Object.keys((S.aced || {})[c] || {}).length);
const lqGolds = () => [1, 2, 3, 4, 5, 6, 7].filter(c => lqAced(c) >= 2).length;
const lqThree = () => Object.values(S.prog).filter(p => p.starN >= 3).length;
const lqRule = (id, text, test) => { const b = BADGES.find(x => x[0] === id); if (b) { b[3] = text; b[4] = test; } };
lqRule('star3', 'Get 3 stars on 5 different lessons', () => lqThree() >= 5);
lqRule('light', 'Score 10+ in Lightning Round', () => (S.best.light || 0) >= 10);
lqRule('all', 'Finish all 23 lessons and earn all 7 chapter golds', () => doneLessons() >= 23 && lqGolds() === 7);
for (let c = 1; c <= 7; c++) lqRule('m' + c, `Get 3 stars in the Chapter ${c} ⭐ Challenge on 2 different days`, () => lqAced(c) >= 2);
const lqProg = badgeProg; badgeProg = function (id) {
  if (/^m\d$/.test(id)) return [lqAced(id.slice(1)), 2];
  if (id === 'all') return [Math.min(doneLessons(), 23) + lqGolds(), 30];
  if (id === 'star3') return [Math.min(lqThree(), 5), 5];
  if (id === 'light') return [Math.min(S.best.light || 0, 10), 10];
  return lqProg(id);
};
