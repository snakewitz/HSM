'use strict';
/* =========================================================
   Lichter zum Selbstaufstellen (Modelle: lichtmodelle.js).
   - Lichter-Kiste je Raum: Klick öffnet die Auswahl, beliebig viele, zählt nicht zum Fortschritt.
   - Lichter sind Dinge wie alle anderen (Einrasten, R, F, wandern mit Möbeln mit), dazu Wand- und Hängelichter.
   - Klick auf ein Licht öffnet die Mini-Leiste; nochmal klicken schaltet es an/aus, Mausrad dimmt.
   - Gespeichert in S.levels[n].licht / .lk, getrennt von Fortschritt und Kisten.
   Das Tutorial (Level 10) bleibt ohne Lichter.
   ========================================================= */
(()=>{
const RX=Math.PI/2, BY={}, V3=T.Vector3, $id=id=>document.getElementById(id);
const FARBEN=[null,0xffc98a,0xfff4e2,0xffa030,0xff5a48,0xff78c0,0xa87cff,0x5a9cff,0x5ae6e0,0x86f07a];
const FNAME=['Eigene Farbe','Warmweiß','Weiß','Bernstein','Rot','Rosa','Violett','Blau','Türkis','Grün'];
const EFF=[['Ruhig','—'],['Kerzenflackern','🕯️'],['Sanftes Atmen','∿'],['Funkeln','✦'],['Farbspiel','🌈']];
const aktiv=()=>!istTut();
const neu=m=>({on:1,b:8,f:0,fx:m.fx||0,re:1,fo:m.beam?1:0,au:0,ho:1});

/* ---------- Bauhelfer für die Modelle ---------- */
function helfer(rig,par){
  const mk=(geom,x,y,z,o)=>{
    o=o||{}; const a=o.a===undefined?1:o.a;
    const m=new T.Mesh(geom,new T.MeshStandardMaterial({color:0xffffff,roughness:0.55,emissive:0,transparent:a<1,opacity:a,depthWrite:a>=0.6,side:o.open||o.dbl?T.DoubleSide:T.FrontSide}));
    m.position.set(x||0,y||0,z||0); if(o.r) m.rotation.set(...o.r); if(o.flat) m.rotation.x=RX; if(o.s) m.scale.set(...o.s);
    m.userData.glow={k:o.k===undefined?0.3:o.k,c:o.c||0,dim:o.dim||1,hue:o.hue||0,m:1,ph:rig.G.length*2.399};
    par.add(m); rig.G.push(m); return m;
  };
  const H={
    sp:(r,x,y,z,o)=>mk(new T.SphereGeometry(r,r>0.08?16:8,r>0.08?12:6),x,y,z,o),
    cy:(a,b,h,x,y,z,o)=>mk(new T.CylinderGeometry(a,b,h,o&&o.seg||14,1,!!(o&&o.open)),x,y,z,o),
    bx:(w,h,d,x,y,z,o)=>mk(new T.BoxGeometry(w,h,d),x,y,z,o),
    cone:(r,h,x,y,z,o)=>mk(new T.ConeGeometry(r,h,o&&o.seg||8),x,y,z,o),
    oct:(r,x,y,z,o)=>mk(new T.OctahedronGeometry(r),x,y,z,o),
    tor:(R,t,x,y,z,o)=>mk(new T.TorusGeometry(R,t,6,20,o&&o.arc||TAU),x,y,z,o),
    geo:(g,x,y,z,o)=>mk(g,x,y,z,o),
    stick(a,b,r,o){ const d=new V3(b[0]-a[0],b[1]-a[1],b[2]-a[2]), l=d.length(), m=mk(new T.CylinderGeometry(r,r,l,6),(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,o); m.quaternion.setFromUnitVectors(new V3(0,1,0),d.normalize()); return m; },
    src(x,y,z,s){ const q={p:new V3(x,y,z),par,s:s||1}; rig.S.push(q); return q; },
    flame(m){ rig.F.push({m,s:m.scale.clone(),y:m.position.y,ph:rig.F.length*1.7}); return m; },
    tint(m){ rig.B.push(m); return m; },
    last:()=>rig.G[rig.G.length-1],
    an:f=>{ rig.A.push(f); },
    top:y=>{ rig.top=y; },
    on:g=>helfer(rig,g)
  };
  return H;
}
// feste Teile je Gruppe zu einem Netz zusammenfassen (eine Lampe = wenige Zeichenaufrufe)
function packen(g,rig){
  const grp=[g]; g.traverse(o=>{ if(o.isGroup&&o!==g) grp.push(o); });
  for(const p of grp){
    const by=new Map(), rand=[];
    for(const m of p.children.slice()){
      if(!m.isMesh||m.userData.glow||rig.B.includes(m)) continue; const M=m.material; if(M.transparent||M.map||M.emissive.getHex()) continue;
      const k=[M.metalness,M.roughness,M.flatShading,M.side].join(); m.updateMatrix(); if(!by.has(k)) by.set(k,{M,l:[]}); by.get(k).l.push(m);
    }
    for(const {M,l} of by.values()){
      if(l.length<2) continue; const pos=[], nor=[], col=[]; const n3=new T.Matrix3(), v=new V3();
      for(const m of l){
        const q=m.geometry.index?m.geometry.toNonIndexed():m.geometry, P=q.attributes.position, N=q.attributes.normal, c=m.material.color; n3.getNormalMatrix(m.matrix);
        for(let i=0;i<P.count;i++){ v.fromBufferAttribute(P,i).applyMatrix4(m.matrix); pos.push(v.x,v.y,v.z); v.fromBufferAttribute(N,i).applyMatrix3(n3).normalize(); nor.push(v.x,v.y,v.z); col.push(c.r,c.g,c.b); }
        for(const o of m.children) if(o.material===OUT_MAT){ o.updateMatrix(); const mm=new T.Matrix4().multiplyMatrices(m.matrix,o.matrix); for(let i=0;i<P.count;i++){ v.fromBufferAttribute(P,i).applyMatrix4(mm); rand.push(v.x,v.y,v.z); } }
        p.remove(m); m.geometry.dispose(); m.material.dispose();
      }
      const b=new T.BufferGeometry(); b.setAttribute('position',new T.Float32BufferAttribute(pos,3)); b.setAttribute('normal',new T.Float32BufferAttribute(nor,3)); b.setAttribute('color',new T.Float32BufferAttribute(col,3));
      const m=new T.Mesh(b,mat(0xffffff,{vertexColors:true,metalness:M.metalness,roughness:M.roughness,flatShading:M.flatShading,side:M.side})); m.castShadow=m.receiveShadow=true; p.add(m);
    }
    if(rand.length){ const b=new T.BufferGeometry(); b.setAttribute('position',new T.Float32BufferAttribute(rand,3)); const m=new T.Mesh(b,OUT_MAT); m.layers.set(1); p.add(m); }
  }
}
function bau(g,m,i){ const rig={m,G:[],F:[],B:[],A:[],S:[],top:m.h}; g.userData.rig=rig; m.draw(g,m.v[i],helfer(rig,g)); packen(g,rig); if(!rig.S.length) rig.S.push({p:new V3(0,m.h*0.6,0),par:g,s:1}); }
for(const m of HSM_LICHTMODELLE){
  BY[m.key]=m;
  ITEMDEF[m.key]={name:m.name,r:m.r,h:m.h,wall:m.mount==='w',decke:m.mount==='d',boden:m.mount==='b',licht:true,build:g=>bau(g,m,0)};
  VARIANTS[m.key]=m.v.map((_,i)=>({build:g=>bau(g,m,i)}));
}
const istLicht=it=>!!(it&&it.def&&it.def.licht), istKiste=it=>!!(it&&it.def&&it.def.lichtkiste), eigen=it=>istLicht(it)||istKiste(it);

/* ---------- Lichter-Kisten: je Raum ein eigenes Behältnis ---------- */
const KNAME=['Sternenkarton','Neon-Kühlbox','Sticker-Koffer','Muschelkorb','Entdecker-Kiste','Schmuckschatulle','Lichterfass','Königstruhe','Glutkasten','Mondtruhe'];
const KC=[[[0xc99a6a,0x8a74c4],[0xb8a0dc,0xf2c14e],[0x8ac8b0,0xf07ab0]],[[0xd8323c,0xf4f4f4],[0x3fb8b0,0xfff0c8],[0xf2cf4e,0xd8323c]],[[0x3a3550,0xf07ab0],[0x4db8a8,0xf2f2f7],[0xf29a4a,0x3a3550]],
  [[0xd8b890,0x6cc8c8],[0xc8a070,0x9ab88a],[0xe8dcc8,0xb4a0d8]],[[0x8a5a34,0x6ab25a],[0x6a4a2a,0xf2cf4e],[0xa8743a,0x5aa8e0]],[[0x5a2a3a,0xd9a84a],[0x3a56a8,0xc8d0dc],[0x2f6a4a,0xd9a84a]],
  [[0x7a5030,0x3a3a42],[0x5a3a22,0xb87a4a],[0x9a7a50,0x34507a]],[[0xa81f33,0xe8b83a],[0x2f4fa0,0xe8b83a],[0x6a3a8a,0xc8d0dc]],[[0x4a4e58,0xb84a2a],[0x3a3a42,0xa87a3a],[0x6a4a30,0x6a707c]],[[0x2e2e6a,0xd9b44a],[0x5a3a8a,0xc8d0dc],[0x2a6a6a,0xd9b44a]]];
const KLICHT=[0xffd86b,0xff6a8a,0xff8ae0,0x8af0e8,0xc8ff7a,0xffb0c8,0xffb458,0xffd070,0xff7a3a,0xb08aff];
/* Neue Räume tragen ihre Kiste vor lichter.js ein:
   (window.HSM_LICHTKISTE=window.HSM_LICHTKISTE||{})[11]={name,farben:[[Haupt,Detail],…],licht:0x…,rund:true|false,zier(g,c,h,z,Stern,Deckel){…}} */
const EXTRA=window.HSM_LICHTKISTE||{};
for(const n in EXTRA){ KNAME[n]=EXTRA[n].name; KC[n]=EXTRA[n].farben; KLICHT[n]=EXTRA[n].licht; }
function kisteBau(g,n,c,h){
  const rund=EXTRA[n]?!!EXTRA[n].rund:n===5||n===7||n===9, W=0.8,H=0.36,D=0.5; let L;
  if(n===6){ // liegendes Fass
    add(g,new T.CylinderGeometry(0.27,0.27,W,14,1,false,0,TAU),c[0],0,0.29,0,{r:[0,0,RX],s:[1,1,0.95]}); [-0.32,0,0.32].forEach(x=>add(g,new T.TorusGeometry(0.275,0.022,6,18),c[1],x,0.29,0,{r:[0,RX,0],out:0.01})); [-0.25,0.25].forEach(x=>bx(g,0.1,0.1,0.5,c[1],x,0.05,0));
    L=new T.Group(); L.position.set(0,0.5,-0.14); g.add(L); bx(L,0.52,0.05,0.3,c[0],0,0.02,0.14,{out:0.03}); bx(L,0.06,0.03,0.05,c[1],0,0.05,0.27,{out:0.01}); h.bx(0.46,0.03,0.24,0,0.5,0,{k:0.5});
  } else {
    if(n===3) for(let i=0;i<4;i++) bx(g,W-(i%2)*0.03,0.085,D-(i%2)*0.03,i%2?c[1]:c[0],0,0.05+i*0.09,0,{out:0.02}); else bx(g,W,H,D,c[0],0,H/2,0);
    L=new T.Group(); L.position.set(0,H,-D/2); g.add(L);
    if(rund){ add(L,new T.CylinderGeometry(D/2,D/2,W,16,1,false,0,Math.PI),c[0],0,0.01,D/2,{r:[0,0,RX]}); [-0.3,0,0.3].forEach(x=>add(L,new T.TorusGeometry(D/2+0.01,0.022,5,14,Math.PI),c[1],x,0.01,D/2,{r:[0,RX,0],out:0.01})); }
    else bx(L,W+0.04,0.07,D+0.04,n===3?c[0]:c[1],0,0.04,D/2);
    h.bx(W-0.1,0.03,D-0.1,0,H-0.012,0,{k:0.5});
  }
  const z=D/2+0.012;
  const S=(x,y,s,o)=>h.oct(s,x,y,z,Object.assign({k:0.4,s:[1,1,0.3]},o||{}));
  if(EXTRA[n]){ if(EXTRA[n].zier) EXTRA[n].zier(g,c,h,z,S,L); }
  else if(n===0){ [[-0.28,0.12,0.045],[-0.1,0.24,0.03],[0.08,0.1,0.035],[0.26,0.23,0.05],[0.3,0.07,0.025]].forEach(q=>S(...q)); }
  else if(n===1){ bx(g,W+0.01,0.07,D+0.01,c[1],0,0.2,0,{out:0}); h.bx(0.4,0.03,0.02,0,0.29,z,{k:0.4}); h.bx(0.26,0.03,0.02,0,0.1,z,{k:0.4,c:0x6ae8ff}); tor2(L,0.12,0.02,0xc8d0dc,0,0.1,D/2); }
  else if(n===2){ [[-0.26,0.22,0xffe27a],[0.02,0.12,0x6ae8ff],[0.25,0.24,0x8aff9a]].forEach((q,i)=>h.cy(0.05,0.05,0.015,q[0],q[1],z,{k:0.3,c:q[2],r:[RX,0,0],seg:i===1?4:12})); stick(L,[-0.12,0.08,D],[0.12,0.08,D],0.022,0xc8d0dc); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>bx(g,0.08,0.08,0.02,0xc8d0dc,p[0]*0.36,H/2+p[1]*0.13,z,{out:0})); }
  else if(n===3){ [-0.2,0,0.2].forEach((x,i)=>h.sp(0.055,x,0.2+(i%2)*0.05,z,{k:0.5,s:[1,0.85,0.4]})); }
  else if(n===4){ [-0.34,0.34].forEach(x=>bx(g,0.05,H+0.01,D+0.02,0x5a3a22,x,H/2,0,{out:0.01})); sp(g,0.09,c[1],0.2,0.2,z,{s:[1.3,0.6,0.3],r:[0,0,0.6],out:0.01}); h.sp(0.03,-0.15,0.22,z+0.01,{k:0.6}); h.sp(0.02,-0.03,0.12,z+0.01,{k:0.6}); h.sp(0.024,0.05,0.26,z+0.01,{k:0.6}); }
  else if(n===5){ h.sp(0.05,0,0.27,z,{k:0.35,s:[1,1.2,0.5]}); [-0.25,0.25].forEach(x=>add(g,new T.TorusGeometry(0.06,0.014,5,12),c[1],x,0.17,z,{out:0.01})); [[-0.34,0.22],[0.34,0.22],[-0.34,-0.22],[0.34,-0.22]].forEach(p=>sp(g,0.05,c[1],p[0],0.03,p[1],{out:0.02})); }
  else if(n===6){ h.sp(0.045,0,0.29,0.27,{k:0.5}); }
  else if(n===7){ bx(g,W+0.01,0.05,D+0.01,c[1],0,0.03,0,{out:0}); bx(g,W+0.01,0.05,D+0.01,c[1],0,H-0.04,0,{out:0}); [0xe0364a,0x3a7ae0,0x3ab86a].forEach((k,i)=>S((i-1)*0.22,0.18,0.05,{c:k,k:0.25})); }
  else if(n===8){ for(let i=0;i<5;i++) h.bx(0.07,0.16,0.02,(i-2)*0.13,0.17,z-0.005,{k:0.3,dim:0.7+(i%2)*0.3}); [-0.36,0.36].forEach(x=>[0.06,0.3].forEach(y=>sp(g,0.025,c[1],x,y,z,{out:0}))); }
  else { h.tor(0.09,0.026,0,0.19,z,{k:0.4,arc:4.2,r:[0,0,1.0]}); S(0.2,0.25,0.028); S(-0.22,0.12,0.024); S(0.27,0.1,0.02); }
  h.src(0,0.45,0.1,0.8); const rig=g.userData.rig; rig.auf=0; h.an((t,dt)=>{ const z_=rig.offen?1:0; rig.auf+=(z_-rig.auf)*Math.min(1,dt*(z_?9:7)); L.rotation.x=-rig.auf*1.75+(rig.offen?Math.sin(t*1.6)*0.02:0); });
}
const tor2=(g,R,t,c,x,y,z)=>add(g,new T.TorusGeometry(R,t,6,14,Math.PI),c,x,y,z,{out:0.01});
for(const n of alleRaeume()){ if(!KNAME[n]) continue;
  const m={key:'lk_'+n,name:KNAME[n],mount:'k',c:KLICHT[n],i:0.45,R:3,r:0.42,h:0.62,v:KC[n],draw:(g,c,h)=>kisteBau(g,n,c,h)};
  BY[m.key]=m; ITEMDEF[m.key]={name:'Lichter-Kiste',r:0.42,h:0.62,rueckzug:true,low:true,lichtkiste:true,build:g=>bau(g,m,0)}; VARIANTS[m.key]=KC[n].map((_,i)=>({build:g=>bau(g,m,i)}));
}
const kiste=()=>items.find(istKiste)||null;

/* ---------- Texturen: Schein, Muster ---------- */
const canv=(n,f)=>{ const c=document.createElement('canvas'); c.width=c.height=n; f(c.getContext('2d'),n); return new T.CanvasTexture(c); };
const weich=canv(128,(g,n)=>{ const r=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2); r.addColorStop(0,'rgba(255,255,255,1)'); r.addColorStop(0.18,'rgba(255,255,255,.55)'); r.addColorStop(0.45,'rgba(255,255,255,.17)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.fillRect(0,0,n,n); });
const fleck=canv(128,(g,n)=>{ const r=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2); r.addColorStop(0,'rgba(255,255,255,.95)'); r.addColorStop(0.5,'rgba(255,255,255,.45)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.fillRect(0,0,n,n); });
const zuf=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const MUSTER={
  1(g,n,q){ for(let i=0;i<64;i++){ const a=q()*TAU, r=Math.sqrt(q())*n*0.47, s=(q()*q()*0.03+0.008)*n; stern(g,n/2+Math.cos(a)*r,n/2+Math.sin(a)*r,s,5,q()*6,0.45); g.fill(); } },
  2(g,n){ for(let k=1;k<9;k++) for(let i=0;i<k*7;i++){ const a=i/(k*7)*TAU+k*0.4, r=k*n*0.055; g.save(); g.translate(n/2+Math.cos(a)*r,n/2+Math.sin(a)*r); g.rotate(a); g.globalAlpha=0.5+((i*7+k*3)%5)*0.1; const s=n*(0.009+k*0.0016); g.fillRect(-s,-s*0.75,s*2,s*1.5); g.restore(); } },
  3(g,n,q){ g.lineWidth=n*0.012; g.lineJoin='round'; const P=[]; for(let i=0;i<70;i++) P.push([q()*n,q()*n]); // Wasser: Zellränder
    const id=g.getImageData(0,0,n,n), d=id.data; for(let y=0;y<n;y++) for(let x=0;x<n;x++){ let a=1e9,b=1e9; for(const p of P){ const v=Math.hypot(p[0]-x,p[1]-y); if(v<a){ b=a; a=v; } else if(v<b) b=v; } const k=Math.max(0,1-(b-a)/(n*0.03)), i=(y*n+x)*4; d[i]=d[i+1]=d[i+2]=255; d[i+3]=k*k*235+18; } g.putImageData(id,0,0); },
  4(g,n){ g.lineWidth=n*0.03; for(let i=0;i<16;i++){ const a=i/16*TAU; g.globalAlpha=0.8; for(let k=1;k<5;k++){ g.save(); g.translate(n/2+Math.cos(a)*n*0.1*k,n/2+Math.sin(a)*n*0.1*k); g.rotate(a+Math.PI/4); const s=n*0.012*(k+0.6); g.fillRect(-s,-s,s*2,s*2); g.restore(); } } },
  5(g,n){ for(let i=0;i<14;i++){ const a=i/14*TAU, w=i%2?0.07:0.12, r=n*(i%2?0.36:0.48); g.globalAlpha=0.6; g.beginPath(); g.moveTo(n/2+Math.cos(a)*n*0.06,n/2+Math.sin(a)*n*0.06); g.lineTo(n/2+Math.cos(a-w)*r,n/2+Math.sin(a-w)*r); g.lineTo(n/2+Math.cos(a+w)*r,n/2+Math.sin(a+w)*r); g.fill(); } },
  6(g,n,q){ g.fillRect(0,0,n,n); g.globalCompositeOperation='destination-out'; for(let i=0;i<34;i++){ g.save(); g.translate(q()*n,q()*n); g.rotate(q()*6); g.beginPath(); g.ellipse(0,0,n*0.075,n*0.022,0,0,TAU); g.fill(); g.restore(); } g.globalCompositeOperation='source-over'; },
  7(g,n){ const C=['#ff4a5a','#4a8aff','#ffd24a','#4ad07a','#b85ae0','#ff8a3a']; for(let i=0;i<6;i++) for(let k=0;k<3;k++){ g.fillStyle=C[(i+k*2)%6]; g.globalAlpha=0.95; g.beginPath(); g.arc(n/2,n/2,n*(0.17+k*0.155),i/6*TAU+0.04,(i+1)/6*TAU-0.04); g.arc(n/2,n/2,n*(0.045+k*0.155),(i+1)/6*TAU-0.06,i/6*TAU+0.06,true); g.fill(); } }
};
function stern(g,x,y,r,z,a,in_){ g.beginPath(); for(let i=0;i<z*2;i++){ const R=i%2?r*in_:r, b=a+i*Math.PI/z; g.lineTo(x+Math.cos(b)*R,y+Math.sin(b)*R); } g.closePath(); }
const mTex={};
const musterTex=p=>mTex[p]||(mTex[p]=canv(p===3?128:256,(g,n)=>{ g.fillStyle=g.strokeStyle='#fff'; MUSTER[p](g,n,zuf(7+p)); g.globalAlpha=1; g.globalCompositeOperation='destination-in'; const r=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2); r.addColorStop(0,'rgba(0,0,0,1)'); r.addColorStop(0.55,'rgba(0,0,0,.75)'); r.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=r; g.fillRect(0,0,n,n); }));

/* ---------- Raumumriss: Lichtflecken enden sauber an Boden- und Wandkante ---------- */
let umr=null, umrKey=null;
function umriss(){
  if(umrKey===walls[0]&&umr) return umr; umrKey=walls[0];
  if(ROOM.poly&&ROOM.poly.length) return umr=ROOM.poly.map(p=>[p[0],p[1]]);
  const seg=walls.filter(w=>w.geo).map(w=>{ const G=w.geo; return [[G.o.x+G.t.x*G.a,G.o.z+G.t.z*G.a],[G.o.x+G.t.x*G.b,G.o.z+G.t.z*G.b]]; }), rect=[[ROOM.x0,ROOM.z0],[ROOM.x1,ROOM.z0],[ROOM.x1,ROOM.z1],[ROOM.x0,ROOM.z1]];
  if(seg.length<3) return umr=rect;
  const out=[seg[0][0]]; let end=seg[0][1]; seg.splice(0,1);
  while(seg.length){ let b=null; seg.forEach((s,i)=>[0,1].forEach(k=>{ const d=Math.hypot(s[k][0]-end[0],s[k][1]-end[1]); if(!b||d<b.d) b={d,i,k}; })); if(b.d>0.6) return umr=rect; out.push(end); const s=seg.splice(b.i,1)[0]; end=s[1-b.k]; }
  return umr=out;
}
// Vieleck auf einen Kreis zuschneiden (Sutherland-Hodgman, Kreis ist das konvexe Fenster)
function kreisSchnitt(pol,cx,cy_,r){
  let P=pol; const N=30;
  for(let i=0;i<N&&P.length;i++){
    const a=i/N*TAU, b=(i+1)/N*TAU, ax=cx+Math.cos(a)*r, ay=cy_+Math.sin(a)*r, ex=Math.cos(b)*r-Math.cos(a)*r, ey=Math.sin(b)*r-Math.sin(a)*r;
    const s=p=>ex*(p[1]-ay)-ey*(p[0]-ax), Q=[];
    P.forEach((p,k)=>{ const q=P[(k+1)%P.length], sp_=s(p), sq=s(q); if(sp_>=0) Q.push(p); if((sp_>=0)!==(sq>=0)){ const t=sp_/(sp_-sq); Q.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]); } });
    P=Q;
  }
  return P;
}
function fleckGeo(mesh,pol,cx,cy_,r,welt){
  const P=kreisSchnitt(pol,cx,cy_,r); if(P.length<3){ mesh.userData.leer=true; return; } mesh.userData.leer=false;
  const tri=T.ShapeUtils.triangulateShape(P.map(p=>new T.Vector2(p[0],p[1])),[]), pos=[], uv=[];
  for(const t of tri) for(const i of t){ const p=P[i]; pos.push(...welt(p[0],p[1])); uv.push((p[0]-cx)/(2*r)+0.5,(p[1]-cy_)/(2*r)+0.5); }
  mesh.geometry.dispose(); const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new T.Float32BufferAttribute(uv,2)); mesh.geometry=g;
}
const addMat=map=>new T.MeshBasicMaterial({map,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});

/* ---------- Schein, Lichtflecken, Lichtkegel und Schnur je Licht (liegen außerhalb des Dings) ---------- */
const fxe=new Set();
const kegelGeo=(()=>{ const N=24, pos=[], col=[]; const ring=(y,k)=>i=>{ const a=i/N*TAU; return [Math.cos(a)*k,y,Math.sin(a)*k]; }, S=[[0,0.16,1],[-0.35,0.45,0.45],[-0.7,0.75,0.16],[-1,1,0]];
  for(let s=0;s<3;s++) for(let i=0;i<N;i++){ const A=S[s],B=S[s+1], a=ring(A[0],A[1]), b=ring(B[0],B[1]); for(const [f,j,c] of [[a,i,A[2]],[b,i,B[2]],[b,i+1,B[2]],[a,i,A[2]],[b,i+1,B[2]],[a,i+1,A[2]]]){ pos.push(...f(j)); col.push(c,c,c); } }
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setAttribute('color',new T.Float32BufferAttribute(col,3)); return g; })();
const schnurGeo=(()=>{ const N=6, pos=[], col=[]; const S=[[0,1],[0.6,1],[1,0]]; for(let s=0;s<2;s++) for(let i=0;i<N;i++){ const f=(j,k)=>{ const a=j/N*TAU; return [Math.cos(a),S[k][0],Math.sin(a)]; }; for(const [j,k] of [[i,s],[i,s+1],[i+1,s+1],[i,s],[i+1,s+1],[i+1,s]]){ pos.push(...f(j,k)); col.push(1,1,1,S[k][1]); } }
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setAttribute('color',new T.Float32BufferAttribute(col,4)); return g; })();
function fxBauen(it,rig){
  if(it._fx) fxWeg(it._fx);
  const g=new T.Group(), F={it,rig,g,halo:[],boden:null,wand:[],kegel:null,schnur:null,k:''}; scene.add(g);
  for(const s of rig.S){ const h=new T.Sprite(new T.SpriteMaterial({map:weich,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false})); g.add(h); F.halo.push(h); }
  if(rig.m.mount!=='k'){
    const tex=()=>{ if(!rig.m.pat) return fleck; const t=musterTex(rig.m.pat).clone(); t.needsUpdate=true; t.center.set(0.5,0.5); return t; };
    F.boden=new T.Mesh(new T.BufferGeometry(),addMat(tex())); F.wand=[0,1].map(()=>new T.Mesh(new T.BufferGeometry(),addMat(tex())));
    F.kegel=new T.Mesh(kegelGeo,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));
    for(const m of [F.boden,...F.wand,F.kegel]){ m.frustumCulled=false; m.renderOrder=2; g.add(m); }
    if(rig.m.mount==='d'&&!rig.m.frei){ F.schnur=new T.Mesh(schnurGeo,new T.MeshBasicMaterial({color:kapVon(levelIdx)===1?0x5a4a3a:0x3a3248,vertexColors:true,transparent:true})); F.schnur.frustumCulled=false; g.add(F.schnur); }
  }
  it._fx=F; fxe.add(F);
}
function fxWeg(F){ scene.remove(F.g); fxe.delete(F); for(const h of F.halo) h.material.dispose(); for(const m of [F.boden,...F.wand]) if(m){ m.geometry.dispose(); if(m.material.map!==fleck) m.material.map.dispose(); m.material.dispose(); } if(F.it._fx===F) F.it._fx=null; }

/* ---------- Licht je Bild ---------- */
const eigenL=[]; for(let i=0;i<4;i++){ const p=new T.PointLight(0xffffff,0,6.5,1.6); scene.add(p); eigenL.push(p); }
const c1=new T.Color(), c2=new T.Color(), WEISS=new T.Color(0xffffff), BLASS=new T.Color(0xd6d0de), v1=new V3(), v2=new V3(), cd=new V3(), HSL={h:0,s:0,l:0};
const KCFG={on:1,b:4,f:0,fx:2,re:1,fo:0,au:0};
const dunkelK=()=>S.night?1:levelIdx===9?0.8:0.42;
function malen(rig,farbe,v,fx,t){   // Leuchtteile einfärben
  for(const m of rig.G){
    const q=m.userData.glow; let x=v*q.m*q.dim; if(fx===3) x*=0.4+0.75*Math.pow(0.5+0.5*Math.sin(t*(2.2+q.ph%1.7)+q.ph*3),1.5);
    if(q.c) c1.setHex(q.c); else c1.copy(farbe);
    if(q.hue||fx===4){ c1.getHSL(HSL); c1.setHSL((HSL.h+q.hue+(fx===4?0.12*Math.sin(t*0.5+q.ph):0)+1)%1,Math.max(HSL.s,q.hue?0.7:0),HSL.l); }
    c2.copy(c1).lerp(BLASS,0.6); m.material.color.copy(c2).multiplyScalar(1-0.88*Math.min(1,x));
    m.material.emissive.copy(c1).lerp(WEISS,q.k*(rig.bunt?0.22:0.42)).multiplyScalar(Math.min(1.12,x)); }
  for(const m of rig.B) m.material.emissiveIntensity=0.62*v;
}
function flammen(rig,l,t){ for(const f of rig.F){ const k=l*(1+0.16*Math.sin(t*11+f.ph)+0.1*Math.sin(t*17.3+f.ph*2)); f.m.visible=l>0.04; f.m.scale.set(f.s.x*(0.55+0.45*l)*(1+0.06*Math.sin(t*9+f.ph)),f.s.y*Math.max(0.05,k),f.s.z*(0.55+0.45*l)); f.m.position.x+=0; } }
const lampen=[]; let tz=0, nachtAlt=null;
const sichtbar=o=>{ for(;o;o=o.parent) if(!o.visible) return false; return true; };
function schritt(it,dt){
  const g=it.group, rig=g.userData.rig; if(!rig) return;
  if(!it._fx||it._fx.rig!==rig) fxBauen(it,rig);
  const F=it._fx, m=rig.m, k=m.mount==='k', c=k?KCFG:(it.cfg=it.cfg||neu(m)); if(it._ph===undefined){ it._ph=Math.random()*20; it._l=0; it._pop=0; it._sw=0; it._c=new T.Color(m.c); it._b=c.b; }
  const t=time+it._ph; it._t=t;
  if(it._w){ it._w.t-=dt; if(it._w.t<=0){ const w=it._w; it._w=null; w.fn(); } }
  // An/aus: Automatik folgt der Nacht, jedes Licht wacht zu seiner eigenen Zeit auf
  let z=c.on&&(!c.au||S.night)?1:0; if(isShut(it)) z=0;
  if(it._wart>0){ it._wart-=dt; z=it._z||0; if(it._wart<=0&&!isShut(it)) klick(!!S.night,0.35); }
  if(z&&!it._z) it._pop=Math.max(it._pop,0.8); it._z=z;
  it._l+=(z-it._l)*(1-Math.exp(-dt*(z?6.5:8.5))); if(!z&&it._l<0.004) it._l=0; it._pop*=Math.exp(-dt*3.2);
  it._b+=(c.b-it._b)*(1-Math.exp(-dt*12));
  c1.setHex(FARBEN[c.f]||m.c); it._c.lerp(c1,1-Math.exp(-dt*7)); const farbe=c2a.copy(it._c);
  if(c.fx===4){ farbe.getHSL(HSL); farbe.setHSL((HSL.h+0.5*Math.sin(t*0.16)+1)%1,Math.max(0.65,HSL.s),clamp(HSL.l,0.55,0.75)); }
  const fxf=c.fx===1?0.88+0.08*Math.sin(t*8.3)+0.06*Math.sin(t*19.7+1)*Math.sin(t*3.1):c.fx===2?0.76+0.24*Math.sin(t*1.15):1;
  const hell=it._b/10, l=it._l, v=l*fxf*(0.42+0.6*hell)*(1+0.45*it._pop), kraft=l*Math.pow(hell,1.1)*1.28*(1+0.5*it._pop);
  // Hängende schwingen sanft um ihre Aufhängung
  if(m.mount==='d'&&(it.state==='placed'||it.state==='held')){
    it._sw*=Math.exp(-dt*0.75); const L=(rig.top||1)+1.6, a=m.frei?0:(it._sw*0.13*Math.sin(time*2.6+(it._swp||0))+0.008*Math.sin(t*0.7));
    if(it.state==='placed'){ g.position.x+=Math.sin(a)*L; g.position.y+=L-Math.cos(a)*L; g.rotation.z=a; }
    if(F.schnur){ const oben=Math.max(ROOM.h+0.5,g.position.y+rig.top+0.7), len=oben-g.position.y-rig.top; F.schnur.position.set(g.position.x-Math.sin(a)*rig.top,g.position.y+rig.top,g.position.z); F.schnur.rotation.z=a; F.schnur.scale.set(0.014,len,0.014); }
  }
  for(const f of rig.A) f(t,dt,l);
  const sicht=sichtbar(g);
  if(sicht&&(l>0||it._ausgemalt!==rig)){ malen(rig,farbe,v,c.fx,t); flammen(rig,l,t); it._ausgemalt=l>0?null:rig; }
  g.updateMatrixWorld(true);
  // Mitte des Lichts und Schein je Lichtpunkt
  rig.bunt=c.f>2; const nacht=dunkelK(), hf=k?0.5*(0.35+0.65*rig.auf):1; let sx=0,sy=0,sz=0,sw=0;
  rig.S.forEach((s,i)=>{ v1.copy(s.p); s.par.localToWorld(v1); sx+=v1.x*s.s; sy+=v1.y*s.s; sz+=v1.z*s.s; sw+=s.s;
    const h=F.halo[i], q=Math.sqrt(s.s), tw=c.fx===3?0.7+0.4*Math.sin(t*2.7+i*2.4):1; h.position.copy(v1).addScaledVector(cd,0.45); h.scale.setScalar(q*(1.25+0.75*hell)*(1+0.25*it._pop)*(k?1.3:1)); h.material.color.copy(farbe).lerp(WEISS,0.15); h.material.opacity=Math.min(0.95,hf*0.62*l*fxf*tw*(0.35+0.75*hell)*(S.night?1:0.62)); h.visible=sicht&&l>0.01; });
  const x=sx/sw, y=sy/sw, zz=sz/sw;
  if(k){ F.g.visible=true; if(rig.auf>0.05) lampen.push({it,x,y:y+0.5,z:zz,P:m.i*2*rig.auf,R:3.4,c:farbe.clone(),f:fxf,nacht}); return; }
  // Reichweite, Kegel
  const re=[0.62,1,1.5][c.re], R=m.R*re, ab=c.fo?(m.beam||(m.mount==='w'||m.mount==='d'?1:2)):0;
  const nx=m.mount==='w'?Math.sin(g.rotation.y):0, nz=m.mount==='w'?Math.cos(g.rotation.y):0;
  if(l>0.01&&!isShut(it)) lampen.push({it,x:x+nx*0.45,y:y+(ab===1?-Math.min(0.7,y*0.35):ab===2?0.7:m.mount==='t'?0.4:0),z:zz+nz*0.45,P:m.i*kraft*(ab?1.12:1)*(m.mount==='t'?0.8:1),R,c:farbe.clone(),f:fxf,nacht});
  F.kegel.visible=!!ab&&sicht&&l>0.01;
  if(ab){ const H=ab===1?Math.max(0.5,Math.min(y-hoeheAn(x,zz)-0.05,3.6*re)):1.9*re+0.5, w=ab===1?0.3+H*0.42:0.35+H*0.34; F.kegel.position.set(x,y,zz); F.kegel.scale.set(w,ab===1?H:-H,w); F.kegel.material.color.copy(farbe); F.kegel.material.opacity=0.34*kraft*fxf*(S.night?1:0.5); }
  // Lichtflecken auf Boden und nächster Wand
  const key=[Math.round(x*12),Math.round(y*8),Math.round(zz*12),c.re,ab].join();
  if(F.k!==key&&l>0.01){ F.k=key; flecken(F,it,m,x,y,zz,R,ab); }
  const pat=m.pat, st=kraft*fxf*(S.night?1:levelIdx===9?0.8:0.34);
  F.boden.visible=l>0.01&&!F.boden.userData.leer&&!isShut(it); F.boden.material.color.copy(pat===7?farbe.lerp(WEISS,0.5):farbe); F.boden.material.opacity=Math.min(1,(pat?0.46:ab===1?0.26:0.12)*(ab===2?0.5:1)*st);
  for(const w of F.wand){ const q=w.userData.w; w.visible=!!q&&l>0.01&&!w.userData.leer&&q.g.visible&&!isShut(it); if(w.visible){ w.material.color.copy(F.boden.material.color); w.material.opacity=Math.min(1,(pat?0.5:0.24)*st*(w.userData.nah||1)); } }
  if(pat){ const dreh=pat===2?t*0.16:pat===1?t*0.045:pat===3?Math.sin(t*0.21)*0.25:0; [F.boden,...F.wand].forEach((q,i)=>{ const mp=q.material.map; mp.rotation=dreh*(i%2?-1:1); if(pat===3) mp.offset.set(Math.sin(t*0.33+i)*0.03,Math.cos(t*0.27+i)*0.03); }); }
}
const c2a=new T.Color();
function flecken(F,it,m,x,y,z,R,ab){
  const Z=ROOM.stufen?zoneAn(x):null, B=Z?Z.y:0, r=ab===1?0.35+Math.min(y-B,3.6)*0.5:R*(m.pat?0.72:0.5);
  fleckGeo(F.boden,Z?Z.poly:umriss(),x,z,r,(a,b)=>[a,B+0.078,b]);
  const L=[]; walls.forEach(w=>{ const G=w.geo; if(!G) return; const d=(x-G.o.x)*w.n.x+(z-G.o.z)*w.n.y, u=(x-G.o.x)*G.t.x+(z-G.o.z)*G.t.z; if(d<-0.1||u<G.a-1||u>G.b+1) return; L.push({w,G,d:Math.max(0,d),u}); });
  L.sort((a,b)=>a.d-b.d); const rw=R*(m.pat?0.62:0.36);
  F.wand.forEach((q,i)=>{ const e=L[i], max=m.pat?R*0.75:rw*0.95; q.userData.w=null; if(!e||e.d>max||(i&&!m.pat)) return; q.userData.w=e.w; q.userData.nah=1-0.75*e.d/max; const G=e.G, n=e.w.n, rr=Math.sqrt(Math.max(0.3,rw*rw-e.d*e.d*0.5)); fleckGeo(q,[[G.a,0],[G.b,0],[G.b,G.h],[G.a,G.h]],e.u,y,rr,(a,b)=>[G.o.x+G.t.x*a+n.x*0.03,b,G.o.z+G.t.z*a+n.y*0.03]); });
}

/* ---------- Echte Lichter: freie Plätze gerecht auf Gruppen naher Lampen verteilen ---------- */
const plaetze=[]; let grT=0, gruppen=[];
function gruppieren(N){
  let G=lampen.map(l=>[l]); const mitte=g=>{ let x=0,y=0,z=0,p=0; for(const l of g){ const w=l.P+0.05; x+=l.x*w; y+=l.y*w; z+=l.z*w; p+=w; } return {x:x/p,y:y/p,z:z/p,p}; };
  let Mi=G.map(mitte);
  while(G.length>N){ let b=null; for(let i=0;i<G.length;i++) for(let j=i+1;j<G.length;j++){ const a=Mi[i], c=Mi[j], d=((a.x-c.x)**2+(a.y-c.y)**2+(a.z-c.z)**2+0.2)*Math.min(a.p,c.p); if(!b||d<b.d) b={d,i,j}; } G[b.i]=G[b.i].concat(G[b.j]); Mi[b.i]=mitte(G[b.i]); G.splice(b.j,1); Mi.splice(b.j,1); }
  return G.map(g=>g.map(l=>l.it));
}
let sig='';
function verteilen(dt,frei){
  while(plaetze.length<frei.length) plaetze.push({its:null,I:0,x:0,y:0,z:0,R:6,c:new T.Color()});
  const s=lampen.map(l=>l.it.id).join()+'|'+frei.length; grT-=dt;
  if(s!==sig||grT<=0){ // neu gruppieren; bestehende Plätze behalten möglichst ihre Lampen
    sig=s; grT=0.4; let neuG=gruppieren(frei.length); const N=frei.length; for(let i=N;i<plaetze.length;i++) plaetze[i].its=null;
    const offen=new Set(neuG); for(const p of plaetze){ if(!p.its) continue; let b=null, n=0; for(const g of offen){ const k=g.filter(i=>p.its.includes(i)).length; if(k>n){ n=k; b=g; } } p.its=b; if(b) offen.delete(b); }
    for(const g of offen){ const p=plaetze.slice(0,N).filter(q=>!q.its).sort((a,b)=>a.I-b.I)[0]; if(p){ p.its=g; p.neu=true; } }
  }
  const k=1-Math.exp(-dt*9), by=new Map(lampen.map(l=>[l.it,l]));
  frei.forEach((L,i)=>{
    const p=plaetze[i]; let x=0,y=0,z=0,w=0,q=0,R=0,ff=0,na=1; c1.setRGB(0,0,0);
    if(p.its) for(const it of p.its){ const l=by.get(it); if(!l) continue; const u=l.P+1e-3; x+=l.x*u; y+=l.y*u; z+=l.z*u; w+=u; q+=l.P*l.P; R=Math.max(R,l.R); ff+=l.f*u; na=l.nacht; c1.r+=l.c.r*u; c1.g+=l.c.g*u; c1.b+=l.c.b*u; }
    if(w>0){ x/=w; y/=w; z/=w; c1.multiplyScalar(1/w); let sp_=0; for(const it of p.its){ const l=by.get(it); if(l) sp_=Math.max(sp_,Math.hypot(l.x-x,l.z-z)); }
      if(p.neu){ if(p.I<0.05){ p.neu=false; p.x=x; p.y=y; p.z=z; p.c.copy(c1); p.R=R; } else { p.I*=Math.exp(-dt*22); w=-1; } }
      if(w>0){ const hand=p.its.length===1&&p.its[0].state!=='placed'?1:k; p.x+=(x-p.x)*hand; p.y+=(y-p.y)*hand; p.z+=(z-p.z)*hand; p.c.lerp(c1,k); p.R+=(R+sp_*0.6-p.R)*k; p.I+=(Math.min(1.7,Math.sqrt(q)*1.05)*na-p.I)*k; p.f=ff/w; } }
    else { p.I*=Math.exp(-dt*12); if(p.I<0.004) p.I=0; }
    if(p.I<=0) { L.intensity=0; return; }
    L.position.set(p.x,p.y,p.z); L.color.copy(p.c); L.distance=p.R; L.intensity=p.I*(p.f||1);
  });
}
const _updateGlows=updateGlows; let letzteZeit=0, hangI=0;
updateGlows=function(){
  for(const l of glows) l.distance=6.5;
  _updateGlows();
  const dt=clamp(time-letzteZeit,0,0.05); letzteZeit=time; lampen.length=0;
  if(!aktiv()){ for(const l of eigenL) l.intensity=0; if(fxe.size) for(const F of [...fxe]) fxWeg(F); return; }
  if(nachtAlt!==S.night){ if(nachtAlt!==null) for(const it of items) if(istLicht(it)&&it.cfg&&it.cfg.au&&it.cfg.on) it._wart=rnd(0.15,1.9); nachtAlt=S.night; }
  camera.getWorldDirection(cd).negate();
  for(const it of items) if(eigen(it)) schritt(it,dt);
  for(const F of [...fxe]) if(!items.includes(F.it)) fxWeg(F);
  verteilen(dt,[...glows.filter(l=>l.intensity===0),...eigenL]);
  tz-=dt; if(tz<=0){ tz=0.25; const H=items.filter(i=>i.def.decke&&i.state==='placed'); if(H.length){ const it=H[hangI++%H.length]; it._yz=hangHoehe(it,it.x,it.z); } }
  for(const it of items) if(it._yz!==undefined&&it.state==='placed'&&Math.abs(it._yz-it.y)>0.002) it.y+=(it._yz-it.y)*(1-Math.exp(-dt*5));
  leisteFolgt();
};

/* ---------- Hängen: Platz unter der Decke ---------- */
const rc=new T.Raycaster(), RUNTER=new V3(0,-1,0);
function moebelHoehe(x,z,r){
  const G=furns.map(f=>f.g); let h=0;
  for(const [a,b] of [[0,0],[r,0],[-r,0],[0,r],[0,-r],[r*0.7,r*0.7],[-r*0.7,-r*0.7],[r*0.7,-r*0.7],[-r*0.7,r*0.7]]){ rc.set(v2.set(x+a,30,z+b),RUNTER); const q=rc.intersectObjects(G,true)[0]; if(q) h=Math.max(h,q.point.y); }
  return h;
}
function grundHoehe(it){ const h=it.def.h, c=it.cfg||(it.cfg=neu(BY[it.type])), H=ROOM.h; const y=[1.5,clamp(H*0.42,1.9,3.3),clamp(H*0.62,2.5,4.9)][c.ho===undefined?1:c.ho]; return Math.min(y,H+0.9-h); }
const hangHoehe=(it,x,z)=>{ const m=moebelHoehe(x,z,it.r*0.85), B=hoeheAn(x,z); return Math.max(B+grundHoehe(it),m-B>0.5?m+0.22:0); };
function haengen(it){
  const o=ray.ray.origin, d=ray.ray.direction, g0=grundHoehe(it), S0=bodenStrahl(o,d,g0+it.h*0.5), y0=S0.y+g0, t=S0.t; if(t<=0) return null;
  let x=clamp(Math.round((o.x+d.x*t)*4)/4,ROOM.x0+it.r,ROOM.x1-it.r), z=clamp(Math.round((o.z+d.z*t)*4)/4,ROOM.z0+it.r,ROOM.z1-it.r);
  for(let k=0;k<3;k++) for(const w of walls){ const G=w.geo; if(!G) continue; const u=(x-G.o.x)*G.t.x+(z-G.o.z)*G.t.z, e=(x-G.o.x)*w.n.x+(z-G.o.z)*w.n.y, m=it.r+0.12; if(u<G.a-0.1||u>G.b+0.1||e>=m||e<-6) continue; x+=w.n.x*(m-e); z+=w.n.y*(m-e); }
  let innen=false; const P=umriss(); for(let i=0,j=P.length-1;i<P.length;j=i++) if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0]) innen=!innen;
  const y=hangHoehe(it,x,z); let grund=innen?'':'Das hängt draußen';
  if(!grund&&y+it.h>Math.max(ROOM.h+1.3+S0.y,y0+it.h+0.01)) grund='Hier ist es zu niedrig';
  if(!grund&&items.some(q=>q!==it&&q.def.decke&&isOn(q)&&Math.hypot(q.x-x,q.z-z)<(q.r+it.r)*0.85&&q.y<y+it.h&&q.y+q.h>y)) grund='Da hängt schon etwas';
  const s={id:'decke',kind:'decke',tag:'decke',furn:null,y,clear:99};
  return {valid:!grund,reason:grund,x,y,z,sup:{kind:'surf',surf:s},surf:s,t,decke:true};
}
const _findPlacement=findPlacement;
findPlacement=function(it){
  if(!aktiv()||!eigen(it)) return _findPlacement(it);
  if(istLicht(it)){ const k=kiste(); if(k&&k.state==='placed'&&sichtbar(k.group)){ const h=ray.intersectObject(k.group,true)[0]; if(h) return {valid:false,kiste:k,reason:'',x:k.x,y:k.y+k.h+0.25,z:k.z,sup:null,surf:null,t:h.distance}; } }
  return it.def.decke?haengen(it):_findPlacement(it);
};
const _evalPlacement=evalPlacement;
evalPlacement=function(it,b){ const r=_evalPlacement(it,b);
  if(r.valid&&it.def.boden){ const s=r.surf; if((r.sup&&r.sup.kind==='item')||!s||(s.kind!=='floor'&&s.kind!=='rug')){ r.valid=false; r.reason='Steht nur auf dem Boden'; } }
  return r; };
