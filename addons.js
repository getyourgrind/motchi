"use strict";
const EN=document.documentElement.lang==="en",T=(de,en)=>EN?en:de;
const $=(s,e=document)=>e.querySelector(s),ruhig=matchMedia('(prefers-reduced-motion:reduce)');

// --- Hinzufügen: Motchi fragt selbst noch einmal nach. Fehlt es oder ist es zu alt, passiert nichts, darum der Knopf.
const mac=/Mac/.test(navigator.platform)&&navigator.maxTouchPoints<2;
document.querySelectorAll('.dazu').forEach(a=>{const h=document.createElement('div');h.className='hinweis';h.setAttribute('role','status');a.after(h);
  a.addEventListener('click',e=>{if(!mac){e.preventDefault();h.innerHTML=T('<p>Das geht nur auf dem Mac. Öffne dort motchi.app/addons.</p>','<p>This only works on a Mac. Open motchi.app/addons there.</p>');return}
    h.innerHTML=T('<p><b>Schau hoch.</b> Motchi fragt dich oben in der Notch.</p><p>Tut sich nichts? Dann ist dein Motchi zu alt oder noch nicht da.</p><a href="https://github.com/getyourgrind/motchi/releases/latest/download/Motchi.dmg">Neues Motchi laden</a>','<p><b>Look up.</b> Motchi is asking you up in the notch.</p><p>Nothing happens? Then your Motchi is too old or not installed yet.</p><a href="https://github.com/getyourgrind/motchi/releases/latest/download/Motchi.dmg">Get the latest Motchi</a>')})});

// --- Passt rein
{const b=$('.brocken'),o=$('output',b),s=$('#passt .spiel');let laeuft=0;
b.addEventListener('click',()=>{if(laeuft)return;laeuft=1;b.classList.add('klein');const t0=performance.now(),weg=s.clientWidth-130;b.style.translate=weg+'px 0';
  requestAnimationFrame(function zahl(t){const k=Math.min(1,Math.max(0,(t-t0)/550));o.textContent=(84-74.2*k).toLocaleString(T('de-DE','en-US'),{maximumFractionDigits:k<1?0:1})+' MB';if(k<1)requestAnimationFrame(zahl)});
  setTimeout(()=>{b.classList.remove('klein');b.style.translate='';o.textContent='84 MB';laeuft=0},4200)})}

// --- Mischpult
{const s=$('#misch'),B=[...s.querySelectorAll('.box')].map((b,n)=>({m:$('i',b),r:$('input',b),o:$('output',b),takt:[320,470,610][n]}));let sicht=false,lauf=0;
const male=z=>{B.forEach(b=>{const v=b.r.value/100,k=ruhig.matches?.5:Math.pow(Math.abs(Math.sin(z/b.takt)),6);b.m.style.scale=.55+v*(.45+k*.5)});lauf=sicht&&!ruhig.matches?requestAnimationFrame(male):0};
B.forEach(b=>b.r.addEventListener('input',()=>{b.o.textContent=b.r.value==='0'?T('Still','Muted'):b.r.value+T(' %','%');if(!lauf)male(performance.now())}));
new IntersectionObserver(([e])=>{sicht=e.isIntersecting;cancelAnimationFrame(lauf);male(performance.now())}).observe(s)}

// --- Spickzettel
{const s=$('#spick'),l=$('.lauf',s),p=$('p',l),b=$('.vorlesen',s),r=$('input',s),worte=p.textContent.trim().split(/\s+/).length;let y=0,an=0,t0=0;
const setz=()=>p.style.transform=`translateY(${-y}px)`,lauf=t=>{const h=p.offsetHeight;y+=Math.min(100,t-t0)/1000*h/(worte/r.value*60);t0=t;if(y>=h){y=0;an=0;b.textContent=T('Noch mal','Again');return setz()}setz();an=requestAnimationFrame(lauf)};
b.addEventListener('click',()=>{if(an){cancelAnimationFrame(an);an=0;b.textContent=T('Weiter','Resume');return}t0=performance.now();b.textContent=T('Anhalten','Pause');an=requestAnimationFrame(lauf)})}

