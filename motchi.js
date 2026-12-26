"use strict";
// Die Notch, Motchi und der Ablauf des Tages.
const ZEITEN=[432,515,680,845,1062,1190,1305,1421],TAFEL=['tier','ziele','bilder',null,'fokus','musik','spiel',null];
const pfad=d=>`<svg viewBox="0 0 16 16"><path d="${d}"/></svg>`;
const ZEICHEN={tier:['Motchi',pfad('M8 8.2c-2 0-4 2-4 3.7 0 2.4 2.6 1.4 4 1.4s4 1 4-1.4c0-1.7-2-3.7-4-3.7zM3.2 6.2v1M6.2 3v1.4M9.8 3v1.4M12.8 6.2v1')],ziele:[T('Ziele','Goals'),pfad('M14 8A6 6 0 1 1 8 2a6 6 0 0 1 6 6zM5.5 8.2l1.8 1.8 3.3-3.8')],bilder:[T('Ablage','Shelf'),pfad('M2 9l2.2-5.5h7.6L14 9v3.5H2zM2 9h3.5l1 1.7h3l1-1.7H14')],musik:[T('Musik','Music'),pfad('M6 12V3.5l7-1.3v8.3M6 12a2 1.7 0 1 1-4 0 2 1.7 0 0 1 4 0zM13 10.5a2 1.7 0 1 1-4 0 2 1.7 0 0 1 4 0z')],spiel:['Notch-Pong',pfad('M4.5 4.5h7a3 3 0 0 1 3 3.5l-.6 3.3c-.3 1.6-2.2 1.7-2.9.2L10.3 10H5.7L5 11.5c-.7 1.5-2.6 1.4-2.9-.2L1.5 8a3 3 0 0 1 3-3.5zM5.5 6.3v2M4.5 7.3h2M10.8 7.3h.1')],fokus:[T('Fokus','Focus'),pfad('M13.5 9.8A6 6 0 1 1 6.2 2.5a5 5 0 0 0 7.3 7.3z')]};
const SPIELE=pfad('M4 2.5v11l9.5-5.5z'),HALT=pfad('M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z'),VOR=pfad('M1 3.5v9L8 8zM8 3.5v9L15 8z'),ZURUECK=pfad('M15 3.5v9L8 8zM8 3.5v9L1 8z');

function katze(id){return`<svg viewBox="0 0 100 100" class="katze" id="${id}"><g class="leib"><path d="M17 42 23 9 47 28zM83 42 77 9 53 28z" fill="#ffb25c" stroke="#ffb25c" stroke-width="7" stroke-linejoin="round"/><path d="M23 36 26.5 18 39 28zM77 36 73.5 18 61 28z" fill="#ff8c9e" opacity=".7"/><rect x="11" y="23" width="78" height="68" rx="33" ry="32" fill="#ffb25c"/><path d="M12 66c4 16 18 25 33 25h10c15 0 29-9 33-25-8 11-20 16-38 16s-30-5-38-16z" fill="#e88f3d" opacity=".45"/><g fill="#ffc585"><ellipse cx="34.5" cy="89.5" rx="9.5" ry="6.5"/><ellipse cx="65.5" cy="89.5" rx="9.5" ry="6.5"/></g><ellipse cx="50" cy="69" rx="16" ry="11" fill="#fff" opacity=".55"/><g class="blick2"><g class="augen"><ellipse cx="33.5" cy="51.5" rx="6.5" ry="7.5" fill="#291c1f"/><ellipse cx="66.5" cy="51.5" rx="6.5" ry="7.5" fill="#291c1f"/><circle cx="36.2" cy="48.7" r="2.3" fill="#fff"/><circle cx="69.2" cy="48.7" r="2.3" fill="#fff"/></g><path class="lider" fill="none" stroke="#291c1f" stroke-width="4" stroke-linecap="round"/><g fill="#ff8c9e"><ellipse cx="22.5" cy="67" rx="6.5" ry="4" opacity=".55"/><ellipse cx="77.5" cy="67" rx="6.5" ry="4" opacity=".55"/><ellipse cx="50" cy="62.7" rx="4" ry="2.7"/></g><path d="M42 70q4 6 8 0 4 6 8 0" fill="none" stroke="#291c1f" stroke-width="2.6" stroke-linecap="round"/></g></g></svg>`}
const LIDER={froh:'M26.5 55q7-12 14 0M59.5 55q7-12 14 0',schlaf:'M26.5 51q7 8 14 0M59.5 51q7 8 14 0'};
function laune(svg,l){if(svg.dataset.l===l)return;svg.dataset.l=l;const zu=l==='froh'||l==='schlaf'||l==='tanz';svg.querySelector('.augen').style.display=zu?'none':'';svg.querySelector('.lider').setAttribute('d',zu?LIDER[l==='schlaf'?'schlaf':'froh']:'')}

