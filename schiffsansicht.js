'use strict';
/* =========================================================
   Das ganze Schiff (⛵ / V, in allen Räumen von Kapitel 3)
   Eine schwarze Galeone, die mit jedem fertigen Raum wächst: Segel, Lichter,
   am Ende sticht sie in See. Die Bordwand lässt sich aufschneiden wie bei
   einem Puppenhaus; innen stehen die Räume genau so, wie sie eingerichtet sind.
   Dazu werden Räume einmal geladen, zu wenigen Netzen verschmolzen und
   gemerkt, bis sich ihr Spielstand ändert. Hier gestaltet man auch Flagge,
   Segel und Namen. Lädt nach katalog.js.
   Koordinaten: x = Länge (Bug +), y = 0 unterstes Deck, 10.4 Oberdeck.
   ========================================================= */
const HSM_SCHIFF=window.HSM_SCHIFF=(()=>{
const RX=Math.PI/2, S_=SCHIFF, F=S_.F, KAP=S_.KAP, V3=T.Vector3, RAEUME=()=>KAPITEL[KAP].raeume;
const fertig=n=>!!S.stickers['done'+n], anzahl=()=>RAEUME().filter(fertig).length, imSchiff=()=>kapVon(levelIdx)===KAP&&!istTut();
const lerp=(a,b,u)=>a+(b-a)*u, glatt=u=>{ u=clamp(u,0,1); return u*u*(3-2*u); };
// Lage der Räume im Schiff und ihr Grundriss (für noch leere Räume)
const ORT={11:{x:7.6,y:0,h:4.6,p:[[-8,-5.5],[3.5,-5.5],[8,-1.8],[8,1.8],[3.5,5.5],[-8,5.5]]},12:{x:-8.2,y:0,h:3.6,p:[[-4.5,-5.2],[7.5,-5.2],[7.5,5.2],[-7.5,5.2],[-7.5,-2.2]]},
  13:{x:8.3,y:5.2,h:3.9,p:[[-9,-4],[-3,-4.9],[3,-4.9],[9,-4],[9,4],[3,4.9],[-3,4.9],[-9,4]]},14:{x:-8.3,y:5.2,h:4.8,p:[[-5,-5.4],[7.4,-5.4],[7.4,5.4],[-5,5.4],[-8,3.2],[-8,-3.2]]},
  15:{x:0,y:10.4,h:0,p:[[-17.2,-4.2],[-12.5,-5.35],[-7.2,-5.55],[3,-5.6],[9.5,-5.45],[13.6,-4.85],[17.4,-3.7],[20.4,-1.9],[20.4,1.9],[17.4,3.7],[13.6,4.85],[9.5,5.45],[3,5.6],[-7.2,5.55],[-12.5,5.35],[-17.2,4.2]]}};
const MASTEN=[[-13.6,0,0.72,12.9],[-2.5,0,1,10.4],[8,0,0.88,10.4]];   // [x,z,Größe,Fußhöhe] Besan (auf dem Achterdeck), Groß, Fock

SCHIFF.sparen();   // Gegenstände aller Schiffsräume zusammenfassen (alle Raumdateien sind jetzt geladen)

/* ---------- Eigene Bühne ---------- */
let offen=false, bereit=false, t=0, az=0.32, azT=0.32, el=0.14, elT=0.14, zo=1, zoT=1, zielY=14.2, panX=0, panY=0, fahrt=0, schnitt=-30, schnittT=-30, film=null;
const sz=new T.Scene(), cam=new T.PerspectiveCamera(26,1,1,900); cam.layers.enable(1);
const hl=new T.HemisphereLight(0xffe0c8,0x4a4468,0.75), so=new T.DirectionalLight(0xffd0a0,0.9); so.position.set(-18,34,30); so.castShadow=true; so.shadow.mapSize.set(2048,2048);
Object.assign(so.shadow.camera,{left:-32,right:32,top:36,bottom:-14,near:1,far:110}); so.shadow.bias=-0.0008; so.shadow.normalBias=0.05; so.shadow.autoUpdate=false; sz.add(hl,so,so.target); so.target.position.set(2,10,0);
const schiff=new T.Group(); sz.add(schiff);
const klapp=new T.Plane(new V3(1,0,0),30);   // schneidet die vordere Bordwand von achtern nach vorn auf
const lampen=[11,12,13,14,15].map(n=>{ const l=new T.PointLight(0xffc070,0,15,1.4), o=ORT[n]; l.position.set(o.x,o.y+3.2,3.2); schiff.add(l); return {n,l}; });

/* ---------- Netze verschmelzen ---------- */
const _v=new V3(), _n=new V3(), _nm=new T.Matrix3(), _c=new T.Color();
function backen(roots,aus){   // aus(o)=true überspringt; Ergebnis: Gruppe mit wenigen Netzen
  const K={}, topf=(k,m)=>K[k]=K[k]||{m,pos:[],nor:[],uv:[],col:[]};
  (function geh(list){ for(const o of list){
    if(!o.visible||o.isSprite||o.isLight||o.isPoints||(aus&&aus(o))) continue;
    const M=o.material;
    if(o.isMesh&&o.geometry&&M){ const G=o.geometry, P=G.attributes.position, N=G.attributes.normal, U=G.attributes.uv, I=G.index, W=o.matrixWorld, neg=W.determinant()<0; _nm.getNormalMatrix(W);
      const teile=Array.isArray(M)?G.groups.map(g=>[M[g.materialIndex],g.start,g.count]):[[M,0,I?I.count:P.count]];
      for(const [q,a,c] of teile){ if(!q||q.visible===false||q.opacity<0.06||q.blending===T.AdditiveBlending||c<1) continue;
        const basic=q.isMeshBasicMaterial, umriss=q===OUT_MAT, gl=!umriss&&!q.map&&(basic||(q.emissiveIntensity>0.35&&q.emissive&&q.emissive.getHex()>0)), tr=q.transparent&&q.opacity<0.97, op=tr?Math.round(q.opacity*5)/5||0.2:1;
        const k=umriss?'u':q.map?'m'+q.map.uuid+basic+op+q.alphaTest+q.color.getHex():(gl?'g':'s')+op+q.side;
        const Z=topf(k,()=>umriss?new T.MeshBasicMaterial({color:0x1c1420,side:T.BackSide}):q.map?new (basic?T.MeshBasicMaterial:T.MeshStandardMaterial)(Object.assign({map:q.map,color:q.color.clone(),transparent:tr||q.transparent,opacity:op,alphaTest:q.alphaTest,side:q.side},basic?{}:{roughness:0.9}))
          :new (gl?T.MeshBasicMaterial:T.MeshStandardMaterial)(Object.assign({vertexColors:true,transparent:tr,opacity:op,side:q.side},gl?{}:{roughness:0.85})));
        if(gl&&q.emissive){ _c.copy(q.color).lerp(q.emissive,0.35); } else if(q.color) _c.copy(q.color);
        for(let i=0;i<c;i++){ const j0=neg?a+i-(i%3)+(2-i%3):a+i, j=I?I.getX(j0):j0; _v.fromBufferAttribute(P,j).applyMatrix4(W); Z.pos.push(_v.x,_v.y,_v.z); if(N&&!umriss&&!basic){ _n.fromBufferAttribute(N,j).applyMatrix3(_nm).normalize(); Z.nor.push(_n.x,_n.y,_n.z); } if(q.map) Z.uv.push(U.getX(j)*q.map.repeat.x+q.map.offset.x,U.getY(j)*q.map.repeat.y+q.map.offset.y); else if(!umriss) Z.col.push(_c.r,_c.g,_c.b); }
      }
    }
    if(o.children.length) geh(o.children);
  } })(roots);
  const g=new T.Group();
  for(const k in K){ const Z=K[k], b=new T.BufferGeometry(), m=Z.m(); if(m.map){ m.map=m.map.clone(); m.map.repeat.set(1,1); m.map.offset.set(0,0); m.map.needsUpdate=true; }
    b.setAttribute('position',new T.Float32BufferAttribute(Z.pos,3)); if(Z.nor.length) b.setAttribute('normal',new T.Float32BufferAttribute(Z.nor,3)); if(Z.uv.length) b.setAttribute('uv',new T.Float32BufferAttribute(Z.uv,2)); if(Z.col.length) b.setAttribute('color',new T.Float32BufferAttribute(Z.col,3));
    const e=new T.Mesh(b,m); if(k==='u') e.layers.set(1); else e.castShadow=e.receiveShadow=k[0]!=='g'; e.userData.art=k[0]; g.add(e); }
  return g;
}
const weg=g=>{ if(g.parent) g.parent.remove(g); g.traverse(o=>{ if(o.geometry) o.geometry.dispose(); if(o.material&&o.material!==OUT_MAT){ if(o.material.map) o.material.map.dispose(); o.material.dispose(); } }); };

/* ---------- Rumpf: schwarze Planken über Spanten gelegt ---------- */
// Halbe Breite je Höhe, von Heck nach Bug: [y,[[x,Breite]…]]
const LINIE=[[-2.8,[[-14,0.2],[-10,1.6],[0,2.2],[9,1.7],[14.5,0.1]]],[-0.8,[[-16.6,5.1],[-13,5.8],[0,6.1],[11,5.95],[15.8,2.5],[18.2,0.1]]],[1.6,[[-17,5.6],[-14,6.15],[0,6.4],[11,6.25],[16,2.8],[19.4,0.1]]],
  [6.4,[[-17.4,4.2],[-13.6,5.95],[0,6.35],[11,6.0],[17.4,4.5],[20.6,2.3],[22.2,0.1]]],[9.7,[[-17.75,4.62],[-12.5,5.76],[-7.2,5.97],[3,6.02],[9.5,5.87],[13.6,5.28],[17.4,4.16],[20.7,2.25],[23.4,0.1]]]];
const brei=(L,x)=>{ let i=1; while(i<L.length-1&&x>L[i][0]) i++; const a=L[i-1],b=L[i]; return Math.max(0.02,lerp(a[1],b[1],Math.sin(clamp((x-a[0])/(b[0]-a[0]),0,1)*RX*(i===L.length-1?1:1))*0.35+clamp((x-a[0])/(b[0]-a[0]),0,1)*0.65)); };
function P(u,y,s){   // Punkt auf der Bordwand: u 0 Heck … 1 Bug
  let i=1; while(i<LINIE.length-1&&y>LINIE[i][0]) i++; const A=LINIE[i-1],B=LINIE[i], q=clamp((y-A[0])/(B[0]-A[0]),0,1), e=L=>{ const x=lerp(L[0][0],L[L.length-1][0],u); return [x,brei(L,x)]; }, a=e(A[1]), b=e(B[1]), k=glatt(q)*0.5+q*0.5; return new V3(lerp(a[0],b[0],k),y,s*lerp(a[1],b[1],k));
}
const uVon=(x,y)=>{ let a=0,b=1; for(let i=0;i<18;i++){ const m=(a+b)/2; P(m,y,1).x<x?a=m:b=m; } return (a+b)/2; };
const anBord=(x,y,s)=>{ const u=uVon(x,y), p=P(u,y,s), a=P(u+0.01,y,s).sub(P(u-0.01,y,s)); return {p,dreh:Math.atan2(s*a.z*-1,a.x)*-1*-1+(s<0?Math.PI:0),r:Math.atan2(-a.z,a.x)}; };
const plankenTex=ctex(512,128,(g,w,h)=>{ const C=['#2b242a','#262026','#2f272d','#29222a','#2d262b','#241e24']; for(let i=0;i<10;i++){ const y=Math.round(i*12.8); g.fillStyle=C[i%6]; g.fillRect(0,y,w,13); g.fillStyle='#17121a'; g.fillRect(0,y,w,1); g.fillStyle='rgba(170,150,160,.07)'; g.fillRect(0,y+1,w,1); const x=(i*197+40)%w; g.fillStyle='#17121a'; g.fillRect(x,y,1,13); g.fillStyle='#51464a'; [4,-4].forEach(k=>[4,9].forEach(q=>g.fillRect((x+k+w)%w,y+q,1,1))); } },1,1);
function bordwand(s,von,bis,material){
  const NX=56, NY=22, pos=[],uv=[],ix=[]; for(let j=0;j<=NY;j++) for(let i=0;i<=NX;i++){ const y=lerp(-2.8,9.7,j/NY), u=i/NX, p=P(u,y,s); pos.push(p.x,p.y,p.z); uv.push(p.x/15,y/4.2); }
  for(let j=0;j<NY;j++) for(let i=0;i<NX;i++){ const a=j*(NX+1)+i, mx=(pos[a*3]+pos[(a+1)*3]+pos[(a+NX+1)*3])/3; if(mx<von||mx>bis) continue; const q=[a,a+1,a+NX+1,a+1,a+NX+2,a+NX+1]; if(s<0) q.reverse(); ix.push(...q); }
  const b=new T.BufferGeometry(); b.setAttribute('position',new T.Float32BufferAttribute(pos,3)); b.setAttribute('uv',new T.Float32BufferAttribute(uv,2)); b.setIndex(ix); b.computeVertexNormals(); const m=new T.Mesh(b,material); m.castShadow=m.receiveShadow=true; return m;
}
function leiste(g,y,s,r,c,von,bis,wölb){ const Q=[]; for(let i=0;i<=26;i++){ const u=lerp(von,bis,i/26), yy=y+(wölb||0)*Math.pow(Math.abs(u-0.45)*2,2.4), p=P(u,yy,s); p.z+=s*0.05; Q.push(p); } add(g,new T.TubeGeometry(new T.CatmullRomCurve3(Q),52,r,6),c,0,0,0,{out:0}); }
const LICHTER=[];   // {m,n|0,f}: leuchtet, wenn Raum n fertig ist (0 = alle fünf)
const schein=(m,n,c)=>{ LICHTER.push({m,n,c:new T.Color(c||0xffb450)}); return m; };
const gold=0xb8893c, silber=0x9fb6b0;
function pforte(g,x,y,s,n){   // Stückpforte mit offener Klappe, Licht und Kanonenrohr
  const b=anBord(x,y,s), q=new T.Group(); q.position.copy(b.p); q.rotation.y=b.r+(s<0?Math.PI:0); g.add(q);
  bx(q,1.24,1.14,0.16,0x3c3030,0,0,0,{out:0.05}); schein(add(q,new T.PlaneGeometry(0.94,0.84),0x201818,0,0,0.1,{out:0,cast:false,mat:new T.MeshBasicMaterial({color:0x201818})}),n);
  const k=new T.Group(); k.position.set(0,0.56,0.1); k.rotation.x=-1.05; q.add(k); bx(k,1.06,0.1,0.9,0x33272b,0,0,0.45,{}); bx(k,0.9,0.03,0.74,0x8a2c34,0,-0.06,0.45,{out:0}); [-0.35,0.35].forEach(i=>bx(k,0.09,0.03,0.8,gold,i,0.06,0.42,{out:0}));
  cy(q,0.15,0.19,1.2,0x2c2e36,0,-0.12,0.5,{r:[RX,0,0]},12); add(q,new T.TorusGeometry(0.16,0.045,6,14),0x4a4d58,0,-0.12,1.08,{out:0.02});
}
function bullauge(g,x,y,s,n,r){ const b=anBord(x,y,s), q=new T.Group(); q.position.copy(b.p); q.rotation.y=b.r+(s<0?Math.PI:0); g.add(q); r=r||0.32; add(q,new T.TorusGeometry(r,0.075,8,18),gold,0,0,0.07,{out:0.03}); schein(add(q,new T.CircleGeometry(r,16),0x201818,0,0,0.07,{out:0,cast:false,mat:new T.MeshBasicMaterial({color:0x201818})}),n); }
function hecklaterne(g,x,y,z,k){ const q=new T.Group(); q.position.set(x,y,z); q.scale.setScalar(k); g.add(q); cy(q,0.07,0.1,0.9,gold,0,-0.75,0); cy(q,0.42,0.26,0.24,gold,0,-0.3,0,{},8); schein(cy(q,0.36,0.4,0.85,0x3a3024,0,0.24,0,{out:0,cast:false,mat:new T.MeshBasicMaterial({color:0x3a3024})},8),0,0xffcf70); for(let i=0;i<8;i++){ const a=i/8*TAU; stick(q,[Math.cos(a)*0.41,-0.2,Math.sin(a)*0.41],[Math.cos(a)*0.37,0.68,Math.sin(a)*0.37],0.03,gold); } cy(q,0.1,0.5,0.4,gold,0,0.86,0,{},8); sp(q,0.11,gold,0,1.12,0); }
/* geschwungenes Brett aus Umriss-Punkten (xy), Dicke d */
function brett(g,pts,d,c,x,y,z,o){ const s=new T.Shape(); pts.forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q)); const e=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}); e.translate(0,0,-d/2); return add(g,e,c,x,y,z,o); }
function deckPlatte(g,y,yh,c,schmal){ const L=[],N=40; for(const s of [1,-1]) for(let i=0;i<=N;i++){ const u=s>0?i/N:1-i/N, p=P(u,yh,s); L.push([p.x,p.z*(schmal||0.985)]); } const s=new T.Shape(L.map(q=>new T.Vector2(q[0],-q[1]))), e=new T.ExtrudeGeometry(s,{depth:0.34,bevelEnabled:false}); const m=add(g,e,c,0,y-0.34,0,{r:[-RX,0,0],out:0}); return m; }
let nameTex=null;
function malName(g,w,h){ g.fillStyle='#1d1519'; g.fillRect(0,0,w,h); g.strokeStyle='#c99a45'; g.lineWidth=6; g.strokeRect(5,5,w-10,h-10); g.fillStyle='#e8bf62'; g.textAlign='center'; g.textBaseline='middle'; let q=62; const s=S_.stand().name; do g.font='bold '+(q-=2)+'px Georgia,serif'; while(g.measureText(s).width>w-44&&q>14); g.fillText(s,w/2,h/2+3); }

