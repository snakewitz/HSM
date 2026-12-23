'use strict';
/* =========================================================
   Kapitel 3: Das Piratenschiff – gemeinsame Bausteine
   Fünf Räume sind Teile eines Schiffs (Vorbild: schwarze Galeone).
   Jeder Raum steht in einer eigenen Datei schiff1.js … schiff5.js und
   meldet sich mit SCHIFF.raum(n,{…}) an; Tür, Themen, Palette, Lichter,
   Kiste und Rückzugsort holen sich die anderen Skripte aus HSM_RAUM[n].
   Tags ist es gemütlich, bei „Licht aus“ spukt es: Nebel, Geist, Augen.
   Die Ansicht des ganzen Schiffs steht in schiffsansicht.js.
   ========================================================= */
window.HSM_RAUM=window.HSM_RAUM||{};
const SCHIFF=(()=>{
const RX=Math.PI/2, {hot,quiet,liveCanvas}=KIT;
// Holz des Schiffs: fast schwarz mit warmem Kern; Messing und Laternenlicht setzen die Akzente
const F={teer:0x2a2226,schwarz:0x3a2e30,dunkel:0x4c3a36,holz:0x6e4e3c,diele:0x8a6448,eisen:0x3c3f4a,messing:0xc99a45,tau:0xc8a878,licht:0xffc46a,spuk:0x6affb8,pergament:0xe8d3a0};
KAPITEL.push({name:'Das Piratenschiff',kurz:'Piraten',emoji:'🏴‍☠️',vorsatz:'Schiff ',raeume:[],jahr:1718,gruss:'Willkommen an Bord!',farben:['#2f7f78','#c0563a','#35598f','#8a2f42','#5a6a4a']});
const KAP=KAPITEL.length-1;

/* ---------- Was das Schiff sich merkt: Name, Flagge, Segel, Kartenteile ---------- */
const ZEICHEN={schaedel:'Totenkopf',anker:'Anker',krake:'Krake',geist:'Geist',katze:'Katze',stern:'Stern',herz:'Herz',saebel:'Säbel',krone:'Krone'};
const TUCH={schwarz:['Rabenschwarz','#2b2830'],nacht:['Nachtblau','#27365a'],blut:['Blutrot','#7a2230'],moos:['Moosgrün','#33513f'],violett:['Violett','#4d3266'],knochen:['Knochenweiß','#d8cdb4'],gold:['Schatzgold','#c9973a']};
const FARBE={knochen:['Knochen','#efe6d2'],gold:['Gold','#e8b84a'],rot:['Rot','#d0404a'],tuerkis:['Türkis','#5ad0c0'],spuk:['Spukgrün','#8affb0'],schwarz:['Schwarz','#221e26']};
const MUSTER={glatt:'Einfarbig',streifen:'Streifen',halb:'Zweigeteilt',flicken:'Flicken'};
const STAND0={name:'Schwarze Muschel',zeichen:'schaedel',tuch:'schwarz',farbe:'knochen',muster:'glatt',fetzen:true};
function stand(){ const s=S.schiff=S.schiff||{}; for(const k in STAND0) if(s[k]===undefined) s[k]=STAND0[k]; s.karte=s.karte||{}; return s; }
const teile=()=>Object.keys(stand().karte).length;
const kartKomplett=()=>teile()>=5;

/* ---------- Zeichen und Tücher malen ---------- */
function zeichen(g,k,x,y,r,c,hinten){
  g.save(); g.translate(x,y); g.scale(r,r); g.fillStyle=c; g.strokeStyle=c; g.lineCap='round'; g.lineJoin='round';
  const kreis=(a,b,q,f)=>{ g.fillStyle=f||c; g.beginPath(); g.arc(a,b,q,0,TAU); g.fill(); }, linie=(w,...p)=>{ g.lineWidth=w; g.beginPath(); g.moveTo(p[0],p[1]); for(let i=2;i<p.length;i+=2) g.lineTo(p[i],p[i+1]); g.stroke(); };
  const knochen=()=>{ [[-1,1],[1,1]].forEach(([s])=>{ linie(0.17,-0.82*s,0.28,0.82*s,0.92); [[-0.82*s,0.28],[0.82*s,0.92]].forEach(([a,b])=>{ kreis(a-0.07,b+0.09,0.12); kreis(a+0.07,b-0.09,0.12); }); }); };
  if(k==='schaedel'){ knochen(); kreis(0,-0.25,0.58); g.fillRect(-0.32,0.1,0.64,0.36); kreis(-0.23,-0.2,0.17,hinten); kreis(0.23,-0.2,0.17,hinten); g.beginPath(); g.moveTo(0,0); g.lineTo(-0.08,0.14); g.lineTo(0.08,0.14); g.fill(); [-0.12,0.04].forEach(q=>g.fillRect(q,0.28,0.07,0.2)); }
  else if(k==='anker'){ g.lineWidth=0.17; g.beginPath(); g.arc(0,-0.72,0.18,0,TAU); g.stroke(); linie(0.19,0,-0.52,0,0.82); linie(0.16,-0.4,-0.3,0.4,-0.3); g.lineWidth=0.19; g.beginPath(); g.arc(0,0.12,0.7,0.25,Math.PI-0.25); g.stroke(); [-1,1].forEach(s=>{ g.beginPath(); g.moveTo(s*0.9,0.05); g.lineTo(s*0.86,0.46); g.lineTo(s*0.5,0.3); g.fill(); }); }
  else if(k==='krake'){ g.beginPath(); g.ellipse(0,-0.4,0.44,0.56,0,0,TAU); g.fill(); [-0.75,-0.45,-0.16,0.16,0.45,0.75].forEach((q,i)=>{ g.lineWidth=0.16; g.beginPath(); g.moveTo(q*0.45,0); g.quadraticCurveTo(q*0.9,0.5,q*1.15,0.55+(i%2)*0.3); g.stroke(); }); kreis(-0.17,-0.28,0.12,hinten); kreis(0.17,-0.28,0.12,hinten); }
  else if(k==='geist'){ g.beginPath(); g.arc(0,-0.3,0.56,Math.PI,0); g.lineTo(0.56,0.8); for(let i=0;i<4;i++) g.quadraticCurveTo(0.42-i*0.28,0.5,0.28-i*0.28,0.8); g.fill(); kreis(-0.2,-0.3,0.12,hinten); kreis(0.2,-0.3,0.12,hinten); kreis(0,0.02,0.1,hinten); }
  else if(k==='katze'){ kreis(0,0.1,0.6); [-1,1].forEach(s=>{ g.fillStyle=c; g.beginPath(); g.moveTo(s*0.58,0.05); g.lineTo(s*0.54,-0.85); g.lineTo(s*0.08,-0.4); g.fill(); kreis(s*0.24,0.02,0.11,hinten); g.strokeStyle=hinten; linie(0.05,s*0.2,0.3,s*0.52,0.24); }); kreis(0,0.24,0.07,hinten); }
  else if(k==='stern'){ g.beginPath(); for(let i=0;i<10;i++){ const a=i/10*TAU-RX, q=i%2?0.42:1; g.lineTo(Math.cos(a)*q,Math.sin(a)*q); } g.fill(); }
  else if(k==='herz'){ g.beginPath(); g.moveTo(0,0.85); g.bezierCurveTo(-1.35,-0.1,-0.75,-1.05,0,-0.42); g.bezierCurveTo(0.75,-1.05,1.35,-0.1,0,0.85); g.fill(); }
  else if(k==='saebel'){ [-1,1].forEach(s=>{ g.lineWidth=0.18; g.beginPath(); g.moveTo(s*0.8,-0.8); g.quadraticCurveTo(s*0.5,0.1,-s*0.42,0.5); g.stroke(); linie(0.12,-s*0.62,0.32,-s*0.26,0.72); linie(0.15,-s*0.45,0.52,-s*0.75,0.82); }); }
  else { g.beginPath(); g.moveTo(-0.8,0.55); g.lineTo(-0.9,-0.5); g.lineTo(-0.42,0); g.lineTo(0,-0.8); g.lineTo(0.42,0); g.lineTo(0.9,-0.5); g.lineTo(0.8,0.55); g.fill(); kreis(0,-0.8,0.12); kreis(-0.9,-0.52,0.1); kreis(0.9,-0.52,0.1); g.fillRect(-0.8,0.62,1.6,0.16); [-0.4,0,0.4].forEach(q=>kreis(q,0.35,0.09,hinten)); }
  g.restore();
}
const heller=(hex,d)=>'#'+new T.Color(hex).offsetHSL(0,0,d).getHexString();
function malTuch(g,w,h,o){   // Grundfläche: Tuchfarbe, Muster, Nähte, Schatten
  const s=stand(), base=TUCH[s.tuch][1], c=FARBE[s.farbe][1]; g.clearRect(0,0,w,h); g.fillStyle=base; g.fillRect(0,0,w,h);
  if(s.muster==='streifen'){ g.globalAlpha=0.55; g.fillStyle=c; for(let i=1;i<7;i+=2) g.fillRect(i*w/7,0,w/7,h); g.globalAlpha=1; }
  else if(s.muster==='halb'){ g.globalAlpha=0.6; g.fillStyle=c; g.fillRect(w/2,0,w/2,h); g.globalAlpha=1; }
  else if(s.muster==='flicken'){ [[0.08,0.1,0.2,0.2],[0.7,0.62,0.22,0.24],[0.66,0.08,0.15,0.17],[0.12,0.68,0.17,0.18]].forEach((q,i)=>{ g.fillStyle=i%2?c:heller(base,0.12); g.globalAlpha=0.6; g.fillRect(q[0]*w,q[1]*h,q[2]*w,q[3]*h); g.globalAlpha=0.9; g.strokeStyle=heller(base,-0.08); g.setLineDash([w*0.018,w*0.012]); g.lineWidth=w*0.008; g.strokeRect(q[0]*w,q[1]*h,q[2]*w,q[3]*h); g.setLineDash([]); }); g.globalAlpha=1; }
  if(o&&o.segel){ g.fillStyle='rgba(0,0,0,.16)'; for(let i=1;i<6;i++) g.fillRect(i*w/6,0,Math.max(1,w*0.008),h); g.fillStyle='rgba(255,255,255,.05)'; for(let i=0;i<6;i++) g.fillRect(i*w/6+w*0.04,0,w*0.05,h); }
}
function malSegel(g,w,h,o){   // großes Segel, auf Wunsch mit Zeichen und zerfetztem Rand
  o=o||{}; const s=stand(); malTuch(g,w,h,{segel:true});
  const hinten=TUCH[s.tuch][1], c=s.farbe==='schwarz'&&s.tuch==='schwarz'?'#8a8490':FARBE[s.farbe][1]; if(o.zeichen) zeichen(g,s.zeichen,w/2,h*0.48,Math.min(w,h)*0.27,c,hinten);
  if(s.fetzen){ let q=(o.saat||1)*7919; const z=()=>(q=(q*16807)%2147483647)/2147483647; g.globalCompositeOperation='destination-out';
    let x=-4; while(x<w){ const b=w*(0.03+z()*0.06), t=h*(0.03+z()*z()*0.24); g.beginPath(); g.moveTo(x,h+2); g.lineTo(x+b*0.5,h-t); g.lineTo(x+b,h+2); g.fill(); x+=b*(0.8+z()*0.7); }
    for(let i=0;i<9;i++){ const a=w*(0.06+z()*0.88), b=h*(0.12+z()*0.75); if(o.zeichen&&Math.hypot(a-w/2,b-h/2)<Math.min(w,h)*0.33) continue; g.beginPath(); g.moveTo(a,b-h*0.05*z()-2); g.lineTo(a+w*0.024,b); g.lineTo(a+w*0.006,b+h*0.1*z()+4); g.lineTo(a-w*0.02,b+2); g.fill(); }
    g.globalCompositeOperation='source-over'; }
}
function malFahne(g,w,h){ const s=stand(); malTuch(g,w,h); zeichen(g,s.zeichen,w*0.48,h*0.5,h*0.33,s.farbe==='schwarz'&&s.tuch==='schwarz'?'#8a8490':FARBE[s.farbe][1],TUCH[s.tuch][1]); }
let tuecher=[]; const dauer=[];   // Tücher im Raum: werden neu gemalt, wenn sich Flagge oder Segel ändern
function tuchTex(w,h,mal,fest){ const c=document.createElement('canvas'); c.width=w; c.height=h; const g=c.getContext('2d'); mal(g,w,h); const t=new T.CanvasTexture(c); t.magFilter=T.NearestFilter; t.minFilter=T.LinearFilter; const q={t,neu(){ mal(g,w,h); t.needsUpdate=true; }}; (fest?dauer:tuecher).push(q); return t; }
const neuMalen=()=>tuecher.concat(dauer).forEach(q=>q.neu());
/* Segel w×h, hängt an seiner Oberkante (y=0) nach unten, bläht sich nach +z. weht(t,wind) bewegt es */
function segel(w,h,o){
  o=o||{}; const geo=new T.PlaneGeometry(w,h,12,8), m=new T.Mesh(geo,new T.MeshStandardMaterial({map:tuchTex(160,Math.round(160*h/w),(g,a,b)=>malSegel(g,a,b,o),o.fest),side:T.DoubleSide,roughness:0.95,alphaTest:0.5}));
  geo.translate(0,-h/2,0); m.castShadow=m.receiveShadow=true; const p=geo.attributes.position; if(o.oben) for(let i=0;i<p.count;i++) p.setX(i,p.getX(i)*(o.oben+(1-o.oben)*-p.getY(i)/h)); const b0=o.bauch===undefined?w*0.16:o.bauch;
  m.userData.weht=(t,k)=>{ k=k===undefined?1:k; for(let i=0;i<p.count;i++){ const u=p.getX(i)/w*2, v=-p.getY(i)/h; p.setZ(i,b0*k*(1-u*u*0.85)*Math.sin(Math.min(1,v*1.02)*2.55)+Math.sin(t*2.1+u*2+v*3)*0.035*w*0.2*v); } p.needsUpdate=true; };
  m.userData.weht(0,1); geo.computeVertexNormals(); return m;
}
/* Fahne w×h, hängt mit der linken Kante (x=0) am Mast und weht nach +x */
function fahne(w,h,fest){
  const geo=new T.PlaneGeometry(w,h,12,4), m=new T.Mesh(geo,new T.MeshStandardMaterial({map:tuchTex(96,Math.round(96*h/w),malFahne,fest),side:T.DoubleSide,roughness:0.95})); geo.translate(w/2,0,0); m.castShadow=true; const p=geo.attributes.position;
  m.userData.weht=t=>{ for(let i=0;i<p.count;i++){ const u=p.getX(i)/w; p.setZ(i,Math.sin(t*3.2-u*5)*0.12*w*u); } p.needsUpdate=true; }; m.userData.weht(0); return m;
}
/* Strickleiter/Wanten zwischen oben [x,y,z] und zwei Fußpunkten */
function wanten(p,oben,a,b,n,c){
  c=c||F.tau; const d=(u,q)=>[oben[0]+(q[0]-oben[0])*u,oben[1]+(q[1]-oben[1])*u,oben[2]+(q[2]-oben[2])*u], m=q=>[(a[0]+b[0])/2*(1-q)+a[0]*q,(a[1]+b[1])/2*(1-q)+a[1]*q,(a[2]+b[2])/2*(1-q)+a[2]*q];
  [a,m(0),b].forEach(q=>stick(p,oben,q,0.028,c)); for(let i=1;i<=n;i++){ const u=0.12+0.84*i/(n+0.4); stick(p,d(u,a),d(u,b),0.018,c); }
}

/* ---------- Bewegung: das Schiff schaukelt sanft (abschaltbar) ---------- */
const WK='hsm-schaukeln';
let an=true; try{ an=localStorage.getItem(WK)!=='0'; }catch(e){}
let kraft=an?1:0;
const wiege=t=>kraft*(Math.sin(t*0.62)*0.65+Math.sin(t*0.27+1.3)*0.35);   // -1 … 1
const schaukeln={get an(){ return an; },setzen(v){ an=!!v; try{ localStorage.setItem(WK,an?'1':'0'); }catch(e){} }};

/* ---------- Rumpf eines Raums ---------- */
const PL=(c,fuge,o)=>(g,w,h)=>{ const n=o.n||4, q=o.quer?h/n:w/n; for(let i=0;i<n;i++){ g.fillStyle=c[i%c.length]; o.quer?g.fillRect(0,i*q,w,q):g.fillRect(i*q,0,q,h); g.fillStyle=fuge; o.quer?g.fillRect(0,i*q,w,1):g.fillRect(i*q,0,1,h); const s=(i*37+11)%(o.quer?w:h); o.quer?g.fillRect(s,i*q,1,q):g.fillRect(i*q,s,q,1); g.fillStyle='rgba(0,0,0,.35)'; [3,-3].forEach(k=>o.quer?g.fillRect((s+k+w)%w,i*q+q/2,1,1):g.fillRect(i*q+q/2,(s+k+h)%h,1,1)); } };
/* rumpf(a,{pts,h,hs,open,boden:[4 Farben],wand:[3–4 Farben],leiste,spanten}) baut Boden, Planken-Wände und Spanten; gibt die Wände wie polyShell zurück */
function rumpf(a,o){
  const W=KIT.polyShell({pts:o.pts,h:o.h,hs:o.hs,open:o.open,tile:o.tile||2.6,slab:o.slab||F.teer,wallBase:o.wandKante||F.schwarz,trim:o.leiste||0x7a5642,skirt:o.sockel===undefined?F.schwarz:o.sockel,
    floor:PL(o.boden||['#8a6448','#7e5a40','#946c4e','#83603f'],'rgba(30,16,12,.6)',{quer:o.bodenQuer!==false}),
    wall:PL(o.wand||['#76584c','#6c5045','#806054','#72554a'],'rgba(20,10,10,.65)',{quer:true,n:8})});
  if(o.spanten!==0) W.forEach(w=>{ if(!w) return; const c=o.spanten||F.schwarz, k=[-1,1]; k.forEach(s=>{ const u=s*(w.len/2-0.02); bx(w.f,0.26,w.h,0.26,c,u,w.h/2,0.08,{cast:false,out:0.02}); if(w.h>3) stick(w.f,[u,w.h-1.0,0.12],[u-s*0.75,w.h-0.12,0.12],0.09,c); [0.7,w.h-0.5].forEach(y=>{ if(y>0.3) sp(w.f,0.045,F.messing,u,y,0.23,{out:0,cast:false}); }); w.block(u-0.2,u+0.2,0,w.h); }); });
  return W;
}
/* Meer vor den Fenstern: tags goldene Dünung, nachts Mond, grünes Leuchten und ein Geisterschiff. Der Horizont neigt sich mit dem Schiff */
function meer(a){
  return a.meer=a.meer||liveCanvas(96,72,(g,w,h,s)=>{
    const n=S.night, q=wiege(s), hy=h*(0.56+q*0.05), k=q*0.07, V=(c,...p)=>{ g.fillStyle=c; g.beginPath(); g.moveTo(p[0],p[1]); for(let i=2;i<p.length;i+=2) g.lineTo(p[i],p[i+1]); g.fill(); };
    const grd=g.createLinearGradient(0,0,0,hy); if(n){ grd.addColorStop(0,'#0a1020'); grd.addColorStop(1,'#1c3440'); } else { grd.addColorStop(0,'#5a4a86'); grd.addColorStop(0.55,'#d87a78'); grd.addColorStop(1,'#ffc887'); } g.fillStyle=grd; g.fillRect(0,0,w,h);
    if(n){ g.fillStyle='#cfe8d8'; for(let i=0;i<16;i++) if(Math.sin(s*1.3+i*2.1)>-0.5) g.fillRect((i*29)%w,(i*i*5+i*7)%(h*0.45),1,1); g.fillStyle='#e6f4d8'; g.beginPath(); g.arc(w*0.7,h*0.2,6,0,TAU); g.fill(); g.fillStyle='rgba(60,90,80,.5)'; g.fillRect(w*0.7-3,h*0.2-2,2,2); g.fillRect(w*0.7+1,h*0.2+1,3,2);
      const x=((s*1.6)%(w+60))-30, y=hy-1; g.globalAlpha=0.75; V('#5affb0',x-11,y,x+12,y,x+9,y+4,x-8,y+4); [[-6,9],[1,13],[7,8]].forEach(([p,t])=>{ g.fillRect(x+p,y-t,1,t); V('#3ad890',x+p-3,y-t+2,x+p+4,y-t+3,x+p+3,y-2,x+p-3,y-2); }); g.globalAlpha=1; }
    else { g.fillStyle='#fff0c0'; g.beginPath(); g.arc(w*0.38,hy-5,8,0,TAU); g.fill(); g.fillStyle='rgba(255,220,190,.7)'; const x=((s*1.5)%150)-30; g.fillRect(x,h*0.2,22,2); g.fillRect(x+5,h*0.2-2,12,2); g.fillRect((x+70)%140-10,h*0.33,17,2); }
    V(n?'#0f2c34':'#2f6f86',0,hy-k*w/2,w,hy+k*w/2,w,h,0,h);
    for(let i=0;i<26;i++){ const y=hy+2+(i*i*0.13+i*0.6)%(h-hy), x=(i*41+s*(3+i%4)*(i%2?1:-1)+400)%w; g.fillStyle=n?(i%3?'#1c4a50':'#4affa8'):(i%4?'#4f94a4':'#ffd9a0'); if(n&&i%3===0) g.globalAlpha=0.35+0.3*Math.sin(s+i); g.fillRect(x,y+k*(x-w/2),2+i%5,1); g.globalAlpha=1; }
  });
}
/* fenster(a,wand,u,y,breite,höhe,{form,rahmen,tex}); form: 'bull' rund mit Messing, 'pforte' Stückpforte mit Klappe, 'heck' Sprossenfenster, 'gitter' rund vergittert */
function fenster(a,w,u,y,ww,hh,o){
  o=o||{}; const f=w.f, form=o.form||'bull', c=o.rahmen||(form==='bull'?F.messing:F.schwarz), rund=form==='bull'||form==='gitter', geo=rund?new T.CircleGeometry(ww/2,24):new T.PlaneGeometry(ww,hh);
  if(rund) hh=ww; const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:(o.tex||meer(a)).t})); m.position.set(u,y,0.1); f.add(m);
  if(rund){ cy(f,ww/2+0.2,ww/2+0.2,0.1,c,u,y,0.03,{r:[RX,0,0],cast:false,out:0.03},24); add(f,new T.TorusGeometry(ww/2+0.06,0.075,8,28),c,u,y,0.1,{cast:false,out:0.02}); for(let i=0;i<8;i++){ const q=i/8*TAU+0.39; sp(f,0.04,F.teer,u+Math.cos(q)*(ww/2+0.15),y+Math.sin(q)*(ww/2+0.15),0.1,{out:0,cast:false}); }
    if(form==='gitter') [-0.25,0,0.25].forEach(k=>{ const l=Math.sqrt(0.25-k*k)*ww; bx(f,0.05,l*2,0.05,F.eisen,u+k*ww,y,0.14,{out:0.01,cast:false}); bx(f,l*2,0.05,0.05,F.eisen,u,y+k*ww,0.15,{out:0.01,cast:false}); }); }
  else { [[0,hh/2+0.09,ww+0.36,0.18],[0,-hh/2-0.09,ww+0.36,0.18],[-ww/2-0.09,0,0.18,hh],[ww/2+0.09,0,0.18,hh]].forEach(q=>bx(f,q[2],q[3],0.16,c,u+q[0],y+q[1],0.06,{cast:false,out:0.02}));
    if(form==='heck'){ const nx=Math.max(2,Math.round(ww/0.5)), ny=Math.max(2,Math.round(hh/0.55)); for(let i=1;i<nx;i++) bx(f,0.045,hh,0.05,c,u-ww/2+i*ww/nx,y,0.13,{out:0,cast:false}); for(let i=1;i<ny;i++) bx(f,ww,0.045,0.05,c,u,y-hh/2+i*hh/ny,0.13,{out:0,cast:false}); }
    if(form==='pforte'){ const k=new T.Group(); k.position.set(u,y+hh/2+0.16,0.1); k.rotation.x=-1.15; f.add(k); bx(k,ww+0.1,0.1,hh*0.8,0x7a2a30,0,0.0,hh*0.4,{cast:false,out:0.02}); [-0.3,0.3].forEach(x=>bx(k,0.08,0.03,hh*0.7,F.eisen,x*ww,0.06,hh*0.38,{out:0,cast:false})); } }
  w.block(u-ww/2-0.35,u+ww/2+0.35,y-hh/2-0.35,y+hh/2+(form==='pforte'?hh*0.75:0.35)); return m;
}
/* Hängelaterne: hängt an (x,y,z) und schwingt mit dem Schiff. Anklicken schaltet alle Laternen des Raums */
function laterne(a,x,y,z,o){
  o=o||{}; const l=o.l||0.6, g=new T.Group(); g.position.set(x,y,z); (o.an||world).add(g); const c=o.farbe||F.messing;
  stick(g,[0,0,0],[0,-l,0],0.02,F.eisen); const k=new T.Group(); k.position.y=-l; g.add(k);
  add(k,new T.TorusGeometry(0.09,0.02,6,14),c,0,-0.06,0,{out:0.01}); cy(k,0.05,0.24,0.16,c,0,-0.2,0,{out:0.02},6); cy(k,0.24,0.2,0.07,c,0,-0.74,0,{out:0.02},6); for(let i=0;i<6;i++){ const q=i/6*TAU; stick(k,[Math.cos(q)*0.2,-0.28,Math.sin(q)*0.2],[Math.cos(q)*0.18,-0.71,Math.sin(q)*0.18],0.016,c); }
  const kern=sp(k,0.13,0xffe2a0,0,-0.5,0,{s:[0.8,1.25,0.8],out:0,cast:false,m:{emissive:F.licht,emissiveIntensity:1}}); hot('laterne',g); pendel(a,g,{amp:o.amp||0.09,phase:x+z});
  const q={g,kern,x,y:y-l-0.5,z,parent:o.an||null}; a.laternen.push(q); return q;
}
/* pendel(a,gruppe,{amp,tempo,phase,achse}): schwingt um die gebaute Lage; stoss(gruppe) gibt Schwung */
function pendel(a,g,o){ o=o||{}; a.pendel.push({g,r:g.rotation.clone(),amp:o.amp||0.06,ph:o.phase||0,achse:o.achse||'z',s:0,t:0}); return g; }
const stoss=(a,g,k)=>{ const p=a.pendel.find(q=>q.g===g); if(p){ p.s=k||0.35; p.t=0; } };

