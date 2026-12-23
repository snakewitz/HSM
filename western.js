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
const PLATZ={klippe:'Unter der Felsklippe',see:'Seeufer',wald:'Waldlichtung'};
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
function kiefer(g,x,y,z,s,c){ const o={out:0,m:{flatShading:true}}; cy(g,0.13*s,0.2*s,1.2*s,0x6a4a36,x,y+0.6*s,z,o,6); const n=4; for(let i=0;i<n;i++){ const r=(1.25-i*0.27)*s; add(g,new T.ConeGeometry(r,1.55*s,7),i%2?c:mix(c,0xffc870,0.1),x,y+(1.45+i*0.85)*s,z,{out:0,m:{flatShading:true},r:[0,i*0.7+x,0]}); } }
function tafelberg(g,x,y,z,r,h,R){ const C=[0xa85a3c,0xc07448,0x94503a,0xd08a58,0xb0643e]; let a=0; const n=6; for(let i=0;i<n;i++){ const q=h/n*(0.7+R()*0.6), e=r*(1.25-i*0.07-(i===0?0:0.12)); cy(g,e*0.95,e*(i===0?1.35:1),q,C[(i+Math.floor(r*7))%5],x,y+a+q/2,z,{out:0,cast:false,m:{flatShading:true},r:[0,R()*3,0],s:[1,1,0.75+R()*0.2]},9); a+=q; } cy(g,r*0.76,r*0.8,0.18,0x8f9a5a,x,y+a+0.05,z,{out:0,cast:false,m:{flatShading:true},s:[1,1,0.8]},9); }
/* Gelände: eine durchgehende Fläche, die unter dem Lager liegt und ohne Kante in die Landschaft ausläuft.
   Erde (Lagerplatz, Wege) ist eine zweite Schicht mit ausgefranstem Rand, nur sie folgt den Raum-Themen */