// --- Aufbau
const motchi=$('#motchi'),links=['tier','ziele','bilder'],rechts=['musik','spiel','fokus'];
const reiter=n=>`<button data-t="${n}" title="${ZEICHEN[n][0]}" aria-label="${ZEICHEN[n][0]}">${ZEICHEN[n][1]}</button>`;
motchi.innerHTML=`<div class="blick"><div class="zu"><span></span><span></span></div><div class="reiter">${links.map(reiter).join('')}<i></i>${rechts.map(reiter).join('')}</div>
<div class="tafel" data-t="tier"><div class="tier"><button class="kopf" aria-label="${T('Motchi streicheln','Pet Motchi')}">${katze('gross')}</button><div><b>Motchi</b><small id="satz">${T('freut sich, dass du da bist','is happy you are here')}</small></div><button class="rund gruen" data-t="spiel" aria-label="${T('Notch-Pong spielen','Play Notch Pong')}">${ZEICHEN.spiel[1]}</button></div></div>
<div class="tafel" data-t="ziele"></div>
<div class="tafel" data-t="bilder"><div class="ablage"></div></div>
<div class="tafel" data-t="fokus"><div class="zeile"><b>${T('Fokus-Vorhang','Focus curtain')}</b><button class="schalter" role="switch" aria-checked="true" aria-label="${T('Fokus-Vorhang','Focus curtain')}"></button></div></div>
<div class="tafel" data-t="musik"><div class="lied"><div class="huelle" style="flex:none"></div><div><b id="titel"></b><small id="band"></small></div><button class="rund ohne" id="zurueck" aria-label="${T('Zurück','Previous')}">${ZURUECK}</button><button class="rund ohne" id="halt" aria-label="Pause">${HALT}</button><button class="rund ohne" id="vor" aria-label="${T('Weiter','Next')}">${VOR}</button></div><div class="spur"><span id="von"></span><input type="range" min="0" max="1000" id="stelle" aria-label="${T('Spulen','Seek')}"><span id="bis"></span></div></div>
<div class="tafel" data-t="spiel"><canvas id="spiel"></canvas><div class="los"><span id="stand">${T('Bereit?','Ready?')}</span><button>${T('Los','Go')}</button></div></div></div>`;
const tafeln=Object.fromEntries([...motchi.querySelectorAll('.tafel')].map(e=>[e.dataset.t,e])),knoepfe=[...motchi.querySelectorAll('.reiter button')],zuL=motchi.querySelector('.zu span'),zuR=motchi.querySelector('.zu span+span');
document.querySelectorAll('.huelle,.lied>div:nth-child(2)').forEach(e=>e.classList.contains('huelle')||(e.style.flex=1));

