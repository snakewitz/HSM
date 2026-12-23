'use strict';
/* =========================================================
   Kapitel 4 „Die Abendrot-Bande“ (1880): gemeinsame Bausteine
   Solange das Kapitel nicht abgenommen ist, lädt es nur mit der Vorschau (Admin → Kapitel 4 Vorschau,
   localStorage hsm-vorschau-4). Ohne Vorschau tut diese Datei nichts und window.WILD fehlt.
     WILD.stand()        Name, Zeichen, Farbe, Platz, Zelte, Wagen der Bande (S.bande)
     WILD.tuch(name)     lebendiges Stoffbild, malt sich neu, sobald man es im Lager umgestaltet
     WILD.wenn(obj,fn)   Teil ist nur zu sehen (und zu greifen), solange fn() stimmt
     WILD.land(a,art)    Landschaft rund ums Lager: klippe, see, wald
     WILD.raum(n,{…})    wie SCHIFF.raum: alles zu einem Raum an einer Stelle
   ========================================================= */
window.WILD=(()=>{
let vor=false; try{ vor=localStorage.getItem('hsm-vorschau-4')==='1'; }catch(e){}
if(!vor) return undefined;
const RX=Math.PI/2, {liveCanvas,hot,quiet}=KIT;
const F={holz:0x9a6a42,dunkel:0x5f4030,hell:0xc79a63,leder:0x8a4f2c,messing:0xd0a24a,eisen:0x4a4650,blech:0xb8bcc4,leinen:0xe6d6b0,rot:0xa8402f,tuerkis:0x3a8a86,senf:0xd09a3c,denim:0x4a6488,creme:0xf4e8cc,seil:0xc8a468,licht:0xffb45a};
KAPITEL.push({name:'Die Abendrot-Bande',kurz:'Wilder Westen',emoji:'🤠',vorsatz:'',raeume:[],jahr:1880,gruss:'Willkommen am Lagerfeuer',farben:['#7a93a8','#a8703a','#a8402f','#5f7a52','#d08a3c'],
  lied:{bar:6.8,pluck:'triangle',chords:[[98,146.8,196,246.9],[82.4,123.5,164.8,246.9],[65.4,130.8,196,261.6],[73.4,146.8,220,293.7]],notes:[392,440,493.9,587.3,659.3,784]}});
const KAP=KAPITEL.length-1;

/* ---------- Die Bande: Name, Zeichen, Farben, Zelte, Wagen, Platz ---------- */
const FARBE={rot:['Abendrot','#b0432f'],gold:['Gold','#d9a441'],tuerkis:['Türkis','#3a8f8a'],creme:['Knochen','#f0e2c0'],schwarz:['Ruß','#332c30'],gruen:['Salbeigrün','#64784e']};
const STOFF={leinen:['Leinen','#e8dab8'],sand:['Sand','#cfae7c'],ocker:['Ocker','#cf9540'],rost:['Rost','#ad573b'],salbei:['Salbei','#949f78'],denim:['Denim','#587592'],pflaume:['Pflaume','#7e4d66'],kohle:['Kohle','#554c50']};
const MUSTER={glatt:'Glatt',streifen:'Streifen',karo:'Karo',zacken:'Zacken',rauten:'Rauten',sterne:'Sterne'};
const ZEICHEN={sonne:'Abendsonne',rabe:'Rabe',hufeisen:'Hufeisen',stern:'Stern',schaedel:'Rinderschädel',rose:'Wüstenrose',kaktus:'Kaktus',feder:'Feder'};
const PLATZ={klippe:'Klippe überm Tal',see:'Seeufer',wald:'Waldlichtung'};
const ZELTE={chef:'Zelt des Anführers',alt:'Zelt des alten Freundes',held:'Zelt mit dem Skizzenbuch',louis:'Louis’ Zelt'};
const zVor={chef:{stoff:'leinen',muster:'streifen',flicken:0,wimpel:true,klappe:true,zeichen:true},alt:{stoff:'sand',muster:'glatt',flicken:1,wimpel:false,klappe:true,zeichen:false},held:{stoff:'salbei',muster:'glatt',flicken:0,wimpel:false,klappe:true,zeichen:false},louis:{stoff:'ocker',muster:'karo',flicken:3,wimpel:true,klappe:true,zeichen:false}};
function stand(){
  const s=S.bande=S.bande||{}; for(const [k,v] of [['name','Die Abendrot-Bande'],['zeichen','sonne'],['farbe','rot'],['grund','creme'],['platz','klippe']]) if(s[k]===undefined) s[k]=v;
  const fuell=(o,v)=>{ for(const k in v) if(o[k]===undefined) o[k]=v[k]; return o; }; s.zelte=s.zelte||{}; for(const k in zVor) s.zelte[k]=fuell(s.zelte[k]||{},zVor[k]);
  s.wagen=fuell(s.wagen||{},{art:'vorrat',stoff:'leinen',muster:'glatt',farbe:'tuerkis',ladung:true,zeichen:true,wimpel:false}); s.fang=s.fang||{}; return s;
}
/* Zeichen der Bande, Mitte x/y, Größe r; c Farbe, d Grund für Aussparungen */
function zeichen(g,k,x,y,r,c,d){
  const P=(...q)=>{ g.beginPath(); g.moveTo(x+q[0]*r,y+q[1]*r); for(let i=2;i<q.length;i+=2) g.lineTo(x+q[i]*r,y+q[i+1]*r); g.closePath(); g.fill(); }, K=(a,b,q,s,e)=>{ g.beginPath(); g.arc(x+a*r,y+b*r,q*r,s||0,e===undefined?TAU:e); g.fill(); };
  g.save(); g.fillStyle=g.strokeStyle=c; g.lineCap='round'; g.lineJoin='round';
  if(k==='sonne'){ K(0,0.22,0.52,Math.PI,TAU); g.fillRect(x-r,y+0.28*r,2*r,0.12*r); g.fillRect(x-0.7*r,y+0.5*r,1.4*r,0.1*r); g.fillRect(x-0.35*r,y+0.7*r,0.7*r,0.09*r); for(let i=0;i<7;i++){ const a=Math.PI+(i+0.5)/7*Math.PI, X=Math.cos(a), Y=Math.sin(a), n=0.09; P(X*0.64-Y*n,0.22+Y*0.64+X*n,X*0.98,0.22+Y*0.98,X*0.64+Y*n,0.22+Y*0.64-X*n); } }
  else if(k==='rabe'){ g.beginPath(); g.ellipse(x-0.05*r,y+0.1*r,0.5*r,0.3*r,-0.35,0,TAU); g.fill(); K(0.38,-0.32,0.24); P(0.55,-0.42,0.98,-0.24,0.55,-0.18); P(-0.35,0.1,-1,0.62,-0.72,0.72,-0.05,0.4); P(-0.3,-0.15,-0.75,-0.7,0.25,-0.05); g.lineWidth=0.08*r; g.beginPath(); g.moveTo(x,y+0.35*r); g.lineTo(x-0.02*r,y+0.85*r); g.moveTo(x+0.2*r,y+0.3*r); g.lineTo(x+0.22*r,y+0.85*r); g.stroke(); g.fillStyle=d; K(0.42,-0.36,0.06); }
  else if(k==='hufeisen'){ g.lineWidth=0.34*r; g.lineCap='butt'; g.beginPath(); g.arc(x,y-0.12*r,0.58*r,Math.PI*0.86,Math.PI*2.14); g.stroke(); P(-0.72,0.1,-0.42,0.16,-0.3,0.8,-0.68,0.8); P(0.72,0.1,0.42,0.16,0.3,0.8,0.68,0.8); g.fillStyle=d; for(let i=0;i<6;i++){ const a=Math.PI*0.9+i/5*Math.PI*1.2; K(Math.cos(a)*0.58,-0.12+Math.sin(a)*0.58,0.055); } }
  else if(k==='stern'){ g.beginPath(); for(let i=0;i<10;i++){ const a=-RX+i*Math.PI/5, q=(i%2?0.42:1)*r; g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q); } g.closePath(); g.fill(); g.fillStyle=d; K(0,0,0.18); }
  else if(k==='schaedel'){ P(-0.34,-0.4,0.34,-0.4,0.3,0.1,0.16,0.85,-0.16,0.85,-0.3,0.1); g.lineWidth=0.2*r; g.beginPath(); g.moveTo(x-0.3*r,y-0.28*r); g.quadraticCurveTo(x-0.95*r,y-0.2*r,x-0.9*r,y-0.85*r); g.moveTo(x+0.3*r,y-0.28*r); g.quadraticCurveTo(x+0.95*r,y-0.2*r,x+0.9*r,y-0.85*r); g.stroke(); g.fillStyle=d; K(-0.17,-0.08,0.1); K(0.17,-0.08,0.1); P(-0.08,0.5,0,0.38,0.08,0.5,0,0.66); }
  else if(k==='rose'){ for(let i=0;i<5;i++){ const a=i/5*TAU-RX; K(Math.cos(a)*0.4,-0.18+Math.sin(a)*0.4,0.32); } K(0,-0.18,0.42); g.lineWidth=0.1*r; g.beginPath(); g.moveTo(x,y+0.4*r); g.lineTo(x,y+r); g.stroke(); P(0,0.7,0.5,0.42,0.34,0.78); g.strokeStyle=d; g.lineWidth=0.08*r; g.beginPath(); g.arc(x,y-0.18*r,0.16*r,0,4.4); g.stroke(); g.beginPath(); g.arc(x,y-0.18*r,0.36*r,1,5); g.stroke(); }
  else if(k==='kaktus'){ g.lineWidth=0.36*r; g.beginPath(); g.moveTo(x,y+0.85*r); g.lineTo(x,y-0.75*r); g.stroke(); g.lineWidth=0.24*r; g.beginPath(); g.moveTo(x,y+0.3*r); g.lineTo(x-0.55*r,y+0.3*r); g.lineTo(x-0.55*r,y-0.2*r); g.moveTo(x,y+0.05*r); g.lineTo(x+0.55*r,y+0.05*r); g.lineTo(x+0.55*r,y-0.45*r); g.stroke(); }
  else { g.save(); g.translate(x,y); g.rotate(0.5); g.beginPath(); g.ellipse(0,-0.1*r,0.3*r,0.85*r,0,0,TAU); g.fill(); g.fillStyle=d; g.fillRect(-0.03*r,-0.8*r,0.06*r,1.6*r); [[-0.3,0],[0.12,0.25],[-0.32,0.4]].forEach(q=>g.fillRect(q[0]*r,q[1]*r-0.2*r,0.2*r,0.07*r)); g.fillStyle=c; g.fillRect(-0.05*r,0.6*r,0.1*r,0.45*r); g.restore(); }
  g.restore();
}
const mix=(a,b,k)=>'#'+new T.Color(a).lerp(new T.Color(b),k).getHexString();
/* Stoff mit Webkante, Muster, Flicken */
function malStoff(g,w,h,o){
  const c=(STOFF[o.stoff]||STOFF.leinen)[1], z=FARBE[stand().farbe][1], m=mix(c,z,0.72), s=mix(c,'#3a2418',0.16); g.fillStyle=c; g.fillRect(0,0,w,h);
  if(o.muster==='streifen') for(let i=0;i<4;i++){ g.fillStyle=m; g.fillRect(i*w/4+w/16,0,w/9,h); g.fillStyle=mix(c,z,0.35); g.fillRect(i*w/4+w/16+w/8,0,w/40,h); }
  else if(o.muster==='karo'){ g.globalAlpha=0.5; g.fillStyle=m; for(let i=0;i<4;i++){ g.fillRect(i*w/4,0,w/8,h); g.fillRect(0,i*h/4,w,h/8); } g.globalAlpha=1; }
  else if(o.muster==='zacken'){ g.strokeStyle=m; g.lineWidth=h/14; for(let r=0;r<4;r++){ if(r%2) g.strokeStyle=mix(c,'#3a8f8a',0.6); else g.strokeStyle=m; g.beginPath(); for(let i=-1;i<=16;i++) g.lineTo(i*w/16,(r+0.5)*h/4+(i%2?-1:1)*h/20); g.stroke(); } }
  else if(o.muster==='rauten'){ for(let r=0;r<4;r++) for(let i=0;i<4;i++){ const x=(i+(r%2)*0.5+0.25)*w/4, y=(r+0.5)*h/4, q=w/11; [[m,1],[c,0.55],[z,0.28]].forEach(([f,k])=>{ g.fillStyle=f; g.beginPath(); g.moveTo(x,y-q*k); g.lineTo(x+q*k,y); g.lineTo(x,y+q*k); g.lineTo(x-q*k,y); g.fill(); }); } }
  else if(o.muster==='sterne') for(let r=0;r<4;r++) for(let i=0;i<4;i++) zeichen(g,'stern',(i+(r%2)*0.5+0.25)*w/4,(r+0.5)*h/4,w/18,m,c);
  g.fillStyle=s; g.globalAlpha=0.35; for(let i=0;i<w;i+=4) g.fillRect(i,0,1,h); for(let i=0;i<h;i+=4) g.fillRect(0,i,w,1); g.globalAlpha=0.5; for(let i=0;i<26;i++) g.fillRect((i*47)%w,(i*i*13)%h,3+i%5,1); g.globalAlpha=1;
  const L=[[0.12,0.58,0.2,'#8a5a3a'],[0.62,0.2,0.18,'#5a7a78'],[0.44,0.72,0.15,'#b0604a'],[0.78,0.66,0.17,'#d8c08a'],[0.28,0.14,0.14,'#6a5a7a'],[0.05,0.22,0.13,'#94a070']], n=[0,2,4,6][o.flicken||0];
  for(let i=0;i<n;i++){ const [a,b,q,f]=L[i], x=a*w, y=b*h, t=q*w; g.save(); g.translate(x+t/2,y+t/2); g.rotate((i%2?-1:1)*0.12); g.fillStyle=f; g.fillRect(-t/2,-t/2,t,t*0.85); if(i%2){ g.fillStyle='rgba(255,240,210,.35)'; for(let k=0;k<3;k++) g.fillRect(-t/2+k*t/3,-t/2,t/8,t*0.85); } g.strokeStyle='#f4e8cc'; g.lineWidth=1.5; g.setLineDash([4,3]); g.strokeRect(-t/2+2,-t/2+2,t-4,t*0.85-4); g.restore(); }
}
/* lebendige Stoffbilder: 'zelt:chef', 'wagen', 'fahne', 'wimpel', 'schild' */
const tuecher={};
const malTuch=(name,g,w,h)=>{ const s=stand(), [a,b]=name.split(':'), z=FARBE[s.farbe][1], u=FARBE[s.grund===s.farbe?(s.farbe==='creme'?'schwarz':'creme'):s.grund][1];
  if(a==='zelt') malStoff(g,w,h,s.zelte[b]); else if(a==='wagen') malStoff(g,w,h,{stoff:s.wagen.stoff,muster:s.wagen.muster,flicken:s.wagen.art==='siedler'?2:0});
  else if(a==='marke'){ g.clearRect(0,0,w,h); zeichen(g,s.zeichen,w/2,h/2,h*0.42,z,'rgba(0,0,0,.35)'); }
  else if(a==='fahne'){ g.fillStyle=z; g.fillRect(0,0,w,h); g.fillStyle='rgba(0,0,0,.14)'; for(let i=0;i<w;i+=16) g.fillRect(i,0,7,h); g.strokeStyle=u; g.lineWidth=4; g.strokeRect(6,6,w-12,h-12); zeichen(g,s.zeichen,w/2,h/2,h*0.32,u,z); }
  else if(a==='schild'){ g.fillStyle='#8a5f3c'; g.fillRect(0,0,w,h); for(let i=0;i<4;i++){ g.fillStyle=i%2?'#94683f':'#7e5636'; g.fillRect(0,i*h/4,w,h/4-1); } zeichen(g,s.zeichen,h*0.5,h*0.5,h*0.34,'#f4e2b8','#7e5636'); g.fillStyle='#f4e2b8'; let q=34; g.textBaseline='middle'; do{ g.font='bold '+q+'px Georgia,serif'; q-=2; }while(g.measureText(s.name).width>w-h*1.05&&q>9); g.fillText(s.name,h*0.95,h*0.53); }
};
function tuch(name,w,h,wieder){ if(tuecher[name]) return tuecher[name].t; const c=document.createElement('canvas'); c.width=w||128; c.height=h||128; const g=c.getContext('2d'), t=new T.CanvasTexture(c); if(wieder!==false) t.wrapS=t.wrapT=T.RepeatWrapping; t.magFilter=T.NearestFilter; t.minFilter=T.LinearFilter; malTuch(name,g,c.width,c.height); tuecher[name]={t,neu(){ malTuch(name,g,c.width,c.height); t.needsUpdate=true; }}; return t; }
/* Teile, die man im Gestalten-Zettel an- und ausschaltet */
const _nix=()=>{};
const zeigen=o=>{ const v=!!o.userData.wenn(); o.visible=v; o.traverse(m=>{ if(m.isMesh){ if(v) delete m.raycast; else m.raycast=_nix; } }); };
const wenn=(o,fn)=>{ o.userData.wenn=fn; zeigen(o); return o; };
const lack=(m,fn)=>{ m.userData.lack=fn; m.material.color.set(fn()); return m; };
function neuMalen(){ for(const k in tuecher) tuecher[k].neu(); scene.traverse(o=>{ if(o.userData.wenn) zeigen(o); if(o.userData.lack) o.material.color.set(o.userData.lack()); }); }

/* ---------- Tuchfläche zwischen vier Ecken: unten links, unten rechts, oben rechts, oben links; bauch hängt durch ---------- */
function bahn(g,p,tex,o){
  o=o||{}; const n=o.n||6, geo=new T.PlaneGeometry(1,1,n,n), q=geo.attributes.position, uv=geo.attributes.uv, b=o.bauch||0;
  for(let i=0;i<q.count;i++){ const u=q.getX(i)+0.5, v=q.getY(i)+0.5, L=k=>(p[0][k]*(1-u)+p[1][k]*u)*(1-v)+(p[3][k]*(1-u)+p[2][k]*u)*v, s=Math.sin(u*Math.PI)*Math.sin(v*Math.PI); q.setXYZ(i,L(0)+(o.bx||0)*s,L(1)-b*s,L(2)+(o.bz||0)*s); uv.setXY(i,u*(o.ru||1),v*(o.rv||1)); }
  geo.computeVertexNormals(); const m=new T.Mesh(geo,new T.MeshStandardMaterial({map:tex,side:T.DoubleSide,roughness:0.95,transparent:!!o.klar,alphaTest:o.klar?0.4:0})); m.castShadow=!o.klar; m.receiveShadow=true; g.add(m);
  if(o.saum!==0) for(let e=0;e<4;e++){ if(o.saum&&!o.saum.includes(e)) continue; const a=p[e], c=p[(e+1)%4]; if(Math.hypot(a[0]-c[0],a[1]-c[1],a[2]-c[2])>0.05) stick(g,a,c,o.dick||0.022,o.saumfarbe||0x7a5a3c); }
  return m;
}
/* Wimpelkette zwischen zwei Punkten, in den Farben der Bande */
function wimpel(g,a,b,n,bauch){
  const p=u=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-(bauch||0.18)*4*u*(1-u),a[2]+(b[2]-a[2])*u], ry=-Math.atan2(b[2]-a[2],b[0]-a[0]); for(let i=0;i<6;i++) stick(g,p(i/6),p((i+1)/6),0.01,F.seil);
  for(let i=0;i<n;i++){ const q=p((i+0.5)/n), sh=new T.Shape(); sh.moveTo(-0.1,0); sh.lineTo(0.1,0); sh.lineTo(0,-0.24); const m=new T.Mesh(new T.ShapeGeometry(sh),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:0.95})); m.position.set(q[0],q[1],q[2]); m.rotation.y=ry; m.castShadow=true; g.add(m); lack(m,()=>{ const s=stand(); return i%2?FARBE[s.grund===s.farbe?'creme':s.grund][1]:FARBE[s.farbe][1]; }); }
}