// --- Putzmodus
{const s=$('#putz'),m=$('.mac',s),z=$('.zeile span',s),b=$('.sperren',s),f=$('.tasten',s);let uhr=0,text='';
f.innerHTML=T(['QWERTZUIOP','ASDFGHJKL','YXCVBNM'],['QWERTYUIOP','ASDFGHJKL','ZXCVBNM']).map(r=>'<div>'+[...r].map(c=>`<button aria-label="${T('Taste','Key')} ${c}">${c}</button>`).join('')+'</div>').join('');
const tipp=t=>{t.classList.add('runter');setTimeout(()=>t.classList.remove('runter'),130);if(!uhr){text=(text+t.textContent.toLowerCase()).slice(-40);z.textContent=text}};
f.addEventListener('pointerover',e=>{const t=e.target.closest('button');if(t&&(e.pointerType==='mouse'))tipp(t)});
f.addEventListener('click',e=>{const t=e.target.closest('button');if(t)tipp(t)});
const auf=()=>{clearInterval(uhr);uhr=0;m.classList.remove('zu');text='';z.textContent='';b.textContent=T('Putzmodus an','Start cleaning mode')};
b.addEventListener('click',()=>{if(uhr)return auf();let n=10;m.classList.add('zu');z.textContent=n;b.textContent=T('Wisch jetzt noch mal drüber','Now wipe over it again');uhr=setInterval(()=>{if(--n<=0)auf();else z.textContent=n},1000)})}

// --- Stummtaste
{const s=$('#stumm'),b=$('.mikro',s),w=[...s.querySelectorAll('.wellen i')],t=$('.sagt',s);let aus=false,sicht=false,lauf=0;
const male=z=>{w.forEach((i,n)=>i.style.scale='1 '+(aus?.06:ruhig.matches?.3+.4*Math.abs(Math.sin(n)):.15+.8*Math.abs(Math.sin(z/210+n*1.7)*Math.sin(z/530+n*.6))));lauf=sicht&&!aus&&!ruhig.matches?requestAnimationFrame(male):0};
b.addEventListener('click',()=>{aus=!aus;b.setAttribute('aria-pressed',aus);s.classList.toggle('aus',aus);t.textContent=aus?T('Niemand hört dich','Nobody can hear you'):T('Alle hören dich','Everyone can hear you');cancelAnimationFrame(lauf);male(performance.now())});
new IntersectionObserver(([e])=>{sicht=e.isIntersecting;cancelAnimationFrame(lauf);male(performance.now())}).observe(s)}

// --- App-Sets
{const s=$('#sets'),f=$('.apps',s),k=[...s.querySelectorAll('.wahl button')];
const A={Kalender:['#fff','<path d="M22 26h48v44H22z" fill="#eee"/><path d="M22 22h48v14H22z" fill="#e5322d"/>'],Notizen:['#ffd84d','<path d="M24 34h44M24 47h44M24 60h26" stroke="#6b5200" stroke-width="5" stroke-linecap="round"/>'],Rechner:['#3a3d44','<path d="M30 32h32" stroke="#fff" stroke-width="9" stroke-linecap="round"/><g fill="#ff9f3c"><circle cx="30" cy="52" r="5"/><circle cx="46" cy="52" r="5"/><circle cx="62" cy="52" r="5"/><circle cx="30" cy="67" r="5"/><circle cx="46" cy="67" r="5"/><circle cx="62" cy="67" r="5"/></g>'],Browser:['#e9f3ff','<circle cx="46" cy="46" r="25" fill="#2f7fe0"/><path d="M60 32L50 50 32 60 42 42z" fill="#fff"/>'],
  Musik:['#ff4f6d','<path d="M37 62V32l26-6v30" fill="none" stroke="#fff" stroke-width="5"/><circle cx="31" cy="62" r="7" fill="#fff"/><circle cx="57" cy="56" r="7" fill="#fff"/>'],Spiel:['#2ec26b','<path d="M22 58c0-26 6-26 24-26s24 0 24 26c0 12-12 8-15-2H37c-3 10-15 14-15 2z" fill="#fff"/><path d="M36 40v10M31 45h10" stroke="#2ec26b" stroke-width="4"/><circle cx="58" cy="45" r="4" fill="#2ec26b"/>'],Chat:['#8fd3ff','<path d="M22 28h48v30H44L32 70V58H22z" fill="#17294f"/>'],Filme:['#16181d','<path d="M34 28l32 18-32 18z" fill="#ff9f3c"/>'],Buch:['#ff9f3c','<path d="M46 32c-8-6-16-6-24-4v34c8-2 16-2 24 4 8-6 16-6 24-4V28c-8-2-16-2-24 4z" fill="#fff"/><path d="M46 32v34" stroke="#c96f12" stroke-width="3"/>']};
const E={Kalender:'Calendar',Notizen:'Notes',Rechner:'Calculator',Browser:'Browser',Musik:'Music',Spiel:'Game',Chat:'Chat',Filme:'Movies',Buch:'Book'};
const S={Schule:['Kalender','Notizen','Rechner','Browser','Musik'],Zocken:['Spiel','Chat','Musik'],Abends:['Filme','Buch','Chat']};
const zeig=n=>{f.innerHTML=S[n].map(a=>`<div><svg viewBox="0 0 92 92" aria-hidden="true"><rect width="92" height="92" rx="21" fill="${A[a][0]}"/>${A[a][1]}</svg>${EN?E[a]:a}</div>`).join('');if(!ruhig.matches)[...f.children].forEach((d,i)=>d.animate({opacity:[0,1],scale:[.3,1.08,1]},{duration:420,delay:i*70,fill:'backwards',easing:'ease-out'}))};
k.forEach(b=>b.addEventListener('click',()=>{k.forEach(x=>x.setAttribute('aria-pressed',x===b));zeig(Object.keys(S)[k.indexOf(b)])}));zeig('Schule')}