// --- Ziele mit echten Timern
const ziele=[{n:T('Mathe lernen','Study math'),s:1500,l:1},{n:T('Zimmer aufräumen','Clean my room'),s:900,l:0},{n:T('20 Liegestütze','20 push-ups'),s:300,l:0}];
const mmss=s=>`${s/60|0}:${String(s%60|0).padStart(2,'0')}`;
tafeln.ziele.innerHTML=ziele.map((z,i)=>`<div class="zeile"><button class="kreis" data-z="${i}" role="checkbox" aria-checked="false" aria-label="${z.n} ${T('geschafft','done')}"></button><b>${z.n}</b><span class="zahl"></span><button class="rund klein" data-l="${i}" aria-label="${T('Timer für','Timer for')} ${z.n}"></button></div>`).join('');
const reihen=[...tafeln.ziele.children];
function zeigeZiele(){reihen.forEach((r,i)=>{const z=ziele[i];r.classList.toggle('fertig',!!z.f);r.firstChild.setAttribute('aria-checked',!!z.f);r.children[2].textContent=z.f?'':mmss(z.s);const k=r.lastChild,a=z.l?'1':'0';k.style.visibility=z.f?'hidden':'';if(k.dataset.a!==a){k.dataset.a=a;k.innerHTML=z.l?HALT:SPIELE}})}
tafeln.ziele.onclick=e=>{const a=e.target.closest('[data-z]'),b=e.target.closest('[data-l]');if(a){const z=ziele[a.dataset.z];z.f=!z.f;z.l=0;if(z.f)feiern()}if(b){const z=ziele[b.dataset.l];z.l=!z.l}zeigeZiele()};
setInterval(()=>{ziele.forEach(z=>{if(z.l&&z.s>0)z.s--});zeigeZiele()},1000);zeigeZiele();

// --- Musik
const lieder=[[T('Lichter am Fjord','Fjord Lights'),T('Motchi & die Pfoten','Motchi & the Paws'),215,[[255,70,140],[126,92,255],[70,215,205]]],[T('Letzter Bus','Last Bus'),T('Flocke','Snowy'),188,[[255,120,50],[255,60,95],[255,205,90]]],[T('Schneemobil','Snowmobile'),T('Bruno Bär','Bruno Bear'),241,[[70,235,165],[60,165,255],[185,255,120]]]];
let lied=0,stelle=62,spielt=true,zieht=false;
function zeigeLied(){const[t,b,,f]=lieder[lied];$('#titel').textContent=t;$('#band').textContent=b;motchi.querySelector('.huelle').style.background=`radial-gradient(circle at 25% 25%,${css(f[2])},#0000 62%),radial-gradient(circle at 85% 40%,${css(f[0])},#0000 65%),${css(f[1])}`;$('#halt').innerHTML=spielt?HALT:SPIELE;$('#halt').setAttribute('aria-label',spielt?'Pause':T('Abspielen','Play'))}
const naechstes=d=>{lied=(lied+d+lieder.length)%lieder.length;stelle=0;spielt=true;zeigeLied()};
$('#vor').onclick=()=>naechstes(1);$('#zurueck').onclick=()=>stelle>4?(stelle=0):naechstes(-1);$('#halt').onclick=()=>{spielt=!spielt;zeigeLied()};
const spur=$('#stelle');spur.oninput=()=>{zieht=true;stelle=spur.value/1000*lieder[lied][2]};spur.onchange=()=>zieht=false;zeigeLied();

// --- Fokus
let vorhangAn=true;const schalter=motchi.querySelector('.schalter');schalter.onclick=()=>{vorhangAn=!vorhangAn;schalter.setAttribute('aria-checked',vorhangAn)};

// --- Fünf echte Bildschirmfotos dieser Seite
let fotos=[],knipst=false,meldung=null;
const melde=(l,r,ms=2200)=>{meldung={l,r,bis:performance.now()+ms}};
function ablage(){const a=tafeln.bilder.firstElementChild;a.textContent='';if(!fotos.length){a.innerHTML='<small style="margin:auto;opacity:.6">'+T('Noch leer. Scroll zu den Screenshots.','Still empty. Scroll to the screenshots.')+'</small>';return}
  const kopie=q=>{const k=document.createElement('canvas');k.width=q.width;k.height=q.height;k.getContext('2d').drawImage(q,0,0);return k};
  const alle=document.createElement('div');alle.className='alle';fotos.slice(-3).forEach(q=>alle.append(kopie(q)));alle.append(T('Alle ','All ')+fotos.length);a.append(alle);
  fotos.forEach((q,i)=>{const d=document.createElement('div');d.append(kopie(q),T('Bild ','Image ')+(i+1));a.append(d)})}