const segelListe=[], fahnen=[], wehend=[]; let nahG=null, wasser=null, himmel=null, gischt=[], nameNeu=()=>{};
function bauSchiff(){
  const fest=new T.Group(), nah=new T.Group(), W=new T.MeshStandardMaterial({map:plankenTex,roughness:0.8,side:T.DoubleSide});
  const E=16.7; fest.add(bordwand(-1,-99,99,W),bordwand(1,E,99,W),bordwand(1,-99,-E,W)); nah.add(bordwand(1,-E,E,W));
  // Berghölzer: gebogene Leisten, oben Gold
  for(const s of [-1,1]){ const g=s<0?fest:nah; for(const [y,r,c,wb] of [[4.75,0.17,0x4a3a3c,0.5],[8.1,0.14,0x4a3a3c,0.5],[9.62,0.2,0x54423e,0],[9.1,0.07,gold,0.1],[1.0,0.12,0x3a2e32,0.6]]){ if(s<0) leiste(fest,y,s,r,c,0,0.995,wb); else { leiste(nah,y,s,r,c,0.05,0.84,wb); leiste(fest,y,s,r,c,0.84,0.995,wb); } }
    for(let i=0;i<9;i++) pforte(g,-11.6+i*3.05,6.75,s,i<4?14:13); [-10,-6.5,-3,1.5,5,8.5,12].forEach(x=>bullauge(g,x,2.7,s,x<0?12:11)); [-13.6,-12.2].forEach(x=>bullauge(g,x,8.9,s,14,0.24));
    for(let i=0;i<11;i++){ const b=anBord(-12.5+i*2.5,5.6,s), q=P(uVon(-12.5+i*2.5,8.2),8.2,s), a=P(uVon(-12.5+i*2.5,4.4),4.4,s); stick(g,[a.x,a.y,a.z+s*0.06],[b.p.x,b.p.y,b.p.z+s*0.08],0.09,0x3a2e32); stick(g,[b.p.x,b.p.y,b.p.z+s*0.08],[q.x,q.y,q.z+s*0.06],0.09,0x3a2e32); } }
  // Decks und Schotten
  deckPlatte(fest,-0.02,0,0x4a3830); deckPlatte(fest,5.18,5.2,0x4a3830); deckPlatte(fest,9.86,9.7,0x33282b,0.99);
  for(let i=0;i<13;i++){ const x=-14.5+i*2.5; bx(fest,0.28,0.3,10.6,0x3a2c2a,x,9.4,-0.1,{out:0.03}); }
  // Galion: Plattform am Bug mit Geländerbögen und silberner Galionsfigur
  for(const s of [-1,1]) for(const [y,r,c] of [[10.35,0.1,gold],[9.95,0.07,0x54423e]]){ const Q=[]; for(let i=0;i<=10;i++){ const p=P(lerp(0.925,0.985,i/10),9.7,s); Q.push(new V3(p.x,y+0.9*Math.pow(i/10,2),p.z)); } add(fest,new T.TubeGeometry(new T.CatmullRomCurve3(Q),24,r,6),c,0,0,0,{out:0}); if(r>0.08) for(let i=0;i<=9;i+=2){ const p=P(lerp(0.925,0.985,i/10),9.7,s); stick(fest,[p.x,9.6,p.z],[p.x,10.3+0.9*Math.pow(i/10,2),p.z],0.05,0x54423e); } }
  stick(fest,[20.6,9.3,0],[24.6,10.2,0],0.4,0x33282b); for(const s of [-1,1]){ const Q=[[18.4,4.6,3.2*s],[21,6.0,1.6*s],[23.2,7.9,0.5*s],[24.4,9.6,0.15*s]].map(q=>new V3(...q)); add(fest,new T.TubeGeometry(new T.CatmullRomCurve3(Q),24,0.12,6),gold,0,0,0,{out:0}); }
  { const f=new T.Group(); f.position.set(24.3,8.9,0); f.rotation.z=-0.62; f.scale.setScalar(1.45); fest.add(f); const c=silber;   // Engel, der eine Laterne vorausträgt
    cy(f,0.3,0.62,1.7,c,0,-0.5,0); for(let i=0;i<5;i++) stick(f,[Math.cos(i)*0.28,0.2,Math.sin(i*1.3)*0.28],[Math.cos(i)*0.62,-1.35,Math.sin(i*1.3)*0.6],0.07,0x86a29c); sp(f,0.36,c,0,0.62,0,{s:[0.85,1.1,1]}); sp(f,0.27,c,0.02,1.24,0); [[-0.16,1.34,0],[-0.24,1.14,0.1],[-0.24,1.12,-0.1],[-0.34,0.9,0]].forEach(q=>sp(f,0.19,0x7e9a94,...q)); add(f,new T.TorusGeometry(0.3,0.035,6,18),0xe0c878,-0.04,1.52,0,{r:[RX-0.3,0.2,0],out:0.02});
    for(const s of [-1,1]){ stick(f,[0.05,0.85,0.3*s],[0.55,0.75,0.42*s],0.09,c); stick(f,[0.55,0.75,0.42*s],[1.05,1.2,0.1*s],0.08,c); for(let i=0;i<7;i++){ const e=add(f,new T.SphereGeometry(0.5,10,8),i%2?c:0xb8ccc6,-0.5-i*0.23,0.75-i*0.13+(i<3?0.25:0),(0.42+i*0.16)*s,{s:[1.15-i*0.05,0.24,0.1],r:[0,s*0.35,0.75-i*0.14],out:0.03}); } }
    schein(sp(f,0.2,0x3a3024,1.2,1.35,0,{out:0.03,m:undefined,mat:new T.MeshBasicMaterial({color:0x3a3024})}),0,0xffe08a); }
  // Bugspriet
  stick(fest,[19.2,11.5,0],[31.5,15.6,0],0.24,0x33282b); [[22,0.3],[25.5,0.28],[29,0.25]].forEach(([x,r])=>add(fest,new T.TorusGeometry(r,0.05,6,14),gold,x,11.5+(x-19.2)*0.333,0,{r:[0,RX,0],out:0.02})); stick(fest,[26.5,13.93,-2.6],[26.5,13.93,2.6],0.09,0x33282b);
  // Heck: Spiegel mit Galerie, Schnitzwerk, Namensschild, hohe Heckreling
  { const h=new T.Group(); h.position.x=-17.55; fest.add(h); const UM=[]; for(const s of [1,-1]) for(let i=0;i<=8;i++){ const y=s>0?lerp(-2.6,9.7,i/8):lerp(9.7,-2.6,i/8), p=P(0,y,s); UM.push([p.z,y]); }
    const q=brett(h,UM,0.3,0x2c2328,0,0,0,{r:[0,RX,0]}); q.position.x=0.25;
    const Z=(w,hh,y,z,n,c)=>{ bx(h,0.16,hh+0.26,w+0.26,0x4a3a34,-0.05,y,z,{out:0.03}); schein(add(h,new T.PlaneGeometry(w,hh),0x201818,-0.15,y,z,{r:[0,-RX,0],out:0,cast:false,mat:new T.MeshBasicMaterial({color:0x201818})}),n,c); for(let i=1;i<3;i++) bx(h,0.05,hh,0.05,0x3a2c2a,-0.18,y,z-w/2+i*w/3,{out:0}); [-0.22,0.22].forEach(k=>bx(h,0.05,0.05,w,0x3a2c2a,-0.18,y+k*hh,z,{out:0})); };
    [-3,-1.5,0,1.5,3].forEach(z=>Z(1.05,1.9,7.1,z,14)); [-2.4,-0.8,0.8,2.4].forEach(z=>Z(0.9,0.8,3.6,z,12,0xff9a48));
    for(const [y,w] of [[8.5,8.8],[5.75,9.2],[4.5,9.4],[2.9,9]]) bx(h,0.42,0.22,w,y>5?gold:0x4a3a34,-0.12,y,0,{}); [-4.1,-2.25,-0.75,0.75,2.25,4.1].forEach(z=>cy(h,0.09,0.12,2.6,gold,-0.2,7.1,z,{},8));
    // Namensschild
    nameTex=ctex(512,80,malName,1,1); nameTex.minFilter=nameTex.magFilter=T.LinearFilter; const nm=new T.Mesh(new T.PlaneGeometry(6.6,1.03),new T.MeshBasicMaterial({map:nameTex})); nm.rotation.y=-RX; nm.position.set(-0.36,9.35,0); h.add(nm); bx(h,0.22,1.2,6.9,gold,-0.2,9.35,0,{}); nameNeu=()=>{ malName(nameTex.image.getContext('2d'),512,80); nameTex.needsUpdate=true; };
    // Achterdeck: zweite Fensterreihe, darüber der geschnitzte Bogen
    { const q=brett(h,[[-4.72,0],[4.72,0],[4.6,3.0],[-4.6,3.0]],0.3,0x2c2328,0.1,9.7,0,{r:[0,RX,0]}); } [-2.9,-1.45,0,1.45,2.9].forEach(z=>Z(0.95,1.35,11.2,z,14)); [-3.7,-2.18,-0.72,0.72,2.18,3.7].forEach(z=>cy(h,0.08,0.1,2.0,gold,-0.2,11.2,z,{},8)); [10.15,12.35].forEach(y=>bx(h,0.42,0.2,9.3,gold,-0.12,y,0,{}));
    const B=[[-4.7,0]]; for(let i=0;i<=20;i++){ const z=lerp(-4.7,4.7,i/20); B.push([z,1.75+1.0*Math.cos(z/4.7*RX)+0.35*Math.cos(z*2.6)*(1-Math.abs(z)/5)]); } B.push([4.7,0]); brett(h,B,0.3,0x2c2328,0.1,12.4,0,{r:[0,RX,0]});
    const K=B.slice(1,-1).map(q=>new V3(0.05,12.45+q[1],-q[0])); add(h,new T.TubeGeometry(new T.CatmullRomCurve3(K),44,0.13,6),gold,0,0,0,{out:0}); { const g=new T.Group(); g.position.set(-0.12,14.1,0); g.rotation.y=-RX; h.add(g); sp(g,0.62,0xd8ccb0,0,0.25,0,{s:[1,0.95,0.5]}); bx(g,0.62,0.42,0.4,0xd8ccb0,0,-0.28,0.02,{}); [-0.23,0.23].forEach(x=>sp(g,0.17,0x1a1216,x,0.2,0.27,{s:[1,1.1,0.4],out:0})); [-0.18,0,0.18].forEach(x=>bx(g,0.05,0.22,0.04,0x1a1216,x,-0.36,0.23,{out:0})); for(const s of [-1,1]){ stick(g,[-1.5*s,-0.65,-0.05],[1.5*s,0.75,-0.05],0.11,0xd8ccb0); [[-1.5,-0.65],[1.5,0.75]].forEach(([x,y])=>[0.12,-0.12].forEach(k=>sp(g,0.17,0xd8ccb0,x*s+k*0.6,y+k*-1,-0.05))); } }
    for(const s of [-1,1]){
      // Seitengalerie
      const e=new T.Group(); e.position.set(1.9,7.0,5.05*s); h.add(e); cy(e,1.0,1.0,2.5,0x33282b,0,0,0,{s:[1.35,1,0.85]},10); cy(e,0.15,1.05,0.9,0x33282b,0,1.7,0,{s:[1.35,1,0.85]},10); cy(e,1.05,0.15,1.1,0x33282b,0,-1.8,0,{s:[1.35,1,0.85]},10); [1.25,-1.25].forEach(y=>add(e,new T.TorusGeometry(1.0,0.09,6,22),gold,0,y,0,{r:[RX,0,0],s:[1.35,0.85,1],out:0.03})); [-0.75,0,0.75].forEach(a=>{ const w=new T.Group(); w.rotation.y=a+(s<0?Math.PI:0); w.scale.set(1.2,1,1); e.add(w); schein(add(w,new T.PlaneGeometry(0.6,1.6),0x201818,0,0,0.99,{out:0,cast:false,mat:new T.MeshBasicMaterial({color:0x201818})}),14); bx(w,0.05,1.6,0.05,0x3a2c2a,0,0,1.0,{out:0}); bx(w,0.6,0.05,0.05,0x3a2c2a,0,0.2,1.0,{out:0}); }); }
    hecklaterne(h,-0.3,16.9,0,1.25); hecklaterne(h,-0.2,15.6,3.4,0.95); hecklaterne(h,-0.2,15.6,-3.4,0.95); bx(h,1.0,8.5,0.45,0x33282b,-0.4,0.6,0,{});   // Ruder
  }
  // Anker am Bug
  for(const s of [-1,1]){ const p=P(uVon(16.6,8.6),8.6,s), a=new T.Group(); a.position.set(p.x,p.y,p.z+0.35*s); a.rotation.y=s>0?0.35:-0.35; fest.add(a); stick(a,[0,0.6,0],[0,-1.7,0],0.12,0x565a66); stick(a,[-0.7,0.35,0],[0.7,0.35,0],0.1,0x6a4e3c); add(a,new T.TorusGeometry(0.2,0.05,6,12),0x565a66,0,0.85,0,{out:0.02}); add(a,new T.TorusGeometry(0.95,0.12,6,16,Math.PI*0.8),0x565a66,0,-0.85,0,{r:[0,0,Math.PI*1.1]}); }
  // Masten, Rahen, Krähennester, Wanten
  const tau=[], linie=(a,b)=>tau.push(...a,...b);
  MASTEN.forEach(([x,z,k,Y],i)=>{ const g=new T.Group(); g.position.set(x,Y,z); fest.add(g); const H=20.5*k; cy(g,0.24*k,0.42*k,H*0.62,0x3a2c2e,0,H*0.31,0,{},12); cy(g,0.12*k,0.22*k,H*0.46,0x3a2c2e,0,H*0.77,0,{},10); [0.12,0.2,0.3,0.4].forEach(q=>add(g,new T.TorusGeometry(0.41*k-q*0.18,0.05,6,14),q===0.2?gold:0x5a463c,0,H*q,0,{r:[RX,0,0],out:0.02}));
    const N=new T.Group(); N.position.y=H*0.585; g.add(N); cy(N,0.95*k,0.6*k,0.34,0x4a3834,0,0,0,{},12); add(N,new T.TorusGeometry(0.98*k,0.06,6,20),gold,0,0.75*k,0,{r:[RX,0,0],out:0.03}); for(let a=0;a<10;a++){ const q=a/10*TAU; stick(N,[Math.cos(q)*0.92*k,0.15,Math.sin(q)*0.92*k],[Math.cos(q)*0.98*k,0.75*k,Math.sin(q)*0.98*k],0.05,0x4a3834); }
    for(const s of [-1,1]){ const f=[-1.9,-0.95,0,0.95].map(d=>[x+d-0.9,Y+1.2,s*(P(uVon(x+d-0.9,9.6),9.6,1).z+0.12)]), o=[x,Y+H*0.57,s*0.3]; f.forEach(q=>linie(o,q)); for(let r=1;r<13;r++){ const u=r/13.5; for(let q=0;q<3;q++) linie(o.map((v,j)=>lerp(v,f[q][j],u)),o.map((v,j)=>lerp(v,f[q+1][j],u))); } linie([x,Y+H*0.95,0],[x-0.2,Y+H*0.6,s*0.95*k]); }
    // Segel: [Höhe der Rah, Segelhöhe, Breite unten, Breite oben]
    const R=new T.Group(); R.rotation.y=RX-0.86; g.add(R); const L=i===0?[[0.86,0.27,7.4,5.2]]:[[0.5,0.27,11.6,10.2],[0.79,0.25,10,7.8],[0.955,0.145,7.6,5.8]];
    L.forEach(([y,hh,w,ob],j)=>{ const rah=H*y; stick(R,[-ob*k*0.56,rah,0.35],[ob*k*0.56,rah,0.35],0.13*k,0x3a2c2e); [-1,1].forEach(s=>{ stick(R,[0,rah+1.4*k,0.1],[s*ob*k*0.5,rah,0.35],0.025,F.tau); sp(R,0.12*k,gold,s*ob*k*0.57,rah,0.35,{out:0.02}); });
      const m=S_.segel(w*k,H*hh,{oben:ob/w,zeichen:i===1&&j===0||i===1&&j===1&&false,saat:i*3+j+2,bauch:w*k*0.2,fest:true}); m.position.set(0,rah-0.12,0.45); R.add(m); const roll=new T.Group(); R.add(roll); for(let q=0;q<7;q++) sp(roll,0.3*k,0x2f2b33,lerp(-0.44,0.44,q/6)*ob*k,rah-0.3,0.42,{s:[ob*k*0.085/(0.3*k),0.75,0.85],out:0.04}); segelListe.push({m,roll,n:i===1?1:i===2?2:3,k:0,v:j*0.25}); });
    if(i===0){ // Besan: schräges Gaffelsegel in Schiffsrichtung
      stick(g,[0.2,H*0.18,0],[-7.2,H*0.23,0],0.14,0x3a2c2e); stick(g,[0,H*0.5,0],[-5.6,H*0.68,0],0.11,0x3a2c2e); const m=tuch3([[-0.4,H*0.2,0],[-7,H*0.25,0],[-5.4,H*0.66,0],[-0.3,H*0.49,0]],7); g.add(m); segelListe.push({m,roll:null,n:3,k:0,v:0.3}); }
    const fl=S_.fahne(i===1?4.4:2.6,i===1?2.7:1.5,true); fl.position.set(x,Y+H+(i===1?0.6:0.2),z); fl.rotation.y=Math.PI*0.93; fest.userData.f=1; schiff.add(fl); fahnen.push(fl); stick(g,[0,H*0.98,0],[0,H+(i===1?2.1:1.1),0],0.06,0x3a2c2e); sp(g,0.13,gold,0,H+(i===1?2.2:1.2),0,{out:0.02});
  });
  const top=i=>[MASTEN[i][0],MASTEN[i][3]+20.5*MASTEN[i][2]*0.94,0], mid=i=>[MASTEN[i][0],MASTEN[i][3]+20.5*MASTEN[i][2]*0.57,0]; linie(top(2),[31.3,15.5,0]); linie(top(1),mid(2)); linie(top(1),top(2)); linie(top(0),mid(1)); linie(top(1),top(0)); linie(top(0),[-17.6,15.3,0]); [-2.4,2.4].forEach(z=>linie([31.3,15.5,0],[22,9.6,z*0.6]));
  // Klüver: Dreiecksegel zum Bugspriet
  linie([8,24.75,0],[27.5,14.0,0]); linie([8,20.9,0],[24.2,12.7,0]);
  [[[10.6,15.4,0],[23.4,13.0,0],[9.2,20.2,0],1],[[13,17.6,0],[26.8,14.3,0],[9.4,23.9,0],2],[[16,19.4,0],[30.4,15.9,0],[9.6,26.5,0],3]].forEach(([a,b,c,i])=>{ const m=tuch3([a,b,c,c],i+11); fest.add(m); segelListe.push({m,roll:null,n:4,k:0,v:i*0.2,drei:true}); });
  { const b=new T.BufferGeometry(); b.setAttribute('position',new T.Float32BufferAttribute(tau,3)); fest.add(new T.LineSegments(b,new T.LineBasicMaterial({color:0x6a5a4c}))); }
  // starre Teile verschmelzen; Bewegtes und Leuchtendes bleibt einzeln
  for(const [q,istNah] of [[fest,false],[nah,true]]){ q.updateMatrixWorld(true); const lebt=new Set(); segelListe.forEach(s=>{ lebt.add(s.m); if(s.roll) lebt.add(s.roll); }); LICHTER.forEach(l=>lebt.add(l.m)); lebt.add(nameTex&&fest.getObjectByProperty('isLineSegments',true));
    const g=backen([q],o=>lebt.has(o)||o.isLineSegments||(o.material&&o.material.map===nameTex)); const los=[]; q.traverse(o=>{ if(lebt.has(o)||o.isLineSegments||(o.material&&o.material.map===nameTex)) los.push(o); }); schiff.add(g); for(const o of los){ const M=o.matrixWorld.clone(); g.add(o); M.decompose(o.position,o.quaternion,o.scale); }
    if(istNah) nahG=g; }
  segelListe.forEach(s=>{ s.s0=s.m.scale.clone(); });
  nahG.traverse(o=>{ if(o.material) for(const m of [].concat(o.material)){ m.clippingPlanes=[klapp]; m.clipShadows=true; } });
}
/* Viereck- oder Dreiecktuch zwischen vier Punkten, bläht sich zur Seite */
function tuch3(q,saat){
  const N=10, b=new T.PlaneGeometry(1,1,N,N), p=b.attributes.position, A=q.map(v=>new V3(...v)), nn=new V3().crossVectors(A[1].clone().sub(A[0]),A[2].clone().sub(A[0])).normalize(), base=[]; if(nn.z<0) nn.negate(); const w=A[0].distanceTo(A[1]);
  for(let i=0;i<p.count;i++){ const u=p.getX(i)+0.5, v=p.getY(i)+0.5, e=A[0].clone().lerp(A[1],u).lerp(A[3].clone().lerp(A[2],u),v); base.push(e); }
  const m=new T.Mesh(b,new T.MeshStandardMaterial({map:S_.tuchTex(96,96,(g,a,c)=>S_.malSegel(g,a,c,{saat}),true),side:T.DoubleSide,roughness:0.95,alphaTest:0.5})); m.castShadow=m.receiveShadow=true;
  m.userData.weht=(t,k)=>{ for(let i=0;i<p.count;i++){ const u=i%(N+1)/N, v=1-Math.floor(i/(N+1))/N, e=base[i], d=(k*w*0.13+Math.sin(t*2+u*4+saat)*0.06)*Math.sin(u*Math.PI)*Math.sin(Math.min(1,v*0.9+0.1)*Math.PI*0.9); p.setXYZ(i,e.x+nn.x*d,e.y+nn.y*d,e.z+nn.z*d); } p.needsUpdate=true; }; m.userData.weht(0,1); b.computeVertexNormals(); m.userData.tuch=true; return m;
}

