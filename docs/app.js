{
const C=window.CURSO,G=window.GRAF,$=i=>document.getElementById(i),SEM=7*864e5;
const CORTO=['Aritmética','Álgebra','Geometría','Trigonometría','Precálculo','Diferencial','Integral','Lineal y varias','Ec. diferenciales'];
const TODOS=C.flatMap((m,i)=>m.t.map((t,j)=>({id:`m${i+1}-t${j+1}`,m:i,j,t})));

/* ---------- avance: por tema {v:0 nada,1 repasar,2 dominado; t:hora} ---------- */
let S={temas:{},plan:{d:30,h:3,t:0}},nube=null,cola=Promise.resolve(),espera;
try{const g=JSON.parse(localStorage.getItem('curso-mate')||'null');if(g&&g.temas)S=g}catch(e){}
const est=id=>S.temas[id]?.v||0;
const local=()=>{try{localStorage.setItem('curso-mate',JSON.stringify(S))}catch(e){}};
const subir=()=>{if(!nube)return;clearTimeout(espera);espera=setTimeout(()=>{cola=cola.then(()=>nube.set(JSON.parse(JSON.stringify(S)))).then(()=>{$('guarda').textContent='Tu avance está guardado en tu cuenta: puedes seguir desde el celular o el computador.'}).catch(()=>{$('guarda').textContent='No se pudo guardar en tu cuenta. El avance sigue en este navegador.'})},500)};
const poner=(id,v)=>{S.temas[id]={v,t:Date.now()};local();subir()};
function mezclar(r){let falta=false,cambio=false;
  for(const[id,e]of Object.entries(r.temas||{}))if(!S.temas[id]||e.t>S.temas[id].t){S.temas[id]={v:+e.v||0,t:+e.t||0};cambio=true}
  for(const[id,e]of Object.entries(S.temas))if(!(r.temas||{})[id]||e.t>r.temas[id].t)falta=true;
  if(r.plan&&r.plan.t>S.plan.t){S.plan={d:+r.plan.d||30,h:+r.plan.h||3,t:+r.plan.t};cambio=true}else if(S.plan.t>(r.plan?.t||0))falta=true;
  local();if(falta)subir();return cambio}
(async()=>{try{
  const db=await window.claude?.use('db'),us=await window.claude?.use('user');if(!db||!us)return;
  const id=await us.id();if(!id)return;const doc=db.doc('data/users/'+id+'/avance');
  doc.onSnapshot(s=>{if(s.metadata?.fromCache)return;const primera=!nube;nube=doc;
    const c=mezclar(s.exists?s.data():{});
    if(primera)$('guarda').textContent='Tu avance está guardado en tu cuenta: puedes seguir desde el celular o el computador.';
    if(c&&!/-/.test(location.hash))ver(false)},()=>{});
}catch(e){}})();

/* ---------- texto con fórmulas ---------- */
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const mate=(s,d)=>{try{return katex.renderToString(s,{displayMode:d,throwOnError:false,strict:false})}catch(e){return esc(s)}};
const lin=s=>{const k=[];s=s.replace(/\$\$([\s\S]*?)\$\$|\$([^$]*)\$/g,(_,a,b)=>{k.push(a!=null?mate(a,true):mate(b,false));return`\u0001${k.length-1}\u0002`});
  return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\u0001(\d+)\u0002/g,(_,i)=>k[i])};
function bloque(b){const o=[];let modo='';const cierra=()=>{if(modo)o.push({ul:'</ul>',ol:'</ol>',t:'</table></div>'}[modo]);modo=''};
  for(const l of b.split('\n')){
    const m=/^- /.test(l)?'ul':/^\d\. /.test(l)?'ol':/^\| /.test(l)?'t':'';
    if(m!==modo){cierra();modo=m;if(m)o.push({ul:'<ul>',ol:'<ol>',t:'<div class="scroll"><table>'}[m])}
    if(m==='t')o.push('<tr>'+l.slice(2,-2).split(' | ').map(c=>`<td>${lin(c)}</td>`).join('')+'</tr>');
    else if(m)o.push(`<li>${lin(l.replace(/^(- |\d\. )/,''))}</li>`);
    else if(l.startsWith('$$'))o.push(lin(l));
    else if(l.trim())o.push(`<p>${lin(l)}</p>`)}
  cierra();return o.join('')}