// --- Krachmacher
{const h=$('.haufen'),b=$('.finden'),N=T(['Mail','Referat','Karten','Rezept','Browser','Fotos','Spiel','Video','Notizen','Chat','Musik','Wetter'],['Mail','Report','Maps','Recipe','Browser','Photos','Game','Video','Notes','Chat','Music','Weather']),L=T(['Browser','Spiel','Video','Chat','Musik'],['Browser','Game','Video','Chat','Music']);let zuletzt='';
h.innerHTML=N.map(n=>`<div>${n}</div>`).join('');
b.addEventListener('click',()=>{if(h.classList.contains('da')){h.classList.remove('da');b.textContent=T('Wer macht hier Krach?','Who is making that noise?');return}
  const w=L.filter(n=>n!==zuletzt),n=zuletzt=w[Math.random()*w.length|0];[...h.children].forEach(d=>d.classList.toggle('laut',d.textContent===n));h.classList.add('da');b.textContent=T(`${n} war's. Noch mal`,`It was ${n}. Again`)})}

// --- Link-Putzer: dieselben Regeln wie in Motchi
{const e=$('#lang'),b=$('.putzen'),z=$('.sauber'),immer=/^(utm_.*|fbclid|gclid|gclsrc|dclid|gbraid|wbraid|msclkid|yclid|ttclid|twclid|igshid|igsh|mc_cid|mc_eid|_ga|_gl|mkt_tok|vero_id|oly_anon_id|oly_enc_id|_hsenc|_hsmi|srsltid)$/i;
const orte=[[/(^|\.)(youtube\.com|youtu\.be)$/,/^(si|feature|pp)$/i],[/(^|\.)spotify\.com$/,/^(si|context|nd)$/i],[/(^|\.)(x|twitter)\.com$/,/^(s|t|ref_src|ref_url)$/i],[/(^|\.)tiktok\.com$/,/^(_t|_r|is_from_webapp|sender_device|web_id|is_copy_url)$/i],[/(^|\.)reddit\.com$/,/^(share_id|rdt)$/i],[/(^|\.)linkedin\.com$/,/^(trk|trackingid|rcm)$/i]];
b.addEventListener('click',()=>{z.textContent='';const t=e.value.trim();let u;try{u=new URL(t);if(!/^https?:$/.test(u.protocol))throw 0}catch{z.textContent=T('Das ist kein Link.','That is not a link.');return}
  const teil=(s,weg)=>{const x=document.createElement(weg?'s':'span');x.textContent=s;z.append(x)},a=/^(www\.)?amazon\.(com|[a-z]{2}|com?\.[a-z]{2})$/.test(u.hostname)&&u.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:\/|$)/);
  const [vorne,...r]=t.split('#')[0].split('?'),p=r.join('?').split('&').filter(Boolean),hash=t.includes('#')?t.slice(t.indexOf('#')):'';
  const weg=q=>{const n=q.split('=')[0];return a?!/^(th|psc)$/.test(n):immer.test(n)||orte.some(([h,m])=>h.test(u.hostname)&&m.test(n))},bleibt=p.filter(q=>!weg(q)),raus=p.filter(weg),kurz=a?u.origin+'/dp/'+a[1]:vorne;
  const neu=kurz+(bleibt.length?'?'+bleibt.join('&'):'')+hash;if(neu===t){z.textContent=T('Der ist schon sauber.','That one is already clean.');return}e.value=neu;teil(T('Weg damit: ','Gone: '));teil((kurz!==vorne?vorne.slice(u.origin.length)+' ':'')+raus.join(' '),true)})}