/* ---------- Meer und Himmel ---------- */
function malHimmel(g,w,h,n){
  const hy=h*0.5, G=g.createLinearGradient(0,0,0,hy); (n?[[0,'#060a18'],[0.55,'#0f2136'],[1,'#2a5658']]:[[0,'#3f3f7c'],[0.45,'#9c5f8c'],[0.8,'#ef8f78'],[1,'#f8bd90']]).forEach(q=>G.addColorStop(...q)); g.fillStyle=G; g.fillRect(0,0,w,h);
  let q=n?77:31; const z=()=>(q=(q*16807)%2147483647)/2147483647; if(n){ for(let i=0;i<420;i++){ g.fillStyle=i%7?'rgba(210,240,230,.7)':'#fff'; g.fillRect(z()*w|0,z()*z()*hy*0.95|0,1,1); } }
  const sx=w*0.665, sy=n?hy*0.93:hy*0.945, r=n?10:12; g.fillStyle=n?'rgba(150,220,200,.14)':'rgba(255,225,160,.25)'; [2.6,1.8].forEach(k=>{ g.beginPath(); g.arc(sx,sy,r*k,0,TAU); g.fill(); }); g.fillStyle=n?'#e4f4dc':'#fff2c4'; g.beginPath(); g.arc(sx,sy,r,0,TAU); g.fill(); if(n){ g.fillStyle='rgba(90,120,110,.45)'; [[-4,-2,3],[3,3,2.4],[4,-5,1.6]].forEach(c=>{ g.beginPath(); g.arc(sx+c[0],sy+c[1],c[2],0,TAU); g.fill(); }); }
  for(let i=0;i<34;i++){ const x=z()*w, y=hy*(0.35+z()*0.58), b=20+z()*70; g.fillStyle=n?'rgba(60,110,112,'+(0.12+z()*0.18)+')':['rgba(255,214,180,','rgba(120,76,130,','rgba(255,170,150,'][i%3]+(0.25+z()*0.3)+')'; for(let k=0;k<4;k++) g.fillRect((x+k*b*0.17)|0,(y-k%3*3)|0,(b*(1-k*0.18))|0,3); }
  for(const [x,b,c] of [[0.13,60,0],[0.4,38,1],[0.93,80,0]]){ g.fillStyle=n?'#12303a':'#6c4a78'; for(let i=0;i<b;i+=2){ const u=i/b, hh=Math.sin(u*Math.PI)*b*0.16*(0.7+0.5*Math.abs(Math.sin(u*9+c))); g.fillRect(x*w+i,hy-hh,2,hh+1); } }
  g.fillStyle=n?'#2a5658':'#f8bd90'; g.fillRect(0,hy,w,h-hy);
}
let himN=null;
function bauWelt(){
  himmel=new T.Mesh(new T.SphereGeometry(420,40,24),new T.MeshBasicMaterial({side:T.BackSide,fog:false,depthWrite:false,map:null})); himmel.scale.y=0.75; himmel.renderOrder=-5; himmel.rotation.y=0.65; sz.add(himmel);
  const c=document.createElement('canvas'); c.width=c.height=128; const tex=new T.CanvasTexture(c); tex.wrapS=tex.wrapT=T.RepeatWrapping; tex.repeat.set(26,26); tex.magFilter=T.NearestFilter; tex.minFilter=T.LinearMipmapLinearFilter;
  wasser=new T.Mesh(new T.CircleGeometry(400,48),new T.MeshBasicMaterial({map:tex})); wasser.rotation.x=-RX; wasser.position.y=-1.5; sz.add(wasser); wasser.userData={mal(n){ const g=c.getContext('2d'); g.fillStyle=n?'#0d2c35':'#3a7a8e'; g.fillRect(0,0,128,128); for(let i=0;i<70;i++){ const x=(i*47)%128, y=(i*i*7+i*13)%128, b=5+(i*5)%15; g.fillStyle=n?(i%6===0?'#3fd89a':i%2?'#144049':'#0a222b'):(i%6===0?'#ffd9a8':i%2?'#4c93a4':'#2f687c'); g.fillRect(x,y,b,i%6?2:1); if(x+b>128) g.fillRect(0,y,x+b-128,i%6?2:1); } tex.needsUpdate=true; },tex};
  // Schaum an der Wasserlinie und Bugwelle
  const L=[]; for(const s of [1,-1]) for(let i=0;i<=44;i++){ const p=P(s>0?i/44:1-i/44,-1.45,s); L.push(p); } const ring=(k,o)=>{ const pos=[],ix=[]; L.forEach((p,i)=>{ const f=1+k/Math.max(2.5,Math.hypot(p.x*0.35,p.z)); pos.push(p.x*0.995,-1.42,p.z*0.9,p.x*(1+k*0.022),-1.42,p.z*f+Math.sign(p.z)*k*0.25); if(i){ const a=(i-1)*2; ix.push(a,a+1,a+2,a+1,a+3,a+2); } }); const b=new T.BufferGeometry(); b.setAttribute('position',new T.Float32BufferAttribute(pos,3)); b.setIndex(ix); const m=new T.Mesh(b,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:o,side:T.DoubleSide,depthWrite:false})); sz.add(m); return m; }; wasser.userData.ringe=[ring(0.7,0.75),ring(1.8,0.28)];
  for(let i=0;i<70;i++){ const m=new T.Mesh(new T.BoxGeometry(0.3,0.3,0.3),new T.MeshBasicMaterial({color:0xffffff,transparent:true})); sz.add(m); gischt.push({m,l:Math.random()*1.3,s:i%2?1:-1,a:Math.random(),b:Math.random()}); }
}
function stimmung(){   // Tag / Nacht
  const n=S.night; if(himN===n) return; himN=n; const c=document.createElement('canvas'); c.width=1024; c.height=512; malHimmel(c.getContext('2d'),1024,512,n); const x=new T.CanvasTexture(c); x.magFilter=T.NearestFilter; x.minFilter=T.LinearFilter; if(himmel.material.map) himmel.material.map.dispose(); himmel.material.map=x; himmel.material.needsUpdate=true; wasser.userData.mal(n);
  sz.fog=new T.Fog(n?0x2a5658:0xf8bd90,130,395); hl.intensity=n?0.5:0.82; hl.color.set(n?0x86c0d0:0xffe2cc); hl.groundColor.set(n?0x16323a:0x4a4a70); so.intensity=n?0.42:0.95; so.color.set(n?0x9adcc8:0xffd2a4); wasser.userData.ringe.forEach(r=>r.material.color.set(n?0x9affd0:0xfff4e4));
}