/* ---------- gráficas ---------- */
const COL=['var(--az)','var(--rojo)','var(--soft)','var(--verde)'];let nc=0;
function plano(svg,w,dib){const W=svg.clientWidth||600,H=Math.min(340,Math.max(220,W*.55)),[a,b,c,d]=w,X=x=>(x-a)/(b-a)*W,Y=y=>H-(y-c)/(d-c)*H;
  const paso=r=>{const e=r/8,p=10**Math.floor(Math.log10(e)),q=e/p;return p*(q<=1?1:q<=2?2:q<=5?5:10)},px=paso((b-a)*(W<450?1.7:1)),py=paso(d-c),id='c'+nc++,f=v=>String(+v.toFixed(2)).replace('.',',').replace('-','−');let s='';
  for(let x=Math.ceil(a/px)*px;x<=b+1e-9;x+=px)s+=`<path d="M${X(x)} 0V${H}" stroke="var(--line)"/>`+(Math.abs(x)>1e-9&&X(x)>12&&X(x)<W-14?`<text x="${X(x)}" y="${Math.min(H-6,Math.max(15,Y(0)+17))}" font-size="13" text-anchor="middle" fill="var(--soft)">${f(x)}</text>`:'');
  for(let y=Math.ceil(c/py)*py;y<=d+1e-9;y+=py)s+=`<path d="M0 ${Y(y)}H${W}" stroke="var(--line)"/>`+(Math.abs(y)>1e-9&&Y(y)>12&&Y(y)<H-8?`<text x="${Math.min(W-26,Math.max(6,X(0)+6))}" y="${Y(y)+4}" font-size="13" fill="var(--soft)">${f(y)}</text>`:'');
  s+=`<path d="M${X(0)} 0V${H}M0 ${Y(0)}H${W}" stroke="var(--ink)" stroke-width="1.5"/>`;
  const curva=(g,col,dom,ancho=3,dash='')=>{let p='',on=false,ant=0;const x0=dom?dom[0]:a,x1=dom?dom[1]:b;for(let i=0;i<=500;i++){const x=x0+(x1-x0)*i/500,y=g(x);if(!isFinite(y)||(on&&Math.abs(y-ant)>(d-c)*.7)){on=false;if(!isFinite(y))continue}const yy=Math.max(-9999,Math.min(9999,Y(y)));p+=(on?'L':'M')+X(x).toFixed(1)+' '+yy.toFixed(1);on=true;ant=y}return`<path d="${p}" fill="none" stroke="${col}" stroke-width="${ancho}" stroke-dasharray="${dash}" stroke-linejoin="round"/>`};
  s+=dib({X,Y,W,H,curva});
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.height=H+'px';svg.innerHTML=`<defs><clipPath id="${id}"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`}
const num=(v,k=2)=>v.toFixed(k).replace('.',',').replace('-','−');
const pt=(x,y,c='var(--ink)')=>`<circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`;
const seg=(x,y,u,v,c,w=3)=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}"/>`;
const rk=(f,x,y,x1,n)=>{const h=(x1-x)/n,r=[[x,y]];for(let i=0;i<n;i++){const a=f(x,y),b=f(x+h/2,y+h/2*a),c=f(x+h/2,y+h/2*b),d=f(x+h,y+h*c);y+=h/6*(a+2*b+2*c+d);x+=h;r.push([x,y])}return r};
const linea=(p,X,Y,c,w=3,d='')=>`<path d="M${p.map(q=>X(q[0]).toFixed(1)+' '+Math.max(-999,Math.min(9999,Y(q[1]))).toFixed(1)).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const FIG={
circulo:{l:'Ángulo en grados',r:[0,360,5,60],t:v=>{const q=v*Math.PI/180;return`${v}°: el coseno (azul) es ${num(Math.cos(q),3)} y el seno (rojo) es ${num(Math.sin(q),3)}`},
  d(svg,v){const W=svg.clientWidth||600,H=Math.min(340,W*.75),e=1.25,k=e*W/H,q=v*Math.PI/180,c=Math.cos(q),s=Math.sin(q);plano(svg,[-k*(W*.55<H?1:1),k,-e,e],({X,Y})=>{const R=Math.abs(X(1)-X(0)),Ry=Math.abs(Y(1)-Y(0));return`<ellipse cx="${X(0)}" cy="${Y(0)}" rx="${R}" ry="${Ry}" fill="none" stroke="var(--ink)" stroke-width="2"/>`+seg(X(0),Y(0),X(c),Y(s),'var(--ink)',2)+seg(X(0),Y(0),X(c),Y(0),COL[0],5)+seg(X(c),Y(0),X(c),Y(s),COL[1],5)+pt(X(c),Y(s))})}},
tangente:{l:'Punto x',r:[-2.2,2.2,.1,-1.6],t:v=>`En x = ${num(v,1)} la pendiente de la tangente es ${num(v*v-1)}: la función ${v*v-1>.005?'crece':v*v-1<-.005?'decrece':'está quieta un instante'}`,
  d(svg,v){const f=x=>x**3/3-x,m=v*v-1;plano(svg,[-3,3,-2.2,2.2],({X,Y,curva})=>curva(f,COL[0])+curva(x=>f(v)+m*(x-v),COL[1],null,2.5)+pt(X(v),Y(f(v))))}},
riemann:{l:'Número de rectángulos',r:[1,60,1,4],t:v=>{let s=0;for(let i=1;i<=v;i++)s+=(2*i/v)**2*2/v;return`Con ${v} rectángulo${v>1?'s':''} la suma da ${num(s,3)}. El área exacta bajo x² entre 0 y 2 es 8/3 ≈ 2,667`},
  d(svg,v){plano(svg,[-.3,2.5,-.5,4.6],({X,Y,curva})=>{let s='';for(let i=1;i<=v;i++){const a=2*(i-1)/v,b=2*i/v;s+=`<rect x="${X(a)}" y="${Y(b*b)}" width="${X(b)-X(a)}" height="${Y(0)-Y(b*b)}" fill="var(--sol)" fill-opacity=".75" stroke="var(--ink)" stroke-width="${v>30?.5:1}"/>`}return s+curva(x=>x*x,COL[0])})}},
campo:{l:'Valor inicial y(0)',r:[-.4,3.2,.1,.3],t:v=>`Con y(0) = ${num(v,1)}, la solución de y' = y(2 − y) ${Math.abs(v)<.05?'se queda en 0':Math.abs(v-2)<.05?'se queda en 2':v<0?'cae sin freno: el equilibrio 0 es inestable':'se acerca a 2'}`,
  d(svg,v){const f=(x,y)=>y*(2-y);plano(svg,[-.2,5,-1,3.5],({X,Y})=>{let s='';for(let x=0;x<5;x+=.3)for(let y=-.9;y<3.5;y+=.25){const dx=X(1)-X(0),dy=(Y(0)-Y(1))*f(x,y),n=Math.hypot(dx,dy),u=dx/n*8,w=dy/n*8;s+=seg(X(x)-u,Y(y)+w,X(x)+u,Y(y)-w,'var(--soft)',1.5)}let p=rk(f,0,Math.abs(v)<.05?0:v,5,300);const k=p.findIndex(q=>!(Math.abs(q[1])<20));if(k>0)p=p.slice(0,k);return s+linea(p,X,Y,COL[0],4)+pt(X(0),Y(v))})}},