/* ---------- Spuk bei „Licht aus“ ---------- */
const nebelTex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'), r=g.createRadialGradient(32,32,2,32,32,32); r.addColorStop(0,'rgba(255,255,255,.9)'); r.addColorStop(0.5,'rgba(255,255,255,.35)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.fillRect(0,0,64,64); return new T.CanvasTexture(c); })();
function geistBau(hut){
  const g=new T.Group(), k=new T.Group(); g.add(k); const m=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false}), H=m(0xc8ffe6,0.62), D=m(0x12302a,0.9), M=(geo,q,x,y,z,s)=>{ const e=new T.Mesh(geo,q); e.position.set(x,y,z); if(s) e.scale.set(...s); k.add(e); return e; };
  M(new T.LatheGeometry([[0.001,0.62],[0.16,0.58],[0.27,0.44],[0.3,0.25],[0.31,0],[0.36,-0.32],[0.27,-0.26]].map(q=>new T.Vector2(...q)),18),H,0,0,0); [-0.11,0.11].forEach(x=>M(new T.SphereGeometry(0.05,8,8),D,x,0.34,0.25,[1,1.4,0.5])); M(new T.SphereGeometry(0.035,8,8),D,0,0.21,0.28,[1,1.3,0.5]);
  const arme=[-1,1].map(s=>M(new T.SphereGeometry(0.09,8,8),H,s*0.34,0.12,0.12,[1.5,0.8,0.8]));
  if(hut!==0){ const T_=m(0x1c2a2e,0.95); M(new T.CylinderGeometry(0.16,0.2,0.17,14),T_,0,0.64,0); M(new T.CylinderGeometry(0.34,0.34,0.04,3),T_,0,0.57,0.02); M(new T.SphereGeometry(0.04,8,8),m(0xeafff4,0.95),0,0.63,0.18); }
  return {g,k,arme,mats:[H,D]};
}
/* spuk(a,{nebel:Anzahl,augen:[[x,y,z,Drehung]…],geist:true}) – alles unsichtbar, solange Licht an ist */
function spuk(a,o){
  o=o||{}; const R=a.spuk={k:0,nebel:[],augen:[],geist:null,wann:rnd(3,7)};
  for(let i=0;i<(o.nebel===undefined?10:o.nebel);i++){ const s=rnd(3.5,6), m=new T.Mesh(new T.PlaneGeometry(s,s*0.7),new T.MeshBasicMaterial({map:nebelTex,color:i%3?0x5fd8a8:0x8ab8d8,transparent:true,opacity:0,depthWrite:false})); m.rotation.x=-RX; m.rotation.z=rnd(0,6); m.position.set(rnd(ROOM.x0+1.5,ROOM.x1-1.5),0.16+i*0.045,rnd(ROOM.z0+1.2,ROOM.z1-1.2)); m.renderOrder=5; m.raycast=()=>{}; m.userData.spuk=true; world.add(m); R.nebel.push({m,x:m.position.x,z:m.position.z,p:rnd(0,6)}); }
  for(const [x,y,z,r] of o.augen||[]){ const g=new T.Group(); g.position.set(x,y,z); g.rotation.y=r||0; world.add(g); [-0.09,0.09].forEach(q=>{ const e=new T.Mesh(new T.CircleGeometry(0.055,12),new T.MeshBasicMaterial({color:0xc8ff7a})); e.position.x=q; g.add(e); const p=new T.Mesh(new T.CircleGeometry(0.022,8),new T.MeshBasicMaterial({color:0x10201a})); p.position.set(q,0,0.004); g.add(p); }); g.userData.spuk=true; g.visible=false; hot('augen',g); R.augen.push({g,p:rnd(0,6)}); }
  if(o.geist!==false){ const q=geistBau(); q.g.userData.spuk=true; q.g.visible=false; world.add(q.g); hot('geist',q.g); R.geist=q; }
}
const kicher=()=>{ if(quiet()) return; [880,740,932,784,1046].forEach((f,i)=>tone('sine',f,f*0.9,0.13,0.045,i*0.11)); };
function spukTakt(a,dt){
  const R=a.spuk; if(!R) return; R.k+=((S.night?1:0)-R.k)*Math.min(1,dt*1.6); const v=R.k>0.02;
  for(const q of R.nebel){ q.m.visible=v; if(v){ q.m.material.opacity=R.k*(0.15+0.05*Math.sin(a.t*0.5+q.p)); q.m.position.x=q.x+Math.sin(a.t*0.12+q.p)*1.3; q.m.position.z=q.z+Math.cos(a.t*0.1+q.p)*0.8; } }
  for(const q of R.augen){ const c=(a.t*0.5+q.p)%6; q.g.visible=R.k>0.6&&c>1.2&&!(q.weg>0); if(q.weg>0) q.weg-=dt; q.g.scale.y=Math.abs(((a.t+q.p*2)%3.1)-0.1)<0.09?0.1:1; }
  const G=R.geist; if(!G) return;
  if(!G.da){ G.g.visible=false; if(R.k>0.8&&(R.wann-=dt)<=0){ const p=randFreePoint(0.6), q=randFreePoint(0.6); G.da=1; G.t=0; G.von=p; G.nach=q; G.dauer=rnd(7,10); if(!quiet()){ tone('sine',330,392,1.6,0.03); tone('sine',392,311,1.8,0.025,0.9); } } return; }
  G.t+=dt; const u=G.t/G.dauer, x=G.von.x+(G.nach.x-G.von.x)*u, z=G.von.z+(G.nach.z-G.von.z)*u; G.g.visible=true; G.g.position.set(x+Math.sin(G.t*1.1)*0.4,1.5+hoeheAn(x,z)+Math.sin(G.t*1.9)*0.22,z); G.g.rotation.y=Math.atan2(camera.position.x-x,camera.position.z-z)+Math.sin(G.t*0.8)*0.5; G.arme.forEach((m,i)=>m.position.y=0.12+Math.sin(G.t*3+i*2)*0.07);
  const s=Math.min(1,G.t*1.2,(G.dauer-G.t)*1.2)*R.k; G.mats[0].opacity=0.62*Math.max(0,s); G.mats[1].opacity=0.9*Math.max(0,s); if(u>=1||R.k<0.3){ G.da=0; R.wann=rnd(9,18); }
}