const GR=92, GN=1024, ER=52, EN=572, HK=new Float32Array(4096); { const R=zufall(4711); for(let i=0;i<4096;i++) HK[i]=R(); }
const ha=(x,y)=>HK[((x*127+y*311)%4096+4096)%4096], ns=(x,y)=>{ const i=Math.floor(x), j=Math.floor(y); let u=x-i, v=y-j; u=u*u*(3-2*u); v=v*v*(3-2*v); const a=ha(i,j), b=ha(i+1,j), c=ha(i,j+1), d=ha(i+1,j+1); return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v; };
const ss=(a,b,x)=>{ x=Math.max(0,Math.min(1,(x-a)/(b-a))); return x*x*(3-2*x); };
const WEGE={klippe:[[[4.6,-7],[4.9,-11],[7.6,-15.5],[11,-19.5],[15,-26],[24,-36],[34,-46]]],see:[[[4.6,-7],[5.2,-10],[9.5,-12.2],[16,-12.5],[24,-17],[34,-19],[46,-28]],[[-4.6,-6.6],[-3.6,-9],[-2.6,-11.6]]],wald:[[[4.6,-7],[4.4,-11],[1.5,-16],[2.5,-22],[8,-29],[9,-40],[12,-46]]]};
const zumWeg=(art,x,z)=>{ let m=99; for(const w of WEGE[art]) for(let i=1;i<w.length;i++){ const [ax,az_]=w[i-1], [bx_,bz]=w[i], dx=bx_-ax, dz=bz-az_, t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az_)*dz)/(dx*dx+dz*dz))); m=Math.min(m,Math.hypot(x-ax-dx*t,z-az_-dz*t)); } return m; };
/* Abstand zum Lagerrand, außen positiv */
const lagerAb=(x,z)=>{ let m=-99; for(const e of ROOM.edges) m=Math.max(m,-((x-e.x)*e.nx+(z-e.z)*e.nz)); return m; };
/* Wasser: Fluss bzw. See, negativ = im Wasser */
const wasserAb=(art,x,z)=>{ if(art==='klippe'){ const q=x*0.6-z*0.8, l=x*0.8+z*0.6; return Math.abs(q-16.8-Math.sin(l*0.16+0.6)*2-Math.sin(l*0.41)*0.6)-2.1; } if(art==='see') return z+11.9+0.026*(x+4)*(x+4)-(ns(x*0.5,z*0.5)-0.5)*1.6; return 99; };
const WASSER_Y=-0.62;
function hoehe(art,x,z){
  const d=lagerAb(x,z), w=wasserAb(art,x,z), k=ss(1.2,9,d); let y=k*((ns(x*0.14+3,z*0.14)-0.42)*(art==='wald'?2.4:1.9)+(ns(x*0.45,z*0.45+7)-0.5)*0.4);
  y=Math.max(y,-0.38)*ss(0.2,5,w); return y-1.25*(1-ss(-2.2,2.6,w))*ss(0.4,2.4,d);
}
const _gem={};
function gemalt(key,n,mal){ let q=_gem[key]; if(!q) q=_gem[key]=mal(); const c=document.createElement('canvas'); c.width=c.height=n; c.getContext('2d').putImageData(q,0,0); const t=new T.CanvasTexture(c); t.magFilter=T.NearestFilter; t.minFilter=T.LinearMipmapLinearFilter; t.anisotropy=4; return t; }
const WIESE={klippe:[[164,152,88],[142,142,78],[186,160,102],[118,126,70]],see:[[150,158,88],[130,146,80],[174,170,100],[108,130,72]],wald:[[126,140,76],[106,124,66],[148,152,82],[86,108,60]]};
function wieseTex(art){ return gemalt('w'+art,GN,()=>{ const I=new ImageData(GN,GN), D=I.data, C=WIESE[art], sand=[214,182,128], nass=[150,132,100], ziel=[232,178,138];
  for(let j=0;j<GN;j++) for(let i=0;i<GN;i++){ const x=(i+0.5)/GN*GR-GR/2, z=(j+0.5)/GN*GR-GR/2, h=ha(i,j), a=ns(x*0.22,z*0.22)*0.65+ns(x*0.8+5,z*0.8)*0.35+(h-0.5)*0.12; let c=a<0.36?C[3]:a<0.52?C[1]:a<0.68?C[0]:C[2]; let r=c[0],g=c[1],b=c[2]; if(h>0.94){ r+=14; g+=12; b+=6; } else if(h<0.06){ r-=14; g-=11; b-=8; }
    const mi=(q,k)=>{ r+=(q[0]-r)*k; g+=(q[1]-g)*k; b+=(q[2]-b)*k; }, d=lagerAb(x,z), tr=ss(4.5,0,d+(ns(x*0.6,z*0.6)-0.5)*3); mi(C[2],tr*0.45);   // zum Lager hin trockener
    if(art!=='wald'){ const w=wasserAb(art,x,z)+(ns(x*1.1,z*1.1)-0.5)*0.8; if(w<2.4) mi(sand,(1-ss(1.1,2.4,w+(h-0.5)*0.5))*0.92); if(w<0.9) mi(nass,(1-ss(0.3,0.9,w))*0.6); }
    const f=Math.hypot(x,z); mi(ziel,ss(18,44,f)*0.6); const k=(j*GN+i)*4; D[k]=r; D[k+1]=g; D[k+2]=b; D[k+3]=255; }
  return I; }); }
function erdeTex(art){ return gemalt('e'+art,EN,()=>{ const c=document.createElement('canvas'); c.width=c.height=EN; const g=c.getContext('2d'), R=zufall(8), C=['#c0a078','#b08e66','#c6a880','#aa8860','#b49470']; g.fillStyle='#b8976e'; g.fillRect(0,0,EN,EN); for(let i=0;i<11000;i++){ g.fillStyle=C[i%5]; const s=2+Math.floor(R()*5); g.fillRect(Math.floor(R()*EN),Math.floor(R()*EN),s,s>4?2:s-1); } for(let i=0;i<1500;i++){ g.fillStyle=i%2?'#957556':'#d6bc98'; g.fillRect(Math.floor(R()*EN),Math.floor(R()*EN),2,1); }
  const I=g.getImageData(0,0,EN,EN), D=I.data; for(let j=0;j<EN;j++) for(let i=0;i<EN;i++){ const x=(i+0.5)/EN*ER-ER/2, z=(j+0.5)/EN*ER-ER/2, k=(j*EN+i)*4, w=zumWeg(art,x,z), b=(ns(x*0.42+2,z*0.42)-0.5)*3.2+(ns(x*1.5,z*1.5)-0.5)*1.1, l=Math.min(lagerAb(x,z)-0.35-b*0.75,w-1.0-b*0.35);
    const a=0.5-l/1.5+(ha(i,j)-0.5)*0.75; if(a<0.5){ D[k+3]=0; } else if(l>-1.6&&ha(i+7,j+3)<0.22*(l+1.6))D[k+3]=0; else if(w<1.2&&lagerAb(x,z)>0.5&&Math.abs(w-0.5)<0.15&&ha(i,j)<0.75){ D[k]*=0.84; D[k+1]*=0.8; D[k+2]*=0.76; } }
  return I; }); }