// Führung für Hängendes: Ring am Boden und feine Lotlinie
const lot=new T.Mesh(new T.CylinderGeometry(0.012,0.012,1,5),new T.MeshBasicMaterial({color:0x7dffa8,transparent:true,opacity:0.4,depthWrite:false})); lot.visible=false; scene.add(lot);
const _updateHover=updateHover;
updateHover=function(dt){
  _updateHover(dt); lot.visible=false; const k=aktiv()&&kiste(), it=dragging&&dragging.item, rig=k&&k.group.userData.rig;
  const drauf=!!(it&&istLicht(it)&&hover&&hover.kiste); if(rig) rig.offen=drauf||wahlOffen();
  if(!aktiv()) return;
  const tip=$id('tip');
  if(it&&istLicht(it)){
    if(drauf){ marker.visible=false; tip.textContent='Zurück in die Lichter-Kiste'; }
    else { if(hover&&hover.decke&&!overBox){ marker.visible=true; const B=hoeheAn(hover.x,hover.z); marker.position.set(hover.x,B+0.1,hover.z); lot.visible=hover.y-B>0.4; lot.position.set(hover.x,(B+hover.y)/2,hover.z); lot.scale.y=hover.y-B; lot.material.color.set(hover.valid?0x7dffa8:0xff6b7d); }
      if(!window.HSM_PEN) tip.textContent='✋ '+it.def.name+(it.def.wall?'':' · R drehen')+' · F andere Farbe'; }
  } else if(!it&&!tip.hidden&&!petDrag&&!window.HSM_PEN){ const o=pickAtPointer(); if(o&&istLicht(o.item)) tip.textContent='Klick: einstellen · Ziehen: umstellen · F andere Farbe'; else if(o&&istKiste(o.item)) tip.textContent='Klick: Lichter-Kiste öffnen · Ziehen: umstellen'; }
};