// --- Staub
{const f=$('.fenster'),l=$('canvas',f),c=l.getContext('2d');let B=0,H=0,weg=new Set,alt=null,warte=0;
const zufall=(a,b)=>a+Math.random()*(b-a);
function netz(x,y,dx,dy,r){const p=(i,d)=>{const a=i/5*Math.PI/2,w=1+.12*Math.sin(i*2.3);return[x+dx*Math.cos(a)*d*w,y+dy*Math.sin(a)*d*w]};c.beginPath();
  for(let i=0;i<6;i++){c.moveTo(x,y);c.lineTo(...p(i,r))}
  for(let g=1;g<6;g++)for(let i=0;i<5;i++){const d=r*g/5.6,a=p(i,d),z=p(i+1,d),m=[(a[0]+z[0])/2,(a[1]+z[1])/2];c.moveTo(...a);c.quadraticCurveTo(m[0]+(x-m[0])*.16,m[1]+(y-m[1])*.16,...z)}c.stroke()}
function stauben(){const d=Math.min(devicePixelRatio||1,2);B=f.clientWidth;H=f.clientHeight;l.width=B*d;l.height=H*d;c.setTransform(d,0,0,d,0,0);weg=new Set;alt=null;
  c.fillStyle='rgba(188,178,160,.72)';c.fillRect(0,0,B,H);
  for(let i=0;i<B*H/22;i++){const g=zufall(120,240)|0;c.fillStyle=`rgba(${g},${g*.97|0},${g*.9|0},${zufall(.08,.45)})`;c.fillRect(zufall(0,B),zufall(0,H),zufall(.6,1.9),zufall(.6,1.9))}
  c.lineWidth=1;for(let i=0;i<B*H/6000;i++){const x=zufall(0,B),y=zufall(0,H);c.strokeStyle=`rgba(80,74,66,${zufall(.3,.6)})`;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+zufall(-14,14),y+zufall(-14,14),x+zufall(-14,14),y+zufall(-14,14));c.stroke()}
  c.strokeStyle='rgba(255,255,255,.9)';c.shadowColor='#0008';c.shadowBlur=2;const r=Math.min(B,H)*.5;netz(0,0,1,1,r);netz(B,H,-1,-1,r);
  const x=B*.74,y=H*.42;c.beginPath();c.moveTo(x,0);c.lineTo(x,y);c.stroke();c.shadowBlur=0;c.fillStyle=c.strokeStyle='#201d1a';c.lineWidth=1.8;
  c.beginPath();c.ellipse(x,y,8,9,0,0,7);c.ellipse(x,y+11,5,5,0,0,7);c.fill();c.beginPath();for(const s of[-1,1])for(let i=0;i<4;i++){const k=y-3+i*4;c.moveTo(x+s*5,k);c.lineTo(x+s*14,k+(i<2?-7:5));c.lineTo(x+s*18,k+(i<2?0:13))}c.stroke();
  l.style.opacity=1}