/* ---------- Räume ins Schiff stellen ---------- */
const KISTE={};   // n -> {key,g}
const stempel=n=>JSON.stringify(S.levels[n]||0)+(fertig(n)?1:0)+(S.night?1:0);
function leer(n){   // noch nie betreten: dunkler, leerer Raum
  const o=ORT[n], g=new T.Group(), s=new T.Shape(o.p.map(q=>new T.Vector2(q[0],-q[1]))); if(o.h){ add(g,new T.ExtrudeGeometry(s,{depth:0.3,bevelEnabled:false}),0x3a2c2a,0,-0.3,0,{r:[-RX,0,0],out:0}); o.p.forEach((a,i)=>{ const b=o.p[(i+1)%o.p.length], mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2, l=Math.hypot(b[0]-a[0],b[1]-a[1]); if(mz>1) return; const w=bx(g,l,o.h,0.3,0x33282a,mx,o.h/2,mz,{out:0.03}); w.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]); }); } else add(g,new T.ExtrudeGeometry(s,{depth:0.2,bevelEnabled:false}),0x5a4438,0,-0.2,0,{r:[-RX,0,0],out:0}); return g;
}
function backeRaum(n){   // der Raum n ist gerade geladen
  scene.updateMatrixWorld(true); const alt=[], zeig=(o,v)=>{ alt.push([o,o.visible]); o.visible=v; };
  for(const w of walls) zeig(w.g,n===15||w.n.y>-0.25); for(const f of furns) if(f.hang) zeig(f.g,true);
  const verdeckt=new Set(walls.filter(w=>!w.g.visible).map(w=>w.g));
  const D=items.filter(i=>i.group&&i!==(dragging&&dragging.item)&&!(i.baseSurf&&i.baseSurf.kind==='wall'&&verdeckt.has(i.baseSurf.wall.g))).map(i=>i.group); D.forEach(g=>zeig(g,true));
  const drin=new Set(D), roots=[world,...D.filter(g=>{ for(let p=g.parent;p;p=p.parent) if(p===world||drin.has(p)) return false; return true; }),...actors.map(a=>a.g)];
  const g=backen(roots,o=>o.userData.spuk||o.userData.takelage||(o.isMesh&&o.material&&!Array.isArray(o.material)&&o.material.depthWrite===false)); for(let i=alt.length-1;i>=0;i--) alt[i][0].visible=alt[i][1];
  g.children.forEach(m=>{ if(m.userData.art==='u') m.userData.umriss=true; }); return g;
}
function setze(n,g,key){ if(KISTE[n]){ KISTE[n].box&&schiff.remove(KISTE[n].box); weg(KISTE[n].g); } const o=ORT[n]; g.position.set(o.x,o.y,0); schiff.add(g); const f=fertig(n)||key==='leer'?1:0.62; if(f<1) g.traverse(m=>{ if(m.isMesh&&m.userData.art!=='u'&&m.material.color) m.material.color.multiplyScalar(f); }); KISTE[n]={g,key}; }
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function raeumeHolen(){
  const da=levelIdx, los=RAEUME().filter(n=>{ const k=S.levels[n]||n===da?stempel(n):'leer'; return !KISTE[n]||KISTE[n].key!==k; }); if(!los.length) return;
  // den eigenen Raum zuerst (steht ja schon da), andere kurz laden, dann zurück
  if(los.includes(da)&&imSchiff()){ saveGame(); setze(da,backeRaum(da),stempel(da)); los.splice(los.indexOf(da),1); }
  const andere=los.filter(n=>S.levels[n]); los.filter(n=>!S.levels[n]).forEach(n=>setze(n,leer(n),'leer')); if(!andere.length) return;
  schleier(true); const war=muted; if(!war) setMuted(true); laedt=true; await pause(60);
  try{ for(const n of andere){ loadLevel(n); await pause(30); setze(n,backeRaum(n),stempel(n)); await pause(10); } } finally{ loadLevel(da); laedt=false; if(!war) setMuted(false); }
}
let laedt=false;