/* ---------- Ablegen, Wegräumen, Fortschritt ---------- */
let zuletzt={};
function verpuffen(it,ton){ const i=items.indexOf(it); if(i>=0) items.splice(i,1); scene.remove(it.group); if(it._fx) fxWeg(it._fx); if(leiste.it===it) leisteZu(); if(ton){ puff(it.group.position.x,it.group.position.y+it.h*0.5,it.group.position.z,0.8); [988,784,587].forEach((f,k)=>tone('sine',f,f*0.97,0.22,0.09,k*0.05)); } }
const _returnToBox=returnToBox;
returnToBox=function(it,msg){
  if(istLicht(it)){ verpuffen(it,true); return; }
  if(istKiste(it)){ if(!it.prev){ it.state='held'; dropOnFloorNear(it,it.group.position.x,it.group.position.z); } else returnToPrev(it); return; }
  return _returnToBox(it,msg);
};
const _endDrag=endDrag;
endDrag=function(){
  const it=dragging&&dragging.item; if(!it||!istLicht(it)) return _endDrag();
  updateHover(0);
  if(hover&&hover.kiste){ dragging=null; hover=null; marker.visible=false; if(it.ride) it.ride=null; verpuffen(it,true); const k=kiste(); if(k){ k._pop=1; puff(k.x,k.y+0.6,k.z,0.7); } saveGame(); return; }
  const neuDa=it.fromBox; _endDrag();
  if(!items.includes(it)) return;
  if(isOn(it)){
    if(it.baseSurf&&it.baseSurf.kind==='decke'){ if(it.state==='dropping') it.state='placed'; it._yz=it.y; it.group.position.set(it.x,it.y,it.z); it._sw=1; it._swp=-time*2.6; tone('triangle',1320,1250,0.12,0.12); tone('sine',660,null,0.3,0.06,0.03); }
    it._pop=1; if(it.cfg&&it.cfg.on){ [659,880,1175].forEach((f,k)=>tone('sine',f,null,0.5,0.055,0.06+k*0.07)); if(S.night) award('night'); }
    merken(it);
    if(neuDa&&!localStorage.getItem('hsm-lichttipp')){ localStorage.setItem('hsm-lichttipp','1'); popupAt(new V3(it.x,it.y+it.h+0.7,it.z),'Licht anklicken: einstellen','info'); }
    saveGame();
  }
};
const merken=it=>{ zuletzt[it.type]={v:it.v,c:Object.assign({},it.cfg)}; };
const zahl=()=>items.reduce((n,i)=>n+(eigen(i)&&isOn(i)&&i.baseSurf?1:0),0);
const _extraDone=extraDone; extraDone=()=>_extraDone()-(aktiv()?zahl():0);
const _itemValue=itemValue; itemValue=it=>eigen(it)?0:_itemValue(it);
const _totalScore=totalScore; totalScore=()=>_totalScore()+(aktiv()?10*zahl():0);
const _knockItem=knockItem; knockItem=function(it,f){ if(istLicht(it)) return; return _knockItem(it,f); };

