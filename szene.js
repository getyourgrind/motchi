"use strict";
const EN=document.documentElement.lang==="en",T=(de,en)=>EN?en:de;
// Die Landschaft: ein Tag, gezeichnet auf eine einzige Fläche. Keine Bibliothek, keine Bilder.
const $=s=>document.querySelector(s),klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),weich=x=>{x=klemm(x);return x*x*(3-2*x)};
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const K=[[0,0x060A1C,0x0F1A3E,0x22315F],[4.6,0x0B1230,0x252A5C,0x54467C],[5.6,0x26336F,0x8A5A8C,0xEE9A86],[6.6,0x4F74B8,0xF0A58C,0xFFDDA6],[8.5,0x3E86D4,0x8AC0F0,0xDDF0FC],[13,0x2D79CF,0x72B3EE,0xCDE8FB],[16,0x3B78C4,0x9BB9DE,0xF6DDB4],[17.6,0x3D55A2,0xE48578,0xFFC27A],[18.6,0x2A2562,0x9A4A83,0xF18A6C],[19.8,0x11163C,0x392E68,0x7C4B7E],[21,0x080D25,0x141E46,0x2C3566],[24,0x060A1C,0x0F1A3E,0x22315F]];
const rgb=v=>[v>>16&255,v>>8&255,v&255],mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],css=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
function himmel(min){const std=min/60,a=6.7,u=19.3,h=std<a?std/a*6:std>u?18+(std-u)/(24-u)*6:6+(std-a)/(u-a)*12;
  const i=Math.max(1,K.findIndex(k=>k[0]>=h)),p=K[i-1],q=K[i],t=(h-p[0])/(q[0]-p[0]),m=j=>mix(rgb(p[j]),rgb(q[j]),t),n=h>12?h-18:h+6;
  return{oben:m(1),mitte:m(2),unten:m(3),nacht:klemm(h<12?1-(h-4.4)/1.6:(h-18.3)/1.7),sonne:h>5.4&&h<18.6?(h-6)/12:null,mond:n>.2&&n<11.8?n/12:null}}
const wuerfel=s=>(a=0,b=1)=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return a+(b-a)*((t^t>>>14)>>>0)/4294967296};

const flaeche=$('#szene'),c=flaeche.getContext('2d',{alpha:false});
let gras=null,blumen=[],W=0,H=0,D=1,vorne=0,lagen=[],sterne=[],wolken=[],huette=null,funken=[];
const vorneY=x=>vorne+Math.sin(x/W*4.2+.6)*H*.018-Math.sin(x/W*Math.PI)*H*.012-(x/W)*H*.03;

function tanne(p,x,y,g,z){const n=5;for(let i=0;i<n;i++){const o=y-g*(.1+i*.155),r=g*(.25-i*.036)*z(.88,1.12);p.moveTo(x-r,o+g*.035);p.quadraticCurveTo(x-r*.35,o-g*.06,x,o-g*.245);p.quadraticCurveTo(x+r*.35,o-g*.06,x+r,o+g*.035);p.quadraticCurveTo(x,o-g*.02,x-r,o+g*.035)}p.rect(x-g*.02,y-g*.14,g*.04,g*.17)}

// Berge mit Licht- und Schattenseite, wie aus Papier geschnitten.
function berge(z,grund,hoch,zahl){const b=new Path2D,l=new Path2D,r=new Path2D,s=new Path2D,B=W+300;
  for(let i=0;i<zahl;i++){const x=-150+B*(i+z(.15,.85))/zahl,h=hoch*z(.55,1),w=h*z(.95,1.35),y=grund-h,k=[[0,0]];
    for(let j=1;j<=6;j++){const t=j/6;k.push([Math.sin(j*2.4+i)*w*.07*t+w*.1*t,h*t])}
    const zack=(p,d)=>{for(let j=1;j<=5;j++){const t=j/5;p.lineTo(x+d*w*(t+(j<5?z(-.045,.045):0)),y+h*(t+(j<5?z(-.02,.02):0)))}};
    b.moveTo(x,y);zack(b,1);b.lineTo(x+w,H);b.lineTo(x-w,H);b.lineTo(x-w,grund);b.closePath();
    for(const[p,d]of[[r,1],[l,-1]]){p.moveTo(x,y);k.forEach(q=>p.lineTo(x+q[0]*d*.9,y+q[1]));p.lineTo(x+d*w,grund);p.closePath()}
    if(h>hoch*.66){const t=.2;s.moveTo(x,y);s.lineTo(x+w*t,y+h*t);s.lineTo(x+w*t*.55,y+h*t*.86);s.lineTo(x+w*t*.2,y+h*t*1.25);s.lineTo(x-w*t*.25,y+h*t*.8);s.lineTo(x-w*t*.6,y+h*t*1.2);s.lineTo(x-w*t,y+h*t);s.closePath()}}
  return{b,l,r,s,grund,hoch}}