/* ---------- Schatzkarte: in jedem Raum liegt ein Teil versteckt ---------- */
const karteTex=(()=>{ const c=document.createElement('canvas'); c.width=64; c.height=64; const g=c.getContext('2d'); g.fillStyle='#e8d3a0'; g.fillRect(0,0,64,64); g.fillStyle='#cfb47a'; for(let i=0;i<40;i++) g.fillRect((i*23)%64,(i*i*3)%64,3,2); g.strokeStyle='#8a5a2a'; g.lineWidth=2; g.beginPath(); g.moveTo(4,46); g.quadraticCurveTo(22,20,40,38); g.lineTo(64,30); g.stroke(); g.setLineDash([4,3]); g.strokeStyle='#b03030'; g.beginPath(); g.moveTo(8,10); g.quadraticCurveTo(36,14,44,52); g.stroke(); g.setLineDash([]); g.lineWidth=4; g.beginPath(); g.moveTo(44,46); g.lineTo(54,56); g.moveTo(54,46); g.lineTo(44,56); g.stroke(); return new T.CanvasTexture(c); })();
/* kartenteil(a,parent,x,y,z,{r:[…],s}) legt den Schnipsel hin; ohne {offen:true} erscheint er erst mit teil.zeigen() */
function kartenteil(a,parent,x,y,z,o){
  o=o||{}; const g=new T.Group(); g.position.set(x,y,z); if(o.r) g.rotation.set(...o.r); g.scale.setScalar(o.s||1); (parent||world).add(g);
  const sh=new T.Shape(); [[-0.3,-0.2],[-0.1,-0.24],[0.08,-0.19],[0.3,-0.22],[0.27,0.02],[0.31,0.2],[0.05,0.23],[-0.12,0.18],[-0.29,0.22],[-0.25,0]].forEach((q,i)=>i?sh.lineTo(...q):sh.moveTo(...q));
  const geo=new T.ExtrudeGeometry(sh,{depth:0.02,bevelEnabled:false}), uv=geo.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*1.6+0.5,uv.getY(i)*2+0.5); const m=new T.Mesh(geo,new T.MeshStandardMaterial({map:karteTex,roughness:0.9,emissive:0x5a4010,emissiveIntensity:0.35})); m.castShadow=true; g.add(m); outline(m,0.02);
  const n=levelIdxBau, hat=()=>!!stand().karte[n]; const q={g,frei:!!o.offen,zeigen(){ if(hat()||q.frei) return; q.frei=true; g.visible=true; q.pop=1; if(!quiet()) [1046,1319].forEach((f,i)=>tone('triangle',f,null,0.35,0.07,i*0.09)); }};
  g.visible=q.frei&&!hat(); hot('karte',g); a.karte=q; return q;
}
function karteNehmen(a){
  const q=a.karte, s=stand(); if(!q||!q.g.visible||s.karte[levelIdx]) return; s.karte[levelIdx]=1; persist(); const p=q.g.getWorldPosition(new T.Vector3()); q.g.visible=false; const n=teile();
  puff(p.x,p.y,p.z,0.9); popupAt(p,n<5?'🗺️ Kartenteil '+n+' von 5':'🗺️ Die Schatzkarte ist komplett!','info'); (n<5?[784,988,1175]:[784,988,1175,1568,1976]).forEach((f,i)=>tone('triangle',f,null,0.5,0.12,i*0.11)); if(window.HSM_SCHIFF&&HSM_SCHIFF.karteNeu) HSM_SCHIFF.karteNeu(n);
}