/* ---------- Speichern und Laden ---------- */
let pend=null;
const pack=it=>{ const e={t:it.type,v:it.v,x:+it.x.toFixed(3),y:+it.y.toFixed(3),z:+it.z.toFixed(3),a:+it.yaw.toFixed(4),u:it.turn}, s=it.baseSurf; if(it.sup.kind==='item') e.on=1; e.f=s.kind==='decke'?'decke':surfKey(s); if(it.cfg&&istLicht(it)) e.c=Object.assign({},it.cfg); return e; };
const _saveGame=saveGame;
saveGame=function(){
  if(!loaded||!aktiv()) return _saveGame();
  const alle=items.slice(), da=alle.filter(i=>eigen(i)&&isOn(i)&&i.sup);
  const alt=S.levels[levelIdx], hand=dragging&&istKiste(dragging.item)&&alt&&alt.lk;
  items.splice(0,items.length,...alle.filter(i=>!eigen(i)));
  try{ _saveGame(); } finally { items.splice(0,items.length,...alle); }
  const s=S.levels[levelIdx]; if(!s) return;
  if(pend&&pend.n===levelIdx){ if(pend.licht) s.licht=pend.licht; if(pend.lk) s.lk=pend.lk; }
  else { s.licht=da.filter(istLicht).map(pack); const k=da.find(istKiste); if(k) s.lk=pack(k); else if(hand) s.lk=hand; }
  persist();
};
function stellen(e){
  if(!ITEMDEF[e.t]) return null;
  const it=createItem(e.t+':'+Math.min(e.v||0,VARIANTS[e.t].length-1)); it.cfg=istLicht(it)?Object.assign(neu(BY[e.t]),e.c):undefined; it.yaw=e.a||0; it.turn=e.u||0;
  let sup=null, y=e.y;
  if(e.f==='decke') sup={kind:'surf',surf:{id:'decke',kind:'decke',tag:'decke',furn:null,y:e.y,clear:99}};
  else if(e.on){ const u=items.find(q=>q!==it&&isOn(q)&&!q.above&&Math.hypot(q.x-e.x,q.z-e.z)<0.06&&Math.abs(q.y+q.h-e.y)<0.35); if(u){ sup={kind:'item',item:u}; y=u.y+u.h; } }
  if(!sup&&e.f&&e.f!=='decke'){ let s=null; try{ s=surfByKey(e.f); }catch(_){ } if(s&&!(s.kind==='wall'&&!s.wall)){ sup={kind:'surf',surf:s}; if(s.kind!=='wall') y=s.y; } }
  if(!sup){ it.group.position.set(e.x,0.5,e.z); dropOnFloorNear(it,e.x,e.z); it.state='placed'; it.group.position.set(it.x,it.y,it.z); return it; }
  attach(it,sup,e.x,e.z,y); it.state='placed'; it.group.position.set(e.x,y,e.z); it.group.rotation.set(0,it.yaw,0); it.val=0; return it;
}
function kisteDa(lk){
  if(lk&&lk.t==='lk_'+levelIdx){ stellen(lk); return; }
  const it=createItem('lk_'+levelIdx+':0'), rad=it.r+0.3; let best=null;
  for(let i=0;i<240;i++){ const x=rnd(ROOM.x0+rad,ROOM.x1-rad), z=rnd(ROOM.z0+rad,ROOM.z1-rad); if(isBlocked(x,z,rad)||boxes.some(b=>Math.hypot(b.x-x,b.z-z)<1.2)||items.some(o=>o!==it&&isOn(o)&&o.y-hoeheAn(o.x,o.z)<0.1&&Math.hypot(o.x-x,o.z-z)<o.r+rad)) continue;
    let rand_=9; for(const w of walls) if(w.geo){ const d=(x-w.geo.o.x)*w.n.x+(z-w.geo.o.z)*w.n.y, u=(x-w.geo.o.x)*w.geo.t.x+(z-w.geo.o.z)*w.geo.t.z; if(d>-0.1&&u>w.geo.a-0.3&&u<w.geo.b+0.3) rand_=Math.min(rand_,d); }
    const e=rand_-(x+z)*0.09; if(!best||e<best.e) best={x,z,e}; }
  const p=best||nearestFree(0,1.5,rad); it.yaw=Math.round(Math.atan2(-p.x,-p.z)/(Math.PI/4))*(Math.PI/4); if(Math.cos(it.yaw-Math.PI/4)<0.1) it.yaw=Math.PI/4; it.group.rotation.y=it.yaw;
  dropOnFloorNear(it,p.x,p.z); it.state='placed'; it.group.position.set(it.x,it.y,it.z);
}
const _loadLevel=loadLevel;
loadLevel=function(n){
  leisteZu(); wahlZu(); saveGame(); const s=S.levels[n]; pend=!istTut(n)?{n,licht:s&&s.licht||null,lk:s&&s.lk||null}:null; druck=null;
  for(const F of [...fxe]) fxWeg(F);
  try{ _loadLevel(n); } catch(e){ pend=null; throw e; }
  const p=pend; pend=null; umr=null; nachtAlt=S.night; sig='';
  if(p&&levelIdx===n){ for(const e of (p.licht||[]).filter(e=>!e.on).concat((p.licht||[]).filter(e=>e.on))) try{ stellen(e); }catch(_){ }
    try{ kisteDa(p.lk); }catch(_){ } for(const it of items) if(istLicht(it)&&it.cfg){ it._l=0; } saveGame(); }
};