ablage();
async function knipsen(){if(knipst||fotos.length)return;knipst=true;const z=wuerfel(Date.now());
  for(let i=0;i<5;i++){const still=ruhig||Math.abs(fort()-2)>.5,w=Math.min(W*.44,430),h=w*.66,x=W*[.06,.5,.27,.55,.12][i]*.98,y=H*[.16,.12,.3,.38,.42][i],k=document.createElement('canvas');k.width=174;k.height=116;k.getContext('2d').drawImage(flaeche,x*D,y*D,w*D,h*D,0,0,174,116);
    if(!still){const f=document.createElement('canvas');f.className='foto';f.width=k.width*2;f.height=k.height*2;f.getContext('2d').drawImage(flaeche,x*D,y*D,w*D,h*D,0,0,f.width,f.height);f.style.width=w+'px';f.style.height=h+'px';document.body.append(f);const dx=W/2-w/2,dreh=z(-9,9);
      f.animate([{transform:`translate(${x}px,${y}px) scale(1.05)`,filter:'brightness(2.4)',easing:'ease-out'},{transform:`translate(${x}px,${y}px) rotate(${dreh}deg) scale(.96)`,filter:'brightness(1)',offset:.4,easing:'cubic-bezier(.6,0,.75,.3)'},{transform:`translate(${dx}px,${-h/2+14}px) rotate(0deg) scale(.07)`,filter:'brightness(1)'}],{duration:950,fill:'forwards'}).onfinish=()=>{f.remove();druck=1}}
    setTimeout(()=>{fotos.push(k);if(!still)melde(ZEICHEN.bilder[1],fotos.length+T(' neu',' new'),900);ablage()},still?0:900);await new Promise(r=>setTimeout(r,still?0:240))}
  setTimeout(()=>knipst=false,ruhig?50:1350)}

// --- Notch-Pong, dieselben Regeln wie in der App
const feld=$('#spiel'),los=motchi.querySelector('.los');let p=null,rekord=0,zeigerX=0;
function start(){const w=feld.clientWidth,h=feld.clientHeight;feld.width=w*D;feld.height=h*D;p={w,h,x:w/2,m:w/2,k:w/2,punkte:0,v:170,stern:null,in:2};wurf();los.style.display='none'}
const ziel=(a,hoch)=>{p.vx=Math.sin(a)*p.v;p.vy=Math.cos(a)*p.v*(hoch?-1:1)};
function wurf(){p.x=p.k;p.y=p.h-44;ziel(Math.random()*1.2-.6,true)}
function pong(dt){if(!p)return;const pw=Math.max(48,86-p.punkte*.8),q=feld.getBoundingClientRect();p.m=klemm(zeigerX-q.left,pw/2,p.w-pw/2);const n=Math.ceil(p.v*dt/3);
  for(let i=0;i<n&&p;i++){const d=dt/n;p.x+=p.vx*d;p.y+=p.vy*d;if(p.x<6){p.x=6;p.vx=Math.abs(p.vx)}if(p.x>p.w-6){p.x=p.w-6;p.vx=-Math.abs(p.vx)}p.k+=klemm(p.x-p.k,-(150+p.punkte*1.5)*d,(150+p.punkte*1.5)*d);p.k=klemm(p.k,18,p.w-18);
    if(p.stern&&Math.hypot(p.stern[0]-p.x,p.stern[1]-p.y)<17){p.stern=null;p.in=2.5;p.punkte+=3}
    if(p.vy<0&&p.y<=19&&p.y>0&&Math.abs(p.x-p.m)<=pw/2+6){p.y=19;p.v=Math.min(430,p.v*1.04);ziel(klemm((p.x-p.m)/(pw/2),-1,1)*1.05,false);p.punkte++;druck=.6}
    else if(p.y<-6){rekord=Math.max(rekord,p.punkte);$('#stand').textContent=T(`${p.punkte} ${p.punkte===1?'Punkt':'Punkte'}, Rekord ${rekord}`,`${p.punkte} ${p.punkte===1?'point':'points'}, best ${rekord}`);los.style.display='';los.querySelector('button').textContent=T('Nochmal','Again');p=null;return}
    if(p.vy>0&&p.y>=p.h-44){p.y=p.h-44;ziel(Math.random()*1.7-.85,true)}}
  if(!p.stern&&(p.in-=dt)<0)p.stern=[30+Math.random()*(p.w-60),55+Math.random()*(p.h-130)]}
