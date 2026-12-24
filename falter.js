'use strict';
/* =========================================================
   Kapitel 5: Spielautomat „Letzte Lieferung“ (HSM_ARCADE.auf()/zu()), geöffnet über den Automaten der Nudelbar,
   und der Nachtfunk (HSM_FUNK, Knopf/T): Gruppenchat der Nachtfalter, wächst mit dem Einräumen.
   Rekord in S.arcade, Stand der Nachrichten in S.funk {Level: Stufe 1..3, gelesen}. Stile in papier.css.
   ========================================================= */
window.HSM_ARCADE=(()=>{
if(!window.NEON) return null;
const EL=(t,c,x,p)=>{ const e=document.createElement(t); if(c) e.className=c; if(x!==undefined) e.textContent=x; if(p) p.appendChild(e); return e; };
const W=320, H=200, HOR=78, box=EL('div'); box.id='arcade'; box.hidden=true; document.body.appendChild(box); ['pointerdown','wheel','contextmenu'].forEach(k=>box.addEventListener(k,e=>e.stopPropagation()));
const C={gelb:'#f4e02c',pink:'#ff3d8b',cyan:'#2fe0e6',gruen:'#8cf03c',viol:'#8a5cf0'}, BUNT=[C.cyan,C.pink,C.gelb,C.gruen];
let offen=false, G=null, cv=null, g=null, letzte=0, taste={}, maus=null, druck_=false, elPunkte, elRek, elEnde;
const rek=()=>S.arcade||0, laut=()=>!KIT.quiet(), rnd_=(a,b)=>a+Math.random()*(b-a);
const neu=()=>{ G={phase:'titel',t:0,x:0,vx:0,v:16,weg:0,punkte:0,serie:0,energie:1,zeit:1,dinge:[],haus:[],spur:[],naechst:20,kurve:0,kZiel:0,teile:[],blitz:0,neu:false}; for(let z=4;z<90;z+=7) haus(z); elEnde.hidden=true; };
const haus=z=>{ for(const s of [-1,1]) G.haus.push({s,z,l:rnd_(4.5,6.5),h:rnd_(3,9),x:rnd_(3.3,4.2),c:['#2a2050','#1e2a58','#3a1c52','#24204a'][Math.random()*4|0],f:BUNT[Math.random()*4|0],m:Math.random()*99|0}); };
/* Punkt im Raum → Bildschirm; die Straße biegt sich mit der Tiefe */
const pr=(x,y,z)=>{ const k=105/Math.max(z,0.5), b=G.kurve*z*z*0.0022; return [W/2+(x+b-G.x*0.72)*k,HOR+(1.15-y)*k*0.86+G.ruckel,k]; };
const viereck=(a,b,c,d,f)=>{ g.fillStyle=f; g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.lineTo(c[0],c[1]); g.lineTo(d[0],d[1]); g.closePath(); g.fill(); };
function rad_(x,y,s,neig,farbe){   // Schwebemotorrad von hinten; farbe = Nachbild in einer Farbe
  g.save(); g.translate(x,y); g.rotate(neig); g.scale(s,s); const f=(c,...r)=>{ g.fillStyle=farbe||c; g.fillRect(...r); };
  f('#171430',-9,-4,18,5); f(C.cyan,-12,0,7,3); f(C.cyan,5,0,7,3); f('#3a3468',-7,-11,14,8); f(C.gelb,-6,-11,12,3); f(C.pink,-5,-7,10,3); f('#ffffff',-3,-6,6,1); f('#ff8a2a',-7,-22,14,12); f('#d86a1a',-7,-14,14,3); f('#fff2d8',-6,-20,12,1); f('#2a2450',-4,-29,8,7); f(C.gruen,-4,-27,8,2); f('#171430',-12,-15,4,3); f('#171430',8,-15,4,3); g.restore(); }
function schale(x,y,s,t){ g.save(); g.translate(x,y+Math.sin(t*5)*s*1.5); g.scale(s,s); g.fillStyle='rgba(244,224,44,.25)'; g.beginPath(); g.arc(0,-6,13,0,TAU); g.fill(); g.fillStyle=C.gelb; for(let i=-3;i<=3;i++) g.fillRect(i*2.4-1,-11+Math.abs(i),2,5); g.fillStyle=C.pink; g.beginPath(); g.arc(0,-7,9,0,Math.PI); g.fill(); g.fillStyle='#fff'; g.fillRect(-9,-7,18,2); g.restore(); }
function wagen(d){ const a=pr(d.x-0.62,0.12,d.z), b=pr(d.x+0.62,0.12,d.z), h=a[2], w=b[0]-a[0], y=a[1], x=a[0]; if(w<1) return; const f=(c,X,Y,B,Q)=>{ g.fillStyle=c; g.fillRect(x+w*X,y-h*Y,w*B,h*Q); }; if(d.art==='laster'){ f('#14122c',0,1.75,1,1.75); f(d.c,0.04,1.68,0.92,1.2); f('#fff',0.16,1.36,0.68,0.42); f(d.c,0.2,1.28,0.6,0.26); f('#ff2a3a',0.05,0.36,0.2,0.18); f('#ff2a3a',0.75,0.36,0.2,0.18); } else { f('#14122c',0.0,0.62,1,0.62); f(d.c,0.02,0.58,0.96,0.34); f('#14122c',0.16,0.95,0.68,0.36); f('#5a6ab0',0.2,0.9,0.6,0.26); f('#ff2a3a',0.05,0.42,0.22,0.12); f('#ff2a3a',0.73,0.42,0.22,0.12); } g.fillStyle='rgba(47,224,230,.5)'; g.fillRect(x+w*0.1,y+1,w*0.8,Math.max(1,h*0.07)); }
function malen(){
  const langsam=G.zeit<0.7; let q=g.createLinearGradient(0,0,0,HOR+6); q.addColorStop(0,langsam?'#0c1440':'#2a1060'); q.addColorStop(0.6,langsam?'#1c4a80':'#a02a88'); q.addColorStop(1,langsam?'#3ad0d0':'#ff9a4a'); g.fillStyle=q; g.fillRect(0,0,W,HOR+8);
  g.fillStyle=langsam?'#d8ffff':'#ffe88a'; g.beginPath(); g.arc(W/2-G.kurve*16-G.x*3,HOR-14,26,0,TAU); g.fill(); g.fillStyle=langsam?'#2a86a8':'#d8508a'; for(let i=0;i<4;i++) g.fillRect(W/2-G.kurve*16-G.x*3-28,HOR-18+i*6,56,1+i*0.6);
  g.fillStyle='#24104e'; for(let i=0;i<26;i++){ const x=((i*37+G.kurve*-20-G.x*5)%(W+30)+W+30)%(W+30)-15, h=8+(i*53%34)*Math.min(1,Math.abs(x+6-W/2)/70); g.fillRect(x,HOR+8-h,13,h); } g.fillStyle='#ffcf6a'; for(let i=0;i<40;i++){ const j=i%26, x=((j*37+G.kurve*-20-G.x*5)%(W+30)+W+30)%(W+30)-15; if(i*7%3&&Math.abs(x+6-W/2)>60) g.fillRect(x+2+(i*5%9),HOR-4-(i*11%16),1,2); }
  // Straße in Streifen
  g.fillStyle='#120e2a'; g.fillRect(0,HOR+6,W,H); for(let z=70;z>0.78;z*=0.9){ const z2=Math.max(0.74,z*0.9), i=Math.floor((G.weg+z)/3)%2, A=pr(-2.6,0,z), B=pr(2.6,0,z), D=pr(2.6,0,z2), E=pr(-2.6,0,z2); viereck(A,B,D,E,i?'#2a2450':'#231e46'); const r=0.12; viereck(pr(-2.6-r,0,z),pr(-2.6,0,z),pr(-2.6,0,z2),pr(-2.6-r,0,z2),C.pink); viereck(pr(2.6,0,z),pr(2.6+r,0,z),pr(2.6+r,0,z2),pr(2.6,0,z2),C.cyan); }
  for(let z=60-(G.weg%6);z>-1.2;z-=6) for(const x of [-0.87,0.87]) viereck(pr(x-0.04,0,z+2),pr(x+0.04,0,z+2),pr(x+0.04,0,Math.max(0.74,z)),pr(x-0.04,0,Math.max(0.74,z)),'#f4e6ff');
  const L=[...G.haus.map(h=>({z:h.z,h})),...G.dinge.map(d=>({z:d.z,d}))].sort((a,b)=>b.z-a.z); let gemalt=false; const ich=()=>{ if(gemalt) return; gemalt=true; const p=pr(G.x,0,3), s=1.35, n=G.vx*0.09; if(langsam||G.v>30) G.spur.forEach((q,i)=>{ if(i%2) return; g.globalAlpha=0.16+0.34*(1-i/G.spur.length); const u=pr(q.x,0,3); rad_(u[0],u[1]+i*0.9,s*(1+i*0.012),q.n,BUNT[(i>>1)%4]); }); g.globalAlpha=1; if(G.phase!=='ende') rad_(p[0],p[1]-3+Math.sin(G.t*9)*1.2,s,n); };
  for(const o of L){ if(o.z<3) ich(); if(o.h){ const h=o.h, z1=Math.max(1.3,h.z), z2=h.z+h.l, x=h.s*h.x, X=h.s*(h.x+7); if(z2<1.5) continue; const a=pr(x,0,z1), b=pr(x,h.h,z1), c=pr(x,h.h,z2), d=pr(x,0,z2); viereck(a,b,c,d,h.c); if(h.z>1.3){ const e=pr(X,0,z1), f=pr(X,h.h,z1); viereck(a,b,f,e,'#17132e'); } const m=Math.floor(h.h/0.9); for(let i=1;i<m;i++) for(let k=0;k<3;k++){ if((h.m+i*5+k*3)%4===0) continue; const u1=z1+(z2-z1)*(0.14+k*0.3), u2=u1+(z2-z1)*0.16, y=i*0.9; if(u1<1.4) continue; viereck(pr(x,y,u1),pr(x,y+0.4,u1),pr(x,y+0.4,u2),pr(x,y,u2),(h.m+i+k)%5?'#ffd97a':h.f); } if(h.m%3===0){ const u1=z1+(z2-z1)*0.3, u2=z1+(z2-z1)*0.62; viereck(pr(x-h.s*0.05,h.h*0.45,u1),pr(x-h.s*0.05,h.h*0.95,u1),pr(x-h.s*0.05,h.h*0.95,u2),pr(x-h.s*0.05,h.h*0.45,u2),h.f); } }
    else if(o.d.art==='schale'){ const p=pr(o.d.x,0.25,o.d.z); schale(p[0],p[1],p[2]/38,G.t+o.d.p); } else wagen(o.d); }
  ich();
  for(const p of G.teile){ g.globalAlpha=Math.max(0,1-p.t); g.fillStyle=p.c; g.fillRect(p.x,p.y,p.s,p.s); } g.globalAlpha=1;
  if(langsam){ g.fillStyle='rgba(47,224,230,.10)'; g.fillRect(0,0,W,H); } if(G.blitz>0){ g.fillStyle='rgba(255,255,255,'+G.blitz*0.6+')'; g.fillRect(0,0,W,H); }
  // Anzeige: Zeitlupen-Vorrat
  if(G.phase==='fahrt'){ g.fillStyle='rgba(12,8,30,.6)'; g.fillRect(W-74,8,66,9); g.fillStyle=langsam?'#fff':C.cyan; g.fillRect(W-72,10,62*G.energie,5); }
  if(G.wort&&G.wortT>0){ schrift(G.wort,W/2,58-(1-G.wortT)*14,14,C.gelb); }
  if(G.phase==='titel'){ g.fillStyle='rgba(16,8,40,.45)'; g.fillRect(0,0,W,H); schrift('LETZTE',W/2,62,34,C.pink); schrift('LIEFERUNG',W/2,94,34,C.cyan); if(Math.sin(G.t*4)>-0.4) schrift('Klick zum Losfahren',W/2,136,13,'#fff'); schrift('Pfeile oder Maus lenken · Halten = Zeitlupe',W/2,166,10,'#e8d8ff'); }
}
const schrift=(s,x,y,p,c)=>{ g.font='900 '+p+'px "Arial Black",Arial,sans-serif'; g.textAlign='center'; g.lineJoin='round'; g.strokeStyle='#150c30'; g.lineWidth=p*0.28; g.strokeText(s,x,y); g.fillStyle=c; g.fillText(s,x,y); };
const spritz=(x,y,c,n)=>{ for(let i=0;i<n;i++) G.teile.push({x,y,vx:rnd_(-90,90),vy:rnd_(-120,20),t:0,c:Array.isArray(c)?c[i%c.length]:c,s:rnd_(2,4)}); }, ruf=w=>{ G.wort=w; G.wortT=1; };
function start(){ neu(); G.phase='fahrt'; if(laut()) [262,392,523].forEach((f,i)=>tone('triangle',f,f*1.01,0.18,0.06,i*0.08)); }
function schluss(){ G.phase='ende'; G.blitz=1; const p=pr(G.x,0,3); spritz(p[0],p[1]-14,[C.gelb,C.pink,'#fff',C.cyan],34); if(laut()){ noise(0.4,0.12,'lowpass',700); tone('triangle',220,70,0.5,0.09); [330,294,247].forEach((f,i)=>tone('sine',f,null,0.3,0.05,0.35+i*0.16)); }
  const n=Math.floor(G.punkte), alt=rek(); if(n>alt){ S.arcade=n; persist(); } setTimeout(()=>{ if(!offen||G.phase!=='ende') return; elEnde.textContent=''; EL('h3','',n>alt?'Neuer Rekord!':['Suppe verschüttet','Fast pünktlich','Mika wäre stolz'][Math.random()*3|0],elEnde); EL('p','',n+' Punkte',elEnde); const b=EL('button','knopf haupt','Nochmal',elEnde); b.onclick=start; elEnde.hidden=false; b.focus({preventScroll:true}); anzeige(); },750); }
const anzeige=()=>{ elPunkte.textContent=Math.floor(G.punkte); elRek.textContent=rek()?'Rekord '+rek():''; };
function takt(dt){
  G.t+=dt; G.ruckel=0; G.blitz=Math.max(0,G.blitz-dt*2.5); G.wortT=Math.max(0,(G.wortT||0)-dt*1.2); for(const p of G.teile){ p.t+=dt*1.3; p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=260*dt; } G.teile=G.teile.filter(p=>p.t<1);
  const faehrt=G.phase==='fahrt', halt=faehrt&&(taste.Space||taste.ArrowUp||taste.KeyW||druck_)&&G.energie>0; if(halt&&G.zeit>0.9&&!G.warLang&&laut()) tone('sine',520,180,0.5,0.05); G.warLang=halt; G.zeit+=((halt?0.34:G.phase==='ende'?0.12:1)-G.zeit)*Math.min(1,dt*7); if(faehrt) G.energie=halt?Math.max(0,G.energie-dt*0.42):Math.min(1,G.energie+dt*0.035);
  const d=dt*G.zeit; if(faehrt) G.v=Math.min(42,G.v+dt*0.42*G.zeit); const s=G.v*d; G.weg+=s; if(faehrt) G.punkte+=s*0.5; G.kT=(G.kT||0)-d; if(G.kT<=0){ G.kT=rnd_(3,6); G.kZiel=rnd_(-1.6,1.6); } G.kurve+=(G.kZiel-G.kurve)*d*0.6;
  let z=0; if(taste.ArrowLeft||taste.KeyA) z-=1; if(taste.ArrowRight||taste.KeyD) z+=1; const dl=dt*(0.55+0.45*G.zeit); if(z){ maus=null; G.vx+=(z*4.6-G.vx)*Math.min(1,dl*9); } else if(maus!==null&&faehrt) G.vx+=(Math.max(-5,Math.min(5,(maus*2.5-G.x)*7))-G.vx)*Math.min(1,dl*12); else G.vx*=Math.exp(-dl*8); if(faehrt||G.phase==='titel') G.x=Math.max(-2.2,Math.min(2.2,G.x+G.vx*dl)); G.sp=(G.sp||0)+dt; if(G.sp>0.03){ G.sp=0; G.spur.unshift({x:G.x,n:G.vx*0.09}); G.spur.length=Math.min(G.spur.length,10); }
  for(const h of G.haus) h.z-=s; for(const h of G.haus) if(h.z+h.l<1) h.weg=1; const vor=G.haus.length; G.haus=G.haus.filter(h=>!h.weg); if(G.haus.length<vor||G.haus.length<24){ const m=Math.max(0,...G.haus.map(h=>h.z)); if(m<84) haus(m+7); }
  if(!faehrt){ if(G.phase==='titel') G.dinge.length=0; return; }
  G.naechst-=s; if(G.naechst<=0){ G.naechst=rnd_(9,15)*(1+Math.max(0,28-G.v)*0.012); const sp=[-1.74,0,1.74], a=Math.random()*3|0; if(Math.random()<0.3){ const n=3+(Math.random()*3|0); for(let i=0;i<n;i++) G.dinge.push({art:'schale',x:sp[a],z:70+i*3.2,p:i*0.6}); G.naechst+=n*1.6; } else { const zwei=Math.random()<Math.min(0.6,G.v/70); for(const i of zwei?[a,(a+1+(Math.random()*2|0))%3]:[a]) G.dinge.push({art:Math.random()<0.28?'laster':'wagen',x:sp[i],z:70+rnd_(0,2),c:BUNT[Math.random()*4|0],v:rnd_(2,5)}); } }
  for(const q of G.dinge){ q.z-=s-(q.v||0)*d; const dx=Math.abs(q.x-G.x); if(q.art==='schale'){ if(!q.weg&&q.z<3.6&&q.z>1.8&&dx<0.75){ q.weg=1; G.serie++; G.punkte+=10+G.serie*2; G.energie=Math.min(1,G.energie+0.16); const p=pr(q.x,0.3,3); spritz(p[0],p[1]-8,[C.gelb,'#fff'],6); if(laut()) tone('triangle',[523,587,659,784,880,1046][Math.min(5,(G.serie-1)%6)],null,0.16,0.06); if(G.serie%6===0) ruf('Heiß geliefert!'); } else if(!q.weg&&q.z<1.4) G.serie=0; }
    else if(!q.vorbei&&q.z<3.5){ if(q.z>2.1&&dx<0.98) return schluss(); if(q.z<=2.1){ q.vorbei=1; if(dx<1.5){ G.punkte+=15; G.energie=Math.min(1,G.energie+0.08); ruf(['Knapp!','Haarscharf!','Nicht kleckern!'][Math.random()*3|0]); if(laut()) noise(0.22,0.05,'bandpass',900); } } } }
  G.dinge=G.dinge.filter(q=>!q.weg&&q.z>1.1); anzeige();
}
function lauf(n){ if(!offen) return; requestAnimationFrame(lauf); const dt=Math.min(0.045,Math.max(0,(n-letzte)/1000)); letzte=n; takt(dt); malen(); }
function bauen(){ if(cv) return; const p=EL('div','spielzettel papier',undefined,box), k=EL('div','akopf',undefined,p); EL('h3','','Letzte Lieferung',k); elRek=EL('span','arek','',k); elPunkte=EL('b','apunkte','0',k); const x=EL('button','zu',undefined,k); x.innerHTML=HSM_PAPIER.icon('zu'); x.setAttribute('aria-label','Schließen'); x.onclick=zu; const s=EL('div','aschirm',undefined,p); cv=EL('canvas','',undefined,s); cv.width=W; cv.height=H; g=cv.getContext('2d'); elEnde=EL('div','aende papier',undefined,s); elEnde.hidden=true;
  cv.addEventListener('pointerdown',e=>{ audioInit(); if(G.phase==='titel') start(); else druck_=true; maus_(e); }); cv.addEventListener('pointermove',maus_); addEventListener('pointerup',()=>druck_=false); addEventListener('blur',()=>{ taste={}; druck_=false; }); addEventListener('keyup',e=>{ taste[e.code]=false; }); }
const maus_=e=>{ const r=cv.getBoundingClientRect(); maus=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width*2-1)*1.25)); };
function auf(){ if(offen) return; bauen(); offen=true; box.hidden=false; taste={}; druck_=false; maus=null; neu(); anzeige(); letzte=performance.now(); requestAnimationFrame(lauf); }
function zu(){ if(!offen) return; offen=false; box.hidden=true; if(window.HSM_PAPIER&&HSM_PAPIER.klang.blatt) HSM_PAPIER.klang.blatt(); }
{ const l=loadLevel; loadLevel=function(n){ zu(); l(n); }; const _g=window.HSM_KEYGATE; window.HSM_KEYGATE=e=>{ if(offen&&!document.body.classList.contains('menu')){ if(e.key==='Escape'){ zu(); return true; } if(e.key==='Tab') return false; if(!e.repeat){ taste[e.code]=true; if((e.code==='Space'||e.key==='Enter')&&G.phase!=='fahrt'&&(G.phase==='titel'||!elEnde.hidden)){ taste={}; start(); } } return true; } return _g?_g(e):false; }; }
return {auf,zu,get offen(){ return offen; },get G(){ return G; }};
})();