/* ---------- Klänge ---------- */
const PENTA=[0,2,4,7,9,12,14,16,19,21,24], ton=n=>392*Math.pow(2,PENTA[clamp(n,0,10)]/12);
function klick(an,laut){ const l=laut||1; noise(0.03,0.16*l,'bandpass',an?2600:1700,0); tone('triangle',an?1500:980,an?1700:820,0.05,0.1*l,0.012); if(an) tone('sine',784,null,0.4,0.045*l,0.05); else tone('sine',392,330,0.25,0.04*l,0.04); }

/* ---------- Mini-Leiste am Licht ---------- */
const css=document.createElement('style');
css.textContent=`
#lichtl,#lichtw{--bg:rgba(30,22,52,.93);--rd:#8f7ccf;--fg:#fff3d6;--zell:#43366a;font-family:"Nunito","Segoe UI",system-ui,sans-serif;color:var(--fg);user-select:none;-webkit-user-select:none;touch-action:none}
body.burg #lichtl,body.burg #lichtw{--bg:rgba(58,36,20,.95);--rd:#c79a52;--fg:#fbeccb;--zell:#6a4a2c;font-family:Georgia,"Times New Roman",serif}
#lichtl{position:fixed;left:0;top:0;z-index:4;padding:9px 11px 10px;border:2px solid var(--rd);border-radius:12px;background:var(--bg);box-shadow:0 4px 0 rgba(20,14,36,.75),0 0 26px -4px var(--glut,#ffd86b);transform-origin:50% 100%;animation:lauf .2s cubic-bezier(.3,1.5,.5,1)}
#lichtl[hidden],#lichtw[hidden]{display:none!important}
@keyframes lauf{0%{opacity:0;scale:.6}100%{opacity:1;scale:1}}
#lichtl .z{display:flex;align-items:center;gap:8px;height:34px}
#lichtl .z+.z{margin-top:7px;height:auto}
#lichtl button,#lichtw button{all:unset;box-sizing:border-box;cursor:pointer;color:inherit;font:inherit}
#lichtl .schnur{position:relative;width:26px;height:34px;flex:none}
#lichtl .schnur::before{content:"";position:absolute;left:12px;top:-9px;width:2px;height:29px;background:var(--rd);transition:height .12s}
#lichtl .schnur i{position:absolute;left:6px;top:18px;width:14px;height:14px;background:var(--glut,#ffd86b);border-radius:50% 50% 45% 45%;box-shadow:inset -3px -3px 0 rgba(0,0,0,.22),0 0 12px var(--glut,#ffd86b);transition:top .12s,background .2s,box-shadow .2s}
#lichtl.aus .schnur i{background:#8a83a0;box-shadow:inset -3px -3px 0 rgba(0,0,0,.25)}
#lichtl .schnur.zug::before{height:37px} #lichtl .schnur.zug i{top:26px}
#lichtl .hell{display:flex;align-items:flex-end;gap:3px;height:28px;padding:3px 2px;cursor:ew-resize;touch-action:none}
#lichtl .hell i{width:10px;background:var(--zell);border-radius:2px;transition:background .12s,box-shadow .12s,transform .12s}
#lichtl .hell i.an{background:var(--glut,#ffd86b);box-shadow:0 0 7px -1px var(--glut,#ffd86b)} #lichtl.aus .hell i.an{background:#8a83a0;box-shadow:none} #lichtl .hell i.jetzt{transform:scaleY(1.14)}
#lichtl .mehr{width:26px;height:26px;border-radius:7px;text-align:center;line-height:22px;font-size:17px;font-weight:800;background:var(--zell);transition:rotate .2s} #lichtl.auf .mehr{rotate:180deg}
#lichtl .farb{gap:5px;justify-content:space-between}
#lichtl .farb button{width:17px;height:17px;border-radius:50%;background:var(--f);box-shadow:0 0 6px -1px var(--f);transition:transform .15s cubic-bezier(.3,1.8,.5,1)} #lichtl .farb button:hover{transform:scale(1.25)}
#lichtl .farb button.an{transform:scale(1.2);outline:2px solid var(--fg);outline-offset:2px}
#lichtl .extra{display:none} #lichtl.auf .extra{display:flex;flex-wrap:wrap;gap:5px;max-width:232px}
#lichtl .extra button{min-width:30px;height:28px;padding:0 7px;border-radius:7px;background:var(--zell);text-align:center;line-height:28px;font-size:14px;font-weight:700}
#lichtl .extra button.an{background:var(--fg);color:#2a1f3d} #lichtl .extra button:hover,#lichtl .mehr:hover{filter:brightness(1.25)}
#lichtl .extra u{all:unset;width:100%;font-size:11px;opacity:.75;line-height:1.1;margin-top:2px}
#lichtw{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:4;max-width:calc(100vw - 24px);box-sizing:border-box;padding:10px 14px 12px;border:2px solid var(--rd);border-radius:14px;background:var(--bg);box-shadow:0 4px 0 rgba(20,14,36,.75);transition:transform .32s cubic-bezier(.3,1.25,.5,1),opacity .2s}
#lichtw.zu{transform:translate(-50%,130%);opacity:0;pointer-events:none}
#lichtw .kopf{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12.5px;font-weight:700}
#lichtw .kopf b{font-size:14px;margin-right:6px}
#lichtw .kopf button{height:26px;line-height:26px;padding:0 9px;border-radius:7px;background:var(--zell);white-space:nowrap;transition:transform .12s} #lichtw .kopf button:hover{filter:brightness(1.25)} #lichtw .kopf button:active{transform:translateY(2px)}
#lichtw .kopf button em{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:6px;vertical-align:-1px;background:var(--f);box-shadow:0 0 7px var(--g,#ffd86b)}
#lichtw .kopf{padding-right:34px}
#lichtw .kopf .x{position:absolute;right:12px;top:10px;width:26px;padding:0;text-align:center}
#lichtw .reihe{display:flex;gap:8px;margin-top:9px;overflow-x:auto;scrollbar-width:none}
#lichtw .reihe button{flex:none;width:104px;padding:4px 4px 6px;border-radius:10px;text-align:center;font-size:11.5px;font-weight:700;line-height:1.15;cursor:grab;touch-action:none;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--f) 42%,transparent) 0,transparent 62%),var(--zell);transition:transform .18s cubic-bezier(.3,1.6,.5,1)}
#lichtw .reihe button:hover{transform:translateY(-5px)}
#lichtw .reihe img{display:block;width:88px;height:88px;margin:0 auto 2px;pointer-events:none}
body.menu #lichtl,body.menu #lichtw,body.noui #lichtl,body.slide #lichtl,body.slide #lichtw,body.tut #lichtw{display:none!important}
body.lichtwahl #tip,body.lichtwahl #help{visibility:hidden}
@media (prefers-reduced-motion:reduce){#lichtl{animation:none}#lichtw{transition:none}}`;
document.head.appendChild(css);
const el=document.createElement('div'); el.id='lichtl'; el.hidden=true;
el.innerHTML='<div class="z"><button class="schnur" title="An / Aus" aria-label="An oder aus"><i></i></button><div class="hell" title="Helligkeit (Mausrad geht auch)"></div><button class="mehr" title="Mehr">⌄</button></div><div class="z farb"></div><div class="z extra"></div>';
document.body.appendChild(el);
const leiste={it:null,t:0,ueber:false}, elS=el.querySelector('.schnur'), elH=el.querySelector('.hell'), elF=el.querySelector('.farb'), elX=el.querySelector('.extra');
for(let i=0;i<10;i++){ const b=document.createElement('i'); b.style.height=(7+i*2)+'px'; elH.appendChild(b); }
const hexc=c=>'#'+c.toString(16).padStart(6,'0');
function leisteAuf(it){ leiste.it=it; leiste.t=0; el.hidden=true; void el.offsetWidth; leisteMalen(true); el.hidden=false; leisteFolgt(); }
function leisteZu(){ if(!leiste.it) return; leiste.it=null; el.hidden=true; saveGame(); }
function leisteMalen(ganz){
  const it=leiste.it; if(!it) return; const c=it.cfg, m=BY[it.type]; el.classList.toggle('aus',!c.on); el.style.setProperty('--glut',hexc(FARBEN[c.f]||m.c));
  [...elH.children].forEach((b,i)=>{ b.className=(i<c.b?'an':'')+(i===c.b-1?' jetzt':''); });
  if(ganz) elF.innerHTML=''; if(!elF.children.length) FARBEN.forEach((f,i)=>{ const b=document.createElement('button'); b.style.setProperty('--f',hexc(f||m.c)); b.title=FNAME[i]; b.setAttribute('aria-label',FNAME[i]); b.onclick=()=>{ setzen({f:i}); tone('sine',ton(i),null,0.35,0.07); tone('sine',ton(i)*1.5,null,0.3,0.03,0.05); it._pop=Math.max(it._pop,0.5); }; elF.appendChild(b); });
  [...elF.children].forEach((b,i)=>b.classList.toggle('an',i===c.f));
  elX.innerHTML=''; const kopf=t=>{ const u=document.createElement('u'); u.textContent=t; elX.appendChild(u); }, kn=(t,titel,an,f)=>{ const b=document.createElement('button'); b.textContent=t; b.title=titel; b.setAttribute('aria-label',titel); if(an) b.className='an'; b.onclick=f; elX.appendChild(b); };
  const tick=n=>tone('triangle',ton(n),null,0.12,0.08);
  kopf('Bewegung: '+EFF[c.fx][0]); EFF.forEach((e,i)=>kn(e[1],e[0],c.fx===i,()=>{ setzen({fx:i}); tick(i+2); }));
  kopf('Reichweite und Form'); ['Nah','Mittel','Weit'].forEach((t,i)=>kn(t,'Reichweite: '+t,c.re===i,()=>{ setzen({re:i}); tick(i*2+1); })); kn('●','Rundes Licht',!c.fo,()=>{ setzen({fo:0}); tick(4); }); kn('▲','Lichtkegel',!!c.fo,()=>{ setzen({fo:1}); tick(6); });
  if(it.def.decke){ kopf('Höhe'); ['Tief','Mittel','Hoch'].forEach((t,i)=>kn(t,'Hängt '+t.toLowerCase(),c.ho===i,()=>{ setzen({ho:i}); it._yz=hangHoehe(it,it.x,it.z); it._sw=0.6; it._swp=-time*2.6; tick(i*2+1); })); }
  kopf(c.au?'Automatik: leuchtet nur nachts':'Dieses Licht');
  kn('🌙 Auto','Automatik: nachts an, tagsüber aus',!!c.au,()=>{ setzen({au:c.au?0:1,on:1}); klick(!!c.au); });
  kn('✋','Umstellen',false,()=>{ leisteZu(); pickItem(it); dragging.sticky=true; });
  kn('⧉','Für alle „'+it.def.name+'“ übernehmen',false,()=>{ const L=items.filter(q=>q!==it&&q.type===it.type&&q.cfg); welle(L,(q,i)=>{ const ho=q.cfg.ho; Object.assign(q.cfg,c,{ho}); },it); if(!L.length) sfx.nope(); });
  kn('📦','Zurück in die Lichter-Kiste',false,()=>{ leisteZu(); if(it.above) return; detach(it); verpuffen(it,true); saveGame(); });
}
function setzen(x){ const it=leiste.it; if(!it) return; Object.assign(it.cfg,x); leiste.t=0; it._w=null; merken(it); leisteMalen(); }
function schalten(it,zug){ const c=it.cfg; c.on=c.on?0:1; if(c.on&&c.au&&!S.night) c.au=0; it._pop=c.on?1:0; it._wart=0; klick(!!c.on); if(it.def.decke){ it._sw=Math.max(it._sw,0.35); it._swp=-time*2.6; } if(zug){ elS.classList.add('zug'); setTimeout(()=>elS.classList.remove('zug'),150); } merken(it); leiste.t=0; if(leiste.it===it) leisteMalen(); saveGame(); }
elS.onclick=()=>leiste.it&&schalten(leiste.it,true);
el.querySelector('.mehr').onclick=()=>{ el.classList.toggle('auf'); leiste.t=0; tone('triangle',el.classList.contains('auf')?660:520,null,0.08,0.08); leisteFolgt(); };
function helligkeit(n){ const it=leiste.it; if(!it) return; n=clamp(n,1,10); const c=it.cfg; if(n===c.b&&c.on) return; const war=c.on; c.b=n; c.on=1; if(!war) it._pop=0.6; tone('sine',ton(n-1),null,0.22,0.075); merken(it); leiste.t=0; leisteMalen(); }
{ let zieht=false; const von=e=>{ const r=elH.getBoundingClientRect(); helligkeit(Math.ceil((e.clientX-r.left)/r.width*10)); };
  elH.addEventListener('pointerdown',e=>{ audioInit(); zieht=true; try{ elH.setPointerCapture(e.pointerId); }catch(_){ } von(e); }); elH.addEventListener('pointermove',e=>{ if(zieht) von(e); }); for(const n of ['pointerup','pointercancel']) elH.addEventListener(n,()=>{ zieht=false; }); }