function huegel(z,f,baeume,gross){const b=new Path2D;b.moveTo(-160,H+60);for(let x=-160;x<=W+160;x+=8)b.lineTo(x,f(x));b.lineTo(W+160,H+60);b.closePath();
  const t=new Path2D;for(let i=0;i<baeume;i++){const x=z(-150,W+150),g=gross*z(.55,1.15);tanne(t,x,f(x)+g*.03,g,z)}return{b,t,grund:f(W/2),hoch:gross}}

function bauen(){W=innerWidth;H=flaeche.offsetHeight||innerHeight;D=Math.min(devicePixelRatio||1,2,Math.max(1,Math.sqrt(5.6e6/(W*H))));flaeche.width=W*D;flaeche.height=H*D;
  const s=$('#tag').dataset.satz|0;vorne=H-Math.max(H*.33,s+58);const z=wuerfel(41),e=vorne-H*.02;
  const f2=x=>e-H*.045+Math.sin(x/W*6+1)*H*.022+Math.sin(x/W*13)*H*.009,f3=x=>e+H*.012+Math.sin(x/W*3.4+3.6)*H*.03;
  lagen=[berge(z,e,Math.min(H*.36,W*.5),Math.max(4,W/300|0)),berge(z,e+H*.01,Math.min(H*.21,W*.32),Math.max(5,W/210|0)),huegel(z,f2,W/11|0,H*.055),huegel(z,f3,W/42|0,H*.1),huegel(z,vorneY,0,0)];
  const gross=new Path2D,g=Math.min(H*.5,W*.42);tanne(gross,W*.955,vorneY(W*.955)+g*.03,g,z);if(W>760){tanne(gross,W*.865,vorneY(W*.865)+6,g*.56,z);tanne(gross,W*1.01,vorneY(W)+10,g*.75,z)}lagen[4].t=gross;
  const hx=W*(W>760?.7:.6);huette={x:hx,y:Math.min(f3(hx)+H*.006,vorneY(hx)-H*.012),g:H*.058};
  gras=new Path2D;for(let i=0;i<W/7;i++){const x=z(0,W),y=vorneY(x)+2,h=z(5,15),n=z(-6,6);gras.moveTo(x-2,y);gras.quadraticCurveTo(x+n*.2,y-h*.6,x+n,y-h);gras.quadraticCurveTo(x+n*.4+1,y-h*.5,x+2,y);gras.closePath()}
  blumen=Array.from({length:W/20|0},()=>{const x=z(W>760?W*.44:0,W),t=z(0,1);return[x,vorneY(x)+(W>760?14+t*t*(H-vorne-50):z(8,24)),2+t*3.2,z(0,3)|0,z(0,6.3)]}).filter(b=>W<=760||b[0]<W*.84||b[1]>vorne+45);
  sterne=Array.from({length:Math.min(260,W*H/4200|0)},()=>[z(0,W),z(0,vorne),z(.5,1.5),z(0,6.3)]);
  wolken=Array.from({length:W>760?6:4},(_,i)=>({x:z(0,1),y:i===1?.43:z(.09,.34),g:i===1?.62:z(.55,1.25),v:z(.6,1.4),vorn:i===1?1:0,b:Array.from({length:6},()=>[z(-1,1),z(.35,1)])}));
  funken=Array.from({length:26},()=>[z(0,W),z(-60,40),z(0,6.3),z(.6,1.6)])}

function wolke(w,x,farbe,unten){const g=w.g*Math.min(W,1500)*.055,y=w.y*H;c.fillStyle=farbe;c.beginPath();c.roundRect(x-g*1.9,y-g*.32,g*3.8,g*.64,g*.32);w.b.forEach(([a,r])=>{c.moveTo(x+a*g*1.25+r*g*.62,y-g*.2);c.arc(x+a*g*1.25,y-g*.2-r*g*.2,r*g*.62,0,7)});c.fill();
  c.save();c.clip();c.fillStyle=unten;c.fillRect(x-g*2,y,g*4,g);c.restore()}