function wische(e){const b=f.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;if(warte)return;const v=alt||[x,y],n=Math.max(1,Math.hypot(x-v[0],y-v[1])/16|0),r=Math.max(34,B*.075);alt=[x,y];c.globalCompositeOperation='destination-out';
  for(let i=0;i<=n;i++){const X=v[0]+(x-v[0])*i/n,Y=v[1]+(y-v[1])*i/n,g=c.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba(0,0,0,.9)');g.addColorStop(.6,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(X-r,Y-r,2*r,2*r);
    for(let a=0;a<14;a++)for(let q=0;q<9;q++)if(Math.hypot((a+.5)*B/14-X,(q+.5)*H/9-Y)<r)weg.add(a+q*14)}
  c.globalCompositeOperation='source-over';if(weg.size>14*9*.62){l.style.opacity=0;warte=setTimeout(()=>{warte=0;stauben()},6000)}}
f.addEventListener('pointermove',wische);f.addEventListener('pointerleave',()=>alt=null);f.addEventListener('pointerdown',e=>{alt=null;wische(e)});
stauben();let b=innerWidth;addEventListener('resize',()=>{if(innerWidth!==b){b=innerWidth;clearTimeout(warte);warte=0;stauben()}})}

// --- Drama-Akku
{const s=$('#drama'),r=$('input',s),o=$('output',s),saft=$('#saft'),mund=$('#mund'),rede=$('.rede',s),dunkel=$('.dunkel',s),akku=$('.akku svg',s),chor=new Audio('/chor.m4a');chor.preload='none';chor.volume=.5;
const SAETZE=T(["Das war's also. Fünf Prozent.",'Ich habe alle deine Tabs geliebt. Na gut. Fast alle.','Sag dem Ladekabel, ich habe es immer vermisst.','Ich sehe ein Licht … nein. Das ist nur die Tastatur.','Leb wohl.'],["So this is it. Five percent.",'I loved all of your tabs. Okay. Almost all.','Tell the charger I always missed it.',"I see a light … no. That's just the keyboard.",'Farewell.']);
let vorher=+r.value,uhr=[],lauf=0;
const halt=()=>{uhr.forEach(clearTimeout);uhr=[];dunkel.getAnimations().forEach(a=>a.cancel());dunkel.style.background='';rede.textContent='';chor.pause()},spaeter=(f,t)=>uhr.push(setTimeout(f,t));
// Höchstens anderthalb Wechsel pro Sekunde, das ist auch für empfindliche Augen in Ordnung.
const licht=(w,t)=>dunkel.animate({opacity:ruhig.matches?[0,Math.max(...w)*.6,0]:w},{duration:t,easing:'ease-in-out'});
function zeige(){const p=+r.value;o.textContent=p+T(' %','%');saft.setAttribute('width',Math.max(16,210*p/100));saft.setAttribute('rx',Math.min(24,Math.max(8,105*p/100)));saft.setAttribute('fill',p<=10?'#ff3b30':p<=20?'#ffb340':'#4cd964');const b=Math.max(-16,Math.min(18,(p-25)*.6));mund.setAttribute('d',`M98 ${82-Math.min(0,b)*.6}q22 ${b} 44 0`)}
function spiele(p){for(const[g,n]of[[5,'rede'],[10,'frost'],[20,'flackern']])if(vorher>g&&p<=g){halt();
  if(n==='flackern'){licht([0,.5,.1,.62,.15,.55,0],2800);rede.textContent=T('Wer hat das Licht angefasst?','Who touched the lights?');spaeter(()=>rede.textContent='',3000)}
  if(n==='frost'){licht([0,.6,.25,.7,.3,.6,0],4200);rede.textContent=T('Mir wird ganz kalt …',"I'm getting so cold …");if(!ruhig.matches)akku.animate({translate:['0','-3px','3px','-2px','2px','0']},{duration:260,iterations:12});spaeter(()=>rede.textContent='',4200)}
  if(n==='rede'){dunkel.animate({opacity:[0,.72,.72,0]},{duration:SAETZE.length*3000,easing:'ease-in-out'});SAETZE.forEach((t,i)=>spaeter(()=>rede.textContent=t,i*2900));spaeter(()=>rede.textContent='',SAETZE.length*2900+400)}break}vorher=p}
r.addEventListener('input',()=>{cancelAnimationFrame(lauf);if(+r.value>vorher&&uhr.length)halt();zeige();spiele(+r.value)});
$('.kabel',s).addEventListener('click',()=>{halt();cancelAnimationFrame(lauf);chor.currentTime=0;chor.play().catch(()=>{});rede.textContent=T('Strom!','Power!');dunkel.style.background='radial-gradient(circle at 40% 0,#fff3c4,#ffd66b99 45%,#0000 75%)';dunkel.animate({opacity:[0,.75,.6,0]},{duration:5400,easing:'ease-in-out'});spaeter(halt,5700);
  const a=+r.value,t0=performance.now();(function voll(t){const k=Math.min(1,Math.max(0,(t-t0)/2600));r.value=vorher=Math.round(a+(100-a)*k);zeige();if(k<1)lauf=requestAnimationFrame(voll)})(t0)});zeige()}

