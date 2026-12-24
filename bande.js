'use strict';
/* =========================================================
   Kapitel 4: Oberfläche der Bande (HSM_BANDE)
     auf(blatt)  Gestalten-Zettel (Zelt-Knopf oben oder V): Zelte, Wagen, Bande, Platz; alles wirkt sofort
     buch()      Skizzenbuch: Karte der Reise, eine Seite je Raum, gefangene Fische, Sepiafotos
     foto()      Balgenkamera: Sepiabild ins Buch (eigener Speicher hsm-bande-fotos-N, höchstens 12)
   Zustand in S.bande (WILD.stand), Aussehen in papier.css (#bande, #bandebuch).
   ========================================================= */
window.HSM_BANDE=(()=>{
if(!window.WILD) return undefined;
const {stand,neuMalen,FARBE,STOFF,MUSTER,ZEICHEN,PLATZ,ZELTE,zeichen,malStoff,FISCH}=WILD, LAGER=20;
const EL=(t,c,x,p)=>{ const e=document.createElement(t); if(c) e.className=c; if(x!==undefined) e.textContent=x; if(p) p.appendChild(e); return e; };
const kl=n=>{ const k=HSM_PAPIER.klang; if(k&&k[n]) k[n](); }, imLager=()=>levelIdx===LAGER, imKap=()=>kapVon(levelIdx)===WILD.KAP;
const svg=p=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>';
const FOTOS='hsm-bande-fotos-'+SLOT, lesen=()=>{ try{ return JSON.parse(localStorage.getItem(FOTOS))||[]; }catch(e){ return []; } };

/* ---------- Gestalten-Zettel ---------- */
const box=EL('div','papier'); box.id='bande'; box.hidden=true; document.body.appendChild(box); ['pointerdown','wheel','contextmenu'].forEach(k=>box.addEventListener(k,e=>e.stopPropagation()));
let blatt='zelte', zelt='chef', offen=false;
const sichern=()=>{ neuMalen(); persist(); };
/* Das gewählte Zelt hüpft kurz, damit man es im Lager findet */
let hops=null; function hops_(k){ const g=k==='wagen'?(furns.find(f=>f.id==='lg_wagen')||{}).g:((KIT.placed.find(r=>r.k==='m_lg_zelt_'+k)||{}).furn||{}).g; if(g) hops={g,t:0}; }
let letzte=performance.now(); (function lauf(){ requestAnimationFrame(lauf); const n=performance.now(), dt=Math.min(0.05,(n-letzte)/1000); letzte=n; if(!hops) return; hops.t+=dt; const u=hops.t/0.55; hops.g.scale.y=u>=1?1:1+Math.sin(u*Math.PI*2.5)*0.07*(1-u); if(u>=1) hops=null; })();
const reihe=(t,p)=>{ const r=EL('div','bzeile',undefined,p); EL('h4','',t,r); return EL('div','wahl',undefined,r); };
const bildKnopf=(p,t,an,mal,fn,w,h)=>{ const b=EL('button','feld'+(an?' an':''),undefined,p); b.title=t; b.setAttribute('aria-label',t); b.setAttribute('aria-pressed',!!an); const c=EL('canvas','',undefined,b); c.width=w||44; c.height=h||44; mal(c.getContext('2d'),c.width,c.height); b.onclick=()=>{ kl('plopp'); fn(); sichern(); zeigen(); }; return b; };
const schalter=(p,t,an,fn)=>{ const b=EL('button','knopf klein'+(an?' ja':''),t,p); b.setAttribute('aria-pressed',!!an); b.onclick=()=>{ kl('plopp'); fn(); sichern(); zeigen(); }; return b; };
const farbe=c=>(g,w,h)=>{ g.fillStyle=c; g.fillRect(0,0,w,h); };
function stoffwahl(p,o){
  let r=reihe('Stoff',p); for(const k in STOFF) bildKnopf(r,STOFF[k][0],o.stoff===k,(g,w,h)=>malStoff(g,w,h,{stoff:k,muster:'glatt',flicken:0}),()=>o.stoff=k);
  r=reihe('Muster',p); for(const k in MUSTER) bildKnopf(r,MUSTER[k],o.muster===k,(g,w,h)=>malStoff(g,w,h,{stoff:o.stoff,muster:k,flicken:0}),()=>o.muster=k);
}
const BLATT={
  zelte(p){ const s=stand(), z=s.zelte[zelt]; let r=EL('div','zeltwahl',undefined,p); for(const k in ZELTE){ const b=EL('button','knopf klein'+(k===zelt?' ja':''),{chef:'Anführer',alt:'Alter Freund',held:'Zeichner',louis:'Louis'}[k],r); b.onclick=()=>{ kl('blatt'); zelt=k; hops_(k); zeigen(); }; }
    if(imLager()&&!KIT.placed.some(q=>q.k==='m_lg_zelt_'+zelt)) EL('p','leise','Dieses Zelt steckt noch in der Möbel-Kiste.',p);
    stoffwahl(p,z); r=reihe('Flicken',p); ['Keine','Zwei','Vier','Viele'].forEach((t,i)=>schalter(r,t,(z.flicken||0)===i,()=>z.flicken=i));
    r=reihe('Dazu',p); schalter(r,'Wimpelkette',z.wimpel,()=>z.wimpel=!z.wimpel); schalter(r,'Zeichen der Bande',z.zeichen,()=>z.zeichen=!z.zeichen); schalter(r,'Seiten hochgerollt',z.klappe,()=>z.klappe=!z.klappe); },
  wagen(p){ const w=stand().wagen; let r=reihe('Welcher Wagen?',p); [['vorrat','Vorratswagen'],['medizin','Medizinwagen'],['siedler','Siedlerwagen']].forEach(([k,t])=>schalter(r,t,w.art===k,()=>w.art=k));
    r=reihe('Farbe des Holzes',p); [['tuerkis','Türkis',0x3f7f7a],['rot','Rot',0xa8402f],['senf','Senf',0xc8923a],['gruen','Grün',0x5f7446],['blau','Blau',0x4a6488],['natur','Natur',0x9a6a42]].forEach(([k,t,c])=>bildKnopf(r,t,w.farbe===k,farbe('#'+c.toString(16).padStart(6,'0')),()=>w.farbe=k));
    stoffwahl(p,w); r=reihe('Dazu',p); schalter(r,'Ladung',w.ladung,()=>w.ladung=!w.ladung); schalter(r,'Wimpelkette',w.wimpel,()=>w.wimpel=!w.wimpel); schalter(r,'Zeichen der Bande',w.zeichen,()=>w.zeichen=!w.zeichen); },
  bande(p){ const s=stand(); let r=reihe('Name',p); const i=EL('input','',undefined,r); i.id='bandenname'; i.maxLength=26; i.value=s.name; i.setAttribute('aria-label','Name der Bande'); i.oninput=()=>{ s.name=i.value.trim()||'Die Abendrot-Bande'; sichern(); }; i.onkeydown=e=>{ if(e.key==='Enter') i.blur(); };
    r=reihe('Zeichen',p); for(const k in ZEICHEN) bildKnopf(r,ZEICHEN[k],s.zeichen===k,(g,w,h)=>{ const z=FARBE[s.farbe][1], u=FARBE[s.grund===s.farbe?(s.farbe==='creme'?'schwarz':'creme'):s.grund][1]; g.fillStyle=z; g.fillRect(0,0,w,h); zeichen(g,k,w/2,h/2,h*0.34,u,z); },()=>s.zeichen=k,56,56);
    r=reihe('Farbe der Bande',p); for(const k in FARBE) bildKnopf(r,FARBE[k][0],s.farbe===k,farbe(FARBE[k][1]),()=>s.farbe=k); r=reihe('Farbe des Zeichens',p); for(const k in FARBE) if(k!==s.farbe) bildKnopf(r,FARBE[k][0],s.grund===k,farbe(FARBE[k][1]),()=>s.grund=k); },
  platz(p){ const s=stand(); EL('p','leise','Das Lager zieht um, alles behält seinen Platz.',p); const r=EL('div','plaetze',undefined,p); for(const k in PLATZ){ const b=EL('button','ort'+(s.platz===k?' an':''),undefined,r); const c=EL('canvas','',undefined,b); c.width=240; c.height=96; ortMalen(c.getContext('2d'),k,240,96); EL('b','',PLATZ[k],b); b.onclick=()=>{ if(s.platz===k) return; kl('blatt'); s.platz=k; persist(); if(imLager()) umziehen(); zeigen(); }; } }
};
function ortMalen(g,k,w,h){ const q=g.createLinearGradient(0,0,0,h); q.addColorStop(0,'#d9826a'); q.addColorStop(0.7,'#ffd193'); g.fillStyle=q; g.fillRect(0,0,w,h); g.fillStyle='#fff2cc'; g.beginPath(); g.arc(w*0.62,h*0.48,13,0,TAU); g.fill();
  if(k==='klippe'){ g.fillStyle='#c07a58'; g.fillRect(12,38,44,30); g.fillRect(4,50,64,20); g.fillRect(178,30,30,40); g.fillStyle='#a08a50'; g.fillRect(0,66,w,30); g.fillStyle='#a85f42'; g.beginPath(); g.moveTo(70,60); g.lineTo(178,60); g.lineTo(168,h); g.lineTo(86,h); g.fill(); g.fillStyle='#94a05a'; g.fillRect(68,56,112,7); }
  else if(k==='see'){ g.fillStyle='#8a7a86'; g.beginPath(); g.moveTo(10,58); g.lineTo(52,20); g.lineTo(94,58); g.fill(); g.fillStyle='#4f8a90'; g.fillRect(0,56,w,40); g.fillStyle='#ffd89a'; for(let i=0;i<7;i++) g.fillRect(128+(i*13)%30,60+i*4,22-i*2,2); g.fillStyle='#d8b57c'; g.beginPath(); g.ellipse(70,h,96,24,0,0,TAU); g.fill(); g.fillStyle='#94a05a'; g.beginPath(); g.ellipse(60,h+3,78,20,0,0,TAU); g.fill(); }
  else { g.fillStyle='#8a9050'; g.fillRect(0,64,w,32); for(let i=0;i<13;i++){ const x=(i*43)%w, y=70+(i*7)%14, s=22+(i*11)%16; g.fillStyle=['#5a7044','#6a7c44','#4c6444'][i%3]; g.beginPath(); g.moveTo(x-s*0.5,y); g.lineTo(x,y-s*1.9); g.lineTo(x+s*0.5,y); g.fill(); } }
  g.fillStyle='#e8dab8'; g.beginPath(); g.moveTo(112,60); g.lineTo(124,44); g.lineTo(136,60); g.fill(); g.fillStyle='#5f4030'; g.beginPath(); g.moveTo(120,60); g.lineTo(124,49); g.lineTo(128,60); g.fill(); }
function umziehen(){ const v=EL('div','bandevorhang',undefined,document.body); requestAnimationFrame(()=>v.classList.add('da')); setTimeout(()=>{ saveGame(); loadLevel(LAGER); setTimeout(()=>{ v.classList.remove('da'); setTimeout(()=>v.remove(),500); },120); },380); }
function zeigen(){
  const oben=box.querySelector('.binhalt'), y=oben?oben.scrollTop:0; box.textContent=''; const k=EL('div','bkopf',undefined,box); EL('h3','','Lager gestalten',k); const x=EL('button','zu',undefined,k); x.innerHTML=HSM_PAPIER.icon('zu'); x.title='Schließen (Esc)'; x.onclick=()=>zu();
  const t=EL('div','breiter',undefined,box); for(const [n,q] of [['zelte','Zelte'],['wagen','Wagen'],['bande','Bande'],['platz','Platz']]){ const b=EL('button','breit'+(blatt===n?' an':''),q,t); b.onclick=()=>{ kl('blatt'); blatt=n; if(n==='wagen') hops_('wagen'); zeigen(); }; } const i=EL('div','binhalt',undefined,box); BLATT[blatt](i); i.scrollTop=y;
}
function auf(b){ if(!imLager()) return; buchZu(); if(b) blatt=b; offen=true; box.hidden=false; zeigen(); kl('blatt'); if(blatt==='wagen') hops_('wagen'); }
function zu(){ if(!offen) return; offen=false; box.hidden=true; kl('blatt'); if(document.activeElement&&box.contains(document.activeElement)) document.activeElement.blur(); }

/* ---------- Skizzenbuch ---------- */
const buchEl=EL('div'); buchEl.id='bandebuch'; buchEl.hidden=true; document.body.appendChild(buchEl); buchEl.addEventListener('pointerdown',e=>{ e.stopPropagation(); if(e.target===buchEl) buchZu(); }); buchEl.addEventListener('wheel',e=>e.stopPropagation());
/* Stationen der Reise: Kartenpunkt, Überschrift, Text. Räume, die es noch nicht gibt, bleiben Bleistiftpunkte */
const REISE=[
  {n:16,o:[46,44],t:'Schnee im Pass',s:'Drei Tage Sturm. Eine Hütte, ein Ofen und mehr Leute als Stühle. Der Fuchs war zuerst da.'},
  {n:17,o:[126,72],t:'Der Gepäckwagen',s:'Wir sind nur mitgefahren. Dass die Koffer hinterher ordentlicher waren als vorher, glaubt uns keiner.'},
  {n:18,o:[196,50],t:'Ein Abend in der Bar',s:'Das Klavier spielt allein, die Gläser rutschen, und Louis hat gewettet, dass er still sitzen kann. Vier Minuten.'},
  {n:19,o:[214,132],t:'Das Haus im Sumpf',s:'Kerzen, Frösche, Nebel. Im Garten wohnt etwas mit Zähnen, aber es ist sehr höflich.'},
  {n:20,o:[104,158],t:'Das Lager',s:'Endlich ein Platz, an dem jeder seine Ecke hat. Der Eintopf ist dünn, der Kaffee dick. Louis hat den Zaun angefangen. Morgen macht er ihn fertig, sagt er.'}];
const hat=n=>!!(S.stickers&&S.stickers['done'+n]), tinte='#5a4032';
function karte(p){ const c=EL('canvas','karte',undefined,p); c.width=520; c.height=600; const g=c.getContext('2d'); g.scale(2,2.65); g.lineCap='round'; g.strokeStyle='rgba(90,64,50,.55)'; g.lineWidth=1.3;
  const berg=(x,y,s)=>{ g.beginPath(); g.moveTo(x-s,y); g.lineTo(x,y-s*1.3); g.lineTo(x+s,y); g.moveTo(x-s*0.1,y-s*0.95); g.lineTo(x+s*0.2,y-s*0.5); g.stroke(); }; [[22,34,11],[40,26,14],[62,32,10],[78,24,8]].forEach(q=>berg(...q)); for(let i=0;i<9;i++){ const x=152+(i*17)%62, y=172+(i*23)%28; g.beginPath(); g.moveTo(x,y); g.lineTo(x,y-9); g.moveTo(x-4,y-3); g.lineTo(x,y-9); g.lineTo(x+4,y-3); g.stroke(); }
  g.strokeStyle='rgba(74,122,128,.6)'; g.lineWidth=3; g.beginPath(); g.moveTo(88,0); g.bezierCurveTo(70,60,150,96,170,122); g.bezierCurveTo(190,146,230,160,260,156); g.stroke(); g.strokeStyle='rgba(90,64,50,.45)'; g.lineWidth=1; for(let i=0;i<14;i++){ const x=92+i*9; g.beginPath(); g.moveTo(x,85-i*2.2); g.lineTo(x+3,91-i*2.2); g.stroke(); }
  for(let i=0;i<4;i++){ const a=REISE[i].o, b=REISE[i+1].o, da=hat(REISE[i].n)&&hat(REISE[i+1].n); g.strokeStyle=da?'#b0432f':'rgba(90,64,50,.35)'; g.lineWidth=da?2.4:1.4; g.setLineDash([5,5]); g.beginPath(); g.moveTo(...a); g.quadraticCurveTo((a[0]+b[0])/2+(b[1]-a[1])*0.22,(a[1]+b[1])/2-(b[0]-a[0])*0.22,...b); g.stroke(); } g.setLineDash([]);
  REISE.forEach((q,i)=>{ const da=hat(q.n), hier=q.n===levelIdx; g.fillStyle=da?'#b0432f':'#f6ead0'; g.strokeStyle=da?'#7a2a1e':'rgba(90,64,50,.7)'; g.lineWidth=1.6; g.save(); g.translate(q.o[0],q.o[1]); g.scale(1,0.755); g.beginPath(); g.arc(0,0,6,0,TAU); g.fill(); g.stroke(); if(hier){ g.beginPath(); g.arc(0,0,10,0,TAU); g.stroke(); } g.fillStyle=tinte; g.font='700 10.5px Grandstander,sans-serif'; g.textAlign='center'; g.strokeStyle='#f6ead0'; g.lineWidth=4; const t=(i+1)+'. '+q.t, x=Math.max(52,Math.min(202,q.o[0]))-q.o[0]; g.strokeText(t,x,24); g.fillText(t,x,24); g.restore(); }); }
function skizze(p,n){ const c=EL('canvas','skizze',undefined,p); c.width=520; c.height=360; const g=c.getContext('2d'); g.scale(2,2); g.lineCap=g.lineJoin='round'; g.strokeStyle=tinte; g.lineWidth=1.7; const L=(...q)=>{ g.beginPath(); q.forEach((v,i)=>i?g.lineTo(...v):g.moveTo(...v)); g.stroke(); }, K=(x,y,r,a,b)=>{ g.beginPath(); g.arc(x,y,r,a||0,b===undefined?TAU:b); g.stroke(); };
  const eig=HSM_RAUM[n]&&HSM_RAUM[n].skizze; if(eig){ eig(g,{L,K,tinte,zeichen:(x,y,r)=>zeichen(g,stand().zeichen,x,y,r,'#b0432f','#f6ead0')}); return; }
  g.fillStyle='rgba(224,132,84,.28)'; g.beginPath(); g.arc(196,62,24,0,TAU); g.fill(); K(196,62,24); L([0,98],[40,72],[62,84],[98,54],[128,92]); L([128,92],[168,78],[260,96]);
  L([24,148],[58,104],[112,104],[92,148],[24,148]); L([58,104],[92,148]); L([112,104],[128,142],[92,148]); g.fillStyle='rgba(176,67,47,.2)'; g.beginPath(); g.moveTo(58,104); g.lineTo(112,104); g.lineTo(92,148); g.fill(); for(let i=0;i<6;i++) L([64+i*8,104],[70+i*4.5,144-i*0.5]);
  g.beginPath(); g.arc(196,128,27,Math.PI,TAU); g.stroke(); L([166,128],[226,128],[222,144],[170,144],[166,128]); [178,214].forEach(x=>{ K(x,150,10); for(let i=0;i<4;i++) L([x+Math.cos(i*0.785)*10,150+Math.sin(i*0.785)*10],[x-Math.cos(i*0.785)*10,150-Math.sin(i*0.785)*10]); }); zeichen(g,stand().zeichen,196,117,8,'#b0432f','#f6ead0');
  L([134,166],[146,128],[158,166]); K(146,146,6); g.fillStyle='rgba(232,140,50,.6)'; g.beginPath(); g.moveTo(140,168); g.quadraticCurveTo(142,156,146,152); g.quadraticCurveTo(152,158,152,168); g.fill(); L([138,170],[156,164]); L([138,164],[156,170]); for(let i=0;i<9;i++) L([14+i*28,174-(i%3)*3],[17+i*28,168-(i%3)*3],[19+i*28,174-(i%3)*3]); }
function fischBild(p,k){ const [n,c,d,l]=FISCH[k], da=stand().fang[k], q=EL('div','fisch'+(da?'':' offen'),undefined,p), b=EL('canvas','',undefined,q); b.width=200; b.height=92; const g=b.getContext('2d'); g.scale(2,2); const w=20*l, f=da?'#'+c.toString(16).padStart(6,'0'):'rgba(90,64,50,.16)'; g.fillStyle=f; g.strokeStyle='rgba(90,64,50,.75)'; g.lineWidth=1.4; g.beginPath(); g.moveTo(50+w,23); g.quadraticCurveTo(50+w*0.4,8,50-w*0.7,22); g.lineTo(50-w-7,13); g.lineTo(50-w-4,23); g.lineTo(50-w-7,33); g.lineTo(50-w*0.7,25); g.quadraticCurveTo(50+w*0.4,38,50+w,23); g.fill(); g.stroke(); if(da){ g.fillStyle='#'+d.toString(16).padStart(6,'0'); g.beginPath(); g.ellipse(50+w*0.05,27,w*0.62,4,0,0,TAU); g.fill(); g.fillStyle='#2a1c1c'; g.beginPath(); g.arc(50+w*0.72,21,1.7,0,TAU); g.fill(); } EL('span','',da?n+(da>1?' ×'+da:''):'?',q); }
function seiten(){
  const s=stand(), P=[p=>{ p.classList.add('deckel'); const c=EL('canvas','wappen',undefined,p); c.width=c.height=240; zeichen(c.getContext('2d'),s.zeichen,120,120,92,'#a8402f','#f6ead0'); EL('h2','',s.name,p); EL('p','','Skizzen, Wege und Unsinn, 1880',p); },p=>{ EL('h3','','Unsere Reise',p); karte(p); }];
  for(const q of REISE) if(LEVELS[q.n]){ P.push(p=>{ if(hat(q.n)) skizze(p,q.n); else EL('div','leer','Hier kommt eine Zeichnung hin, sobald alles seinen Platz hat.',p); },p=>{ EL('h3','',q.t,p); EL('p','hand',hat(q.n)?q.s:'…',p); if(hat(q.n)&&q.n===LAGER) EL('p','hand schief','P. S. Das stimmt nicht, ich war fast fertig! L.',p); }); }
  P.push(p=>{ EL('h3','','Aus dem Wasser gezogen',p); const f=EL('div','faenge',undefined,p); for(const k in FISCH) fischBild(f,k); }); const F=lesen(); for(let i=0;i<Math.max(1,Math.ceil(F.length/4));i++) P.push(p=>{ EL('h3','',i?'Mehr Aufnahmen':'Aufnahmen',p); if(!F.length) EL('p','leise','Noch keine. Die Kamera steht im Lager bereit.',p); const f=EL('div','aufnahmen',undefined,p); F.slice(i*4,i*4+4).forEach((q,j)=>{ const b=EL('figure','',undefined,f), m=EL('img','',undefined,b); m.src=q.img; m.alt='Aufnahme vom '+q.date; EL('figcaption','',q.date,b); const x=EL('button','weg',undefined,b); x.innerHTML=HSM_PAPIER.icon('zu'); x.title='Aufnahme entfernen'; x.onclick=()=>{ const a=lesen(); a.splice(i*4+j,1); try{ localStorage.setItem(FOTOS,JSON.stringify(a)); }catch(e){} kl('blatt'); malen(); }; }); });
  if(P.length%2) P.push(()=>{}); return P;
}
let seite=0, buchOffen=false;
function malen(){ const P=seiten(); seite=Math.max(0,Math.min(seite,P.length-2)); buchEl.textContent=''; const b=EL('div','buch',undefined,buchEl); [0,1].forEach(i=>P[seite+i](EL('div','bseite '+(i?'rechts':'links'),undefined,b))); const v=EL('button','um vor',undefined,b), z=EL('button','um rueck',undefined,b), x=EL('button','zu',undefined,b); v.innerHTML=svg('M9 5l7 7-7 7'); z.innerHTML=svg('M15 5l-7 7 7 7'); x.innerHTML=HSM_PAPIER.icon('zu'); v.title='Weiter'; z.title='Zurück'; x.title='Schließen (Esc)'; v.disabled=seite+2>=P.length; z.disabled=seite===0; v.onclick=()=>blaettern(1); z.onclick=()=>blaettern(-1); x.onclick=buchZu; }
function blaettern(d){ const a=seite; seite+=d*2; malen(); if(seite!==a){ kl('blatt'); const q=buchEl.querySelector(d>0?'.rechts':'.links'); q.classList.add('neu'); } }
function buch(){ zu(); buchOffen=true; buchEl.hidden=false; malen(); kl('blatt'); }
function buchZu(){ if(!buchOffen) return; buchOffen=false; buchEl.hidden=true; kl('blatt'); }

/* ---------- Sepiafoto ---------- */
function foto(){ setTimeout(()=>{ if(!imKap()) return;
  showSlots([]); marker.visible=false; const M=actors.filter(a=>a.tag&&a.tag.visible).map(a=>a.tag); M.forEach(m=>m.visible=false); renderer.render(scene,camera); M.forEach(m=>m.visible=true);
  const W=360, H=250, c=document.createElement('canvas'); c.width=W; c.height=H; const g=c.getContext('2d'), k=Math.max(W/canvas.width,H/canvas.height), col=LEVELS[levelIdx].bg.split(','); g.fillStyle=col[0]; g.fillRect(0,0,W,H); g.drawImage(canvas,(W-canvas.width*k)/2,(H-canvas.height*k)/2,canvas.width*k,canvas.height*k);
  const d=g.getImageData(0,0,W,H), q=d.data; for(let i=0;i<q.length;i+=4){ let l=(q[i]*0.35+q[i+1]*0.5+q[i+2]*0.15)/255; l=Math.min(1,Math.max(0,(l-0.08)*1.2+(Math.random()-0.5)*0.05)); q[i]=58+l*186; q[i+1]=38+l*182; q[i+2]=26+l*150; } g.putImageData(d,0,0); const r=g.createRadialGradient(W/2,H/2,H*0.35,W/2,H/2,W*0.62); r.addColorStop(0,'rgba(50,28,16,0)'); r.addColorStop(1,'rgba(50,28,16,.55)'); g.fillStyle=r; g.fillRect(0,0,W,H);
  const img=c.toDataURL('image/jpeg',0.72), a=lesen(); a.push({img,date:new Date().toLocaleDateString('de-DE')}); while(a.length>12) a.shift(); try{ localStorage.setItem(FOTOS,JSON.stringify(a)); }catch(e){}
  const z=EL('div','bandefoto',undefined,document.body), m=EL('img','',undefined,z); m.src=img; m.alt=''; EL('span','','Klebt im Skizzenbuch',z); setTimeout(()=>z.remove(),3000); },240); }

/* ---------- Knopf, Tasten ---------- */
const kB=EL('button'); kB.id='bBande'; kB.innerHTML=svg('M12 5 3.5 19.500h17zM12 5v0M9.500 19.500 12 13.500l2.500 6M12 5l-1.200-2M12 5l1.200-2'); kB.title='Lager gestalten (V)'; kB.addEventListener('click',e=>{ e.stopPropagation(); offen?zu():auf(); }); $('tlhead').insertBefore(kB,($('bKat')||$('bSave')).nextSibling);
// Skizzenbuch: in jedem Raum des Kapitels, hüpft kurz, wenn eine Seite dazugekommen ist
const kT=EL('button'); kT.id='bBuch'; kT.innerHTML=svg('M7 3.500h11v17H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2zM5 18.500a2 2 0 0 1 2-2h11M9.500 12.500l5-5 1.500 1.500-5 5h-1.500z'); kT.title='Tagebuch der Bande (T)'; kT.addEventListener('click',e=>{ e.stopPropagation(); buchOffen?buchZu():tagebuch(); }); $('tlhead').insertBefore(kT,kB.nextSibling);
let warSeiten=-1; const fertigeSeiten=()=>REISE.filter(q=>hat(q.n)).length;
function tagebuch(){ kT.classList.remove('neu'); const i=REISE.findIndex(q=>q.n===levelIdx); if(i>=0) seite=2+2*REISE.slice(0,i).filter(q=>LEVELS[q.n]).length; buch(); }   // schlägt die Seite des Raums auf, davor liegt die Karte
const kn=()=>{ kB.style.display=imLager()?'':'none'; kT.style.display=imKap()&&!istTut()?'':'none'; const f=fertigeSeiten(); if(warSeiten>=0&&f>warSeiten) kT.classList.add('neu'); warSeiten=f; }; { const l=loadLevel; loadLevel=function(n){ if(n!==LAGER) zu(); buchZu(); l(n); kn(); }; } setInterval(kn,1000); kn();
const _gate=window.HSM_KEYGATE; window.HSM_KEYGATE=e=>{ const menu=document.body.classList.contains('menu'), feld=e.target&&e.target.tagName==='INPUT';
  if(!menu&&!buchOffen&&e.code==='KeyT'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!feld&&imKap()&&!istTut()&&!dragging&&!petDrag&&!(window.HSM_SPIEL&&HSM_SPIEL.offen)){ tagebuch(); return true; }
  if(!menu&&buchOffen){ if(e.key==='Escape'||e.code==='KeyT') buchZu(); else if(e.key==='ArrowRight'||e.code==='KeyE') blaettern(1); else if(e.key==='ArrowLeft'||e.code==='KeyQ') blaettern(-1); return true; } if(!menu&&offen&&!feld&&!dragging&&(e.key==='Escape'||e.code==='KeyV')&&!e.repeat){ zu(); return true; } if(!menu&&feld&&e.target.id==='bandenname'){ if(e.key==='Escape') e.target.blur(); return e.key==='Escape'; }
  if(!menu&&!offen&&e.code==='KeyV'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!feld&&imLager()&&!dragging&&!petDrag){ auf(); return true; } return _gate?_gate(e):false; };
return {auf,zu,buch,buchZu,foto,get offen(){ return offen||buchOffen; }};
})();
