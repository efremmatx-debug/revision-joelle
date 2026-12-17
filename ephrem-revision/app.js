(()=>{
const $=(h)=>{const d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild};
const main=document.getElementById('main'),nav=document.getElementById('nav');
let st={done:{},score:{}};
try{st=Object.assign(st,JSON.parse(localStorage.getItem('ephrem-rev')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('ephrem-rev',JSON.stringify(st))}catch(e){}bar()};
function bar(){const n=MODULES.filter(m=>st.done[m.id]).length;document.getElementById('pb').style.width=100*n/MODULES.length+'%';document.getElementById('pt').textContent=n+'/'+MODULES.length+' maîtrisés'}
let timer=null;
const IC={home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
bases:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
arch:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
chef:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M7 14h5M10 18h7"/>',
vlsm:'<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
vlan:'<path d="M12 2 2 7l10 5 10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
dhcp:'<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><path d="M7 7h.01"/>',
ospf:'<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
pat:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
secu:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
vpn:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
svc:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/>',
tls:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
jury:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
glossaire:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
bulb:'<path d="M9 18h6M10 22h4M15.1 14c.2-1 .7-1.7 1.4-2.5A4.7 4.7 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.4 2.5"/>',
chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
term:'<path d="m4 17 6-6-6-6M12 19h8"/>',
help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
table:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
play:'<path d="M6 3l14 9-14 9z"/>',pause:'<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>',
left:'<path d="m15 18-6-6 6-6"/>',right:'<path d="m9 18 6-6-6-6"/>',
ok:'<path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><path d="M22 4 12 14l-3-3"/>',
ko:'<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
parcours:'<path d="M3 6h4l3 12h4l3-12h4"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/>',
examen:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
binaire:'<rect x="3" y="4" width="6" height="16" rx="3"/><path d="M15 4h3v16M15 20h6"/>',
osi:'<path d="M12 2 2 7l10 5 10-5z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
ports:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10v4M10 10v4M14 10v4M18 10v4"/>',
ethernet:'<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-2h14v2"/>',
adresses:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
ios:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="m6 8 3 3-3 3M12 14h5M8 21h8M12 17v4"/>',
reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`;
const hIcon=t=>/mots/i.test(t)?'list':/Comment/.test(t)?'wrench':/Pratique/.test(t)?'term':/Chronom/.test(t)?'timer':/Planning|Ressources|choix|sites|Carte/i.test(t)?'table':/Vérifie|Exercice|Dépannage|Entraîne|Cartes|Simulateur|corriger/.test(t)?'help':'list';


/* ---------- animation réseau ---------- */
/* ---------- dessins façon Packet Tracer ---------- */
const PT={
 kind(k,l,sub){const t=(l+' '+(sub||'')).toLowerCase();
  if(/^(application|transport|réseau|liaison|physique)$/i.test(l))return 'layer';
  if(/^r-|routeur|^r$|2911/.test(t)||/^r-/i.test(l))return 'router';
  if(/^sw|switch/.test(t))return 'switch';
  if(/dns|dhcp|mail|web|serveur|apache|server/.test(t))return 'server';
  if(/fai|internet/.test(t))return 'cloud';
  if(/client|pc|aïcha/.test(t))return 'pc';
  return 'pc'},
 model:{router:'2911',switch:'2960-24TT',server:'Server-PT',pc:'PC-PT',cloud:'Cloud-PT'},
 icon(t){switch(t){
  case 'router':return '<ellipse cx="0" cy="7" rx="22" ry="8" fill="#1d5a9c"/><rect x="-22" y="-5" width="44" height="12" fill="#2467ad"/><ellipse cx="0" cy="-5" rx="22" ry="8" fill="#4d8fd6" stroke="#1d5a9c" stroke-width="1"/><path d="M-12 -5h9M-6 -8l-6 3 6 3M12 -5h-9M6 -8l6 3-6 3M0 -12v4M0 2v-4" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  case 'switch':return '<path d="M-26 -4l8-7h46l-8 7z" fill="#5c9ade"/><rect x="-26" y="-4" width="46" height="14" fill="#2467ad"/><path d="M20 -4l8-7v14l-8 7z" fill="#1d5a9c"/><path d="M-16 1h12M-8 -2l4 3-4 3M10 6h-12M2 3l-4 3 4 3" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  case 'server':return '<rect x="-11" y="-20" width="22" height="38" rx="2" fill="#7f8c99" stroke="#4d5966"/><rect x="-7" y="-15" width="14" height="3" fill="#cfd8e0"/><rect x="-7" y="-9" width="14" height="3" fill="#cfd8e0"/><rect x="-7" y="-3" width="14" height="3" fill="#cfd8e0"/><circle cx="5" cy="11" r="1.8" fill="#4cd964"/>';
  case 'cloud':return '<path d="M-20 10a10 10 0 0 1 2-19 13 13 0 0 1 24-3 9 9 0 0 1 14 9 8 8 0 0 1-2 13z" fill="#e8eef4" stroke="#7f8c99" stroke-width="1.5"/>';
  case 'layer':return '';
  default:return '<rect x="-16" y="-18" width="32" height="22" rx="2" fill="#d5dbe1" stroke="#5e6a75"/><rect x="-13" y="-15" width="26" height="16" fill="#8fc0ea"/><path d="M-3 4h6l2 6h-10z" fill="#9aa4ad"/><rect x="-11" y="10" width="22" height="3" rx="1" fill="#5e6a75"/>'}},
 env:'<g class="env"><rect x="-10" y="-7" width="20" height="14" rx="1.5" fill="#f4c542" stroke="#a07a10"/><path d="M-10 -7l10 8 10-8" fill="none" stroke="#a07a10" stroke-width="1.2"/></g>'
};
function ptLink(A,B,serial){
 const [x1,y1]=A,[x2,y2]=B,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,o=30;
 let s='';
 if(serial){const mx=(x1+x2)/2,my=(y1+y2)/2,px=-uy*7,py=ux*7;
  s+=`<polyline points="${x1},${y1} ${mx-ux*8+px},${my-uy*8+py} ${mx+ux*8-px},${my+uy*8-py} ${x2},${y2}" fill="none" stroke="#d32f2f" stroke-width="2.2"/>`}
 else s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1b1b1b" stroke-width="1.6"/>`;
 const tri=(x,y,a)=>`<path d="M0 -4L4 3H-4z" transform="translate(${x},${y}) rotate(${a})" fill="#22b14c"/>`;
 const ang=Math.atan2(dy,dx)*180/Math.PI+90;
 if(L>80)s+=tri(x1+ux*o,y1+uy*o,ang)+tri(x2-ux*o,y2-uy*o,ang+180);
 return s}

function anim(a){
 const box=$('<div class="card ptcard"></div>');const N=a.nodes,H=a.h||300;
 const kinds={};for(const k in N)kinds[k]=PT.kind(k,N[k][2],N[k][3]);
 let s=`<svg viewBox="0 0 640 ${H}" class="ptsvg"><rect width="640" height="${H}" fill="#fff"/>`;
 a.links.forEach(([x,y])=>{const ser=kinds[x]==='router'&&kinds[y]==='router'&&!/FAI/.test(N[x][2]+N[y][2]);
  if(kinds[x]==='layer'||kinds[y]==='layer')s+=`<line x1="${N[x][0]}" y1="${N[x][1]}" x2="${N[y][0]}" y2="${N[y][1]}" stroke="#b9c3cc" stroke-width="2"/>`;
  else s+=ptLink(N[x],N[y],ser)});
 for(const k in N){const [x,y,l,sub]=N[k],t=kinds[k];
  if(t==='layer')s+=`<g class="n" data-k="${k}"><rect class="halo" x="${x-56}" y="${y-22}" width="112" height="44" rx="8"/><rect x="${x-50}" y="${y-17}" width="100" height="34" rx="6" fill="#eef3f8" stroke="#6b7b8a"/><text x="${x}" y="${y-1}" class="ptn">${l}</text><text x="${x}" y="${y+12}" class="pts">${sub||''}</text></g>`;
  else s+=`<g class="n" data-k="${k}"><circle class="halo" cx="${x}" cy="${y-4}" r="30"/><g transform="translate(${x},${y-6})">${PT.icon(t)}</g><text x="${x}" y="${y+28}" class="pts">${PT.model[t]}</text><text x="${x}" y="${y+40}" class="ptn">${l}</text>${sub?`<text x="${x}" y="${y+52}" class="pts">${sub}</text>`:''}</g>`}
 s+=`<g class="pk">${PT.env}</g></svg>`;
 box.innerHTML=s+`<div class="cap" aria-live="polite"></div><div class="hdr"></div><p><button data-a="p" aria-label="Étape précédente">${ic('left')}</button> <button class="go" data-a="l">${ic('play')} Lancer</button> <button data-a="n" aria-label="Étape suivante">${ic('right')}</button> <span class="mut"></span><span class="pttag">Mode Simulation</span></p>`;
 const pk=box.querySelector('.pk'),cap=box.querySelector('.cap'),hdr=box.querySelector('.hdr'),ct=box.querySelector('p span'),play=box.querySelector('[data-a=l]');
 let i=0,t=null;
 const move=(k)=>pk.style.transform=`translate(${N[k][0]+(kinds[k]==='layer'?62:24)}px,${N[k][1]-(kinds[k]==='layer'?0:30)}px)`;
 function show(j,animate){
  i=(j+a.steps.length)%a.steps.length;const [f,to,c,h]=a.steps[i];
  cap.textContent=c;hdr.textContent=h||'';ct.textContent=`étape ${i+1}/${a.steps.length}`;
  box.querySelectorAll('.n').forEach(g=>g.classList.toggle('hi',g.dataset.k===f||g.dataset.k===to));
  if(animate){pk.style.transition='none';move(f);pk.getBoundingClientRect();pk.style.transition='';}
  move(to);
 }
 const stop=()=>{clearInterval(t);t=null;play.innerHTML=ic('play')+' Lancer'};
 box.onclick=e=>{const k=e.target.closest('[data-a]')?.dataset.a;if(!k)return;
  if(k==='l'){if(t)return stop();play.innerHTML=ic('pause')+' Pause';show(0,true);t=timer=setInterval(()=>{if(i===a.steps.length-1)return stop();show(i+1,true)},2600);return}
  stop();show(i+(k==='n'?1:-1),true)};
 show(0,false);
 if(a.steps.length>=3){const ex=$(`<div class="anex"><button>${ic('help')} S’exercer sur ce schéma</button><div></div></div>`);
  ex.firstChild.onclick=()=>{const S=a.steps;const qs=S.map((st,k)=>{const others=S.map((x,j)=>[x,j]).filter(([x,j])=>j!==k&&x[2]!==st[2]).sort(()=>Math.random()-.5).slice(0,2);
    return [`Étape ${k+1}${st[3]?' — on voit : « '+st[3]+' »':''}. Que se passe-t-il ?`,[st[2]].concat(others.map(o=>o[0][2])),`C’est l’étape ${k+1} : ${st[2]}`,others.map(([o,j])=>`Ça, c’est l’étape ${j+1}${o[3]?' (« '+o[3]+' »)':''}, pas la ${k+1}.`)]}).sort(()=>Math.random()-.5).slice(0,5);
   ex.lastChild.innerHTML='';ex.lastChild.appendChild(quiz('anim',qs));ex.firstChild.remove()};
  box.appendChild(ex)}
 return box;
}

/* ---------- QCM : liste ou chrono, avec « pourquoi pas les autres » ---------- */
const DUR=[[0,'Sans chrono'],[15,'15 s'],[30,'30 s'],[60,'1 min'],[120,'2 min'],[180,'3 min'],[300,'5 min']];
const durSel=(def=120)=>`<select class="dur" aria-label="Durée">${DUR.map(([v,l])=>`<option value="${v}"${v===def?' selected':''}>${l}</option>`).join('')}</select>`;
const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
function countdown(el,secs,onEnd){let left=secs,t=null;const bar=el.querySelector('.tbar i'),lab=el.querySelector('.tlab');
 const draw=()=>{if(!secs){lab.textContent='';bar.style.width='0';return}lab.textContent=fmt(left);bar.style.width=(100*left/secs)+'%';el.classList.toggle('late',left<=10)};
 draw();if(secs)t=setInterval(()=>{left--;draw();if(left<=0){clearInterval(t);onEnd&&onEnd()}},1000);timers.push(()=>clearInterval(t));return ()=>clearInterval(t)}
let timers=[];
function reveal(c,q,chosen,timeout){
 const [,opts,why,nots]=q;c.dataset.d=1;
 c.querySelectorAll('.opt').forEach(b=>{const k=+b.dataset.k;b.disabled=true;if(k===0)b.classList.add('ok');else if(k===chosen)b.classList.add('ko')});
 const right=chosen===0;
 let h=`<div class="why ${right?'good':'bad'}"><b>${ic(right?'ok':'ko')} ${timeout?'Temps écoulé.':right?'Bonne réponse.':'Mauvaise réponse.'}</b> La bonne réponse est « ${esc(opts[0])} ».<div class="because">${ic('bulb')}<span><b>Pourquoi :</b> ${esc(why)}</span></div>`;
 const others=opts.slice(1).map((o,k)=>[o,(nots||[])[k]]).filter(x=>x[1]);
 if(others.length)h+=`<div class="nots"><b>Pourquoi pas les autres :</b><ul>${others.map(([o,r])=>`<li${opts.indexOf(o)===chosen?' class="picked"':''}><b>« ${esc(o)} »</b> — ${esc(r)}</li>`).join('')}</ul></div>`;
 c.querySelector('.fb').innerHTML=h+'</div>';return right}
const esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
function qcard(q,n,onDone){
 const c=$(`<div class="card qc"><b>${n}. ${esc(q[0])}</b><div class="opts"></div><div class="fb"></div></div>`);
 q[1].map((o,k)=>[o,k]).sort(()=>Math.random()-.5).forEach(([o,k])=>{const b=document.createElement('button');b.className='opt';b.textContent=o;b.dataset.k=k;b.onclick=()=>{if(c.dataset.d)return;onDone(reveal(c,q,k,false),c)};c.querySelector('.opts').appendChild(b)});
 return c}
function quiz(id,qs){
 const box=$(`<div class="quiz"><div class="qbar"><span class="mut">${qs.length} questions</span><span class="grow"></span><label class="mut">Chrono par question ${durSel(120)}</label><button class="go qchrono">${ic('timer')} Mode chrono</button><button class="qlist">${ic('list')} Tout afficher</button></div><div class="qbody"></div><p class="qres"></p></div>`);
 const body=box.querySelector('.qbody'),res=box.querySelector('.qres'),sel=box.querySelector('.dur');
 const done=(good,total)=>{if(id!=='anim'){st.score[id]=good+'/'+total;save()}res.innerHTML=`<b>Score : ${good}/${total}</b> ${good/total>=.8?'— excellent.':good/total>=.6?'— encore un effort.':'— revois le cours et recommence.'}`};
 const list=()=>{timers.forEach(f=>f());body.innerHTML='';res.textContent='';let good=0,seen=0;qs.forEach((q,n)=>body.appendChild(qcard(q,n+1,ok=>{seen++;if(ok)good++;if(seen===qs.length)done(good,qs.length)})))};
 const chrono=()=>{timers.forEach(f=>f());res.textContent='';const order=qs.slice().sort(()=>Math.random()-.5);let i=0,good=0;const secs=+sel.value;
  const next=()=>{body.innerHTML='';if(i>=order.length){done(good,order.length);body.innerHTML=`<div class="card">Série terminée. <button class="go again">${ic('reset')} Recommencer</button></div>`;body.querySelector('.again').onclick=chrono;return}
   const wrap=$(`<div class="timed"><div class="tline"><span class="mut">Question ${i+1}/${order.length}</span><span class="tlab"></span></div><div class="tbar"><i></i></div></div>`);
   let stop;const c=qcard(order[i],i+1,ok=>{stop&&stop();if(ok)good++;nb.hidden=false});
   const nb=$(`<button class="go" hidden>Question suivante ${ic('right')}</button>`);nb.onclick=()=>{i++;next()};
   wrap.append(c,nb);body.appendChild(wrap);stop=countdown(wrap,secs,()=>{if(!c.dataset.d){reveal(c,order[i],-1,true);nb.hidden=false}})};
  next()};
 box.querySelector('.qchrono').onclick=chrono;box.querySelector('.qlist').onclick=list;list();return box;
}

function oral(items,opts={}){
 const box=$(`<div class="oral"><div class="qbar"><span class="mut">${items.length} questions</span><span class="grow"></span>${opts.scope?`<select class="scope"><option value="all">Toutes</option><option value="tech">Techniques</option><option value="chef">Ta partie (chef de projet)</option></select>`:''}<label class="mut">Temps de réponse ${durSel(120)}</label><button class="go start">${ic('play')} Commencer</button></div><div class="obody"><p class="mut">Choisis la durée, puis lance. Réponds à voix haute (ou écris), puis compare avec la réponse attendue.</p></div></div>`);
 const body=box.querySelector('.obody'),sel=box.querySelector('.dur');
 box.querySelector('.start').onclick=()=>{timers.forEach(f=>f());let pool=items.slice();const sc=box.querySelector('.scope')?.value;if(sc&&sc!=='all')pool=pool.filter(x=>x[4]===sc);
  let queue=pool.sort(()=>Math.random()-.5),i=0,ok=0,part=0,ko=0;const secs=+sel.value;
  const next=()=>{body.innerHTML='';if(!queue.length){body.innerHTML=`<div class="card"><b>Série terminée.</b> Maîtrisées : ${ok} · Partielles : ${part} · À revoir : ${ko}</div>`;return}
   const it=queue.shift();i++;const jury=Array.isArray(it[1]);
   const w=$(`<div class="timed"><div class="tline"><span class="mut">Question ${i} · ${queue.length} restante(s)</span><span class="tlab"></span></div><div class="tbar"><i></i></div><div class="card oq"><h3></h3><textarea rows="3" placeholder="Ta réponse (facultatif)"></textarea><p><button class="go show">${ic('eye')} Voir la réponse attendue</button></p><div class="ans"></div></div></div>`);
   w.querySelector('h3').textContent=it[0];body.appendChild(w);
   const showAns=timeout=>{stop();const a=w.querySelector('.ans');w.querySelector('.show').hidden=true;
    let h=`<div class="why good">${timeout?'<b>Temps écoulé.</b> ':''}<div class="because">${ic('bulb')}<span><b>${jury?'Éléments attendus :':'Réponse attendue :'}</b> ${jury?'<ul>'+it[1].map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>':esc(it[1])}</span></div></div>`;
    if(jury)h+=`<div class="relance"><b>${ic('jury')} Relance du jury :</b> ${esc(it[2])}<p><button class="rel">Voir la réponse à la relance</button></p><div class="ra"></div></div>`;
    h+=`<p class="grade"><span class="mut">Ton auto-évaluation :</span> <button data-g="ok">${ic('ok')} Je savais</button> <button data-g="part">À moitié</button> <button data-g="ko">${ic('ko')} À revoir</button></p>`;
    a.innerHTML=h;a.querySelector('.rel')?.addEventListener('click',e=>{e.target.parentNode.nextSibling.textContent=it[3];e.target.remove()});
    a.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const g=b.dataset.g;if(g==='ok')ok++;else if(g==='part')part++;else{ko++;queue.push(it)}next()})};
   const stop=countdown(w,secs,()=>showAns(true));w.querySelector('.show').onclick=()=>showAns(false)};
  next()};
 return box}

/* ---------- pratique : taper la commande ---------- */
function cli(list){
 const box=$('<div class="card"></div>');
 list.forEach(([task,re,sol])=>{
  const r=$(`<div style="margin-bottom:12px"><div>${task}</div><input style="width:min(420px,100%);font-family:monospace" placeholder="tape la commande"> <button>Vérifier</button> <button>Solution</button> <span></span></div>`);
  const inp=r.querySelector('input'),[v,s]=r.querySelectorAll('button'),out=r.querySelector('span');
  const check=()=>{const ok=new RegExp('^'+re+'$','i').test(inp.value.trim().replace(/\s+/g,' '));out.className=ok?'ok-t':'ko-t';out.innerHTML=ok?ic('ok')+' Correct':ic('ko')+' Essaie encore'};
  v.onclick=check;inp.onkeydown=e=>{if(e.key==='Enter')check()};s.onclick=()=>{out.className='mut';out.textContent=sol};
  box.appendChild(r)});
 return box;
}

/* ---------- outils spéciaux ---------- */
const ip2n=s=>s.split('.').reduce((a,b)=>a*256+ +b,0);
const WIDGETS={
 blocks(){
  const L=[['Douala',128,'10.20.0.0/25','#0f7b6c'],['Yaoundé',128,'10.20.0.128/25','#1c7ed6'],['Bafoussam',64,'10.20.1.0/26','#d9480f'],['Garoua',32,'10.20.1.64/27','#9c36b5'],['Serveurs',32,'10.20.1.96/27','#5c7cfa'],['Liens+gestion+DMZ',64,'.132 à .191','#666']];
  const b=$('<div class="card"><p class="mut">Le bloc est découpé du plus grand au plus petit. Touche un bloc.</p><div class="blocks"></div><p></p></div>');
  const bl=b.querySelector('.blocks'),out=b.lastChild;
  L.forEach(([n,s,net,c],k)=>{const d=$(`<div style="flex:0 1 0;background:${c}">${n}</div>`);d.onclick=()=>out.textContent=`${n} : ${net} — ${s} adresses`+(k<5?`, dont ${s-2} utilisables (réseau et diffusion retirés).`:'.');bl.appendChild(d);setTimeout(()=>{d.style.transition='flex-grow 1s';d.style.flexGrow=s},150+k*350)});
  return b},
 vlsmgen(){
  const b=$('<div class="card"><b></b><p>Préfixe : /<input size="3" inputmode="numeric"> &nbsp; Adresses utilisables : <input size="5" inputmode="numeric"></p><button class="go">Vérifier</button> <button>Autre exercice</button><p></p></div>');
  const q=b.querySelector('b'),[p,u]=b.querySelectorAll('input'),[v,n]=b.querySelectorAll('button'),out=b.lastChild;let H,need,h;
  const gen=()=>{H=3+Math.floor(Math.random()*240);need=Math.ceil(H*1.25);h=2;while(2**h-2<need)h++;q.textContent=`Un LAN a ${H} utilisateurs, avec 25 % de marge. Quel masque ?`;p.value=u.value='';out.textContent=''};
  v.onclick=()=>{const ok=+p.value===32-h&&+u.value===2**h-2;out.className=ok?'ok-t':'ko-t';out.textContent=(ok?'Correct. ':'Faux. ')+`${H} × 1,25 → ${need}. 2^${h} − 2 = ${2**h-2} ≥ ${need}, donc /${32-h}.`};
  n.onclick=gen;gen();return b},
 acl(){
  const SRC={'Douala (10.20.0.2)':['101','10.20.0.2','10.20.0.0',127],'Bafoussam (10.20.1.2)':['102','10.20.1.2','10.20.1.0',63],'Garoua (10.20.1.66)':['103','10.20.1.66','10.20.1.64',31]};
  const DST={'DNS 10.20.1.98':'10.20.1.98','DHCP 10.20.1.99':'10.20.1.99','MAIL 10.20.1.100':'10.20.1.100','WEB-DMZ 10.20.1.146':'10.20.1.146','PC du siège 10.20.0.130':'10.20.0.130','Passerelle serveurs 10.20.1.97':'10.20.1.97','PC Douala 10.20.0.3':'10.20.0.3','PC Bafoussam 10.20.1.3':'10.20.1.3','PC Garoua 10.20.1.67':'10.20.1.67','Web public 198.51.100.2':'198.51.100.2'};
  const SVC={'HTTPS (tcp 443)':['tcp',443],'HTTP (tcp 80)':['tcp',80],'DNS (udp 53)':['udp',53],'SMTP (tcp 25)':['tcp',25],'POP3 (tcp 110)':['tcp',110],'Ping (icmp echo)':['icmp',0],'Telnet (tcp 23)':['tcp',23]};
  const b=$('<div class="card"><p><select></select> → <select></select> <select></select> <button class="go">Envoyer le paquet</button></p><pre></pre></div>');
  const sel=b.querySelectorAll('select');[SRC,DST,SVC].forEach((o,k)=>Object.keys(o).forEach(x=>sel[k].add(new Option(x))));
  b.querySelector('button').onclick=()=>{
   const [num,sip,net,w]=SRC[sel[0].value],d=DST[sel[1].value],[pr,port]=SVC[sel[2].value];
   const inNet=(ip,n,wc)=>ip2n(ip)>=ip2n(n)&&ip2n(ip)<=ip2n(n)+wc;
   const me=`${net} 0.0.0.${w}`,R=[];
   const add=(txt,m)=>R.push([txt,m]);
   [['udp',53,'10.20.1.98'],['tcp',53,'10.20.1.98'],['udp',67,'10.20.1.99'],['tcp',443,'10.20.1.146'],['tcp',25,'10.20.1.100'],['tcp',110,'10.20.1.100']].forEach(([p,n,h])=>add(`permit ${p} ${me} host ${h} eq ${n}`,pr===p&&port===n&&d===h));
   if(num==='101')add(`permit icmp ${me} host 10.20.1.97 echo`,pr==='icmp'&&d==='10.20.1.97');
   if(num==='102')add(`permit icmp ${me} 10.20.1.64 0.0.0.31`,pr==='icmp'&&inNet(d,'10.20.1.64',31));
   if(num==='103')add(`permit icmp ${me} 10.20.1.0 0.0.0.63`,pr==='icmp'&&inNet(d,'10.20.1.0',63));
   add('deny ip any 10.20.0.0 0.0.255.255',inNet(d,'10.20.0.0',65535));
   add(`permit ip ${me} any`,true);
   const out=b.querySelector('pre');
   if(inNet(d,net,w)){out.textContent='Même LAN : le paquet ne traverse pas le routeur du siège, cette ACL ne le voit pas.';return}
   const hit=R.findIndex(r=>r[1]);
   out.textContent=`ACL ${num} (entrée sur R-YDE), source ${sip}\n\n`+R.slice(0,hit+1).map((r,k)=>(k===hit?'>> ':'   ')+r[0]).join('\n')+`\n\nVERDICT : ${R[hit][0].startsWith('permit')?'AUTORISÉ':'REFUSÉ'}\n(La première règle qui correspond gagne.)`};
  return b},
 gantt(){
  const row=(n,d,r)=>`<div>${n}</div>`+[1,2,3,4].map(k=>`<div${k===d?` class="b${r?' r':''}"`:''}></div>`).join('');
  const head='<div></div><div>J1 · 14/12</div><div>J2 · 15/12</div><div>J3 · 16/12</div><div>J4 · 17/12</div>';
  return $(`<div class="card scroll"><b>Prévisionnel</b><div class="gantt">${head}${row('Architecture et VLSM',1)}${row('OSPF, VLAN, DHCP',2)}${row('Sécurité et services',3)}${row('Recette et restitution',4)}</div><br><b>Réel (relevé du 15/12)</b><div class="gantt">${head}${row('Maquette et routage',1,1)}${row('Services simulés',1,1)}${row('Comparaison au sujet, plan cible',2,1)}${row('Migration Cisco, essais IPsec',2,1)}${row('Rapport, recette, soutenance',2,1)}${row('Ubuntu, HTTPS, captures',2,1)}</div></div>`)},
 cards(){
  const b=$('<div class="card"><p class="mut"></p><h3></h3><p></p><button class="go">Voir la réponse</button> <button>Question suivante</button></div>');
  const m=b.querySelector('.mut'),q=b.querySelector('h3'),a=q.nextSibling,[see,nx]=b.querySelectorAll('button');
  const order=JURY.map((_,i)=>i).sort(()=>Math.random()-.5);let i=0;
  const show=()=>{const [x]=JURY[order[i]];m.textContent=`Question ${i+1}/${order.length} — réponds à voix haute d’abord`;q.textContent=x;a.textContent=''};
  see.onclick=()=>a.textContent=JURY[order[i]][1];nx.onclick=()=>{i=(i+1)%order.length;show()};show();return b},
 gloss(){
  const all=[];MODULES.forEach(m=>(EXTRA[m.id]?.defs||[]).forEach(([t,d])=>all.push([t,d,m.n])));all.sort((a,b)=>a[0].localeCompare(b[0],'fr'));
  const b=$('<div><input placeholder="Rechercher un mot…" style="width:100%"><p class="mut"></p><div class="defs"></div></div>');const [i,c,g]=b.children;
  const draw=()=>{const q=i.value.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');g.innerHTML='';let n=0;all.forEach(([t,d,m])=>{if(q&&!(t+' '+d).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').includes(q))return;n++;const e=$('<div class="card"><b></b> <span class="mut"></span><div></div></div>');e.children[0].textContent=t;e.children[1].textContent='· '+m;e.children[2].textContent=d;g.appendChild(e)});c.textContent=n+' mot(s)'};
  i.oninput=draw;draw();return b},

 samenet(){const b=$('<div class="card gen"><b></b><p><button class="go">Même réseau</button> <button>Réseaux différents</button> <button class="nx">Autre</button></p><p class="r"></p></div>');
  const q=b.querySelector('b'),[y,n,nx]=b.querySelectorAll('button'),r=b.querySelector('.r');let A,B,P,same;
  const rnd=k=>Math.floor(Math.random()*k);
  const gen=()=>{P=24+rnd(7);const sz=2**(32-P),base=rnd(256/sz|0||1)*sz;A=base+1+rnd(sz-2);B=rnd(2)?base+1+rnd(sz-2):(A+sz)%256;same=Math.floor(A/sz)===Math.floor(B/sz);q.textContent=`10.20.1.${A} et 10.20.1.${B}, préfixe /${P} : même réseau ?`;r.textContent=''};
  const ans=v=>{const sz=2**(32-P),ok=v===same;r.className='r '+(ok?'ok-t':'ko-t');r.textContent=`${ok?'Correct.':'Faux.'} Blocs de ${sz} : .${A} est dans .${Math.floor(A/sz)*sz} – .${Math.floor(A/sz)*sz+sz-1}, .${B} dans .${Math.floor(B/sz)*sz} – .${Math.floor(B/sz)*sz+sz-1}.`};
  y.onclick=()=>ans(true);n.onclick=()=>ans(false);nx.onclick=gen;gen();return b},
 netcalc(){const b=$('<div class="card gen"><b></b><p>Adresse réseau : 10.20.1.<input size="4" inputmode="numeric"> &nbsp; Diffusion : 10.20.1.<input size="4" inputmode="numeric"> &nbsp; Utilisables : <input size="4" inputmode="numeric"></p><p><button class="go">Vérifier</button> <button>Autre</button></p><p class="r"></p></div>');
  const q=b.querySelector('b'),ins=b.querySelectorAll('input'),[v,n]=b.querySelectorAll('button'),r=b.querySelector('.r');let A,P;
  const gen=()=>{P=25+Math.floor(Math.random()*6);A=Math.floor(Math.random()*254)+1;q.textContent=`Un hôte a l’adresse 10.20.1.${A}/${P}. Trouve le réseau, la diffusion et le nombre d’adresses utilisables.`;ins.forEach(i=>i.value='');r.textContent=''};
  v.onclick=()=>{const sz=2**(32-P),net=Math.floor(A/sz)*sz,bc=net+sz-1,ok=+ins[0].value===net&&+ins[1].value===bc&&+ins[2].value===sz-2;r.className='r '+(ok?'ok-t':'ko-t');r.textContent=`${ok?'Correct.':'Faux.'} /${P} → blocs de ${sz}. ${A} ÷ ${sz} → bloc qui commence à .${net}. Diffusion .${bc}. Utilisables ${sz}−2 = ${sz-2}.`};
  n.onclick=gen;gen();return b},
 wildcard(){const b=$('<div class="card gen"><b></b><p><input size="16" placeholder="0.0.0.0"> <button class="go">Vérifier</button> <button>Autre</button></p><p class="r"></p></div>');
  const q=b.querySelector('b'),i=b.querySelector('input'),[v,n]=b.querySelectorAll('button'),r=b.querySelector('.r');let P,m,w;
  const gen=()=>{P=[8,16,24,25,26,27,28,29,30][Math.floor(Math.random()*9)];m=[0,1,2,3].map(k=>{const bits=Math.max(0,Math.min(8,P-8*k));return 256-2**(8-bits)});w=m.map(x=>255-x);q.textContent=`Masque inverse (wildcard) du préfixe /${P} (${m.join('.')}) ?`;i.value='';r.textContent=''};
  v.onclick=()=>{const ok=i.value.trim()===w.join('.');r.className='r '+(ok?'ok-t':'ko-t');r.textContent=`${ok?'Correct.':'Faux.'} 255.255.255.255 − ${m.join('.')} = ${w.join('.')}`};
  i.onkeydown=e=>{if(e.key==='Enter')v.click()};n.onclick=gen;gen();return b},
 ports(){const L=[['HTTP','TCP 80'],['HTTPS','TCP 443'],['DNS','UDP 53'],['SMTP','TCP 25'],['POP3','TCP 110'],['SSH','TCP 22'],['Telnet','TCP 23'],['DHCP (serveur)','UDP 67'],['IKE / ISAKMP','UDP 500'],['ESP','IP protocole 50'],['OSPF','IP protocole 89']];
  const b=$('<div class="card gen"><b></b><div class="opts"></div><p class="r"></p><button>Autre</button></div>');const q=b.querySelector('b'),o=b.querySelector('.opts'),r=b.querySelector('.r');
  const gen=()=>{const k=Math.floor(Math.random()*L.length),[s,p]=L[k];q.textContent=`Quel port ou protocole pour ${s} ?`;r.textContent='';o.innerHTML='';const c=[p,...L.filter(x=>x[1]!==p).sort(()=>Math.random()-.5).slice(0,3).map(x=>x[1])].sort(()=>Math.random()-.5);
   c.forEach(x=>{const bt=document.createElement('button');bt.className='opt';bt.textContent=x;bt.onclick=()=>{const ok=x===p;r.className='r '+(ok?'ok-t':'ko-t');r.textContent=ok?`Correct : ${s} = ${p}.`:`Faux : ${s} = ${p}. « ${x} » correspond à ${L.filter(z=>z[1]===x).map(z=>z[0]).join(', ')}.`};o.appendChild(bt)})};
  b.lastChild.onclick=gen;gen();return b},
 vlanq(){const P=[['Fa0/1','10','Utilisateurs'],['Fa0/2','10','Utilisateurs'],['Fa0/3','20','Serveurs'],['Fa0/4','20','Serveurs'],['Fa0/5','20','Serveurs'],['Fa0/6','30','DMZ'],['Fa0/24','99','Gestion']];
  const b=$('<div class="card gen"><b></b><p><button>10</button> <button>20</button> <button>30</button> <button>99</button></p><p class="r"></p><button class="nx">Autre</button></div>');const q=b.querySelector('b'),r=b.querySelector('.r');let k;
  const gen=()=>{k=P[Math.floor(Math.random()*P.length)];q.textContent=`Sur SW-YDE, dans quel VLAN est le port ${k[0]} ?`;r.textContent=''};
  b.querySelectorAll('p button').forEach(x=>x.onclick=()=>{const ok=x.textContent===k[1];r.className='r '+(ok?'ok-t':'ko-t');r.textContent=`${ok?'Correct.':'Faux.'} ${k[0]} → VLAN ${k[1]} (${k[2]}).`});b.querySelector('.nx').onclick=gen;gen();return b},
 aclq(){const S=[['Douala','10.20.0.0',127,'101'],['Bafoussam','10.20.1.0',63,'102'],['Garoua','10.20.1.64',31,'103']];
  const D=[['DNS 10.20.1.98','10.20.1.98'],['DHCP 10.20.1.99','10.20.1.99'],['MAIL 10.20.1.100','10.20.1.100'],['WEB-DMZ 10.20.1.146','10.20.1.146'],['PC du siège 10.20.0.130','10.20.0.130'],['Passerelle serveurs 10.20.1.97','10.20.1.97'],['PC Bafoussam 10.20.1.3','10.20.1.3'],['PC Garoua 10.20.1.67','10.20.1.67'],['Web public 198.51.100.2','198.51.100.2']];
  const V=[['HTTPS','tcp',443],['HTTP','tcp',80],['DNS','udp',53],['SMTP','tcp',25],['POP3','tcp',110],['ping','icmp',0],['Telnet','tcp',23]];
  const inN=(ip,n,w)=>ip2n(ip)>=ip2n(n)&&ip2n(ip)<=ip2n(n)+w;
  const decide=(s,d,v)=>{const [,net,w,num]=s,[,pr,po]=v,R=[];
   [['udp',53,'10.20.1.98'],['tcp',53,'10.20.1.98'],['udp',67,'10.20.1.99'],['tcp',443,'10.20.1.146'],['tcp',25,'10.20.1.100'],['tcp',110,'10.20.1.100']].forEach(([p,n,h])=>R.push([`permit ${p} … host ${h} eq ${n}`,pr===p&&po===n&&d===h,1]));
   if(num==='101')R.push(['permit icmp … host 10.20.1.97 echo',pr==='icmp'&&d==='10.20.1.97',1]);
   if(num==='102')R.push(['permit icmp … 10.20.1.64 0.0.0.31',pr==='icmp'&&inN(d,'10.20.1.64',31),1]);
   if(num==='103')R.push(['permit icmp … 10.20.1.0 0.0.0.63',pr==='icmp'&&inN(d,'10.20.1.0',63),1]);
   R.push(['deny ip any 10.20.0.0 0.0.255.255',inN(d,'10.20.0.0',65535),0]);R.push(['permit ip … any',true,1]);return R.find(x=>x[1])};
  const b=$('<div class="card gen"><b></b><p><button class="go">Autorisé</button> <button>Refusé</button> <button class="nx">Autre</button></p><p class="r"></p></div>');
  const q=b.querySelector('b'),[ok,ko,nx]=b.querySelectorAll('button'),r=b.querySelector('.r');let s,d,v,res;
  const gen=()=>{do{s=S[Math.floor(Math.random()*3)];d=D[Math.floor(Math.random()*D.length)];v=V[Math.floor(Math.random()*V.length)]}while(inN(d[1],s[1],s[2]));res=decide(s,d[1],v);q.textContent=`Un PC de ${s[0]} envoie ${v[0]} vers ${d[0]}. Passe-t-il l’ACL ${s[3]} de R-YDE ?`;r.textContent=''};
  const ans=a=>{const good=a===!!res[2];r.className='r '+(good?'ok-t':'ko-t');r.textContent=`${good?'Correct.':'Faux.'} Première règle qui correspond : « ${res[0]} » → ${res[2]?'AUTORISÉ':'REFUSÉ'}.`};
  ok.onclick=()=>ans(true);ko.onclick=()=>ans(false);nx.onclick=gen;gen();return b},
 examen(){const all=[];MODULES.forEach(m=>m.blocks.forEach(([k,v])=>{if(k==='quiz')v.forEach(x=>all.push(x))}));
  const b=$('<div></div>');const go=()=>{b.innerHTML='';const pick=all.slice().sort(()=>Math.random()-.5).slice(0,20);b.appendChild(quiz('examen',pick));const r=$(`<p><button class="go">${ic('reset')} Nouvel examen</button></p>`);r.firstChild.onclick=go;b.appendChild(r)};go();
  const w=$('<div></div>');w.append($(`<p class="mut">${all.length} questions dans la banque.</p>`),b);return w},

 binconv(){const b=$('<div class="card gen"><b>Allume les bits pour former un nombre</b><div class="bits"></div><p class="r"></p></div>');const w=[128,64,32,16,8,4,2,1],st=[0,1,0,0,0,0,1,0];const bx=b.querySelector('.bits'),r=b.querySelector('.r');
  const draw=()=>{bx.innerHTML='';w.forEach((v,k)=>{const t=document.createElement('button');t.className='bit'+(st[k]?' on':'');t.innerHTML=`<span>${st[k]}</span><small>${v}</small>`;t.onclick=()=>{st[k]^=1;draw()};bx.appendChild(t)});const n=st.reduce((a,x,k)=>a+x*w[k],0);r.textContent=`${st.join('')} = ${w.filter((v,k)=>st[k]).join(' + ')||'0'} = ${n}`};draw();return b},
 binq(){const b=$('<div class="card gen"><b></b><p><input size="12" style="font-family:monospace"> <button class="go">Vérifier</button> <button>Autre</button></p><p class="r"></p></div>');const q=b.querySelector('b'),i=b.querySelector('input'),[v,n]=b.querySelectorAll('button'),r=b.querySelector('.r');let x,mode;
  const bin=k=>k.toString(2).padStart(8,'0');const gen=()=>{x=Math.floor(Math.random()*256);mode=Math.random()<.5;q.textContent=mode?`Écris ${x} en binaire (8 bits)`:`Que vaut ${bin(x)} en décimal ?`;i.value='';r.textContent=''};
  v.onclick=()=>{const a=i.value.trim().replace(/\s/g,''),ok=mode?a.padStart(8,'0')===bin(x)&&/^[01]{1,8}$/.test(a):+a===x;const det=[128,64,32,16,8,4,2,1].filter((w,k)=>bin(x)[k]==='1');r.className='r '+(ok?'ok-t':'ko-t');r.textContent=`${ok?'Correct.':'Faux.'} ${x} = ${bin(x)} = ${det.join(' + ')||'0'}`};
  i.onkeydown=e=>{if(e.key==='Enter')v.click()};n.onclick=gen;gen();return b},
 maskq(){const b=$('<div class="card gen"><b></b><p><input size="16"> <button class="go">Vérifier</button> <button>Autre</button></p><p class="r"></p></div>');const q=b.querySelector('b'),i=b.querySelector('input'),[v,n]=b.querySelectorAll('button'),r=b.querySelector('.r');let P,m,mode;
  const gen=()=>{P=16+Math.floor(Math.random()*15);m=[0,1,2,3].map(k=>256-2**(8-Math.max(0,Math.min(8,P-8*k)))).join('.');mode=Math.random()<.5;q.textContent=mode?`Écris le masque du préfixe /${P}`:`Quel préfixe pour le masque ${m} ? (ex. 27)`;i.value='';r.textContent=''};
  v.onclick=()=>{const a=i.value.trim().replace('/',''),ok=mode?a===m:+a===P;r.className='r '+(ok?'ok-t':'ko-t');r.textContent=`${ok?'Correct.':'Faux.'} /${P} = ${m} ; utilisables : ${P>=31?'cas particulier':2**(32-P)-2}`};
  i.onkeydown=e=>{if(e.key==='Enter')v.click()};n.onclick=gen;gen();return b},
 addrq(){const L=[['10.20.1.66','Privée'],['172.20.5.1','Privée'],['192.168.1.10','Privée'],['172.32.0.1','Publique'],['8.8.8.8','Publique'],['41.243.10.5','Publique'],['127.0.0.1','Bouclage'],['169.254.7.20','APIPA (échec DHCP)'],['224.0.0.5','Multicast'],['203.0.113.1','Documentation'],['198.51.100.2','Documentation'],['255.255.255.255','Diffusion limitée'],['10.20.0.127','Privée']];
  const T=['Privée','Publique','Bouclage','APIPA (échec DHCP)','Multicast','Documentation','Diffusion limitée'];
  const b=$('<div class="card gen"><b></b><div class="opts"></div><p class="r"></p><button>Autre</button></div>');const q=b.querySelector('b'),o=b.querySelector('.opts'),r=b.querySelector('.r');
  const gen=()=>{const [a,t]=L[Math.floor(Math.random()*L.length)];q.textContent=`Quel type d’adresse : ${a} ?`;r.textContent='';o.innerHTML='';T.forEach(x=>{const bt=document.createElement('button');bt.className='opt';bt.textContent=x;bt.onclick=()=>{const ok=x===t;r.className='r '+(ok?'ok-t':'ko-t');r.textContent=(ok?'Correct. ':`Faux : ${a} est ${t.toLowerCase()}. `)+({'Privée':'Plages 10/8, 172.16/12, 192.168/16.','Publique':'Hors des plages privées et réservées.','Bouclage':'127.0.0.0/8 = la machine elle-même.','APIPA (échec DHCP)':'169.254.0.0/16, sans réponse DHCP.','Multicast':'224 à 239 : un groupe (OSPF 224.0.0.5).','Documentation':'192.0.2/24, 198.51.100/24, 203.0.113/24.','Diffusion limitée':'255.255.255.255 : tout le réseau local.'}[t])};o.appendChild(bt)})};
  b.lastChild.onclick=gen;gen();return b},
 topo(){
  const D={
   fai:[400,40,'R-FAI','router','Routeur du FAI simulé.',['g0/0  203.0.113.2/30  (vers R-YDE)','g0/1  198.51.100.1/29 (serveur public)'],'Aucune route vers 10.20.x.x : il ne voit que 203.0.113.1 grâce au PAT.'],
   webfai:[230,40,'WEB-FAI','server','Serveur web « Internet ».',['198.51.100.2/29  passerelle .1'],'Test T08 : http://198.51.100.2 depuis Garoua.'],
   yde:[400,200,'R-YDE','router','Centre de l’étoile : routage, ACL, PAT, VPN.',['g0/0.10  10.20.0.129/25  utilisateurs','g0/0.20  10.20.1.97/27   serveurs','g0/0.30  10.20.1.145/29  DMZ','g0/0.99  10.20.1.161/29  gestion','s0/0/0   10.20.1.133/30  → Douala (DCE)','s0/0/1   10.20.1.137/30  → Bafoussam (DCE)','s0/1/0   10.20.1.141/30  → Garoua (DCE)','g0/1     203.0.113.1/30  → FAI (PAT outside)'],'OSPF router-id 1.1.1.1 · ACL 101/102/103 en entrée des liens série · crypto map CEPMAP sur s0/0/0.'],
   swy:[600,200,'SW-YDE','switch','Switch du siège, 4 VLAN.',['Fa0/1-2  VLAN 10 (PC)','Fa0/3-5  VLAN 20 (serveurs)','Fa0/6    VLAN 30 (WEB-DMZ)','Fa0/24   VLAN 99 (ADM-YDE)','Gi0/1    trunk 10,20,30,99 → R-YDE','VLAN 99 : 10.20.1.162'],'show vlan brief · show interfaces trunk (T05).'],
   pcy:[720,110,'PC1-YDE','pc','Poste utilisateur du siège.',['DHCP : 10.20.0.130 → .254','Passerelle 10.20.0.129'],'VLAN 10.'],
   dns:[740,180,'DNS','server','Serveur DNS.',['10.20.1.98/27  passerelle .97','A : intranet.cep.local → 10.20.1.146'],'nslookup (T10).'],
   dhcp:[740,250,'DHCP','server','Serveur DHCP central.',['10.20.1.99/27  passerelle .97','Pools : DLA, YDE, BFS, GAR'],'Relayé par ip helper-address (T04).'],
   mail:[720,320,'MAIL','server','Serveur de messagerie.',['10.20.1.100/27','SMTP 25 · POP3 110 · domaine cep.cm'],'Test T10.'],
   dmz:[600,330,'WEB-DMZ','server','Portail intranet en DMZ.',['10.20.1.146/29  passerelle .145','HTTP / HTTPS'],'Seul HTTPS (443) est ouvert aux agences (T07).'],
   dla:[180,200,'R-DLA','router','Routeur de Douala (90 postes), VPN vers le siège.',['g0/0.10  10.20.0.1/25','g0/0.99  10.20.1.169/29','s0/0/0   10.20.1.134/30 → R-YDE'],'Router-id 1.1.1.2 · crypto map CEPMAP (T09).'],
   swd:[180,330,'SW-DLA','switch','Switch de Douala.',['Fa0/1-2 VLAN 10 · Fa0/24 VLAN 99','Gi0/1 trunk 10,99','VLAN 99 : 10.20.1.170'],''],
   pcd:[60,330,'PC1-DLA','pc','Poste de Douala.',['DHCP : 10.20.0.2/25','Passerelle 10.20.0.1'],'Ping chiffré vers 10.20.1.97 (T09).'],
   bfs:[400,360,'R-BFS','router','Routeur de Bafoussam (35 postes).',['g0/0.10  10.20.1.1/26','g0/0.99  10.20.1.177/29','s0/0/0   10.20.1.138/30 → R-YDE'],'Router-id 1.1.1.3 · VPN en bonus (T13).'],
   swb:[400,470,'SW-BFS','switch','Switch de Bafoussam.',['Fa0/1-2 VLAN 10 · Fa0/24 VLAN 99','VLAN 99 : 10.20.1.178'],''],
   pcb:[260,470,'PC1-BFS','pc','Poste de Bafoussam.',['DHCP : 10.20.1.2/26','Passerelle 10.20.1.1'],'Destination du tracert (T03).'],
   gar:[180,60,'R-GAR','router','Routeur de Garoua (20 postes).',['g0/0.10  10.20.1.65/27','g0/0.99  10.20.1.185/29','s0/0/0   10.20.1.142/30 → R-YDE'],'Router-id 1.1.1.4.'],
   swg:[60,140,'SW-GAR','switch','Switch de Garoua.',['Fa0/1-2 VLAN 10 · Fa0/24 VLAN 99','VLAN 99 : 10.20.1.186'],''],
   pcg:[60,40,'PC1-GAR','pc','Poste de Garoua (celui d’Aïcha).',['DHCP : 10.20.1.66/27','Passerelle 10.20.1.65 · DNS 10.20.1.98'],'Point de départ des tests T03, T07, T08, T10.']};
  const L=[['fai','webfai'],['fai','yde'],['yde','swy'],['swy','pcy'],['swy','dns'],['swy','dhcp'],['swy','mail'],['swy','dmz'],['yde','dla',1],['dla','swd'],['swd','pcd'],['yde','bfs',1],['bfs','swb'],['swb','pcb'],['yde','gar',1],['gar','swg'],['swg','pcg']];
  let s='<svg viewBox="0 0 800 540" class="ptsvg topo"><rect width="800" height="540" fill="#fff"/>';
  L.forEach(([a,b,ser])=>s+=ptLink(D[a],D[b],!!ser));
  for(const k in D){const [x,y,l,t]=D[k];s+=`<g class="n" data-k="${k}"><circle class="halo" cx="${x}" cy="${y-4}" r="30"/><g transform="translate(${x},${y-6})">${PT.icon(t)}</g><text x="${x}" y="${y+28}" class="pts">${PT.model[t]}</text><text x="${x}" y="${y+40}" class="ptn">${l}</text></g>`}
  s+='</svg>';
  const b=$(`<div class="card ptcard"><p class="mut">Clique sur un équipement pour voir son rôle, ses interfaces et ses adresses.</p>${s}<div class="dev card"><b>Aucun équipement sélectionné</b></div></div>`);
  const info=b.querySelector('.dev');
  b.querySelectorAll('.n').forEach(g=>g.onclick=()=>{const [,,l,t,role,ifs,note]=D[g.dataset.k];b.querySelectorAll('.n').forEach(x=>x.classList.toggle('sel',x===g));
   info.innerHTML=`<b>${l} <span class="mut">· ${PT.model[t]}</span></b><div></div><pre></pre><div class="mut"></div>`;info.children[1].textContent=role;info.children[2].textContent=ifs.join('\n');info.children[3].textContent=note||''});
  return b},
 chrono(){
  const b=$('<div class="card"><b style="font-size:30px;font-variant-numeric:tabular-nums">03:20</b><p><button class="go">Démarrer mon passage</button> <button>Remettre à zéro</button></p><p></p></div>');
  const d=b.querySelector('b'),[go,rz]=b.querySelectorAll('button'),out=b.lastChild;let s=200,t=null;
  const draw=()=>{const x=Math.abs(s);d.textContent=(s<0?'+':'')+String(x/60|0).padStart(2,'0')+':'+String(x%60).padStart(2,'0');d.className=s<0?'ko-t':'';out.textContent=s>140?'Diapo 1-2 : le besoin de CEP et l’étoile autour de Yaoundé.':s>70?'Diapo 2 : siège, DMZ, FAI, trajet Garoua → Yaoundé → Bafoussam.':s>0?'Diapo 3 : planning prévu contre réel, sommaire, passe la parole.':'Temps dépassé.'};
  go.onclick=()=>{if(t)return;t=timer=setInterval(()=>{s--;draw()},1000)};rz.onclick=()=>{clearInterval(t);t=null;s=200;draw()};draw();return b},
};