/* Viele kleine Teile, wenige Zeichenaufrufe: Teile gleicher Farbe und Art eines Gegenstands werden einmal zu einem Netz
   zusammengefasst und dann nur noch kopiert (Farbvarianten tauschen weiter ganze Farben) */
const packen=bauen=>{ let teile=null, frei=false; return g=>{ if(frei) return bauen(g);
  if(!teile){ const t=new T.Group(), by=new Map(); teile=[]; bauen(t); t.traverse(o=>{ if(o!==t&&(o.name||Object.keys(o.userData).length)) frei=true; }); if(frei){ teile=[]; } t.updateMatrixWorld(true); const v=new T.Vector3(), n3=new T.Matrix3();
    const dazu=(q,m,M4)=>{ const e=m.geometry.index?m.geometry.toNonIndexed():m.geometry, P_=e.attributes.position, N_=e.attributes.normal; n3.getNormalMatrix(M4); for(let i=0;i<P_.count;i++){ v.fromBufferAttribute(P_,i).applyMatrix4(M4); q.p.push(v.x,v.y,v.z); v.fromBufferAttribute(N_,i).applyMatrix3(n3).normalize(); q.n.push(v.x,v.y,v.z); } };
    t.traverse(m=>{ if(!m.isMesh) return; const k=m.material; if(k===OUT_MAT){ const q=by.get('rand')||{rand:1,p:[],n:[]}; by.set('rand',q); dazu(q,m,m.matrixWorld); return; }
      if(k.map||k.transparent||k.isMeshBasicMaterial){ const e=new T.Mesh(m.geometry,k); m.matrixWorld.decompose(e.position,e.quaternion,e.scale); e.castShadow=m.castShadow; e.receiveShadow=m.receiveShadow; teile.push({einzeln:e}); return; }
      const id=[k.color.getHex(),k.metalness,k.roughness,k.side,k.emissive.getHex(),k.emissiveIntensity].join(), q=by.get(id)||{k,p:[],n:[],c:m.castShadow}; by.set(id,q); dazu(q,m,m.matrixWorld); });
    for(const q of by.values()){ const e=new T.BufferGeometry(); e.setAttribute('position',new T.Float32BufferAttribute(q.p,3)); e.setAttribute('normal',new T.Float32BufferAttribute(q.n,3)); teile.push({geo:e,k:q.k,rand:q.rand,c:q.c}); } }
  if(frei) return bauen(g);   // Benanntes bewegt sich später: so lassen
  for(const q of teile){ let m; if(q.einzeln){ m=q.einzeln.clone(); m.material=q.einzeln.material.clone(); } else { m=new T.Mesh(q.geo,q.rand?OUT_MAT:q.k.clone()); if(q.rand) m.layers.set(1); else { m.castShadow=q.c; m.receiveShadow=true; } } g.add(m); } }; };
