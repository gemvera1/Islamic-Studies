/* Islamic Studies — concept quests, batch 2: Ibadah (worship) and Haqooq (rights). Content only. */
(window.IDEAS=window.IDEAS||[]).push(
{
 id:'salah', district:'ibadah', emoji:'🕌', term:'Salah — Daily Meeting', ar:'صلاة',
 tagline:'Five daily meetings with Allah', lesson:'2(b)(4)', hero:'muhammad',
 crux:'Salah is five daily meetings with Allah, who loves us most.',
 analogy:'Imagine five calls a day from the person who loves you most in the whole world. You would never hang up! Salah is Allah inviting you to talk with Him, five times a day, and He always listens.',
 story:{
  title:'Hamdaan and the Five Stops', cast:['👦 Hamdaan','👴 Dada Abu','☀️ The Day'],
  frames:[
   {scene:'🌅👦🛏️', text:'Hamdaan loved cricket, but his Dada Abu loved to say that the day has five little stops. Hamdaan thought it sounded like a train journey!'},
   {scene:'🌄🕌', text:'First stop: Fajr, when the sky is just waking up. Two rak\'ahs, and Hamdaan starts the day by saying hello to Allah.', think:{q:'How many fard rak\'ahs are in Fajr?', opts:['Four','Two','Three'], a:1, why:'Fajr has 2 fard rak\'ahs.'}},
   {scene:'🏫☀️📚', text:'Zuhr comes in the afternoon, after school. Then Asr, later in the day. Both have four fard rak\'ahs, like a short rest in a busy day.'},
   {scene:'🌇🍽️', text:'At sunset comes Maghrib, with three rak\'ahs. Hamdaan noticed that it is right near iftar time in Ramadan. Short and sweet!', think:{q:'Which prayer comes right after the sun sets?', opts:['Maghrib','Fajr','Zuhr'], a:0, why:'Maghrib is the prayer at sunset, with 3 fard rak\'ahs.'}},
   {scene:'🌙⭐🏠', text:'Last stop is Isha, at night, with four fard rak\'ahs and then Witr. Hamdaan felt his day had a beautiful frame around it.'},
   {scene:'📱❤️', text:'Dada Abu smiled. "Your phone rings for friends. Salah is Allah calling you, because He loves you." Hamdaan never felt late for a call he liked.', think:{q:'Why do we pray, as Hamdaan learned?', opts:['So we do not get bored','Because Allah is the One who loves us and calls us','Only because grown-ups say so'], a:1, why:'Salah is our meeting with Allah, who loves us.'}}
  ]},
 words:[['Salah','The prayer we do five times every day'],['Rak\'ah','One round of standing, bowing and prostrating'],['Fard','A must-do that Allah has made compulsory'],['Witr','A special prayer after Isha'],['Imam','The person who leads the prayer']],
 scenarios:[
  {q:'What would you do? Your cousins are playing cricket and Asr time is ending soon.', opts:['Play two more hours','Ask for a short break, do wudu and pray, then play again','Pray only if mama reminds me again'], a:1, why:'Salah comes first, and then cricket tastes even sweeter.'},
  {q:'What would you do? You wake up very sleepy and Fajr is about to end.', opts:['Go back to sleep','Pray tomorrow instead','Splash water on my face, do wudu and pray Fajr'], a:2, why:'Fajr is a meeting with Allah, so we wake up for it.'},
  {q:'What would you do? You are in the middle of a game on a tablet and it is Maghrib.', opts:['Save the game, go for wudu and pray','Finish three more levels','Skip it and tell no one'], a:0, why:'A game can pause but Maghrib time is short.'}],
 sort:{title:'Count the Rak\'ahs', left:'Fard 2 or 3', right:'Fard 4', items:[['Fajr',0],['Maghrib',0],['Zuhr',1],['Asr',1],['Isha',1],['Fajr again',0]]},
 tryToday:'Pray all five salahs today. Put a tick on the prayer tracker after each one!',
 teachBack:'Tell a parent the five prayers in order, and explain why Salah is a meeting with Allah.',
 ayat:{tr:'Meaning: Allah says, "Establish the prayer to remember Me."', ref:'Quran 20:14'},
 teacherNote:'Rak\'ah counts follow data.js (Fajr 2, Zuhr 4, Asr 4, Maghrib 3, Isha 4 + 3 Witr). The sort game puts Isha in the 4 group. Details of prayer (Sunnah rak\'ahs, how to stand) differ between schools; this quest does not teach them, so parents should show the child their own way.'
},
{
 id:'taharah', district:'ibadah', emoji:'💧', term:'Taharah — Clean for Allah', ar:'طهارة',
 tagline:'Wudu is charging up for Salah', lesson:'2(b)(3)', hero:'muhammad',
 crux:'Wudu makes us clean and ready, like charging a phone before a call.',
 analogy:'A phone needs a charge before an important call. Wudu is our charge before Salah! We wash our hands, face and feet, and we feel fresh and ready to meet Allah. Clean body, clean place, clean heart.',
 story:{
  title:'Shahba and the Load-shedding', cast:['👧 Shahba','🕯️ Candle','🪣 Water jug'],
  frames:[
   {scene:'🏠⚡❌', text:'The lights went out at home. Load-shedding again! Shahba\'s tablet was at 2%, and she grumbled that nothing works without a charge.'},
   {scene:'📱🔋🙂', text:'Mummy plugged the tablet into the power bank. "A charge makes it ready," she said. "Wudu does the same for you before Salah."', think:{q:'What is wudu like in our story?', opts:['A game','Charging up before Salah','Going to sleep'], a:1, why:'Wudu gets us clean and ready for the meeting with Allah.'}},
   {scene:'🪣💧🤲', text:'Shahba went to the tap in the dark. She said Bismillah first, because we begin wudu with the name of Allah.'},
   {scene:'💧🚰😬', text:'She turned the tap too much. Mummy gently reminded her that we should not waste water, even if there is a lot of it.', think:{q:'How should we use water in wudu?', opts:['Let it run while we talk','Use only what we need','Pour as much as possible'], a:1, why:'Not wasting water is an etiquette of wudu.'}},
   {scene:'🕯️🧼✨', text:'By candlelight Shahba washed in order, carefully, with no idle talk. She felt fresh, as if her own battery were full.'},
   {scene:'🌟🕌', text:'Shahba learned that on the Day of Judgment, believers will be recognised by the shining marks of wudu. Her tablet was dead but she was fully charged!', think:{q:'What do we do after wudu, as in the book?', opts:['Recite the post-wudu dua','Run to play outside','Forget about it'], a:0, why:'The book teaches us to recite the dua after wudu.'}}
  ]},
 words:[['Wudu','Washing parts of the body with clean water before Salah'],['Taharah','Cleanliness and purity'],['Bismillah','In the name of Allah, said before we begin'],['Miswak','A tooth stick, a Sunnah of cleanliness'],['Israf','Wasting, which we avoid even with water']],
 scenarios:[
  {q:'What would you do? You are about to pray but your hands have just touched the dirt.', opts:['Pray anyway quickly','Clean up and do wudu properly first','Ask someone else to pray for me'], a:1, why:'Salah needs us to be clean, so we make wudu.'},
  {q:'What would you do? The tap is running and your brother is calling you.', opts:['Leave it running','Pour water on the plants','Turn it off while I answer'], a:2, why:'Saving water is part of the manners of wudu.'},
  {q:'What would you do? You are making wudu and a friend wants to chat about the cricket match.', opts:['Chat and laugh the whole time','Say, "Let me finish wudu, then we talk"','Ignore him forever'], a:1, why:'Avoiding idle talk is an adab of wudu.'}],
 sort:{title:'Wudu Manners', left:'Good manners', right:'Not good', items:[['Say Bismillah',0],['Waste water',1],['Follow the proper order',0],['Chat about games',1],['Recite the dua after',0],['Skip it because I am rushing',1]]},
 tryToday:'Make wudu today with Bismillah, in order, and without wasting water.',
 teachBack:'Show a sibling how wudu is like charging a phone, and tell them the manners of wudu.',
 ayat:{tr:'Meaning: The Prophet ﷺ said that cleanliness is half of faith.', ref:'Sahih Muslim 223'},
 teacherNote:'Reuses data.js: Bismillah, order, no wasting, miswak, dua after wudu, marks of wudu. We deliberately do not list the fard acts of wudu because they differ by school (Hanafi vs others); please teach your own method. The "marks of wudu" hadith is from the book.'
},
{
 id:'adhan', district:'ibadah', emoji:'📢', term:'Adhan — The Call', ar:'أذان',
 tagline:'The most beautiful call in the world', lesson:'2(b)(2)', hero:'bilal',
 crux:'The adhan is the call that tells us it is time to pray.',
 analogy:'A school bell tells everyone class has begun. The adhan is the bell of the whole neighbourhood! A muezzin calls out, and everyone knows it is time to go and meet Allah.',
 story:{
  title:'Bilal Calls the Adhan', cast:['🧔🏿 Bilal (RA)','🕌 Madinah','🌤️ The Sky'],
  frames:[
   {scene:'🏜️🕌🌴', text:'After the Hijrah, the Muslims built a mosque in Madinah. They now needed a way to call everyone together for prayer.'},
   {scene:'📣🕌', text:'The adhan was set up as the call to prayer. It is made of simple words that praise Allah and invite everyone to Salah.'},
   {scene:'🧔🏿🎙️', text:'Bilal (RA), a Companion with a beautiful and strong voice, became the first muezzin. His voice rose over the roofs of Madinah.', think:{q:'Who was the first muezzin?', opts:['Hazrat Umar (RA)','Hazrat Bilal (RA)','Hazrat Abu Bakr (RA)'], a:1, why:'The book tells us Hazrat Bilal (RA) was the first muezzin.'}},
   {scene:'🏙️🕋✨', text:'Years later, when Makkah was opened, Bilal (RA) called the adhan from the roof of the Kaaba. It was a moment people never forgot.'},
   {scene:'🏠📻🙂', text:'Today a little girl named Shahba hears the adhan from her window in Lahore. She stops her game and says the words with the muezzin.', think:{q:'What do we say when we hear "Hayya ala-s-Salah"?', opts:['La hawla wa la quwwata illa billah','Nothing at all','Allahu Akbar again'], a:0, why:'The book teaches this reply to "Come to prayer".'}},
   {scene:'🕌🚶‍♂️🚶‍♀️', text:'The adhan is for calling. The iqamah is a second call, just before the congregation stands to pray. Both bring people together.', think:{q:'Which call comes right before the congregational prayer begins?', opts:['Durood','Iqamah','Thana'], a:1, why:'The iqamah is called right before the prayer starts.'}}
  ]},
 words:[['Adhan','The call to prayer'],['Muezzin','The person who calls the adhan'],['Iqamah','The call just before the congregational prayer'],['Hayya ala-s-Salah','"Come to prayer!"'],['Allahu Akbar','Allah is the Greatest']],
 scenarios:[
  {q:'What would you do? You hear the adhan while watching your favourite cartoon.', opts:['Turn up the volume','Pause, listen quietly and answer the muezzin','Run out the door'], a:1, why:'We listen and repeat after the muezzin, as taught.'},
  {q:'What would you do? You want to be a muezzin when you grow up. What do you need most?', opts:['A big loudspeaker','A sincere heart and a clear voice','To be the tallest'], a:1, why:'The muezzin calls for Allah with a clear, kind voice.'},
  {q:'What would you do? Your friend says the adhan is just noise.', opts:['Argue loudly','Kindly explain it is the call to meet Allah','Ignore him'], a:1, why:'We explain kindly with good manners.'}],
 sort:{title:'Adhan or Iqamah?', left:'Adhan', right:'Iqamah', items:[['Called from the mosque to tell people to come',0],['Called just before the congregation begins',1],['Said by the muezzin',0],['The last call before the Imam starts',1],['Bilal (RA) was the first to call it',0],['Marks the start of the prayer',1]]},
 tryToday:'Next time you hear the adhan, stop what you are doing and listen to it quietly.',
 teachBack:'Explain to someone at home who called the first adhan and what the adhan means.',
 ayat:{tr:'Meaning: The Prophet ﷺ taught us that when we hear the muezzin, we should repeat what he says.', ref:'Sahih al-Bukhari 611'},
 teacherNote:'Facts used: Bilal (RA) as first muezzin and adhan from the Kaaba at the opening of Makkah (well known). The reply "La hawla..." is from data.js. The exact adhan words and the post-adhan dua are not quoted here. The adhan was set up in Madinah; we do not retell how it was chosen.'
},
{
 id:'qiblah', district:'ibadah', emoji:'🧭', term:'Qiblah — One Direction', ar:'قبلة',
 tagline:'All Muslims face the same home', lesson:'2(b)(5)', hero:'ibrahim',
 crux:'The Qiblah is the Kaaba, the one centre we all face in Salah.',
 analogy:'Think of a bicycle wheel. All the spokes point to the hub in the middle. The Kaaba is the hub, and every Muslim in the world is a spoke! North, south, east or west, we all point to one home.',
 story:{
  title:'Hamdaan Finds the Qiblah', cast:['👦 Hamdaan','👰 Cousin Sana','🧭 Phone compass'],
  frames:[
   {scene:'💍🏨🎉', text:'Hamdaan was at his cousin Amna\'s wedding in a big hotel. When Zuhr came, he realised he did not know which way to pray!'},
   {scene:'📱🧭', text:'He opened a compass on his phone. The needle swung round and pointed at the Kaaba in Makkah.', think:{q:'Where is the Kaaba?', opts:['Madinah','Makkah','Cairo'], a:1, why:'The Kaaba is in Makkah.'}},
   {scene:'🕋👨‍👦', text:'Hamdaan\'s uncle told him that Ibrahim (AS) and his son Isma\'il (AS) built the Kaaba. It is the House that Allah told us to face.'},
   {scene:'🏛️➡️🕋', text:'The Muslims at first prayed towards Masjid al-Aqsa in Jerusalem for 16 or 17 months. Then the Qiblah changed to the Kaaba in 2 AH.', think:{q:'What was the first Qiblah of the Muslims?', opts:['Masjid al-Aqsa in Jerusalem','The Cave of Hira','Taif'], a:0, why:'The first Qiblah was Masjid al-Aqsa, before it changed to the Kaaba.'}},
   {scene:'🌍🧍‍♂️🧍‍♀️', text:'Hamdaan imagined all the Muslims on the planet, in houses, buses, planes and fields, standing as one big circle around the Kaaba.'},
   {scene:'🕌🙂', text:'Hamdaan stood and prayed facing the Kaaba. He felt he was part of something much bigger than a wedding hall.', think:{q:'Why do all Muslims face the same direction?', opts:['It is nearest to the sun','It shows we are one community','It is just a random choice'], a:1, why:'Facing one Qiblah unites us as one Ummah.'}}
  ]},
 words:[['Qiblah','The direction of the Kaaba that we face in Salah'],['Kaaba','The House of Allah in Makkah'],['Masjid','A mosque, a place for prostration and prayer'],['Makkah','The city where the Kaaba stands'],['Compass','A tool that helps us find direction']],
 scenarios:[
  {q:'What would you do? You are at a friend\'s house and you do not know the Qiblah direction.', opts:['Guess randomly and never think again','Ask the elders or use a compass or app to check','Skip the prayer'], a:1, why:'We should make an effort to find the Qiblah.'},
  {q:'What would you do? A younger cousin asks, "Why do we all face one way?"', opts:['Because it is the Kaaba, the one centre of Muslims','Because the sun is there','I do not know, stop asking'], a:0, why:'Kaaba is the centre that unites us.'},
  {q:'What would you do? You are travelling and your phone has no battery.', opts:['Do not pray','Ask someone, look for a mosque nearby, or use the sun as a clue','Pick any direction'], a:1, why:'We try our best to find it.'}],
 sort:{title:'Qiblah Facts', left:'True', right:'Not True', items:[['The Kaaba is in Makkah',0],['The Qiblah is Cairo',1],['The first Qiblah was Masjid al-Aqsa',0],['The Qiblah changed in 2 AH',0],['Each Muslim picks any direction',1],['Muslims face the Kaaba in Salah',0]]},
 tryToday:'Find the Qiblah direction in your home and show it to a family member.',
 teachBack:'Draw a wheel with the Kaaba in the middle and explain it to someone at home.',
 ayat:{tr:'Meaning: Allah tells the Prophet ﷺ to turn his face towards the Sacred Mosque.', ref:'Quran 2:144'},
 teacherNote:'From data.js: Qiblah is the Kaaba, in Makkah; first Qiblah was Masjid al-Aqsa for 16/17 months; change in 2 AH. Ibrahim (AS) and Isma\'il (AS) raising the Kaaba is from Quran 2:127. Rules about unknown Qiblah while travelling differ slightly by school.'
},
{
 id:'niyyah', district:'ibadah', emoji:'💖', term:'Niyyah — What is in my heart', ar:'نية',
 tagline:'Why we do it matters most', lesson:'1(d)', hero:'muhammad',
 crux:'Allah looks at why we do things, so we do good for His sake.',
 analogy:'Two kids can both carry a heavy bag for an old aunty. One does it to be kind, and one only for a sweet. The same action, but a different "why"! Niyyah is the "why" in our heart.',
 story:{
  title:'The Cricket Trophy', cast:['👦 Hamdaan','👧 Shahba','🏏 Cricket'],
  frames:[
   {scene:'🏏🏟️', text:'Hamdaan and Shahba were in the mohalla cricket final. Hamdaan was a great batsman and wanted to score as many runs as possible.'},
   {scene:'💭❤️', text:'Before going in, Shahba whispered to herself, "I will play fairly and help my team, for Allah\'s sake." That was her niyyah.', think:{q:'What is niyyah?', opts:['What we wear','The reason or intention in our heart','A type of bat'], a:1, why:'Niyyah means the intention in our heart.'}},
   {scene:'🏏🙂🤝', text:'Hamdaan only wanted to show off. When his friend dropped a catch, Hamdaan laughed. Shahba said, "Never mind, good try!"'},
   {scene:'📜✨', text:'Their teacher reminded them of a hadith in Sahih al-Bukhari: actions are judged by intentions.', think:{q:'According to Bukhari 1, actions are judged by:', opts:['Wealth','Strength','Intentions'], a:2, why:'The hadith says actions are judged by intentions.'}},
   {scene:'🏆😕', text:'Hamdaan\'s team won, but he felt a bit empty. Shahba\'s team lost by one run, yet she felt happy because she had played kindly.'},
   {scene:'🔄🌟', text:'Hamdaan decided to fix his niyyah. Now, before each match, he says in his heart, "I play fairly for Allah\'s sake." Even a cricket game can become a good deed!', think:{q:'Can a normal action like playing become a good deed?', opts:['No, never','Yes, with a good intention','Only in the mosque'], a:1, why:'A good intention can make everyday things earn reward.'}}
  ]},
 words:[['Niyyah','The intention in our heart, our reason for doing something'],['Ikhlas','Doing a thing only for Allah, sincerely'],['Riya','Showing off so people will praise us'],['Sawab','Reward from Allah'],['Hadith','What the Prophet ﷺ said, did or approved']],
 scenarios:[
  {q:'What would you do? You are about to share your lunch with a new classmate.', opts:['Do it so everyone will clap for me','Do it to be kind, for Allah\'s sake','Do it only if the teacher is watching'], a:1, why:'A pure intention makes the act more valuable.'},
  {q:'What would you do? You want to wake up for Fajr. What should the niyyah be?', opts:['To please Allah','To win a star from mama','To show I am better than my brother'], a:0, why:'The best niyyah is to please Allah.'},
  {q:'What would you do? You realise you did a good deed just to show off.', opts:['Keep doing it that way','Say sorry to Allah and fix my intention','Stop all good deeds'], a:1, why:'We can always renew our niyyah.'}],
 sort:{title:'Good Niyyah or Not?', left:'Good intention', right:'Needs fixing', items:[['I help to please Allah',0],['I help only to be praised',1],['I study to learn and serve others',0],['I give charity so people will see',1],['I am kind to my sister for Allah',0],['I pray so the teacher notices',1]]},
 tryToday:'Before one ordinary thing today, like homework, quietly say in your heart, "I am doing this for Allah."',
 teachBack:'Tell your family the hadith that actions are judged by intentions, and give an example.',
 ayat:{tr:'Meaning: The Prophet ﷺ said that actions are judged by intentions.', ref:'Sahih al-Bukhari 1'},
 teacherNote:'The hadith about intentions and its Bukhari 1 reference come from data.js. This concept is about sincerity; not a lesson on rules of formal niyyah for specific acts of worship, which differ by school.'
},
{
 id:'dua', district:'ibadah', emoji:'🤲', term:'Dua — Talking to Allah', ar:'دعاء',
 tagline:'Allah is always near and listening', lesson:'1(e)', hero:'ayyub',
 crux:'Dua is asking Allah anytime, because He is near and hears us.',
 analogy:'Think of a loving parent who always says, "Come and tell me anything." Dua is exactly that. You can ask for big things, small things, even a lost pencil. You never need an appointment!',
 story:{
  title:'The Power Cut Dua', cast:['👧 Shahba','👦 Hamdaan','🥛 Milk'],
  frames:[
   {scene:'🍽️🏠', text:'At dinner time, Shahba said Bismillah. Her little brother Hamdaan did the same. In their home, dua comes before every bite.'},
   {scene:'🥛🙂', text:'When Mummy handed them milk, Shahba asked Allah to bless it and increase it for them. The dua for milk is a little different from the dua for food.', think:{q:'What do we ask for when drinking milk?', opts:['To turn it cold','To bless it and increase it for us','To change it to water'], a:1, why:'For milk we ask Allah to bless it and increase it for us.'}},
   {scene:'⚡🌑', text:'Suddenly there was a power cut! The fan stopped and it grew dark. Hamdaan felt scared and quietly said, "Ya Allah, help me."'},
   {scene:'🕯️🤲', text:'Shahba told him it is okay. We can talk to Allah in any language, at any time, in our own words. Hamdaan felt calmer.', think:{q:'Can we make dua in our own words?', opts:['No, only in special words','Yes, any time','Only on Fridays'], a:1, why:'We can always speak to Allah in our own words.'}},
   {scene:'💡😊', text:'Soon the lights came back. They smiled and said Alhamdulillah. Shahba said Allah answers in the best way and at the best time, so we keep asking.'},
   {scene:'🌟🌙', text:'Before sleeping, they made a dua for Mummy and Baba. Shahba felt safe because Allah is always close.', think:{q:'What is the best way to end a dua?', opts:['Thank Allah and keep trusting Him','Get angry if it is not answered','Forget about it'], a:0, why:'We trust that Allah knows what is best for us.'}}
  ]},
 words:[['Dua','Asking Allah for what we need and love'],['Alhamdulillah','All praise is for Allah'],['Ameen','O Allah, please accept it'],['Barakah','Extra blessing and goodness from Allah'],['Tawakkul','Trusting Allah after we do our part']],
 scenarios:[
  {q:'What would you do? You lose your favourite pen at school.', opts:['Cry and blame everyone','Look for it and ask Allah to help me find it','Pretend I never had it'], a:1, why:'We try our best and ask Allah for help.'},
  {q:'What would you do? You made dua but it was not answered yet.', opts:['Stop praying for ever','Keep asking, trusting Allah knows best','Say that Allah does not hear'], a:1, why:'Allah always hears and decides what is best.'},
  {q:'What would you do? Your friend is sick.', opts:['Make dua for him','Say nothing','Make fun of him'], a:0, why:'Dua for others is a gift of love.'}],
 tryToday:'Make a dua in your own words today, and say the dua before and after you eat.',
 teachBack:'Explain to a family member that Allah is close and that we can speak to Him any time.',
 ayat:{tr:'Meaning: Allah says that He is near and answers the one who calls on Him.', ref:'Quran 2:186'},
 teacherNote:'The milk and food duas are in data.js, not quoted here to avoid errors. Ayyub (AS) is chosen as hero because he is well known for patience and for calling on his Lord in hardship (Quran 21:83). Teach duas from the book in Arabic with a parent.'
},
{
 id:'walidayn', district:'haqooq', emoji:'👩‍👦', term:'Parents — Heaven at Their Feet', ar:'والدين',
 tagline:'Kindness to Mummy and Baba first', lesson:'5(1)', hero:'asma',
 crux:'Be kind and respectful to your parents, because they are a gift from Allah.',
 analogy:'When you were a baby, your parents carried you, fed you and stayed up all night. It is like they planted a tree for you. When you grow up, you give them back with kindness and care.',
 story:{
  title:'Shahba and the Late Night Tea', cast:['👧 Shahba','👩 Mummy','👨 Baba'],
  frames:[
   {scene:'🌙🏠🧸', text:'Shahba was tired after school and wanted to sleep early. But Mummy had a headache and was still working in the kitchen.'},
   {scene:'😮‍💨🍵', text:'Shahba felt like saying "Uff!" but she remembered that the Quran says we should not even say "uff" to our parents.', think:{q:'What does the Quran teach about saying "uff" to parents?', opts:['It is fine if we are tired','We should not say it','Only say it sometimes'], a:1, why:'Saying "uff" to parents is not allowed.'}},
   {scene:'👧🍵❤️', text:'Instead she made Mummy a cup of tea and gave her a gentle massage. Mummy smiled, and her headache felt lighter.'},
   {scene:'🌟🦶', text:'Shahba remembered a saying of the Prophet ﷺ that Paradise lies at the feet of the mother. It was such a sweet thought!', think:{q:'Paradise lies at the feet of the:', opts:['Neighbour','Mother','Traveller'], a:1, why:'The hadith in the book says Paradise lies at the feet of the mother.'}},
   {scene:'👨🚗🛵', text:'The next morning Baba was late for work. Shahba brought his keys and wished him a safe trip. Baba gave her a big hug.'},
   {scene:'🤲👨‍👩‍👧', text:'That night Shahba asked Allah to bless her parents. She knew that a loving child is the best gift her parents could have.', think:{q:'What is a lovely thing to do for parents?', opts:['Make dua for them','Ignore their calls','Argue with them'], a:0, why:'Dua is a great gift for parents.'}}
  ]},
 words:[['Walidayn','Mother and father together'],['Uff','A small sound of annoyance that we must not say to parents'],['Ihsan','Doing something beautiful and kind'],['Birr','Being good and dutiful to parents'],['Barakah','Blessings that come from kindness']],
 scenarios:[
  {q:'What would you do? Mummy calls while you are playing a game.', opts:['Pretend I did not hear','Say, "Coming, Mummy!" and go to her','Say "uff" and keep playing'], a:1, why:'Answering parents politely is respect.'},
  {q:'What would you do? You and Baba disagree about something.', opts:['Shout at him','Speak gently and respectfully','Stop talking to him'], a:1, why:'We can disagree with good manners.'},
  {q:'What would you do? Your parents are old and need help carrying bags.', opts:['Help them happily','Tell them to ask a servant','Stay in my room'], a:0, why:'Helping with joy is part of ihsan.'}],
 sort:{title:'Kind or Unkind to Parents?', left:'Kind', right:'Unkind', items:[['Say "yes Mummy" politely',0],['Say "uff" when asked to help',1],['Make dua for them',0],['Raise my voice at Baba',1],['Help without being asked',0],['Ignore their call',1]]},
 tryToday:'Do one surprise favour for Mummy or Baba today, and say a dua for them tonight.',
 teachBack:'Tell your parents one thing you love about them and the hadith about Paradise at the mother\'s feet.',
 ayat:{tr:'Meaning: Allah commands us to be kind to our parents and never to say "uff" to them.', ref:'Quran 17:23'},
 teacherNote:'Uses data.js lesson 5(1): Paradise at the feet of the mother, saying "uff" is not allowed. The hero Asma (RA) is chosen as a role model of a daughter\'s care; we do not narrate her story. Parents may want to add that obeying parents has limits when they ask for something against Allah\'s commands.'
},
{
 id:'silah', district:'haqooq', emoji:'🏘️', term:'Relatives & Neighbours', ar:'',
 tagline:'Keep ties with family and neighbours', lesson:'5(1)', hero:'muhammad',
 crux:'Good Muslims keep ties with relatives and are kind to neighbours.',
 analogy:'Imagine a big net made of ropes. Each rope is a relative or a neighbour. If we cut ropes, the net gets weak. When we keep visiting and caring, the net stays strong and everyone is safe.',
 story:{
  title:'Shahba and the New Neighbours', cast:['👧 Shahba','👵 Dado','🏠 Neighbours'],
  frames:[
   {scene:'🚚🏠', text:'A new family moved in next door. Shahba saw a girl her age standing by the gate, looking shy.'},
   {scene:'🍲👧', text:'Mummy cooked an extra dish and sent Shahba to share it. Neighbours should be treated well, and the book says this verse of the Quran asks us to be good to neighbours.', think:{q:'Which verse tells us to be good to parents, relatives, orphans and neighbours?', opts:['Surah Al-Kawthar','Surah An-Nisa 36','Surah An-Nasr'], a:1, why:'Surah An-Nisa verse 36 mentions all of them.'}},
   {scene:'📖🌟', text:'Shahba learned that the Prophet ﷺ repeatedly received advice from Jibril (AS) about neighbours, until he thought they might be given a share of inheritance.'},
   {scene:'👵📞', text:'That Sunday, Shahba visited Dado. She had not seen her for a month. Dado hugged her tightly and the whole house felt warmer.', think:{q:'Keeping good ties with relatives is called:', opts:['Silah-e-Rahmi','Qat-e-Rahmi','Riya'], a:0, why:'Silah-e-Rahmi means keeping ties with relatives.'}},
   {scene:'🎂👨‍👩‍👧‍👦', text:'At her cousin\'s wedding, Shahba met many relatives. She greeted them with Salam and thanked them for coming.'},
   {scene:'✂️🚫', text:'Shahba learned that cutting off relatives is a major sin. If we argue, we make up quickly and keep the rope strong.', think:{q:'What is the best way after a family argument?', opts:['Stop talking for years','Forgive and reconnect','Tell everyone about it'], a:1, why:'We keep ties and forgive, because cutting ties is a major sin.'}}
  ]},
 words:[['Silah-e-Rahmi','Keeping good ties with relatives'],['Jaar','A neighbour'],['Rahm','Mercy, and also the word for the family bond'],['Salam','The greeting of peace'],['Qat-e-Rahmi','Cutting family ties, which is a major sin']],
 scenarios:[
  {q:'What would you do? Your neighbour is sick and has no one to help.', opts:['Offer help and make dua for them','Keep the TV loud','Say it is not my problem'], a:0, why:'Caring for neighbours is a sign of faith.'},
  {q:'What would you do? A cousin said something rude at a wedding.', opts:['Never talk to her again','Forgive and talk kindly','Tell everyone about it'], a:1, why:'Forgiving keeps the family ties strong.'},
  {q:'What would you do? You have mangoes and a neighbour has none.', opts:['Eat them all myself','Share some with them','Hide them'], a:1, why:'Sharing builds love.'}],
 sort:{title:'Strong Rope or Cut Rope?', left:'Strong rope', right:'Cut rope', items:[['Visit Dado and Dada Abu',0],['Ignore a cousin forever',1],['Send food to neighbours',0],['Make noise late at night',1],['Greet everyone with Salam',0],['Gossip about relatives',1]]},
 tryToday:'Call or visit a relative today, or take a small dish or smile to a neighbour.',
 teachBack:'Tell a family member what Silah-e-Rahmi means and who you will visit this week.',
 ayat:{tr:'Meaning: Allah tells us to be good to parents, relatives, orphans, and neighbours near and far.', ref:'Quran 4:36'},
 teacherNote:'From data.js: Silah-e-Rahmi, An-Nisa 36, Jibril (AS) advising about neighbours, cutting ties is a major sin. The "share of inheritance" detail is from the well-known hadith in Bukhari and Muslim; please verify the wording before quoting. The hero field is the Prophet ﷺ as the model neighbour.'
},
{
 id:'ibad', district:'haqooq', emoji:'🐱', term:'Rights of People & Creatures', ar:'',
 tagline:'Be fair and kind to everyone', lesson:'5(1)', hero:'muhammad',
 crux:'Every person and every animal has rights, so we treat them kindly.',
 analogy:'Think of a shared playground. Everyone has a turn on the swing, and the little ones should not be pushed. Huquq-ul-Ibad means rights of Allah\'s servants: we play fair with everyone, and care for animals too.',
 story:{
  title:'Hamdaan and the Thirsty Cat', cast:['👦 Hamdaan','🐱 Cat','🧹 Helper Uncle'],
  frames:[
   {scene:'☀️🏠🐱', text:'It was a hot summer day in Karachi. Hamdaan saw a thin cat under a rickshaw, panting in the heat.'},
   {scene:'🥣💧', text:'Hamdaan brought a small bowl of fresh water and put it in the shade. The cat drank and purred.', think:{q:'Are animals also Allah\'s creatures with rights?', opts:['No, they do not matter','Yes, we must be kind to them','Only cats'], a:1, why:'Animals are Allah\'s creation and we should treat them kindly.'}},
   {scene:'🧹👨', text:'Later, Hamdaan saw the cleaning uncle who helps at school. He had worked all day in the sun. Hamdaan thanked him and handed him a cold drink.'},
   {scene:'📖❤️', text:'Hamdaan learned that the Prophet ﷺ taught us to treat workers and servants well: feed and clothe them as we do ourselves.', think:{q:'How should we treat servants, according to the hadith?', opts:['Feed and clothe them as ourselves','Give them less','Ignore them'], a:0, why:'Bukhari and Muslim say to feed and clothe them as we do ourselves.'}},
   {scene:'⚖️🛍️', text:'At the shop, the seller gave Hamdaan extra change by mistake. Hamdaan returned it, because honesty in trade is a right of others.'},
   {scene:'🌳🕊️', text:'In the park he did not break branches or throw wrappers. Hamdaan understood that taking care of the world is also a right of Allah\'s creation.', think:{q:'Which action respects the rights of others?', opts:['Returning extra change','Littering the park','Teasing the cat'], a:0, why:'Honesty and care are rights we owe to others.'}}
  ]},
 words:[['Huquq-ul-Ibad','The rights of Allah\'s servants, which means people'],['Haqq','A right that is owed to someone'],['Amanah','Something trusted to us that we must protect'],['Rahmah','Mercy and kindness'],['Adl','Justice and fairness']],
 scenarios:[
  {q:'What would you do? You see a classmate being left out of the game.', opts:['Invite him to join','Laugh with others','Walk away'], a:0, why:'Including others honours their right to kindness.'},
  {q:'What would you do? You borrowed a book and it got torn.', opts:['Hide it and say nothing','Tell the owner and say sorry, and offer to repair it','Blame the cat'], a:1, why:'We must return what we borrowed in good shape, and be honest.'},
  {q:'What would you do? Your friends want to throw stones at a stray dog.', opts:['Join them','Say, "Stop, animals feel pain too!"','Take a photo'], a:1, why:'Hurting animals is wrong.'}],
 sort:{title:'Gives Someone Their Right?', left:'Fair & kind', right:'Unfair', items:[['Feed a hungry stray cat',0],['Keep extra change',1],['Thank the helper uncle',0],['Throw rubbish in the park',1],['Return a borrowed pencil',0],['Be unkind to a worker',1]]},
 tryToday:'Do one kind thing for a person and one for an animal or plant today, like water for birds.',
 teachBack:'Explain to your family what "rights of Allah\'s servants" means and give an example.',
 ayat:{tr:'Meaning: The Prophet ﷺ taught that those who show mercy to others will be shown mercy by Allah.', ref:'Tirmidhi 1924'},
 teacherNote:'The servants hadith (Bukhari 6050; Muslim 1662) is in data.js. The lines about animals and the environment are general Islamic ethics that go beyond the book; please verify the hadith reference Tirmidhi 1924 if you plan to quote it.'
},
{
 id:'brotherhood', district:'haqooq', emoji:'🧡', term:'Brotherhood — One Family', ar:'',
 tagline:'Muslims are one big family', lesson:'7(2)', hero:'muhammad',
 crux:'Believers are like one family, helping each other with love.',
 analogy:'Imagine a big family dinner. Everyone passes the dishes, and nobody eats alone. The Muslim ummah is that big table. When one person is hungry or sad, the others make space and share.',
 story:{
  title:'Madinah Opens Its Doors', cast:['🕌 Madinah','🏠 Ansar','🧳 Muhajirun'],
  frames:[
   {scene:'🏜️🧳🚶', text:'When the Prophet ﷺ and the Muslims of Makkah moved to Madinah, many came with very little. They had left their homes and belongings behind.'},
   {scene:'🏠🤝', text:'The people of Madinah, called the Ansar, welcomed them with open hearts. The Ansar means "the helpers".', think:{q:'What does "Ansar" mean?', opts:['The helpers','The travellers','The traders'], a:0, why:'Ansar means helpers.'}},
   {scene:'🍞🥘', text:'The Prophet ﷺ paired Muslims of Makkah with Muslims of Madinah as brothers. Many Ansar shared their food, their homes and even their date farms.'},
   {scene:'🌴🕌', text:'The Muslims of Makkah worked hard, too. They did not just take. Soon they were building and trading in Madinah and helping the city grow.', think:{q:'What helped Muslims thrive in Madinah?', opts:['Everyone for themselves','Sharing and helping each other','Fighting over food'], a:1, why:'Brotherhood and cooperation made them strong.'}},
   {scene:'👧🧃👦', text:'Today in Shahba\'s school, a new boy named Hamdaan had no one to sit with at lunch. Shahba remembered Madinah and moved her bag so he could sit.'},
   {scene:'🌍💞', text:'Shahba told him that Muslims all over the world are like one family. She also remembered that brotherhood means avoiding arrogance and being humble.', think:{q:'Islamic brotherhood encourages unity and avoiding:', opts:['Sharing','Arrogance','Smiling'], a:1, why:'Unity grows when we avoid arrogance, as in the book.'}}
  ]},
 words:[['Ummah','The worldwide community of Muslims'],['Ukhuwwah','Brotherhood and sisterhood in faith'],['Ansar','The helpers of Madinah'],['Muhajirun','Those who migrated from Makkah to Madinah'],['Takabbur','Arrogance, which breaks brotherhood']],
 scenarios:[
  {q:'What would you do? A new student sits alone at lunch.', opts:['Invite them to sit with you','Ignore them','Make fun of their accent'], a:0, why:'Welcoming strangers is brotherhood.'},
  {q:'What would you do? Floods hit a village and your mosque starts collecting help.', opts:['Give what I can with my family','Say it is not my business','Post a joke online'], a:0, why:'We help others in need.'},
  {q:'What would you do? A classmate wins the quiz and you wanted to win.', opts:['Congratulate him warmly','Complain he cheated','Stay silent and sulk'], a:0, why:'We are happy for our brothers and avoid jealousy.'}],
 sort:{title:'Builds Brotherhood or Breaks It?', left:'Builds', right:'Breaks', items:[['Share my lunch',0],['Show off and feel superior',1],['Help in a flood relief drive',0],['Gossip about a friend',1],['Welcome a new student',0],['Laugh at someone\'s mistake',1]]},
 tryToday:'Do something for a Muslim friend or classmate today: share, include or help them.',
 teachBack:'Tell your family the story of the Ansar and the Muhajirun, and why we are one ummah.',
 ayat:{tr:'Meaning: Allah says that the believers are brothers, so make peace between them.', ref:'Quran 49:10'},
 teacherNote:'The Madinah brotherhood story is a well-known seerah fact (the pairing of Ansar and Muhajirun) and told without quoted speech. data.js lesson 7(2) mentions unity and avoiding arrogance. Please verify details with a trusted seerah source if the child asks for more.'
}
);