/* ---------- Kleine Helfer ---------- */
const packe=g=>{   // Kleinteile gleicher Farbe zu einem Netz, für Landschaft und große Möbel
  g.updateMatrixWorld(true); const inv=new T.Matrix4().copy(g.matrixWorld).invert(), by=new Map(), v=new T.Vector3(), n3=new T.Matrix3(), M4=new T.Matrix4();
  g.traverse(m=>{ if(!m.isMesh||m.children.length||m.material===OUT_MAT||m.material.map||m.material.transparent||m.userData.lack) return; const q=m.material, k=[q.color.getHex(),q.roughness,q.side,q.flatShading,q.emissive.getHex()].join(); if(!by.has(k)) by.set(k,[]); by.get(k).push(m); });
  for(const l of by.values()){ if(l.length<2) continue; const pos=[], nor=[];
    for(const m of l){ const q=m.geometry.index?m.geometry.toNonIndexed():m.geometry, P=q.attributes.position, R=q.attributes.normal; M4.multiplyMatrices(inv,m.matrixWorld); n3.getNormalMatrix(M4); for(let i=0;i<P.count;i++){ v.fromBufferAttribute(P,i).applyMatrix4(M4); pos.push(v.x,v.y,v.z); v.fromBufferAttribute(R,i).applyMatrix3(n3).normalize(); nor.push(v.x,v.y,v.z); } m.parent.remove(m); }
    const G=new T.BufferGeometry(); G.setAttribute('position',new T.Float32BufferAttribute(pos,3)); G.setAttribute('normal',new T.Float32BufferAttribute(nor,3)); const m=new T.Mesh(G,l[0].material); m.castShadow=l.some(q=>q.castShadow); m.receiveShadow=true; g.add(m); }
  return g;
};
const dreh=(g,pts,c,x,y,z,o,seg)=>add(g,new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),seg||16),c,x||0,y||0,z||0,Object.assign({out:0.03,m:{side:T.DoubleSide,roughness:0.6}},o));
const reif=(g,R,r,c,x,y,z,o)=>add(g,new T.TorusGeometry(R,r,6,20),c,x,y,z,Object.assign({r:[RX,0,0],out:0.012},o));
const platte=(g,p,d,c,x,y,z,o)=>{ let s=p; if(Array.isArray(p)){ s=new T.Shape(); p.forEach(([a,b],i)=>i?s.lineTo(a,b):s.moveTo(a,b)); s.closePath(); } return add(g,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:10}),c,x,y,z,Object.assign({out:0.015},o)); };
const bilder={}, druck=(g,key,w,h,mal,x,y,z,r)=>{ const t=bilder[key]||(bilder[key]=ctex(64,Math.max(16,Math.round(64*h/w)),mal,1,1)), m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:0.9})); m.receiveShadow=true; m.position.set(x,y,z); if(r) m.rotation.set(...r); g.add(m); return m; };
const kiste=(g,w,h,d,c,x,y,z,o)=>{ const p=new T.Group(); p.position.set(x,y,z); if(o&&o.ry) p.rotation.y=o.ry; g.add(p); const n=Math.max(2,Math.round(h/0.2)); for(let i=0;i<n;i++) bx(p,w,h/n-0.015,d,i%2?c:mix(c,0x3a2418,0.1),0,h/n*(i+0.5),0,{out:0.02}); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>bx(p,0.07,h+0.01,0.07,mix(c,0x2a1810,0.3),a*(w/2-0.02),h/2,b*(d/2-0.02),{out:0.01})); return p; };
const rad=(g,R,c,x,y,z,r)=>{ const p=new T.Group(); p.position.set(x,y,z); if(r) p.rotation.set(...r); g.add(p); reif(p,R,R*0.09,c,0,0,0,{r:[0,0,0],out:0.02}); reif(p,R*0.99,R*0.04,F.eisen,0,0,0.0,{r:[0,0,0],out:0}); cy(p,R*0.17,R*0.17,R*0.34,c,0,0,0,{r:[RX,0,0],out:0.015},10); cy(p,R*0.08,R*0.08,R*0.42,F.messing,0,0,0,{r:[RX,0,0],out:0},8); for(let i=0;i<8;i++){ const a=i/8*TAU; stick(p,[Math.cos(a)*R*0.15,Math.sin(a)*R*0.15,0],[Math.cos(a)*R*0.95,Math.sin(a)*R*0.95,0],R*0.045,c); } return p; };
const leucht=(c,i)=>({out:0,cast:false,m:{emissive:c,emissiveIntensity:i===undefined?1:i}});

