/* Preguntas de Primaria (1º a 6º): generadores y bancos por asignatura */
var APP=(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rd=(x,d=3)=>Math.round(x*10**d)/10**d;
const fmt=n=>typeof n==='number'?n.toLocaleString('es-ES',{maximumFractionDigits:3}):String(n);
function mc(q,a,wr,x){a=fmt(a);const o=[a];for(const w of shuf(wr.map(fmt))){if(o.length>=4)break;if(w&&w!=='NaN'&&!o.includes(w))o.push(w)}return Object.assign({q,a,o:shuf(o)},x||{})}
const near=(n,st=1)=>[n+st,n-st,n+2*st,n-2*st,n+10*st,n-10*st,n+1,n-1,n+10,n-10].map(v=>rd(v)).filter(v=>v>=0&&v!==n);
const lines=s=>s.trim().split('\n').map(l=>l.trim()).filter(Boolean);
const bank=s=>{const L=lines(s).map(l=>l.split('|'));return()=>{const[q,a,...w]=pick(L);return mc(q,a,w)}};
const pairs=s=>s.split(';').map(p=>p.trim().split('|'));

/* ---------- RELOJES ---------- */
const NUM=['twelve','one','two','three','four','five','six','seven','eight','nine','ten','eleven'];
const MW={5:'five',10:'ten',15:'quarter',20:'twenty',25:'twenty-five',30:'half'};
const enT=(h,m)=>{const hn=NUM[h%12];if(!m)return hn+" o'clock";if(m<=30)return MW[m]+' past '+hn;return MW[60-m]+' to '+NUM[(h+1)%12]};
const HN=['doce','una','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once'];
const MS={5:'cinco',10:'diez',15:'cuarto',20:'veinte',25:'veinticinco',30:'media'};
const art=h=>h%12===1?'la':'las';
const esT=(h,m)=>{if(!m)return`${art(h)} ${HN[h%12]} en punto`;if(m<=30)return`${art(h)} ${HN[h%12]} y ${MS[m]}`;return`${art(h+1)} ${HN[(h+1)%12]} menos ${MS[60-m]}`};
const part=h=>h<12?'in the morning':h<18?'in the afternoon':h<21?'in the evening':'at night';
const MINS={1:[0,30],2:[0,15,30,45],3:[0,5,10,15,20,25,30,35,40,45,50,55]};
const lvl=c=>c<=2?(c===1?1:2):3;
const ACT=[['I wake up','Me levanto',6,8],['I have breakfast','Desayuno',7,8],['I go to school','Voy al colegio',8,9],['I have a break','Tengo el recreo',10,11],['I have lunch','Como',13,14],['I go home','Vuelvo a casa',16,17],['I do my homework','Hago los deberes',17,18],['I play with my friends','Juego con mis amigos',17,19],['I watch TV','Veo la tele',18,19],['I have a shower','Me ducho',19,20],['I have dinner','Ceno',20,21],['I brush my teeth','Me lavo los dientes',21,21],['I read a book','Leo un libro',21,21],['I go to bed','Me voy a la cama',21,22],['On Saturday I go swimming','El sábado voy a nadar',10,12],['On Sunday I visit my grandparents','El domingo visito a mis abuelos',12,13]];
function clockWr(f,h,m,mins){const c=[];for(const x of mins)c.push(f(h,x));for(const x of MINS[2])c.push(f(h,x));c.push(f(h+1,m),f(h+11,m),f(h,(60-m)%60),f(h+1,(60-m)%60));return c}
function enClock(c){const a=pick(ACT),mins=MINS[lvl(c)];let h=R(a[2],a[3]),m=pick(mins);if(h===a[3]&&a[3]>a[2]&&m>30)m=0;
 const full=`${a[0]} at ${enT(h,m)} ${part(h)}.`;
 return mc(`${a[0]} at …`,enT(h,m),clockWr(enT,h,m,mins),{sub:a[1]+' a las… ¿Qué hora es?',clock:{h,m,hide:Math.random()<.6?'dig':'ana',lang:'en'},say:{post:full,pre:a[0]+' at…',lang:'en-GB'},exp:full})}
function enSet(c){const a=pick(ACT),mins=MINS[lvl(c)];let h=R(a[2],a[3]),m=pick(mins);if(h===a[3]&&a[3]>a[2]&&m>30)m=0;
 const full=`${a[0]} at ${enT(h,m)} ${part(h)}.`;return{q:full,sub:a[1]+'. Pon el reloj en esa hora.',set:{h,m,step:lvl(c)===1?30:lvl(c)===2?15:5,lang:'en'},say:{pre:full,post:full,lang:'en-GB'},exp:full}}
function esClock(c){const mins=MINS[lvl(c)],h=R(c>=4?1:7,c>=4?23:18),m=pick(mins);
 return mc('¿Qué hora marca el reloj?',esT(h,m),clockWr(esT,h,m,mins),{clock:{h,m,hide:c>=4&&Math.random()<.5?'ana':'dig',lang:'es',t24:c>=4},exp:`Son ${esT(h,m)}.`})}
function esSet(c){const mins=MINS[lvl(c)],h=R(7,18),m=pick(mins);return{q:`Pon el reloj a ${esT(h,m)}.`,sub:'Aguja corta: la hora. Aguja larga: los minutos.',set:{h,m,step:lvl(c)===1?30:lvl(c)===2?15:5,lang:'es'},exp:`Son ${esT(h,m)}.`}}

/* ---------- MATEMÁTICAS ---------- */
const MAXN=[0,99,999,9999,99999,999999,9999999];
const PL=['unidades','decenas','centenas','unidades de millar','decenas de millar','centenas de millar','unidades de millón'];
function m_valor(c){const d=Math.min(c+1,7),n=R(10**(d-1),10**d-1),p=R(0,d-1),dig=Math.floor(n/10**p)%10;
 return mc(`En el número ${fmt(n)}, ¿qué cifra ocupa las ${PL[p]}?`,dig,[...String(n)].map(Number).concat([0,1,2,3,4,5,6,7,8,9]),{big:true})}
function m_sigue(c){const n=R(1,MAXN[Math.min(c,3)]-1),up=Math.random()<.5;const a=up?n+1:n-1;
 return mc(`¿Qué número va justo ${up?'después':'antes'} del ${fmt(n)}?`,a,[up?n-1:n+1,a+10,a-10,a+2,a+1,a-1],{big:true})}
function m_compara(c){const M=MAXN[Math.min(c+1,6)];let a=R(1,M),b=R(1,M);if(Math.random()<.2)b=a;
 return mc(`¿Qué signo va en medio?  ${fmt(a)} ___ ${fmt(b)}`,a>b?'>':a<b?'<':'=',['>','<','='],{big:true,exp:'El pico del signo apunta al número más pequeño.'})}
function m_suma(c){let a,b;
 if(c===1){a=R(10,89);b=R(1,9)+10*R(0,8-Math.floor(a/10));if(a%10+b%10>9)b=b-(b%10)+R(0,9-a%10)}
 else if(c===2){a=R(15,85);b=R(6,99-a)}else{const M=[0,0,0,999,9999,99999,999999][c];a=R(M/10,M/2);b=R(M/20,M/2)}
 const s=a+b,nc=Number(String(s).length&&(()=>{let x=0,p=1,A=a,B=b;while(A||B){x+=((A%10+B%10)%10)*p;A=Math.floor(A/10);B=Math.floor(B/10);p*=10}return x})());
 return mc(`${fmt(a)} + ${fmt(b)} =`,s,[nc,...near(s)],{big:true,exp:`${fmt(a)} + ${fmt(b)} = ${fmt(s)}`})}
function m_resta(c){let a,b;
 if(c===1){a=R(20,99);b=R(1,a%10)+10*R(0,Math.floor(a/10)-1)}else if(c===2){a=R(30,99);b=R(5,a-5)}
 else{const M=[0,0,0,9999,99999,999999,9999999][c];a=R(M/10,M);b=R(M/100,a-1)}
 const s=a-b;return mc(`${fmt(a)} − ${fmt(b)} =`,s,near(s),{big:true,exp:`${fmt(a)} − ${fmt(b)} = ${fmt(s)}. Compruébalo: ${fmt(s)} + ${fmt(b)} = ${fmt(a)}`})}
function m_tablas(c){const t=c===2?pick([2,3,4,5,10]):R(2,10),x=R(1,10),r=t*x;
 return mc(`${t} × ${x} =`,r,[r+t,r-t,t*(x+2),r+1,r-1,r+10].filter(v=>v>0),{big:true,exp:`${t} × ${x} = ${r}: es sumar ${x} veces el ${t}.`})}
function m_mult(c){let a,b;if(c===3){a=R(12,250);b=R(2,9)}else if(c===4){a=R(12,99);b=R(11,49)}else{a=R(100,999);b=R(12,99)}
 const r=a*b;return mc(`${fmt(a)} × ${fmt(b)} =`,r,[r+b,r-b,r+a,r-a,r+10,r-10].filter(v=>v>0),{big:true,exp:`${fmt(a)} × ${fmt(b)} = ${fmt(r)}`})}
function m_div(c){let d,q,r=0;if(c===3){d=R(2,9);q=R(2,10)}else if(c===4){d=R(2,9);q=R(11,99);r=R(0,d-1)}else{d=R(11,45);q=R(12,c===5?60:250)}
 const D=d*q+r;return mc(`${fmt(D)} : ${d} = ?`+(r?'  (di el cociente)':''),q,near(q),{big:true,exp:`${d} × ${q}${r?' + '+r:''} = ${fmt(D)}${r?'. El resto es '+r:''}`})}
function m_doble(c){const n=R(2,c===2?20:60),k=pick(c===2?['doble','mitad']:['doble','mitad','triple']);const v=k==='mitad'?n*2:n;const a=k==='doble'?v*2:k==='triple'?v*3:v/2;
 return mc(`¿Cuál es ${k==='mitad'?'la':'el'} ${k} de ${v}?`,a,[v*2,v*3,v/2,v+2,a+1,a-1].filter(x=>x>0&&Number.isInteger(x)),{big:true})}
const gcd=(a,b)=>b?gcd(b,a%b):a;const lcm=(a,b)=>a*b/gcd(a,b);
const fr=(n,d)=>`${n}/${d}`;
function m_frac(c){
 if(c===3){const[d,w]=pick([[2,'la mitad'],[3,'un tercio'],[4,'un cuarto'],[5,'un quinto'],[10,'un décimo']]),q=R(2,10),n=d*q;return mc(`¿Cuánto es ${w} de ${n}?`,q,near(q).concat([n/2|0]),{exp:`${n} : ${d} = ${q}`})}
 if(c===4){if(Math.random()<.5){const d=pick([3,4,5,6,8,10]),a=R(1,d-1);let b=R(1,d-1);if(b===a)b=a===1?2:a-1;return mc(`¿Qué fracción es mayor?`,fr(Math.max(a,b),d),[fr(Math.min(a,b),d)],{exp:'Con el mismo denominador, es mayor la que tiene el numerador más grande.'})}
  const d=pick([2,3,4,5,10]),n=R(1,d-1),q=R(2,9),T=d*q;return mc(`¿Cuánto es ${fr(n,d)} de ${T}?`,n*q,near(n*q).concat([q,T/n|0]),{exp:`${T} : ${d} = ${q}; ${q} × ${n} = ${n*q}`})}
 if(c===5){const t=R(0,2);if(t===0){const d=R(2,6),n=R(1,d-1),k=R(2,5);return mc(`¿Qué fracción es equivalente a ${fr(n,d)}?`,fr(n*k,d*k),[fr(n*k,d*k+1),fr(n+k,d+k),fr(n*k+1,d*k),fr(d,n)],{exp:`Multiplica arriba y abajo por ${k}.`})}
  if(t===1){const d=R(4,12),a=R(1,d-2),b=R(1,d-1-a);return mc(`${fr(a,d)} + ${fr(b,d)} =`,fr(a+b,d),[fr(a+b,d+d),fr(a+b+1,d),fr(a*b,d),fr(Math.abs(a-b),d)],{exp:'Mismo denominador: se suman los numeradores.'})}
  const d=R(3,10),n=R(1,d-1),k=R(2,5),T=d*k;return mc(`¿Cuánto es ${fr(n,d)} de ${T}?`,n*k,near(n*k).concat([k]),{exp:`${T} : ${d} × ${n} = ${n*k}`})}
 const t=R(0,1);if(t===0){const n=R(1,9),d=R(n+1,12),k=R(2,5);const g=gcd(n,d);return mc(`Simplifica ${fr(n*k,d*k)} hasta la fracción irreducible`,fr(n/g,d/g),[fr(n*k/2|0,d*k),fr(n,d*k),fr(n+1,d),fr(n*k,d)],{exp:`Divide numerador y denominador por ${gcd(n*k,d*k)}.`})}
 const a=R(2,6),b=R(2,6);if(a===b)return m_frac(6);const m=lcm(a,b),x=R(1,a-1),y=R(1,b-1),N=x*m/a+y*m/b,g=gcd(N,m);
 return mc(`${fr(x,a)} + ${fr(y,b)} =`,fr(N/g,m/g),[fr(x+y,a+b),fr(N/g+1,m/g),fr(x+y,m),fr(N,m*2)],{exp:`Denominador común ${m}: ${fr(x*m/a,m)} + ${fr(y*m/b,m)} = ${fr(N,m)}${g>1?' = '+fr(N/g,m/g):''}`})}
function m_dec(c){
 if(c===4){if(Math.random()<.5){const n=R(1,99);return mc(`¿Cuántas centésimas son ${fmt(n/100)}?`,n,near(n).concat([n*10]),{exp:`1 unidad = 100 centésimas.`})}
  const a=rd(R(1,99)/10,1),b=rd(R(1,99)/10,1);return mc(`${fmt(a)} + ${fmt(b)} =`,rd(a+b,1),[rd(a+b+1,1),rd(a+b-.1,1),rd(a+b+.1,1),rd(a+b+10,1)].filter(v=>v>0),{big:true})}
 if(c===5){const a=rd(R(100,9999)/100,2),b=rd(R(100,a*100-1)/100,2),s=Math.random()<.5;const r=s?rd(a+b,2):rd(a-b,2);
  return mc(`${fmt(a)} ${s?'+':'−'} ${fmt(b)} =`,r,[rd(r+1,2),rd(r-.1,2),rd(r+.01,2),rd(r+.1,2)].filter(v=>v>=0),{big:true})}
 if(Math.random()<.5){const a=rd(R(11,999)/10,1),k=pick([10,100,1000]);return mc(`${fmt(a)} × ${k} =`,rd(a*k,1),[rd(a*k/10,2),rd(a*k*10,1),rd(a+k,1),rd(a/k,4)],{big:true,exp:`Multiplicar por ${k}: la coma se mueve ${String(k).length-1} lugar(es) a la derecha.`})}
 const a=rd(R(11,99)/10,1),b=R(2,9);return mc(`${fmt(a)} × ${b} =`,rd(a*b,1),[rd(a*b+1,1),rd(a*b-.1,1),rd(a*b*10,1),rd(a*b/10,2)],{big:true})}
function m_porc(c){const p=pick(c===5?[10,25,50,75,100]:[5,10,15,20,25,30,40,50,75]),N=pick([20,40,60,80,100,120,200,300,400,500,1000]);const r=rd(N*p/100,2);
 return mc(`¿Cuánto es el ${p} % de ${N}?`,r,[rd(r*2,2),rd(r/2,2),N-r,p,r+10].filter(v=>v>0&&v!==r),{exp:`${N} × ${p} : 100 = ${fmt(r)}`})}
function m_pot(c){const t=R(0,c===6?2:1);if(t===0){const b=R(2,c===6?15:10);return mc(`${b}² =`,b*b,[b*2,b*b+b,(b+1)**2,(b-1)**2],{big:true,exp:`${b}² = ${b} × ${b} = ${b*b}`})}
 if(t===1){const b=R(2,c===6?6:5),e=R(2,4),r=b**e;return mc(`${b}${'⁰¹²³⁴'[e]} =`,r,[b*e,b**(e-1),b**(e+1),r+b],{big:true,exp:`${Array(e).fill(b).join(' × ')} = ${r}`})}
 const b=R(2,15);return mc(`√${b*b} =`,b,[b+1,b-1,b*2,b*b/2|0],{big:true,exp:`${b} × ${b} = ${b*b}`})}
function m_multdiv(c){const t=R(0,c===6?3:1);
 if(t===0){const k=R(3,12),m=k*R(2,12);return mc(`¿Cuál de estos números es múltiplo de ${k}?`,m,[m+1,m-1,m+2,k+1].filter(v=>v%k),{exp:`${m} = ${k} × ${m/k}`})}
 if(t===1){const n=pick([12,18,20,24,30,36,40,48,60]),dv=[];for(let i=2;i<n;i++)if(n%i===0)dv.push(i);const d=pick(dv),w=[];for(let i=2;i<n;i++)if(n%i)w.push(i);return mc(`¿Cuál de estos números es divisor de ${n}?`,d,w,{exp:`${n} : ${d} = ${n/d}, división exacta.`})}
 if(t===2){const a=R(2,12),b=R(2,12);if(a===b)return m_multdiv(c);const m=lcm(a,b);return mc(`m.c.m. (${a}, ${b}) =`,m,[a*b,m/2,gcd(a,b),m+a].filter(v=>Number.isInteger(v)&&v>0),{big:true,exp:`El menor múltiplo común de ${a} y ${b} es ${m}.`})}
 const g=R(2,9),a=g*R(1,6),b=g*R(1,6);if(a===b)return m_multdiv(c);const G=gcd(a,b);return mc(`m.c.d. (${a}, ${b}) =`,G,[G*2,1,Math.min(a,b),G+1].filter(v=>v!==G),{big:true,exp:`El mayor número que divide a ${a} y a ${b} es ${G}.`})}
function m_comb(c){const t=R(0,3),a=R(2,12),b=R(2,9),cc=R(2,9);let e,r;
 if(t===0){e=`${a} + ${b} × ${cc}`;r=a+b*cc}else if(t===1){e=`(${a} + ${b}) × ${cc}`;r=(a+b)*cc}else if(t===2){e=`${a*cc} : ${cc} + ${b}`;r=a+b}else{e=`${a} × ${b} − ${cc}`;r=a*b-cc}
 const wrong=t===0?(a+b)*cc:t===1?a+b*cc:t===2?a*cc/(cc+b):a*(b-cc);
 return mc(`${e} =`,r,[wrong,r+1,r-1,r+cc].filter(v=>Number.isInteger(v)),{big:true,exp:'Primero los paréntesis, después multiplicaciones y divisiones, y al final sumas y restas.'})}
const ROM=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
const rom=n=>{let s='';for(const[v,l]of ROM)while(n>=v){s+=l;n-=v}return s};
function m_rom(c){const n=R(1,c===4?50:c===5?1000:3999);if(Math.random()<.5)return mc(`¿Cómo se escribe ${fmt(n)} en números romanos?`,rom(n),[rom(n+1),rom(Math.max(1,n-1)),rom(n+10),rom(n+5)].filter(v=>v!==rom(n)),{big:true});
 return mc(`¿Qué número es ${rom(n)}?`,n,[n+1,n-1,n+10,n+5].filter(v=>v>0),{big:true})}
function m_neg(c){if(Math.random()<.5){const t=R(-8,5),d=R(2,9),up=Math.random()<.5,r=up?t+d:t-d;return mc(`El termómetro marca ${t} °C y la temperatura ${up?'sube':'baja'} ${d} grados. ¿Cuántos grados marca ahora?`,`${r} °C`,[`${-r} °C`,`${r+1} °C`,`${up?t-d:t+d} °C`,`${r-1} °C`])}
 const a=R(-15,15);let b=R(-15,15);if(b===a)b=a+3;return mc(`¿Qué número es menor?`,String(Math.min(a,b)),[String(Math.max(a,b))],{big:true,exp:'En los negativos, cuanto más lejos del 0, más pequeño.'})}
function m_redondeo(c){const n=R(1000,c===4?9999:99999),p=pick(c===4?[10,100]:[10,100,1000]);const r=Math.round(n/p)*p,nm=p===10?'decenas':p===100?'centenas':'unidades de millar';
 return mc(`Redondea ${fmt(n)} a las ${nm}`,r,[Math.floor(n/p)*p===r?r+p:r-p,r+p*10,n,Math.round(n/(p*10))*p*10].filter(v=>v!==r&&v>0),{big:true})}
function m_dinero(c){const e=v=>fmt(rd(v,2))+' €';
 if(c===1){const a=R(1,5),b=R(1,4);return mc(`Tienes ${a} € y te dan ${b} €. ¿Cuánto dinero tienes?`,e(a+b),[e(a+b+1),e(a+b-1),e(a),e(a+b+2)].filter(x=>x!==e(0)))}
 if(c===2){const p=R(1,9),g=pick([10,20]).toString();const r=g-p;return mc(`Compras un juguete de ${p} € y pagas con ${g} €. ¿Cuánto te devuelven?`,e(r),[e(r+1),e(r-1),e(p),e(+g)].filter(x=>x!==e(0)))}
 const p=rd(R(5,190)*5/100,2),g=p<5?5:p<10?10:20;const r=rd(g-p,2);return mc(`Algo cuesta ${e(p)} y pagas con ${g} €. ¿Cuánto te devuelven?`,e(r),[e(r+.5),e(r-.05),e(r+1),e(r+.1)].filter(x=>!x.startsWith('-')&&x!==e(0)),{exp:`${g} − ${fmt(p)} = ${fmt(r)}`})}
const UN=[['m','cm',100,2],['kg','g',1000,2],['l','ml',1000,3],['km','m',1000,3],['cm','mm',10,3],['h','min',60,3],['min','s',60,4],['m','mm',1000,4],['dam','m',10,5],['hm','m',100,5],['t','kg',1000,5],['m²','cm²',10000,6],['l','cl',100,5],['kg','dag',100,6]];
function m_medida(c){const u=pick(UN.filter(x=>x[3]<=c));const[A,B,f]=u;
 if(c>=5&&Math.random()<.5&&u[2]!==60){const n=R(1,99)*f/10;return mc(`¿Cuántos ${A} son ${fmt(n)} ${B}?`,rd(n/f,3)+' '+A,[rd(n/f*10,3),rd(n/f/10,4),rd(n*f,2),rd(n/f+1,3)].map(v=>fmt(v)+' '+A),{exp:`${fmt(n)} : ${f} = ${fmt(rd(n/f,3))}`})}
 const n=R(1,c<=2?9:25);return mc(`¿Cuántos ${B} son ${n} ${A}?`,fmt(n*f)+' '+B,[n*f*10,n*f/10,n+f,n*(f===60?100:60)].map(v=>fmt(rd(v,2))+' '+B),{exp:`1 ${A} = ${fmt(f)} ${B}; ${n} × ${fmt(f)} = ${fmt(n*f)}`})}
const POL=[['triángulo',3,1],['cuadrado',4,1],['rectángulo',4,1],['pentágono',5,2],['hexágono',6,2],['heptágono',7,4],['octógono',8,3],['eneágono',9,5],['decágono',10,4]];
function m_geo(c){const t=c<=2?0:R(0,c===3?1:2);
 if(t===0){const p=pick(POL.filter(x=>x[2]<=c));return mc(`¿Cuántos lados tiene un ${p[0]}?`,p[1],[p[1]+1,p[1]-1,p[1]+2,p[1]*2])}
 const a=R(2,15),b=R(2,15);
 if(t===1||c===3)return mc(`Un rectángulo mide ${a} cm de largo y ${b} cm de ancho. ¿Cuál es su perímetro?`,`${2*(a+b)} cm`,[`${a*b} cm`,`${a+b} cm`,`${2*(a+b)+2} cm`,`${4*a} cm`],{exp:`${a} + ${b} + ${a} + ${b} = ${2*(a+b)} cm`});
 if(c===4)return mc(`¿Cuál es el área de un rectángulo de ${a} cm × ${b} cm?`,`${a*b} cm²`,[`${2*(a+b)} cm²`,`${a+b} cm²`,`${a*b+a} cm²`,`${a*b*2} cm²`],{exp:`Área = largo × ancho = ${a*b} cm²`});
 if(c===5){const B=R(2,10)*2,H=R(2,12);return mc(`Un triángulo tiene ${B} cm de base y ${H} cm de altura. ¿Cuál es su área?`,`${B*H/2} cm²`,[`${B*H} cm²`,`${B+H} cm²`,`${B*H/2+B} cm²`,`${(B+H)*2} cm²`],{exp:`Área = base × altura : 2 = ${B*H/2} cm²`})}
 if(Math.random()<.5){const r=R(1,10);return mc(`¿Cuál es el área de un círculo de ${r} cm de radio? (π = 3,14)`,`${fmt(rd(3.14*r*r,2))} cm²`,[rd(3.14*r*2,2),rd(3.14*r,2),rd(3.14*r*r*2,2),r*r].map(v=>fmt(v)+' cm²'),{exp:`Área = π × r² = 3,14 × ${r*r} = ${fmt(rd(3.14*r*r,2))} cm²`})}
 const x=R(2,8),y=R(2,8),z=R(2,8);return mc(`¿Cuál es el volumen de una caja de ${x} × ${y} × ${z} cm?`,`${x*y*z} cm³`,[`${x+y+z} cm³`,`${x*y} cm³`,`${2*(x*y+y*z+x*z)} cm³`,`${x*y*z+x} cm³`],{exp:`Volumen = largo × ancho × alto = ${x*y*z} cm³`})}
const ANG=bank(`¿Cuánto mide un ángulo recto?|90°|180°|45°|360°
¿Cómo se llama un ángulo que mide menos de 90°?|Agudo|Obtuso|Llano|Recto
¿Cómo se llama un ángulo de más de 90° y menos de 180°?|Obtuso|Agudo|Recto|Completo
¿Cuánto mide un ángulo llano?|180°|90°|360°|100°
¿Cuánto suman los ángulos de un triángulo?|180°|360°|90°|270°
¿Cuánto suman los ángulos de un cuadrilátero?|360°|180°|90°|540°
¿Qué triángulo tiene los tres lados iguales?|Equilátero|Isósceles|Escaleno|Rectángulo
¿Qué triángulo tiene los tres lados distintos?|Escaleno|Equilátero|Isósceles|Cuadrado
¿Qué instrumento sirve para medir ángulos?|El transportador|La regla|El compás|La escuadra
¿Qué parte del círculo va del centro al borde?|El radio|El diámetro|La cuerda|El arco
¿Cuántas veces cabe el radio en el diámetro?|2|3|4|1
¿Qué cuerpo geométrico tiene 6 caras cuadradas?|El cubo|La esfera|El cilindro|La pirámide`);
const NOM=['Lucía','Pablo','Martina','Hugo','Sofía','Leo','Valeria','Marc','Paula','Nico'];
function m_prob(c){const n=pick(NOM),x=pick(['cromos','canicas','pegatinas','caramelos','lápices']);
 if(c===1){const a=R(3,9),b=R(1,9),s=Math.random()<.5;return s?mc(`${n} tiene ${a} ${x} y le regalan ${b}. ¿Cuántos tiene ahora?`,a+b,near(a+b).concat([a-b])):mc(`${n} tiene ${a+b} ${x} y pierde ${b}. ¿Cuántos le quedan?`,a,near(a).concat([a+2*b]))}
 if(c===2){const k=R(2,5),g=R(2,10);return Math.random()<.5?mc(`Hay ${k} bolsas con ${g} ${x} cada una. ¿Cuántos ${x} hay?`,k*g,[k+g,k*g+k,k*g-g,k*g+1],{exp:`${k} × ${g} = ${k*g}`}):m_resta(2)}
 if(c===3){const k=R(2,9),q=R(2,10);return mc(`${n} reparte ${k*q} ${x} entre ${k} amigos a partes iguales. ¿Cuántos recibe cada uno?`,q,[q+1,q-1,k*q-k,k],{exp:`${k*q} : ${k} = ${q}`})}
 if(c===4){const p=R(2,9),k=R(2,6),t=pick([20,50]);if(p*k>=t)return m_prob(c);return mc(`${n} compra ${k} cuadernos de ${p} € y paga con un billete de ${t} €. ¿Cuánto le devuelven?`,t-p*k+' €',[t-p+' €',p*k+' €',t-p*k+1+' €',t-p*k-1+' €'],{exp:`${k} × ${p} = ${p*k} €; ${t} − ${p*k} = ${t-p*k} €`})}
 if(c===5){const T=R(2,8)*12,d=pick([2,3,4,6]);return mc(`En una clase hay ${T/12*12} ${x}. ${n} se lleva 1/${d}. ¿Cuántos se lleva?`,T/d,[T/d+1,T-T/d,T/2,d],{exp:`${T} : ${d} = ${T/d}`})}
 const a=R(2,5),p=R(2,9),b=R(a+1,12);return mc(`Si ${a} cuadernos cuestan ${a*p} €, ¿cuánto cuestan ${b} cuadernos?`,b*p+' €',[(b*p+p)+' €',(a*p+b)+' €',(b*a)+' €',(b*p-p)+' €'],{exp:`Cada cuaderno cuesta ${a*p} : ${a} = ${p} €; ${b} × ${p} = ${b*p} €`})}

/* ---------- LENGUA ---------- */
const SIL='SOL;PAN;MAR;LUZ;CA-sa;ME-sa;GA-to;PE-rro;LU-na;pe-LO-ta;ma-ri-PO-sa;ca-MIÓN;ra-TÓN;ÁR-bol;LÁ-piz;PÁ-ja-ro;MÉ-di-co;MÚ-si-ca;re-LOJ;pa-PEL;ver-DAD;can-CIÓN;ca-FÉ;so-FÁ;es-CUE-la;cho-co-LA-te;e-le-FAN-te;hi-po-PÓ-ta-mo;te-LÉ-fo-no;NÚ-me-ro;PLÁ-ta-no;SÁ-ba-do;mur-CIÉ-la-go;CÉS-ped;FÁ-cil;di-FÍ-cil;a-ZÚ-car;jar-DÍN;a-VIÓN;sa-LÓN;co-LOR;mu-JER;re-GA-lo;ven-TA-na;bi-ci-CLE-ta;mon-TA-ña;a-MI-go;ca-BA-llo;gui-TA-rra;co-ra-ZÓN;TRÉ-bol;LÁM-pa-ra;ma-te-MÁ-ti-cas;CIEN-cias;es-pa-GUE-tis;pin-TOR'.split(';').map(w=>w.split('-'));
const wd=s=>s.join('').toLowerCase();
function l_silabas(c){const w=pick(SIL),n=w.length;return mc(`¿Cuántas sílabas tiene «${wd(w)}»?`,n,[1,2,3,4,5].filter(v=>v!==n),{exp:w.map(x=>x.toLowerCase()).join(' - ')})}
function l_tonica(c){const w=pick(SIL.filter(x=>x.length>1)),i=w.findIndex(s=>s===s.toUpperCase());
 if(Math.random()<.5){const t=w[i].toLowerCase();return mc(`¿Cuál es la sílaba tónica de «${wd(w)}»?`,t,w.map(x=>x.toLowerCase()),{exp:'La sílaba tónica es la que suena más fuerte.'})}
 const k=w.length-1-i,a=['aguda','llana','esdrújula'][k];return mc(`¿Qué tipo de palabra es «${wd(w)}»?`,a,['aguda','llana','esdrújula'],{exp:`${w.map(x=>x.toLowerCase()).join('-')}: la tónica es «${w[i].toLowerCase()}». Agudas: la última; llanas: la penúltima; esdrújulas: la antepenúltima (y siempre llevan tilde).`})}
const ORT={bv:'[b]arco;[v]aca;ha[b]lar;nue[v]e;[b]urro;[v]entana;ár[b]ol;[v]erde;[b]lanco;a[b]uelo;ca[b]allo;llu[v]ia;ja[b]ón;[v]aso;nie[v]e;cantá[b]amos;[v]olar;[b]ombero;pue[b]lo;[v]iento',
 lly:'[ll]ave;[y]ogur;ga[ll]ina;pla[y]a;[ll]uvia;ca[ll]e;[y]ema;si[ll]a;desa[y]uno;ma[y]o;pasti[ll]a;[ll]orar;pa[y]aso;estre[ll]a',
 cz:'[z]apato;[c]ereza;[z]orro;pi[z]arra;lápi[c]es;[c]ine;ta[z]a;man[z]ana;[c]ielo;lu[c]es;[z]umo;pe[c]es;[c]ena;cora[z]ón',
 gj:'[g]ato;[j]irafa;[g]igante;[j]amón;re[g]alo;ca[j]a;[g]ente;ore[j]a;[g]ota;ro[j]o;[j]ugar;má[g]ico;via[j]e;[g]irasol;[j]ersey;ima[g]en',
 h:'[h]ormiga;[h]ielo;[h]ermano;[h]uevo;[h]oja;almo[h]ada;[h]umo;[h]elado;[h]ospital;[h]orno;[h]ueso;bú[h]o;[h]elicóptero;za[n]ahoria'};
const ALT={bv:['b','v'],lly:['ll','y'],cz:['c','z'],gj:['g','j'],h:['h','']};
function l_orto(c){const k=pick(c<=1?['bv','lly']:c===2?['bv','lly','cz']:['bv','lly','cz','gj','h']);const w=pick(ORT[k].split(';'));if(w.includes('[n]'))return l_orto(c);
 const m=w.match(/\[(.*?)\]/),ok=w.replace(/\[|\]/g,'');const o=ALT[k].map(x=>w.replace(/\[.*?\]/,x));return mc('¿Cómo se escribe correctamente?',ok,o.filter(x=>x!==ok),{big:true,exp:`Se escribe «${ok}», con ${m[1]||'h'}.`})}
const SIN='contento|alegre;bonito|precioso;grande|enorme;empezar|comenzar;rápido|veloz;andar|caminar;coche|automóvil;terminar|acabar;cara|rostro;listo|inteligente;miedo|temor;regalo|obsequio;mirar|observar;hablar|conversar;pelo|cabello';
const ANT='alto|bajo;grande|pequeño;frío|caliente;día|noche;abrir|cerrar;subir|bajar;rápido|lento;alegre|triste;limpio|sucio;lleno|vacío;entrar|salir;ganar|perder;mucho|poco;dentro|fuera;encender|apagar;cerca|lejos;nuevo|viejo;duro|blando';
function l_sinant(c){const syn=Math.random()<.5,P=pairs(syn?SIN:ANT),p=pick(P),i=R(0,1);const others=P.filter(x=>x!==p).map(x=>x[R(0,1)]);
 return mc(`¿Cuál es ${syn?'un sinónimo':'un antónimo'} de «${p[i]}»?`,p[1-i],others,{exp:syn?'Sinónimos: palabras que significan lo mismo.':'Antónimos: palabras que significan lo contrario.'})}
const CAT=[['sustantivo',1,'casa;perro;mesa;árbol;niña;ciudad;libro;amigo;flor;coche;mar;escuela;Valencia;alegría'],['adjetivo',1,'bonito;grande;rojo;alegre;alto;rápido;suave;feliz;pequeño;valiente;frío;simpático'],['verbo',1,'correr;comer;saltar;leer;cantar;dormir;escribir;jugar;nadar;pinta;comemos;viviré'],['determinante',3,'el;la;los;unas;este;aquella;mi;dos;ese;nuestros'],['pronombre',4,'yo;tú;nosotros;ellas;vosotros;usted'],['adverbio',5,'rápidamente;ayer;aquí;siempre;muy;lejos;pronto;cerca;bien;nunca'],['preposición',5,'ante;con;desde;entre;hacia;hasta;para;por;sin;sobre']];
function l_cat(c){const C=CAT.filter(x=>x[1]<=Math.max(c,2)),k=pick(C),w=pick(k[2].split(';'));return mc(`¿Qué clase de palabra es «${w}»?`,k[0],C.map(x=>x[0]),{big:true})}
const PRES={ar:['o','as','a','amos','áis','an'],er:['o','es','e','emos','éis','en'],ir:['o','es','e','imos','ís','en']};
const PRET={ar:['é','aste','ó','amos','asteis','aron'],er:['í','iste','ió','imos','isteis','ieron']};PRET.ir=PRET.er;
const IMP={ar:['aba','abas','aba','ábamos','abais','aban'],er:['ía','ías','ía','íamos','íais','ían']};IMP.ir=IMP.er;
const FUT=['é','ás','á','emos','éis','án'],CON=['ía','ías','ía','íamos','íais','ían'];
const PER=['yo','tú','él / ella','nosotros','vosotros','ellos / ellas'];
const VB=['cantar','saltar','bailar','pintar','nadar','mirar','comer','beber','correr','aprender','vender','vivir','escribir','abrir','subir','partir'];
function conj(v,t,p){const r=v.slice(0,-2),e=v.slice(-2);return t==='presente'?r+PRES[e][p]:t==='pretérito perfecto simple'?r+PRET[e][p]:t==='pretérito imperfecto'?r+IMP[e][p]:t==='futuro simple'?v+FUT[p]:v+CON[p]}
function l_verbo(c){const T=c===3?['presente','pretérito perfecto simple','futuro simple']:c===4?['presente','pretérito perfecto simple','pretérito imperfecto','futuro simple']:['presente','pretérito perfecto simple','pretérito imperfecto','futuro simple','condicional simple'];
 const nm=t=>c===3?{'presente':'presente','pretérito perfecto simple':'pasado','futuro simple':'futuro'}[t]:t;
 const v=pick(VB),t=pick(T);let p=R(0,5);if(p===3&&!v.endsWith('er'))p=pick([0,1,2,4,5]);
 if(Math.random()<.5)return mc(`¿En qué tiempo está «${PER[p].split(' ')[0]} ${conj(v,t,p)}»?`,nm(t),T.map(nm),{exp:`«${conj(v,t,p)}» es ${nm(t)} del verbo ${v}.`});
 return mc(`Verbo «${v}» en ${nm(t)}, persona «${PER[p]}»:`,conj(v,t,p),T.filter(x=>x!==t).map(x=>conj(v,x,p)).concat([conj(v,t,(p+1)%6)]),{big:true})}
const L12=bank(`¿Qué palabra se escribe siempre con mayúscula?|Lucía|casa|perro|mesa
¿Qué signo se pone al final de una frase?|El punto|La coma|El guion|La tilde
¿Cuál es el femenino de «niño»?|niña|niños|niñito|niñote
¿Cuál es el femenino de «león»?|leona|leóna|leones|leoncito
¿Cuál es el femenino de «caballo»?|yegua|caballa|caballos|potro
¿Cuál es el femenino de «gallo»?|gallina|galla|gallos|pollito
¿Cuál es el femenino de «rey»?|reina|reya|reyes|princesa
¿Cuál es el femenino de «actor»?|actriz|actora|actores|actriza
¿Cuál es el plural de «flor»?|flores|flors|floras|flor
¿Cuál es el plural de «lápiz»?|lápices|lápizes|lápizs|lápiz
¿Cuál es el plural de «pez»?|peces|pezes|pezs|pez
¿Cuál es el plural de «camión»?|camiones|camións|camiónes|camion
¿Cuál es el plural de «ratón»?|ratones|ratóns|ratónes|ratonas
¿Cuántas vocales tiene el abecedario?|5|3|7|27
¿Qué letra va después de la «m»?|n|l|ñ|o
¿Qué letra va antes de la «t»?|s|u|r|v
¿Qué palabra va primero en el diccionario?|árbol|casa|mesa|zapato
¿Qué palabra va primero en el diccionario?|barco|bota|burro|bici
¿Con qué letra empieza «helado»?|h|e|l|a
¿Qué signo se pone al principio de una pregunta?|¿|¡|.|,`);
const L34=bank(`¿Qué palabra es un diminutivo?|casita|casona|caserío|casero
¿Qué palabra es un aumentativo?|perrazo|perrito|perrera|perruno
¿Qué palabra es compuesta?|sacapuntas|mesa|correr|azul
¿Qué palabra es derivada de «pan»?|panadero|pantalón|pantera|pantano
¿Qué palabra es derivada de «flor»?|florero|floja|flota|flan
¿Qué palabra pertenece a la familia de «mar»?|marinero|marrón|martes|mármol
¿Qué texto cuenta una historia con personajes?|El narrativo|El instructivo|El descriptivo|El poético
¿Qué texto explica cómo hacer algo paso a paso?|El instructivo|El narrativo|El poético|El descriptivo
¿Cómo se llaman las líneas de un poema?|Versos|Párrafos|Capítulos|Renglones
¿Qué es una rima?|La repetición de sonidos al final de los versos|Un tipo de cuento|Una palabra larga|Un signo de puntuación
¿Qué palabra lleva prefijo?|deshacer|hacer|haciendo|hecho
¿Qué palabra lleva sufijo?|panadería|pan|empanar|repan
¿Qué tipo de sustantivo es «rebaño»?|Colectivo|Propio|Individual|Abstracto
¿Qué tipo de sustantivo es «Madrid»?|Propio|Común|Colectivo|Abstracto
¿Qué tipo de sustantivo es «alegría»?|Abstracto|Concreto|Propio|Colectivo
¿Qué signo usamos para separar los elementos de una enumeración?|La coma|El punto y final|La tilde|Los dos puntos
¿Qué forma tiene el diálogo en un cuento?|Usa rayas para lo que dicen los personajes|Usa números|Usa paréntesis siempre|No tiene puntuación`);
const L56=bank(`¿Cuál es el sujeto de «Mi hermana come manzanas»?|Mi hermana|come manzanas|manzanas|come
¿Cuál es el sujeto de «Los niños juegan en el parque»?|Los niños|juegan en el parque|el parque|juegan
¿Cuál es el sujeto de «Llegaron tarde mis primos»?|mis primos|Llegaron tarde|tarde|Llegaron
¿Cuál es el sujeto de «Mañana iremos al cine»?|Nosotros (sujeto omitido)|Mañana|al cine|iremos
¿Cuál es el predicado de «El perro de Lucía ladra mucho»?|ladra mucho|El perro de Lucía|de Lucía|mucho
¿Cuál es el núcleo del predicado de «Ana canta una canción»?|canta|Ana|una|canción
¿Cuál es el núcleo del sujeto de «La casa de mis abuelos es grande»?|casa|abuelos|La|grande
¿Qué figura literaria es «Tus ojos son dos luceros»?|Metáfora|Comparación|Rima|Personificación
¿Qué figura literaria es «Es blanco como la nieve»?|Comparación|Metáfora|Personificación|Hipérbole
¿Qué figura literaria es «El sol nos sonríe»?|Personificación|Comparación|Metáfora|Rima
¿Qué figura literaria es «Te lo he dicho un millón de veces»?|Hipérbole|Personificación|Comparación|Metáfora
¿Qué palabra es polisémica (tiene varios significados)?|banco|sacapuntas|elefante|azul
¿Qué pareja son palabras homófonas?|vaca / baca|casa / mesa|alto / bajo|perro / perra
¿Qué tipo de oración es «¡Qué frío hace!»?|Exclamativa|Interrogativa|Enunciativa|Imperativa
¿Qué tipo de oración es «Cierra la puerta»?|Imperativa|Interrogativa|Exclamativa|Dubitativa
¿Qué tipo de oración es «Quizás llueva mañana»?|Dubitativa|Imperativa|Exclamativa|Interrogativa
¿Qué es un texto argumentativo?|Un texto que da razones para defender una opinión|Un cuento|Una receta|Un poema
¿Qué es un complemento directo en «Pablo come una pera»?|una pera|Pablo|come|pera come
¿Qué palabra lleva tilde por ser esdrújula?|pájaro|árbol|camión|lápiz
¿Por qué lleva tilde «camión»?|Es aguda y acaba en n|Es llana y acaba en n|Es esdrújula|Porque es un nombre propio`);

/* ---------- INGLÉS ---------- */
const EV=[
 ['Colours',1,'red|rojo;blue|azul;yellow|amarillo;green|verde;black|negro;white|blanco;orange|naranja;pink|rosa;purple|morado;brown|marrón;grey|gris'],
 ['Animals',1,'dog|perro;cat|gato;bird|pájaro;fish|pez;horse|caballo;cow|vaca;pig|cerdo;duck|pato;rabbit|conejo;mouse|ratón;lion|león;elephant|elefante;monkey|mono;tiger|tigre;frog|rana;snake|serpiente;sheep|oveja;bear|oso'],
 ['Family',1,'mother|madre;father|padre;brother|hermano;sister|hermana;grandma|abuela;grandpa|abuelo;baby|bebé;aunt|tía;uncle|tío;cousin|primo'],
 ['School',1,'pencil|lápiz;rubber|goma;book|libro;ruler|regla;pen|bolígrafo;chair|silla;table|mesa;schoolbag|mochila;scissors|tijeras;glue|pegamento;crayon|cera;notebook|cuaderno;teacher|profesor;classroom|clase'],
 ['Body',2,'head|cabeza;eyes|ojos;nose|nariz;mouth|boca;ears|orejas;hair|pelo;hands|manos;feet|pies;arms|brazos;legs|piernas;teeth|dientes;fingers|dedos;shoulders|hombros;knees|rodillas'],
 ['Food',2,'apple|manzana;banana|plátano;bread|pan;milk|leche;water|agua;cheese|queso;egg|huevo;chicken|pollo;rice|arroz;strawberry|fresa;carrot|zanahoria;ice cream|helado;cake|tarta;juice|zumo;soup|sopa;potato|patata;meat|carne'],
 ['Clothes',2,'T-shirt|camiseta;trousers|pantalones;dress|vestido;skirt|falda;shoes|zapatos;socks|calcetines;hat|sombrero;coat|abrigo;jumper|jersey;scarf|bufanda;gloves|guantes;boots|botas;cap|gorra'],
 ['Days',2,'Monday|lunes;Tuesday|martes;Wednesday|miércoles;Thursday|jueves;Friday|viernes;Saturday|sábado;Sunday|domingo'],
 ['Actions',3,'run|correr;jump|saltar;swim|nadar;read|leer;write|escribir;sing|cantar;dance|bailar;eat|comer;drink|beber;sleep|dormir;play|jugar;climb|trepar;fly|volar;cook|cocinar;draw|dibujar;listen|escuchar'],
 ['House',3,'kitchen|cocina;bedroom|dormitorio;bathroom|cuarto de baño;living room|salón;garden|jardín;bed|cama;sofa|sofá;window|ventana;door|puerta;stairs|escaleras;fridge|frigorífico;lamp|lámpara;shower|ducha;mirror|espejo'],
 ['Months',3,'January|enero;February|febrero;March|marzo;April|abril;May|mayo;June|junio;July|julio;August|agosto;September|septiembre;October|octubre;November|noviembre;December|diciembre'],
 ['Weather',3,"it's sunny|hace sol;it's raining|está lloviendo;it's cloudy|está nublado;it's windy|hace viento;it's snowing|está nevando;it's hot|hace calor;it's cold|hace frío;it's foggy|hay niebla;storm|tormenta;rainbow|arcoíris"],
 ['Sports',3,'football|fútbol;basketball|baloncesto;swimming|natación;tennis|tenis;cycling|ciclismo;skating|patinaje;volleyball|voleibol;running|correr;climbing|escalada;horse riding|equitación'],
 ['Jobs',4,'doctor|médico;nurse|enfermero;firefighter|bombero;police officer|policía;cook|cocinero;farmer|granjero;vet|veterinario;pilot|piloto;dentist|dentista;mechanic|mecánico;waiter|camarero;builder|albañil;shop assistant|dependiente'],
 ['Town',4,'library|biblioteca;park|parque;supermarket|supermercado;bakery|panadería;cinema|cine;museum|museo;swimming pool|piscina;train station|estación de tren;post office|oficina de correos;bank|banco;street|calle;bridge|puente;playground|parque infantil'],
 ['Adjectives',4,'big|grande;small|pequeño;tall|alto;short|bajo;fast|rápido;slow|lento;happy|feliz;sad|triste;old|viejo;young|joven;new|nuevo;beautiful|bonito;ugly|feo;strong|fuerte;funny|divertido'],
 ['Wild animals',5,'giraffe|jirafa;zebra|cebra;crocodile|cocodrilo;kangaroo|canguro;penguin|pingüino;dolphin|delfín;whale|ballena;shark|tiburón;eagle|águila;owl|búho;bee|abeja;butterfly|mariposa;spider|araña;ant|hormiga;bat|murciélago;squirrel|ardilla'],
 ['Feelings',5,'tired|cansado;hungry|hambriento;thirsty|sediento;angry|enfadado;scared|asustado;bored|aburrido;excited|emocionado;nervous|nervioso;worried|preocupado;surprised|sorprendido'],
 ['Nature',6,'mountain|montaña;river|río;lake|lago;beach|playa;forest|bosque;desert|desierto;island|isla;sea|mar;volcano|volcán;waterfall|cascada;cave|cueva;sky|cielo;moon|luna;star|estrella'],
 ['Technology',6,'computer|ordenador;mobile phone|teléfono móvil;screen|pantalla;keyboard|teclado;headphones|auriculares;camera|cámara;password|contraseña;email|correo electrónico;website|página web;to download|descargar']];
function vocab(list,c,lang,name,voice){const sets=list.filter(x=>x[1]<=c),s=pick(sets),P=pairs(s[2]),p=pick(P),O=P.filter(x=>x!==p);
 if(Math.random()<.5)return mc(`¿Qué significa «${p[0]}»?`,p[1],O.map(x=>x[1]),{say:{pre:p[0],post:p[0],lang:voice},tag:s[0]});
 return mc(`¿Cómo se dice «${p[1]}» en ${name}?`,p[0],O.map(x=>x[0]),{say:{post:p[0],lang:voice},tag:s[0]})}
const ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const enN=n=>n<20?ONES[n]:n<100?TENS[n/10|0]+(n%10?'-'+ONES[n%10]:''):ONES[n/100|0]+' hundred'+(n%100?' and '+enN(n%100):'');
function e_num(c){const M=c===1?20:c===2?50:c<=4?100:999;const n=R(0,M);const w=[n+1,n-1,n+10,n>=13&&n<20?n+27:n+11,n*2%M].filter(v=>v>=0&&v<=M&&v!==n);
 if(Math.random()<.5)return mc(`¿Qué número es «${enN(n)}»?`,n,w,{big:true,say:{pre:enN(n),post:enN(n),lang:'en-GB'}});
 return mc(`¿Cómo se escribe ${n} en inglés?`,enN(n),w.map(enN),{big:true,say:{post:enN(n),lang:'en-GB'}})}
const IRR='go|went|gone;eat|ate|eaten;see|saw|seen;have|had|had;do|did|done;make|made|made;come|came|come;take|took|taken;buy|bought|bought;drink|drank|drunk;swim|swam|swum;write|wrote|written;run|ran|run;sleep|slept|slept;give|gave|given;find|found|found;think|thought|thought;sing|sang|sung;fly|flew|flown;break|broke|broken;speak|spoke|spoken;begin|began|begun;know|knew|known;say|said|said;win|won|won;wear|wore|worn;ride|rode|ridden;catch|caught|caught;teach|taught|taught;get|got|got';
function e_irr(c){const P=pairs(IRR),p=pick(P);const part=c>=6&&Math.random()<.4;
 const w=[p[0]+'ed',p[0],part?p[1]:p[2],pick(P)[part?2:1],p[0]+'s'];return mc(`¿Cuál es el ${part?'participio (past participle)':'pasado (past simple)'} de «${p[0]}»?`,part?p[2]:p[1],w,{say:{post:p.join(', '),lang:'en-GB'},exp:p.join(' – ')})}
const CMP='big|bigger|biggest;tall|taller|tallest;small|smaller|smallest;fast|faster|fastest;happy|happier|happiest;good|better|best;bad|worse|worst;beautiful|more beautiful|most beautiful;interesting|more interesting|most interesting;hot|hotter|hottest;funny|funnier|funniest;old|older|oldest;long|longer|longest;expensive|more expensive|most expensive;easy|easier|easiest';
function e_cmp(c){const p=pick(pairs(CMP)),sup=c>=6&&Math.random()<.5;const a=sup?'the '+p[2]:p[1];
 return mc(`${sup?'Superlativo':'Comparativo'} de «${p[0]}»:`,a,[p[0]+'er','more '+p[0],sup?p[1]:'the '+p[2],p[0]+(sup?'est':'r'),'most '+p[0]],{say:{post:`${p[0]}, ${p[1]}, the ${p[2]}`,lang:'en-GB'}})}
const E3=bank(`I ___ a dog.|have got|has got|am|is
She ___ two brothers.|has got|have got|is|are
They ___ happy.|are|is|am|has
I ___ nine years old.|am|is|are|have
There ___ a cat on the sofa.|is|are|am|be
There ___ three books on the table.|are|is|am|has
The ball is ___ the box. (dentro)|in|on|under|next to
The cat is ___ the table. (debajo)|under|on|in|behind
Can you swim? Yes, I ___.|can|can't|do|am
___ is your name?|What|Where|How|Who
___ old are you?|How|What|Where|Who
Where ___ you from?|are|is|am|do
___ is your birthday? In May.|When|What|Who|How
I like apples, ___ I don't like bananas.|but|and|or|because
This is ___ umbrella.|an|a|the two|some`);
const E4=bank(`He ___ football every day.|plays|play|playing|is play
She ___ to school by bus.|goes|go|going|gos
I ___ like spiders.|don't|doesn't|isn't|aren't
___ you like pizza?|Do|Does|Are|Is
My dad ___ coffee in the morning.|drinks|drink|drinking|is drink
We ___ TV now.|are watching|watch|is watching|watches
Look! It ___.|is raining|rains|rain|raining
___ she have a cat?|Does|Do|Is|Are
I always ___ my teeth.|brush|brushes|brushing|am brush
This is ___ book. (de Ana)|Ana's|Anas|Ana|of Ana
What time ___ you get up?|do|does|are|is
He ___ (not) like fish.|doesn't|don't|isn't|not
I ___ play the piano but I can play the guitar.|can't|can|don't|doesn't
How many legs ___ a spider have?|does|do|is|are`);
const E5=bank(`Yesterday I ___ to the park.|went|go|goes|going
Did you ___ the film?|see|saw|seen|sees
She ___ come to school yesterday.|didn't|don't|doesn't|wasn't
I ___ at home last night.|was|were|am|be
They ___ very tired yesterday.|were|was|is|be
There ___ many people at the party last Saturday.|were|was|is|be
___ you go to the beach last summer?|Did|Do|Were|Was
We ___ football after school yesterday.|played|play|plays|playing
Where ___ you yesterday?|were|was|did|are
My brother is ___ than me.|taller|more tall|tallest|tall
An elephant is ___ than a mouse.|bigger|biger|more big|biggest`);
const E6=bank(`I'm ___ visit my grandma tomorrow.|going to|go to|will to|going
I think it ___ rain tomorrow.|will|is|going|does
Have you ever ___ to London?|been|be|was|went
She has ___ her homework.|done|did|do|does
You ___ wear a helmet on your bike. (obligación)|must|mustn't|can|don't
Is there ___ milk in the fridge?|any|some|a|many
There are ___ apples on the table.|some|any|a|much
How ___ sugar do you want?|much|many|lot|long
How ___ brothers have you got?|many|much|lot|long
If it rains, I ___ stay at home.|will|would|am|did
The book ___ I'm reading is great.|that|who|where|when
She is ___ girl in the class. (más alta)|the tallest|taller|the taller|most tall
I was watching TV when the phone ___.|rang|ring|rings|was ring
We have lived here ___ 2020.|since|for|from|ago`);

/* ---------- VALENCIÀ ---------- */
const VV=[
 ['Colors',1,'rojo|roig;azul|blau;amarillo|groc;verde|verd;blanco|blanc;negro|negre;rosa|rosa;naranja|taronja;marrón|marró;gris|gris;morado|morat'],
 ['Animals',1,'perro|gos;gato|gat;caballo|cavall;vaca|vaca;cerdo|porc;oveja|ovella;conejo|conill;pez|peix;pájaro|ocell;gallina|gallina;rana|granota;ratón|ratolí;mariposa|papallona;lagartija|sargantana'],
 ['La família',1,'padre|pare;madre|mare;hermano|germà;hermana|germana;abuelo|iaio;abuela|iaia;tío|oncle;tía|tia;primo|cosí;hijo|fill;hija|filla'],
 ["L'escola",1,'lápiz|llapis;goma|goma;libro|llibre;cuaderno|quadern;silla|cadira;mesa|taula;mochila|motxilla;regla|regle;estuche|estoig;pizarra|pissarra;tijeras|tisores;profesora|mestra'],
 ['El cos',2,'cabeza|cap;mano|mà;pie|peu;ojo|ull;nariz|nas;boca|boca;oreja|orella;brazo|braç;pierna|cama;dedo|dit;pelo|cabell;diente|dent'],
 ['El menjar',2,'pan|pa;agua|aigua;leche|llet;manzana|poma;huevo|ou;queso|formatge;carne|carn;pescado|peix;plátano|plàtan;fresa|maduixa;pastel|pastís;zumo|suc'],
 ['Els dies',2,'lunes|dilluns;martes|dimarts;miércoles|dimecres;jueves|dijous;viernes|divendres;sábado|dissabte;domingo|diumenge'],
 ['Els mesos',3,'enero|gener;febrero|febrer;marzo|març;abril|abril;mayo|maig;junio|juny;julio|juliol;agosto|agost;septiembre|setembre;octubre|octubre;noviembre|novembre;diciembre|desembre'],
 ['La roba',3,'camiseta|samarreta;pantalón|pantaló;falda|falda;zapatos|sabates;calcetines|calcetins;abrigo|abric;jersey|jersei;guantes|guants;vestido|vestit;bufanda|bufanda'],
 ['La casa',3,'cocina|cuina;dormitorio|dormitori;baño|bany;ventana|finestra;puerta|porta;cama|llit;espejo|espill;sofá|sofà;jardín|jardí;techo|sostre;escalera|escala'],
 ['El temps',4,'lluvia|pluja;nieve|neu;viento|vent;nube|núvol;frío|fred;tormenta|tempesta;arcoíris|arc de Sant Martí;niebla|boira;estrella|estel'],
 ['Verbs',4,'comer|menjar;beber|beure;correr|córrer;saltar|botar;hablar|parlar;escribir|escriure;leer|llegir;escuchar|escoltar;aprender|aprendre;abrir|obrir;cerrar|tancar;coger|agafar;querer|voler;hacer|fer;ir|anar;tener|tindre;salir|eixir;decir|dir;poner|posar'],
 ['Adjectius',5,'grande|gran;pequeño|xicotet;alto|alt;bajo|baix;contento|content;triste|trist;bonito|bonic;feo|lleig;rápido|ràpid;lento|lent;nuevo|nou;viejo|vell;limpio|net;sucio|brut;lleno|ple;vacío|buit'],
 ['Natura',6,'montaña|muntanya;río|riu;mar|mar;playa|platja;bosque|bosc;árbol|arbre;flor|flor;hoja|fulla;piedra|pedra;lago|llac;cueva|cova;isla|illa']];
function v_vocab(c){const sets=VV.filter(x=>x[1]<=c),s=pick(sets),P=pairs(s[2]).filter(p=>p[0]!==p[1]),p=pick(P),O=P.filter(x=>x!==p);
 if(Math.random()<.6)return mc(`Com es diu «${p[0]}» en valencià?`,p[1],O.map(x=>x[1]),{say:{post:p[1],lang:'ca-ES'},sub:`¿Cómo se dice «${p[0]}» en valenciano?`});
 return mc(`Què vol dir «${p[1]}»?`,p[0],O.map(x=>x[0]),{say:{pre:p[1],post:p[1],lang:'ca-ES'},sub:`¿Qué significa «${p[1]}»?`})}
const VU=['zero','u','dos','tres','quatre','cinc','sis','set','huit','nou','deu','onze','dotze','tretze','catorze','quinze','setze','dèsset','dihuit','dènou','vint'];
const VT=['','','vint','trenta','quaranta','cinquanta','seixanta','setanta','huitanta','noranta'];
const vaN=n=>n<=20?VU[n]:n<100?VT[n/10|0]+(n%10?(n<30?'-i-':'-')+VU[n%10]:''):n===100?'cent':'';
function v_num(c){const n=R(0,c<=2?20:100);const w=[n+1,n-1,n+10,n-10,(n%10)*10+(n/10|0)].filter(v=>v>=0&&v<=100&&v!==n);
 if(Math.random()<.5)return mc(`Quin número és «${vaN(n)}»?`,n,w,{big:true,say:{pre:vaN(n),post:vaN(n),lang:'ca-ES'}});
 return mc(`Com s'escriu el ${n} en valencià?`,vaN(n),w.map(vaN),{big:true,say:{post:vaN(n),lang:'ca-ES'}})}
const VART="arbre|l';aigua|l';casa|la;gos|el;taula|la;llibre|el;ou|l';escola|l';mare|la;pare|el;home|l';porta|la;gat|el;illa|l';avió|l';finestra|la;cotxe|el;hora|l';xiquets|els;flors|les;ulls|els;cadires|les";
function v_art(c){const p=pick(pairs(VART));return mc(`Quin article va davant de «${p[0]}»?`,p[1]+(p[1]==="l'"?p[0]:' '+p[0]),["el","la","l'","els","les"].map(a=>a+(a==="l'"?p[0]:' '+p[0])),{big:true,sub:'Elige el artículo correcto.',say:{post:p[1]+(p[1]==="l'"?p[0]:' '+p[0]),lang:'ca-ES'}})}
function seq(list,word,label,voice){return c=>{const i=R(0,list.length-1),aft=Math.random()<.5,j=(i+(aft?1:list.length-1))%list.length;
 return mc(`Quin ${word} va ${aft?'després de':'abans de'} «${list[i]}»?`,list[j],list.filter((_,k)=>k!==j&&k!==i),{sub:`¿Qué ${label} va ${aft?'después de':'antes de'} «${list[i]}»?`,say:{post:list[j],lang:voice}})}}
const VDIES=pairs(VV[6][2]).map(p=>p[1]),VMESOS=pairs(VV[7][2]).map(p=>p[1]);
const ENDAYS=pairs(EV[7][2]).map(p=>p[0]),ENMON=pairs(EV[10][2]).map(p=>p[0]);
function enSeq(list,label){return c=>{const i=R(0,list.length-1),aft=Math.random()<.5,j=(i+(aft?1:list.length-1))%list.length;
 return mc(`What ${label} comes ${aft?'after':'before'} ${list[i]}?`,list[j],list.filter((_,k)=>k!==j&&k!==i),{sub:`¿Qué ${label==='day'?'día':'mes'} va ${aft?'después de':'antes de'} ${list[i]}?`,say:{post:list[j],lang:'en-GB'}})}}

/* ---------- CIENCIAS NATURALES ---------- */
const NAT={1:`¿Qué sentido usamos para oler?|El olfato|El oído|El tacto|La vista
¿Con qué órgano vemos?|Los ojos|La nariz|Las orejas|La lengua
¿Qué necesitan las plantas para vivir?|Agua, luz y aire|Solo piedras|Chocolate|Nada
¿Qué animal nace de un huevo?|La gallina|La vaca|El gato|El caballo
¿Qué parte de la planta está bajo tierra?|La raíz|La flor|La hoja|El fruto
¿Qué come un animal herbívoro?|Plantas|Carne|Piedras|Plástico
¿Cuál es un ser vivo?|Un árbol|Una piedra|Una mesa|Un coche
¿Qué debemos hacer después de ir al baño?|Lavarnos las manos|Comer|Dormir|Correr
¿Qué alimento es más sano?|La fruta|Las chucherías|Los bollos|Los refrescos
¿Cuántos sentidos tenemos?|Cinco|Tres|Siete|Diez
¿Con qué sentido notamos si algo está caliente?|El tacto|El oído|El gusto|La vista
¿Dónde vive el pez?|En el agua|En los árboles|En el desierto|Bajo tierra
¿Qué cubre el cuerpo de los pájaros?|Plumas|Pelo|Escamas|Nada
¿Qué animal es doméstico?|El gato|El león|El lobo|El tiburón
¿Qué animal tiene el cuerpo cubierto de pelo?|El perro|La sardina|La gallina|La serpiente`,
2:`¿Cómo se llaman los animales que comen carne?|Carnívoros|Herbívoros|Omnívoros|Vegetarianos
¿Qué animal come plantas y también carne?|El oso|La vaca|El león|La oveja
¿Qué usan los peces para respirar?|Branquias|Pulmones|Hojas|Plumas
¿Qué parte de la planta fabrica su alimento?|La hoja|La raíz|La flor|La semilla
¿En qué estado está el hielo?|Sólido|Líquido|Gaseoso|Ninguno
¿Qué le pasa al agua si la calentamos mucho?|Se evapora|Se congela|Se vuelve piedra|Nada
¿Qué huesos protegen el cerebro?|El cráneo|Las costillas|La columna|El fémur
¿Qué órgano bombea la sangre?|El corazón|El estómago|Los pulmones|El hígado
¿Qué animal es un reptil?|La serpiente|La rana|El delfín|El águila
¿De dónde sale una planta nueva?|De una semilla|De una piedra|De una hoja seca|Del aire
¿Qué es un animal vivíparo?|El que nace del vientre de su madre|El que nace de un huevo|El que vive en el agua|El que vuela
¿Cuál es un material natural?|La madera|El plástico|El vidrio|El hormigón
¿Para qué sirven los músculos?|Para movernos|Para pensar|Para ver|Para oír
¿Qué gas necesitamos para respirar?|Oxígeno|Humo|Helio|Vapor
¿Qué ayuda a cuidar el planeta?|Reciclar|Tirar basura al suelo|Dejar la luz encendida|Malgastar agua`,
3:`¿Cuáles son las tres funciones vitales?|Nutrición, relación y reproducción|Comer, dormir y jugar|Correr, saltar y nadar|Ver, oír y oler
¿Dónde empieza la digestión?|En la boca|En el estómago|En el intestino|En el hígado
¿Cómo se llama el proceso con el que las plantas fabrican su alimento?|Fotosíntesis|Digestión|Respiración|Evaporación
¿Cómo se llaman los animales sin esqueleto interno?|Invertebrados|Vertebrados|Mamíferos|Reptiles
¿Cuál de estos animales es invertebrado?|La araña|El perro|La trucha|El loro
¿Cuántas patas tiene un insecto?|Seis|Ocho|Cuatro|Diez
¿Cuántas patas tiene una araña?|Ocho|Seis|Cuatro|Diez
¿Qué es un ecosistema?|Los seres vivos y el lugar donde viven|Un tipo de planta|Una roca grande|Una máquina
¿Qué nos da el Sol?|Luz y calor|Agua|Sonido|Oxígeno
¿Qué es una máquina simple?|La palanca|El ordenador|El coche|La televisión
¿Qué material deja pasar la luz?|El vidrio|La madera|El hierro|El cartón
¿Qué hacen los riñones?|Limpian la sangre y producen la orina|Bombean la sangre|Digieren la comida|Mueven los huesos
¿Qué órgano usamos para respirar?|Los pulmones|El estómago|Los riñones|El corazón
¿Qué tipo de animal es la rana?|Anfibio|Reptil|Mamífero|Pez
¿Qué capa de la planta protege el tronco de un árbol?|La corteza|La raíz|La flor|El polen`,
4:`¿Cuál es la unidad más pequeña de los seres vivos?|La célula|El átomo|El órgano|El tejido
¿Qué parte de la célula guarda la información genética?|El núcleo|La membrana|El citoplasma|La pared
¿Qué tienen las células vegetales que no tienen las animales?|Cloroplastos y pared celular|Núcleo|Membrana|Citoplasma
¿Qué gas expulsan las plantas al hacer la fotosíntesis?|Oxígeno|Dióxido de carbono|Nitrógeno|Humo
¿A qué reino pertenecen las setas?|Hongos|Plantas|Animales|Minerales
¿Qué es la materia?|Todo lo que tiene masa y ocupa un lugar|Solo los líquidos|Solo lo que se ve|La luz
¿Cómo se llama el paso del agua de líquido a gas?|Evaporación|Solidificación|Fusión|Condensación
¿Cómo se llama el paso del agua de gas a líquido?|Condensación|Evaporación|Fusión|Solidificación
¿Cuál es una fuente de energía renovable?|El viento|El petróleo|El carbón|El gas natural
¿Qué tipo de animal es el murciélago?|Mamífero|Ave|Reptil|Insecto
¿Qué tipo de animal es la ballena?|Mamífero|Pez|Reptil|Anfibio
¿Qué es un fósil?|Restos de un ser vivo muy antiguo convertidos en piedra|Un mineral brillante|Una planta viva|Un tipo de volcán
¿Qué órgano controla todo el cuerpo?|El cerebro|El corazón|El estómago|Los pulmones
¿Qué plantas no tienen flores?|Los helechos y los musgos|Los rosales|Los naranjos|Los girasoles
¿Qué es la polinización?|El paso del polen de una flor a otra|La caída de las hojas|El crecimiento de la raíz|La fotosíntesis`,
5:`¿Cuáles son los tres tipos de rocas?|Magmáticas, sedimentarias y metamórficas|Duras, blandas y medianas|Grandes, pequeñas y medianas|Blancas, negras y grises
¿Qué aparato transporta la sangre por el cuerpo?|El aparato circulatorio|El aparato digestivo|El aparato respiratorio|El aparato locomotor
¿Qué vasos sanguíneos llevan la sangre desde el corazón?|Las arterias|Las venas|Los nervios|Los tendones
¿Dónde se intercambian los gases en los pulmones?|En los alvéolos|En la tráquea|En la nariz|En el estómago
¿Qué sistema recibe y envía órdenes por los nervios?|El sistema nervioso|El aparato digestivo|El aparato excretor|El esqueleto
¿Cómo se llama la unión entre dos huesos?|Articulación|Tendón|Músculo|Nervio
¿Qué es la biodiversidad?|La variedad de seres vivos|Un tipo de roca|La temperatura del aire|Un planeta
¿Qué es la gravedad?|La fuerza que atrae los objetos hacia la Tierra|La fuerza del viento|La fuerza de los imanes|La fuerza de los músculos
¿Qué atrae un imán?|El hierro|La madera|El plástico|El vidrio
¿Qué es un circuito eléctrico?|Un camino cerrado por el que circula la electricidad|Una pila sola|Un cable roto|Una bombilla apagada
¿Qué material conduce bien la electricidad?|El cobre|La madera|El plástico|La goma
¿Cuál es el planeta más grande del sistema solar?|Júpiter|La Tierra|Marte|Mercurio
¿Qué es una mezcla homogénea?|Una mezcla en la que no se distinguen sus partes|Arena con piedras|Agua con aceite|Una ensalada
¿Qué nutrientes nos dan sobre todo energía?|Los hidratos de carbono|Las vitaminas|El agua|Las sales minerales
¿Qué gas contamina el aire cuando quemamos gasolina?|Dióxido de carbono|Oxígeno|Helio|Nitrógeno puro`,
6:`¿Qué aparato elimina los desechos por la orina?|El aparato excretor|El aparato digestivo|El aparato respiratorio|El aparato circulatorio
¿Qué glándulas producen hormonas?|Las glándulas endocrinas|Los músculos|Los huesos|Los pulmones
¿Qué célula reproductora produce la mujer?|El óvulo|El espermatozoide|La neurona|El glóbulo rojo
¿Qué célula transmite los impulsos nerviosos?|La neurona|El glóbulo rojo|El óvulo|La célula muscular
¿Qué transportan los glóbulos rojos?|Oxígeno|Comida sin digerir|Orina|Polen
¿Qué son los microorganismos?|Seres vivos que solo se ven con microscopio|Animales grandes|Minerales|Plantas con flor
¿Qué capa de la Tierra está en el centro?|El núcleo|La corteza|El manto|La atmósfera
¿Qué capa de gases rodea la Tierra?|La atmósfera|La hidrosfera|La litosfera|La corteza
¿Qué es la energía cinética?|La que tiene un cuerpo en movimiento|La de la comida|La del Sol|La de un enchufe
¿Qué tipo de energía guarda una pila?|Energía química|Energía eólica|Energía nuclear|Energía mareomotriz
¿Cuál es una fuente de energía no renovable?|El carbón|El Sol|El viento|El agua de los ríos
¿Qué es la densidad?|La relación entre la masa y el volumen|El peso de un líquido|La temperatura|El tamaño
¿Qué provoca el exceso de efecto invernadero?|El calentamiento global|Más nieve siempre|Menos sol|Más oxígeno
¿Quién describió la ley de la gravedad?|Isaac Newton|Albert Einstein|Marie Curie|Charles Darwin
¿Qué científica ganó dos premios Nobel por estudiar la radiactividad?|Marie Curie|Rosalind Franklin|Ada Lovelace|Jane Goodall`};
const PLAN=['Mercurio','Venus','la Tierra','Marte','Júpiter','Saturno','Urano','Neptuno'];
function n_plan(c){const i=R(0,6);return mc(`Desde el Sol, ¿qué planeta va justo después de ${PLAN[i]}?`,PLAN[i+1],PLAN.filter((_,k)=>k!==i+1&&k!==i),{exp:'Orden: '+PLAN.join(', ')})}
const ANIM='perro|Mamífero;delfín|Mamífero;murciélago|Mamífero;ballena|Mamífero;águila|Ave;pingüino|Ave;gallina|Ave;avestruz|Ave;serpiente|Reptil;tortuga|Reptil;cocodrilo|Reptil;lagartija|Reptil;rana|Anfibio;salamandra|Anfibio;sapo|Anfibio;sardina|Pez;tiburón|Pez;trucha|Pez;caballito de mar|Pez';
function n_anim(c){const p=pick(pairs(ANIM));return mc(`¿A qué grupo de vertebrados pertenece el ${p[0]}?`,p[1],['Mamífero','Ave','Reptil','Anfibio','Pez'],{exp:{Mamífero:'Los mamíferos maman leche de su madre.',Ave:'Las aves tienen plumas y pico.',Reptil:'Los reptiles tienen escamas y respiran por pulmones.',Anfibio:'Los anfibios viven en el agua y en la tierra y tienen piel húmeda.',Pez:'Los peces respiran por branquias.'}[p[1]]})}

/* ---------- CIENCIAS SOCIALES ---------- */
const SOC={1:`¿Quién apaga los incendios?|El bombero|El médico|El panadero|El cartero
¿Quién cura a los enfermos?|El médico|El bombero|El cartero|El pintor
¿Quién reparte las cartas?|El cartero|El policía|El cocinero|El agricultor
¿Qué color del semáforo indica que podemos cruzar?|Verde|Rojo|Ámbar|Azul
¿Por dónde cruzamos la calle?|Por el paso de peatones|Por cualquier sitio|Entre los coches|Por la rotonda
¿Qué medio de transporte va por el mar?|El barco|El avión|El tren|El autobús
¿Qué medio de transporte va por el aire?|El avión|El barco|El coche|La bicicleta
¿Quién es el hermano de tu padre?|Tu tío|Tu abuelo|Tu primo|Tu sobrino
¿Quién es la madre de tu madre?|Tu abuela|Tu tía|Tu prima|Tu hermana
¿Qué estación viene después del verano?|El otoño|El invierno|La primavera|El verano
¿En qué estación hace más frío?|En invierno|En verano|En primavera|En otoño
¿Cuántos días tiene una semana?|Siete|Cinco|Diez|Doce
¿Dónde compramos el pan?|En la panadería|En la farmacia|En la librería|En la zapatería
¿Dónde compramos las medicinas?|En la farmacia|En la panadería|En la frutería|En la pescadería
¿Dónde vamos a coger libros prestados?|A la biblioteca|Al supermercado|Al cine|A la piscina`,
2:`¿Cuántos meses tiene un año?|Doce|Diez|Siete|Treinta
¿Cuántas estaciones tiene un año?|Cuatro|Dos|Tres|Doce
¿Qué es un pueblo?|Una localidad pequeña|Una ciudad muy grande|Un país|Un continente
¿Quién gobierna un ayuntamiento?|El alcalde o la alcaldesa|El rey|El médico|El director del colegio
¿Qué es un paisaje de costa?|El que está junto al mar|El que está en la montaña|El que está en el desierto|El que está bajo tierra
¿Qué es una montaña?|Una gran elevación del terreno|Un río|Un lago|Una llanura
¿Qué es un río?|Una corriente de agua que llega al mar, a un lago o a otro río|Un lago pequeño|Una montaña de agua|Una nube
¿Qué trabajo es del sector primario?|Agricultor|Profesor|Médico|Mecánico
¿De dónde se obtiene la leche?|De las vacas, las cabras y las ovejas|De los árboles|De las minas|Del mar
¿Qué es el pasado?|Lo que ya ha ocurrido|Lo que pasa ahora|Lo que pasará|Un sueño
¿Qué instrumento nos ayuda a orientarnos?|La brújula|El termómetro|El reloj|La regla
¿Por dónde sale el Sol?|Por el este|Por el oeste|Por el norte|Por el sur
¿Qué gira alrededor de la Tierra?|La Luna|El Sol|Marte|Júpiter
¿Qué es una línea del tiempo?|Un dibujo que ordena hechos según cuándo ocurrieron|Un reloj|Un mapa|Una regla
¿Cuántos años tiene un siglo?|100|10|1000|50`,
3:`¿Cuál es la capital de España?|Madrid|Barcelona|Valencia|Sevilla
¿Cuántas provincias tiene la Comunitat Valenciana?|Tres|Dos|Cuatro|Cinco
¿Cuál es la capital de la Comunitat Valenciana?|Valencia|Alicante|Castellón de la Plana|Elche
¿Qué movimiento de la Tierra produce el día y la noche?|La rotación|La traslación|El viento|Las mareas
¿Cuánto tarda la Tierra en dar una vuelta alrededor del Sol?|Un año|Un día|Un mes|Una semana
¿Qué es la atmósfera?|La capa de aire que rodea la Tierra|El agua de los mares|El suelo|El centro de la Tierra
¿Qué instrumento mide la temperatura?|El termómetro|El pluviómetro|La veleta|La brújula
¿Qué instrumento mide la lluvia?|El pluviómetro|El termómetro|La brújula|El anemómetro
¿Qué es un mapa?|Un dibujo de un lugar visto desde arriba|Una foto del cielo|Un libro de cuentos|Un dibujo de personas
¿Qué es el clima?|El tiempo que suele hacer en un lugar durante muchos años|El tiempo que hace hoy|La temperatura de una casa|Una nube
¿Qué es la Prehistoria?|La etapa anterior a la invención de la escritura|La época de los castillos|La época actual|La época de los romanos
¿En qué continente está España?|Europa|Asia|África|América
¿Qué servicio público nos atiende si estamos enfermos?|El centro de salud|La biblioteca|El polideportivo|El cine
¿Qué es un municipio?|Un territorio gobernado por un ayuntamiento|Un país|Un río|Una montaña
¿Qué es el ciclo del agua?|El recorrido del agua entre el mar, el aire y la tierra|Una bicicleta acuática|Una piscina|Un tipo de nube`,
4:`¿Qué cordillera separa España de Francia?|Los Pirineos|Los Alpes|Sierra Nevada|Los Andes
¿Cuál es el río más largo de la península ibérica?|El Tajo|El Ebro|El Júcar|El Turia
¿Qué río desemboca en Cullera, en la provincia de Valencia?|El Júcar|El Segura|El Ebro|El Miño
¿Qué mar baña la Comunitat Valenciana?|El mar Mediterráneo|El mar Cantábrico|El océano Atlántico|El mar del Norte
¿Cuáles son las provincias de la Comunitat Valenciana?|Castellón, Valencia y Alicante|Murcia, Valencia y Alicante|Teruel, Castellón y Valencia|Valencia, Cuenca y Albacete
¿Qué pueblo construyó acueductos y calzadas en Hispania?|Los romanos|Los vikingos|Los aztecas|Los egipcios
¿Qué lengua hablaban los romanos?|El latín|El griego|El árabe|El inglés
¿Qué es la población?|Las personas que viven en un lugar|El número de casas|Las calles de un pueblo|Los animales de un bosque
¿Qué sector económico incluye el comercio y el turismo?|El sector terciario o de servicios|El sector primario|El sector secundario|Ninguno
¿Cuál es el pico más alto de España?|El Teide|El Mulhacén|El Aneto|El Everest
¿Qué es una isla?|Tierra rodeada de agua por todas partes|Una montaña muy alta|Un río ancho|Un desierto
¿Qué es la Meseta?|Una gran llanura alta en el centro de la península|Un mar interior|Un río|Una isla
¿Qué etapa histórica empieza con la invención de la escritura?|La Edad Antigua|La Prehistoria|La Edad Media|La Edad Moderna
¿Cómo se llamaban los pueblos que vivían en el este de la península antes de los romanos?|Íberos|Vikingos|Mayas|Celtas del norte de Europa
¿Qué es el Estatuto de Autonomía?|La norma básica de una comunidad autónoma|Un monumento|Un río|Una fiesta`,
5:`¿Cuántas comunidades autónomas tiene España?|17|15|20|50
¿Cuál es la norma más importante de España?|La Constitución|El Estatuto de Autonomía|El reglamento del colegio|Una ordenanza municipal
¿En qué año se aprobó la Constitución española?|1978|1492|1936|2000
¿Qué es la Unión Europea?|Una organización de países europeos|Un país|Una ciudad|Un equipo de fútbol
¿Cuál es la moneda de la Unión Europea?|El euro|La peseta|El dólar|La libra
¿Qué etapa de la historia empezó en el año 476?|La Edad Media|La Edad Moderna|La Prehistoria|La Edad Contemporánea
¿Qué pueblo llegó a la península en el año 711?|Los musulmanes|Los romanos|Los íberos|Los vikingos
¿Qué rey conquistó Valencia en 1238?|Jaime I|Felipe II|Carlos III|Alfonso X
¿Qué clima tiene la costa valenciana?|Mediterráneo|Oceánico|De montaña|Tropical
¿Qué son los paralelos?|Líneas imaginarias paralelas al ecuador|Líneas que unen los polos|Ríos|Carreteras
¿Qué son los meridianos?|Líneas imaginarias que van de polo a polo|Líneas paralelas al ecuador|Montañas|Fronteras
¿Qué indica la escala de un mapa?|Cuántas veces se ha reducido la realidad|Los colores del mapa|El título del mapa|La fecha
¿Qué es la natalidad?|El número de nacimientos|El número de muertes|El número de viajes|El número de casas
¿Cuál es el continente más grande?|Asia|Europa|Oceanía|África
¿Qué océano está entre Europa y América?|El océano Atlántico|El océano Pacífico|El océano Índico|El océano Glacial Ártico`,
6:`¿En qué año llegó Colón a América?|1492|1789|1238|1812
¿Qué edad empieza en 1492?|La Edad Moderna|La Edad Media|La Edad Contemporánea|La Prehistoria
¿Qué hecho marca el inicio de la Edad Contemporánea?|La Revolución francesa (1789)|La llegada a América|La caída de Roma|La invención de la escritura
¿Cómo llamaban a la Constitución de 1812?|La Pepa|La Juana|La Isabel|La Carmen
¿Qué forma de gobierno tiene España según la Constitución?|Monarquía parlamentaria|República|Dictadura|Imperio
¿Quién aprueba las leyes en España?|Las Cortes Generales (Congreso y Senado)|El rey solo|Los ayuntamientos|Los jueces
¿Cómo se llama el gobierno de la Comunitat Valenciana?|La Generalitat|La Xunta|El Cabildo|La Diputación General
¿Cuántos países forman la Unión Europea?|27|12|50|15
¿Qué fue la Revolución Industrial?|El paso a fabricar con máquinas en fábricas|Una guerra mundial|El descubrimiento de América|La invención de la escritura
¿Entre qué años fue la Guerra Civil española?|1936 y 1939|1808 y 1814|1914 y 1918|1492 y 1500
¿Quién pintó «El 3 de mayo en Madrid» (Los fusilamientos)?|Francisco de Goya|Pablo Picasso|Joaquín Sorolla|Diego Velázquez
¿Qué pintor valenciano es famoso por sus escenas de playa llenas de luz?|Joaquín Sorolla|Francisco de Goya|Salvador Dalí|Joan Miró
¿Qué es el sector secundario?|La industria y la construcción|La agricultura|El comercio|La pesca
¿Qué es la emigración?|Irse a vivir a otro lugar o país|Llegar a vivir a un país|Ir de vacaciones|Nacer
¿Qué derecho reconoce la Constitución a todos los niños?|La educación|Conducir|Votar|Trabajar en una fábrica`};
const CCAA='Andalucía|Sevilla;Aragón|Zaragoza;Asturias|Oviedo;Illes Balears|Palma;Cantabria|Santander;Castilla-La Mancha|Toledo;Castilla y León|Valladolid;Cataluña|Barcelona;Comunitat Valenciana|Valencia;Extremadura|Mérida;Galicia|Santiago de Compostela;La Rioja|Logroño;Región de Murcia|Murcia;Navarra|Pamplona;País Vasco|Vitoria-Gasteiz;Comunidad de Madrid|Madrid';
const EUR='Francia|París;Italia|Roma;Alemania|Berlín;Portugal|Lisboa;Reino Unido|Londres;Grecia|Atenas;Países Bajos|Ámsterdam;Bélgica|Bruselas;Austria|Viena;Suecia|Estocolmo;Noruega|Oslo;Dinamarca|Copenhague;Irlanda|Dublín;Polonia|Varsovia;Suiza|Berna;Finlandia|Helsinki;Hungría|Budapest;Chequia|Praga';
const capQ=(s,what)=>c=>{const P=pairs(s),p=pick(P);return mc(`¿Cuál es la capital de ${p[0]}?`,p[1],P.filter(x=>x!==p).map(x=>x[1]),{sub:what})};
const PROV='Alicante|Alicante;Castellón|Castellón de la Plana;Valencia|Valencia;Murcia|Murcia;Albacete|Albacete;Teruel|Teruel';

/* ---------- ASIGNATURAS ---------- */
const T=(n,a,b,g)=>({n,a,b,g});
const S=[
 {id:'mat',n:'Matemáticas',col:'#e8473b',t:[T('Números y cifras',1,6,m_valor),T('Anterior y siguiente',1,2,m_sigue),T('Mayor, menor o igual',1,3,m_compara),T('Sumas',1,6,m_suma),T('Restas',1,6,m_resta),T('Tablas de multiplicar',2,6,m_tablas),T('Doble, triple y mitad',2,3,m_doble),T('Multiplicaciones',3,6,m_mult),T('Divisiones',3,6,m_div),T('Fracciones',3,6,m_frac),T('Decimales',4,6,m_dec),T('Redondeo',4,5,m_redondeo),T('Números romanos',4,6,m_rom),T('Porcentajes',5,6,m_porc),T('Potencias y raíces',5,6,m_pot),T('Múltiplos y divisores',5,6,m_multdiv),T('Operaciones combinadas',5,6,m_comb),T('Números negativos',6,6,m_neg),T('Dinero',1,3,m_dinero),T('Medidas',2,6,m_medida),T('Geometría',1,6,m_geo),T('Ángulos y figuras',4,6,ANG),T('Problemas',1,6,m_prob),T('Leer la hora',1,4,esClock),T('Poner la hora',1,4,esSet)]},
 {id:'len',n:'Lengua',col:'#2453c7',t:[T('Sílabas',1,3,l_silabas),T('Ortografía',1,8,l_orto),T('Sinónimos y antónimos',2,7,l_sinant),T('Clases de palabras',1,8,l_cat),T('Agudas, llanas y esdrújulas',3,8,l_tonica),T('Tiempos verbales',3,8,l_verbo),T('Gramática básica',1,2,L12),T('Palabras y textos',3,4,L34),T('Oraciones y figuras literarias',5,6,L56)]},
 {id:'ing',n:'Inglés',col:'#1f9d55',t:[T('Vocabulary',1,8,c=>vocab(EV,c,'inglés','English','en-GB')),T('Numbers',1,6,e_num),T('Days and months',2,6,c=>enSeq(c>=3&&Math.random()<.5?ENMON:ENDAYS,c>=3&&Math.random()<.5?'month':'day')(c)),T('What time is it?',2,6,enClock),T('Set the clock',2,6,enSet),T('Grammar',3,6,c=>[0,0,0,E3,E4,E5,E6][c===3?3:c===4?pick([3,4]):c===5?pick([4,5]):pick([5,6])]()),T('Irregular verbs',5,10,e_irr),T('Comparatives',5,8,e_cmp)]},
 {id:'val',n:'Valencià',col:'#f2a516',t:[T('Vocabulari',1,10,v_vocab),T('Els números',1,4,v_num),T('Dies i mesos',2,6,c=>(c>=3&&Math.random()<.5?seq(VMESOS,'mes','mes','ca-ES'):seq(VDIES,'dia','día','ca-ES'))(c)),T('Els articles',3,8,v_art)]},
 {id:'nat',n:'Ciencias Naturales',col:'#0e9c8f',t:[T('Preguntas del curso',1,6,c=>bank(NAT[c])()),T('Grupos de animales',2,6,n_anim),T('Los planetas',3,6,n_plan)]},
 {id:'soc',n:'Ciencias Sociales',col:'#8a4fd6',t:[T('Preguntas del curso',1,6,c=>bank(SOC[c])()),T('Provincias y capitales',3,4,capQ(PROV,'Capital de provincia')),T('Comunidades autónomas',5,6,capQ(CCAA,'Capital de la comunidad autónoma')),T('Capitales de Europa',6,6,capQ(EUR,'Capital del país'))]}];
return {S,R,pick,shuf,enT,esT,mc,bank,pairs,fmt,rd,gcd,lcm,lines};
})();
if(typeof module!=='undefined')module.exports=APP;