const kopfbild=new Image();kopfbild.src='data:image/svg+xml,'+encodeURIComponent(katze('k').replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"'));
function malePong(){const g=feld.getContext('2d'),w=feld.clientWidth,h=feld.clientHeight;if(!w)return;if(feld.width!==(w*D|0)){feld.width=w*D;feld.height=h*D}g.setTransform(D,0,0,D,0,0);const v=g.createLinearGradient(0,0,0,h);v.addColorStop(0,'#26204a');v.addColorStop(1,'#122b38');g.fillStyle=v;g.fillRect(0,0,w,h);const s=p||{m:w/2,k:w/2,punkte:0};
  g.textAlign='center';g.fillStyle='#ffffff1c';g.font='700 64px -apple-system,system-ui,sans-serif';if(p)g.fillText(s.punkte,w/2,h/2+22);const pw=Math.max(48,86-s.punkte*.8);g.fillStyle='#fff';g.beginPath();g.roundRect(s.m-pw/2,-10,pw,23,9);g.fill();
  if(p?.stern){g.fillStyle='#ffd60a';g.beginPath();for(let i=0;i<10;i++){const r=i%2?4:9,a=i*Math.PI/5-Math.PI/2;g.lineTo(p.stern[0]+Math.cos(a)*r,p.stern[1]+Math.sin(a)*r)}g.fill()}
  if(kopfbild.complete)g.drawImage(kopfbild,s.k-18,h-37,36,36);if(p){g.fillStyle='#ff9f3c';g.beginPath();g.arc(p.x,p.y,6,0,7);g.fill()}}
los.querySelector('button').onclick=e=>{zeigerX=e.clientX||W/2;start()};

// --- Auf und zu
let drin=false,wahl=null,offen=false,b=247,h=32,vb=0,vh=0,druck=0,kapitel=0,sp=0,gelesen=false;
motchi.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')drin=true});
motchi.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')drin=false});
motchi.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t&&t.tagName==='BUTTON'){wahl=t.dataset.t;return}if(!offen){drin=true;beruehrt=true}});
document.addEventListener('pointerdown',e=>{if(!motchi.contains(e.target)&&e.pointerType!=='mouse')drin=false});
motchi.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))drin=true});motchi.addEventListener('focusout',e=>{if(!motchi.contains(e.relatedTarget)&&!motchi.matches(':hover'))drin=false});
addEventListener('keydown',e=>{if(e.key==='Escape'){drin=false;wahl=null;p=null;los.style.display=''}});
const kern=()=>W>760?179:122;let beruehrt=false,massAlt='';
const balken='<span class="balken"><i></i><i></i><i></i><i></i></span>';let altL,altR;
function setzeZu(l,r){if(l!==altL)zuL.innerHTML=altL=l;if(r!==altR)zuR.innerHTML=altR=r}