euler:{l:'Número de pasos hasta x = 2',r:[1,40,1,4],t:v=>{let y=1;const h=2/v;for(let i=0;i<v;i++)y+=h*(i*h+y);return`Con h = ${num(h,3)}, Euler (rojo) da y(2) ≈ ${num(y)}. El valor exacto (azul) es ${num(2*Math.exp(2)-3)}`},
  d(svg,v){plano(svg,[-.2,2.2,-1,12.5],({X,Y,curva})=>{const h=2/v,p=[[0,1]];for(let i=0,y=1;i<v;i++){y+=h*(i*h+y);p.push([(i+1)*h,y])}return curva(x=>2*Math.exp(x)-x-1,COL[0])+linea(p,X,Y,COL[1])+(v<16?p.map(q=>`<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="4.5" fill="var(--rojo)"/>`).join(''):'')})}},
resorte:{l:'Fricción β (con m = 1 y k = 9)',r:[0,12,.5,1],t:v=>`β² = ${num(v*v,1)} y 4mk = 36: ${v===0?'sin fricción, oscila para siempre':v<6?'subamortiguado, oscila y se apaga':v===6?'amortiguamiento crítico':'sobreamortiguado, vuelve sin oscilar'}`,
  d(svg,v){const p=[];let x=2,u=0;const h=.01;for(let i=0;i<=800;i++){p.push([i*h,x]);const k=(a,b)=>[b,-v*b-9*a],a=k(x,u),b=k(x+h/2*a[0],u+h/2*a[1]),c=k(x+h/2*b[0],u+h/2*b[1]),d=k(x+h*c[0],u+h*c[1]);x+=h/6*(a[0]+2*b[0]+2*c[0]+d[0]);u+=h/6*(a[1]+2*b[1]+2*c[1]+d[1])}plano(svg,[-.3,8,-2.4,2.4],({X,Y})=>linea(p,X,Y,COL[0]))}}};
