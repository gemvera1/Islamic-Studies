/* Start Here: five beginner lessons. Story, big idea, word, practice, try at home; reviewed after 1, 3 and 7 days. */
S.start = S.start || {};
// t title, s story, i big idea, a Arabic, m meaning, q [question, options, answer], o steps in order, h at home
const ST = [
 { t: 'Who is Allah?', s: 'Hamdaan looked at the stars and asked, “Baba, who made all this?” Baba smiled. “Allah did. He made the stars, the trees and you.”', i: 'Allah is One. He made everything and He cares for us.', a: 'اللّٰه', m: 'Allah, the One God', q: [['Who made the sky and the trees?', ['People', 'Allah', 'Nobody'], 1], ['How many gods are there?', ['Only One: Allah', 'Two', 'Many'], 0]], h: 'Find three things Allah made and name them to Mommy.' },
 { t: 'Prophet Muhammad ﷺ', s: 'Dada Abu told Hamdaan about a man in Makkah who was so honest that people called him Al-Ameen, the trustworthy.', i: 'Muhammad ﷺ is Allah’s last Messenger. He teaches us to be truthful and kind.', a: 'مُحَمَّد ﷺ', m: 'We say: peace and blessings be upon him', q: [['Why was he called Al-Ameen?', ['He was rich', 'He was strong', 'He could be trusted'], 2], ['Hamdaan borrowed a pencil. What should he do?', ['Give it back', 'Keep it', 'Hide it'], 0]], h: 'Keep one promise today.' },
 { t: 'What is the Quran?', s: 'Shahba opened the Quran with care. “These are Allah’s words,” she said. “They show us how to live.”', i: 'The Quran is Allah’s book. Angel Jibreel brought it to the Prophet ﷺ.', a: 'الْقُرْآن', m: 'The Quran', q: [['Whose words are in the Quran?', ['A king’s', 'Allah’s', 'A poet’s'], 1]], o: ['The Prophet ﷺ was thinking quietly in Cave Hira', 'Angel Jibreel brought the first words', 'He went home and Khadijah (RA) comforted him'], h: 'Listen to Surah Al-Fatihah with Baba.' },
 { t: 'Bismillah', s: 'Mahbir grabbed his spoon. “Wait,” said Hamdaan, “we start with Bismillah!”', i: 'We say Bismillah before we begin something good.', a: 'بِسْمِ اللّٰه', m: 'In the name of Allah', q: [['When do we say Bismillah?', ['After sleeping all day', 'Only at Eid', 'Before starting something good'], 2], ['Hamdaan is about to do homework. What can he say?', ['Bismillah', 'Goodbye', 'Nothing good'], 0]], h: 'Say Bismillah before each meal.' },
 { t: 'Thank you, Allah', s: 'After dinner Hamdaan felt full and happy. “Alhamdulillah,” said Dado, and he said it too.', i: 'We thank Allah for good things, and we thank people who help us.', a: 'الْحَمْدُ لِلّٰه', m: 'All praise and thanks belong to Allah', q: [['When can we say Alhamdulillah?', ['Never', 'When we are thankful', 'Only in school'], 1], ['A friend helps you. What can you say?', ['JazakAllahu khayran', 'Go away', 'Nothing'], 0]], o: ['Say Bismillah', 'Eat with your right hand', 'Say Alhamdulillah'], h: 'Tell Dada Abu three things you are thankful for.' }
];
const stDue = () => ST.findIndex((_, i) => S.start[i] && S.start[i].due && S.start[i].due <= today());
const stNext = () => { const r = stDue(); return r >= 0 ? r : ST.findIndex((_, i) => !S.start[i]); };
const stSay = (text, lang) => `<button type="button" class="btn alt sm" data-say="${esc(text)}" data-lang="${lang || 'en-US'}">🔊 Listen</button>`;
function viewStart(n) {
  const L = ST[n]; if (!L) return viewHome();
  let step = 0, hard = 0, picked = [];
  const mix = L.o ? shuf(L.o) : [];
  const pages = [
    () => `<h2>A story</h2><p class="lead">${L.s}</p>${stSay(L.s)}`,
    () => `<h2>One big idea</h2><p class="lead">${L.i}</p><p class="st-ar" lang="ar" dir="rtl">${L.a}</p><p>${L.m}</p>${stSay(L.a, 'ar-SA')} ${stSay(L.i)}`,
    ...L.q.map(q => () => `<h2>${q[0]}</h2>${q[1].map((o, i) => `<button type="button" class="btn alt st-op" data-ok="${i === q[2] ? 1 : 0}">${o}</button>`).join('')}`),
    ...(L.o ? [() => `<h2>Tap these in order</h2>${mix.map(o => `<button type="button" class="btn alt st-op" data-o="${L.o.indexOf(o)}">${o}</button>`).join('')}`] : []),
    () => `<h2>Try it at home</h2><p class="lead">${L.h}</p><button type="button" class="btn big" data-done>Finish lesson</button>`
  ];
  const draw = () => {
    const quiet = step < 2;
    pageShell(`<section class="card center st"><small>Start here ${n + 1} of ${ST.length}: ${L.t}</small>${pages[step]()}${quiet ? '<p><button type="button" class="btn big" data-next>Next</button></p>' : ''}</section>`);
    $('.st').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      const d = b.dataset;
      const go = () => { step++; draw(); };
      if (d.say) return speak(d.say, d.lang);
      if ('next' in d) return go();
      if ('done' in d) {
        const old = S.start[n], r = old ? old.r + (old.due <= today() ? 1 : 0) : 0;
        S.start[n] = { r, hard, due: old && old.due > today() ? old.due : r < 3 ? addDays([1, 3, 7][r]) : '' };
        lqDay().learn = 1; save(); addXp(20, 'Beginner lesson done', 'start:' + n); win('MashaAllah! You learned something new.'); location.hash = '#/'; return;
      }
      if (d.ok === '1') { cheer(); setTimeout(go, 600); b.parentNode.onclick = null; }
      else if (d.o != null && +d.o === picked.length) { picked.push(1); b.disabled = true; sfx.click(); if (picked.length === L.o.length) { cheer(); setTimeout(go, 600); } }
      else { hard = 1; oops(); }
    };
  };
  draw();
}
const stRoute = () => { const m = location.hash.match(/^#\/start\/(\d)/); if (m) viewStart(+m[1]); };
addEventListener('hashchange', stRoute); document.addEventListener('DOMContentLoaded', stRoute);
const stHome = viewHome; viewHome = function () {
  stHome(); const hero = $('.hero'), n = stNext(); if (!hero || n < 0) return;
  hero.insertAdjacentHTML('afterend', `<p class="center"><a class="btn big" href="#/start/${n}">${S.start[n] ? '🔁 Remember' : '🌱 Start here'}: ${ST[n].t}</a></p>`);
};
const stParent = viewParent; viewParent = function (...a) {
  stParent(...a);
  const done = ST.map((L, i) => [L, S.start[i]]).filter(x => x[1]);
  $('#app').insertAdjacentHTML('afterbegin', `<section class="card"><h2>Start Here progress</h2>${done.length ? `<ul>${done.map(([L, p]) => `<li>${L.t}${p.hard ? ' (found a question hard)' : ''}</li>`).join('')}</ul><p>Ask him: “Can you teach me about ${done[done.length - 1][0].t}?”</p>` : '<p>No beginner lessons finished yet.</p>'}</section>`);
};