// --- Papierflieger
{const s=$('#flieger .spiel'),d=$('.datei',s),paul=$('.paul',s),pap=$('.papier',s),teile=[...pap.children];let zieht=null,fliegt=false;
const U=[[[-30,0],[-30,-23],[30,-23],[30,0]],[[-30,0],[-30,-23],[10,-23],[32,0]],[[-26,-5],[-32,-26],[-31,-25],[36,0]]],L=[[[-30,0],[-30,23],[30,23],[30,0]],[[-30,0],[-30,23],[10,23],[32,0]],[[-26,2],[-30,15],[-29,14],[36,0]]],K=[[[-30,0],[-30,0],[30,0]],[[-30,0],[-30,0],[32,0]],[[-26,-5],[-20,11],[36,0]]];
const weich=k=>k*k*(3-2*k),misch=(F,k)=>{const i=k<.45?0:1,t=weich(i?Math.max(0,(k-.55)/.45):k/.45);return'M'+F[i].map((p,n)=>p.map((v,m)=>v+(F[i+1][n][m]-v)*t).join(' ')).join('L')+'z'};
const falte=k=>[L,K,U].forEach((F,i)=>teile[i].setAttribute('d',misch(F,k)));
function wirf(){if(fliegt)return;fliegt=true;const b=s.getBoundingClientRect(),v=d.getBoundingClientRect(),z=$('.notch',s).getBoundingClientRect(),A=[v.left+v.width/2-b.left,v.top+v.height*.4-b.top],Z=[z.left+z.width/2-b.left,z.top+4-b.top];
  const landen=()=>{pap.style.visibility='hidden';paul.classList.add('da');setTimeout(()=>{paul.classList.remove('da');d.style.transform='';d.style.opacity=1;fliegt=false},2600)};d.style.opacity=0;if(ruhig.matches)return landen();
  pap.style.visibility='visible';const C1=[A[0]-60,A[1]-190],C2=[Z[0]-90,Z[1]-150],P=(k,m)=>(1-k)**3*A[m]+3*(1-k)**2*k*C1[m]+3*(1-k)*k*k*C2[m]+k**3*Z[m],t0=performance.now();
  requestAnimationFrame(function flug(t){const e=Math.max(0,t-t0);if(e<750){falte(e/750);pap.style.transform=`translate(${A[0]}px,${A[1]}px)`}else{const k=weich(Math.min(1,(e-750)/1500)),q=Math.min(.999,k+.01),w=Math.atan2(P(q,1)-P(q-.01,1),P(q,0)-P(q-.01,0));falte(1);pap.style.transform=`translate(${P(k,0)}px,${P(k,1)}px) rotate(${w*Math.min(1,k*9)}rad) scale(${k>.86?1-(k-.86)*5:1})`;if(k>=1)return landen()}requestAnimationFrame(flug)})}
d.addEventListener('pointerdown',e=>{if(fliegt||e.button)return;zieht=[e.clientX,e.clientY,0];d.setPointerCapture(e.pointerId)});
d.addEventListener('pointermove',e=>{if(!zieht)return;const x=e.clientX-zieht[0],y=e.clientY-zieht[1];zieht[2]=Math.max(zieht[2],Math.hypot(x,y));d.style.transform=`translate(${x}px,${y}px)`});
d.addEventListener('pointerup',e=>{if(!zieht)return;const x=e.clientX-zieht[0],weit=zieht[2];zieht=null;if(weit<6||x>70)wirf();else d.style.transform=''});
d.addEventListener('pointercancel',()=>{zieht=null;d.style.transform=''});
// Mit der Tastatur kommt ein Klick ohne Zeiger.
d.addEventListener('click',e=>{if(!e.detail)wirf()})}