let dibujos=[];const ro=new ResizeObserver(()=>{for(const d of dibujos)d();ruta()});
function figuras(t){const c=[];dibujos=[];
  t.g.forEach((g,i)=>c.push([`<figure><svg id="g${i}" role="img" aria-label="Gráfica"></svg><figcaption>${lin(g.c)}</figcaption></figure>`,()=>{const s=$('g'+i);if(s)plano(s,g.w,({curva})=>g.f.map((k,n)=>curva(G[k].f,COL[n%4],G[k].d,n?2.5:3.2,g.f.length>1&&n===g.f.length-1&&/^x=>-?[\d.]+$/.test(String(G[k].f))?'7 6':'')).join(''))}]));
  if(t.fig){const F=FIG[t.fig],r=F.r;c.push([`<figure><svg id="gf" role="img" aria-labelledby="gt"></svg><label for="gr">${F.l}<input type="range" id="gr" min="${r[0]}" max="${r[1]}" step="${r[2]}" value="${r[3]}"></label><figcaption id="gt" aria-live="polite" style="font-size:17px;color:var(--ink)"></figcaption></figure>`,()=>{const s=$('gf'),q=$('gr');if(!s)return;const v=+q.value;F.d(s,v);$('gt').textContent=F.t(v);q.oninput=()=>{F.d(s,+q.value);$('gt').textContent=F.t(+q.value)}}])}
  dibujos=c.map(x=>x[1]);return c.map(x=>x[0]).join('')}

/* ---------- inicio ---------- */
const dom=i=>C[i].t.filter((_,j)=>est(`m${i+1}-t${j+1}`)===2).length;
function ruta(){const v=$('ruta'),W=v.clientWidth,H=v.clientHeight;if(!W)return;const m=W>760?56:24,arr=W>760?30:48,ab=W>760?46:34;
  const f=u=>{const g=q=>1/(1+Math.exp(-6.2*(q-.5)));return(g(u)-g(0))/(g(1)-g(0))},X=u=>m+u*(W-2*m),Y=u=>H-ab-f(u)*(H-ab-arr);
  const cur=n=>{let p='M';for(let i=0;i<=n*200;i++)p+=(i?'L':'')+X(i/200).toFixed(1)+' '+Y(i/200).toFixed(1);return p};
  const prox=C.findIndex((c,i)=>dom(i)<c.t.length);
  let s=`<path d="${cur(1)}" fill="none" stroke="#17140a" stroke-width="4"/>`;const R=W>760?21:15;
  C.forEach((c,i)=>{const u=i/8,x=X(u),y=Y(u),q=dom(i)/c.t.length,L=2*Math.PI*(R+5);
    s+=`<a class="n" href="#m${i+1}" aria-label="Módulo ${i+1}, ${c.n}: ${dom(i)} de ${c.t.length} temas dominados"><circle cx="${x}" cy="${y}" r="${R+(W>760?9:2)}" fill="var(--sol)"/><circle cx="${x}" cy="${y}" r="${R}" fill="${q===1?'#2138c9':i===prox?'#17140a':'#fff'}" stroke="#17140a" stroke-width="2.5"/>${q>0?`<circle cx="${x}" cy="${y}" r="${R+5}" fill="none" stroke="#2138c9" stroke-width="5" stroke-dasharray="${L*q} ${L}" transform="rotate(-90 ${x} ${y})"/>`:''}<text x="${x}" y="${y+5.5}" text-anchor="middle" style="fill:${q===1||i===prox?'#fff':'#17140a'}">${i+1}</text>${W>760?`<text x="${x}" y="${y+R+25}" text-anchor="middle">${CORTO[i]}</text>`:''}</a>`});
  if(W<=760)s+=`<text x="${X(0)-14}" y="${H-2}">Aritmética</text><text x="${W}" y="${Y(1)-26}" text-anchor="end">Ec. diferenciales</text>`;
  v.setAttribute('viewBox',`0 0 ${W} ${H}`);v.innerHTML=s}