const zelle=['0','0',':','0','0'];
function uhr(min,t,s){const y=vorne-H*(W>760?.165:.2),g=Math.min(W*(W>760?.27:.35),H*.52,Math.max(60,(y-44)/.74)),txt=String(min/60|0).padStart(2,'0')+':'+String(min%60|0).padStart(2,'0');
  c.font=`700 ${g}px -apple-system,BlinkMacSystemFont,"SF Pro Display",system-ui,"Segoe UI",sans-serif`;c.textAlign='center';c.textBaseline='alphabetic';
  const b=g*.61,p=g*.3,ganz=4*b+p;let x=W/2-ganz/2-szene.mx*10;const v=c.createLinearGradient(0,y-g*.75,0,y);v.addColorStop(0,css(mix([255,255,255],s.oben,.06),.96));v.addColorStop(1,css(mix([255,255,255],s.unten,.42),.93));c.fillStyle=v;
  for(const z of txt){const w=z===':'?p:b;c.fillText(z,x+w/2,z===':'?y-g*.07:y);x+=w}
  return{x:W/2-ganz/2,y:y-g*.74,w:ganz,h:g*.78,txt}}

// Alles, was von außen gestellt wird.
const szene={min:432,mx:0,my:0,musik:0,farben:[[255,80,140],[120,90,255],[60,220,200]],rahmen:0,uhr:null};
let schnuppe=null;
function male(t){const s=himmel(szene.min),n=s.nacht;c.setTransform(D,0,0,D,0,0);
  let g=c.createLinearGradient(0,0,0,vorne);g.addColorStop(0,css(s.oben));g.addColorStop(.5,css(s.mitte));g.addColorStop(.95,css(s.unten));c.fillStyle=g;c.fillRect(0,0,W,H);
  if(n>.02){for(const[x,y,r,q]of sterne){c.globalAlpha=n*(.45+.45*Math.sin(t*1.3+q))*klemm(1.25-y/vorne);c.fillStyle='#fff';c.fillRect(x-szene.mx*4,y,r,r)}c.globalAlpha=1;
    if(!ruhig&&n>.8){if(!schnuppe&&Math.random()<.0025)schnuppe=[Math.random()*W*.7+W*.1,Math.random()*H*.2+30,t];if(schnuppe){const a=(t-schnuppe[2])/.8;if(a>1)schnuppe=null;else{const x=schnuppe[0]+a*260,y=schnuppe[1]+a*110,v=c.createLinearGradient(x-120,y-51,x,y);v.addColorStop(0,'#fff0');v.addColorStop(1,css([255,255,255],1-a));c.strokeStyle=v;c.lineWidth=2;c.beginPath();c.moveTo(x-120,y-51);c.lineTo(x,y);c.stroke()}}}}
  if(szene.musik>.01)for(let b=0;b<3;b++){const f=szene.farben[b],y0=H*(.1+b*.07);c.globalAlpha=szene.musik;for(let k=0;k<2;k++){const v=c.createLinearGradient(0,y0-H*.12,0,y0+H*.34);v.addColorStop(0,css(f,0));v.addColorStop(.38,css(f,k?.34:.24));v.addColorStop(1,css(f,0));c.fillStyle=v;c.beginPath();
      const w=x=>Math.sin(x/W*5+t*.35*(b+1)*.6+b*2+k*.35)*H*.06+Math.sin(x/W*11-t*.5+b)*H*.022;c.moveTo(0,y0+w(0)-H*.12);for(let x=0;x<=W+20;x+=20)c.lineTo(x,y0+w(x)-H*(.12-k*.05));for(let x=W+20;x>=0;x-=20)c.lineTo(x,y0+w(x)+H*(.34-k*.1));c.fill()}c.globalAlpha=1}
  let licht=0;
  if(s.sonne!==null){const a=s.sonne,x=W*(.1+.8*a),y=vorne-H*.02-Math.sin(Math.PI*a)*H*.56,f=mix([255,248,222],[255,150,84],klemm(1-Math.sin(Math.PI*klemm(a))*1.5)),r=Math.min(W,H)*.052;licht=a*2-1;
    g=c.createRadialGradient(x,y,0,x,y,H*.6);g.addColorStop(0,css(f,.6));g.addColorStop(.3,css(f,.2));g.addColorStop(1,css(f,0));c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle=css(f);c.beginPath();c.arc(x,y,r,0,7);c.fill()}
  if(s.mond!==null&&n>.02){const a=s.mond,x=W*(.14+.7*a),y=H*.42-Math.sin(Math.PI*a)*H*.25,r=Math.min(W,H)*.045;c.globalAlpha=n;g=c.createRadialGradient(x,y,0,x,y,r*7);g.addColorStop(0,'#fff3d03a');g.addColorStop(1,'#fff3d000');c.fillStyle=g;c.fillRect(x-r*7,y-r*7,r*14,r*14);
    c.fillStyle='#fff4d6';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#e9d9b4';for(const[a,b,q]of[[-.35,-.2,.22],[.25,.3,.28],[.3,-.4,.13],[-.2,.45,.12]]){c.beginPath();c.arc(x+a*r,y+b*r,q*r,0,7);c.fill()}c.globalAlpha=1}
  const wf=css(mix(mix([255,255,255],s.unten,.25),s.oben,n*.82),.95-n*.35),wu=css(mix(s.mitte,[255,255,255],.35*(1-n)),.5-n*.2);
  const zieh=vorn=>wolken.forEach(w=>{if(w.vorn!==vorn)return;const B=W+700;let x=(w.x*B+(ruhig?0:t*7*w.v)+szene.min*w.v*2.2)%B-350;c.globalAlpha=vorn?.95-n*.5:.5-n*.28;wolke(w,x-szene.mx*(vorn?22:8),wf,wu);c.globalAlpha=1});
  zieh(0);szene.uhr=uhr(szene.min,t,s);zieh(1);
  const nah=mix([20,50,47],[9,14,30],n),fern=mix(s.unten,s.oben,.42+n*.1),dunst=mix(s.unten,s.mitte,.35),T=[.12,.34,.6,.8,1];
  // Berge und Wald stehen still. Jede Ebene ist ein fertiges Bild und wird nur neu gemalt, wenn sich das Licht aendert.
  const stand=szene.min.toFixed(1);let eine=false;
  for(let k=0;k<5;k++){const i=(reihe+k)%5,l=lagen[i];if(l.stand===stand||(eine&&l.bild))continue;const neu=!l.bild;ebene(l,i,s,mix(fern,nah,T[i]),nah,dunst,licht,n);l.stand=stand;if(!neu){eine=true;reihe=i+1}}
  lagen.forEach((l,i)=>{const x=-szene.mx*[5,11,18,26,0][i],y=-szene.my*[2,4,6,8,0][i];c.drawImage(l.bild,x-60,y+l.o,W+120,l.u-l.o);if(i===3){c.save();c.translate(x,y);haus(t,n,mix(fern,nah,T[3]),s);c.restore()}});
  for(const[x,y,r,f,q]of blumen){const w=ruhig?0:Math.sin(t*1.1+q)*r*.5,h=r*4.2;c.strokeStyle=css(mix(nah,[120,170,120],.35));c.lineWidth=r*.4;c.beginPath();c.moveTo(x,y+h);c.quadraticCurveTo(x,y+h*.4,x+w,y);c.stroke();c.fillStyle=css(mix([[255,196,92],[255,139,118],[244,238,226]][f],nah,.12+n*.5));c.beginPath();for(let k=0;k<5;k++){const a=k*1.257+q;c.moveTo(x+w+Math.cos(a)*r*.75+r*.62,y+Math.sin(a)*r*.75);c.arc(x+w+Math.cos(a)*r*.75,y+Math.sin(a)*r*.75,r*.62,0,7)}c.fill();c.fillStyle=css(nah);c.beginPath();c.arc(x+w,y,r*.38,0,7);c.fill()}
  if(n<.35&&!ruhig){c.strokeStyle=css(nah,.65*(1-n*2.8));c.lineWidth=1.7;c.lineCap='round';c.beginPath();for(let i=0;i<5;i++){const x=(t*26+i*31+(i%2)*14+W*.2)%(W+400)-200,y=H*.27+i%3*15+Math.sin(t*.7+i)*8,f=Math.sin(t*7+i*1.4)*4;c.moveTo(x-8,y-f);c.quadraticCurveTo(x-3,y-4,x,y);c.quadraticCurveTo(x+3,y-4,x+8,y-f)}c.stroke()}
  if(n>.3)for(const[x,y,q,v]of funken){const a=Math.sin(t*v+q);if(a<0)continue;const px=x+Math.sin(t*.4*v+q)*36,py=vorneY(px)+y+Math.cos(t*.5+q)*14;c.fillStyle=css([255,220,120],a*(n-.3));c.beginPath();c.arc(px,py,1.9,0,7);c.fill();c.fillStyle=css([255,210,100],a*(n-.3)*.16);c.beginPath();c.arc(px,py,8,0,7);c.fill()}
  if(szene.rahmen>0){const u=szene.uhr,a=weich(szene.rahmen),x=Math.max(8,u.x-16),y=u.y-10,w=Math.min(W-16,u.w+32)*a,h=(vorne-H*.1-y)*a;c.fillStyle='#ffffff24';c.fillRect(x,y,w,h);c.strokeStyle='#fff';c.lineWidth=1.5;c.strokeRect(x,y,w,h);c.beginPath();c.moveTo(x+w-13,y+h);c.lineTo(x+w+13,y+h);c.moveTo(x+w,y+h-13);c.lineTo(x+w,y+h+13);c.stroke()}
  return nah}
let reihe=0;
function ebene(l,i,s,f,nah,dunst,licht,n){if(!l.bild){l.o=Math.max(0,Math.floor(vorne-H*[.44,.32,.24,.24,.56][i]));l.u=i===4?H:Math.min(H,Math.ceil(vorne+H*.12));l.bild=document.createElement('canvas');l.bild.width=(W+120)*D;l.bild.height=(l.u-l.o)*D}
  const c=l.bild.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,l.bild.width,l.bild.height);c.setTransform(D,0,0,D,60*D,-l.o*D);
  if(l.l){c.fillStyle=css(f);c.fill(l.b);const kraft=(1-n*.55)*[.2,.17][i],hell=mix(s.unten,[255,255,255],.5);c.save();c.clip(l.b);
    c.fillStyle=css([10,14,45],kraft*klemm(.5-licht));c.fill(l.r);c.fillStyle=css([10,14,45],kraft*klemm(.5+licht));c.fill(l.l);
    c.fillStyle=css(hell,kraft*1.1*klemm(.5+licht));c.fill(l.r);c.fillStyle=css(hell,kraft*1.1*klemm(.5-licht));c.fill(l.l);
    if(!i){c.fillStyle=css(mix([255,255,255],s.unten,.25+n*.4),.8-n*.45);c.fill(l.s)}c.restore()}
  else{c.fillStyle=css(f);c.fill(l.b);c.fillStyle=css(i==4?mix(f,[4,10,16],.35):mix(f,nah,.25));c.fill(l.t)}
  if(i<4){const h=H*[.2,.13,.09,.09][i],y=vorne-H*.02,g=c.createLinearGradient(0,y-h,0,y+h*.7);g.addColorStop(0,css(dunst,0));g.addColorStop(1,css(dunst,[.62,.5,.34,.2][i]*(1-n*.35)));c.fillStyle=g;c.fillRect(-60,y-h,W+120,h*2.4)}else{c.fillStyle=css(nah);c.fill(gras)}}