/* Netz über das Gelände: gr = Breite, n = Felder; u = Bildkoordinate wie in der Textur */
function gelaende(art,breite,n,m){ const p=[], u=[], c=[], ix=[]; for(let j=0;j<=n;j++) for(let i=0;i<=n;i++){ const x=(i/n-0.5)*breite, z=(j/n-0.5)*breite; p.push(x,hoehe(art,x,z),z); u.push(i/n,1-j/n); c.push(1,1,1,1-ss(33,45,Math.hypot(x,z))); if(i<n&&j<n){ const q=j*(n+1)+i; ix.push(q,q+n+1,q+1,q+1,q+n+1,q+n+2); } }
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(p,3)); g.setAttribute('uv',new T.Float32BufferAttribute(u,2)); if(breite===GR) g.setAttribute('color',new T.Float32BufferAttribute(c,4)); g.setIndex(ix); g.computeVertexNormals(); const o=new T.Mesh(g,m); o.receiveShadow=true; o.raycast=_nix; return o; }
/* Hang hinter einer Felswand: steigt aus der Wiese bis zur Wandkrone */
function hang(art,w,m){ const nu=44, nd=22, p=[], u=[], c=[], ix=[], L=w.len/2; for(let j=0;j<=nd;j++) for(let i=0;i<=nu;i++){ const a=(i/nu-0.5)*2*(L+6.5), t=j/nd, d=0.34+t*t*13, x=w.x+w.nz*a-w.nx*d, z=w.z-w.nx*a-w.nz*d, e=Math.max(0,Math.abs(a)-L+0.25); let f=(1-ss(0,5.6,e+(ns(x*0.5,z*0.5)-0.5)*1.4*Math.min(1,e)))*(1-ss(2.5,12.5,d+e*0.5)); if(e>0) f*=ss(-0.4,0.6+e*0.7,d-0.34+0.25); f*=ss(-0.4,2.5,wasserAb(art,x,z));
    p.push(x,hoehe(art,x,z)-0.03+f*(w.h-0.12+(ns(x*0.7,z*0.7)-0.5)*0.7*ss(0.4,2,d)),z); u.push(x/GR+0.5,0.5-z/GR); c.push(1,1,1,1); if(i<nu&&j<nd){ const q=j*(nu+1)+i; ix.push(q,q+1,q+nu+1,q+1,q+nu+2,q+nu+1); } }
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(p,3)); g.setAttribute('uv',new T.Float32BufferAttribute(u,2)); g.setAttribute('color',new T.Float32BufferAttribute(c,4)); g.setIndex(ix); g.computeVertexNormals(); const o=new T.Mesh(g,m); o.receiveShadow=true; o.raycast=_nix; o.userData.fest=true; o.renderOrder=-5; w.g.add(o); }
function wasser(a){
  const m=new T.Mesh(new T.PlaneGeometry(GR,GR),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},n:{value:S.night?1:0}},vertexShader:'varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'precision highp float;varying vec2 p;uniform float t,n;float h(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec2 q=floor(p*7.)/7.;float a=ns(vec2(q.x*.3+t*.12,q.y*.8)),b=ns(vec2(q.x*.9-t*.2,q.y*3.+t*.3));vec3 c=mix(vec3(.25,.48,.52),vec3(.42,.63,.60),smoothstep(.3,.75,a));c=mix(c,vec3(1.,.82,.55),smoothstep(.72,.82,b)*(.25+.55*ns(q*.12)));c=mix(c,c*vec3(.16,.22,.40)+vec3(.01,.02,.05),n);float r=length(p);c=mix(c,mix(vec3(.93,.72,.56),vec3(.10,.11,.2),n),smoothstep(18.,44.,r)*.55);gl_FragColor=vec4(c,.93*(1.-smoothstep(33.,45.,r)));}'}));
  m.rotation.x=-RX; m.position.y=WASSER_Y; m.renderOrder=-4; m.raycast=_nix; a.land.add(m); a.uni=m.material.uniforms;
}
/* land(a,art): alles draußen. Hohes steht in Gruppen mit Richtung und verschwindet, wenn es vor der Kamera stünde */
/* Luftperspektive: je weiter weg, desto heller und blasser */
function dunst(F_){ const D=new T.Color(0xf0b48c), v=new T.Vector3(); for(const q of F_) q.g.updateMatrixWorld(true), q.g.traverse(m=>{ if(!m.isMesh||!m.material.color||m.material===OUT_MAT) return; m.getWorldPosition(v); const k=Math.max(0,Math.min(0.62,(Math.hypot(v.x,v.z)-13)/30)); m.material=m.material.clone(); m.material.color.lerp(D,Math.round(k*8)/8); }); }
function land(a,art,hinten){
  const P=ROOM.poly, G=a.land=new T.Group(); world.add(G); a.blenden=[]; const R=zufall(77), feld=(x,z)=>{ const w=Math.round(Math.atan2(z,x)/(Math.PI/4)), k=art+w; let q=a.blenden.find(e=>e.k===k); if(!q){ q={k,g:new T.Group(),x:Math.cos(w*Math.PI/4),z:Math.sin(w*Math.PI/4)}; a.blenden.push(q); G.add(q.g); } return q.g; };
  const innen=(x,z,r)=>ROOM.edges.every(e=>(x-e.x)*e.nx+(z-e.z)*e.nz>=-r), gras=new T.Group(); G.add(gras);
  const bueschel=(x,z,y,s)=>{ for(let i=0;i<4;i++) add(gras,new T.ConeGeometry(0.05*s,(0.32+R()*0.3)*s,4),[0x8a9a4e,0xa8a852,0x748a48,0xc0a854][i],x+(R()-0.5)*0.24*s,y+0.14*s,z+(R()-0.5)*0.24*s,{out:0,cast:false,r:[(R()-0.5)*0.6,R()*3,(R()-0.5)*0.6]}); };
  const stein=(p,x,y,z,s,c)=>add(p,new T.DodecahedronGeometry(s),c||[0x9a7a66,0xb08a6c,0x8a7068][Math.floor(R()*3)],x,y,z,{out:s>0.25?0.03:0,m:{flatShading:true},s:[1,0.6+R()*0.3,0.8+R()*0.4],r:[R(),R()*3,R()*0.4]});
  const H=(x,z)=>hoehe(art,x,z), schatt=(x,z,r)=>feld(x,z).userData.sch=(feld(x,z).userData.sch||[]).concat([[x,z,r]]), baum=(x,z,s,c)=>{ kiefer(feld(x,z),x,H(x,z)-0.1,z,s,c); schatt(x,z,1.5*s); }, frei=(x,z,r)=>zumWeg(art,x,z)>r&&wasserAb(art,x,z)>r*0.6;
  if(art!=='wald') wasser(a);
  if(art==='klippe'){
    [[-18,-20,3.6,6.6],[14,-28,3.8,5.6],[-25,-24,4.6,8],[-31,-9,4,8],[-12,-31,4.6,7.5],[-34,-26,6,9.5],[-24,-35,6,9],[2,-36,3.6,5.5],[-29,12,3.6,6],[33,-22,4,5.5],[-37,2,5,8.5],[14,33,4,6],[34,12,4.4,6.5],[-14,32,4,6]].forEach(q=>{ tafelberg(feld(q[0],q[1]),q[0],H(q[0],q[1])-0.6,q[1],q[2],q[3],R); schatt(q[0],q[1],q[2]*1.5); });
    for(let i=0;i<64;i++){ const w=R()*TAU, d=17+R()*20, x=Math.cos(w)*d, z=Math.sin(w)*d; if(frei(x,z,2)&&lagerAb(x,z)>5) baum(x,z,0.5+R()*0.55,[0x6a7a48,0x7c8048,0x5e7046][i%3]); }
    // Steg, wo der Weg über den Fluss geht
    { const st=new T.Group(); let p=null; const w=WEGE.klippe[0]; for(let i=1;i<w.length&&!p;i++) for(let k=0;k<1;k+=0.05){ const x=w[i-1][0]+(w[i][0]-w[i-1][0])*k, z=w[i-1][1]+(w[i][1]-w[i-1][1])*k; if(wasserAb(art,x,z)<-1.8){ p=[x,z,Math.atan2(w[i][0]-w[i-1][0],w[i][1]-w[i-1][1])]; break; } } if(p){ st.position.set(p[0],0.02,p[1]); st.rotation.y=p[2]; feld(p[0],p[1]).add(st); for(let i=0;i<17;i++) bx(st,2.1,0.09,0.36,i%2?0x9a7450:0x8a6646,0,-0.02,-3.4+i*0.42,{out:0.012}); [-1,1].forEach(s=>{ stick(st,[s*1.05,0.72,-3.4],[s*1.05,0.72,3.4],0.055,0x7a5a40); [-3.3,-1.1,1.1,3.3].forEach(q=>cy(st,0.07,0.08,1.9,0x6a4a36,s*1.05,-0.15,q,{out:0.015},7)); }); } } }
  else if(art==='see'){
    for(let i=0;i<120;i++){ const w=R()*TAU, d=17+R()*22, x=Math.cos(w)*d, z=Math.sin(w)*d; if(frei(x,z,2)&&lagerAb(x,z)>5) baum(x,z,0.9+R()*0.8,[0x5e7848,0x6c8248,0x567048][i%3]); }
    for(let i=0;i<46;i++){ const x=-36+i*1.6+R(), z=-37-R()*5+Math.abs(x)*0.12; kiefer(feld(x,z),x,-0.8,z,1.0+R()*0.8,[0x5e7848,0x6c8248,0x567048][i%3]); }
    [[-24,-38,9,8],[-38,-30,10,7],[-6,-43,10,8]].forEach(q=>{ add(feld(q[0],q[1]),new T.ConeGeometry(q[2],q[3],7),0x8a7a86,q[0],q[3]/2-1,q[1],{out:0,cast:false,m:{flatShading:true}}); add(feld(q[0],q[1]),new T.ConeGeometry(q[2]*0.36,q[3]*0.36,7),0xf4e4d0,q[0],q[3]*0.82-1+0.05,q[1],{out:0,cast:false,m:{flatShading:true}}); });
    const st=new T.Group(); G.add(st); st.position.set(-2.4,0,-13.0); st.rotation.y=-0.25; for(let i=0;i<9;i++) bx(st,1.5,0.07,0.34,i%2?0x9a7450:0x8a6646,0,-0.02,1.9-i*0.42,{out:0.015}); [[-0.7,1.6],[0.7,1.6],[-0.7,-0.2],[0.7,-0.2],[-0.7,-1.5],[0.7,-1.5]].forEach(q=>cy(st,0.09,0.1,1.5,0x6a4a36,q[0],-0.1,q[1],{out:0.02},7)); st.children.slice(0,9).forEach(m=>{ m.raycast=_nix; });
    const bo=a.boot=new T.Group(); bo.position.set(-6.4,-0.5,-14.6); bo.rotation.y=0.9; G.add(bo); const h=new T.Shape(); [[-1.25,-0.42],[0.7,-0.5],[1.5,0],[0.7,0.5],[-1.25,0.42]].forEach((q,i)=>i?h.lineTo(...q):h.moveTo(...q)); const o=new T.Path(); [[-1.12,-0.3],[0.65,-0.37],[1.25,0],[0.65,0.37],[-1.12,0.3]].forEach((q,i)=>i?o.lineTo(...q):o.moveTo(...q)); const h2=h.clone(); h2.holes.push(o); platte(bo,h2,0.42,0x7a5a42,0,0,0,{r:[-RX,0,0],out:0.03}); platte(bo,h,0.05,0x5f4634,0,0.06,0,{r:[-RX,0,0],out:0}); [-0.6,0.3].forEach(x=>bx(bo,0.28,0.05,0.8,0xa87a50,x,0.32,0,{out:0.012})); stick(bo,[-0.8,0.42,-0.9],[0.4,0.42,0.7],0.03,0xc79a63);
    a.enten=[0,1,2].map(i=>{ const e=new T.Group(); G.add(e); sp(e,0.2,i?0xb08a5e:0x6a5442,0,0.08,0,{s:[0.8,0.65,1.25],out:0.02}); sp(e,0.12,i?0x9a744c:0x3a6a4e,0,0.3,0.2,{out:0.015}); add(e,new T.ConeGeometry(0.045,0.12,5),0xe0a040,0,0.29,0.34,{r:[RX,0,0],out:0}); return e; });
    for(let i=0,k=0;i<400&&k<44;i++){ const x=-26+R()*54, z=-10-R()*20, w=wasserAb(art,x,z); if(w<-0.7||w>0.25||zumWeg(art,x,z)<1.8) continue; k++; const l=0.8+R()*0.5; for(let j=0;j<3;j++) add(gras,new T.CylinderGeometry(0.015,0.025,l,4),0x8a9a52,x+j*0.09,-0.7+l/2,z+(j%2)*0.08,{out:0,cast:false}); cy(gras,0.045,0.045,0.2,0x7a4a30,x,-0.7+l,z,{out:0,cast:false},6); } }
  else {
    for(let i=0;i<190;i++){ const w=R()*TAU, d=14.5+R()*24, x=Math.cos(w)*d, z=Math.sin(w)*d; if(frei(x,z,2.3)&&lagerAb(x,z)>4.6) baum(x,z,0.95+R()*0.95,[0x627a4a,0x748648,0x547048,0x948c48][i%4]); }
    for(let i=0;i<46;i++){ const w=R()*TAU, d=12+R()*9, x=Math.cos(w)*d, z=Math.sin(w)*d; if(lagerAb(x,z)<2.4||!frei(x,z,1.6)) continue; for(let k=0;k<5;k++) sp(gras,0.2,k%2?0x7a9a4a:0x64864a,x+Math.cos(k*1.26)*0.24,H(x,z)+0.1,z+Math.sin(k*1.26)*0.24,{s:[0.45,0.35,1.6],r:[-0.5,RX-k*1.26,0],out:0,cast:false}); }
    [[-4.6,-11.4,0.5],[13.6,-9.2,-0.4]].forEach(([x,z,r])=>{ const s=new T.Group(); s.position.set(x,0.25,z); s.rotation.y=r; G.add(s); cy(s,0.38,0.42,3.0,0x6e5240,0,0,0,{r:[0,0,RX],out:0.03},9); cy(s,0.3,0.3,0.02,0xc79a63,1.51,0,0,{r:[0,0,RX],out:0},12); [[-0.6,0.36],[0.3,0.38],[0.7,0.34]].forEach(q=>sp(s,0.13,0xd8623a,q[0],q[1],0.1,{s:[1,0.45,1],out:0.012})); });
    a.strahlen=[0,1,2,3].map(i=>{ const m=new T.Mesh(new T.PlaneGeometry(2.1+i*0.4,17),new T.MeshBasicMaterial({map:strahlTex(),color:0xffd890,transparent:true,opacity:0.2,depthWrite:false,side:T.DoubleSide})); m.position.set(-9+i*5.2,5.5,-9+((i*3)%4)*1.6); m.rotation.set(0,0.785,-0.5); m.raycast=_nix; m.renderOrder=4; G.add(m); return m; });
    const h=a.hirsch=new T.Group(); h.position.set(-0.8,H(-0.8,-13.6),-13.6); h.rotation.y=0.9; G.add(h); sp(h,0.36,0xa8744c,0,1.0,0,{s:[0.75,0.8,1.5],out:0.03}); [[-0.16,0.36],[0.16,0.36],[-0.16,-0.36],[0.16,-0.36]].forEach(q=>cy(h,0.05,0.04,0.8,0x8a5c3c,q[0],0.42,q[1],{out:0.015},6)); sp(h,0.12,0xf4e4d0,0,1.1,-0.52,{out:0}); const k=a.hirschK=new T.Group(); k.position.set(0,1.2,0.42); h.add(k); stick(k,[0,-0.1,0],[0,0.42,0.18],0.1,0xa8744c); sp(k,0.13,0xb07c52,0,0.52,0.26,{s:[0.8,0.8,1.4],out:0.02}); sp(k,0.04,0x2a1f2d,0,0.5,0.44,{out:0}); [-1,1].forEach(s=>{ stick(k,[s*0.05,0.62,0.2],[s*0.26,1.0,0.1],0.018,0xd8b888); stick(k,[s*0.16,0.82,0.15],[s*0.08,1.02,0.22],0.014,0xd8b888); stick(k,[s*0.22,0.92,0.12],[s*0.36,1.06,0.16],0.014,0xd8b888); sp(k,0.06,0xa8744c,s*0.14,0.58,0.16,{s:[1.4,0.6,0.5],out:0.01}); }); }
  // Gras, Steine und Blumen: am Lager dicht, nach draußen lockerer
  for(let i=0,k=0;i<2600&&k<430;i++){ const x=(R()-0.5)*58, z=(R()-0.5)*54, d=lagerAb(x,z), w=wasserAb(art,x,z); if(d<0.5||w<0.9||zumWeg(art,x,z)<1.15||R()>1.25-d*0.055) continue; k++; const y=H(x,z), q=R(); if(q<0.66) bueschel(x,z,y,0.8+R()*0.6); else if(q<0.8) stein(gras,x,y+0.04,z,0.1+R()*0.16); else { cy(gras,0.012,0.012,0.3,0x7a8a4a,x,y+0.15,z,{out:0,cast:false},4); sp(gras,0.06,[0xf0c040,0xe87a4a,0xf4e8d0,0xb06a9a][Math.floor(R()*4)],x,y+0.32,z,{out:0,s:[1,0.6,1]}); } }
  for(let i=0,k=0;i<200&&k<16;i++){ const w=R()*TAU, d=12+R()*12, x=Math.cos(w)*d, z=Math.sin(w)*d; if(lagerAb(x,z)<2.2||!frei(x,z,1.8)) continue; k++; const y=H(x,z); [0,1,2].forEach(j=>stein(feld(x,z),x+(j-1)*0.55,y+0.12,z+(j%2)*0.4,0.5-j*0.12,[0xb88a70,0xae7e66,0xa4745c][(k+j)%3])); schatt(x,z,0.8); }
  for(let i=0,k=0;i<300&&k<34;i++){ const w=R()*TAU, d=11.5+R()*15, x=Math.cos(w)*d, z=Math.sin(w)*d; if(lagerAb(x,z)<1.8||!frei(x,z,1.7)) continue; k++; const y=H(x,z), s=0.34+R()*0.3, c=art==='klippe'?[0x8a9462,0x9aa06a,0x7c8450]:[0x6a8a48,0x7a9450,0x5c7a44]; for(let j=0;j<4;j++) add(feld(x,z),new T.IcosahedronGeometry(s*(1-j*0.12),0),c[(k+j)%3],x+Math.cos(j*1.9+k)*s*0.75*(j?1:0),y+s*0.45+(j===3?s*0.5:0),z+Math.sin(j*1.9+k)*s*0.75*(j?1:0),{out:0,m:{flatShading:true},r:[R(),R()*3,0]}); schatt(x,z,s*1.7); }
  // Gelände, Erde und die Hänge hinter den Felswänden
  const wt=wieseTex(art), wm=new T.MeshStandardMaterial(Object.assign({map:wt,roughness:1,transparent:true,vertexColors:true},{polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:8000})), wi=gelaende(art,GR,150,wm); wi.renderOrder=-5; wi.userData.fest=true; G.add(wi);
  const er=gelaende(art,ER,104,new T.MeshStandardMaterial({map:erdeTex(art),roughness:0.95,alphaTest:0.5,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:4000})); er.userData.boden=true; G.add(er);
  (hinten||[]).forEach(w=>hang(art,w,wm));
  gras.traverse(m=>{ m.raycast=_nix; }); packe(gras); dunst(a.blenden); a.blenden.forEach(q=>{ packe(q.g); q.g.traverse(m=>{ m.raycast=_nix; m.castShadow=false; }); });
  // weiche Schatten liegen auf dem Boden und verschwinden mit ihrem Baum
  const sm=new T.MeshBasicMaterial({color:0x2c2418,transparent:true,opacity:0.2,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2000});
  for(const q of a.blenden){ const p=[], ix=[]; for(const [x0,z0,r] of q.g.userData.sch||[]){ const b=p.length/3, x=x0-r*0.55, z=z0-r*0.08, n=18; p.push(x,H(x,z)+0.03,z); for(let i=0;i<n;i++){ const w=i/n*TAU, X=x+Math.cos(w)*r*1.25, Z=z+Math.sin(w)*r*0.75; p.push(X,H(X,Z)+0.03,Z); ix.push(b,b+1+(i+1)%n,b+1+i); } } if(!ix.length) continue; const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(p,3)); g.setIndex(ix); const m=new T.Mesh(g,sm); m.renderOrder=-4; m.raycast=_nix; m.userData.fest=true; q.g.add(m); }
  G.traverse(m=>{ if(m!==er) m.userData.fest=true; });   // Raum-Themen färben nur das Lager, nicht die Landschaft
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