const min=t=>t.t.s?50:35;
function plan(todo){const pend=TODOS.filter(t=>est(t.id)!==2),h=pend.reduce((s,t)=>s+min(t),0)/60,cab=S.plan.d*S.plan.h*60;let lista=pend,msg;
  const hr=v=>num(v,v%1&&v<10?1:0)+(Math.round(v)===1?' hora':' horas');
  if(!pend.length){$('pr').textContent='Ya dominas los 164 temas. Queda repasar.';$('dias').innerHTML='';$('pm').hidden=true;return}
  if(h*60<=cab)msg=`Te faltan ${pend.length} temas, unas ${hr(Math.round(h))}. Te alcanza en las ${hr(S.plan.d*S.plan.h)} que tienes.`;
  else{const e=pend.filter(t=>t.t.s),he=e.reduce((s,t)=>s+min(t),0);let q=cab,ok=new Set();for(const t of[...e,...pend.filter(t=>!t.t.s)])if(min(t)<=q){q-=min(t);ok.add(t.id)}lista=pend.filter(t=>ok.has(t.id));
    msg=`Te faltan ${pend.length} temas, unas ${hr(Math.round(h))}, y tienes ${hr(S.plan.d*S.plan.h)}. `+(he<=cab?`Alcanza para todos los ★ pendientes y ${lista.length-e.length} más. Los diagnósticos pueden bajar bastante la cuenta.`:`Alcanza para ${lista.length}. Haz los diagnósticos para descartar lo que ya sabes, o sube las horas.`)}
  $('pr').textContent=msg;const D=[[]];let u=0;const cupo=S.plan.h*60;
  for(const t of lista){if(u&&u+min(t)>cupo+20){D.push([]);u=0}D.at(-1).push(t);u+=min(t)}
  const n=todo?D.length:6;$('dias').innerHTML=D.slice(0,n).map((d,i)=>`<div><h3>Día ${i+1}</h3>${d.map(t=>`<a href="#${t.id}">${t.t.n}${t.t.s?' ★':''}</a>`).join('')}</div>`).join('');$('pm').hidden=n>=D.length}
function inicio(){
  $('mods').innerHTML=C.map((c,i)=>`<a class="mod" href="#m${i+1}"><span class="big">${i+1}</span><b>${c.n}</b><span class="soft small">${dom(i)} de ${c.t.length} temas dominados</span><span class="bar"><i style="width:${dom(i)/c.t.length*100}%"></i></span></a>`).join('');
  const viejo=TODOS.find(t=>est(t.id)===2&&Date.now()-S.temas[t.id].t>SEM),k=C.findIndex((c,i)=>dom(i)<c.t.length),toc=Object.keys(S.temas).some(id=>id.startsWith(`m${k+1}-`)&&est(id)),b=$('hoyb');
  if(k<0){$('hoyt').textContent='Terminaste el curso';$('hoyp').textContent=viejo?`Repasa "${viejo.t.n}", que no ves hace más de una semana.`:'Vuelve en una semana para repasar.';b.textContent='Repasar';b.href='#'+(viejo||TODOS[0]).id}
  else if(!toc){$('hoyt').textContent=`${k?'Sigue':'Empieza por'} el módulo ${k+1}: ${C[k].n}`;$('hoyp').textContent=`El diagnóstico tiene ${C[k].t.length} preguntas cortas, una por tema. Resuélvelas en papel.`;b.textContent='Hacer el diagnóstico';b.href=`#m${k+1}-diagnostico`}
  else{const p=TODOS.filter(t=>t.m===k&&est(t.id)!==2),t=p[0];$('hoyt').textContent=`Hoy te toca: ${t.t.n}`;$('hoyp').textContent=`Módulo ${k+1}, ${C[k].n}. Te faltan ${p.length} temas aquí.`+(viejo?` Y repasa "${viejo.t.n}", que no ves hace más de una semana.`:'');b.textContent='Estudiar';b.href='#'+t.id}
  $('pd').value=S.plan.d;$('ph').value=S.plan.h;plan(false);ruta()}