/* ---------- pages ---------- */
let spy=null;
function page(id){
 clearInterval(timer);timers.forEach(f=>f());timers=[];spy?.disconnect();main.innerHTML='';cur=id;
 [...nav.querySelectorAll('button')].forEach(b=>b.classList.toggle('on',b.dataset.id===id));
 if(id==='home'){
  main.append($('<h1>Projet CEP : de zéro à la soutenance</h1>'),$('<div class="path"><b>Parcours conseillé</b><ol><li>Les bases, puis les 6 fondamentaux (binaire, OSI, ports, Ethernet, adresses, Cisco IOS)</li><li>Le projet : architecture et déroulement complet</li><li>Ta partie : le planning</li><li>Les modules techniques, dans l’ordre du menu</li><li>Le jury, puis l’examen blanc jusqu’à 16/20</li></ol><p class="mut">Dans chaque module : lis, regarde l’animation, suis l’exemple pratique, fais les exercices, puis marque-le comme maîtrisé.</p></div>'));
  const g=$('<div class="grid"></div>');
  MODULES.forEach((m,i)=>{const b=$(`<button><b>${ic(m.id)} ${m.t}</b>${st.done[m.id]?' <span class="ok-t">'+ic('ok')+'</span>':''}<br><span class="mut">${m.sub}${st.score[m.id]?' · quiz '+st.score[m.id]:''}</span></button>`);b.onclick=()=>page(m.id);g.appendChild(b)});
  const r=$(`<p><button>${ic('reset')} Recommencer à zéro</button></p>`);r.onclick=()=>{st={done:{},score:{}};save();page('home')};
  main.append(g,r)}
 else{
  const i=MODULES.findIndex(m=>m.id===id),m=MODULES[i];
  const S=[['essentiel','L’essentiel','bulb'],['mots','Vocabulaire','list'],['cours','Le cours en détail','bases'],['real','Comment on l’a réalisé','wrench'],['exemple','Exemple pratique','eye'],['oral','Questions orales','chat'],['pratique','Pratique','term'],['quiz','Testez-vous','help']];
  const box={};S.forEach(([k])=>box[k]=[]);
  box.essentiel.push($(`<div class="idea">${ic('bulb')}<div>${m.idea}</div></div>`));
  let pend=null;const generic=/^(Les mots|Comment on|Pratique|Vérifie-toi|Exercice$)/;
  const put=(k,el)=>{if(pend&&!generic.test(pend))box[k].push($(`<h3>${pend}</h3>`));pend=null;box[k].push(el)};
  m.blocks.forEach(([k,v])=>{
   if(k==='h'){pend=v;return}
   if(k==='simple')return put('essentiel',$(`<div class="simple"><b>${ic('chat')} En simple</b><div>${v}</div></div>`));
   if(k==='def'){const dl=$('<dl class="voc"></dl>');v.forEach(([t,d])=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=t;dd.textContent=d;dd.onclick=()=>dd.classList.remove('hid');dl.append(dt,dd)});
     const sw=$(`<button class="ghost">${ic('help')} Mode test : cacher les définitions</button>`);let on=false;sw.onclick=()=>{on=!on;dl.querySelectorAll('dd').forEach(e=>e.classList.toggle('hid',on));sw.lastChild.textContent=on?' Tout afficher':' Mode test : cacher les définitions'};
     return put('mots',$('<div></div>')),box.mots.pop(),box.mots.push(sw,dl)}
   if(k==='steps'){const o=$('<ol class="steps"></ol>');v.forEach(([t,d,c])=>{const li=$(`<li><b></b><div></div></li>`);li.firstChild.textContent=t;li.children[1].textContent=d;if(c){const p=document.createElement('pre');p.textContent=c;li.appendChild(p)}o.appendChild(li)});return put('real',o)}
   if(k==='ex'){v.forEach(x=>{const c=$(`<div class="ex"><h3></h3><div class="row"><span>Situation</span><p></p></div><div class="row"><span>Ce qu’on fait</span><pre></pre></div><div class="row"><span>Ce qu’on voit</span><pre class="out"></pre></div><div class="row"><span>Ce que ça veut dire</span><p></p></div></div>`);
     c.querySelector('h3').textContent=x.t;const f=c.querySelectorAll('.row>p,.row>pre');f[0].textContent=x.sit;f[1].textContent=x.faire;f[2].textContent=x.voir;f[3].textContent=x.sens;box.exemple.push(c)});pend=null;return}
   if(k==='astuce')return put('essentiel',$(`<div class="tips"><b>${ic('bulb')} Astuces pour retenir</b><ul>${v.map(x=>`<li>${x}</li>`).join('')}</ul></div>`));
   if(k==='oral'){pend=null;return box.oral.push(oral(v))}
   if(k==='jury'){pend=null;return box.oral.push(oral(v,{scope:true}))}
   if(k==='cli')return put('pratique',cli(v));
   if(k==='quiz')return put('quiz',quiz(m.id,v));
   if(k==='w')return put(['vlsmgen','acl','chrono','cards','samenet','netcalc','wildcard','ports','vlanq','aclq','examen','binconv','binq','maskq','addrq'].includes(v)?'pratique':'cours',WIDGETS[v]());
   if(k==='anim')return put('cours',anim(v));
   if(k==='html')return put('cours',$(`<div class="scroll">${v}</div>`));
   if(k==='code'){const p=document.createElement('pre');p.textContent=v;return put('cours',p)}
  });
  const used=S.filter(([k])=>box[k].length);
  const art=$(`<article class="art"><p class="crumb">Module ${i+1} / ${MODULES.length}</p><h1>${ic(m.id,'big')} ${m.t}</h1></article>`);
  const toc=$('<aside class="toc"><p class="crumb">Sur cette page</p></aside>');
  used.forEach(([k,t,icn],n)=>{
   const sec=$(`<section id="s-${k}"><h2><span class="num">${String(n+1).padStart(2,'0')}</span>${t}</h2></section>`);box[k].forEach(e=>sec.appendChild(e));art.appendChild(sec);
   const l=$(`<a href="#s-${k}">${ic(icn)}<span>${t}</span></a>`);l.onclick=e=>{e.preventDefault();sec.scrollIntoView({behavior:'smooth',block:'start'})};toc.appendChild(l)});
  const d=$(`<div class="endbar"><button class="go">${st.done[id]?ic('ok')+' Maîtrisé (annuler)':'Je maîtrise ce module'}</button><span></span>${i>0?`<button class="prev">${ic('left')} ${MODULES[i-1].n}</button>`:''}<button class="next">${i<MODULES.length-1?MODULES[i+1].n+' '+ic('right'):'Accueil'}</button></div>`);
  const a=d.querySelector('.go');
  a.onclick=()=>{st.done[id]=!st.done[id];save();a.innerHTML=st.done[id]?ic('ok')+' Maîtrisé (annuler)':'Je maîtrise ce module';drawNav()};
  d.querySelector('.next').onclick=()=>page(i<MODULES.length-1?MODULES[i+1].id:'home');
  d.querySelector('.prev')?.addEventListener('click',()=>page(MODULES[i-1].id));
  art.appendChild(d);
  const wrap=$('<div class="read"></div>');wrap.append(art,toc);main.appendChild(wrap);
  if(window.IntersectionObserver){const links=[...toc.querySelectorAll('a')];spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-20% 0px -70% 0px'});art.querySelectorAll('section').forEach(x=>spy.observe(x))}
 }
 window.scrollTo(0,0);
}
const GROUPS=[['Démarrer',['home','bases']],['Fondamentaux du réseau',['binaire','osi','ports','ethernet','adresses','ios']],['Le projet CEP',['arch','parcours']],['Ta partie',['chef']],['Adressage et routage',['vlsm','vlan','dhcp','ospf','pat']],['Sécurité',['secu','vpn']],['Services',['svc','tls']],['Préparer l’oral',['jury','examen','glossaire']]];
let cur='home';
function drawNav(){nav.innerHTML='';GROUPS.forEach(([g,ids])=>{nav.appendChild($(`<p class="grp">${g}</p>`));ids.forEach(id=>{const m=MODULES.find(x=>x.id===id);const n=id==='home'?'Accueil':m.n;const b=$(`<button data-id="${id}">${ic(id)}<span>${n}</span>${st.done[id]?ic('ok','done'):''}</button>`);b.classList.toggle('on',id===cur);b.onclick=()=>page(id);nav.appendChild(b)})})}
drawNav();
IC.sun='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
IC.moon='<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>';
const tb=document.getElementById('theme');
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
const drawT=()=>{tb.innerHTML=isDark()?ic('sun'):ic('moon');tb.title=tb.ariaLabel=isDark()?'Passer en mode clair':'Passer en mode sombre'};
tb.onclick=()=>{const t=isDark()?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('ephrem-theme',t)}catch(e){}drawT()};
drawT();
bar();page('home');
})();