/* ---------- Ausbau: was schon gesetzt ist ---------- */
let vorschau=false;
const gesetzt=k=>vorschau||anzahl()>=k;
function licht(){ const N=S.night; for(const l of LICHTER){ const a=l.n?fertig(l.n):anzahl()>=5; l.m.material.color.copy(l.c).multiplyScalar(a?(N?1:0.9):0.09); } for(const l of lampen){ l.an=(fertig(l.n)?(N?1.15:0.5):(S.levels[l.n]?0.2:0)); } so.shadow.needsUpdate=true; }

/* ---------- Oberfläche ---------- */
const css=document.createElement('style'); css.textContent=`
#bSchiff{font-size:15px;padding:3px 9px;margin-right:4px;align-self:center}#bSchiff.neu{animation:katneu 1.1s ease-in-out 5}
#schiff{position:fixed;inset:0;z-index:6;touch-action:none;cursor:grab;font-family:Georgia,"Times New Roman",serif;color:#f0dcb0;user-select:none;-webkit-user-select:none}#schiff[hidden]{display:none}#schiff.zieht{cursor:grabbing}#schiff.raum{cursor:pointer}
#schiff .titel{position:absolute;top:16px;left:22px;pointer-events:none;text-shadow:0 2px 6px rgba(16,8,14,.8)}#schiff .titel b{display:block;font-size:30px;letter-spacing:1px;color:#ffe2a0}#schiff .titel span{font-size:14px;opacity:.85}
#schiff .leiste{position:absolute;bottom:calc(18px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;gap:8px;cursor:default;max-width:calc(100vw - 20px);flex-wrap:wrap;justify-content:center}
#schiff button{font:700 14px Georgia,serif;background:#3b2c2c;color:#f0dcb0;border:1px solid #7a5c34;border-radius:9px;padding:9px 14px;box-shadow:0 3px 0 #1a1114;cursor:pointer}#schiff button:hover{background:#503a36}#schiff button.an{background:#c99a45;color:#241a1c;border-color:#e8c478}#schiff button:disabled{opacity:.45;cursor:default}
#schiff .stand{position:absolute;left:18px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:7px}#schiff .stand button{display:flex;gap:9px;align-items:center;text-align:left;font-size:13px;padding:7px 12px;opacity:.82}#schiff .stand button.fertig{opacity:1}#schiff .stand i{font-style:normal;width:18px;text-align:center}#schiff .stand small{display:block;font-weight:400;opacity:.75;font-size:11px}
#schiff .werft{position:absolute;right:18px;top:50%;transform:translateY(-50%);width:264px;max-height:calc(100vh - 150px);overflow:auto;background:rgba(38,26,28,.94);border:2px solid #7a5c34;border-radius:14px;padding:14px;cursor:default;box-sizing:border-box}#schiff .werft[hidden]{display:none}#schiff .werft h4{margin:10px 0 6px;font-size:13px;color:#e8c478}#schiff .werft h4:first-child{margin-top:0}#schiff .werft .r{display:flex;flex-wrap:wrap;gap:6px}
#schiff .werft .w{padding:0;width:42px;height:42px;overflow:hidden;box-shadow:none;border-radius:8px}#schiff .werft .w canvas{position:static;display:block;width:100%;height:100%}#schiff .werft .w.an{outline:3px solid #ffd86b;outline-offset:-1px;background:#3b2c2c}#schiff .werft .m{padding:6px 9px;font-size:12px;box-shadow:none}
#schiff .werft input{width:100%;box-sizing:border-box;font:700 16px Georgia,serif;background:#1d1519;color:#ffe2a0;border:1px solid #c99a45;border-radius:8px;padding:8px 10px;user-select:text;-webkit-user-select:text}
#schiff .zettel{position:absolute;pointer-events:none;transform:translate(-50%,-130%);background:#e8d3a0;color:#4a2c1c;font-weight:700;font-size:13px;padding:5px 11px;border-radius:6px;box-shadow:0 2px 0 #8a6a3c;white-space:nowrap}#schiff .zettel[hidden]{display:none}
#schiff .vorhang{position:absolute;inset:0;background:#120c12;display:flex;align-items:center;justify-content:center;font-size:19px;color:#e8c478;transition:opacity .5s}#schiff .vorhang.auf{opacity:0;pointer-events:none}
#schiff .gross{position:absolute;left:0;right:0;top:24%;text-align:center;pointer-events:none;opacity:0;transform:translateY(16px);transition:opacity 1.2s,transform 1.6s;text-shadow:0 3px 14px #000}#schiff .gross.da{opacity:1;transform:none}#schiff .gross b{display:block;font-size:clamp(34px,6vw,70px);color:#ffdf90}#schiff .gross span{font-size:clamp(16px,2.2vw,25px)}
#schiff.film .leiste,#schiff.film .stand,#schiff.film .titel{opacity:0;pointer-events:none}
body.schiffauf #tl,body.schiffauf #tr,body.schiffauf #hand,body.schiffauf #tip,body.schiffauf .mood,body.schiffauf #nah,body.schiffauf #help,body.schiffauf .lvarrow,body.schiffauf #kat,body.schiffauf .pop,body.schiffauf #lichtl{visibility:hidden!important}
body.menu #schiff{display:none}`; document.head.appendChild(css);
const mk=(tag,cl,txt,p)=>{ const e=document.createElement(tag); if(cl) e.className=cl; if(txt!==undefined) e.textContent=txt; if(p) p.appendChild(e); return e; };
const ui=mk('div','',undefined,document.body); ui.id='schiff'; ui.hidden=true;
const titel=mk('div','titel',undefined,ui), stand_=mk('div','stand',undefined,ui), werft=mk('div','werft',undefined,ui), zettel=mk('div','zettel','',ui), leiste_=mk('div','leiste',undefined,ui), gross=mk('div','gross',undefined,ui), vor=mk('div','vorhang auf','Das Schiff wird klargemacht …',ui); werft.hidden=true; zettel.hidden=true;
const schleier=v=>vor.classList.toggle('auf',!v);
const knopf=(txt,fn,p)=>{ const b=mk('button','',txt,p||leiste_); b.addEventListener('click',e=>{ e.stopPropagation(); audioInit(); fn(b); }); return b; };
knopf('Zurück an Bord',()=>zu());
const kSchnitt=knopf('Bordwand öffnen',()=>{ schneiden(schnittT>0?false:true); }), kWerft=knopf('Flagge, Segel, Name',()=>{ werft.hidden=!werft.hidden; kWerft.classList.toggle('an',!werft.hidden); vorschau=!werft.hidden; if(vorschau) werftBau(); sfx.pop(); });
const kNacht=knopf('Licht aus',()=>{ $('bNight').click(); nachtWechsel(); }), kFilm=knopf('Ausfahrt',()=>ausfahrt()), kKarte=mk('button','','',leiste_); kKarte.disabled=true;
const raumName=n=>LEVELS[n].title.split(' · ').pop();
const prozent=n=>{ if(fertig(n)) return 100; const l=S.levels[n]; if(!l) return 0; const q=(l.queue||[]).length, i=(l.items||[]).length+(l.mobel||[]).length; return i+q?Math.round(i/(i+q)*100):0; };
function anzeigen(){
  const k=anzahl(), s=S_.stand(); titel.textContent=''; mk('b','',s.name,titel); mk('span','',k>=5?'Alle Räume sind bereit. Leinen los!':k+' von 5 Räumen fertig',titel);
  stand_.textContent=''; RAEUME().slice().reverse().forEach(n=>{ const b=knopf('',()=>{ const o=levelIdx!==n; zu(); if(o) loadLevel(n); },stand_), p=prozent(n); mk('i','',fertig(n)?'🏮':'·',b); const t=mk('span','',raumName(n),b); mk('small','',fertig(n)?'fertig':p?p+' % eingeräumt':'noch leer',t); b.classList.toggle('fertig',fertig(n)); });
  kKarte.textContent='Schatzkarte '+S_.teile()+'/5'; kKarte.title='Gefundene Teile der Schatzkarte'; kFilm.style.display=k>=5?'':'none'; kNacht.textContent=S.night?'Licht an':'Licht aus'; kSchnitt.textContent=schnittT>0?'Bordwand schließen':'Bordwand öffnen'; kSchnitt.classList.toggle('an',schnittT>0); licht();
}
async function nachtWechsel(){ stimmung(); await raeumeHolen(); schleier(false); anzeigen(); }
function schneiden(v){ schnittT=v?30:-30; anzeigen(); if(!muted){ noise(1.2,0.16,'lowpass',500,0,0.4); [0,0.18,0.36,0.55].forEach((d,i)=>tone('triangle',150-i*12,90,0.16,0.12,d)); } }
/* Werft: Zeichen, Tuch, Farbe, Muster, Name */
function werftBau(){
  const s=S_.stand(), neu=()=>{ persist(); S_.neuMalen(); nameNeu(); so.shadow.needsUpdate=true; if(!muted) noise(0.25,0.14,'bandpass',900,0,0.06); anzeigen(); werftBau(); }; const oben=werft.scrollTop; werft.textContent='';
  mk('h4','','Name des Schiffs',werft); const inp=mk('input','',undefined,werft); inp.id='schiffname'; inp.maxLength=22; inp.value=s.name; inp.oninput=()=>{ s.name=inp.value.trim()||'Namenlose'; persist(); nameNeu(); titel.firstChild.textContent=s.name; };
  const reihe=(h,L,key,mal,frei)=>{ mk('h4','',h,werft); const r=mk('div','r',undefined,werft); for(const k in L){ const zu_=frei&&!frei(k), b=mk('button',(mal?'w':'m')+(s[key]===k?' an':''),mal?undefined:L[k],r), nm=Array.isArray(L[k])?L[k][0]:L[k]; b.title=zu_?'Noch verschlossen':nm; if(mal){ const c=mk('canvas','',undefined,b); c.width=c.height=48; const g=c.getContext('2d'); mal(g,k); if(zu_){ g.fillStyle='rgba(20,14,16,.75)'; g.fillRect(0,0,48,48); g.font='22px serif'; g.textAlign='center'; g.fillText('🔒',24,32); } } b.disabled=!!zu_; b.onclick=()=>{ s[key]=k; neu(); }; } };
  const tu=S_.TUCH[s.tuch][1], fa=S_.FARBE[s.farbe][1], sicht=s.farbe==='schwarz'&&s.tuch==='schwarz'?'#8a8490':fa;
  reihe('Zeichen',S_.ZEICHEN,'zeichen',(g,k)=>{ g.fillStyle=tu; g.fillRect(0,0,48,48); S_.zeichen(g,k,24,24,16,sicht,tu); }); reihe('Tuch',S_.TUCH,'tuch',(g,k)=>{ g.fillStyle=S_.TUCH[k][1]; g.fillRect(0,0,48,48); g.fillStyle='rgba(255,255,255,.08)'; for(let i=0;i<4;i++) g.fillRect(i*12,0,6,48); },k=>k!=='gold'||!!s.schatz); reihe('Farbe',S_.FARBE,'farbe',(g,k)=>{ g.fillStyle=S_.FARBE[k][1]; g.fillRect(0,0,48,48); }); reihe('Muster',S_.MUSTER,'muster');
  const r=mk('div','r',undefined,werft); r.style.marginTop='8px'; const b=mk('button','m'+(s.fetzen?' an':''),'Zerfetzte Segel',r); b.onclick=()=>{ s.fetzen=!s.fetzen; neu(); }; werft.scrollTop=oben;
}

