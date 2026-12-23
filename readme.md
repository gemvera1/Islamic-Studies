# Islamic Studies — Islamiyat Explorer

A no-build, offline-friendly site (plain HTML/CSS/JS). Open `index.html`, or host the folder anywhere.
The Google Fonts link (Noto Naskh Arabic for the Arabic text) needs internet; without it a system Arabic font is used.

## What's inside
- 7 chapters, 23 lessons. Each lesson: 📖 Learn (slides with Arabic, tap-to-reveal meanings, hear, read aloud) → ❓ Quiz → ✏️ Fill in → 🧠 Recall → ⭐ Star challenge.
- Chapter games: sorting games, riddles + facts, predict-the-story, 8-question chapter challenge (2+ stars = Chapter Master).
- Game Lab: Lightning round, Predict, Match, Memory flip, Put in order, Spell it, Word search, Tap-all-that-apply, Flashcards, Daily good deeds, Do at home.
- 🎧 Surahs page: verse-by-verse Qari recitation (EveryAyah.com, needs internet) for Al-Fatihah, Kawthar, Nasr, Masad, Kafirun, Ikhlas, Falaq, An-Nas — repeat, slow speed, hide-text memorise mode.
- Read-aloud voice picker in My Noor (device voices).
- Glossary with search, flashcards and quiz; prayer tracker; XP, levels, streak, 19 badges.
- 5 colour themes (🎨 button): Light, Cream, Mint, Dusk, Midnight. Follows the device's dark mode on the first visit.

## Files
- `js/data.js` — all content (taken from the original Islamic Studies file). Edit here to change lessons/questions.
- `js/qbank.js` — builds quiz banks. `js/widgets.js`, `js/games2.js` — game engines. `js/app.js` — pages. `js/core.js` — state/XP/sound.
- Progress is stored in the browser (localStorage key `noorquest.v2`).

## Added in the third update
- **Bigger text** (default 22px, A−/A+ and slider up to 32px), **11 themes** and an **accent colour** picker (🎨 menu).
- **💡 Big Ideas** (26 quests): Aqeedah, Tawheed, Shirk, Risalah, Shahadah, Shukr, Salah, Taharah, Adhan, Qiblah, Niyyah, Dua, Sidq, Amanat, Sabr, Hilm, Gheebat, Salam, parents, relatives, creation, brotherhood, Ilm, Tawakkul, Qurbani, Success. Each: analogy → picture story with think-questions → crux → "what would you do?" → sort → real-life mission + teach-back.
- **🦸 Hall of Heroes** (17): Prophet Muhammad ﷺ, Ibrahim, Ayyub, Khadijah, Abu Bakr, Ali, Bilal, Zayd, Asma, and Golden-Age scholars (Fatima al-Fihri, al-Khwarizmi, Ibn al-Haytham, al-Jazari, al-Zahrawi, Ibn Sina, al-Idrisi, Maryam al-Ijliya). Unlock with 3 shards 🧩. No person is drawn; scholar greetings are labelled "imagined voice".
- **🏙️ Noor City**, **🎁 gems, daily free chest, treasure chests, daily quests**, titles ("Guardian of Tawheed").
- **🎬 Watch** hub + a "Watch & See" tab on every lesson (tap-to-play YouTube, search buttons, paste your own links). Video ids were found by web search and were not watched: please preview them.
- **🖼️ Picture Lab**: Wudu cards, Salah positions, sun and prayer times, Hijrah map, Seerah timeline, Five Pillars, Names of Allah, picture word quiz.
- Content written by the builder (not in the textbook) is flagged in each item's "teacher note": please have a teacher review it.