function notch(dt,jetzt){const nah=Math.abs(sp-kapitel),auto=nah<.3&&TAFEL[kapitel]&&kapitel>0&&!(kapitel===2&&(knipst||!fotos.length));
  const soll=drin||auto||!!p,t=wahl||TAFEL[kapitel]||'tier';
  if(soll!==offen){offen=soll;motchi.classList.toggle('auf',offen);if(!offen){wahl=null}}
  const breite=Math.min(368,W-20);if(offen){for(const k in tafeln){tafeln[k].classList.toggle('an',k===t);tafeln[k].style.width=breite+'px'}knoepfe.forEach(k=>k.setAttribute('aria-pressed',k.dataset.t===t))}
  if(meldung&&meldung.bis<jetzt)meldung=null;
  const laeuft=ziele.find(z=>z.l),amZiel=kapitel===1||kapitel===2;let l='',r='',seite=0;
  if(meldung){l=meldung.l;r=meldung.r;seite=62}
  else if(szene.musik>.05&&spielt){l=balken;r=mmss(lieder[lied][2]-stelle);seite=48}
  else if(amZiel&&laeuft){l=ZEICHEN.ziele[1];r=`<span class="zahl">${mmss(laeuft.s)}</span>`;seite=48}
  else if(daheim)seite=34;
  setzeZu(l,r);const zb=offen?breite:kern()+seite*2,zh=offen?tafeln[t].offsetHeight:32;
  if(ruhig){b=zb;h=zh}else{const F=offen?250:300,R=offen?21:27;for(let i=0;i<4;i++){const d=dt/4;vb+=((zb-b)*F-vb*R)*d;vh+=((zh-h)*F-vh*R)*d;b+=vb*d;h+=vh*d}}
  if(druck>0){h+=druck*2;b+=druck*5;druck=Math.max(0,druck-dt*6)}
  const mass=b.toFixed(1)+'/'+h.toFixed(1);if(mass!==massAlt){massAlt=mass;motchi.style.width=b.toFixed(1)+'px';motchi.style.height=Math.max(32,h).toFixed(1)+'px';const e=klemm((h-32)/50);motchi.style.borderRadius=`0 0 ${11+e*21}px ${11+e*21}px`}
  if(offen&&t==='tier')$('#satz').textContent=froh>0?T('freut sich riesig','is so happy'):kapitel===7?T('schläft fast ein','is almost asleep'):beruehrt||kapitel?T('wohnt gern hier oben','likes it up here'):T('freut sich, dass du da bist','is happy you are here')}