const plano_=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
$('busca').oninput=e=>{const q=plano_(e.target.value.trim());$('res').innerHTML=q.length<2?'':(TODOS.filter(t=>plano_(t.t.n+' '+C[t.m].n).includes(q)).slice(0,12).map(t=>`<li><a href="#${t.id}">${t.t.n} <span class="soft">· ${C[t.m].n}</span></a></li>`).join('')||'<li>No hay temas con esas palabras.</li>')};
for(const[i,k]of[['pd','d'],['ph','h']])$(i).oninput=e=>{const v=+e.target.value;if(v>0){S.plan[k]=Math.min(v,k==='d'?200:16);S.plan.t=Date.now();local();subir();plan(false)}};
$('pm').onclick=()=>plan(true);

/* ---------- módulo, tema, prueba ---------- */
const V=$('vista'),dot=v=>`<span class="dot d${v}">${v===2?'✓':v===1?'!':''}</span>`;
function modulo(i){const c=C[i];$('topn').textContent=`${dom(i)} de ${c.t.length} dominados`;
  V.innerHTML=`<h1>${c.n}</h1><p style="margin-top:14px;font-size:18px">${c.intro}</p><div class="row"><a class="btn pri" href="#m${i+1}-diagnostico">Diagnóstico</a><a class="btn" href="#m${i+1}-examen">Examen del módulo</a></div><p class="soft small" style="margin-top:12px">El diagnóstico va antes de estudiar y el examen al terminar. Cada uno trae una pregunta por tema.</p><h2>Temas</h2>`+c.t.map((t,j)=>{const id=`m${i+1}-t${j+1}`;return`<a class="tema" href="#${id}">${dot(est(id))}<span>${t.n}</span><span aria-label="${t.s?'Clave para ecuaciones diferenciales':''}">${t.s?'★':''}</span></a>`}).join('')+pie(i?[`#m${i}`,C[i-1].n]:null,i<8?[`#m${i+2}`,C[i+1].n]:null)}
const pie=(a,b)=>`<div class="pie">${a?`<a href="${a[0]}">← ${a[1]}</a>`:'<span></span>'}${b?`<a href="${b[0]}">${b[1]} →</a>`:'<span></span>'}</div>`;
const preg=(q,n)=>`<p><b>${n}.</b> ${lin(q[0])}</p><button data-r aria-expanded="false">Ver respuesta</button><div class="r" hidden>${lin(q[1])}</div>`;
function tema(i,j){const c=C[i],t=c.t[j],id=`m${i+1}-t${j+1}`,k=TODOS.findIndex(q=>q.id===id),a=TODOS[k-1],b=TODOS[k+1];$('topn').innerHTML=`<a href="#m${i+1}">${c.n}</a>`;
  V.innerHTML=`<h1>${t.n}</h1>${t.s?'<p style="margin-top:12px"><b>★ Clave para ecuaciones diferenciales</b></p>':''}<div class="txt" style="margin-top:20px">${bloque(t.b)}</div>${figuras(t)}
<section class="ej"><h3>Ejemplo resuelto</h3><p style="margin:12px 0 0">${lin(t.ej)}</p><button data-r aria-expanded="false">Ver los pasos</button><div hidden><ol>${t.st.map(s=>`<li>${lin(s)}</li>`).join('')}</ol></div></section>
<div class="ojo"><b>Ojo:</b> ${lin(t.ojo)}</div><h2>Ejercicios</h2>${t.e.map((q,n)=>`<div class="q">${preg(q,n+1)}</div>`).join('')}
<h2>¿Cómo te fue?</h2><div class="row"><button id="b2">Ya lo domino</button><button id="b1">Necesito repasarlo</button></div>${pie(a?['#'+a.id,a.t.n]:null,b?['#'+b.id,b.t.n]:null)}`;
  const pinta=()=>{$('b2').className=est(id)===2?'on':'';$('b1').className=est(id)===1?'on1':'';$('b2').setAttribute('aria-pressed',est(id)===2);$('b1').setAttribute('aria-pressed',est(id)===1)};pinta();
  $('b2').onclick=()=>{poner(id,est(id)===2&&Date.now()-S.temas[id].t<SEM?0:2);pinta()};$('b1').onclick=()=>{poner(id,est(id)===1?0:1);pinta()};
  for(const d of dibujos)d();document.fonts?.ready.then(()=>dibujos.forEach(d=>d()))}
