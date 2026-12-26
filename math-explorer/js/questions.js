const rand=(a,b)=>Math.floor(Math.random()*(b-a+1))+a, pick=a=>a[rand(0,a.length-1)];
const f=n=>n.toLocaleString('en-US');
const one=(text,answer,hint,unit='')=>({text,answers:[answer],hint,unit});
const two=(text,labels,answers,hint)=>({text,labels,answers,hint});
const column=(a,b,op)=>`<div class="sum">${a}\n<span>${op} ${String(b).padStart(String(a).length)}</span></div>`;
const vertical=(text,a,b,op,ans,hint)=>({...one(text,ans,hint),html:column(a,b,op)});
const digits=ranges=>Number(ranges.map(([a,b])=>rand(a,b)).join(''));
function addSub(sub){
  const n=pick([2,3,4]);
  let a=digits([[1,4],...Array(n-1).fill([0,4])]), b=digits([[1,4],...Array(n-1).fill([0,4])]);
  if(sub){ // every top digit is at least the bottom digit, so no borrowing
    a=Number([...String(b)].map((d,i)=>rand(i?+d:+d+1,9)).join(''));
  }
  return vertical(sub?'Subtract:':'Add:',a,b,sub?'−':'+',sub?a-b:a+b,'Work one column at a time, starting from the ones.');
}
function convert(big,small,per){
  const x=rand(2,8), y=rand(10,per-5), t=x*per+y;
  return Math.random()<.5
    ? one(`Convert ${x} ${big} ${y} ${small} into ${small}.`,t,`1 ${big} = ${f(per)} ${small}.`,small)
    : two(`Convert ${f(t)} ${small} into ${big} and ${small}.`,[big,small],[x,y],`${f(per)} ${small} = 1 ${big}.`);
}
function word(text,a,b,op,unit){
  return {...one(text,op==='+'?a+b:a-b,op==='+'?'Put the amounts together.':'Take the used amount away.',unit)};
}
const GEN={
  place(){const n=rand(1000,9999),i=rand(0,3),d=+String(n)[i],m=10**(3-i);return one(`What is the value of the ${['thousands','hundreds','tens','ones'][i]} digit in ${f(n)}?`,d*m,`The digit is ${d}. Multiply it by ${f(m)}.`);},
  compare(){const a=rand(2000,8999),b=a+pick([-1000,-100,-10,-1,0,1,10,100,1000]);return {...one(`${f(a)}  ___  ${f(b)}`,a>b?'>':a<b?'<':'=','Compare from the thousands digit first.'),options:['<','>','=']};},
  pattern(){const s=pick([10,50,100,500,1000])*pick([1,-1]),a=s>0?rand(1000,4500):rand(5000,9500);return one(`Next number:\n${[0,1,2,3].map(i=>f(a+s*i)).join(', ')}, ___`,a+s*4,`The pattern changes by ${s} each time.`);},
  counting(){const s=pick([10,100,1000]),n=rand(100,9999-s);return one(`What is ${f(s)} more than ${f(n)}?`,n+s,`Add ${f(s)}.`);},
  add:()=>addSub(false), sub:()=>addSub(true),
  wpAddSub(){const add=Math.random()<.5,a=rand(3500,6500),b=rand(1100,3000);
    return {...word(add?`Sara has ${f(a)} stickers and gets ${f(b)} more. How many now?`:`A library has ${f(a)} books and lends ${f(b)}. How many are left?`,a,b,add?'+':'−',add?'stickers':'books'),chooseOp:add?'+':'−',nums:[a,b]};},
  tables(){const t=rand(6,9),m=rand(1,10);return one(`${t} × ${m} = ?`,t*m,`Count up in ${t}s.`);},
  divide(){const d=rand(6,9),q=rand(2,9);return one(`${d*q} ÷ ${d} = ?`,q,`${d} × what = ${d*q}?`);},
  remainder(){const d=rand(3,8),q=rand(3,9),r=rand(1,d-1);return two(`${d*q+r} ÷ ${d}`,['Quotient','Remainder'],[q,r],`Find the biggest multiple of ${d} that fits.`);},
  mult3(){const a=digits([[1,3],[1,4],[1,4]]),b=rand(2,5);return vertical('Multiply:',a,b,'×',a*b,'Multiply the ones, then tens, then hundreds.');},
  three(){const a=rand(2,4),b=rand(2,4),c=rand(2,5);return one(`(${a} × ${b}) × ${c} = ?`,a*b*c,'Do the brackets first.');},
  divBig(){const d=rand(2,5),q=rand(11,45);return one(`${d*q} ÷ ${d} = ?`,q,'Divide the tens, then the ones.');},
  halves(){const n=rand(12,65);return Math.random()<.5?one(`Double ${n}?`,n*2,'Add the number to itself.'):one(`Half of ${n*2}?`,n,'Share it into 2 equal parts.');},
  wpMultDiv(){const g=rand(4,9),e=rand(6,9);return Math.random()<.5?one(`Each box has ${e} cupcakes. How many are in ${g} boxes?`,g*e,'Multiply.','cupcakes'):one(`${g*e} marbles are shared by ${g} friends. How many each?`,e,'Divide.','marbles');},
  length:()=>convert('m','cm',100), km:()=>convert('km','m',1000), mass:()=>convert('kg','g',1000), volume:()=>convert('L','mL',1000),
  wpLength(){const a=rand(120,450),b=rand(150,380);return word(`A blue ribbon is ${a} cm and a red one is ${b} cm. Total length?`,a,b,'+','cm');},
  wpMass(){const a=rand(1500,3500),b=rand(400,1200);return word(`A bag holds ${f(a)} g of rice. ${f(b)} g is used. How much is left?`,a,b,'−','g');},
  wpVolume(){const a=rand(1200,2500),b=rand(250,900);return word(`A jug holds ${f(a)} mL of juice. ${b} mL is poured out. How much is left?`,a,b,'−','mL');}
};
const CHAPTERS=[
  ['Numbers to 10 000','#3b82f6',{place:'Place value',compare:'Comparing',pattern:'Patterns',counting:'Counting'}],
  ['Addition and subtraction','#8b5cf6',{add:'Addition',sub:'Subtraction',wpAddSub:'Word problems'}],
  ['Multiplication and division','#db2777',{tables:'Tables 6 to 9',divide:'Dividing by 6 to 9',remainder:'Remainders',mult3:'3-digit multiplying',three:'3 numbers',divBig:'Larger division',halves:'Doubles and halves',wpMultDiv:'Word problems'}],
  ['Length','#0d9488',{length:'Metres and cm',km:'Kilometres and m',wpLength:'Word problems'}],
  ['Mass','#d97706',{mass:'Kilograms and grams',wpMass:'Word problems'}],
  ['Volume','#0891b2',{volume:'Litres and mL',wpVolume:'Word problems'}]
];
