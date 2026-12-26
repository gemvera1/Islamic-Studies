const $=id=>document.getElementById(id), KEY='g3_math_explorer_stats_v1';
let stats={stars:0,streak:0,solved:0};
try{Object.assign(stats,JSON.parse(localStorage.getItem(KEY)));}catch{}
let chapter,topic,q,count,correct,done,op;
const run = globalThis.crypto?.randomUUID?.() || String(Date.now());
const outcomes = new Map();
function shell(){
  try { return window.parent !== window ? window.parent.missionShell : null; }
  catch { return null; }
}
function mascot(mood) {
  document.dispatchEvent(new CustomEvent("mission:mascot",{detail:mood}));
}
function recordAnswer(ok) {
  try {
    const now = new Date();
    const date = [now.getFullYear(),now.getMonth()+1,now.getDate()]
      .map(part=>String(part).padStart(2,"0")).join("-");
    const key = "mission-control.activity.math." + date;
    const log = JSON.parse(localStorage.getItem(key) || "{}");
    const title = CHAPTERS[chapter][0] + " · " + $('badge').textContent;
    const id = run + "/" + date + "/" + chapter + "/" + $('badge').textContent;
    const previous = outcomes.get(id) || {};
    const attempts = (previous.attempts || 0) + 1;
    const solved = (previous.solved || 0) + Number(ok);
    log[id] = {topic:title,result:solved+" of "+attempts+" answered correctly",attempts,solved,at:now.getTime()};
    outcomes.set(id,log[id]);
    localStorage.setItem(key,JSON.stringify(log));
  } catch {}
}
function save(){for(const k in stats)$(k).textContent=stats[k];try{shell()?.save?.("math",stats,location.hash);localStorage.setItem(KEY,JSON.stringify(stats));}catch{}}
$('menu').innerHTML=CHAPTERS.map(([title,color,topics],i)=>`<article class="card" style="--c:${color}"><h2>${i+1}. ${title}</h2>${Object.entries(topics).map(([id,name])=>`<button data-start="${i}:${id}">${name}</button>`).join('')}<button class="primary" data-start="${i}:mixed">Practise all</button></article>`).join('');
function start(){count=correct=0;$('menu').hidden=$('win').hidden=true;$('practice').hidden=$('quiz').hidden=false;Pad.fit();next();}
function next(){
  const topics=CHAPTERS[chapter][2], id=topic==='mixed'?pick(Object.keys(topics)):topic;
  q=GEN[id](); done=false; op=null;
  $('badge').textContent=topics[id];
  $('question').textContent=q.text;
  if(q.html)$('question').innerHTML+=`\n${q.html}`;
  const inputs=q.answers.map((_,i)=>`<label>${q.labels?q.labels[i]+' ':''}<input type="number" aria-label="Answer"></label>`).join('');
  $('controls').innerHTML=q.options?q.options.map(o=>`<button data-op="${o}">${o}</button>`).join(''):
    (q.chooseOp?'<span>Choose:</span><button data-op="+">+</button><button data-op="−">−</button>':'')+inputs+(q.unit||'');
  $('feedback').textContent='';$('check').hidden=false;$('next').hidden=true;
  progress();Pad.clear();
}
function progress(){$('bar').value=count;$('count').textContent=`Progress: ${count} / 10`;}
function say(text,cls){$('feedback').textContent=text;$('feedback').className=cls||'';}
function check(){
  if(done)return;
  const vals=[...document.querySelectorAll('#controls input')].map(i=>i.value.trim());
  if(q.options?!op:vals.includes('')) return say('Enter your answer first.');
  if(q.chooseOp&&!op) return say('Choose + or − first.');
  const ok=q.options?op===q.answers[0]:vals.every((v,i)=>+v===q.answers[i])&&(!q.chooseOp||op===q.chooseOp);
  done=true;count++;
  if(ok){correct++;stats.solved++;stats.streak++;const s=stats.streak>=3?2:1;stats.stars+=s;say(`Correct! +${s} ⭐`,'good');}
  else{stats.streak=0;say(`Not quite. The answer is ${q.chooseOp?q.chooseOp+' gives ':''}${q.answers.join(', ')}. ${q.hint}`,'bad');}
  document.querySelectorAll('#controls input,#controls button').forEach(e=>e.disabled=true);
  $('check').hidden=true;$('next').hidden=false;$('next').textContent=count<10?'Next question':'See your result';
  recordAnswer(ok);mascot(ok?"proud":"thinking");progress();save();$('next').focus();
}
function advance(){
  if(count<10)return next();
  stats.stars+=5;mascot('party');save();$('quiz').hidden=true;$('win').hidden=false;
  $('summary').textContent=`${correct} of 10 correct, plus 5 bonus stars.`;
}
const ACT={check,next:advance,again:start,hint:()=>{if(!done){say(q.hint);mascot('reading');}},home:()=>{$('practice').hidden=true;$('menu').hidden=false;}};
document.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b)return;
  const d=b.dataset;
  if(d.start){const[c,t]=d.start.split(':');chapter=+c;topic=t;start();}
  else if(d.act)ACT[d.act]();
  else if(d.pad)d.pad==='clear'?Pad.clear():Pad.use(d.pad);
  else if(d.op){op=d.op;document.querySelectorAll('[data-op]').forEach(x=>x.classList.toggle('on',x===b));}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();check();}});
save();