/* ---------- Kamera und Eingabe ---------- */
const ray=new T.Raycaster(), boxen=Object.keys(ORT).map(n=>{ const o=ORT[n], x=o.p.map(q=>q[0]), b=new T.Box3(new V3(o.x+Math.min(...x),o.y,-5.2),new V3(o.x+Math.max(...x),o.y+(o.h||2.6),5.2)); b.n=+n; return b; }), zeiger=new Map(); let zug=null, kneif=0;
function raumBei(e){ if(schnitt<0&&!(true)) return 0; ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam); const q=new V3(); let best=null; for(const b of boxen) if((schnitt>10||b.n===15)&&ray.ray.intersectBox(b,q)){ const d=q.distanceTo(ray.ray.origin); if(!best||d<best.d) best={n:b.n,d}; } return best?best.n:0; }
ui.addEventListener('pointerdown',e=>{ if(e.target!==ui||film) return; zeiger.set(e.pointerId,e); ui.setPointerCapture(e.pointerId); zug={x:e.clientX,y:e.clientY,w:0}; kneif=0; audioInit(); });
ui.addEventListener('pointermove',e=>{ if(zeiger.has(e.pointerId)&&zug){ const a=zeiger.get(e.pointerId), dx=e.clientX-a.clientX, dy=e.clientY-a.clientY; zeiger.set(e.pointerId,e); if(zeiger.size>1){ const [p,q]=[...zeiger.values()], d=Math.hypot(p.clientX-q.clientX,p.clientY-q.clientY); if(kneif) zoT=clamp(zoT*d/kneif,0.8,3.6); kneif=d; zug.w=99; return; } zug.w+=Math.abs(dx)+Math.abs(dy); if(zug.w>5){ ui.classList.add('zieht'); zettel.hidden=true; azT-=dx*0.005; elT=clamp(elT+dy*0.003,0.05,0.85); } return; }
  if(e.target!==ui||film||e.pointerType==='touch'){ zettel.hidden=true; return; } const n=raumBei(e); ui.classList.toggle('raum',!!n); zettel.hidden=!n; if(n){ zettel.textContent=raumName(n)+(fertig(n)?' 🏮':''); zettel.style.left=e.clientX+'px'; zettel.style.top=e.clientY+'px'; } });