/* ---------- Nachtfunk ---------- */
window.HSM_FUNK=(()=>{
if(!window.NEON) return null;
const $=id=>document.getElementById(id), EL=(t,c,x,p)=>{ const e=document.createElement(t); if(c) e.className=c; if(x!==undefined) e.textContent=x; if(p) p.appendChild(e); return e; };
const WER={M:['Mika','#ff8a2a'],N:['Nox','#2fb8c4'],B:['Bolle','#e0457f'],Z:['Zwirn','#4f9a5a'],L:['Lou','#8a5cd8']};
/* je Raum drei Stufen: beim Betreten, wenn die Hälfte steht, wenn alles steht */
const TEXTE={
 21:[[['M','Bin in 2 Minuten da!'],['N','Das hast du vor einer Stunde geschrieben.'],['B','Ich hab Suppe vor die Tür gestellt.'],['N','Vor WELCHE Tür, Bolle? Es gibt 400.']],
     [['M','Ich sehe wieder Fußboden!'],['Z','Gewöhn dich nicht daran.']],
     [['N','Die Kapsel zeigt jetzt Sterne. Schön. Aber nachgemacht.'],['M','Wie viele gibt es in echt?'],['N','Mehr als Fenster in Halogen.'],['L','Wetten, dass nicht?']]],
 22:[[['Z','Sprechstunde bis 4 Uhr. Wer meine Garnrollen sortiert, bekommt Tee.'],['B','Mein linker Arm winkt fremden Leuten zu.'],['Z','Das ist kein Defekt. Das ist dein Charakter.']],
     [['L','Zwirn, kann man einen Toaster röntgen?'],['Z','Ja. Er hat es am Herzen.']],
     [['Z','So ordentlich war es hier seit der Eröffnung nicht.'],['B','Weinst du?'],['Z','Das ist Schmieröl.']]],
 23:[[['B','Die Bar ist offen! Wer klaut meine Teigtaschen?'],['M','Der Kleine mit dem Ringelschwanz.'],['B','Dann ist es kein Klauen. Dann ist es Kundschaft.']],
     [['L','Wer hat meinen Rekord am Automaten geschlagen?!'],['M','*pfeift unschuldig*']],
     [['B','Fünf Hocker, fünf Schalen. Heute esst ihr alle hier.'],['N','Ich bin müde.'],['B','Alle. Hier.'],['N','…bin schon unterwegs.']]],
 24:[[['L','Nicht erschrecken, ist nur ein BISSCHEN voll.'],['Z','Ich zähle elf offene Projekte.'],['L','Dann hast du das unter der Plane nicht gesehen.']],
     [['L','Hab beim Aufräumen den Dominostein gefunden! Der ist von meinem Uropa.'],['M','Der mit den Wetten?'],['L','Genau der.']],
     [['L','Das Ding fliegt!!! Kurz. Aber es fliegt!'],['N','Wie hoch?'],['L','Bis zum Dach. Kommt mal mit. Ich hab da oben was gefunden.']]],
 25:[[['N','Hier oben ist ein Hauptschalter. Für … alles.'],['Z','Fass das nicht an.'],['L','Wetten, Nox fasst das an?']],
     [['B','Hab fünf Tassen hochgetragen. Und Mützen.'],['M','Bin pünktlich! Wo seid ihr alle?'],['Z','Notiert das. Mit Uhrzeit.']],
     [['N','Schaut hoch.'],['M','…'],['B','…'],['Z','So viele waren es, als ich klein war.'],['L','Okay. Mehr als Fenster. Du hast gewonnen.'],['N','Wir alle.']]]
};
const F=()=>S.funk=S.funk||{gelesen:0}, imKap=()=>kapVon(levelIdx)===NEON.KAP&&!istTut(), RAEUME=Object.keys(TEXTE).map(Number);
const liste=()=>{ const f=F(), r=[]; for(const n of RAEUME) for(let i=0;i<(f[n]||0);i++) TEXTE[n][i].forEach((m,k)=>r.push({n,m,neuRaum:i===0&&k===0})); return r; };
const box=EL('div','papier'); box.id='funk'; box.hidden=true; document.body.appendChild(box); ['pointerdown','wheel','contextmenu'].forEach(k=>box.addEventListener(k,e=>e.stopPropagation()));
const kF=EL('button'); kF.id='bFunk'; kF.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.500h16v10.500H11l-4.500 4v-4H4zM8.500 9.500h7M8.500 12.500h4.500"/></svg>'; kF.title='Nachtfunk (T)'; kF.addEventListener('click',e=>{ e.stopPropagation(); offen?zu():auf(); }); $('tlhead').insertBefore(kF,($('bBuch')||$('bSave')).nextSibling);
let offen=false;
function zeigen(neuAb){ box.textContent=''; const k=EL('div','fkopf',undefined,box); EL('h3','','Nachtfunk',k); const x=EL('button','zu',undefined,k); x.innerHTML=HSM_PAPIER.icon('zu'); x.setAttribute('aria-label','Schließen'); x.onclick=zu; const s=EL('div','fschirm',undefined,box); s.tabIndex=0; let wer='';
  liste().forEach((q,i)=>{ if(q.neuRaum){ EL('div','fraum',LEVELS[q.n]?LEVELS[q.n].title.replace(/^\d+ · /,''):'',s); wer=''; } const [n,c]=WER[q.m[0]], z=EL('div','fzeile'+(q.m[0]===wer?' folgt':'')+(i>=neuAb?' frisch':''),undefined,s); z.style.setProperty('--c',c); if(i>=neuAb) z.style.animationDelay=Math.min(i-neuAb,9)*0.28+'s'; EL('i','',n[0],z); const b=EL('div','',undefined,z); if(q.m[0]!==wer) EL('b','',n,b); EL('span','',q.m[1],b); wer=q.m[0]; }); s.scrollTop=s.scrollHeight; }
function auf(){ const n=liste().length, f=F(); offen=true; box.hidden=false; zeigen(f.gelesen||0); if(f.gelesen!==n){ f.gelesen=n; persist(); } kF.classList.remove('neu'); if(!KIT.quiet()) [880,1175].forEach((h,i)=>tone('sine',h,null,0.14,0.04,i*0.07)); }
function zu(){ if(!offen) return; offen=false; box.hidden=true; }
/* Neue Nachrichten: der Knopf hüpft, sonst passiert nichts (nichts springt von selbst auf) */
function pruefen(){ const an=imKap(); kF.style.display=an?'':'none'; if(!an){ zu(); return; } if(document.body.classList.contains('menu')||!TEXTE[levelIdx]) return; const f=F(), da=items.filter(i=>i.state==='placed'&&i.baseSurf&&!i.kat).length, ges=items.filter(i=>!i.kat).length; let s=1; if(ges&&da>=ges*0.5) s=2; if(S.stickers&&S.stickers['done'+levelIdx]) s=3; if(s>(f[levelIdx]||0)){ f[levelIdx]=s; persist(); kF.classList.remove('neu'); void kF.offsetWidth; if(offen){ const g=f.gelesen||0; zeigen(g); f.gelesen=liste().length; } else kF.classList.add('neu'); if(!KIT.quiet()) [988,1319].forEach((h,i)=>tone('sine',h,null,0.16,0.035,i*0.09)); } }
{ const l=loadLevel; loadLevel=function(n){ zu(); l(n); pruefen(); }; } setInterval(pruefen,1500); pruefen();
const _g=window.HSM_KEYGATE; window.HSM_KEYGATE=e=>{ const menu=document.body.classList.contains('menu'), feld=e.target&&e.target.tagName==='INPUT'; if(!menu&&!feld&&imKap()&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!(window.HSM_ARCADE&&HSM_ARCADE.offen)){ if(offen&&(e.key==='Escape'||e.code==='KeyT')){ zu(); return true; } if(!offen&&e.code==='KeyT'&&!dragging&&!petDrag){ auf(); return true; } } return _g?_g(e):false; };
return {auf,zu,get offen(){ return offen; }};
})();