## Wellbeing update (js/wellbeing.js)
- **Choose your path** on Home (5-minute garden, new lesson, or listening), with a short intention line.
- **Memory Garden** (#/garden): spaced review of questions from lessons already read (gaps of 1, 2, 4, 8, 16 days), max 8 a day. "Show me again" never removes progress.
- **Weekly goal** (3/4/5 days, your choice) instead of a fragile streak. Gaps up to 3 days keep the streak; longer gaps halve it, never reset it.
- **Break reminder** (off / 15 / 20 / 30 min) with a gentle "time for a rest" card.
- **Predictable rewards**: daily gift = 10 gems + 5 XP; treasure chest = 10 gems + 1 hero shard. No random loot.

## Pictorial update (js/pictorial.js)
- **🧭 Journey of the Seekers** (#/journey): an illustrated winding path with 7 chapter lanterns that fill as you learn. Never resets.
- **Hero traits**: every hero shows 3 traits (signature quality + 2 added by the builder: please have a teacher review). **⭐ "I want to be like…"** sets a role model.
- **🌳 Character Garden** (#/character): water a trait once a day; it grows seed → sprout → growing → tall tree (3, 7, 15 days). Plants never wilt.
- Home shows the role model with a one-tap "I practised…". Three new badges: Trait Seed, Character Tree, Role Model.

## Parent Mode (js/parent.js, nav: 👪 Parent)
PIN (4-6 digits, with a one-time recovery code). Tabs: Overview (progress, 7-day minutes chart, chapters, traits), Heroes (read every hero, suggest or unlock/lock), Controls (name, weekly goal, break reminder, daily limit, quiet hours, show/hide sections, message and task for the child), Data (backup/restore, change PIN, reset progress). The PIN is stored in the browser: it keeps children out but is not strong security.

## Hero pictures (js/art.js)
Faith heroes (Prophets and Companions) are never drawn as people: each has a symbolic scene (mosque dome, shield, minaret, cave, etc.). Golden-Age scholars have faceless, imagined characters holding what they are known for. Parents can switch the characters off in Parent Mode > Controls > Hero pictures. Each hero page carries an "imagined picture" note.

## Illustrated hero cards (img/heroes/)
13 painted cards (Companions and scholars) are used on the hero list, hero page, character page and parent list. The Prophets (Muhammad ﷺ, Ibrahim, Ayyub) are never shown as people: they keep symbolic scenes. Parent Mode > Controls > Hero pictures turns all cards off.

## v8: pictures added
- **Home** welcome banner, **header** logo, favicon, app icons and `manifest.webmanifest`.
- **Lantern buddy** has four moods (happy, curious, proud, sleepy), swapped by `say()` / `oops()` / `win()`. The sleepy one shows on the rest screen.
- **Hero cards**: the three Prophet symbol cards (no figure) are in `img/heroes/` and stay on even when "Hero pictures" is off.
- **Character Garden / hero pages**: all 20 trait medallions (`img/traits/`, map `TRAIT_FILE` in `pictorial.js`).
- **Chapter pages**: a banner each (`img/banners/ch1-7.webp`).
- **My Noor**: all 25 badges (`img/badges/`, map `BADGE_IMG` at the end of `core.js`). Locked badges are the same picture in grey.
- **Noor City**: 5 districts show their picture and brighten as the level grows; Noor Fountain (city level 2) and Noor School (12 lessons) unlock as landmarks.
- **Gifts**: closed gift, open gift, hero shard and gem pictures.
- **Picture Lab**: 10 wudu pictures, 5 salah poses (faceless), the painted Hijrah map above the interactive map, 5 prayer-time pictures in "explore" mode (they are not used in the quiz because their titles give the answer away).
- **Big Ideas**: 75 painted story panels (`img/story/`, data in `js/panels.js`). Each idea shows its picture on the first, middle and last scene. Salah, Walidayn (Parents) and Gheebat (Backbiting) are missing their middle panel, so those scenes keep the emoji. Parent Mode has a new "Story pictures" switch.
- Not yet wired (need redoing): locked hero card, empty state, level-up scene, plant stages, Journey map background.

## v8.1
- Story characters renamed: Hamdaan (boy), Baba, Fizza Mommy, Shahba (sister), Mahbir, Uncle Fahad, Dada Abu, Dado (Granny).
- Lantern buddy is bigger; tap it to shrink or grow it.
- Trait medallions are big on the Character Garden, hero pages and the role-model card; badges slightly bigger.
- Locked heroes use `img/heroes/locked.jpg` (card grid and locked hero page). Prophet Muhammad ﷺ can now be locked again from Parent Mode.
- Noor City: tap any district or landmark to open a big picture viewer (day / night view). Completed districts glow and sparkle.
- Memory flip: big 3D flip cards, word vs meaning colours, pair counter, "Peek once", and the matched pair is shown under the grid.

## v8.2
- Friendly menu: 5 big tabs (Home, Learn, Play, Heroes, Me) that open a sheet of large tiles. Bottom bar on phones.
- Heroes unlock as you study (lesson, Big Idea, or Chapter 6 for scholars) with a flip-card celebration. Hero cards, traits and badges open in big glowing viewers. Each hero has "More story time" and "Watch & learn" (YouTube search links; Parent Mode can hide them).
- Badges: tier names (Bronze, Silver, Gold), a badge case on Home, next-badge progress after every lesson stage, and a big celebration pop-up when you earn one.
- Noor City is a puzzle: every lesson and Big Idea snaps in a piece; 7 building stages; tap any district for a big picture.
- 142 story pictures (most scenes of all 26 stories), 16 hero scene pictures, new chest, confetti and glow art.
- Urdu option (button in the header). Drop JameelNooriNastaleeq.ttf into /fonts (see fonts/README.txt). Menus, buttons, headings, hero, trait, chapter and game names are in Urdu; lesson and story texts are still English.
- Fixes: Al-Khabeer, Shirk fi al-Zaat, English fill-in blanks, speech stops when you move on, pictures sit on the scene they show.