function sparen(){ for(const k in ITEMDEF) if(/^(rz_)?(la|ko|ma|ka|od)_/.test(k)){ ITEMDEF[k].build=packen(ITEMDEF[k].build); if(HANG[k]) HANG[k]=packen(HANG[k]); for(const v of VARIANTS[k]||[]) if(v.build) v.build=packen(v.build); } }

/* ---------- Raum anmelden ---------- */
let levelIdxBau=0;
const BASIS={tuer:1,themen:1,lichter:1,rueckzug:1,rollen:1,pflanzen:1};
/* raum(n,d): d wie bei KIT.register, dazu titel, sticker:[Emoji,Name,Text], tuer, themen, palette, rollen, lichter, lichterkiste, rueckzug, schiff:{x,y} */
function raum(n,d){
  const b=d.build, u=d.update, t=d.tap, gl=d.glows, li=d.light;
  LEVELS[n]={title:d.titel,actor:d.actor,bg:d.bg,hint:d.hint||'',items:[]};
  d.palette_=d.palette; delete d.palette;   // KIT trägt seine Palette selbst unter „palette“ ein (farben.js)
  d.build=a=>{ levelIdxBau=n; tuecher=[]; Object.assign(a,{n,next:2,laternen:[],pendel:[],hell:true,geknarrt:rnd(4,9)}); b(a); if(!a.spuk) spuk(a,{}); };
  d.light=night=>{ if(li) li(night); else if(!night){ hemi.intensity=0.74; hemi.color.set(0xffe6cc); sun.intensity=0.6; sun.color.set(0xffd2a0); } else { hemi.color.lerp(new T.Color(0x6ab8a0),0.35); } };
  d.update=(dt,a)=>{
    kraft+=((an?1:0)-kraft)*Math.min(1,dt*1.5); const w=wiege(a.t);
    for(const p of a.pendel){ p.t+=dt; p.s*=Math.exp(-dt*0.9); p.g.rotation[p.achse]=p.r[p.achse]+w*p.amp+Math.sin(a.t*1.7+p.ph)*p.amp*0.18*kraft+Math.sin(p.t*4.2)*p.s; }
    for(const q of a.laternen){ const k=a.hell?0.9+0.12*Math.sin(a.t*7+q.x*3)*Math.sin(a.t*3.1+q.z):0.03; q.kern.material.emissiveIntensity=k; q.kern.material.color.setHex(a.hell?0xffe2a0:0x4a4038); }
    spukTakt(a,dt); if(a.karte&&a.karte.pop>0){ a.karte.pop=Math.max(0,a.karte.pop-dt*1.6); a.karte.g.position.y+=Math.sin(a.karte.pop*Math.PI)*dt*0.5*(a.karte.pop>0.5?1:-1); }
    a.geknarrt-=dt; if(a.geknarrt<=0){ a.geknarrt=rnd(7,16); if(!quiet()){ const f=rnd(70,120); tone('triangle',f,f*rnd(0.75,1.25),rnd(0.5,1.0),0.035); noise(rnd(1.6,2.6),0.03,'lowpass',420,0.3,0.9); if(S.night&&Math.random()<0.5) tone('sine',rnd(300,420),rnd(260,340),2.4,0.014,0.4); } }
    if(u) u(dt,a);
  };
  d.glows=(add_,a)=>{ if(a.hell) a.laternen.slice(0,4).forEach(q=>{ const p=q.kern.getWorldPosition(new T.Vector3()); add_(p.x,p.y-0.1,p.z,F.licht,0.85); }); if(a.spuk&&a.spuk.geist&&a.spuk.geist.da){ const p=a.spuk.geist.g.position; add_(p.x,p.y,p.z,F.spuk,0.8*a.spuk.k); } if(gl) gl(add_,a); };
  d.tap=(k,a)=>{
    if(k==='laterne'){ a.hell=!a.hell; sfx.pop(); if(a.hell) noise(0.2,0.12,'bandpass',1800); a.laternen.forEach(q=>stoss(a,q.g,0.12)); return; }
    if(k==='karte'){ karteNehmen(a); return; }
    if(k==='geist'){ const G=a.spuk.geist; if(G.da&&G.t<G.dauer-1){ popupAt(G.g.position.clone().setY(G.g.position.y+0.8),'Buh!','info'); G.t=G.dauer-0.9; kicher(); } return; }
    if(k==='augen'){ for(const q of a.spuk.augen) q.weg=rnd(5,9); if(!quiet()){ tone('sine',900,1400,0.08,0.05); noise(0.25,0.06,'bandpass',2200,0.08); } return; }
    if(t) t(k,a);
  };
  KIT.register(n,d); HSM_RAUM[n]=d; KAPITEL[KAP].raeume.push(n); KAPITEL[KAP].raeume.sort((x,y)=>x-y);
  if(d.lichterkiste) (window.HSM_LICHTKISTE=window.HSM_LICHTKISTE||{})[n]=d.lichterkiste;
  if(d.sticker) STICKERS.push(['done'+n,...d.sticker]);
}
/* neue Kisten-Arten des Kapitels */
Object.assign(CATS,{beute:{label:'Beute',types:''},kombuese:{label:'Kombüse',types:''},seesack:{label:'Seesack',types:''},kapitaen:{label:'Kapitän',types:''},deck:{label:'Deck',types:''}});
const inKiste=(cat,types)=>{ CATS[cat].types+=(CATS[cat].types?',':'')+types; };
const leucht=(c,i)=>({out:0,cast:false,m:{emissive:c,emissiveIntensity:i===undefined?1:i}});
const css=document.createElement('style'); css.textContent='body[data-kapitel="3"] button{background:#4a3a38;box-shadow:0 3px 0 #1c1416;color:#f0dcb0}body[data-kapitel="3"] button.on{background:#c99a45;color:#241a1c;box-shadow:0 3px 0 #6a4a1c}body[data-kapitel="3"] #tl{font-family:Georgia,"Times New Roman",serif}'; document.head.appendChild(css);
return {F,KAP,ZEICHEN,TUCH,FARBE,MUSTER,stand,teile,kartKomplett,zeichen,malSegel,malFahne,neuMalen,segel,fahne,wanten,tuchTex,malTuch,wiege,schaukeln,rumpf,meer,fenster,laterne,pendel,stoss,geistBau,spuk,kicher,kartenteil,raum,inKiste,leucht,packen,sparen,planken:PL};
})();
