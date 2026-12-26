// Chapters 7 to 13
const art=(body,w=140,h=100)=>`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" stroke="currentColor" stroke-width="4" fill="none">${body}</svg>`;
const line=(a,b,c,d)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`;
const label=(x,y,t)=>`<text x="${x}" y="${y}" fill="currentColor" stroke="none" font-size="12" text-anchor="middle">${t}</text>`;
const choose=(text,options,answer,hint,html)=>({text,options,answers:[answer],hint,html});
const pic=(q,html)=>({...q,html});
function rect(area){
  const l=rand(3,9),w=rand(2,6);
  return pic(one(`Find the ${area?'area':'perimeter'} of the rectangle.`,area?l*w:2*(l+w),area?'Multiply length by width.':'Add all four sides.',area?'cm²':'cm'),
    art(`<rect x="10" y="10" width="${l*14}" height="${w*12}"/>`+label(10+l*7,w*12+26,l+' cm')+label(l*14+32,14+w*6,w+' cm'),190,110));
}
function fraction(sub){
  const d=rand(5,10),a=sub?rand(3,d-1):rand(1,Math.floor(d/2)),b=sub?rand(1,a-1):rand(1,d-a-1);
  return one(`${a}/${d} ${sub?'−':'+'} ${b}/${d} = ?/${d}`,sub?a-b:a+b,'Work with the top numbers only.','/'+d);
}
function money(sub){
  const b=rand(2,30)*5,a=sub?b+rand(5,60)*5:rand(10,150)*5;
  return {...vertical(sub?'Subtract the rupees:':'Add the rupees:',a,b,sub?'−':'+',sub?a-b:a+b,'Start with the ones.'),unit:'Rs.'};
}
Object.assign(GEN,{
  moneyAdd:()=>money(false), moneySub:()=>money(true),
  wpMoney(){const add=Math.random()<.5,a=add?rand(10,70)*5:pick([500,1000]),b=rand(10,70)*5;
    return {...word(add?`Ali buys a book for Rs. ${a} and juice for Rs. ${b}. How much does he spend?`:`Sara has Rs. ${a} and spends Rs. ${b}. How much is left?`,a,b,add?'+':'−','Rs.'),chooseOp:add?'+':'−'};},
  graph(){const names=['Apples','Mangoes','Bananas','Oranges'],v=names.map(()=>rand(2,10)*5),i=rand(0,3);
    return pic(one(`How many ${names[i].toLowerCase()} are there?`,v[i],'Find that bar and read its number.'),
      art(v.map((n,k)=>`<rect x="${10+k*75}" y="${120-n*2}" width="45" height="${n*2}"/>`+label(32+k*75,112-n*2,n)+label(32+k*75,138,names[k])).join(''),310,145));},
  equivalent(){const d=rand(2,5),n=rand(1,d-1),m=rand(2,4);return one(`${n}/${d} = ?/${d*m}`,n*m,`The bottom was multiplied by ${m}.`);},
  compareFrac(){const d=rand(4,8),a=rand(1,d-1),b=rand(1,d-1);return choose(`${a}/${d}  ___  ${b}/${d}`,['<','>','='],a>b?'>':a<b?'<':'=','Compare the top numbers.');},
  addFrac:()=>fraction(false), subFrac:()=>fraction(true),
  clock(){const h=rand(1,12),m=rand(0,11)*5,hand=(deg,len)=>`<line x1="70" y1="70" x2="70" y2="${70-len}" transform="rotate(${deg} 70 70)"/>`;
    return pic(two('What time does the clock show?',['Hour','Minutes'],[h,m],'The short hand shows the hour.'),
      art('<circle cx="70" cy="70" r="64"/>'+label(70,22,12)+label(124,74,3)+label(70,126,6)+label(16,74,9)+hand(h%12*30+m/2,30)+hand(m*6,48),140,140));},
  duration(){const h=rand(1,9),m=pick([15,30,45]);return one(`A cartoon runs from ${h}:00 to ${h}:${m}. How long is it?`,m,'Count the minutes.','minutes');},
  toMinutes(){const h=rand(1,4),m=pick([10,15,20,30,45]);return one(`${h} h ${m} min = ? minutes`,h*60+m,'1 hour is 60 minutes.','minutes');},
  wpTime(){const s=rand(2,6),a=rand(1,3);return one(`Zain starts at ${s}:00 PM and studies for ${a} h. At what hour does he finish?`,s+a,'Count on from the start.',':00 PM');},
  angle(){const [name,x,y]=pick([['Acute',90,30],['Right',40,20],['Obtuse',10,35]]);
    return choose('What type of angle is this?',['Acute','Right','Obtuse'],name,'A right angle is a square corner.',art(line(40,90,120,90)+line(40,90,x,y)));},
  lines(){const p=Math.random()<.5;return choose('Parallel or perpendicular?',['Parallel','Perpendicular'],p?'Parallel':'Perpendicular','Parallel lines never meet.',art(p?line(20,35,120,35)+line(20,65,120,65):line(70,15,70,80)+line(20,80,120,80)));},
  direction(){const v=Math.random()<.5;return choose('Vertical or horizontal?',['Vertical','Horizontal'],v?'Vertical':'Horizontal','Vertical goes up and down.',art(v?line(70,10,70,90):line(20,50,120,50)));},
  grid(){const c=rand(0,2),r=rand(1,3),at=(x,y)=>'ABC'[x]+y,ans=at(c,r),opts=new Set([ans]);while(opts.size<3)opts.add(at(rand(0,2),rand(1,3)));
    let g='';for(let x=0;x<3;x++){g+=label(45+x*35,125,'ABC'[x])+label(14,95-x*35,x+1);for(let y=0;y<3;y++)g+=`<rect x="${28+x*35}" y="${y*35+3}" width="35" height="35"/>`;}
    return choose('Where is the star?',[...opts].sort(),ans,'Read the letter first, then the number.',art(g+label(45+c*35,25+(3-r)*35,'⭐'),140,130));},
  perimeter:()=>rect(false), area:()=>rect(true)
});
CHAPTERS.push(
  ['Money (Rs.)','#16a34a',{moneyAdd:'Adding money',moneySub:'Subtracting money',wpMoney:'Word problems'}],
  ['Bar graphs','#ea580c',{graph:'Reading bar graphs'}],
  ['Fractions','#e11d48',{equivalent:'Equivalent',compareFrac:'Comparing',addFrac:'Adding',subFrac:'Subtracting'}],
  ['Time','#0284c7',{clock:'Telling time',duration:'Duration',toMinutes:'Hours and minutes',wpTime:'Word problems'}],
  ['Angles','#7c3aed',{angle:'Acute, right, obtuse'}],
  ['Lines and grids','#4f46e5',{lines:'Parallel and perpendicular',direction:'Vertical and horizontal',grid:'Grid references'}],
  ['Area and perimeter','#0d9488',{perimeter:'Perimeter',area:'Area'}]
);