function prueba(i,ex){const c=C[i],res={};$('topn').innerHTML=`<a href="#m${i+1}">${c.n}</a>`;
  V.innerHTML=`<h1>${ex?'Examen':'Diagnóstico'}: ${c.n}</h1><p style="margin-top:14px;font-size:18px">${ex?'Una pregunta por tema, de las más exigentes. Hazlas todas en papel, sin apuntes, y luego califícate. Si solo ves una expresión, haz lo que indica el tema: calcular, simplificar, derivar o integrar.':'Una pregunta por tema. Resuelve en papel, mira la respuesta y califícate. Lo que te salga queda como dominado; lo demás, para estudiar. Si solo ves una expresión, haz lo que indica el tema: calcular, simplificar, derivar o integrar.'}</p>`+c.t.map((t,j)=>`<div class="q" data-j="${j}"><div class="soft small">${t.n}${t.s?' ★':''}</div>${preg(t.e[ex?2:1],j+1)}<div class="row" style="margin-top:14px" hidden><button data-v="2">Me salió</button><button data-v="1">No me salió</button></div></div>`).join('')+`<p id="tot" style="margin-top:26px;font-size:20px" aria-live="polite"></p><a class="btn pri" href="#m${i+1}">Volver al módulo</a>`;
  const tot=()=>{const n=Object.keys(res).length,b=Object.values(res).filter(v=>v===2).length;$('tot').textContent=n?`Llevas ${b} bien de ${n} calificadas (${c.t.length} en total).`+(n===c.t.length?(b/n>=.8?' Buen resultado: puedes seguir al próximo módulo después de repasar los que fallaste.':' Estudia primero los que fallaste: ya quedaron marcados.'):''):''};tot();
  V.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const q=b.closest('.q'),j=+q.dataset.j,v=+b.dataset.v;res[j]=v;poner(`m${i+1}-t${j+1}`,v);q.querySelectorAll('[data-v]').forEach(x=>{x.className=x===b?(v===2?'on':'on1'):'';x.setAttribute('aria-pressed',x===b)});tot()})}
V.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;const r=b.nextElementSibling;r.hidden=!r.hidden;b.setAttribute('aria-expanded',!r.hidden);b.textContent=r.hidden?(b.closest('.ej')?'Ver los pasos':'Ver respuesta'):'Ocultar';const q=r.nextElementSibling;if(q?.classList.contains('row'))q.hidden=false});
function ver(subirse=true){const h=location.hash.slice(1),m=/^m([1-9])(?:-(t(\d+)|diagnostico|examen))?$/.exec(h),i=m?m[1]-1:-1,ok=m&&(!m[3]||C[i].t[m[3]-1]);dibujos=[];
  $('hero').hidden=$('inicio-v').hidden=!!ok;$('top').hidden=$('vwrap').hidden=!ok;
  if(!ok)inicio();else if(m[3])tema(i,m[3]-1);else if(m[2])prueba(i,m[2]==='examen');else modulo(i);
  if(subirse){scrollTo(0,0);if(ok)V.focus({preventScroll:true})}}
addEventListener('hashchange',()=>ver());ver(false);ro.observe(document.body);
}