const los=e=>{ if(!zeiger.has(e.pointerId)) return; zeiger.delete(e.pointerId); ui.classList.remove('zieht'); if(zug&&zug.w<=5&&e.type==='pointerup'){ const n=raumBei(e); if(n){ const o=levelIdx!==n; zu(); if(o) loadLevel(n); } } if(!zeiger.size) zug=null; }; ui.addEventListener('pointerup',los); ui.addEventListener('pointercancel',los);
ui.addEventListener('wheel',e=>{ if(e.target!==ui||film) return; e.preventDefault(); const h=92/zoT*Math.tan(13*Math.PI/180); if(e.deltaY<0&&zoT<3.2){ panX=clamp(panX+(e.clientX/innerWidth*2-1)*h*cam.aspect*0.16,-20,26); panY=clamp(panY-(e.clientY/innerHeight*2-1)*h*0.16,-12,14); } zoT=clamp(zoT*(e.deltaY<0?1.12:1/1.12),0.8,3.6); if(zoT<=1) panX=panY=0; },{passive:false});
// Bei offener Ansicht gehören alle Tasten ihr, der Raum dahinter bleibt still
function tasten(e){
  if(e.target&&e.target.tagName==='INPUT'){ if(e.key==='Escape'||e.key==='Enter') e.target.blur(); return; } if(e.ctrlKey||e.metaKey) return;
  if(e.key==='Escape'||e.code==='KeyV'){ if(film) filmEnde(); else if(!e.repeat) zu(); } else if(e.code==='KeyQ'||e.code==='ArrowLeft') azT-=0.22; else if(e.code==='KeyE'||e.code==='ArrowRight') azT+=0.22; else if(e.code==='KeyN'&&!e.repeat){ $('bNight').click(); nachtWechsel(); }
}
const _gate=window.HSM_KEYGATE; window.HSM_KEYGATE=e=>{ if(offen&&!document.body.classList.contains('menu')){ tasten(e); return true; } return _gate?_gate(e):false; };
addEventListener('keydown',e=>{ if(offen||document.body.classList.contains('menu')) return;
  if(e.code==='KeyV'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!(e.target&&e.target.tagName==='INPUT')&&imSchiff()&&!dragging&&!petDrag){ e.preventDefault(); auf(); } },true);