el.addEventListener('pointerenter',()=>{ leiste.ueber=true; }); el.addEventListener('pointerleave',()=>{ leiste.ueber=false; leiste.t=0; });
let lzeit=0;
function leisteFolgt(){
  const it=leiste.it, jetzt=performance.now(), dt=Math.min(0.1,(jetzt-lzeit)/1000); lzeit=jetzt; if(!it) return;
  if(!items.includes(it)||it.state!=='placed'||petDrag||dragging){ leisteZu(); return; }
  if(!leiste.ueber){ leiste.t+=dt; if(leiste.t>(el.classList.contains('auf')?9:6)){ leisteZu(); return; } }
  const w=el.offsetWidth, h=el.offsetHeight, P=(y)=>{ v1.set(it.x,y,it.z).project(camera); return [(v1.x*0.5+0.5)*innerWidth,(-v1.y*0.5+0.5)*innerHeight]; };
  const o=P(it.y+it.h+0.15), u=P(it.y-0.1); let x=o[0]-w/2, y=o[1]-h-14; if(y<54) y=u[1]+16; if(y+h>innerHeight-8){ y=clamp(o[1]-h/2,54,innerHeight-h-8); x=o[0]+46; if(x+w>innerWidth-8) x=o[0]-w-46; }
  el.style.transform='translate('+Math.round(clamp(x,8,innerWidth-w-8))+'px,'+Math.round(y)+'px)';
}