/* ---------- Landschaft rund ums Lager ---------- */
const zufall=s=>()=>{ s=(s*16807)%2147483647; return s/2147483647; };
/* Umriss nach außen gezogen und unregelmäßig gemacht */
function rand(P,d,s,n){ const R=zufall(s), out=[]; n=n||5; P.forEach((p,i)=>{ const q=P[(i+1)%P.length], l=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=(q[1]-p[1])/l, nz=-(q[0]-p[0])/l; if(nx*(p[0]+q[0])+nz*(p[1]+q[1])<0){ nx=-nx; nz=-nz; } for(let k=0;k<n;k++){ const u=(k+0.5)/n, e=d*(0.72+R()*0.56); out.push([p[0]+(q[0]-p[0])*u+nx*e,p[1]+(q[1]-p[1])*u+nz*e]); } }); return out; }
const flaeche=P=>new T.Shape(P.map(q=>new T.Vector2(q[0],-q[1])));
function schicht(g,P,y,h,oben,seite){ const m=new T.Mesh(new T.ExtrudeGeometry(flaeche(P),{depth:h,bevelEnabled:false}),[mat(oben,{flatShading:true}),mat(seite,{flatShading:true})]); m.rotation.x=-RX; m.position.y=y; m.receiveShadow=true; m.raycast=_nix; g.add(m); return m; }
function kiefer(g,x,y,z,s,c){ const o={out:0,m:{flatShading:true}}; cy(g,0.13*s,0.2*s,1.2*s,0x6a4a36,x,y+0.6*s,z,o,6); const n=4; for(let i=0;i<n;i++){ const r=(1.25-i*0.27)*s; add(g,new T.ConeGeometry(r,1.55*s,7),i%2?c:mix(c,0xffc870,0.1),x,y+(1.45+i*0.85)*s,z,{out:0,m:{flatShading:true},r:[0,i*0.7+x,0]}); } }
function tafelberg(g,x,y,z,r,h,R){ const C=[0xa85a3c,0xc07448,0x94503a,0xd08a58,0xb0643e]; let a=0; const n=6; for(let i=0;i<n;i++){ const q=h/n*(0.7+R()*0.6), e=r*(1.25-i*0.07-(i===0?0:0.12)); cy(g,e*0.95,e*(i===0?1.35:1),q,C[(i+Math.floor(r*7))%5],x,y+a+q/2,z,{out:0,cast:false,m:{flatShading:true},r:[0,R()*3,0],s:[1,1,0.75+R()*0.2]},9); a+=q; } cy(g,r*0.76,r*0.8,0.18,0x8f9a5a,x,y+a+0.05,z,{out:0,cast:false,m:{flatShading:true},s:[1,1,0.8]},9); }
const GRUND={
  klippe:`vec2 s=q*.16;float f=sin(q.x*.13+1.4)*4.2+sin(q.x*.31)*1.1;float d=abs(q.y+11.-f+q.x*.35);float a=ns(q*.35),b=ns(q*1.3);
    vec3 c=mix(vec3(.60,.52,.30),vec3(.42,.47,.27),smoothstep(.35,.7,a));c=mix(c,vec3(.28,.36,.22),smoothstep(.56,.62,b*.6+a*.4)*.9);c=mix(c,vec3(.80,.60,.36),smoothstep(3.2,2.,d));c=mix(c,vec3(.45,.62,.66),smoothstep(2.05,1.9,d));c=mix(c,vec3(1.,.84,.55),smoothstep(1.9,1.8,d)*smoothstep(.62,.7,ns(vec2(q.x*.7+t*.5,q.y*2.6))));c=mix(c,vec3(.95,.66,.46),smoothstep(12.,40.,length(p))*.6);`,
  see:`float a=ns(vec2(q.x*.3+t*.12,q.y*.8)),b=ns(vec2(q.x*.9-t*.2,q.y*3.+t*.3));vec3 c=mix(vec3(.23,.46,.50),vec3(.42,.63,.60),smoothstep(.3,.75,a));c=mix(c,vec3(1.,.80,.50),smoothstep(.70,.80,b)*(.3+.6*ns(q*.12)));
    float sd=length(q*vec2(1.,1.28))-14.6+ns(q*.5)*2.;c=mix(c,vec3(.80,.86,.74),smoothstep(.5,.0,abs(sd-.25-sin(t*.8)*.18))*.75);`,
  wald:`float a=ns(q*.4),b=ns(q*1.7);vec3 c=mix(vec3(.36,.42,.22),vec3(.50,.50,.26),smoothstep(.3,.7,a));c=mix(c,vec3(.32,.38,.21),smoothstep(.50,.74,b)*.6);c=mix(c,vec3(.60,.50,.27),smoothstep(.76,.82,ns(q*2.6+9.))*.5);c=mix(c,vec3(.98,.80,.42),smoothstep(.62,.72,ns(vec2(q.x+q.y,q.x-q.y)*vec2(.12,.5)))*.35);`
};
function boden(a,art,y){
  const m=new T.Mesh(new T.PlaneGeometry(120,120),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},n:{value:S.night?1:0}},vertexShader:'varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'precision highp float;varying vec2 p;uniform float t,n;float h(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec2 q=floor(p*5.)/5.;'+GRUND[art]+
    'c=mix(c,c*vec3(.16,.22,.40)+vec3(.01,.02,.05),n);float r=length(p)/'+(art==='wald'?'34.':art==='see'?'38.':'44.')+';gl_FragColor=vec4(c,1.-smoothstep(.62,1.,r));}'}));
  m.rotation.x=-RX; m.position.y=y; m.renderOrder=-5; m.raycast=_nix; a.land.add(m); a.uni=m.material.uniforms;
}
/* land(a,art): alles draußen. Hohes steht in Gruppen mit Richtung und verschwindet, wenn es vor der Kamera stünde */
/* Luftperspektive: je weiter weg, desto heller und blasser */
function dunst(F_){ const D=new T.Color(0xf0b48c), v=new T.Vector3(); for(const q of F_) q.g.updateMatrixWorld(true), q.g.traverse(m=>{ if(!m.isMesh||!m.material.color||m.material===OUT_MAT) return; m.getWorldPosition(v); const k=Math.max(0,Math.min(0.62,(Math.hypot(v.x,v.z)-13)/30)); m.material=m.material.clone(); m.material.color.lerp(D,Math.round(k*8)/8); }); }
function land(a,art){
  const P=ROOM.poly, G=a.land=new T.Group(); world.add(G); a.blenden=[]; const R=zufall(77), feld=(x,z)=>{ const w=Math.round(Math.atan2(z,x)/(Math.PI/4)), k=art+w; let q=a.blenden.find(e=>e.k===k); if(!q){ q={k,g:new T.Group(),x:Math.cos(w*Math.PI/4),z:Math.sin(w*Math.PI/4)}; a.blenden.push(q); G.add(q.g); } return q.g; };
  const innen=(x,z,r)=>ROOM.edges.every(e=>(x-e.x)*e.nx+(z-e.z)*e.nz>=-r), gras=new T.Group(); G.add(gras);
  const bueschel=(x,z,y,s)=>{ for(let i=0;i<4;i++) add(gras,new T.ConeGeometry(0.05*s,(0.32+R()*0.3)*s,4),[0x8a9a4e,0xa8a852,0x748a48,0xc0a854][i],x+(R()-0.5)*0.24*s,y+0.14*s,z+(R()-0.5)*0.24*s,{out:0,cast:false,r:[(R()-0.5)*0.6,R()*3,(R()-0.5)*0.6]}); };
  const stein=(p,x,y,z,s,c)=>add(p,new T.DodecahedronGeometry(s),c||[0x9a7a66,0xb08a6c,0x8a7068][Math.floor(R()*3)],x,y,z,{out:s>0.25?0.03:0,m:{flatShading:true},s:[1,0.6+R()*0.3,0.8+R()*0.4],r:[R(),R()*3,R()*0.4]});
  const apron=art==='klippe'?1.9:art==='see'?2.6:3.4, K=rand(P,apron,31);
  if(art==='klippe'){ boden(a,art,-9); schicht(G,K,-0.62,0.55,0x9a9a54,0x7a7444); [[1.75,-1.9,1.3,0xb8704a,0xb8704a],[1.35,-3.4,1.5,0xd09060,0xc98658],[1.65,-4.6,1.2,0xa05a3e,0xa05a3e],[1.2,-6.6,2.0,0xc27a4e,0xc27a4e],[1.7,-9.2,2.6,0x94523a,0x94523a]].forEach((q,i)=>schicht(G,rand(P,q[0],50+i*7),q[1],q[2],q[3],q[4]));
    [[-15,-16,4.6,8.5],[-22,-6,3.4,10.5],[-6,-23,4.0,9.2],[-27,-19,6,12],[-17,-29,5,11],[10,-22,3.0,7],[-23,8,3.4,7],[19,-15,2.6,6.4],[4,-31,5.5,11.5],[-32,-2,5,10]].forEach(q=>tafelberg(feld(q[0],q[1]),q[0],-9,q[1],q[2],q[3],R));
    for(let i=0;i<90;i++){ const w=R()*TAU, d=17+R()*17, x=Math.cos(w)*d, z=Math.sin(w)*d; const s=0.35+R()*0.35; add(gras,new T.ConeGeometry(s*0.8,s*2.4,5),i%3?0x5a6e40:0x74793e,x,-9+s*1.1,z,{out:0,cast:false,m:{flatShading:true}}); } }
  else if(art==='see'){ boden(a,art,-0.62); schicht(G,rand(P,3.9,41),-0.75,0.22,0xd8b57c,0xb8935e); schicht(G,K,-0.62,0.55,0x98a058,0x7e7a48);
    for(let i=0;i<54;i++){ const w=-2.9+i/54*3.4+R()*0.06, d=27+R()*7, x=Math.cos(w)*d, z=Math.sin(w)*d; kiefer(feld(x,z),x,-0.7,z,1.0+R()*0.8,[0x4e6844,0x5c7446,0x465e44][i%3]); } [[-24,-25,9,9],[-34,-12,10,7],[-10,-36,10,8]].forEach(q=>{ add(feld(q[0],q[1]),new T.ConeGeometry(q[2],q[3],7),0x8a7a86,q[0],q[3]/2-1,q[1],{out:0,cast:false,m:{flatShading:true}}); add(feld(q[0],q[1]),new T.ConeGeometry(q[2]*0.36,q[3]*0.36,7),0xf4e4d0,q[0],q[3]*0.82-1+0.05,q[1],{out:0,cast:false,m:{flatShading:true},r:[0,0,0]}); });
    const st=new T.Group(); G.add(st); st.position.set(-6.4,0,-9.4); st.rotation.y=0.35; for(let i=0;i<9;i++) bx(st,1.5,0.07,0.34,i%2?0x9a7450:0x8a6646,0,-0.02,1.9-i*0.42,{out:0.015}); [[-0.7,1.6],[0.7,1.6],[-0.7,-0.2],[0.7,-0.2],[-0.7,-1.5],[0.7,-1.5]].forEach(q=>cy(st,0.09,0.1,1.5,0x6a4a36,q[0],-0.1,q[1],{out:0.02},7)); st.children.slice(0,9).forEach(m=>{ m.raycast=_nix; });
    const bo=a.boot=new T.Group(); bo.position.set(-9.2,-0.5,-11.6); bo.rotation.y=0.9; G.add(bo); const h=new T.Shape(); [[-1.25,-0.42],[0.7,-0.5],[1.5,0],[0.7,0.5],[-1.25,0.42]].forEach((q,i)=>i?h.lineTo(...q):h.moveTo(...q)); const o=new T.Path(); [[-1.12,-0.3],[0.65,-0.37],[1.25,0],[0.65,0.37],[-1.12,0.3]].forEach((q,i)=>i?o.lineTo(...q):o.moveTo(...q)); const h2=h.clone(); h2.holes.push(o); platte(bo,h2,0.42,0x7a5a42,0,0,0,{r:[-RX,0,0],out:0.03}); platte(bo,h,0.05,0x5f4634,0,0.06,0,{r:[-RX,0,0],out:0}); [-0.6,0.3].forEach(x=>bx(bo,0.28,0.05,0.8,0xa87a50,x,0.32,0,{out:0.012})); stick(bo,[-0.8,0.42,-0.9],[0.4,0.42,0.7],0.03,0xc79a63);
    a.enten=[0,1,2].map(i=>{ const e=new T.Group(); G.add(e); sp(e,0.2,i?0xb08a5e:0x6a5442,0,0.08,0,{s:[0.8,0.65,1.25],out:0.02}); sp(e,0.12,i?0x9a744c:0x3a6a4e,0,0.3,0.2,{out:0.015}); add(e,new T.ConeGeometry(0.045,0.12,5),0xe0a040,0,0.29,0.34,{r:[RX,0,0],out:0}); return e; });
    for(let i=0;i<34;i++){ const e=ROOM.edges[[1,3,4,5][i%4]], u=(R()-0.5)*6, x=e.x-e.nx*(3.6+R()*0.8)+e.nz*u, z=e.z-e.nz*(3.6+R()*0.8)-e.nx*u; const l=0.7+R()*0.5; for(let k=0;k<3;k++) add(gras,new T.CylinderGeometry(0.015,0.025,l,4),0x8a9a52,x+k*0.09,-0.4+l/2,z+(k%2)*0.08,{out:0,cast:false}); cy(gras,0.045,0.045,0.2,0x7a4a30,x,-0.4+l,z,{out:0,cast:false},6); } }
  else { boden(a,art,-0.16); schicht(G,K,-0.62,0.55,0x7e8a48,0x6a6a3e);
    for(let i=0;i<110;i++){ const w=R()*TAU, d=15.5+R()*15, x=Math.cos(w)*d, z=Math.sin(w)*d*0.92; kiefer(feld(x,z),x,-0.15,z,0.95+R()*0.95,[0x5a7044,0x6a7c44,0x4c6444,0x8a8444][i%4]); }
    for(let i=0;i<40;i++){ const w=R()*TAU, d=13.2+R()*5, x=Math.cos(w)*d, z=Math.sin(w)*d*0.85; if(innen(x,z,1)) continue; for(let k=0;k<5;k++) sp(gras,0.2,k%2?0x7a9a4a:0x64864a,x+Math.cos(k*1.26)*0.24,0.06,z+Math.sin(k*1.26)*0.24,{s:[0.45,0.35,1.6],r:[-0.5,RX-k*1.26,0],out:0,cast:false}); }
    [[-13.6,-7.6,0.5],[-3.4,-12.6,-0.4]].forEach(([x,z,r])=>{ const s=new T.Group(); s.position.set(x,0.25,z); s.rotation.y=r; G.add(s); cy(s,0.38,0.42,3.0,0x6e5240,0,0,0,{r:[0,0,RX],out:0.03},9); cy(s,0.3,0.3,0.02,0xc79a63,1.51,0,0,{r:[0,0,RX],out:0},12); [[-0.6,0.36],[0.3,0.38],[0.7,0.34]].forEach(q=>sp(s,0.13,0xd8623a,q[0],q[1],0.1,{s:[1,0.45,1],out:0.012})); });
    a.strahlen=[0,1,2,3].map(i=>{ const m=new T.Mesh(new T.PlaneGeometry(2.1+i*0.4,17),new T.MeshBasicMaterial({map:strahlTex(),color:0xffd890,transparent:true,opacity:0.2,depthWrite:false,side:T.DoubleSide})); m.position.set(-9+i*5.2,5.5,-9+((i*3)%4)*1.6); m.rotation.set(0,0.785,-0.5); m.raycast=_nix; m.renderOrder=4; G.add(m); return m; });
    const h=a.hirsch=new T.Group(); h.position.set(-13.4,-0.1,-10.6); h.rotation.y=0.9; G.add(h); sp(h,0.36,0xa8744c,0,1.0,0,{s:[0.75,0.8,1.5],out:0.03}); [[-0.16,0.36],[0.16,0.36],[-0.16,-0.36],[0.16,-0.36]].forEach(q=>cy(h,0.05,0.04,0.8,0x8a5c3c,q[0],0.42,q[1],{out:0.015},6)); sp(h,0.12,0xf4e4d0,0,1.1,-0.52,{out:0}); const k=a.hirschK=new T.Group(); k.position.set(0,1.2,0.42); h.add(k); stick(k,[0,-0.1,0],[0,0.42,0.18],0.1,0xa8744c); sp(k,0.13,0xb07c52,0,0.52,0.26,{s:[0.8,0.8,1.4],out:0.02}); sp(k,0.04,0x2a1f2d,0,0.5,0.44,{out:0}); [-1,1].forEach(s=>{ stick(k,[s*0.05,0.62,0.2],[s*0.26,1.0,0.1],0.018,0xd8b888); stick(k,[s*0.16,0.82,0.15],[s*0.08,1.02,0.22],0.014,0xd8b888); stick(k,[s*0.22,0.92,0.12],[s*0.36,1.06,0.16],0.014,0xd8b888); sp(k,0.06,0xa8744c,s*0.14,0.58,0.16,{s:[1.4,0.6,0.5],out:0.01}); }); }
  // Saum am Lagerrand: Gras, Steine, Blumen, dazu ein paar Findlinge
  ROOM.edges.forEach((e,i)=>{ const p=P[i], q=P[(i+1)%P.length], l=Math.hypot(p[0]-q[0],p[1]-q[1]); for(let k=0;k<l*2.1;k++){ const u=R(), d=0.15+R()*(apron-0.6), x=p[0]+(q[0]-p[0])*u-e.nx*d, z=p[1]+(q[1]-p[1])*u-e.nz*d, y=-0.07; const w=R(); if(w<0.6) bueschel(x,z,y,0.8+R()*0.5); else if(w<0.8) stein(gras,x,y+0.04,z,0.1+R()*0.12); else { cy(gras,0.012,0.012,0.3,0x7a8a4a,x,y+0.15,z,{out:0,cast:false},4); sp(gras,0.06,[0xf0c040,0xe87a4a,0xf4e8d0,0xb06a9a][Math.floor(R()*4)],x,y+0.32,z,{out:0,s:[1,0.6,1]}); } } });
  gras.traverse(m=>{ m.raycast=_nix; }); packe(gras); dunst(a.blenden); a.blenden.forEach(q=>{ packe(q.g); q.g.traverse(m=>{ m.raycast=_nix; m.castShadow=false; }); });
}
let _st=null; const strahlTex=()=>_st||(_st=(()=>{ const c=document.createElement('canvas'); c.width=32; c.height=64; const g=c.getContext('2d'), i=g.createImageData(32,64); for(let y=0;y<64;y++) for(let x=0;x<32;x++){ const k=(y*32+x)*4, u=1-Math.abs(x-15.5)/16, v=Math.sin(y/63*Math.PI); i.data[k]=i.data[k+1]=i.data[k+2]=255; i.data[k+3]=255*u*u*v; } g.putImageData(i,0,0); return new T.CanvasTexture(c); })());
const wolkeTex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'), r=g.createRadialGradient(32,32,2,32,32,31); r.addColorStop(0,'rgba(255,255,255,.9)'); r.addColorStop(0.5,'rgba(255,255,255,.35)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.fillRect(0,0,64,64); return new T.CanvasTexture(c); })();
/* Himmel: Sonne hinter den Bergen, nachts Sterne und Mond. Steht immer hinter allem, wo die Kamera hinschaut */
function himmel(a){
  const H=a.himmel=new T.Group(); world.add(H); const R=zufall(5), pos=[]; for(let i=0;i<170;i++) pos.push((R()-0.5)*62,R()*20-1,0); const geo=new T.BufferGeometry(); geo.setAttribute('position',new T.Float32BufferAttribute(pos,3)); a.sterne=new T.Points(geo,new T.PointsMaterial({color:0xfff0d0,size:3,sizeAttenuation:false,transparent:true,opacity:0,depthWrite:false})); a.sterne.renderOrder=-9; a.sterne.raycast=_nix; H.add(a.sterne);
  const S_=(c,s,o)=>{ const m=new T.Mesh(new T.PlaneGeometry(s,s),new T.MeshBasicMaterial({map:wolkeTex,color:c,transparent:true,opacity:o,depthWrite:false})); m.raycast=_nix; m.renderOrder=-9; H.add(m); return m; }; a.sonneS=S_(0xffe0a0,17,0.95); const d=new T.Mesh(new T.CircleGeometry(1.7,28),new T.MeshBasicMaterial({color:0xfff2c8,transparent:true,depthWrite:false})); d.raycast=_nix; d.renderOrder=-8; H.add(d); a.scheibe=d; a.sonneS.position.set(-9,8.6,0); d.position.set(-9,8.6,0.1);
  a.streifen=[[-14,10.4,15,1.1],[-3,11.6,20,0.9],[12,10.2,16,1.2],[3,9.2,11,0.7]].map(([x,y,w,h],i)=>{ const m=S_(i%2?0xffc8a0:0xff9a78,1,0.55); m.scale.set(w,h,1); m.position.set(x,y,0.2); m.userData.x=x; return m; });
}
function himmelTakt(a,dt){
  const n=a.nk, H=a.himmel; H.position.copy(TARGET); H.quaternion.copy(camera.quaternion); H.translateZ(-46); const k=VIEW_H/24; H.scale.setScalar(k);
  a.sterne.material.opacity=n*(0.8+0.12*Math.sin(a.t*1.3)); a.scheibe.material.color.setHex(0xfff2c8).lerp(new T.Color(0xe8ecf4),n); a.scheibe.scale.setScalar(1-n*0.35); a.sonneS.material.color.setHex(0xffd890).lerp(new T.Color(0x8aa0d8),n); a.sonneS.material.opacity=0.95-n*0.5; a.streifen.forEach((m,i)=>{ m.position.x=m.userData.x+Math.sin(a.t*0.03+i*2)*2.4; m.material.opacity=0.55*(1-n*0.9); });
}

