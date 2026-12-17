/* ESO (cursos 7-10) y Bachillerato (cursos 11-12) */
(function(A){
const {S,R,pick,mc,bank,pairs,fmt,rd,gcd,lcm}=A;
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
const sup=n=>String(n).split('').map(c=>SUP[c]).join('');
const dm=s=>String(s).replace(/-/g,'−');
const nz=n=>[n+1,n-1,-n,n+2,n-2,n+10].filter(v=>v!==n);
const sg=(a,first)=>a<0?(first?'−':' − ')+Math.abs(a):(first?'':' + ')+a;
const term=(a,v,first)=>{if(!a)return'';const k=Math.abs(a)===1?'':Math.abs(a);return(a<0?(first?'−':' − '):(first?'':' + '))+k+v};
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(Math.abs(n),d)||1;n/=g;d/=g;return d===1?dm(n):dm(n)+'/'+d};
const ofs=(q,a,w,x)=>mc(q,a,w,x);

/* ---------- MATEMÁTICAS ESO / BACH ---------- */
function ent(c){const a=R(-20,20),b=R(-20,20),op=pick(['+','−','×']);const r=op==='+'?a+b:op==='−'?a-b:a*b;const p=x=>x<0?`(${dm(x)})`:x;
 return mc(`${dm(a)} ${op} ${p(b)} =`,dm(r),nz(r).concat([op==='+'?a-b:a+b]).map(dm),{big:true,exp:op==='×'?'Regla de los signos: + · + = +, − · − = +, + · − = −.':'Restar un número es sumar su opuesto.'})}
function fracop(c){const a=R(1,9),b=R(2,9),x=R(1,9),y=R(2,9),op=pick(['×',':','+','−']);let n,d;
 if(op==='×'){n=a*x;d=b*y}else if(op===':'){n=a*y;d=b*x}else{n=op==='+'?a*y+x*b:a*y-x*b;d=b*y}
 return mc(`${a}/${b} ${op} ${x}/${y} =`,fr(n,d),[fr(a+x,b+y),fr(op==='×'?a*y:a*x,op==='×'?b*x:b*y),fr(n+1,d),fr(d,n||1),fr(a-x,b-y||1)],{big:true,exp:{'×':'Numerador por numerador y denominador por denominador.',':':'Se multiplica en cruz.','+':'Se reduce a común denominador y se suman los numeradores.','−':'Se reduce a común denominador y se restan los numeradores.'}[op]})}
function potp(c){const b=R(2,9),m=R(2,8),n=R(2,8),t=R(0,c>=9?3:2);
 if(t===0)return mc(`${b}${sup(m)} · ${b}${sup(n)} =`,`${b}${sup(m+n)}`,[`${b}${sup(m*n)}`,`${b*b}${sup(m+n)}`,`${b}${sup(Math.abs(m-n))}`],{big:true,exp:'Misma base: se suman los exponentes.'});
 if(t===1){const M=n+R(1,6);return mc(`${b}${sup(M)} : ${b}${sup(n)} =`,`${b}${sup(M-n)}`,[`${b}${sup(M+n)}`,`${b}${sup(M*n)}`,`1${sup(M-n)}`],{big:true,exp:'Misma base: se restan los exponentes.'})}
 if(t===2)return mc(`(${b}${sup(m)})${sup(n)} =`,`${b}${sup(m*n)}`,[`${b}${sup(m+n)}`,`${b*n}${sup(m)}`,`${b}${sup(m+n+1)}`],{big:true,exp:'Potencia de una potencia: se multiplican los exponentes.'});
 const e=R(1,3);return mc(`${b}${sup(-e)} =`,`1/${b**e}`,[`−${b**e}`,dm(-b*e),`1/${b*e}`],{big:true,exp:`Exponente negativo: 1/${b}${sup(e)} = 1/${b**e}`})}
function cient(c){const m=R(11,99)/10,e=pick([-6,-5,-4,-3,-2,3,4,5,6,7,8,9]);const val=m*10**e;const s=e>0?fmt(Math.round(val)):val.toFixed(-e+1).replace('.',',');
 const f=(x,k)=>`${fmt(x)} · 10${sup(k)}`;return mc(`Escribe ${s} en notación científica`,f(m,e),[f(m,e+1),f(m,e-1),f(rd(m*10,1),e-1),f(m,-e)],{exp:'Una sola cifra entera (distinta de 0) multiplicada por una potencia de 10.'})}
function ec1(c){const x=R(-9,9),a=pick([2,3,4,5,6,7,-2,-3]),b=R(-15,15)||4,k=a*x+b;let e=`${term(a,'x',1)}${sg(b)} = ${dm(k)}`;
 if(c>=9&&Math.random()<.6){const d=pick([1,2,-1,3,-4].filter(v=>v!==a)),e2=k-d*x;e=`${term(a,'x',1)}${sg(b)} = ${term(d,'x',1)}${e2?sg(e2):''}`}
 return mc(`Resuelve: ${e}`,`x = ${dm(x)}`,[x+1,x-1,-x,x+2,x*2].filter(v=>v!==x).map(v=>`x = ${dm(v)}`),{big:false})}
function poly2(a,b,c0){return(term(a,'x²',1)+term(b,'x',0)+(c0?sg(c0):''))}
function ec2(c){let r1=R(-8,8),r2=R(-8,8);if(r1===r2)r2++;const b=-(r1+r2),k=r1*r2;const S2=(p,q)=>{const[u,v]=[p,q].sort((m,n)=>m-n);return`x = ${dm(u)}, x = ${dm(v)}`};
 return mc(`Resuelve: ${poly2(1,b,k)} = 0`,S2(r1,r2),[S2(-r1,-r2),S2(r1,-r2),S2(-r1,r2),S2(r1+1,r2-1)],{exp:`Las soluciones suman ${dm(-b)} y multiplican ${dm(k)}. También con x = (−b ± √(b² − 4ac)) / 2a.`})}
function sis(c){const x=R(-5,9),y=R(-5,9),a=R(2,4),b=R(1,3);const S2=(p,q)=>`x = ${dm(p)}, y = ${dm(q)}`;
 return mc(`Resuelve el sistema:  x + y = ${dm(x+y)}  ;  ${a}x${term(-b,'y')} = ${dm(a*x-b*y)}`,S2(x,y),[S2(y,x),S2(x+1,y-1),S2(-x,y),S2(x,-y)],{exp:'Por sustitución: despeja y = '+dm(x+y)+' − x en la primera y sustitúyela en la segunda.'})}
function polin(c){const t=R(0,2);
 if(t===0){const a=R(1,4),b=R(-6,6),k=R(-9,9),x=R(-3,3),v=a*x*x+b*x+k;return mc(`Si P(x) = ${poly2(a,b,k)}, ¿cuánto vale P(${dm(x)})?`,dm(v),nz(v).map(dm),{exp:`Sustituye x por ${dm(x)}.`})}
 const a=R(1,9);if(t===1){const s=pick([1,-1]);return mc(`Desarrolla (x ${s>0?'+':'−'} ${a})²`,poly2(1,2*a*s,a*a),[poly2(1,0,a*a),poly2(1,a*s,a*a),poly2(1,2*a*s,2*a),poly2(1,-2*a*s,a*a)],{exp:'(a ± b)² = a² ± 2ab + b²'})}
 return mc(`Desarrolla (x + ${a})(x − ${a})`,poly2(1,0,-a*a),[poly2(1,0,a*a),poly2(1,2*a,-a*a),poly2(1,-2*a,a*a)],{exp:'Suma por diferencia = diferencia de cuadrados: a² − b²'})}
const TRI=[[3,4,5],[5,12,13],[8,15,17],[6,8,10],[7,24,25],[9,12,15]];
function pita(c){const[t,k]=[pick(TRI),R(1,3)],[a,b,h]=t.map(v=>v*k);if(Math.random()<.5)return mc(`Los catetos de un triángulo rectángulo miden ${a} y ${b} cm. ¿Cuánto mide la hipotenusa?`,`${h} cm`,[a+b,h+1,h-1,Math.round(Math.sqrt(a*a+b*b)/2)].map(v=>v+' cm'),{exp:`h² = ${a}² + ${b}² = ${h*h}; h = ${h}`});
 return mc(`La hipotenusa mide ${h} cm y un cateto ${a} cm. ¿Cuánto mide el otro cateto?`,`${b} cm`,[h-a,b+1,b-1,h+a].map(v=>v+' cm'),{exp:`b² = ${h}² − ${a}² = ${b*b}; b = ${b}`})}
function func(c){const t=R(0,2);const m=R(-5,5)||2,n=R(-9,9);
 if(t===0)return mc(`¿Cuál es la pendiente de la recta y = ${term(m,'x',1)}${n?sg(n):''}?`,dm(m),[n,-m,m+1,1/m===Infinity?0:-n].map(dm),{exp:'En y = mx + n, la pendiente es m.'});
 if(t===1)return mc(`¿En qué punto corta al eje Y la recta y = ${term(m,'x',1)}${n?sg(n):''}?`,`(0, ${dm(n)})`,[`(${dm(n)}, 0)`,`(0, ${dm(m)})`,`(0, ${dm(-n)})`,`(${dm(m)}, ${dm(n)})`],{exp:'Se hace x = 0: y = n.'});
 const x1=R(-4,3),dx=R(1,4),y1=R(-6,6);return mc(`¿Cuál es la pendiente de la recta que pasa por A(${dm(x1)}, ${dm(y1)}) y B(${dm(x1+dx)}, ${dm(y1+m*dx)})?`,dm(m),[-m,m*dx,dx,m+1].map(dm),{exp:`m = (y₂ − y₁) / (x₂ − x₁) = ${dm(m*dx)} / ${dx} = ${dm(m)}`})}
function estad(c){const t=R(0,2);let v=Array.from({length:5},()=>R(1,10));
 if(t===0){const s=v.reduce((a,b)=>a+b,0);v[4]+=(5-s%5)%5;const m=v.reduce((a,b)=>a+b,0)/5;return mc(`¿Cuál es la media de ${v.join(', ')}?`,m,[m+1,m-1,[...v].sort((a,b)=>a-b)[2],v.reduce((a,b)=>a+b,0)],{exp:`Suma ${v.reduce((a,b)=>a+b,0)} y divide entre 5.`})}
 if(t===1){const o=[...v].sort((a,b)=>a-b);return mc(`¿Cuál es la mediana de ${v.join(', ')}?`,o[2],[o[1],o[3],rd(v.reduce((a,b)=>a+b,0)/5,1),o[0],o[2]+1,o[2]-1],{exp:`Ordenados: ${o.join(', ')}. El del centro es ${o[2]}.`})}
 const m=R(1,9),o=[1,2,3,4,5,6,7,8,9,10].filter(x=>x!==m).sort(()=>Math.random()-.5).slice(0,3);v=[m,o[0],m,o[1],o[2]];
 return mc(`¿Cuál es la moda de ${v.join(', ')}?`,m,o.concat([m+1]),{exp:'La moda es el valor que más se repite.'})}
function prob(c){const t=R(0,2);
 if(t===0){const E=pick([['salga un número par',3],['salga un múltiplo de 3',2],['salga más de 4',2],['salga un 6',1],['salga un número primo',3],['salga menos de 5',4]]);return mc(`Al lanzar un dado, ¿qué probabilidad hay de que ${E[0]}?`,fr(E[1],6),[fr(E[1]+1,6),fr(1,E[1]),fr(6-E[1],6),fr(E[1],12)],{exp:`Casos favorables ${E[1]} entre 6 posibles.`})}
 if(t===1){const r=R(1,9),a=R(1,9),v=R(0,5);return mc(`Una bolsa tiene ${r} bolas rojas, ${a} azules${v?' y '+v+' verdes':''}. ¿Probabilidad de sacar una roja?`,fr(r,r+a+v),[fr(a,r+a+v),fr(r,a+v||1),fr(1,r+a+v),fr(r+1,r+a+v)],{exp:`Regla de Laplace: ${r} favorables / ${r+a+v} posibles.`})}
 const n=R(2,3);return mc(`Lanzamos ${n} monedas. ¿Probabilidad de que salgan todas cara?`,fr(1,2**n),[fr(1,2*n),fr(1,2),fr(n,2**n),fr(1,n)],{exp:`(1/2)${sup(n)} = 1/${2**n}`})}
const TRIG=[['sen 30°','1/2'],['cos 30°','√3/2'],['tg 30°','√3/3'],['sen 45°','√2/2'],['cos 45°','√2/2'],['tg 45°','1'],['sen 60°','√3/2'],['cos 60°','1/2'],['tg 60°','√3'],['sen 90°','1'],['cos 90°','0'],['sen 0°','0'],['cos 0°','1'],['cos 180°','−1'],['sen 270°','−1']];
const RAD=[[180,'π'],[90,'π/2'],[60,'π/3'],[45,'π/4'],[30,'π/6'],[270,'3π/2'],[360,'2π'],[120,'2π/3'],[135,'3π/4'],[150,'5π/6']];
function trig(c){if(Math.random()<.6){const p=pick(TRIG);return mc(`${p[0]} =`,p[1],['1/2','√3/2','√2/2','1','0','√3','√3/3','−1'],{big:true})}
 const p=pick(RAD);return Math.random()<.5?mc(`¿Cuántos radianes son ${p[0]}°?`,p[1],RAD.map(x=>x[1]),{exp:'180° = π rad'}):mc(`¿Cuántos grados son ${p[1]} rad?`,p[0]+'°',RAD.map(x=>x[0]+'°'),{exp:'π rad = 180°'})}
const SUB={2:'₂',3:'₃',5:'₅',10:''};
function logs(c){const b=pick([2,3,5,10]),k=R(-2,b===2?6:4),v=b**Math.abs(k);const arg=k<0?`(1/${v})`:k===0?'1':fmt(v);
 return mc(`log${SUB[b]} ${arg} =`,dm(k),[k+1,k-1,-k,v,b*k].filter(x=>x!==k).map(dm),{big:true,exp:`${b}${sup(k)} = ${k<0?'1/'+v:fmt(b**k)}`})}
const DER=bank(`Derivada de sen x|cos x|−cos x|−sen x|sen x
Derivada de cos x|−sen x|sen x|cos x|−cos x
Derivada de eˣ|eˣ|x·eˣ⁻¹|ln x|1/x
Derivada de ln x|1/x|eˣ|x|ln x / x
Derivada de √x|1/(2√x)|2√x|√x/2|1/√x
Derivada de 1/x|−1/x²|1/x²|ln x|−1/x
Derivada de tg x|1 + tg² x|−1/sen² x|tg x|sen x / cos² x`);
function deriv(c){if(Math.random()<.35)return DER();const a=R(1,9)*pick([1,-1]),n=R(2,5),b=R(-9,9),k=R(-9,9);
 const f=`${term(a,'x'+sup(n),1)}${term(b,'x')}${k?sg(k):''}`,d=n===2?`${term(a*n,'x',1)}${b?sg(b):''}`:`${term(a*n,'x'+sup(n-1),1)}${b?sg(b):''}`;
 const w1=`${term(a*n,'x'+sup(n),1)}${b?sg(b):''}`,w2=`${term(a,'x'+sup(n-1),1)}${b?sg(b):''}`,w3=`${n===2?term(a*n,'x',1):term(a*n,'x'+sup(n-1),1)}${b?sg(b):''}${k?sg(k):''}`;
 return mc(`f(x) = ${f}.  f′(x) =`,d,[w1,w2,w3],{exp:'(xⁿ)′ = n·xⁿ⁻¹ y la derivada de una constante es 0.'})}
function integ(c){if(Math.random()<.5){const n=R(1,4),k=R(1,5),a=k*(n+1);const x=n+1===2?'x²':'x'+sup(n+1);
 return mc(`∫ ${a}x${n>1?sup(n):''} dx =`,`${k===1?'':k}${x} + C`,[`${a}${x} + C`,`${a*n}x${n-1>1?sup(n-1):n-1===1?'':''} + C`,`${k}${x}`,`${a/(n+1)/2||1}x${sup(n+2)} + C`].map(s=>s.replace(/^1x/,'x')),{exp:'∫ xⁿ dx = xⁿ⁺¹/(n+1) + C'})}
 const a=R(1,6),k=R(1,4);return mc(`∫ de 0 a ${a} de ${2*k}x dx =`,k*a*a,[2*k*a,k*a,k*a*a*2,a*a],{big:false,exp:`[${k===1?'':k}x²] de 0 a ${a} = ${k*a*a}`})}
function lim(c){const n=R(1,3),m=R(1,3),a=R(1,9),b=R(1,9);const N=`${a}x${sup(n)} + ${R(1,9)}`.replace('¹',''),D=`${b}x${sup(m)} − ${R(1,9)}`.replace('¹','');
 const res=n>m?'∞':n<m?'0':fr(a,b);return mc(`lím (x→∞) (${N}) / (${D}) =`,res,['∞','0',fr(a,b),fr(b,a),'1'],{exp:n===m?'Mismo grado: cociente de los coeficientes principales.':n>m?'Grado del numerador mayor: ∞.':'Grado del denominador mayor: 0.'})}
function matr(c){const[a,b,cc,d]=[R(-5,9),R(-5,9),R(-5,9),R(-5,9)];return mc(`Determinante de la matriz ( ${dm(a)}  ${dm(b)} ; ${dm(cc)}  ${dm(d)} )`,dm(a*d-b*cc),[a*d+b*cc,a*b-cc*d,a+d,a*cc-b*d].filter(v=>v!==a*d-b*cc).map(dm),{exp:`a·d − b·c = ${dm(a*d)} − (${dm(b*cc)}) = ${dm(a*d-b*cc)}`})}
function vect(c){if(Math.random()<.5){const[t,k]=[pick(TRI),R(1,2)],x=t[0]*k*pick([1,-1]),y=t[1]*k;return mc(`¿Cuál es el módulo del vector (${dm(x)}, ${dm(y)})?`,t[2]*k,[Math.abs(x)+y,t[2]*k+1,t[2]*k*k,t[2]],{exp:'|v| = √(x² + y²)'})}
 const a=R(-5,5),b=R(-5,5),x=R(-5,5),y=R(-5,5);return mc(`Producto escalar (${dm(a)}, ${dm(b)}) · (${dm(x)}, ${dm(y)}) =`,dm(a*x+b*y),[a*y+b*x,a*x-b*y,a+x+b+y].filter(v=>v!==a*x+b*y).map(dm).concat([dm(a*x+b*y+1)]),{exp:'(a, b) · (c, d) = a·c + b·d'})}
function compl(c){if(Math.random()<.4){const n=R(2,9),r=['1','i','−1','−i'][n%4];return mc(`i${sup(n)} =`,r,['1','i','−1','−i'],{big:true,exp:'i² = −1, i³ = −i, i⁴ = 1 y se repite.'})}
 const[a,b,x,y]=[R(-6,6),R(-6,6),R(-6,6),R(-6,6)];const C=(p,q)=>dm(p)+(q<0?' − ':' + ')+Math.abs(q)+'i';return mc(`(${C(a,b)}) + (${C(x,y)}) =`,C(a+x,b+y),[C(a+y,b+x),C(a*x,b*y),C(a+x,b-y),C(a-x,b+y)],{exp:'Se suman las partes reales y las imaginarias por separado.'})}
function porc2(c){const t=R(0,2);if(t===0){const P=R(2,30)*10,p=pick([5,10,15,20,25,30]);const up=Math.random()<.5,r=rd(P*(1+(up?p:-p)/100),2);
 return mc(`Un precio de ${P} € ${up?'sube':'baja'} un ${p} %. ¿Cuál es el precio final?`,fmt(r)+' €',[P*p/100,P+(up?-1:1)*P*p/100,P+(up?p:-p),r+10].map(v=>fmt(rd(v,2))+' €'),{exp:`${P} × ${fmt(1+(up?p:-p)/100)} = ${fmt(r)} €`})}
 if(t===1){const w=pick([2,3,4,6]),d=pick([6,8,12,24]),w2=pick([2,3,4,6,8,12].filter(v=>v!==w&&(w*d)%v===0));return mc(`${w} personas tardan ${d} días en hacer un trabajo. ¿Cuánto tardan ${w2} personas al mismo ritmo?`,`${w*d/w2} días`,[d*w2/w,d+w2-w,w*d,d].filter(v=>v>0&&v!==w*d/w2).map(v=>fmt(rd(v,2))+' días'),{exp:'Proporcionalidad inversa: más personas, menos días. '+`${w} × ${d} = ${w2} × ${w*d/w2}`})}
 const P=R(2,40)*5;return mc(`Un artículo cuesta ${P} € sin IVA. ¿Cuánto cuesta con el 21 % de IVA?`,fmt(rd(P*1.21,2))+' €',[P*0.21,P+21,P*1.12,P*2.1].map(v=>fmt(rd(v,2))+' €'),{exp:`${P} × 1,21 = ${fmt(rd(P*1.21,2))} €`})}

/* ---------- LENGUA ESO / BACH ---------- */
const LE1=bank(`¿Qué es el lexema de una palabra?|La parte que contiene el significado|La terminación|Una sílaba|El acento
¿Cuál es el lexema de «panadero»?|pan|-adero|pana|dero
¿Cómo se forma «girasol»?|Es compuesta|Es derivada|Es simple|Es un acrónimo
¿Qué función tiene «a mi hermano» en «Di el libro a mi hermano»?|Complemento indirecto|Complemento directo|Sujeto|Atributo
¿Qué función tiene «el libro» en «Di el libro a mi hermano»?|Complemento directo|Complemento indirecto|Sujeto|Complemento circunstancial
¿Qué función tiene «muy simpática» en «Laura es muy simpática»?|Atributo|Complemento directo|Complemento circunstancial|Sujeto
¿Qué tipo de predicado tiene «Mi padre está cansado»?|Nominal|Verbal|Impersonal|Pasivo
¿Qué función tiene «en el parque» en «Jugamos en el parque»?|Complemento circunstancial de lugar|Complemento directo|Atributo|Complemento indirecto
¿Qué género literario se escribe para ser representado?|El dramático (teatro)|El lírico|El narrativo|El ensayo
¿Qué género literario expresa sobre todo sentimientos, normalmente en verso?|El lírico|El narrativo|El dramático|El periodístico
¿Cómo se llama la estrofa de cuatro versos endecasílabos con rima ABBA?|Cuarteto|Redondilla|Terceto|Pareado
¿Cuántos versos tiene un soneto?|14|12|10|8
¿Qué es un verso de arte menor?|El que tiene ocho sílabas o menos|El que tiene más de ocho sílabas|El que no rima|El que tiene rima asonante
¿Qué es la rima asonante?|La que repite solo las vocales desde la última vocal tónica|La que repite vocales y consonantes|La ausencia de rima|La que rima todos los versos
¿Qué tipo de texto es una noticia?|Periodístico informativo|Lírico|Dramático|Literario argumentativo
¿Qué lenguas son cooficiales en España además del castellano?|Catalán/valenciano, gallego y euskera|Inglés y francés|Latín y griego|Portugués e italiano
¿Qué es un determinante posesivo?|El que indica a quién pertenece algo, como «mi» o «tu»|El que indica una cantidad exacta|El que señala distancia|El que pregunta
¿Qué es una palabra parasintética?|La formada a la vez por composición y derivación, o con prefijo y sufijo a la vez, como «picapedrero» o «entristecer»|Una palabra simple|Un préstamo|Una abreviatura`);
const LE2=bank(`¿Qué tipo de oración es «Juan estudia y María trabaja»?|Coordinada copulativa|Simple|Subordinada adjetiva|Coordinada adversativa
¿Qué tipo de oración es «Quería ir, pero llovía»?|Coordinada adversativa|Coordinada copulativa|Coordinada disyuntiva|Subordinada sustantiva
¿Qué tipo de subordinada es «que vengas» en «Quiero que vengas»?|Sustantiva de complemento directo|Adjetiva|Adverbial de tiempo|Coordinada
¿Qué tipo de subordinada es «que compré ayer» en «El libro que compré ayer es bueno»?|Adjetiva o de relativo|Sustantiva|Adverbial|Coordinada
¿Qué tipo de subordinada es «cuando llegues» en «Avísame cuando llegues»?|Adverbial de tiempo|Sustantiva de sujeto|Adjetiva|Coordinada
¿Qué función tiene «por los vecinos» en «El ladrón fue detenido por los vecinos»?|Complemento agente|Complemento directo|Complemento indirecto|Atributo
¿Qué función tiene «de su familia» en «Se acuerda de su familia»?|Complemento de régimen|Complemento directo|Complemento del nombre|Atributo
¿Qué función tiene «cansados» en «Los niños llegaron cansados»?|Complemento predicativo|Atributo|Complemento directo|Complemento circunstancial
¿Qué es una oración impersonal?|Una oración sin sujeto, como «Llueve»|Una oración sin verbo|Una oración con dos sujetos|Una pregunta
¿Qué es un texto expositivo?|Un texto que informa y explica un tema de forma objetiva|Un texto que cuenta una historia inventada|Un poema|Un diálogo teatral
¿Qué es la tesis de un texto argumentativo?|La idea principal que se defiende|El título|Un ejemplo|La bibliografía
¿Qué es el registro coloquial?|La forma de hablar informal y espontánea|La lengua de los textos legales|La lengua científica|Un dialecto
¿Qué es un préstamo léxico?|Una palabra tomada de otra lengua, como «fútbol»|Una palabra inventada|Un sinónimo|Una abreviatura
¿Qué es un acrónimo?|Una palabra formada con partes de varias palabras, como «ovni»|Una palabra larga|Un sinónimo|Una palabra extranjera
¿Qué recurso es alterar el orden lógico de la frase, como «Del salón en el ángulo oscuro»?|Hipérbaton|Anáfora|Metáfora|Hipérbole
¿Qué recurso consiste en repetir palabras al principio de varios versos?|Anáfora|Hipérbaton|Personificación|Antítesis
¿Qué recurso une ideas aparentemente contradictorias, como «Vivo sin vivir en mí»?|Paradoja|Anáfora|Aliteración|Metonimia
¿Qué recurso repite sonidos, como «En el silencio solo se escuchaba un susurro de abejas que sonaba»?|Aliteración|Hipérbaton|Elipsis|Epíteto`);
const LE3=bank(`¿Qué es la cohesión de un texto?|La conexión entre sus partes mediante mecanismos lingüísticos|El tema|La longitud|La tipografía
¿Qué mecanismo de cohesión es usar «este» para referirse a algo ya dicho?|Anáfora (deixis textual)|Elipsis|Catáfora|Hiperonimia
¿Qué es la elipsis?|La omisión de elementos que se sobreentienden|La repetición|Una exageración|Una pregunta retórica
¿Cuál es un hiperónimo de «rosa»?|flor|tulipán|pétalo|jardín
¿Qué función del lenguaje predomina en un anuncio publicitario?|Apelativa o conativa|Fática|Metalingüística|Referencial
¿Qué función del lenguaje predomina en «¿Me oyes? ¿Hola?»?|Fática|Referencial|Expresiva|Metalingüística
¿Qué función usa la lengua para hablar de la propia lengua?|Metalingüística|Fática|Apelativa|Expresiva
¿Qué tipo de subordinada es «aunque llueva» en «Iré aunque llueva»?|Adverbial concesiva|Adverbial causal|Sustantiva|Adjetiva
¿Qué tipo de subordinada es «si estudias» en «Aprobarás si estudias»?|Adverbial condicional|Adverbial final|Adjetiva|Coordinada
¿Qué tipo de subordinada es «para que lo entiendas»?|Adverbial final|Adverbial causal|Sustantiva de CD|Adjetiva
¿Qué valor tiene «se» en «Se venden pisos»?|Pasiva refleja|Reflexivo|Recíproco|Dativo ético
¿Qué valor tiene «se» en «Se ayudan el uno al otro»?|Recíproco|Pasiva refleja|Impersonal|Reflexivo
¿Qué es la modalización en un texto?|Las marcas de la actitud del emisor|El número de párrafos|El título|La rima
¿Qué es un argumento de autoridad?|Apoyarse en la opinión de un experto|Poner un ejemplo personal|Usar datos estadísticos|Apelar a la mayoría
¿Qué tipo de texto es el ensayo?|Humanístico y argumentativo, con reflexión personal|Narrativo de ficción|Instructivo|Científico de laboratorio
¿Qué es la intertextualidad?|La relación de un texto con otros textos|La división en párrafos|La coherencia|La rima interna`);
const LIT=[['Cantar de mio Cid','Anónimo','Edad Media'],['Milagros de Nuestra Señora','Gonzalo de Berceo','Edad Media'],['Libro de buen amor','Arcipreste de Hita','Edad Media'],['Coplas por la muerte de su padre','Jorge Manrique','Edad Media'],['La Celestina','Fernando de Rojas','Edad Media'],['Égloga I','Garcilaso de la Vega','Renacimiento'],['Lazarillo de Tormes','Anónimo','Renacimiento'],['Cántico espiritual','San Juan de la Cruz','Renacimiento'],['Don Quijote de la Mancha','Miguel de Cervantes',''],['Fuenteovejuna','Lope de Vega','Barroco'],['La vida es sueño','Calderón de la Barca','Barroco'],['El Buscón','Francisco de Quevedo','Barroco'],['Fábula de Polifemo y Galatea','Luis de Góngora','Barroco'],['El sí de las niñas','Leandro Fernández de Moratín','Neoclasicismo'],['Cartas marruecas','José Cadalso','Neoclasicismo'],['Rimas y leyendas','Gustavo Adolfo Bécquer','Romanticismo'],['Don Juan Tenorio','José Zorrilla','Romanticismo'],['El estudiante de Salamanca','José de Espronceda','Romanticismo'],['Fortunata y Jacinta','Benito Pérez Galdós','Realismo'],['La Regenta','Leopoldo Alas «Clarín»','Realismo'],['La barraca','Vicente Blasco Ibáñez','Realismo'],['Niebla','Miguel de Unamuno','Modernismo y Generación del 98'],['Luces de bohemia','Ramón María del Valle-Inclán','Modernismo y Generación del 98'],['Campos de Castilla','Antonio Machado','Modernismo y Generación del 98'],['Azul…','Rubén Darío','Modernismo y Generación del 98'],['La casa de Bernarda Alba','Federico García Lorca','Generación del 27'],['Marinero en tierra','Rafael Alberti','Generación del 27'],['La voz a ti debida','Pedro Salinas','Generación del 27'],['La familia de Pascual Duarte','Camilo José Cela','Posguerra'],['Nada','Carmen Laforet','Posguerra'],['El camino','Miguel Delibes','Posguerra'],['Historia de una escalera','Antonio Buero Vallejo','Posguerra'],['Entre visillos','Carmen Martín Gaite','Posguerra'],['Tiempo de silencio','Luis Martín-Santos','Posguerra']];
const PER=['Edad Media','Renacimiento','Barroco','Neoclasicismo','Romanticismo','Realismo','Modernismo y Generación del 98','Generación del 27','Posguerra'];
function lit(c){const L=LIT.filter(x=>x[1]!=='Anónimo'||c>=10);if(c>=10&&Math.random()<.5){const w=pick(LIT.filter(x=>x[2]));return mc(`¿A qué época o movimiento pertenece «${w[0]}» (${w[1]})?`,w[2],PER)}
 const w=pick(L);return mc(`¿Quién escribió «${w[0]}»?`,w[1],[...new Set(LIT.map(x=>x[1]))].filter(a=>a!==w[1]&&a!=='Anónimo'),{exp:w[2]?`${w[0]}: ${w[2]}.`:''})}

/* ---------- INGLÉS ESO / BACH ---------- */
const EE1=bank(`She ___ TV when I arrived.|was watching|watched|is watching|watches
I have ___ finished my homework.|already|yet|ever|since
Have you finished ___?|yet|already|just|since
I've lived here ___ five years.|for|since|ago|during
I saw him two days ___.|ago|for|since|before
We ___ to Paris last year.|went|have gone|go|were go
If it's sunny, we ___ to the beach.|will go|would go|went|go to
You ___ smoke here. It's forbidden.|mustn't|don't have to|must|should
You ___ come if you don't want to.|don't have to|mustn't|can't|must
There isn't ___ bread left.|any|some|no|a
She's the ___ student in the class.|best|better|goodest|most good
I'm not as tall ___ my brother.|as|than|like|that
I ___ play the piano when I was five.|could|can|must|should
How long ___ you known her?|have|do|are|did
He ___ his leg while he was skiing.|broke|was breaking|breaks|has broke`);
const EE2=bank(`The house ___ in 1990.|was built|built|is building|has build
English ___ all over the world.|is spoken|speaks|is speaking|spoken
If I ___ rich, I would travel around the world.|were|am|will be|be
She said that she ___ tired.|was|is|will be|be
He asked me where I ___.|lived|live|do live|did live
That's the man ___ car was stolen.|whose|who|which|where
This is the town ___ I was born.|where|which|who|whose
He ___ be at home: the lights are on.|must|can't|mustn't|should
She ___ be in Paris: I saw her here an hour ago.|can't|must|has to|should
I'm used to ___ early.|getting up|get up|got up|have got up
I've been waiting ___ two hours.|for|since|from|during
By the time we arrived, the film ___.|had started|has started|started|starts
I enjoy ___ to music.|listening|to listen|listen|listened
Despite ___ tired, she went out.|being|she was|be|to be
What would you do if you ___ a ghost?|saw|see|will see|had see`);
const EE3=bank(`If I had studied, I ___ passed.|would have|will have|would|had
I wish I ___ more time.|had|have|will have|having
I wish I ___ said that. It was a mistake.|hadn't|didn't|wouldn't|haven't
Not only ___ late, but he also forgot the tickets.|was he|he was|he is|is he was
I had my car ___ yesterday.|repaired|repair|to repair|repairing
She is said ___ very rich.|to be|being|be|that is
He denied ___ the window.|breaking|to break|break|broke
I'd rather you ___ smoke here.|didn't|don't|won't|not
Hardly ___ arrived when it started to rain.|had we|we had|have we|we have
___ the rain, we went out.|Despite|Although|However|Even though
She ___ have left already: her coat isn't here.|must|can't|shouldn't|needn't
You ___ have told me! I would have helped you.|should|must|can|will
It's high time we ___ home.|went|go|will go|going
The more you practise, ___ you get.|the better|better|the best|more better
I'm looking forward to ___ you.|seeing|see|seen|saw`);
const EV2=[['Environment',7,'pollution|contaminación;recycling|reciclaje;rubbish|basura;climate change|cambio climático;global warming|calentamiento global;endangered species|especie en peligro;renewable energy|energía renovable;drought|sequía;flood|inundación;wildlife|fauna salvaje'],
 ['Travel',7,'luggage|equipaje;passport|pasaporte;flight|vuelo;to book|reservar;journey|viaje (trayecto);sightseeing|hacer turismo;abroad|en el extranjero;delay|retraso;boarding pass|tarjeta de embarque;guidebook|guía turística'],
 ['Health',8,'headache|dolor de cabeza;sore throat|dolor de garganta;cough|tos;fever|fiebre;injury|lesión;prescription|receta médica;to recover|recuperarse;healthy|sano;to sneeze|estornudar;bruise|moratón'],
 ['Personality',8,'shy|tímido;generous|generoso;lazy|vago;hard-working|trabajador;selfish|egoísta;reliable|fiable;jealous|celoso;proud|orgulloso;stubborn|testarudo;confident|seguro de sí mismo'],
 ['Media',9,'headline|titular;newspaper|periódico;to share|compartir;to upload|subir (un archivo);device|dispositivo;advertisement|anuncio;fake news|noticias falsas;broadcast|emisión;followers|seguidores;to post|publicar'],
 ['Work and studies',10,'job interview|entrevista de trabajo;salary|sueldo;to apply for|solicitar;degree|título universitario;skills|habilidades;to hire|contratar;to fire|despedir;deadline|fecha límite;unemployment|desempleo;internship|prácticas'],
 ['False friends',10,'actually|en realidad;library|biblioteca;embarrassed|avergonzado;sensible|sensato;carpet|alfombra;constipated|estreñido;exit|salida;success|éxito;fabric|tela;to realise|darse cuenta;to attend|asistir;argument|discusión;eventually|finalmente;lecture|conferencia'],
 ['Phrasal verbs',9,'give up|rendirse, dejar de;look after|cuidar;look for|buscar;find out|averiguar;turn on|encender;turn off|apagar;put on|ponerse (ropa);take off|despegar, quitarse;run out of|quedarse sin;look forward to|tener ganas de;get on with|llevarse bien con;carry on|continuar;break down|averiarse;come up with|idear;put off|posponer;look up|buscar (en un diccionario);make up|inventar;figure out|entender, resolver']];
function voc2(c){const sets=EV2.filter(x=>x[1]<=c),s=pick(sets),P=pairs(s[2]),p=pick(P),O=P.filter(x=>x!==p);
 if(Math.random()<.5)return mc(`¿Qué significa «${p[0]}»?`,p[1],O.map(x=>x[1]),{say:{pre:p[0],post:p[0],lang:'en-GB'},sub:s[0]});
 return mc(`¿Cómo se dice «${p[1]}» en inglés?`,p[0],O.map(x=>x[0]),{say:{post:p[0],lang:'en-GB'},sub:s[0]})}

/* ---------- VALENCIÀ ESO / BACH ---------- */
const VG=bank(`Com s'escriu correctament?|l'home|lo home|el home|l home
Quina vocal porta sempre accent greu quan s'accentua?|la a|la i|la u|la e
Com es diu «después» en valencià?|després|despues|despres|depués
Quin és el femení d'«actor»?|actriu|actora|actrissa|actriça
«Vaig anar» és…|passat perifràstic|present|futur|condicional
Substitueix el complement directe: «Compre el pa» →|El compre|Li compre|En compre|Hi compre
Substitueix el complement indirecte: «Done un regal a Marta» →|Li done un regal|La done un regal|Hi done un regal|En done un regal
El pronom feble «hi» substitueix normalment…|un complement de lloc|el subjecte|el verb|l'adjectiu
Quina d'aquestes paraules és aguda?|cançó|taula|música|llibre
Quina institució regula el valencià a la Comunitat Valenciana?|Acadèmia Valenciana de la Llengua|Real Academia Española|Consell Valencià de Cultura|Universitat de València
Com es diu «sin embargo» en valencià?|no obstant això|sense embarg|sin embargo|però no
Com es diu «todavía» en valencià?|encara|todavia|ja|mai
Com es diu «aprovechar» en valencià?|aprofitar|aprovetxar|aprovechar|aprofitxar
Quin és el plural de «peix»?|peixos|peixs|peix|peixes
Quin és el participi de «vindre»?|vingut|vengut|vinat|vindut`);
const VLIT=[['Llibre dels fets','Jaume I'],['Llibre de les bèsties','Ramon Llull'],['Lo somni','Bernat Metge'],['Tirant lo Blanc','Joanot Martorell'],['Espill','Jaume Roig'],['Vita Christi','Isabel de Villena'],['Veles e vents','Ausiàs March'],['Llibre de cantars','Teodor Llorente'],['Rondalles valencianes','Enric Valor'],['Nosaltres els valencians','Joan Fuster'],['Mural del País Valencià','Vicent Andrés Estellés'],['La plaça del Diamant','Mercè Rodoreda'],['Matèria de Bretanya','Carmelina Sánchez-Cutillas']];
function vlit(c){const w=pick(VLIT);return mc(`Qui va escriure «${w[0]}»?`,w[1],VLIT.map(x=>x[1]),{sub:`¿Quién escribió «${w[0]}»?`})}

/* ---------- BIOLOGÍA Y GEOLOGÍA ---------- */
const BG={7:`¿Qué planeta es el más cercano al Sol?|Mercurio|Venus|Marte|La Tierra
¿Qué es una galaxia?|Un enorme conjunto de estrellas, gas y polvo|Un planeta grande|Un satélite|Un cometa
¿Cómo se llama nuestra galaxia?|La Vía Láctea|Andrómeda|La Osa Mayor|Orión
¿Qué produce las estaciones del año?|La inclinación del eje terrestre durante la traslación|La distancia a la Luna|La rotación|Las mareas
¿Qué es un mineral?|Una sustancia natural, inorgánica, sólida y de composición definida|Un ser vivo|Una roca orgánica|Un fósil
¿Qué escala mide la dureza de los minerales?|La escala de Mohs|La escala de Richter|La escala Celsius|La escala de Beaufort
¿Cuál es el mineral más duro?|El diamante|El talco|El cuarzo|El yeso
¿Qué tipo de roca es el granito?|Magmática plutónica|Sedimentaria|Metamórfica|Orgánica
¿Qué tipo de roca es el mármol?|Metamórfica|Sedimentaria|Magmática|Volcánica
¿Qué es una célula procariota?|Una célula sin núcleo definido, como las bacterias|Una célula con núcleo|Una célula vegetal|Una neurona
¿A qué grupo pertenece la lombriz de tierra?|Anélidos|Moluscos|Artrópodos|Equinodermos
¿A qué grupo pertenece la estrella de mar?|Equinodermos|Moluscos|Cnidarios|Peces
¿A qué grupo pertenece el pulpo?|Moluscos|Artrópodos|Equinodermos|Peces
¿A qué grupo pertenecen las medusas?|Cnidarios|Moluscos|Anélidos|Peces
¿Qué es la hidrosfera?|Toda el agua del planeta|La capa de aire|Las rocas|Los seres vivos`,
9:`¿Cuál es el orden de los niveles de organización, de menor a mayor?|Célula, tejido, órgano, aparato y organismo|Órgano, célula, tejido, organismo|Tejido, célula, órgano, organismo|Aparato, órgano, tejido, célula
¿Dónde se absorben la mayoría de los nutrientes?|En el intestino delgado|En el estómago|En el esófago|En el intestino grueso
¿Qué enzima de la saliva empieza a digerir el almidón?|La amilasa|La pepsina|La insulina|La lipasa
¿Qué órgano produce la bilis?|El hígado|El páncreas|El estómago|El bazo
¿Qué hormona baja el nivel de glucosa en sangre?|La insulina|La adrenalina|La tiroxina|El glucagón
¿Qué cavidad del corazón envía sangre a todo el cuerpo?|El ventrículo izquierdo|La aurícula derecha|El ventrículo derecho|La aurícula izquierda
¿Qué elementos de la sangre intervienen en la coagulación?|Las plaquetas|Los glóbulos rojos|Los glóbulos blancos|El plasma
¿Qué células defienden el cuerpo frente a infecciones?|Los leucocitos o glóbulos blancos|Los glóbulos rojos|Las plaquetas|Las neuronas
¿Qué estructura del riñón filtra la sangre?|La nefrona|La neurona|El alvéolo|La vellosidad
¿Qué parte del encéfalo coordina el equilibrio?|El cerebelo|El bulbo raquídeo|El cerebro|La médula
¿Qué es un acto reflejo?|Una respuesta rápida e involuntaria controlada por la médula|Una decisión pensada|Un sueño|Una hormona
¿Qué glándula regula a muchas otras glándulas endocrinas?|La hipófisis|El tiroides|El páncreas|Las suprarrenales
¿Qué es una vacuna?|Una preparación que estimula las defensas para crear inmunidad|Un antibiótico|Un analgésico|Una vitamina
¿Contra qué sirven los antibióticos?|Contra infecciones causadas por bacterias|Contra los virus como la gripe|Contra la fiebre|Contra el insomnio
¿Dónde se produce normalmente la fecundación?|En las trompas de Falopio|En el útero|En los ovarios|En la vagina`,
10:`¿Qué molécula contiene la información genética?|El ADN|La glucosa|El colesterol|La hemoglobina
¿Cuántos cromosomas tienen las células humanas no sexuales?|46|23|44|48
¿Qué es un gen?|Un fragmento de ADN con información para un carácter|Una célula|Una proteína|Un cromosoma entero
¿Quién descubrió las leyes de la herencia con guisantes?|Gregor Mendel|Charles Darwin|Louis Pasteur|Robert Hooke
Si cruzamos Aa × Aa, ¿qué proporción de la descendencia será aa?|1/4|1/2|3/4|0
¿Qué división celular produce gametos?|La meiosis|La mitosis|La fisión binaria|La gemación
¿Quién propuso la evolución por selección natural?|Charles Darwin|Jean-Baptiste Lamarck|Gregor Mendel|Louis Pasteur
¿Qué es una mutación?|Un cambio en el ADN|Un tipo de célula|Una hormona|Una vacuna
¿Qué teoría explica el movimiento de los continentes y los terremotos?|La tectónica de placas|La deriva genética|La gravitación|El Big Bang
¿Qué ocurre en un límite convergente de placas?|Las placas chocan (subducción u orogenia)|Las placas se separan|Las placas se deslizan sin chocar|Nada
¿Qué es una cadena trófica?|La relación de quién se come a quién en un ecosistema|Una cadena montañosa|Un tipo de ADN|Un río
¿Qué nivel trófico ocupan las plantas?|Productores|Consumidores primarios|Descomponedores|Consumidores secundarios
¿Quién propuso la deriva continental?|Alfred Wegener|Charles Darwin|Isaac Newton|Gregor Mendel
¿Cómo se llaman las distintas formas de un mismo gen?|Alelos|Cromosomas|Genotipos|Fenotipos
¿Qué es el fenotipo?|Los caracteres que se manifiestan en un individuo|El conjunto de genes|Una mutación|Un cromosoma`,
11:`¿Qué orgánulo realiza la respiración celular?|La mitocondria|El cloroplasto|El ribosoma|El aparato de Golgi
¿Qué orgánulo fabrica proteínas?|El ribosoma|El lisosoma|La vacuola|La mitocondria
¿Qué estructura regula el paso de sustancias en la célula?|La membrana plasmática|El núcleo|El citoesqueleto|El nucléolo
¿Qué tejido vegetal transporta la savia bruta?|El xilema|El floema|La epidermis|El parénquima
¿Qué tejido vegetal transporta la savia elaborada?|El floema|El xilema|El meristemo|El súber
¿Qué tejido animal está especializado en contraerse?|El tejido muscular|El tejido epitelial|El tejido nervioso|El tejido conjuntivo
¿Qué discontinuidad separa la corteza del manto?|La de Mohorovičić|La de Gutenberg|La de Lehmann|La de Conrad
¿Qué discontinuidad separa el manto del núcleo?|La de Gutenberg|La de Mohorovičić|La de Lehmann|La de Repetti
¿Cómo se forman las rocas ígneas?|Por enfriamiento y solidificación del magma|Por acumulación de sedimentos|Por presión y temperatura sin fundirse|Por restos de seres vivos
¿Qué es la homeostasis?|El mantenimiento del equilibrio interno del organismo|Un tipo de célula|Una hormona|La reproducción
¿En qué fase de la mitosis se separan las cromátidas hermanas?|Anafase|Profase|Metafase|Telofase
¿Qué tipo de reproducción da individuos genéticamente iguales?|Asexual|Sexual|Por meiosis|Por fecundación
¿Qué hormonas vegetales favorecen el alargamiento del tallo?|Las auxinas|La insulina|La adrenalina|La tiroxina
¿Qué es un fósil guía?|Un fósil que permite datar los estratos en que aparece|Un fósil muy grande|Un mineral|Un volcán
¿Qué es la taxonomía?|La ciencia que clasifica a los seres vivos|El estudio de las rocas|El estudio del clima|La genética`,
12:`¿Qué enlace une los aminoácidos de una proteína?|Enlace peptídico|Enlace O-glucosídico|Enlace éster|Puente de hidrógeno
¿Qué enlace une los monosacáridos?|Enlace O-glucosídico|Enlace peptídico|Enlace fosfodiéster|Enlace iónico
¿Qué base nitrogenada es exclusiva del ARN?|Uracilo|Timina|Adenina|Guanina
¿Con qué base se empareja la adenina en el ADN?|Timina|Guanina|Citosina|Uracilo
¿Cómo se llama la copia del ADN?|Replicación|Transcripción|Traducción|Mutación
¿Cómo se llama la síntesis de ARN a partir de ADN?|Transcripción|Replicación|Traducción|Glucólisis
¿Dónde ocurre la traducción?|En los ribosomas|En el núcleo|En la mitocondria|En el lisosoma
¿Dónde ocurre el ciclo de Krebs en células eucariotas?|En la matriz mitocondrial|En el citosol|En el cloroplasto|En el núcleo
¿Dónde ocurre la glucólisis?|En el citosol|En la mitocondria|En el núcleo|En el cloroplasto
¿Qué molécula es la «moneda energética» de la célula?|El ATP|La glucosa|El ADN|El NADH
¿Qué fase de la fotosíntesis desprende O₂?|La fase luminosa|El ciclo de Calvin|La glucólisis|La fermentación
¿Qué células producen los anticuerpos?|Los linfocitos B (células plasmáticas)|Los linfocitos T citotóxicos|Los macrófagos|Los eritrocitos
¿Qué son los virus?|Agentes acelulares que necesitan una célula para reproducirse|Bacterias pequeñas|Hongos|Protozoos
¿Qué es un codón?|Un triplete de bases del ARNm que codifica un aminoácido|Una proteína|Un gen completo|Un cromosoma
¿Qué microorganismo se usa para hacer pan y cerveza?|La levadura Saccharomyces cerevisiae|La bacteria Escherichia coli|El virus del mosaico del tabaco|El protozoo Plasmodium`};

/* ---------- FÍSICA Y QUÍMICA ---------- */
const FQ={8:`¿Cuál es la unidad de masa en el Sistema Internacional?|El kilogramo|El gramo|La libra|El newton
¿Qué es una magnitud?|Una propiedad que se puede medir|Un número cualquiera|Un instrumento|Un tipo de energía
¿Cómo se llama el paso de sólido a líquido?|Fusión|Solidificación|Sublimación|Condensación
¿Cómo se llama el paso directo de sólido a gas?|Sublimación|Fusión|Evaporación|Condensación
¿Qué es una disolución?|Una mezcla homogénea|Una mezcla heterogénea|Una sustancia pura|Un elemento
¿Qué método separa la sal disuelta en agua?|La evaporación o cristalización|La filtración|La decantación|La separación magnética
¿Qué método separa el agua y el aceite?|La decantación|La destilación|La cristalización|La separación magnética
¿En qué unidad se mide la energía en el SI?|Julio|Vatio|Newton|Pascal
¿Qué mide la temperatura?|La agitación media de las partículas|La cantidad de calor|El peso|La energía eléctrica
¿A qué temperatura hierve el agua a nivel del mar?|100 °C|0 °C|50 °C|212 °C
¿Qué es una reacción química?|Un proceso en el que unas sustancias se transforman en otras|Un cambio de estado|Una mezcla|Una disolución
¿En qué unidad se mide la fuerza?|Newton|Kilogramo|Julio|Vatio
¿Qué es el peso?|La fuerza con que la Tierra atrae a un cuerpo|La cantidad de materia|El volumen|La densidad
¿Qué es la velocidad?|El espacio recorrido por unidad de tiempo|La fuerza por la masa|El tiempo por el espacio|La aceleración`,
9:`¿Qué partículas hay en el núcleo de un átomo?|Protones y neutrones|Electrones|Protones y electrones|Solo neutrones
¿Qué carga tiene el electrón?|Negativa|Positiva|Neutra|Variable
¿Qué es el número atómico (Z)?|El número de protones|El número de neutrones|La masa del átomo|El número de capas
¿Qué son los isótopos?|Átomos del mismo elemento con distinto número de neutrones|Átomos de distintos elementos|Iones|Moléculas
¿Qué es un ion?|Un átomo que ha ganado o perdido electrones|Un átomo con más protones|Una molécula grande|Un neutrón libre
¿Quién ordenó la tabla periódica en 1869?|Dmitri Mendeléyev|John Dalton|Niels Bohr|Ernest Rutherford
¿Cómo se llaman los elementos del grupo 18?|Gases nobles|Halógenos|Metales alcalinos|Alcalinotérreos
¿Cómo se llaman los elementos del grupo 17?|Halógenos|Gases nobles|Metales alcalinos|Anfígenos
¿Qué tipo de enlace hay en la sal común (NaCl)?|Iónico|Covalente|Metálico|Puente de hidrógeno
¿Qué tipo de enlace hay en la molécula de agua?|Covalente|Iónico|Metálico|Ninguno
¿Qué ley dice que la masa se conserva en una reacción química?|Ley de Lavoisier|Ley de Ohm|Ley de Hooke|Ley de Newton
¿Cuál es la fórmula del dióxido de carbono?|CO₂|CO|C₂O|O₂C₂
¿Qué indica un pH menor que 7?|Que la sustancia es ácida|Que es básica|Que es neutra|Que es un gas
¿Qué ley relaciona tensión, intensidad y resistencia?|La ley de Ohm|La ley de Hooke|La ley de Boyle|La ley de Lavoisier
¿Qué modelo atómico sitúa los electrones en órbitas de energía fija?|El de Bohr|El de Dalton|El de Thomson|El de Demócrito`,
10:`¿Qué dice la primera ley de Newton?|Si no actúa ninguna fuerza, un cuerpo sigue en reposo o con MRU|F = m · a|A toda acción le corresponde una reacción|Todos los cuerpos caen igual
¿Qué dice la tercera ley de Newton?|A toda acción le corresponde una reacción igual y de sentido contrario|F = m · a|Principio de inercia|Ley de gravitación
¿Cuánto vale aproximadamente g en la superficie terrestre?|9,8 m/s²|1 m/s²|98 m/s²|3,7 m/s²
¿Qué es un MRUA?|Un movimiento rectilíneo con aceleración constante|Un movimiento circular|Un movimiento sin velocidad|Un movimiento con velocidad constante
¿Qué es la presión?|La fuerza por unidad de superficie|La masa por unidad de volumen|La energía por tiempo|La velocidad por tiempo
¿Qué dice el principio de Arquímedes?|Un cuerpo sumergido recibe un empuje igual al peso del fluido que desaloja|La presión se transmite igual en todas direcciones|La energía se conserva|F = m · a
¿Qué es la potencia?|El trabajo realizado por unidad de tiempo|La fuerza por distancia|La energía cinética|La masa por velocidad
¿En qué unidad se mide la potencia?|Vatio (W)|Julio (J)|Newton (N)|Pascal (Pa)
¿Qué es un mol?|La cantidad de sustancia que contiene 6,022·10²³ partículas|Un gramo de sustancia|Un litro de gas|Una molécula
¿Qué elemento forma la base de la química orgánica?|El carbono|El oxígeno|El hierro|El sodio
¿Qué es un hidrocarburo?|Un compuesto formado solo por carbono e hidrógeno|Un compuesto con nitrógeno|Un metal|Un ácido inorgánico
¿Cuál es la fórmula del metano?|CH₄|C₂H₆|CO₂|H₂O
¿Qué tipo de reacción es una combustión?|Exotérmica|Endotérmica|Nuclear|De neutralización
¿Qué es la energía mecánica?|La suma de la energía cinética y la potencial|Solo la energía cinética|La energía térmica|La energía química
¿Qué acelera una reacción química sin consumirse?|Un catalizador|Un inhibidor|Bajar la temperatura|Usar trozos más grandes`,
11:`¿Qué dice la ley de Boyle?|A temperatura constante, P · V es constante|V/T es constante|P/T es constante|n es constante
¿Cuál es la ecuación de los gases ideales?|P · V = n · R · T|F = m · a|E = m · c²|V = I · R
¿Cuánto vale R en atm·L/(mol·K)?|0,082|8,31|9,8|6,022
¿Cuántos litros ocupa un mol de gas ideal en condiciones normales?|22,4 L|1 L|10 L|6,022 L
¿Qué es el reactivo limitante?|El reactivo que se agota primero|El que sobra|El catalizador|El producto principal
¿Qué es la molaridad?|Moles de soluto por litro de disolución|Gramos por litro|Moles por kilogramo de disolvente|Porcentaje en masa
¿Qué grupo funcional tienen los alcoholes?|–OH|–COOH|–CHO|–NH₂
¿Qué grupo funcional tienen los ácidos carboxílicos?|–COOH|–OH|–CO–|–NH₂
¿Qué es la aceleración normal o centrípeta?|La que cambia la dirección de la velocidad|La que aumenta el módulo de la velocidad|La gravedad|El rozamiento
¿Qué dice la ley de Hooke?|El alargamiento de un muelle es proporcional a la fuerza|La energía se conserva|P · V es constante|F = G · m · m′ / r²
¿Qué se conserva en un choque si no hay fuerzas externas?|La cantidad de movimiento|La velocidad de cada cuerpo|La energía potencial|La temperatura
¿Qué es el trabajo en física?|El producto de la fuerza por el desplazamiento en su dirección|La potencia por la masa|La velocidad por el tiempo|El calor
¿Qué dice el principio de conservación de la energía?|La energía no se crea ni se destruye, se transforma|La energía siempre aumenta|Toda la energía es cinética|La masa siempre se pierde
¿Qué son los isómeros?|Compuestos con la misma fórmula molecular y distinta estructura|Isótopos|Iones|Polímeros`,
12:`¿Qué expresa la ley de gravitación universal?|F = G · m₁ · m₂ / r²|F = m · a|F = k · q₁ · q₂ / r|E = m · c²
¿Qué expresa la ley de Coulomb?|F = k · q₁ · q₂ / r²|F = G · m₁ · m₂ / r|F = m · g|V = I · R
¿Qué relaciona la ecuación E = m · c²?|La masa y la energía|La fuerza y la aceleración|La carga y la corriente|La presión y el volumen
¿Qué ley describe la inducción electromagnética?|La ley de Faraday-Lenz|La ley de Ohm|La ley de Hooke|La ley de Boyle
¿Qué es el efecto fotoeléctrico?|La emisión de electrones por un metal al recibir luz|La refracción de la luz|El brillo de una bombilla|La reflexión
¿Qué es la longitud de onda?|La distancia entre dos puntos consecutivos en el mismo estado de vibración|La altura de la onda|La velocidad de la onda|Las ondas por segundo
¿Qué es el periodo de semidesintegración?|El tiempo en que se desintegra la mitad de los núcleos|La vida de un átomo|La energía del núcleo|La masa perdida
¿Qué dice el principio de Le Châtelier?|Un equilibrio se desplaza para contrarrestar la perturbación|La energía se conserva|La entropía disminuye|Los gases se expanden
¿Qué es una reacción redox?|Una reacción con transferencia de electrones|Una reacción ácido-base|Una precipitación|Una reacción nuclear
¿Qué especie se reduce en una reacción redox?|La que gana electrones|La que pierde electrones|La que gana protones|La que pierde protones
¿Qué es un ácido según Brønsted-Lowry?|Una especie que cede protones|Una especie que acepta protones|Una especie que cede electrones|Un metal
¿Qué indica una variación de entalpía negativa?|Que la reacción es exotérmica|Que es endotérmica|Que no ocurre|Que es nuclear
¿Qué número cuántico indica el tipo de orbital (s, p, d, f)?|El secundario (l)|El principal (n)|El magnético (m)|El de espín (s)
¿Cuál es la configuración electrónica del sodio (Z = 11)?|1s² 2s² 2p⁶ 3s¹|1s² 2s² 2p⁷|1s² 2s² 2p⁶ 3p¹|1s² 2s⁶ 3s³
¿Qué mide la entropía?|El desorden de un sistema|La energía interna|El calor a presión constante|La velocidad de reacción`};
const EL='H|Hidrógeno;He|Helio;Li|Litio;C|Carbono;N|Nitrógeno;O|Oxígeno;F|Flúor;Ne|Neón;Na|Sodio;Mg|Magnesio;Al|Aluminio;Si|Silicio;P|Fósforo;S|Azufre;Cl|Cloro;Ar|Argón;K|Potasio;Ca|Calcio;Fe|Hierro;Cu|Cobre;Zn|Cinc;Ag|Plata;Au|Oro;Hg|Mercurio;Pb|Plomo;Sn|Estaño;I|Yodo;Ni|Níquel;Mn|Manganeso;Cr|Cromo;U|Uranio;Pt|Platino;Br|Bromo;Co|Cobalto';
function elem(c){const P=pairs(EL),p=pick(P);if(Math.random()<.5)return mc(`¿Qué elemento tiene el símbolo ${p[0]}?`,p[1],P.filter(x=>x!==p).map(x=>x[1]),{big:false});return mc(`¿Cuál es el símbolo del ${p[1].toLowerCase()}?`,p[0],P.filter(x=>x!==p).map(x=>x[0]).concat([p[1].slice(0,2)]),{big:true})}
function fis(c){const T=c<=9?['v','d','ohm']:c===10?['v','ohm','f','ec','ep','kmh','mol']:['f','ec','ep','mol','kmh'];const t=pick(T);
 if(t==='v'){const v=R(2,30)*5,h=R(1,4);return mc(`Un coche recorre ${v*h} km en ${h} h. ¿Cuál es su velocidad media?`,`${v} km/h`,[v*h*h,v+h,v*2,rd(h/v/1,3)].map(x=>fmt(x)+' km/h'),{exp:'v = d / t'})}
 if(t==='d'){const d=pick([0.5,0.8,1,2,2.5,7.8,11.3]),V=R(2,20)*5;return mc(`Un objeto de ${fmt(rd(d*V,2))} g ocupa ${V} cm³. ¿Cuál es su densidad?`,`${fmt(d)} g/cm³`,[d*2,rd(d/2,3),rd(d*V*V,1),V].map(x=>fmt(x)+' g/cm³'),{exp:'d = m / V'})}
 if(t==='ohm'){const I=R(1,10),Rr=R(2,50);return Math.random()<.5?mc(`Por una resistencia de ${Rr} Ω pasan ${I} A. ¿Qué tensión hay?`,`${I*Rr} V`,[I+Rr,rd(Rr/I,2),I*Rr*2,I*Rr+10].map(x=>fmt(x)+' V'),{exp:'V = I · R'}):mc(`Con ${I*Rr} V y una resistencia de ${Rr} Ω, ¿qué intensidad circula?`,`${I} A`,[I*Rr*Rr,I+1,Rr,I*2].map(x=>fmt(x)+' A'),{exp:'I = V / R'})}
 if(t==='f'){const m=R(2,50),a=R(1,10);return mc(`¿Qué fuerza hace falta para acelerar ${m} kg a ${a} m/s²?`,`${m*a} N`,[m+a,rd(m/a,2),m*a*2,m*a+10].map(x=>fmt(x)+' N'),{exp:'F = m · a'})}
 if(t==='ec'){const m=R(1,10)*2,v=R(2,10);return mc(`¿Qué energía cinética tiene un cuerpo de ${m} kg a ${v} m/s?`,`${m*v*v/2} J`,[m*v,m*v*v,m*v/2,m*v*v/4].map(x=>fmt(x)+' J'),{exp:'Ec = ½ · m · v²'})}
 if(t==='ep'){const m=R(1,20),h=R(2,30);return mc(`¿Qué energía potencial tiene un cuerpo de ${m} kg a ${h} m de altura? (g = 10 m/s²)`,`${m*h*10} J`,[m*h,m*h*100,(m+h)*10,m*h*5].map(x=>fmt(x)+' J'),{exp:'Ep = m · g · h'})}
 if(t==='kmh'){const v=R(1,20)*5;return Math.random()<.5?mc(`¿Cuántos m/s son ${fmt(rd(v*3.6,1))} km/h?`,`${v} m/s`,[rd(v*3.6*3.6,1),v*10,rd(v/3.6,2),v+3.6].map(x=>fmt(rd(x,2))+' m/s'),{exp:'Divide entre 3,6.'}):mc(`¿Cuántos km/h son ${v} m/s?`,`${fmt(rd(v*3.6,1))} km/h`,[rd(v/3.6,2),v*60,v*1000,rd(v*36,1)].map(x=>fmt(x)+' km/h'),{exp:'Multiplica por 3,6.'})}
 const M=pick([['H₂O',18],['CO₂',44],['O₂',32],['CH₄',16],['NaCl',58.5],['NH₃',17]]),n=R(1,6)/(R(0,1)?1:2);return Math.random()<.5?mc(`¿Cuántos gramos son ${fmt(n)} mol de ${M[0]}? (M = ${fmt(M[1])} g/mol)`,`${fmt(rd(n*M[1],2))} g`,[rd(M[1]/n,2),n+M[1],rd(n*M[1]*2,2),M[1]].map(x=>fmt(x)+' g'),{exp:'m = n · M'}):mc(`¿Cuántos moles hay en ${fmt(rd(n*M[1],2))} g de ${M[0]}? (M = ${fmt(M[1])} g/mol)`,`${fmt(n)} mol`,[rd(n*M[1]*M[1],1),n*2,rd(n/2,2),n+1].map(x=>fmt(x)+' mol'),{exp:'n = m / M'})}

/* ---------- GEOGRAFÍA E HISTORIA ---------- */
const GH={7:`¿Cuál es el río más largo de Europa?|El Volga|El Danubio|El Rin|El Sena
¿Cuál es el océano más grande?|El Pacífico|El Atlántico|El Índico|El Ártico
¿Cuál es la montaña más alta del mundo?|El Everest|El Kilimanjaro|El Mont Blanc|El Aconcagua
¿Cuál es el desierto cálido más grande del mundo?|El Sáhara|El Gobi|El Kalahari|El de Atacama
¿Qué líneas imaginarias sirven para medir la longitud?|Los meridianos|Los paralelos|El ecuador|Los trópicos
¿Qué es la latitud?|La distancia en grados de un punto al ecuador|La distancia al meridiano de Greenwich|La altura sobre el mar|La distancia al polo sur
¿En qué etapa de la Prehistoria aparece la agricultura?|Neolítico|Paleolítico|Edad de los Metales|Edad Media
¿Qué especie humana somos?|Homo sapiens|Homo habilis|Homo erectus|Homo neanderthalensis
¿Qué civilización surgió entre los ríos Tigris y Éufrates?|Mesopotamia|Egipto|Grecia|Roma
¿Qué río fue clave para la civilización egipcia?|El Nilo|El Éufrates|El Tíber|El Indo
¿Qué escritura usaban los antiguos egipcios?|Jeroglífica|Cuneiforme|Latina|Griega
¿Qué ciudad griega es la cuna de la democracia?|Atenas|Esparta|Corinto|Troya
¿En qué año cayó el Imperio romano de Occidente?|476|1492|711|1789
¿Qué yacimiento de Burgos es famoso por sus restos humanos prehistóricos?|Atapuerca|Altamira|Numancia|Itálica
¿Qué cueva de Cantabria tiene famosas pinturas rupestres?|Altamira|Atapuerca|Lascaux|Covadonga`,
8:`¿Qué sistema político, económico y social dominó la Europa medieval?|El feudalismo|La democracia|El capitalismo|El socialismo
¿Cómo se llamaba el territorio musulmán de la península?|Al-Ándalus|Castilla|Aragón|Hispania
¿En qué año llegaron los musulmanes a la península?|711|1492|476|1212
¿Qué conjunto monumental nazarí está en Granada?|La Alhambra|La Mezquita|La Giralda|El Escorial
¿Qué estilo artístico tiene arcos de medio punto y muros gruesos?|Románico|Gótico|Barroco|Renacimiento
¿Qué estilo artístico tiene arcos apuntados y grandes vidrieras?|Gótico|Románico|Mudéjar|Neoclásico
¿Qué batalla de 1212 fue decisiva en la Reconquista?|Las Navas de Tolosa|Covadonga|Guadalete|Lepanto
¿Qué reino formaba parte de la Corona de Aragón?|El Reino de Valencia|El Reino de Navarra|El Reino de León|El Reino de Granada
¿Qué epidemia mató a gran parte de la población europea en el siglo XIV?|La peste negra|La gripe española|La viruela|El cólera
¿Qué es la Lonja de la Seda de Valencia?|Un edificio gótico civil dedicado al comercio|Un castillo románico|Una iglesia barroca|Un palacio árabe
¿Qué es la tasa de natalidad?|Los nacimientos por cada mil habitantes en un año|Las muertes por cada mil habitantes|La población total|La esperanza de vida
¿Qué es el éxodo rural?|El traslado de población del campo a la ciudad|El viaje de turistas|La llegada de inmigrantes|La subida de la natalidad
¿Qué país es el más poblado del mundo?|India|China|Estados Unidos|Indonesia
¿Qué grupo social rezaba en la sociedad feudal?|El clero|La nobleza|Los campesinos|Los burgueses`,
9:`¿Qué movimiento cultural recuperó la cultura clásica en los siglos XV y XVI?|El Renacimiento|El Barroco|El Romanticismo|La Ilustración
¿Quién inició la Reforma protestante?|Martín Lutero|Carlos V|Erasmo de Rotterdam|Felipe II
¿Qué reyes unieron las coronas de Castilla y Aragón?|Los Reyes Católicos|Carlos I y Felipe II|Jaime I y Alfonso X|Felipe V y Carlos III
¿Quién inició la primera vuelta al mundo, completada por Elcano?|Fernando de Magallanes|Cristóbal Colón|Vasco da Gama|Américo Vespucio
¿Qué dinastía reinó en España en los siglos XVI y XVII?|Los Austrias|Los Borbones|Los Trastámara|Los Saboya
¿Qué rey mandó construir El Escorial?|Felipe II|Carlos I|Felipe V|Isabel la Católica
¿Quién pintó «Las meninas»?|Diego Velázquez|El Greco|Francisco de Goya|Bartolomé Murillo
¿Quién pintó la bóveda de la Capilla Sixtina?|Miguel Ángel|Leonardo da Vinci|Rafael|Botticelli
¿Qué es el sector terciario?|Los servicios: comercio, turismo, transporte…|La agricultura|La industria|La minería
¿Qué es la globalización?|La creciente conexión económica y cultural entre países|Un tipo de clima|Una guerra|Un mapa
¿Qué es una economía de mercado?|Un sistema en el que la oferta y la demanda fijan los precios|Un sistema en el que el Estado decide todo|El trueque|Una cooperativa
¿Qué es el PIB?|El valor de los bienes y servicios producidos en un país en un año|La población activa|El dinero de los bancos|Los impuestos
¿Qué es el desarrollo sostenible?|Satisfacer las necesidades actuales sin comprometer las futuras|Producir lo máximo posible|Usar solo petróleo|Construir más ciudades
¿Qué órgano de la ONU se ocupa de mantener la paz?|El Consejo de Seguridad|La UNESCO|El FMI|La OTAN`,
10:`¿Qué movimiento del siglo XVIII defendía la razón y el progreso?|La Ilustración|El Romanticismo|El Barroco|El Renacimiento
¿Qué revolución comenzó en 1789?|La Revolución francesa|La Revolución rusa|La Revolución industrial|La Revolución americana
¿Dónde empezó la Revolución Industrial?|En Gran Bretaña|En Francia|En España|En Estados Unidos
¿Qué invento impulsó la Revolución Industrial?|La máquina de vapor|El ordenador|El teléfono móvil|La imprenta
¿Entre qué años fue la Primera Guerra Mundial?|1914-1918|1939-1945|1870-1871|1936-1939
¿Entre qué años fue la Segunda Guerra Mundial?|1939-1945|1914-1918|1950-1953|1936-1939
¿Qué revolución dio origen a la URSS?|La Revolución rusa de 1917|La Revolución francesa|La Revolución de 1848|La Revolución industrial
¿Cómo se llamó el enfrentamiento entre EE. UU. y la URSS tras 1945?|La Guerra Fría|La Gran Guerra|La Guerra de los Cien Años|La Guerra de Sucesión
¿En qué año cayó el muro de Berlín?|1989|1945|1961|2001
¿Cómo se llama el paso de la dictadura franquista a la democracia?|La Transición|La Restauración|La Segunda República|El Sexenio Democrático
¿En qué año murió Franco?|1975|1939|1982|1978
¿En qué año se proclamó la Segunda República española?|1931|1876|1936|1898
¿Qué territorios perdió España en 1898?|Cuba, Puerto Rico y Filipinas|Gibraltar|Las Canarias|Portugal
¿Qué organización se creó en 1945 para mantener la paz mundial?|La ONU|La OTAN|La Unión Europea|El Pacto de Varsovia
¿En qué año entró España en la Comunidad Económica Europea?|1986|1978|1992|2002`};
const WORLD='Japón|Tokio;China|Pekín;India|Nueva Delhi;Estados Unidos|Washington D. C.;Canadá|Ottawa;México|Ciudad de México;Brasil|Brasilia;Argentina|Buenos Aires;Chile|Santiago de Chile;Perú|Lima;Colombia|Bogotá;Australia|Canberra;Egipto|El Cairo;Marruecos|Rabat;Rusia|Moscú;Turquía|Ankara;Kenia|Nairobi;Nigeria|Abuya;Corea del Sur|Seúl;Tailandia|Bangkok;Indonesia|Yakarta;Venezuela|Caracas;Cuba|La Habana;Uruguay|Montevideo;Arabia Saudí|Riad;Irán|Teherán;Francia|París;Italia|Roma;Alemania|Berlín;Portugal|Lisboa;Reino Unido|Londres;Grecia|Atenas;Polonia|Varsovia;Suecia|Estocolmo;Noruega|Oslo';
function capw(c){const P=pairs(WORLD),p=pick(P);return mc(`¿Cuál es la capital de ${p[0]}?`,p[1],P.filter(x=>x!==p).map(x=>x[1]))}

/* ---------- HISTORIA DE ESPAÑA (2º Bach) ---------- */
const HE=bank(`¿Qué pueblos habitaban la península antes de la llegada de Roma?|Íberos y celtas|Visigodos y suevos|Árabes y bereberes|Francos y godos
¿Qué pueblo germánico creó un reino con capital en Toledo?|Los visigodos|Los vándalos|Los francos|Los ostrogodos
¿Qué rey visigodo se convirtió al catolicismo en el III Concilio de Toledo (589)?|Recaredo|Leovigildo|Rodrigo|Wamba
¿Quién proclamó el califato de Córdoba en el año 929?|Abderramán III|Almanzor|Boabdil|Abderramán I
¿Qué tratado de 1494 repartió las tierras descubiertas entre Castilla y Portugal?|El Tratado de Tordesillas|El Tratado de Utrecht|El Tratado de Alcañices|La Paz de Westfalia
¿Qué guerra llevó a los Borbones al trono de España?|La Guerra de Sucesión|La Guerra de la Independencia|La Guerra de los Treinta Años|La Primera Guerra Carlista
¿Qué decretos de Felipe V abolieron los fueros de Valencia y Aragón?|Los Decretos de Nueva Planta|Las Leyes Nuevas|Las Pragmáticas Sanciones|El Concordato
¿Contra quién luchó España en la Guerra de la Independencia (1808-1814)?|Contra la Francia de Napoleón|Contra Inglaterra|Contra Portugal|Contra Estados Unidos
¿Qué rey restauró el absolutismo en 1814?|Fernando VII|Carlos IV|Isabel II|Amadeo I
¿Qué conflicto enfrentó a los partidarios de Isabel II y de su tío Carlos María Isidro?|Las guerras carlistas|La guerra de Cuba|La guerra de África|La Guerra de Sucesión
¿Qué político diseñó el sistema de la Restauración de 1876?|Antonio Cánovas del Castillo|Práxedes Mateo Sagasta|Juan Prim|Manuel Azaña
¿Qué práctica falseaba las elecciones durante la Restauración?|El caciquismo|El sufragio femenino|La desamortización|El cantonalismo
¿Qué general dio un golpe de Estado en 1923?|Miguel Primo de Rivera|Francisco Franco|Emilio Mola|Juan Prim
¿En qué año se reconoció el voto femenino en España?|1931|1978|1812|1876
¿Quién fue presidente de la República durante la Guerra Civil?|Manuel Azaña|Niceto Alcalá-Zamora|Francisco Largo Caballero|Alejandro Lerroux
¿Qué etapa económica del franquismo siguió al Plan de Estabilización de 1959?|El desarrollismo|La autarquía|La Restauración|La Transición
¿Qué ley de 1976 abrió el camino a la democracia?|La Ley para la Reforma Política|La Ley de Sucesión|La Ley de Prensa|La Ley Sálica
¿Quién presidió el Gobierno durante las primeras elecciones democráticas de 1977?|Adolfo Suárez|Felipe González|Leopoldo Calvo-Sotelo|Carlos Arias Navarro
¿Qué intento de golpe de Estado ocurrió el 23 de febrero de 1981?|El 23-F|La Sanjurjada|El golpe de Pavía|El golpe de Primo de Rivera
¿Qué fue la desamortización de Mendizábal (1836)?|La expropiación y venta de bienes de la Iglesia por el Estado|Una reforma militar|Una guerra|Una constitución`);

/* ---------- FILOSOFÍA ---------- */
const FI=bank(`¿Qué significa «filosofía»?|Amor a la sabiduría|Ciencia de los números|Estudio de la naturaleza|Arte de hablar
¿Quién es considerado el primer filósofo de Occidente?|Tales de Mileto|Platón|Aristóteles|Sócrates
¿Qué filósofo dijo que «todo fluye»?|Heráclito|Parménides|Tales|Pitágoras
¿Qué filósofo afirmaba que el cambio es una ilusión y el ser es inmóvil?|Parménides|Heráclito|Demócrito|Sócrates
¿A quién se atribuye «Solo sé que no sé nada»?|Sócrates|Platón|Aristóteles|Descartes
¿Qué rama de la filosofía estudia el conocimiento?|La epistemología|La ética|La estética|La política
¿Qué rama de la filosofía estudia la moral?|La ética|La lógica|La metafísica|La estética
¿Qué rama de la filosofía estudia la belleza y el arte?|La estética|La ética|La lógica|La ontología
¿Qué estudia la lógica?|Las reglas del razonamiento correcto|El arte|La sociedad|La moral
¿Qué es una falacia?|Un razonamiento que parece correcto pero no lo es|Una verdad|Un experimento|Una definición
¿Qué es una falacia ad hominem?|Atacar a la persona en lugar de a su argumento|Apelar a la mayoría|Generalizar con pocos casos|Apelar a un experto
¿En qué consiste el método hipotético-deductivo?|Plantear hipótesis, deducir consecuencias y contrastarlas|Creer sin pruebas|Copiar experimentos|Solo observar
¿Qué es el relativismo moral?|La idea de que lo bueno depende de cada cultura o persona|La idea de que hay normas universales|La idea de que no existe la moral|La idea de que la moral es genética
¿Qué es el contrato social?|La idea de que la sociedad nace de un acuerdo entre individuos|Un contrato de trabajo|Una ley concreta|Un tratado internacional
¿Qué filósofo definió al ser humano como «animal político»?|Aristóteles|Platón|Kant|Nietzsche`);
const HF='la teoría de las Ideas y el mito de la caverna|Platón;las cuatro causas y la virtud como término medio|Aristóteles;las cinco vías para demostrar la existencia de Dios|Tomás de Aquino;«Pienso, luego existo» y la duda metódica|Descartes;la crítica a la idea de causalidad desde el empirismo|Hume;el imperativo categórico|Kant;el materialismo histórico y la lucha de clases|Marx;la muerte de Dios y el superhombre|Nietzsche;«Yo soy yo y mi circunstancia» (raciovitalismo)|Ortega y Gasset;la mente como tabula rasa|Locke;el Estado como Leviatán para evitar la guerra de todos contra todos|Hobbes;la voluntad general y el contrato social|Rousseau;«La existencia precede a la esencia»|Sartre;el utilitarismo: la mayor felicidad para el mayor número|John Stuart Mill;la ciudad de Dios y la iluminación divina|Agustín de Hipona;la navaja que elimina entidades innecesarias|Guillermo de Ockham;el feminismo existencialista de «El segundo sexo»|Simone de Beauvoir;la banalidad del mal|Hannah Arendt';
function hfil(c){const P=pairs(HF),p=pick(P);return mc(`¿Qué filósofo defendió ${p[0]}?`,p[1],[...new Set(P.map(x=>x[1]))].filter(a=>a!==p[1]))}

/* ---------- AÑADIR A LAS ASIGNATURAS ---------- */
const T=(n,a,b,g)=>({n,a,b,g});
const sub=id=>S.find(s=>s.id===id);
sub('mat').t.push(T('Números enteros',7,8,ent),T('Operaciones con fracciones',7,9,fracop),T('Potencias',7,10,potp),T('Notación científica',8,10,cient),T('Proporcionalidad y porcentajes',7,10,porc2),T('Ecuaciones de primer grado',7,10,ec1),T('Ecuaciones de segundo grado',9,11,ec2),T('Sistemas de ecuaciones',8,11,sis),T('Polinomios',8,10,polin),T('Teorema de Pitágoras',8,9,pita),T('Funciones y rectas',8,11,func),T('Estadística',7,10,estad),T('Probabilidad',9,12,prob),T('Trigonometría',10,11,trig),T('Logaritmos',10,11,logs),T('Vectores',11,11,vect),T('Números complejos',11,11,compl),T('Límites',11,12,lim),T('Derivadas',11,12,deriv),T('Integrales',12,12,integ),T('Matrices y determinantes',12,12,matr));
sub('len').t.push(T('Gramática y textos',7,8,LE1),T('Sintaxis y recursos',9,10,LE2),T('Análisis de textos',11,12,LE3),T('Literatura española',9,12,lit));
sub('ing').t.push(T('Vocabulary (ESO / Bach)',7,12,voc2),T('Grammar (ESO)',7,8,EE1),T('Grammar (B1)',9,10,EE2),T('Grammar (B2)',11,12,EE3));
sub('val').t.push(T('Gramàtica',7,12,VG),T('Literatura',9,12,vlit));
S.push({id:'bio',n:'Biología y Geología',col:'#0e9c8f',t:[T('Preguntas del curso',7,12,c=>bank(BG[c===8?7:c])())]},
 {id:'fq',n:'Física y Química',col:'#d9480f',t:[T('Preguntas del curso',8,12,c=>bank(FQ[c])()),T('Elementos químicos',8,12,elem),T('Problemas y cálculos',8,12,fis)]},
 {id:'geh',n:'Geografía e Historia',col:'#8a4fd6',t:[T('Preguntas del curso',7,10,c=>bank(GH[c])()),T('Capitales del mundo',7,10,capw)]},
 {id:'hes',n:'Historia de España',col:'#b23a48',t:[T('Preguntas del curso',12,12,HE)]},
 {id:'fil',n:'Filosofía',col:'#5c6b7a',t:[T('Filosofía',11,11,FI),T('Historia de la Filosofía',12,12,hfil)]});
})(APP);