/* ---------- Auswahl in der Lichter-Kiste und Stimmungen ---------- */
const wahl=document.createElement('div'); wahl.id='lichtw'; wahl.className='zu'; wahl.hidden=true; document.body.appendChild(wahl);
let offenL=-1; const wahlOffen=()=>offenL===levelIdx&&!wahl.hidden;
const STIMM=[
  ['An','#fff','#ffd86b',c=>{ c.on=1; c.au=0; }],['Aus','#4a4460','transparent',c=>{ c.on=0; }],['🌙 Auto',null,null,c=>{ c.on=1; c.au=1; }],
  ['Gemütlich','#ffb45a','#ffb45a',c=>{ Object.assign(c,{on:1,f:1,b:6,fx:2}); }],['Kerzenschein','#ff8a2a','#ff8a2a',c=>{ Object.assign(c,{on:1,f:3,b:5,fx:1}); }],['Mondschein','#8ab0ff','#5a9cff',c=>{ Object.assign(c,{on:1,f:7,b:5,fx:0}); }],
  ['Bunt','conic-gradient(#ff5a48,#ffd86b,#86f07a,#5ae6e0,#5a9cff,#a87cff,#ff78c0,#ff5a48)','#ff78c0',(c,i)=>{ Object.assign(c,{on:1,f:[5,8,3,6,9,4,7][i%7],b:8,fx:0}); }],['Traumhaft','linear-gradient(#ff78c0,#5a9cff)','#a87cff',(c,i)=>{ Object.assign(c,{on:1,f:[6,5,8][i%3],b:7,fx:i%2?3:4}); }],['Original','#fff3d6','#ffe9b8',(c,i,it)=>{ Object.assign(c,{on:1,f:0,b:8,fx:BY[it.type].fx||0,fo:BY[it.type].beam?1:0,re:1}); }]];