function haus(t,n,f,s){const{x,y,g}=huette,w=mix(f,[70,34,30],.55),l=klemm((n-.05)*3);c.fillStyle=css(w);c.fillRect(x-g*.62,y-g*.62,g*1.24,g*.7);c.fillStyle=css(mix(w,[0,0,0],.3));c.fillRect(x+g*.12,y-g*.62,g*.5,g*.7);
  c.fillStyle=css(mix(w,[8,8,20],.62));c.beginPath();c.moveTo(x-g*.82,y-g*.55);c.lineTo(x-g*.34,y-g*1.12);c.lineTo(x+g*.4,y-g*1.12);c.lineTo(x+g*.82,y-g*.55);c.fill();c.fillRect(x+g*.2,y-g*1.36,g*.15,g*.34);
  const fe=css(mix(mix(f,s.unten,.4),[255,205,110],l));if(l>0){const r=c.createRadialGradient(x-g*.2,y-g*.25,0,x-g*.2,y-g*.25,g*2.4);r.addColorStop(0,css([255,190,90],.42*l));r.addColorStop(1,css([255,190,90],0));c.fillStyle=r;c.fillRect(x-g*3,y-g*3,g*6,g*4)}
  c.fillStyle=fe;c.fillRect(x-g*.42,y-g*.42,g*.26,g*.27);c.fillRect(x+g*.27,y-g*.42,g*.2,g*.27);
  if(!ruhig)for(let i=0;i<5;i++){const a=(t*.16+i/5)%1;c.fillStyle=css(mix([255,255,255],s.mitte,.45),(1-a)*.34);c.beginPath();c.arc(x+g*.28+Math.sin(a*5+t*.3)*g*.22+a*g*.7,y-g*1.4-a*g*2,g*(.08+a*.26),0,7);c.fill()}}