// --- Motchi läuft dir nach
const tierchen=$('#tierchen');tierchen.innerHTML=katze('klein');const kl=$('#klein'),gr=$('#gross');
let daheim=true,mx=0,my=0,tempo=0,huepf=0,sprung=null,froh=0,zx=null,zy=300,blinzel=3,dreh=0,letzteLaufzeit=0;
const heim=()=>[W/2+kern()/2+15,4,24],draussen=()=>{const g=W>760?92:72;return[mx-g/2,vorneY(mx)-g*.93+my,g]};
function feiern(){froh=2.6;const q=tierchen.getBoundingClientRect(),r=offen&&tafeln.tier.classList.contains('an')?gr.getBoundingClientRect():q;if(ruhig)return;for(let i=0;i<5;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 20 18');s.setAttribute('class','herz');s.innerHTML='<path d="M10 17C-6 7 3-4 10 4c7-8 16 3 0 13z"/>';document.body.append(s);const x=r.left+r.width*(.1+i*.2)-9,y=r.top+8;s.animate([{transform:`translate(${x}px,${y}px) scale(.3)`,opacity:0},{transform:`translate(${x+(i-2)*7}px,${y-34}px) scale(1)`,opacity:1,offset:.35},{transform:`translate(${x+(i-2)*15}px,${y-95}px) scale(.8)`,opacity:0}],{duration:1300,delay:i*110,fill:'both',easing:'ease-out'}).onfinish=()=>s.remove()}}
tierchen.onclick=feiern;motchi.querySelector('.kopf').onclick=feiern;
addEventListener('pointermove',e=>{zx=e.clientX;zy=e.clientY;zeigerX=e.clientX},{passive:true});
addEventListener('pointerdown',e=>{zx=e.clientX;zy=e.clientY;if(e.pointerType!=='mouse')zeigerX=e.clientX;if(!daheim&&!sprung&&zy<vorne-40&&!motchi.contains(e.target))my=-1,hoch=460},{passive:true});
let hoch=0;
function tier(dt,t){const rand=W>760?70:46,will=kapitel===0&&sp<.3||Math.abs(sp-6)<.5||sp>6.55;
  if(will!==daheim&&!sprung){const von=daheim?heim():draussen();if(daheim){mx=klemm(zx??W*.62,rand,W-rand);my=0;hoch=0}daheim=will;sprung={t:0,von};wahl===null}
  const wunsch=klemm(zx??W*(.5+.3*Math.sin(sp*2.2)),rand,W-rand),weg=wunsch-mx;let x,y,g,kipp=0,sx=1,sy=1;
  if(!sprung&&!daheim){const sollT=Math.abs(weg)<26?0:Math.sign(weg)*Math.min(520,Math.abs(weg)*2.6+60);tempo+=(sollT-tempo)*Math.min(1,dt*7);if(ruhig)mx=wunsch;else mx+=tempo*dt;
    if(my<0||hoch){my-=hoch*dt;hoch-=1500*dt;if(my>=0){my=0;hoch=0;druckM=1}}}
  const lauf=klemm(Math.abs(tempo)/260);if(lauf>.05&&!daheim)huepf+=dt*(7+lauf*5);
  if(sprung){sprung.t+=dt/(ruhig?.01:.72);const a=klemm(sprung.t),nach=daheim?heim():draussen(),v=sprung.von,e=weich(a);x=v[0]+(nach[0]-v[0])*e;y=v[1]+(nach[1]-v[1])*(daheim?1-(1-a)**2.2:a**2.2)-(daheim?0:Math.sin(a*Math.PI)*-10);g=v[2]+(nach[2]-v[2])*e;kipp=(daheim?-1:1)*Math.sin(a*Math.PI)*24;if(a>=1){sprung=null;if(daheim)druck=1.4;else druckM=1}}
  else if(daheim){[x,y,g]=heim();x=W/2+kern()/2+(b-kern())/4-g/2-3}
  else{[x,y,g]=draussen();const s=Math.abs(Math.sin(huepf));y-=s*g*.24*lauf;kipp=tempo/520*9;sy=1+(s-.5)*.1*lauf;sx=1/sy}
  const tanz=szene.musik>.4&&spielt&&!daheim&&!lauf,sch=daheim&&sp>6.55&&froh<=0;
  if(froh>0){froh-=dt;if(!daheim&&!ruhig)y-=Math.abs(Math.sin(t*10))*g*.22}else if(tanz&&!ruhig){kipp+=Math.sin(t*6.5)*9;y-=Math.abs(Math.sin(t*6.5))*g*.08}
  if(druckM>0){sy*=1-druckM*.2;sx*=1+druckM*.14;druckM=Math.max(0,druckM-dt*5)}if(sch&&!ruhig)sy*=1+Math.sin(t*1.8)*.035;
  const l=froh>0?'froh':sch?'schlaf':tanz?'tanz':'wach';laune(kl,l);laune(gr,froh>0?'froh':kapitel===7?'schlaf':'wach');
  tierchen.className=daheim||sprung?'':'welt';tierchen.style.opacity=daheim&&!sprung&&(offen||h>40||meldung||szene.musik>.05&&spielt)?0:1;
  tierchen.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${(g/100).toFixed(4)}) translate(50px,96px) rotate(${kipp.toFixed(2)}deg) scale(${sx.toFixed(3)},${sy.toFixed(3)}) translate(-50px,-96px)`;
  blinzel-=dt;if(blinzel<-.13)blinzel=2+Math.random()*3.5;
  for(const[k,cx,cy]of[[kl,x+g/2,y+g/2],[gr,W/2-130,66]]){const dx=(zx??W/2)-cx,dy=zy-cy,d=Math.hypot(dx,dy)||1,m=Math.min(1,d/150);k.querySelector('.blick2').style.transform=`translate(${(dx/d*m*5).toFixed(1)}px,${(dy/d*m*3.5).toFixed(1)}px)`;k.querySelector('.augen').setAttribute('transform',blinzel<0?'translate(0 46.4) scale(1 .1)':'')}}
let druckM=0;

// --- Der Tag
const saetze=[...document.querySelectorAll('.satz')],tag=$('#tag'),vorhang=$('#vorhang'),kopie=$('#kopie');let vor=0,mitteX=0,mitteY=0,bodenAlt='',untenAlt='',gemalt=-1;
let spAlt=-1;const fort=()=>klemm(scrollY/((tag.offsetHeight-H)/7),0,7);sp=fort();
function schritt(ms){const t=ms/1000,dt=Math.min(.04,t-vor||.016);vor=t;const z=fort();sp=ruhig?z:sp+(z-sp)*(1-Math.exp(-dt*9));if(Math.abs(z-sp)<.0005)sp=z;
  const neu=Math.round(sp);if(neu!==kapitel){kapitel=neu;wahl=null;if(kapitel!==6&&p){p=null;los.style.display=''}}
  const i=Math.min(6,sp|0);szene.min=ZEITEN[i]+(ZEITEN[i+1]-ZEITEN[i])*weich((sp-i-.16)/.68);
  mitteX+=(((zx??W/2)/W-.5)*2-mitteX)*Math.min(1,dt*3);mitteY+=((zy/H-.5)*2-mitteY)*Math.min(1,dt*3);szene.mx=ruhig?0:mitteX;szene.my=ruhig?0:mitteY;
  szene.musik=weich(1.7-Math.abs(sp-5)*2.6)*(spielt?1:.12);lieder[lied][3].forEach((f,k)=>szene.farben[k]=mix(szene.farben[k],f,Math.min(1,dt*2.5)));
  szene.rahmen=sp>2.55&&sp<3.32?klemm((sp-2.62)/.3):0;
  if(sp>2.94&&sp<3.32&&Math.abs(z-3)<.4&&!gelesen){gelesen=true;kopie.textContent=szene.uhr.txt;melde(pfad('M3 8.5l3.3 3.3L13 4.5').replace('<path','<path fill="none" stroke="#4fe0c0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"').replace('<svg','<svg width="15"'),T('Kopiert','Copied'),2600)}if(sp<2.5)gelesen=false;
  if(Math.abs(z-2)<.4&&Math.abs(sp-2)<.32)knipsen();if(sp<1.3&&fotos.length&&!knipst){fotos=[];ablage()}
  if(spielt&&!zieht){stelle+=dt;if(stelle>=lieder[lied][2])naechstes(1)}const an=stelle/lieder[lied][2];spur.value=an*1000;spur.style.setProperty('--w',an*100+'%');$('#von').textContent=mmss(stelle);$('#bis').textContent='-'+mmss(lieder[lied][2]-stelle);
  if(sp!==spAlt){spAlt=sp;saetze.forEach((s,k)=>{const d=sp-k,a=weich(1-(Math.abs(d)-.2)/.2);if(a<=0){s.style.visibility='hidden';s.style.opacity=0}else{s.style.visibility='visible';s.style.opacity=a;s.style.transform=ruhig?'':`translateY(${(-Math.sign(d)*(1-a)*34).toFixed(1)}px)`}})}
  vorhang.style.opacity=vorhangAn?weich(1.5-Math.abs(sp-4)*3.6)*.78:0;
  if(scrollY<tag.offsetHeight||gemalt!==szene.min){gemalt=szene.min;const f=css(mix(male(t),[6,10,22],.25));if(f!==bodenAlt)$('#mehr').style.background=bodenAlt=f}const unten=scrollY>tag.offsetHeight-60;const lf=unten?bodenAlt:'';if(lf!==untenAlt)$('#leiste').style.background=untenAlt=lf
  tier(dt,t);notch(dt,ms);if(offen&&tafeln.spiel.classList.contains('an')){pong(dt);malePong()}
  requestAnimationFrame(schritt)}
function messen(){tag.dataset.satz=Math.max(...saetze.map(s=>s.offsetHeight))+(W>760?H*.045:26);bauen()}
W=innerWidth;H=flaeche.offsetHeight||innerHeight;messen();let breiteAlt=innerWidth;addEventListener('resize',()=>{if(innerWidth!==breiteAlt||flaeche.offsetHeight!==H){breiteAlt=innerWidth;messen()}});
requestAnimationFrame(schritt);