/* ---------- Raum anmelden ---------- */
let bauN=0;
{ const alt=applyNight; applyNight=function(){ sun.position.set(9,16,7); alt(); }; }
function raum(n,d){
  const b=d.build, u=d.update, t=d.tap, gl=d.glows, li=d.light;
  LEVELS[n]={title:d.titel,actor:d.actor,bg:d.bg,hint:d.hint||'',items:[]}; d.palette_=d.palette; delete d.palette;
  d.build=a=>{ bauN=n; for(const k in tuecher) tuecher[k].neu();   // Stoffbilder auf den geladenen Spielstand bringen
    Object.assign(a,{n,next:2,nk:S.night?1:0,glueh:[],staub:[]}); b(a); };
  d.light=night=>{ if(d.draussen) sun.position.set(12,12,1.5); if(li) li(night); else if(!night){ hemi.intensity=0.7; hemi.color.set(0xffdcb4); sun.intensity=0.8; sun.color.set(0xffb468); } else { hemi.intensity=0.36; hemi.color.set(0x8a9ad8); sun.intensity=0.26; sun.color.set(0xa8b8f4); } };
  d.update=(dt,a)=>{ a.nk+=((S.night?1:0)-a.nk)*Math.min(1,dt*1.8); if(a.uni){ a.uni.t.value+=dt; a.uni.n.value=a.nk; } if(a.himmel) himmelTakt(a,dt);
    if(a.blenden){ const cx=Math.cos(az), cz=Math.sin(az); for(const q of a.blenden) q.g.visible=q.x*cx+q.z*cz<0.12; }
    if(u) u(dt,a); };
  if(gl) d.glows=gl; d.tap=(k,a)=>{ if(t) t(k,a); };
  KIT.register(n,d); HSM_RAUM[n]=d; KAPITEL[KAP].raeume.push(n); KAPITEL[KAP].raeume.sort((x,y)=>x-y);
  if(d.lichterkiste) (window.HSM_LICHTKISTE=window.HSM_LICHTKISTE||{})[n]=d.lichterkiste;
  if(d.sticker) STICKERS.push(['done'+n,...d.sticker]);
}
Object.assign(CATS,{proviant:{label:'Proviant',types:''},satteltasche:{label:'Satteltasche',types:''},habe:{label:'Hab & Gut',types:''},lager:{label:'Lager',types:''}});
const inKiste=(cat,types)=>{ CATS[cat].types+=(CATS[cat].types?',':'')+types; };
/* Gegenstände des Kapitels sparsam zeichnen: Teile einer Farbe zu einem Netz (wie beim Schiff) */
function sparen(re){ for(const k in ITEMDEF) if(re.test(k)){ ITEMDEF[k].build=SCHIFF.packen(ITEMDEF[k].build); if(HANG[k]) HANG[k]=SCHIFF.packen(HANG[k]); for(const v of VARIANTS[k]||[]) if(v.build) v.build=SCHIFF.packen(v.build); } }
return {F,KAP,FARBE,STOFF,MUSTER,ZEICHEN,PLATZ,ZELTE,stand,zeichen,malStoff,tuch,wenn,lack,neuMalen,bahn,wimpel,packe,dreh,reif,platte,druck,kiste,rad,leucht,mix,land,himmel,wolkeTex,raum,inKiste,sparen,zufall};
})();