// breitet sich wie eine Welle aus, jedes Licht mit einem leisen Ton
function welle(L,fn,von){ const q=von||kiste()||{x:0,z:0}; L=L.map(it=>({it,d:Math.hypot(it.x-q.x,it.z-q.z)})).sort((a,b)=>a.d-b.d);
  L.forEach((e,i)=>{ const it=e.it; it._wart=0; it._w={t:0.05+e.d*0.085+i*0.03,fn(){ fn(it,i); it._pop=it.cfg.on?0.9:0; tone('sine',ton(it.cfg.on?i%11:10-i%11),null,0.4,0.05); if(leiste.it===it) leisteMalen(); if(i===L.length-1) saveGame(); }}; }); }
const bilder={};
function vorschau(){
  const L=HSM_LICHTMODELLE.filter(m=>m.lv===levelIdx&&!bilder[m.key]); if(!L.length) return;
  let r; try{ r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}); }catch(e){ return; }
  r.setPixelRatio(1); r.setSize(176,176,false); const sc=new T.Scene(), cam=new T.OrthographicCamera(-1,1,1,-1,0.1,50); cam.layers.enable(1); sc.add(new T.HemisphereLight(0xffffff,0x8a78b0,0.75)); const s=new T.DirectionalLight(0xffffff,0.55); s.position.set(3,6,5); sc.add(s);
  for(const m of L){ const g=new T.Group(); bau(g,m,0); sc.add(g); const rig=g.userData.rig; for(const f of rig.A) f(1.3,0.016,1); malen(rig,new T.Color(m.c),0.95,0,1.3); g.rotation.y=m.mount==='w'?0.35:0.5; g.updateMatrixWorld(true);
    const b=new T.Box3().setFromObject(g), c=b.getCenter(new V3()), d=b.getSize(new V3()), k=Math.max(d.y*0.9+d.z*0.3,d.x,0.5)*0.56; cam.left=-k; cam.right=k; cam.top=k; cam.bottom=-k; cam.updateProjectionMatrix(); cam.position.set(c.x,c.y+4,c.z+9); cam.lookAt(c);
    r.render(sc,cam); bilder[m.key]=r.domElement.toDataURL('image/png'); sc.remove(g); g.traverse(o=>{ if(o.isMesh){ o.geometry.dispose(); if(o.material!==OUT_MAT) o.material.dispose(); } }); }
  r.dispose(); if(r.forceContextLoss) r.forceContextLoss();
}
function wahlAuf(){
  vorschau(); offenL=levelIdx; wahl.innerHTML=''; leisteZu();
  const kopf=document.createElement('div'); kopf.className='kopf'; kopf.innerHTML='<b>Lichter-Kiste</b>'; wahl.appendChild(kopf);
  STIMM.forEach(([t,f,gl,fn])=>{ const b=document.createElement('button'); if(f) b.innerHTML='<em style="--f:'+f+';--g:'+gl+'"></em>'; b.appendChild(document.createTextNode(t)); b.title='Für alle Lichter im Raum'; b.onclick=()=>{ audioInit(); const L=items.filter(i=>istLicht(i)&&i.state==='placed'); if(!L.length){ sfx.nope(); return; } klick(t!=='Aus'); welle(L,(it,i)=>{ fn(it.cfg,i,it); merken(it); }); }; kopf.appendChild(b); });
  const x=document.createElement('button'); x.className='x'; x.textContent='✕'; x.title='Schließen (Esc)'; x.onclick=()=>wahlZu(true); kopf.appendChild(x);
  const reihe=document.createElement('div'); reihe.className='reihe'; wahl.appendChild(reihe);
  for(const m of HSM_LICHTMODELLE) if(m.lv===levelIdx){ const b=document.createElement('button'); b.style.setProperty('--f',hexc(m.c)); b.dataset.k=m.key; b.title={t:'Tisch oder Boden',b:'Boden',w:'Wand',d:'Hängt von der Decke'}[m.mount]; const im=new Image(); im.src=bilder[m.key]||''; im.alt=''; im.draggable=false; b.append(im,document.createTextNode(m.name)); b.addEventListener('pointerdown',e=>nehmen(m,e)); reihe.appendChild(b); }
  wahl.hidden=false; void wahl.offsetWidth; wahl.classList.remove('zu'); document.body.classList.add('lichtwahl');
  const k=kiste(); if(k) k._pop=1; noise(0.18,0.12,'bandpass',900,0); [523,659,784,1047].forEach((f,i)=>tone('sine',f,null,0.5,0.05,0.05+i*0.05));
}
function wahlZu(ton_){ if(offenL<0) return; offenL=-1; wahl.classList.add('zu'); document.body.classList.remove('lichtwahl'); setTimeout(()=>{ if(offenL<0) wahl.hidden=true; },330); if(ton_){ noise(0.09,0.16,'lowpass',500,0); tone('sine',196,150,0.16,0.14); } }
let ausWahl=null;
function nehmen(m,e){
  if(e.button!==0||dragging||petDrag) return; e.preventDefault(); audioInit(); try{ e.target.releasePointerCapture(e.pointerId); }catch(_){ }
  const z=zuletzt[m.key], it=createItem(m.key+':'+(z?z.v:0)); it.cfg=Object.assign(neu(m),z&&z.c,{on:1}); it.yaw=0; it.group.rotation.y=0; it.fromBox=true; const k=kiste(); it.group.position.set(k?k.x:0,(k?k.y:0)+1.2,k?k.z:0);
  setNdc(e); startDrag(it); tone('sine',ton(5),null,0.3,0.05); ausWahl={y:wahl.getBoundingClientRect().top,typ:e.pointerType}; wahl.classList.add('zu');
}
addEventListener('pointermove',e=>{ if(ausWahl&&dragging&&e.target!==canvas) setNdc(e); },true);
addEventListener('pointerup',e=>{
  if(!ausWahl||!dragging) return;
  if(!dragging.sticky&&(e.clientY>ausWahl.y||e.pointerType==='touch'||performance.now()-dragging.t0<300)){ dragging.sticky=true; e.stopImmediatePropagation(); }
},true);
// nach dem Ablegen kommt die Auswahl wieder hoch
const _frameCheck=updateHover; updateHover=function(dt){ _frameCheck(dt); if(ausWahl&&!dragging){ ausWahl=null; if(offenL===levelIdx){ wahl.hidden=false; wahl.classList.remove('zu'); } } };

/* ---------- Eingaben ---------- */
let druck=null;
addEventListener('pointerdown',e=>{
  if(e.target!==canvas||e.button!==0||!aktiv()) return; if(dragging||petDrag) return;
  setNdc(e); const o=pickAtPointer(), it=o&&o.item;
  if(it&&it.state==='placed'&&eigen(it)){ audioInit(); druck={it,x:e.clientX,y:e.clientY}; if(leiste.it&&leiste.it!==it) leisteZu(); e.stopImmediatePropagation(); return; }
  leisteZu();
},true);
addEventListener('pointermove',e=>{ if(!druck||Math.hypot(e.clientX-druck.x,e.clientY-druck.y)<=7) return; const it=druck.it; druck=null; if(it.state!=='placed'||!items.includes(it)) return; leisteZu(); if(istKiste(it)) wahlZu(); setNdc(e); pickItem(it); },true);
addEventListener('pointerup',e=>{ if(!druck||e.button!==0) return; const it=druck.it; druck=null; if(it.state!=='placed'||!items.includes(it)) return;
  if(istKiste(it)){ if(wahlOffen()) wahlZu(true); else wahlAuf(); return; }
  if(leiste.it===it) schalten(it,true); else { leisteAuf(it); tone('triangle',880,1100,0.07,0.09); it._pop=Math.max(it._pop,0.4); }
},true);
addEventListener('blur',()=>{ druck=null; });
addEventListener('wheel',e=>{ if(!leiste.it||dragging) return; let hier=el.contains(e.target); if(!hier&&e.target===canvas){ const o=pickAtPointer(); hier=!!(o&&o.item===leiste.it); } if(!hier) return; e.preventDefault(); e.stopImmediatePropagation(); helligkeit(leiste.it.cfg.b+(e.deltaY<0?1:-1)); },{capture:true,passive:false});
function naechsteFarbe(it){ const g=it.group; it.v=(it.v+1)%VARIANTS[it.type].length; for(let i=g.children.length-1;i>=0;i--) g.remove(g.children[i]); buildItem(g,it.type,it.v); sfx.pop(); puff(g.position.x,g.position.y+it.h*0.5,g.position.z,0.5); }
addEventListener('keydown',e=>{ if(e.code==='KeyF'&&dragging&&istLicht(dragging.item)){ e.stopImmediatePropagation(); if(!e.repeat) naechsteFarbe(dragging.item); } },true);
const _gate=window.HSM_KEYGATE;
window.HSM_KEYGATE=e=>{ if(e.key==='Escape'&&!dragging&&!document.body.classList.contains('menu')){ if(leiste.it){ leisteZu(); return true; } if(wahlOffen()){ wahlZu(true); return true; } } return _gate?_gate(e):false; };

window.HSM_LICHT={BY,nehmen,welle,wahlAuf,wahlZu,leisteAuf,leisteZu,schalten,stellen,vorschau,naechsteFarbe,bilder,plaetze,get lampen(){ return lampen; },get leiste(){ return leiste; }};
})();