/* ---------- Auf, zu, jede Runde ---------- */
async function auf(o){
  if(offen||laedt||!loaded||!imSchiff()) return; o=o||{}; audioInit(); cancelDrag&&dragging&&cancelDrag(); if(window.HSM_KATALOG&&HSM_KATALOG.offen) HSM_KATALOG.zu(); if(window.HSM_LICHT&&HSM_LICHT.wahlZu) HSM_LICHT.wahlZu();
  ui.hidden=false; document.body.classList.add('schiffauf'); schleier(true); kS.classList.remove('neu'); await pause(40);
  if(!bereit){ bauWelt(); bauSchiff(); bereit=true; } himN=null; stimmung(); offen=true; vorschau=false; werft.hidden=true; kWerft.classList.remove('an'); schnitt=schnittT=-30; az=1.0; azT=0.32; el=0.08; elT=0.14; zo=zoT=1; panX=panY=0; await raeumeHolen(); S_.neuMalen(); nameNeu();
  segelListe.forEach(s=>s.k=gesetzt(s.n)?1:0); anzeigen(); schleier(false); if(!muted){ noise(1.6,0.12,'lowpass',500,0,0.6); tone('triangle',98,82,1.4,0.1); }
  if(S_.stand().schatz&&!(S.stickers&&S.stickers.schatz)) schatz();   // Truhe geöffnet und mitten im Goldregen gegangen
  if(o.film) ausfahrt(); else setTimeout(()=>{ if(offen&&!film&&schnittT<0) schneiden(true); },1300);
}
function zu(){ if(!offen) return; if(film) filmEnde(); offen=false; ui.hidden=true; document.body.classList.remove('schiffauf'); sfx.pop(); zeiger.clear(); zug=null; }
function bildEinst(){ const a=innerWidth/innerHeight, d=(film?film.d:1)*Math.max(92,150/a)/zo; cam.aspect=a; const q=clamp((zo-1)/0.6,0,1), zy=film?film.y:zielY+panY*q, x0=2.5+(film?0:panX*q)*Math.cos(az), z0=-(film?0:panX*q)*Math.sin(az); cam.position.set(x0+Math.sin(az)*Math.cos(el)*d,zy+Math.sin(el)*d,z0+Math.cos(az)*Math.cos(el)*d); cam.lookAt(x0,zy,z0); cam.updateProjectionMatrix(); }
let letzte=0;
function runde(){
  const jetzt=performance.now(), dt=Math.min(0.05,(jetzt-letzte)/1000); letzte=jetzt; t+=dt; if(film) filmTakt(dt);
  az+=(azT-az)*(1-Math.exp(-dt*(film?1.1:5))); el+=(elT-el)*(1-Math.exp(-dt*(film?1.1:5))); zo+=(zoT-zo)*(1-Math.exp(-dt*7)); bildEinst();
  const auslauf=anzahl()>=5||film; fahrt+=((film?film.v:auslauf?0.55:0)-fahrt)*Math.min(1,dt*0.7); const w=S_.wiege(t); schiff.rotation.set(w*0.018,0,Math.sin(t*0.5)*0.008*(S_.schaukeln.an?1:0)); schiff.position.y=w*0.12;
  schnitt+=clamp(schnittT-schnitt,-dt*26,dt*26); klapp.normal.set(1,0,0).applyQuaternion(schiff.quaternion); klapp.constant=-schnitt*0.6; nahG.visible=schnitt<28.5;
  let satz=false; for(const s of segelListe){ const z=film?(film.satz>s.n+s.v?1:0):gesetzt(s.n)?1:0; if(Math.abs(z-s.k)>0.001){ s.k+=clamp(z-s.k,-dt*1.1,dt*1.1); satz=true; } const q=0.02+0.98*glatt(s.k), auf_=s.k>0.02; s.m.visible=auf_; if(s.roll) s.roll.visible=s.k<0.9; if(!s.m.userData.tuch) s.m.scale.set(1,q,1); else s.m.scale.set(1,1,1); if(auf_) s.m.userData.weht(t+s.n,(0.35+fahrt*0.75)*q); }
  if(satz) so.shadow.needsUpdate=true; for(const f of fahnen) f.userData.weht(t);
  wasser.userData.tex.offset.x+=dt*(0.012+fahrt*0.09); wasser.userData.tex.offset.y=Math.sin(t*0.3)*0.02; wasser.userData.ringe.forEach((r,i)=>{ r.scale.set(1+Math.sin(t*1.3+i)*0.006,1,1+Math.sin(t*1.1+i*2)*0.02); r.material.opacity=(i?0.24:0.62)+0.1*Math.sin(t*1.7+i); });
  for(const g of gischt){ g.l+=dt*0.9; if(g.l>1.3){ g.l=0; g.a=Math.random(); g.b=Math.random(); } const u=g.l/1.3, e=fahrt>0.08; g.m.visible=e; if(e){ const x=17.9-u*(5+g.a*9)*(0.5+fahrt*0.5); g.m.position.set(x,-1.4+Math.sin(u*Math.PI)*(0.6+g.b*1.6)*Math.min(1,fahrt*1.6),g.s*(brei(LINIE[1][1],x)+0.35+u*(0.6+g.a*2))); g.m.material.opacity=1-u; g.m.scale.setScalar(0.6+u); g.m.material.color.setHex(S.night?0xa8ffd8:0xfff8ee); } }
  for(const l of lampen) l.l.intensity=l.an*(1+0.05*Math.sin(t*6+l.n)); goldTakt(dt);
}
const _render=renderer.render.bind(renderer);
renderer.render=function(a,b){ if(offen&&a===scene&&!laedt){ runde(); renderer.localClippingEnabled=true; _render(sz,cam); renderer.localClippingEnabled=false; } else if(!laedt||a!==scene) _render(a,b); };
{ const u=updatePet, v=updateVac; updatePet=(a,dt)=>{ if(!offen) u(a,dt); }; updateVac=(a,dt)=>{ if(!offen) v(a,dt); }; }   // Tiere warten

/* ---------- Ausfahrt: großes Finale ---------- */
const goldT=[]; function goldregen(n,x,y,z){ for(let i=0;i<n;i++){ const m=new T.Mesh(new T.CylinderGeometry(0.2,0.2,0.06,8),new T.MeshBasicMaterial({color:[0xffd76a,0xe8a83c,0xfff0b0][i%3]})); m.position.set(x,y,z); sz.add(m); goldT.push({m,v:new V3((Math.random()-0.5)*16,8+Math.random()*13,(Math.random()-0.5)*16),l:2.6}); } }
function goldTakt(dt){ for(let i=goldT.length-1;i>=0;i--){ const g=goldT[i]; g.l-=dt; g.v.y-=dt*13; g.m.position.addScaledVector(g.v,dt); g.m.rotation.x+=dt*9; g.m.rotation.z+=dt*5; if(g.l<=0||g.m.position.y<-1.5){ sz.remove(g.m); g.m.geometry.dispose(); g.m.material.dispose(); goldT.splice(i,1); } } }
// eigene kleine Seemannsmelodie im Dreivierteltakt: [Ton, Schläge]
const LIED=[[293.7,1],[349.2,1],[440,1],[440,1.5],[392,.5],[349.2,1],[392,1],[349.2,1],[329.6,1],[293.7,2],[293.7,1],[349.2,1],[440,1],[523.3,1],[587.3,1.5],[523.3,.5],[440,1],[523.3,1],[440,1],[392,1],[440,3],[587.3,1],[523.3,1],[440,1],[466.2,1.5],[440,.5],[392,1],[349.2,1],[440,1],[329.6,1],[293.7,3]];
function lied(){ if(muted||!AC) return; let d=0.3; const q=0.36; LIED.forEach(([f,l])=>{ tone('triangle',f,null,l*q*1.25,0.12,d); tone('sine',f*2,null,l*q,0.025,d); d+=l*q; }); for(let i=0;i*3*q<d-0.3;i++){ const b=[146.8,146.8,130.8,146.8,174.6,130.8,146.8,174.6,130.8,110,146.8,146.8][i%12]; tone('triangle',b,null,0.7,0.14,0.3+i*3*q); [1,2].forEach(k=>[b*2,b*3].forEach(f=>tone('sine',f,null,0.3,0.04,0.3+(i*3+k)*q))); } }
function ausfahrt(){
  if(film) return; vorschau=false; werft.hidden=true; kWerft.classList.remove('an'); ui.classList.add('film'); zettel.hidden=true; film={t:0,satz:0,v:0,d:0.62,y:8,an:0}; schnittT=-30; schnitt=Math.min(schnitt,0); az=1.5; azT=1.35; el=0.06; elT=0.08; zoT=1; segelListe.forEach(s=>s.k=0); lied();
}
const tuchKlang=()=>{ if(!muted){ noise(0.7,0.2,'bandpass',520,0,0.12); noise(0.2,0.16,'lowpass',300,0.45); } };
function filmTakt(dt){
  const f=film; f.t+=dt; const u=f.t; f.d=lerp(0.62,1.02,glatt((u-2)/6)); f.y=lerp(8,12,glatt((u-2)/5)); f.satz=u<2?0:1+(u-2)*0.95; f.v=u<5?0:Math.min(1,(u-5)*0.3);
  const st=[[2,()=>{ azT=0.75; elT=0.13; tuchKlang(); }],[3,tuchKlang],[4,tuchKlang],[5,()=>{ tuchKlang(); azT=0.1; if(!muted) noise(3,0.16,'lowpass',420,0,1); }],[7.5,()=>{ schnittT=30; azT=0.35; elT=0.14; if(!muted) noise(1.1,0.14,'lowpass',500,0,0.4); }],[8.6,()=>{ gross.textContent=''; mk('b','','»'+S_.stand().name+'«',gross); mk('span','','sticht in See',gross); gross.classList.add('da'); goldregen(60,-6,18,2); goldregen(60,10,18,2); if(!muted) [784,988,1175,1568].forEach((q,i)=>tone('triangle',q,null,0.6,0.1,i*0.1)); }],[13.2,()=>gross.classList.remove('da')],[14.6,filmEnde]];
  while(film&&f.an<st.length&&u>=st[f.an][0]){ const q=st[f.an++][1]; q(); }
}
function filmEnde(){ film=null; ui.classList.remove('film'); gross.classList.remove('da'); schnittT=30; azT=0.32; elT=0.14; segelListe.forEach(s=>s.k=1); so.shadow.needsUpdate=true; S_.stand().fahrt=1; persist(); award('schiff'); anzeigen(); }
STICKERS.push(['schiff','🏴‍☠️','Leinen los!','Alle fünf Räume des Piratenschiffs einrichten'],['schatz','💰','Schatzfinder','Die Schatzkarte vollenden und die große Truhe öffnen']);

/* ---------- Knopf und Auslöser ---------- */
const kS=document.createElement('button'); kS.id='bSchiff'; kS.innerHTML=HSM_PAPIER.icon('schiff'); kS.title='Das ganze Schiff (V)'; kS.addEventListener('click',e=>{ e.stopPropagation(); auf(); }); $('tlhead').insertBefore(kS,($('bKat')||$('bSave')).nextSibling);
const kZeigen=()=>{ kS.style.display=imSchiff()?'':'none'; };
let warFertig=-1, warte=0;
{ const l=loadLevel; loadLevel=function(n){ if(offen&&!laedt) zu(); l(n); kZeigen(); if(!laedt) warFertig=imSchiff()?anzahl():-1; }; }
setInterval(()=>{ if(!loaded||laedt||offen||document.body.classList.contains('menu')) return; kZeigen(); if(!imSchiff()) return; const k=anzahl(); if(warFertig>=0&&k>warFertig){ kS.classList.remove('neu'); void kS.offsetWidth; kS.classList.add('neu'); warFertig=k; if(k>=5) warte=6; } if(k>=5&&!S_.stand().fahrt&&(warte=(warte||4)-1)<=0&&!dragging&&!petDrag) auf({film:true}); },1000);
kZeigen();
function schatz(){ award('schatz'); setTimeout(()=>{ const el=document.createElement('div'); el.className='panel toast'; el.textContent='Schatzgold für Flagge und Segel ist jetzt in der Werft'; document.body.appendChild(el); setTimeout(()=>el.remove(),4500); },3200); }
return {auf,zu,ausfahrt,schatz,anzahl,ORT,MASTEN,KISTE,get offen(){ return offen; },_:{sz,cam,klapp,segelListe,set az(v){ az=azT=v; },set el(v){ el=elT=v; },set zo(v){ zo=zoT=v; },set schnitt(v){ schnitt=schnittT=v; },get film(){ return film; }}};
})();
