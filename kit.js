'use strict';
/* =========================================================
   Baukasten für alle Räume: eigene Grundrisse, stellbare Möbel
   mit Varianten, Ansicht zum Verschieben, Stimmung und Licht
   ========================================================= */
const KIT=(()=>{
const RX=Math.PI/2, HOME=HSM_NAH.HOME;
const YAW={S:0,SE:Math.PI/4,E:RX,NE:Math.PI*3/4,N:Math.PI,NW:-Math.PI*3/4,W:-RX,SW:-Math.PI/4}, FACE_ORDER=['S','SE','E','NE','N','NW','W','SW'];
const ROOMS={}, MOBEL={};
let placed=[], amb=null;
const lst=s=>{ const out=[]; for(const p of s.split(',')){ const [t,c]=p.split('*'); for(let i=0;i<(+c||1);i++) out.push(t); } return out; };

/* ---------- Gegenstände und Möbel anmelden ---------- */
const it=(key,name,r,h,build,o)=>{ ITEMDEF[key]=Object.assign({name,r,h,build},o||{}); };
const col=(key,base,others)=>{ VARIANTS[key]=[{},...pairs(base,others)]; };
CATS.moebel={label:'Möbel',types:''};
/* lokal: Vorderseite = +z. surf: [y, x0, x1, z0, z1, Höhe darüber, Fach mit Rastplätzen]
   base/alts: Farben der ersten Variante und was sie in den anderen wird; draw bekommt die Variantennummer */
function mobel(key,name,w,d,h,draw,surf,base,alts){
  const r=Math.min(1.3,Math.max(w,d)/2);
  const maps=[null,...(base?pairs(base,alts).map(p=>p.map):[])];
  const vars=maps.map((map,i)=>({r,h,map,build:g=>draw(g,i)}));
  MOBEL[key]={name,w,d,h,surf:surf||[],n:vars.length};
  VARIANTS[key]=vars; ITEMDEF[key]=Object.assign({name,mobel:true},vars[0]);
  CATS.moebel.types+=(CATS.moebel.types?',':'')+key;
}
/* Möbel mit Türen oder Schubladen: make(U,i) baut sie mit cabinet()/drawers(), die Vorschau in der Hand entsteht daraus */
function kasten(key,name,w,d,h,make,base,alts){
  const draw=(g,i)=>{
    const nc=conts.length, ns=surfs.length;
    make({l:g,w,d,f:{id:'schau',name,g},toWorld:()=>({x0:0,x1:0,z0:0,z1:0})},i);
    conts.length=nc; surfs.length=ns; g.traverse(o=>{ delete o.userData.cont; });
  };
  mobel(key,name,w,d,h,draw,[],base,alts);
  MOBEL[key].make=make; MOBEL[key].maps=[null,...(base?pairs(base,alts).map(p=>p.map):[])];
}
const recolor=(g,map)=>{ if(map) g.traverse(m=>{ if(m.isMesh&&m.material!==OUT_MAT&&m.material.color){ const n=map[m.material.color.getHex()]; if(n!==undefined) m.material.color.setHex(n); } }); };
/* Raumpalette: dieselben Farben für ALLE Möbel eines Raums (feste wie aufgestellte).
   Nur kräftige Farben werden getauscht, Grau, Schwarz, Creme, Glühen und (bei Pflanzen) Grün bleiben. Helligkeitsunterschiede bleiben erhalten. */
const palInfo=(m,hex,leaf,relax)=>{
  const c=new T.Color(hex), h={}; c.getHSL(h);
  if(relax?h.l<0.18:(h.l<0.2||(Math.max(c.r,c.g,c.b)-Math.min(c.r,c.g,c.b)<0.14&&h.l<0.55))) return null;   // helle Neutrale (Creme, Weiß, Silber) gehören zur Möbelfarbe, dunkle (Beine, Griffe) nicht
  if(m.material.emissive&&m.material.emissive.getHex()) return null;
  if(leaf&&h.h>0.2&&h.h<0.47) return null;
  return h;
};
const palMeshes=(g,useC0)=>{ const out=[]; g.traverse(m=>{ if(!m.isMesh||m.material===OUT_MAT||!m.material.color||m.material.map) return; const u=m.userData; if(useC0&&u.c0===undefined) u.c0=m.material.color.getHex(); out.push([m,useC0?u.c0:m.material.color.getHex()]); }); return out; };
// Farbschema je Palettenfarbe: Haupt-, Akzent- und Detailfarbe, dazu passende Veredelung für Metall, Holz und Weiß.
// Hergeleitet aus der Farbe selbst, damit alle Möbel einer Farbe im Raum denselben Stil haben.
function palScheme(hex){
  const P={}; new T.Color(hex).getHSL(P); const warm=P.h<0.17||P.h>0.88, wrap=x=>(x%1+1)%1;
  return {main:P,
    accent:{h:wrap(P.h+(warm?0.06:-0.06)),s:Math.min(0.55,P.s*0.6),l:Math.min(0.86,Math.max(0.72,P.l+0.25))},
    detail:{h:wrap(P.h+(warm?-0.05:0.05)),s:Math.min(0.75,P.s*0.85),l:Math.max(0.22,P.l-0.24)},
    metal:warm?{h:0.11,s:0.45,l:0.6}:{h:wrap(P.h),s:0.08,l:0.74},   // warm: Messing, kühl: Silber mit Hauch der Farbe
    wood:warm?{dh:0.0,ds:1.05,dl:-0.04}:{dh:0.005,ds:0.75,dl:0.08}, // warm: dunkleres Holz, kühl: helles Holz
    cream:{h:P.h,s:0.22}};
}
const palKind=(m,hex,leaf)=>{
  if(m.material.emissive&&m.material.emissive.getHex()) return null;
  const c=new T.Color(hex), h={}; c.getHSL(h); const ch=Math.max(c.r,c.g,c.b)-Math.min(c.r,c.g,c.b);
  if(leaf&&h.h>0.2&&h.h<0.47) return null;
  if(h.h>0.47&&h.h<0.64&&h.l>0.76) return null;   // Spiegel und Glas behalten ihre Glasfarbe
  if(ch<0.14) return h.l<0.16?null:h.l>0.72?['cream',h]:['metal',h];
  if(h.h>0.03&&h.h<0.13&&h.l<0.74&&h.s<0.8) return ['wood',h];
  return ['col',h];
};
function palApply(g,hex,useC0,leaf){
  const list=palMeshes(g,useC0), S=palScheme(hex);
  const vol=m=>{ const gm=m.geometry; let A=gm.userData.area;   // echte Oberfläche (sichtbarer Anteil eines Teils)
    if(A===undefined){ A=0; const P=gm.attributes.position, I=gm.index, n=I?I.count:P.count, va=new T.Vector3(), vb=new T.Vector3(), vc=new T.Vector3();
      for(let i=0;i<n;i+=3){ const i0=I?I.getX(i):i, i1=I?I.getX(i+1):i+1, i2=I?I.getX(i+2):i+2; va.fromBufferAttribute(P,i0); vb.fromBufferAttribute(P,i1); vc.fromBufferAttribute(P,i2); A+=vb.sub(va).cross(vc.sub(va)).length()/2; }
      gm.userData.area=A; }
    const sc=Math.abs(m.scale.x*m.scale.y*m.scale.z)**(2/3); return Math.max(0.0001,A*sc/2); };
  const ent=list.map(([m,c])=>{ const k=palKind(m,c,leaf); return k&&{m,c,k:k[0],h:k[1],v:vol(m)}; }).filter(Boolean);
  if(!ent.length) return;
  // Farbfamilien (ähnlicher Farbton) nach Größe ordnen: 1. Haupt-, 2. Akzent-, weitere Detailfarbe
  const sum=k=>ent.filter(e=>e.k===k).reduce((a,e)=>a+e.v,0), vc=sum('col'), vw=sum('wood'), vm=sum('metal');
  // nur winzige farbige Teile: dann trägt das größte Material (Holz, Stein/Metall) die Hauptfarbe
  let pool=ent.filter(e=>e.k==='col');
  if(vc<0.25*Math.max(vw,vm)) pool=vw>=vm?ent.filter(e=>e.k==='wood'):ent.filter(e=>e.k==='metal');
  if(!pool.length) pool=ent.filter(e=>e.k==='wood'); if(!pool.length) pool=ent.filter(e=>e.k==='metal'); if(!pool.length) pool=ent;
  const fam=[]; for(const e of pool){ const f=fam.find(f=>Math.min(Math.abs(f.h.h-e.h.h),1-Math.abs(f.h.h-e.h.h))<0.05&&Math.abs(f.h.s-e.h.s)<0.3); if(f){ f.list.push(e); f.v+=e.v; } else fam.push({h:e.h,list:[e],v:e.v}); }
  fam.sort((a,b)=>b.v-a.v);
  const role=new Map(); fam.forEach((f,i)=>{ const R=i===0?S.main:i===1?S.accent:S.detail; const ref=f.list.reduce((a,b)=>b.v>a.v?b:a).h; for(const e of f.list) role.set(e,{R,ref}); });
  const set=(m,h,s,l)=>m.material.color.setHSL(h,Math.max(0,Math.min(1,s)),Math.min(0.93,Math.max(0.08,l)));
  for(const e of ent){
    const r=role.get(e);
    if(r){ set(e.m,r.R.h,r.R.s,r.R.l+(e.h.l-r.ref.l)*0.9); continue; }
    if(e.k==='metal'){ const M=S.metal; set(e.m,M.h,M.s*Math.min(1,e.h.l/0.55),e.h.l+(M.l-0.65)*0.4); }
    else if(e.k==='wood'){ const W=S.wood; set(e.m,e.h.h+W.dh,e.h.s*W.ds,e.h.l+W.dl); }
    else if(e.k==='cream'){ set(e.m,S.cream.h,S.cream.s*(1-e.h.l)*2.5,e.h.l); }
    else if(e.k==='col'){ set(e.m,S.detail.h,S.detail.s,S.detail.l+(e.h.l-0.5)*0.5); }
  }
}
const palTintable=g=>palMeshes(g,true).some(([m,c])=>palKind(m,c,false));
function palette(n,list,leaf){
  const d=ROOMS[n]; d.palette=list; d.leaf=leaf||[];
  for(const key of new Set(lst(d.items).filter(k=>MOBEL[k]))){
    const vs=VARIANTS[key], b=vs[0], sig=v=>{ const g=new T.Group(); v.build(g); const a=[]; g.traverse(m=>{ if(m.isMesh) a.push([m.geometry.type,m.position.x,m.position.y,m.position.z,m.scale.x,m.scale.y,m.scale.z,m.rotation.x,m.rotation.y,m.rotation.z].map(x=>typeof x==='number'?Math.round(x*50):x).join(':')); }); return a.join('|'); }, s0=sig(b);
    // reine Farbvarianten (gleiche Form) fallen aus der F-Reihenfolge, bleiben aber für alte Spielstände baubar
    for(let i=1;i<vs.length;i++) if(sig(vs[i])===s0) vs[i].hide=true;
    for(const [name,hex] of list) vs.push({r:b.r,h:b.h,map:null,label:name,build:b.build,recolor:g=>(d.faerben||palApply)(g,hex,false,d.leaf.includes(key),key)});
    MOBEL[key].n=vs.length;
  }
}
const legs=(g,w,d,h,c,t)=>[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>bx(g,t||0.12,h,t||0.12,c,a*(w/2-0.12),h/2,b*(d/2-0.12),{out:0.03}));
const ring=(g,r,t,c,x,y,z,flat,o)=>add(g,new T.TorusGeometry(r,t,6,22),c,x,y,z,Object.assign({r:flat?[RX,0,0]:[0,0,0],out:0.02},o||{}));

/* ---------- Kleidung hängend: Bügel oben bei y=0, Stoff flach quer zur Stange (dünn in x) ---------- */
const hanger=(g,c)=>{ add(g,new T.TorusGeometry(0.06,0.014,5,12,Math.PI*1.3),c||0x8d96a8,0,0.0,0,{r:[0,RX,0],out:0}); stick(g,[0,-0.06,0],[0,-0.16,-0.26],0.022,0xc99a63); stick(g,[0,-0.06,0],[0,-0.16,0.26],0.022,0xc99a63); };
window.HSM_HANGER=hanger;
HANG.shirt=g=>{ hanger(g); bx(g,0.1,0.72,0.62,0x4da6ff,0,-0.54,0); [-1,1].forEach(k=>bx(g,0.09,0.32,0.2,0x4da6ff,0,-0.3,k*0.38,{r:[k*0.5,0,0]})); bx(g,0.11,0.04,0.22,0xffffff,0,-0.2,0,{out:0}); sp(g,0.13,0xffd86b,0,-0.5,0,{s:[0.42,1,1],out:0}); };
HANG.jeans=g=>{ hanger(g,0xc99a63); bx(g,0.06,0.08,0.56,0x8c5a32,0,-0.2,0,{out:0.02}); [-0.15,0.15].forEach(z=>bx(g,0.1,1.0,0.25,0x4d74b0,0,-0.74,z)); bx(g,0.11,0.24,0.56,0x5a86c6,0,-0.35,0); };
HANG.schal=g=>{ hanger(g); [-0.12,0.12].forEach((z,k)=>{ bx(g,0.06,0.9-k*0.2,0.22,0xc0553a,0.02*(k?1:-1),-0.6+k*0.1,z); [0.2,0.45].forEach(f=>bx(g,0.07,0.07,0.23,0xf4e2c0,0.02*(k?1:-1),-0.2-f*(0.9-k*0.2),z,{out:0})); }); };
HANG.gewand=g=>{ hanger(g,0xf2c14e); bx(g,0.12,1.5,0.66,0x6a3a8a,0,-0.92,0); add(g,new T.CylinderGeometry(0.2,0.42,0.5,4,1),0x6a3a8a,0,-1.5,0,{r:[0,Math.PI/4,0],s:[0.35,1,1.2]}); [-1,1].forEach(k=>bx(g,0.1,0.7,0.2,0x8a52aa,0,-0.6,k*0.42,{r:[k*0.25,0,0]})); bx(g,0.13,1.4,0.08,0xf2c14e,0,-0.9,0,{out:0}); };
HANG.kettenhemd=g=>{ hanger(g,0x55586a); bx(g,0.12,0.82,0.66,0x8d96a8,0,-0.6,0); [-1,1].forEach(k=>bx(g,0.1,0.42,0.2,0x8d96a8,0,-0.36,k*0.42,{r:[k*0.45,0,0]})); for(let i=0;i<6;i++) bx(g,0.13,0.02,0.64,0xb8c2d0,0,-0.28-i*0.12,0,{out:0}); };

/* ---------- Bausteine für Räume ---------- */
function liveCanvas(w,h,draw){ const c=document.createElement('canvas'); c.width=w; c.height=h; const g=c.getContext('2d'); draw(g,w,h,0); const t=new T.CanvasTexture(c); t.magFilter=T.NearestFilter; t.minFilter=T.NearestFilter; const o={t,draw:s=>{ draw(g,w,h,s); t.needsUpdate=true; }}; if(amb) amb.windows.push(o); return o; }
const screen=(parent,tex,w,h,x,y,z,ry)=>{ const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex.t||tex})); p.position.set(x,y,z); p.rotation.y=ry||0; parent.add(p); return p; };
const deco=(x,z,ry,tap,parent)=>{ const g=new T.Group(); g.position.set(x,0,z); g.rotation.y=ry||0; if(tap) g.userData.tap=tap; (parent||world).add(g); return g; };
const block=(x0,x1,z0,z1)=>blocked.push({x0,x1,z0,z1});
const quiet=()=>muted||!AC||AC.state!=='running';
const floorFor=h=>({id:'boden',furn:null,tag:'boden',kind:'floor',y:0,x0:ROOM.x0,x1:ROOM.x1,z0:ROOM.z0,z1:ROOM.z1,clear:h||99});

/* Raum mit beliebigem (nach außen gewölbtem) Grundriss: je Kante eine Wand */
function polyShell(o){
  const pts=o.pts, xs=pts.map(p=>p[0]), zs=pts.map(p=>p[1]);
  ROOM={x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs),h:o.h,poly:pts,edges:[]};
  const cx=xs.reduce((a,b)=>a+b,0)/pts.length, cz=zs.reduce((a,b)=>a+b,0)/pts.length;
  const shape=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));
  const ftex=ctex(64,64,o.floor,1/o.tile,1/o.tile);
  const fm=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshStandardMaterial(Object.assign({map:ftex,roughness:0.9},sunk(4000))));
  fm.rotation.x=-RX; fm.receiveShadow=true; world.add(fm);
  const slab=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:0.6,bevelEnabled:false}),mat(o.slab,sunk(8000)));
  slab.rotation.x=-RX; slab.position.y=-0.61; world.add(slab);
  const out=[];
  pts.forEach((p,i)=>{
    const q=pts[(i+1)%pts.length], dx=q[0]-p[0], dz=q[1]-p[1], len=Math.hypot(dx,dz), mx=(p[0]+q[0])/2, mz=(p[1]+q[1])/2;
    let nx=-dz/len, nz=dx/len; if((cx-mx)*nx+(cz-mz)*nz<0){ nx=-nx; nz=-nz; }
    if(Math.abs(nx)<1e-6) nx=0; if(Math.abs(nz)<1e-6) nz=0;
    ROOM.edges.push({x:mx,z:mz,nx,nz});
    if(o.open&&o.open.includes(i)) return;
    const h=o.hs&&o.hs[i]!==undefined?o.hs[i]:o.h;
    const g=new T.Group(); world.add(g);
    const f=new T.Group(); f.position.set(mx,0,mz); f.rotation.y=Math.atan2(nx,nz); g.add(f);
    const mats=[0,1,2,3,4,5].map(()=>mat(o.wallBase));
    mats[4]=new T.MeshStandardMaterial({map:ctex(32,64,o.wall,len/1.6,1),roughness:0.95}); mats[2]=mat(o.trim);
    const m=new T.Mesh(new T.BoxGeometry(len+0.12,h,0.4),mats); m.position.set(0,h/2,-0.2); m.receiveShadow=true; f.add(m);
    if(o.skirt!==0) bx(f,len,0.35,0.12,o.skirt||0xfff7ea,0,0.17,0.06,{cast:false,out:0.02});
    walls.push({g,n:new T.Vector2(nx,nz),m:mats[4],geo:{o:{x:mx,z:mz},t:{x:nz,z:-nx},a:-len/2,b:len/2,h}});
    out[i]={g,f,len,h,nx,nz,x:mx,z:mz,block:(u0,u1,y0,y1)=>wallBlocks.push({g,u0,u1,y0,y1})};
  });
  floorSurf=floorFor();
  return out;
}
/* Erhöhte Decks: von achtern nach vorn [{y,a,b}] mit Grenzen in x; rand = Platz für Geländer und Stirnwand beiderseits der Stufe.
   Der Bereich mit y=0 ist der gewohnte Boden (floorSurf) */
function stufen(list,treppen,rand){
  const P=ROOM.poly, r=rand||{oben:0.3,unten:0.25}; ROOM.treppen=treppen||[];
  ROOM.stufen=list.map((q,i)=>{
    const L=list[i-1], R=list[i+1], x0=q.a+(L?(L.y<q.y?r.oben:r.unten):0), x1=q.b-(R?(R.y<q.y?r.oben:r.unten):0); let poly=P;
    for(const [X,s] of [[x0,1],[x1,-1]]){ const out=[]; poly.forEach((p,k)=>{ const n=poly[(k+1)%poly.length], a=(p[0]-X)*s, b=(n[0]-X)*s; if(a>=0) out.push(p); if((a>0&&b<0)||(a<0&&b>0)){ const t=a/(a-b); out.push([X,p[1]+(n[1]-p[1])*t]); } }); poly=out; }
    const cx=poly.reduce((a,p)=>a+p[0],0)/poly.length, cz=poly.reduce((a,p)=>a+p[1],0)/poly.length;
    const edges=poly.map((p,k)=>{ const n=poly[(k+1)%poly.length], dx=n[0]-p[0], dz=n[1]-p[1], l=Math.hypot(dx,dz); if(l<1e-3) return null; let nx=-dz/l, nz=dx/l; const mx=(p[0]+n[0])/2, mz=(p[1]+n[1])/2; if((cx-mx)*nx+(cz-mz)*nz<0){ nx=-nx; nz=-nz; } if(Math.abs(nx)<1e-6) nx=0; if(Math.abs(nz)<1e-6) nz=0; return {x:mx,z:mz,nx,nz}; }).filter(Boolean);
    const surf=q.y?Object.assign(floorFor(),{id:'deck'+i,y:q.y,stufe:i}):floorSurf; surf.x0=x0; surf.x1=x1;
    return Object.assign({},q,{x0,x1,poly,edges,surf});
  });
  for(const w of walls) if(w.geo) w.boden=hoeheAn(w.geo.o.x,w.geo.o.z);
}
let ZONE=null;   // Deck, auf dem gerade gestellt wird
const inPoly=(x,z,r)=>ROOM.edges.every(e=>(x-e.x)*e.nx+(z-e.z)*e.nz>=r-1e-6);
function pushIn(x,z,r){ for(let k=0;k<3;k++) for(const e of ROOM.edges){ const d=(x-e.x)*e.nx+(z-e.z)*e.nz; if(d<r){ x+=e.nx*(r-d); z+=e.nz*(r-d); } } return {x,z}; }
const _isBlocked=isBlocked;
isBlocked=function(x,z,rad){ return _isBlocked(x,z,rad)||(!!ROOM.edges&&!inPoly(x,z,rad)); };
const _resolveAt=resolveAt;
resolveAt=function(item,s,x,z){
  if((s.kind!=='floor'&&s.kind!=='rug')||(!ROOM.edges&&istTut())) return _resolveAt(item,s,x,z);
  const go=(x,z,n)=>{ let rs; for(let k=0;k<n;k++){ const p=ROOM.edges?pushIn(x,z,item.r):{x,z}; rs=_resolveAt(item,s,p.x,p.z); if(ROOM.edges&&!inPoly(rs.x,rs.z,item.r*0.7)) rs.ok=false; if(rs.ok) break; x=rs.x; z=rs.z; } return rs; };
  const first=go(x,z,!istTut()?4:1); if(first.ok||istTut()) return first;
  // eingeklemmt zwischen Wand und Möbel: nächste freie Stelle drum herum
  let best=null;
  for(const r of [0.3,0.6,0.9]) for(let k=0;k<12;k++){ const rs=go(x+Math.cos(k/12*TAU)*r,z+Math.sin(k/12*TAU)*r,2); if(!rs.ok) continue; const d=Math.hypot(rs.x-x,rs.z-z); if(d<1.1&&(!best||d<best.d-1e-6)) best=Object.assign(rs,{d}); }
  return best||first;
};
const _boxSpot=boxSpot;
boxSpot=function(){
  if(!ROOM.edges) return _boxSpot();
  let best=null;
  for(let x=ROOM.x0+1.2;x<=ROOM.x1-1.2;x+=0.4) for(let z=ROOM.z0+1.1;z<=ROOM.z1-1.1;z+=0.4){
    const d=Math.hypot(x-BOXC.x,z-BOXC.z); if(best&&d>=best.d) continue;
    if(!inPoly(x,z,1.0)||hoeheAn(x,z)>0||boxes.some(b=>Math.hypot(x-b.x,z-b.z)<2.6)) continue;
    if(blocked.some(r=>x+1.05>r.x0&&x-1.05<r.x1&&z+0.85>r.z0&&z-0.85<r.z1)) continue;
    best={x,z,d};
  }
  return best||randFreePoint(0.9);
};

/* ---------- Wände in beliebiger Lage ---------- */
function geo(w){
  if(w.geo) return w.geo;
  const nx=w.n.x, nz=w.n.y;
  if(nx!==0){ const face=w.face!==undefined?w.face:-nx*ROOM.x1; return w.geo={o:{x:face,z:0},t:{x:0,z:1},a:w.u0??ROOM.z0,b:w.u1??ROOM.z1,h:w.h??ROOM.h}; }
  const face=w.face!==undefined?w.face:-nz*ROOM.z1; return w.geo={o:{x:0,z:face},t:{x:1,z:0},a:w.u0??ROOM.x0,b:w.u1??ROOM.x1,h:w.h??ROOM.h};
}
const along=(G,x,z)=>(x-G.o.x)*G.t.x+(z-G.o.z)*G.t.z;
// Türen in schrägen Wänden: aus der achsparallelen Hülle wieder das echte Rechteck vor der Tür machen
function fitDoors(){
  if(!ROOM.edges||istTut()) return;
  for(const b of blocked){
    if(!b.door||b.o) continue;
    const x=(b.x0+b.x1)/2, z=(b.z0+b.z1)/2; let e=null, g=1;
    for(const q of ROOM.edges){ const d=(x-q.x)*q.nx+(z-q.z)*q.nz; if(d<g){ g=d; e=q; } }
    if(!e||Math.abs(e.nx*e.nz)<1e-6) continue;   // gerade Wand oder Falltür: passt schon
    const ax=Math.abs(e.nx), az=Math.abs(e.nz), hw=az>ax?((b.x1-b.x0)/2-g*ax)/az:((b.z1-b.z0)/2-g*az)/ax;
    Object.assign(b,{o:{x,z},t:{x:e.nz,z:-e.nx},n:{x:e.nx,z:e.nz},hw,hd:g});
  }
}
/* Was hängt wo an der Wand? Es zählt jedes einzelne Bauteil eines Möbels, nicht seine ganze Hülle: über dem Klavier,
   neben der Lehne oder hinter einem niedrigen Möbel bleibt die Wand frei, solange sich nichts berührt. */
const HOCH=2.3, FERN=1.5;   // ab HOCH (Schränke, Regale) sperrt auch, was bis 0,6 vor der Wand steht
function bauteile(g,yaw){   // Quader aller Teile in der Drehung des Möbels (nicht achsparallel, sonst sperrt ein schräges Möbel viel zu viel Wand)
  const c=Math.cos(yaw), s=Math.sin(yaw), v=new T.Vector3(), out=[];
  g.traverse(m=>{
    if(!m.geometry||m.material===OUT_MAT) return; if(!m.geometry.boundingBox) m.geometry.computeBoundingBox();
    const b=m.geometry.boundingBox; let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9,y0=1e9,y1=-1e9;
    for(const x of [b.min.x,b.max.x]) for(const y of [b.min.y,b.max.y]) for(const z of [b.min.z,b.max.z]){
      v.set(x,y,z).applyMatrix4(m.matrixWorld); const a=v.x*c-v.z*s, q=v.x*s+v.z*c;
      a0=Math.min(a0,a); a1=Math.max(a1,a); b0=Math.min(b0,q); b1=Math.max(b1,q); y0=Math.min(y0,v.y); y1=Math.max(y1,v.y);
    }
    out.push({y0,y1,pts:[[a0,b0],[a1,b0],[a1,b1],[a0,b1]].map(([a,b])=>[a*c+b*s,-a*s+b*c])});
  });
  return out;
}
const teileVon=key=>{ const m=MOBEL[key], d=dragging&&dragging.item, v=d&&d.type===key?d.v:0, c=m.teile||(m.teile={}); if(!c[v]){ const g=new T.Group(); buildItem(g,key,v); g.updateMatrixWorld(true); c[v]=bauteile(g,0); } return c[v]; };   // Varianten können andere Formen haben
const anWand=(q,G,nx,nz)=>q.map(([x,z])=>({u:along(G,x,z),d:(x-G.o.x)*nx+(z-G.o.z)*nz}));
function nahTeil(P,tief){   // Stück des Umrisses, das näher als tief an der Wand liegt
  let lo=1e9, hi=-1e9; if(Math.min(...P.map(p=>p.d))<=-1) return null;
  P.forEach((p,i)=>{ const q=P[(i+1)%4]; if(p.d<tief){ lo=Math.min(lo,p.u); hi=Math.max(hi,p.u); }
    if((p.d<tief)!==(q.d<tief)){ const u=p.u+(q.u-p.u)*(tief-p.d)/(q.d-p.d); lo=Math.min(lo,u); hi=Math.max(hi,u); } });
  return hi>=lo?{lo,hi}:null;
}
// Stört das Bauteil b ein Wandding der Größe e bei u,y? Es berührt es oder steht breit davor
function stoert(b,u,y,e){
  if(b.P===undefined) return u+e.hx>b.u0+0.02&&u-e.hx<b.u1-0.02&&y+e.h>b.y0+0.02&&y<b.y1-0.02;
  if(u+e.hx<=b.u0||u-e.hx>=b.u1||y>=b.y1||y+e.h<=b.y0) return false;
  const n=nahTeil(b.P,b.hoch?0.6:e.hz+0.03);
  if(n&&u+e.hx>n.lo+0.02&&u-e.hx<n.hi-0.02&&y+e.h>b.y0+0.02&&y<b.y1-0.02) return true;
  const my=y+e.h/2, f=b.y1-b.y0>0.3&&my>b.y0&&my<b.y1&&nahTeil(b.P,FERN); return !!f&&f.hi-f.lo>0.3&&u>f.lo&&u<f.hi;
}
const _blockWallsAlt=function(){
  world.updateMatrixWorld(true);
  walls.forEach(w=>{
    w.blocks=wallBlocks.filter(b=>b.g===w.g);
    const G=geo(w), nx=w.n.x, nz=w.n.y;
    for(const f of furns){
      const b=new T.Box3().setFromObject(f.g); let gap=1e9, lo=1e9, hi=-1e9;
      for(const x of [b.min.x,b.max.x]) for(const z of [b.min.z,b.max.z]){ gap=Math.min(gap,(x-G.o.x)*nx+(z-G.o.z)*nz); const u=along(G,x,z); lo=Math.min(lo,u); hi=Math.max(hi,u); }
      if(gap<0.6&&gap>-1&&hi>G.a&&lo<G.b) w.blocks.push({u0:lo,u1:hi,y0:b.min.y,y1:b.max.y});
    }
  });
};
blockWalls=function(){
  if(istTut()){ _blockWallsAlt(); return; }   // Tutorial wie gehabt
  fitDoors(); world.updateMatrixWorld(true);
  const H=furns.map(f=>{ const L=bauteile(f.g,f.yaw||0), hoch=L.some(t=>t.y1-(f.y0||0)>HOCH); return {L,hoch}; });
  walls.forEach(w=>{
    w.blocks=wallBlocks.filter(b=>b.g===w.g);
    const G=geo(w), nx=w.n.x, nz=w.n.y;
    for(const {L,hoch} of H) for(const t of L){
      const P=anWand(t.pts,G,nx,nz), n=nahTeil(P,FERN); if(!n||n.hi<=G.a||n.lo>=G.b) continue;
      w.blocks.push({u0:n.lo,u1:n.hi,y0:t.y0,y1:t.y1,P,hoch});
    }
  });
};
// Ausweichschritte an der Wand (bis 1,2), nächste zuerst
const NEBEN=(()=>{ const l=[]; for(let a=-12;a<=12;a++) for(let b=-12;b<=12;b++) if(a||b) l.push([a/10,b/10]); return l.filter(q=>Math.hypot(...q)<=1.2).sort((p,q)=>Math.hypot(...p)-Math.hypot(...q)); })();
wallPlacement=function(item){
  const o=ray.ray.origin, d=ray.ray.direction, e=dimsOf(item); let best=null;
  walls.forEach((w,i)=>{
    const nx=w.n.x, nz=w.n.y, dn=d.x*nx+d.z*nz; if(!w.g.visible||dn>=-1e-4) return;
    const G=geo(w), t=((G.o.x-o.x)*nx+(G.o.z-o.z)*nz)/dn; if(t<=0||(best&&t>=best.t)) return;
    let u=along(G,o.x+d.x*t,o.z+d.z*t); const hy=o.y+d.y*t;
    const giebel=!istTut()&&w.giebel, H=v=>giebel?Math.min(giebel(v-e.hx),giebel(v+e.hx))-0.15:G.h;   // im Giebel reicht die Wand bis unter die Dachbalken
    const B=w.boden||0; if(u<G.a||u>G.b||hy<B||hy>(giebel?giebel(u):G.h)) return;
    const fits=G.b-G.a>=2*e.hx+0.1&&G.h-B-0.1-e.h>=0.4;
    u=fits?clamp(Math.round(u*10)/10,G.a+e.hx+0.05,G.b-e.hx-0.05):(G.a+G.b)/2;
    let y=Math.max(B+0.4,Math.min(Math.round((hy-e.h/2)*10)/10,H(u)-e.h-0.1));
    const hit=(u0,u1,y0,y1)=>u+e.hx>u0+0.02&&u-e.hx<u1-0.02&&y+e.h>y0+0.02&&y<y1-0.02;
    const surfW={id:'wand'+i,furn:null,tag:'wand',kind:'wall',i,wall:w,y,clear:99};
    const full=()=>w.blocks.some(q=>stoert(q,u,y,e))||items.some(q=>{
      if(q===item||!isOn(q)||!q.baseSurf||q.baseSurf.kind!=='wall'||q.baseSurf.i!==i) return false;
      const qe=dimsOf(q), qu=along(G,q.x,q.z); return hit(qu-qe.hx,qu+qe.hx,q.y,q.y+qe.h);
    });
    let used=!fits||full();
    if(used&&fits&&!istTut()){   // knapp daneben ist noch Platz: dorthin rutschen
      const u_=u, y_=y;
      for(const [a,b] of NEBEN){ u=u_+a; y=y_+b; if(u<G.a+e.hx+0.049||u>G.b-e.hx-0.049||y<0.399||y>H(u)-e.h-0.099) continue; if(!full()){ used=false; break; } }
      if(used){ u=u_; y=y_; }
      surfW.y=y;
    }
    const x=G.o.x+G.t.x*u+nx*0.01, z=G.o.z+G.t.z*u+nz*0.01;
    best={valid:!used,reason:used?(fits?'Da ist kein Platz an der Wand':'Dafür ist diese Wand zu klein'):'',x,y,z,yaw:Math.atan2(nx,nz),sup:{kind:'surf',surf:surfW},surf:surfW,wall:true,t};
  });
  if(best) return best;
  const b=surfaceHit(null,null);
  return b?{valid:false,reason:'Das gehört an die Wand',x:b.px,y:b.y,z:b.pz,sup:null,surf:b.cand.surf,t:b.t}:null;
};

/* ---------- Möbel aufstellen, drehen, wechseln, wieder aufnehmen ---------- */
const yawOf=f=>typeof f==='number'?f:YAW[f]||0;
function footprint(m,x,z,face){
  if(typeof face==='number'||(face&&face.length===2)){   // schräg: echte Ecken, Rechteck = umschließender Kasten
    const q=yawOf(face), c=Math.cos(q), s=Math.sin(q), pts=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>[x+a*m.w/2*c+b*m.d/2*s,z-a*m.w/2*s+b*m.d/2*c]);
    const xs=pts.map(p=>p[0]), zs=pts.map(p=>p[1]), x0=Math.min(...xs), x1=Math.max(...xs), z0=Math.min(...zs), z1=Math.max(...zs);
    return {x0,x1,z0,z1,hw:(x1-x0)/2,hd:(z1-z0)/2,pts,ob:{o:{x,z},t:{x:c,z:-s},n:{x:s,z:c},hw:m.w/2,hd:m.d/2}};
  }
  const s=face==='E'||face==='W', hw=(s?m.d:m.w)/2, hd=(s?m.w:m.d)/2; return {x0:x-hw,x1:x+hw,z0:z-hd,z1:z+hd,hw,hd,ob:{o:{x,z},t:{x:1,z:0},n:{x:0,z:1},hw,hd}};
}
const corners=r=>r.pts||[[r.x0,r.z0],[r.x1,r.z0],[r.x0,r.z1],[r.x1,r.z1]];
const overlap=(a,b)=>a.x0<b.x1-0.02&&a.x1>b.x0+0.02&&a.z0<b.z1-0.02&&a.z1>b.z0+0.02&&rectsOverlap(a,b);
function canPlace(key,x,z,face){
  const m=MOBEL[key], r=footprint(m,x,z,face), d=ROOMS[levelIdx], H0=hoeheAn(x,z);
  if(r.x0<ROOM.x0-0.01||r.x1>ROOM.x1+0.01||r.z0<ROOM.z0-0.01||r.z1>ROOM.z1+0.01) return 'Passt nicht in den Raum';
  if(ROOM.edges&&corners(r).some(([a,b])=>!inPoly(a,b,-0.06))) return 'Passt nicht in den Raum';
  if(ROOM.stufen&&corners(r).some(([a])=>zoneAn(a)!==zoneAn(x))) return 'Hier ist eine Stufe';
  if(d.ceil&&corners(r).some(([a,b])=>m.h>d.ceil(a,b))) return 'Zu hoch für die Schräge';
  if(blocked.some(b=>overlap(r,b))) return 'Hier steht schon etwas';
  if(boxes.some(b=>!b.toss&&overlap(r,{x0:b.x-0.7,x1:b.x+0.7,z0:b.z-0.7,z1:b.z+0.7}))) return 'Da steht eine Kiste';
  for(const i of items){
    if(!isOn(i)||!i.baseSurf) continue;
    const k=i.baseSurf.kind;
    if(k==='floor'||k==='rug'){ if(rectDist(r,i.x,i.z)<i.r*0.7) return 'Da liegt etwas am Boden'; }
    else if(k==='wall'&&i.y-H0<m.h){
      const w=walls[i.baseSurf.i], G=geo(w), e=dimsOf(i);
      if(!istTut()){
        const c=Math.cos(yawOf(face)), n=Math.sin(yawOf(face)), u=along(G,i.x,i.z), hoch=teileVon(key).some(t=>t.y1>HOCH);
        if(teileVon(key).some(t=>stoert({P:anWand(t.pts.map(([a,b])=>[x+a*c+b*n,z-a*n+b*c]),G,w.n.x,w.n.y),y0:t.y0,y1:t.y1,u0:-1e9,u1:1e9,hoch},u,i.y-H0,e))) return 'Da hängt etwas an der Wand';
        continue;
      }
      for(const s of [-1,-0.5,0,0.5,1]){ const px=i.x+G.t.x*e.hx*s, pz=i.z+G.t.z*e.hx*s; if(rectDist(r,px,pz)<0.55) return 'Da hängt etwas an der Wand'; }
    }
  }
  return '';
}
function build(rec){
  const m=MOBEL[rec.k], U=unit('mob'+rec.id,m.name,rec.x,rec.z,rec.face,m.w,m.d);
  const vr=VARIANTS[rec.k][rec.v||0]||{};
  if(m.make){ if(vr.recolor){ m.make(U,0); vr.recolor(U.f.g); } else { m.make(U,rec.v||0); recolor(U.f.g,m.maps[rec.v||0]); } } else buildItem(U.l,rec.k,rec.v||0);
  for(const [y,x0,x1,z0,z1,clear,slots] of m.surf){ const s=surf(U,y,x0,x1,z0,z1,clear||99,'mobel'); if(slots) s.slots=true; }
  for(const [y,x0,x1,z] of m.rails||[]) rail(U,y,x0,x1,z);
  U.f.g.userData.mobel=rec; rec.furn=U.f;
}
function unbuild(rec){
  const f=rec.furn; world.remove(f.g);
  furns.splice(furns.indexOf(f),1);
  for(let i=surfs.length-1;i>=0;i--) if(surfs[i].furn===f) surfs.splice(i,1);
  for(let i=conts.length-1;i>=0;i--) if(conts[i].f===f) conts.splice(i,1);
  blocked.splice(blocked.indexOf(f.rect),1);
  placed.splice(placed.indexOf(rec),1);
}
const restorePlaced=n=>{ placed=((S.levels[n]&&S.levels[n].mobel)||[]).filter(r=>MOBEL[r.k]).map(r=>Object.assign({},r)); for(const r of placed) build(r); };
extraDone=()=>placed.length;
function commit(key,v,x,z,face){
  const rec={k:key,v,id:placed.length?Math.max(...placed.map(r=>r.id))+1:1,x,z,face}; placed.push(rec); build(rec); blockWalls();
  for(const a of actors) if(isBlocked(a.x,a.z,a.rad)&&a.y-hoeheAn(a.x,a.z)<0.5){ const p=nearestFree(a.x,a.z,a.rad); a.x=p.x; a.z=p.z; a.y=hoeheAn(p.x,p.z); }
  puff(x,hoeheAn(x,z)+0.3,z,1.4); sfx.bump(); return rec;
}
const footMark=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0x7dffa8,transparent:true,opacity:0.4,depthWrite:false}));
footMark.rotation.x=-RX; footMark.visible=false; scene.add(footMark);
const tip=document.createElement('div'); tip.id='tip'; tip.textContent='R drehen · F andere Variante'; tip.hidden=true;
tip.style.cssText='position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);padding:5px 12px;border-radius:9px;background:rgba(30,22,52,.72);color:#fff3d6;font:600 13px system-ui,sans-serif;white-space:nowrap;pointer-events:none;z-index:6';
document.body.appendChild(tip);
/* Weiches Platzieren (alle Räume außer Tutorial): Der Wunschplatz wird in den Umriss geschoben und bei Wandnähe bündig
   angelegt. Ist er belegt, zählt der nächste gültige Platz: Kandidaten sind die Berührungslinien mit Wänden und
   Nachbarn (exakt, ohne Raster) und ihre Schnittpunkte. */
const DREH=Math.PI/4, REACH=1.05;
const nameOf=q=>{ const k=q/DREH, r=Math.round(k); return Math.abs(k-r)<1e-4?FACE_ORDER[((r%8)+8)%8]:Math.atan2(Math.sin(q),Math.cos(q)); };
const kanten=()=>ROOM.stufen&&ROOM.stufen.includes(ZONE)?ZONE.edges:ROOM.edges||ROOM.kanten||(ROOM.kanten=[{x:ROOM.x0,z:0,nx:1,nz:0},{x:ROOM.x1,z:0,nx:-1,nz:0},{x:0,z:ROOM.z0,nx:0,nz:1},{x:0,z:ROOM.z1,nx:0,nz:-1}]);
const wandDist=(e,x,z)=>(x-e.x)*e.nx+(z-e.z)*e.nz;
const achsen=(q,hw,hd)=>({t:{x:Math.cos(q),z:-Math.sin(q)},n:{x:Math.sin(q),z:Math.cos(q)},hw,hd});
const reach=(A,x,z)=>Math.abs(A.t.x*x+A.t.z*z)*A.hw+Math.abs(A.n.x*x+A.n.z*z)*A.hd;   // halbe Ausdehnung in eine Richtung
// Abweichung einer Wand vom 45°-Raster: daran richtet sich ein Möbel an schrägen Wänden aus
const wandOff=e=>{ const q=Math.atan2(e.nx,e.nz); return q-Math.ceil(q/DREH-0.5-1e-6)*DREH; };
const stufe=(yaw,off)=>Math.round((yaw-off)/DREH+1e-6);
function winkelAn(face,e){   // gewählte Drehung, an die Wand e angepasst
  const y=yawOf(face); if(!e) return y;
  const off=wandOff(e); if(typeof face!=='number') return off+stufe(y,off)*DREH;
  const q=Math.atan2(e.nx,e.nz), d=y-q, r=d-Math.round(d/RX)*RX; return Math.abs(r)<0.09?y-r:y;   // stufenlos gedreht: nur fast parallele rasten ein
}
const raumLinien=A=>kanten().map(e=>({x:e.nx,z:e.nz,d:e.x*e.nx+e.z*e.nz+reach(A,e.nx,e.nz)}));
function kandidaten(q,lines,R){
  const near=lines.filter(l=>Math.abs(q.x*l.x+q.z*l.z-l.d)<=R), out=[];
  near.forEach((l,i)=>{
    const k=q.x*l.x+q.z*l.z-l.d; out.push({x:q.x-l.x*k,z:q.z-l.z*k});
    for(let j=i+1;j<near.length;j++){ const m=near[j], D=l.x*m.z-l.z*m.x; if(Math.abs(D)<0.02) continue; out.push({x:(l.d*m.z-m.d*l.z)/D,z:(l.x*m.d-m.x*l.d)/D}); }
  });
  for(const c of out) c.c=Math.hypot(c.x-q.x,c.z-q.z);
  return out.filter(c=>c.c<=R);
}
const drin=(L,p)=>L.every(l=>p.x*l.x+p.z*l.z>=l.d-1e-4);
function inRaum(p,A){   // nächster Punkt, an dem das Rechteck ganz im Umriss steht
  const L=raumLinien(A); if(drin(L,p)) return {x:p.x,z:p.z};
  let b=null; for(const c of kandidaten(p,L,1e3)) if((!b||c.c<b.c)&&drin(L,c)) b=c;
  return b?{x:b.x,z:b.z}:{x:clamp(p.x,ROOM.x0+1,ROOM.x1-1),z:clamp(p.z,ROOM.z0+1,ROOM.z1-1)};
}
// Hindernisse rund um q als gedrehte Rechtecke (m: Möbel, null: Kiste)
function hindernisse(q,A,m){
  const list=blocked.map(obbOf);
  for(const i of items){
    if(!isOn(i)||!i.baseSurf) continue; const k=i.baseSurf.kind;
    if(k==='floor'||k==='rug') list.push({o:{x:i.x,z:i.z},t:A.t,n:A.n,hw:i.r*0.7+0.005,hd:i.r*0.7+0.005});
    else if(m&&k==='wall'&&i.y-hoeheAn(q.x,q.z)<m.h){ const G=geo(walls[i.baseSurf.i]); list.push({o:{x:i.x,z:i.z},t:G.t,n:{x:-G.t.z,z:G.t.x},hw:dimsOf(i).hx+0.02,hd:m.h>HOCH?0.6:dimsOf(i).hz+0.04,weich:true}); }
  }
  const far=Math.hypot(A.hw,A.hd)+REACH+0.1;
  return list.filter(b=>rectDist(b,q.x,q.z)<far).map(b=>({o:b.o,weich:b.weich,ax:[A.t,A.n,b.t,b.n].map(v=>({v,l:reach(A,v.x,v.z)+reach(b,v.x,v.z)}))}));
}
/* nächster gültiger Platz um q; e: Wand, an der es möglichst anliegen soll; last: letzter Platz (gegen Hin- und Herspringen) */
function suche(q,A,m,check,e,last){
  const H=hindernisse(q,A,m), room=raumLinien(A), lines=room.slice(), s=e?reach(A,e.nx,e.nz):0;
  for(const h of H) for(const {v,l} of h.ax){ const d=h.o.x*v.x+h.o.z*v.z; lines.push({x:v.x,z:v.z,d:d+l},{x:v.x,z:v.z,d:d-l}); }
  const list=kandidaten(q,lines,REACH).filter(c=>drin(room,c)&&!H.some(h=>!h.weich&&h.ax.every(({v,l})=>Math.abs((c.x-h.o.x)*v.x+(c.z-h.o.z)*v.z)<l-0.01)));
  if(e) for(const c of list) c.c+=0.5*Math.max(0,wandDist(e,c.x,c.z)-s);
  list.sort((a,b)=>a.c-b.c);
  const best=list.find(c=>!check(c.x,c.z)); if(!best||!last) return best;
  const nah=c=>Math.hypot(c.x-last.x,c.z-last.z)<0.45;
  return nah(best)?best:list.find(c=>c.c<=best.c+0.15&&nah(c)&&!check(c.x,c.z))||best;
}
const raster=v=>Math.round(v*4)/4;
// Wunschplatz: im Raum auf dem Raster, an der Wand bündig (an schrägen Wänden frei entlang)
function wunsch(p,A,e){
  const g0=inRaum(p,A); let q;
  if(!e||wandDist(e,g0.x,g0.z)-reach(A,e.nx,e.nz)>=0.5) q={x:raster(p.x),z:raster(p.z)};
  else {
    const straight=Math.abs(e.nx*e.nz)<1e-6, g=straight?{x:raster(p.x),z:raster(p.z)}:p, k=wandDist(e,g.x,g.z)-reach(A,e.nx,e.nz);
    q={x:g.x-e.nx*k,z:g.z-e.nz*k};
    for(const f of kanten()) if(Math.abs(f.nx*e.nx+f.nz*e.nz)<0.05){ const j=wandDist(f,q.x,q.z)-reach(A,f.nx,f.nz); if(j<0.5){ q.x-=f.nx*j; q.z-=f.nz*j; } }   // Zimmerecke
  }
  return inRaum(q,A);
}
function mobelHover(it_){
  if(istTut()) return mobelHoverTut(it_);
  ray.setFromCamera(ndc,camera);
  const o=ray.ray.origin, d=ray.ray.direction, m=MOBEL[it_.type], G=it_.griff, S0=bodenStrahl(o,d,G?G.h:0), k=S0.t, H0=S0.y, t=(H0-o.y)/d.y; if(t<=0) return null;
  ZONE=ROOM.stufen?ROOM.stufen.find(q=>q.y===H0&&S0.x>=q.a&&S0.x<=q.b)||ROOM.stufen.find(q=>!q.y):null;
  it_.face=it_.face||'S';
  const mk=q=>achsen(q,m.w/2,m.d/2), raw={x:o.x+d.x*k-(G?G.dx:0),z:o.z+d.z*k-(G?G.dz:0)}, last=it_.platz;
  // Wand in der Nähe: gezählt ab der Mitte, damit Drehen die Wand nicht wechselt; die bisherige bleibt, bis eine andere deutlich näher ist
  const mitte=inRaum(raw,achsen(0,0.3,0.3)), halb=Math.max(m.w,m.d,(m.w+m.d)*Math.SQRT1_2)/2;
  const nahe=kanten().map(e=>{ const yaw=winkelAn(it_.face,e); return {e,yaw,A:mk(yaw),g:wandDist(e,mitte.x,mitte.z)-halb-(last&&last.wand===e?0.15:0)}; }).sort((a,b)=>a.g-b.g);
  const opt=[]; if(nahe[0].g<0.5) opt.push(nahe[0]); else { const yaw=yawOf(it_.face); opt.push({e:null,yaw,A:mk(yaw)}); }
  let w=opt[0], q=wunsch(raw,w.A,w.e), why=canPlace(it_.type,q.x,q.z,nameOf(w.yaw)), pos=q;
  const home=it_.home;
  if(home&&it_.face===it_.face0&&Math.hypot(raw.x-home.x,raw.z-home.z)<0.12&&!canPlace(it_.type,home.x,home.z,home.face)){   // kaum bewegt: genau der alte Platz
    pos=home; why=''; w={e:w.e,yaw:yawOf(home.face)};
  } else if(why){
    // belegt: daneben suchen, notfalls so gedreht, wie es zu einer anderen nahen Wand passt
    const seen=new Set([nameOf(w.yaw)]);
    for(const n of nahe) if(n.g<1.2&&!seen.has(nameOf(n.yaw))){ seen.add(nameOf(n.yaw)); opt.push(n); }
    { const yaw=yawOf(it_.face); if(!seen.has(nameOf(yaw))) opt.push({e:null,yaw,A:mk(yaw)}); }
    let best=null;
    opt.forEach((n,i)=>{
      const f=nameOf(n.yaw), qn=i?wunsch(raw,n.A,n.e):q, c=!i||canPlace(it_.type,qn.x,qn.z,f)?suche(qn,n.A,m,(x,z)=>canPlace(it_.type,x,z,f),n.e,last&&last.f===f?last:null):{x:qn.x,z:qn.z,c:0};
      if(!c) return;
      const cost=c.c+(i?0.3+Math.hypot(qn.x-q.x,qn.z-q.z):0)-(last&&last.f===f?0.15:0);
      if(!best||cost<best.cost) best={cost,c,n};
    });
    if(best){ pos=best.c; w=best.n; why=''; }
  }
  const face=nameOf(w.yaw), r=footprint(m,pos.x,pos.z,face);
  it_.yaw=w.yaw; it_.off=w.e&&typeof it_.face!=='number'?wandOff(w.e):0;
  it_.platz={x:pos.x,z:pos.z,yaw:w.yaw,f:face,wand:w.e};
  return {mobel:true,valid:!why,reason:why,x:pos.x,y:H0,z:pos.z,surf:floorSurf,t,hw:r.hw,hd:r.hd,ob:r.ob,face};
}
// Kisten verschieben: ebenso weich
const _moveBox=moveBox;
moveBox=function(){
  _moveBox(); if(istTut()||!boxDrag) return;
  ZONE=ROOM.stufen?ROOM.stufen.find(q=>!q.y):null;
  const d=boxDrag, A=achsen(0,1.0,0.75), check=(x,z)=>boxSpotFree(d.b,x,z);
  ray.setFromCamera(ndc,camera); const o=ray.ray.origin, v=ray.ray.direction, t=-o.y/v.y; if(t<=0) return;
  const q=inRaum({x:raster(o.x+v.x*t),z:raster(o.z+v.z*t)},A), c=check(q.x,q.z)?suche(q,A,null,check,null,d.last):q;
  d.last=c||null; const s=c||q; d.x=s.x; d.z=s.z; d.why=c?'':check(q.x,q.z);
  d.b.g.position.set(d.x,0.25,d.z); boxMark.position.set(d.x,0.09,d.z); boxMark.material.color.set(d.why?0xff6b7d:0x7dffa8);
};
// getragenes Möbel schwebt nur knapp über seiner Markierung: beides deckungsgleich
const _followHeld=followHeld;
followHeld=function(it_,dt){
  if(!it_.def.mobel||istTut()||!hover||!hover.mobel||overBox) return _followHeld(it_,dt);
  const g=it_.group, k=1-Math.exp(-dt*24); g.visible=true; g.scale.setScalar(1);
  g.position.x+=(hover.x-g.position.x)*k; g.position.z+=(hover.z-g.position.z)*k; g.position.y+=((hover.y||0)+(hover.valid?0.2:0.35)-g.position.y)*k;
  g.rotation.x=0; g.rotation.z-=g.rotation.z*k; g.rotation.y+=angDiff(g.rotation.y,it_.yaw)*k;
};
function mobelHoverTut(it_){   // Tutorial: unverändert
  ray.setFromCamera(ndc,camera);
  const o=ray.ray.origin, d=ray.ray.direction, t=-o.y/d.y; if(t<=0) return null;
  const m=MOBEL[it_.type]; it_.face=it_.face||'S';
  const r=footprint(m,0,0,it_.face);
  let x=Math.round((o.x+d.x*t)*4)/4, z=Math.round((o.z+d.z*t)*4)/4;
  x=clamp(x,ROOM.x0+r.hw,ROOM.x1-r.hw); z=clamp(z,ROOM.z0+r.hd,ROOM.z1-r.hd);
  // nah an der Wand rückt es bündig heran
  if(ROOM.edges){ for(const e of ROOM.edges){ const near=Math.min(...corners(footprint(m,x,z,it_.face)).map(([a,b])=>(a-e.x)*e.nx+(b-e.z)*e.nz)); if(near<0.5){ x-=e.nx*near; z-=e.nz*near; } } }
  else {
    if(x-r.hw-ROOM.x0<0.5) x=ROOM.x0+r.hw; if(ROOM.x1-x-r.hw<0.5) x=ROOM.x1-r.hw;
    if(z-r.hd-ROOM.z0<0.5) z=ROOM.z0+r.hd; if(ROOM.z1-z-r.hd<0.5) z=ROOM.z1-r.hd;
  }
  const why=canPlace(it_.type,x,z,it_.face);
  it_.yaw=yawOf(it_.face);
  const ob=footprint(m,x,z,it_.face).ob; return {mobel:true,valid:!why,reason:why,x,y:0,z,surf:floorSurf,t,hw:r.hw,hd:r.hd,ob};
}
// 8 Einrastpunkte (alle 45°) für alle Möbel; stufenlos (Menü): R gedrückt halten
const turnMobel=(it_,dir)=>{
  if(smoothTurn()) return;
  // an schrägen Wänden dreht das 45°-Raster mit der Wand mit: jeder Druck dreht genau eine Stufe weiter
  const i=((stufe(yawOf(it_.face||'S'),it_.off||0)+dir)%8+8)%8; it_.face=FACE_ORDER[i]; sfx.pop();
};
const _updateTurning=updateTurning;
updateTurning=function(dt){
  _updateTurning(dt);
  if(held.has('KeyR')&&smoothTurn()&&dragging&&dragging.item.def.mobel){
    const it_=dragging.item; it_.face=(typeof it_.face==='number'||istTut()?yawOf(it_.face||'S'):it_.yaw)+(held.has('ShiftLeft')||held.has('ShiftRight')?-1:1)*ROT_ITEM*0.6*dt;
  }
};
function nextVariant(it_){
  { const vs=VARIANTS[it_.type]; let v=it_.v; do v=(v+1)%vs.length; while(vs[v].hide); it_.v=v; }
  const g=it_.group; for(let i=g.children.length-1;i>=0;i--) g.remove(g.children[i]);
  buildItem(g,it_.type,it_.v); sfx.pop(); puff(g.position.x,g.position.y+0.5,g.position.z,0.6);
}
addEventListener('keydown',e=>{
  if(e.code!=='KeyF') return;
  if(dragging&&dragging.item.def.mobel){ e.stopImmediatePropagation(); if(!e.repeat) nextVariant(dragging.item); return; }
  if(!dragging&&ROOMS[levelIdx]){ const t=colorTarget(); if(t){ e.stopImmediatePropagation(); if(!e.repeat) recolorTarget(t); } }
},true);
const _rotateSlot=rotateSlot;
rotateSlot=function(dir){ if(dragging&&dragging.item.def.mobel){ turnMobel(dragging.item,dir); return; } _rotateSlot(dir); };
const _updateHover=updateHover;
updateHover=function(dt){
  tip.hidden=!(dragging&&dragging.item.def.mobel); { const d_=dragging&&dragging.item, vl=d_&&d_.def.mobel&&(VARIANTS[d_.type][d_.v]||{}).label; tip.textContent=(d_?'✋ '+d_.def.name:'')+(window.HSM_PEN?'':(smoothTurn()?' · R halten: drehen':' · R drehen (45°)')+' · F andere Variante')+(vl?' · '+vl:''); }
  if(!tip.hidden){
    ray.setFromCamera(ndc,camera); wallMark.visible=false; marker.visible=false; showSlots([]); canvas.style.cursor='grabbing';
    hover=mobelHover(dragging.item);
    const bh=ray.intersectObjects(boxes.map(b=>b.g),true)[0];
    overBox=bh&&hover&&bh.distance<hover.t?ownerOf(bh.object).box:null;
    if(overBox&&(!overBox.open||overBox.toss)) overBox=null;
    footMark.visible=!!hover&&!overBox;
    if(footMark.visible){ footMark.position.set(hover.x,(hover.y||0)+0.09,hover.z); if(hover.ob){ footMark.scale.set(hover.ob.hw*2,hover.ob.hd*2,1); footMark.rotation.z=Math.atan2(-hover.ob.t.z,hover.ob.t.x); } else { footMark.scale.set(hover.hw*2,hover.hd*2,1); footMark.rotation.z=0; } footMark.material.color.set(hover.valid?0x7dffa8:0xff6b7d); }
    return;
  }
  footMark.visible=false; _updateHover(dt);
  // klein unten in der Mitte: was man gerade in der Hand hat
  if(dragging&&!petDrag){ tip.textContent='✋ '+dragging.item.def.name; tip.hidden=false; }
  if(!dragging&&!petDrag&&ROOMS[levelIdx]){ const t=colorTarget(); if(t&&!(window.HSM_PEN&&t.kind!=='fixed')){ tip.textContent=window.HSM_PEN?'Antippen: andere Farbe':'F andere Farbe'; tip.hidden=false; } }
  if(!dragging&&!petDrag){ const o=pickAtPointer(); if(o&&o.tap) canvas.style.cursor='pointer'; else if(o&&o.mobel) canvas.style.cursor='grab'; else if(!o) canvas.style.cursor='move'; }
};
const _endDrag=endDrag;
endDrag=function(){
  const it_=dragging&&dragging.item;
  if(!it_||!it_.def.mobel){ _endDrag(); if(it_&&it_.ride) settleRiders(it_); return; }
  updateHover(0);
  const h=hover, box=overBox; dragging=null; hover=null; marker.visible=false; footMark.visible=false; tip.hidden=true; overBox=null;
  if(box){ it_.cat=box.cat; returnToBox(it_); unload(it_); saveGame(); return; }
  if(h&&h.valid){
    items.splice(items.indexOf(it_),1); scene.remove(it_.group);
    settleLoad(commit(it_.type,it_.v,h.x,h.z,h.face||it_.face),it_); popupAt(new T.Vector3(h.x,(h.y||0)+MOBEL[it_.type].h+0.6,h.z),'+10','plus'); saveGame(); return;
  }
  sfx.nope(); if(h&&h.reason) popupAt(new T.Vector3(h.x,(h.y||0)+1.5,h.z),h.reason,'info');
  putBack(it_); saveGame();
};
function putBack(it_){
  if(it_.home){ items.splice(items.indexOf(it_),1); scene.remove(it_.group); settleLoad(commit(it_.type,it_.v,it_.home.x,it_.home.z,it_.home.face),it_); } // die in der Hand gewählte Farbe bleibt
  else { returnToBox(it_); unload(it_); }
}
const _cancelDrag=cancelDrag;
cancelDrag=function(){
  if(dragging&&dragging.item.def.mobel){ const it_=dragging.item; dragging=null; hover=null; footMark.visible=false; tip.hidden=true; putBack(it_); saveGame(); return; }
  const it_=dragging&&dragging.item; _cancelDrag(); if(it_&&it_.ride) settleRiders(it_);
};
/* Möbel mit allem darauf und darin aufnehmen: Lage jedes Dings auf seiner Fläche merken (u, v), danach genauso wieder hinlegen */
function lift(rec){
  const f=rec.furn, own=surfs.filter(s=>s.furn===f), list=items.filter(i=>isOn(i)&&i.rootF===f&&i.sup).sort((a,b)=>depthOf(a)-depthOf(b));
  const load=list.map(i=>{ const s=i.baseSurf, l=toLocal(s,i.x,i.z); return {it:i,idx:own.indexOf(s),u:l.u,v:l.v,dy:i.sup.kind==='surf'?i.y-s.y:0,on:i.sup.kind==='item'?list.indexOf(i.sup.item):-1,turn:i.turn}; });
  const hit=!istTut()&&ray.intersectObject(f.g,true)[0];
  const H0=hoeheAn(rec.x,rec.z); ZONE=ROOM.stufen?zoneAn(rec.x):null;
  unbuild(rec); blockWalls();
  const it_=createItem(rec.k+':'+(rec.v||0)); it_.group.position.set(rec.x,H0+0.5,rec.z); it_.face=rec.face;
  if(!istTut()){
    it_.group.position.y=H0; it_.group.rotation.y=it_.yaw=yawOf(rec.face);
    if(hit) it_.griff={h:Math.max(0,hit.point.y-H0),dx:hit.point.x-rec.x,dz:hit.point.z-rec.z};   // bleibt da am Zeiger, wo man es anfasst
    if(typeof rec.face==='number'){   // an einer schrägen Wand ausgerichtet: die Drehstufe dahinter wiederfinden
      const A=achsen(rec.face,MOBEL[rec.k].w/2,MOBEL[rec.k].d/2);
      const e=kanten().map(e=>({e,g:wandDist(e,rec.x,rec.z)-reach(A,e.nx,e.nz)})).sort((a,b)=>a.g-b.g).find(q=>q.g<1.3&&Math.abs((rec.face-wandOff(q.e))/DREH-stufe(rec.face,wandOff(q.e)))<1e-3);
      if(e){ it_.off=wandOff(e.e); it_.face=FACE_ORDER[((stufe(rec.face,it_.off)%8)+8)%8]; it_.platz={x:rec.x,z:rec.z,yaw:rec.face,f:nameOf(rec.face),wand:e.e}; }
    }
    it_.face0=it_.face;
  }
  it_.home=rec; it_.cat='moebel'; if(rec.g) it_.kat=1;
  newDrag(it_);
  if(list.length){ carryAlong(it_,list,{x:rec.x,y:H0,z:rec.z,yaw:yawOf(rec.face)}); it_.load=load; it_.stackH=0; }
}
function unload(it_){ if(!it_.load) return; for(const q of it_.load){ q.it.cat=q.it.cat||boxOf(keyOf(q.it)); returnToBox(q.it); } it_.load=null; it_.ride=null; }
function settleLoad(rec,it_){
  const load=it_.load; it_.load=null; it_.ride=null; if(it_.kat) rec.g=1; if(!load) return;
  const own=surfs.filter(s=>s.furn===rec.furn), made=[];
  for(const q of load){
    const r=q.it, s=own[q.idx], sup=q.on>=0?made[q.on]:null;
    if(s&&(q.on<0||sup)){
      const w=toWorldS(s,q.u,q.v), y=sup?sup.y+(sameStack(r,sup)&&stackOf(sup.type).step||sup.h):s.y+q.dy;
      if(y+r.h<=s.y+s.clear+0.3){
        attach(r,sup?{kind:'item',item:sup}:{kind:'surf',surf:s},w.x,w.z,y);
        r.turn=q.turn; r.yaw=(s.yaw||0)+q.turn; r.state='placed'; r.group.rotation.set(0,r.yaw,0); r.sqT=0; rescore(r,false); made.push(r); continue;
      }
    }
    made.push(null); r.prev=null; r.state='held'; dropOnFloorNear(r,r.group.position.x,r.group.position.z);
  }
}
const _ownerOf=ownerOf;
ownerOf=function(obj){
  const base=_ownerOf(obj); if(base) return base;
  for(let o=obj;o;o=o.parent){ if(o.userData.tap) return {tap:o.userData.tap}; if(o.userData.mobel) return {mobel:o.userData.mobel}; }
  return null;
};

/* ---------- Ansicht: ganzer Raum mittig, leeren Boden ziehen verschiebt ---------- */
function fitView(){
  const c=Math.SQRT1_2, se=Math.sin(EL), ce=Math.cos(EL);
  const pts=ROOM.poly||[[ROOM.x0,ROOM.z0],[ROOM.x1,ROOM.z0],[ROOM.x1,ROOM.z1],[ROOM.x0,ROOM.z1]];
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  for(const [x,z] of pts){ const sx=(x-z)*c, back=x+z<0; for(const y of [-0.6,back?Math.min(ROOM.h,6.5)*0.92:2.5]){ const sy=y*ce-(x+z)*c*se; x0=Math.min(x0,sx); x1=Math.max(x1,sx); y0=Math.min(y0,sy); y1=Math.max(y1,sy); } }
  VIEW_H=Math.max(y1-y0+1.0,(x1-x0+1.0)*innerHeight/innerWidth,16);
  const mx=(x0+x1)/2, my=(y0+y1)/2, diff=mx/c, sum=(2.1*ce-my)/(c*se);
  HOME.set((sum+diff)/2,2.1,(sum-diff)/2);
}
addEventListener('resize',()=>{ fitView(); });
let pan=null;
addEventListener('pointerdown',e=>{
  if(e.target!==canvas||e.button!==0||dragging) return;
  setNdc(e); const o=pickAtPointer();
  // Klick ins Innere eines offenen Schranks oder einer Schublade: Nahansicht bzw. Draufsicht
  if(!(o&&(o.item||o.actor||o.box))){ const c=HSM_NAH.inside(); if(c){ audioInit(); if(!HSM_NAH.focus||HSM_NAH.focus.c!==c) HSM_NAH.enter(c); e.stopImmediatePropagation(); return; } }
  if(o&&o.tap){ audioInit(); const d=ROOMS[levelIdx]; if(d&&d.tap) d.tap(o.tap,amb); e.stopImmediatePropagation(); return; }
  if(o&&o.mobel&&!HSM_NAH.focus){ audioInit(); lift(o.mobel); e.stopImmediatePropagation(); return; }
  if(!o&&!HSM_NAH.focus) pan={x:e.clientX,y:e.clientY};
},true);
addEventListener('pointermove',e=>{
  if(!pan) return; if(!(e.buttons&1)){ pan=null; return; }
  const k=VIEW_H/zoom/innerHeight, dx=(e.clientX-pan.x)*k, dy=(e.clientY-pan.y)*k/Math.sin(EL);
  pan={x:e.clientX,y:e.clientY};
  HOME.x=clamp(HOME.x-Math.sin(az)*dx-Math.cos(az)*dy,ROOM.x0,ROOM.x1);
  HOME.z=clamp(HOME.z+Math.cos(az)*dx-Math.sin(az)*dy,ROOM.z0,ROOM.z1);
  TARGET.copy(HOME);
});
addEventListener('pointerup',()=>{ pan=null; });
/* PC: mit WASD oder den Pfeiltasten durch den Raum gleiten (relativ zur Blickrichtung) */
const walk={x:0,z:0}, KEYS={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};
addEventListener('keydown',e=>{ if(KEYS[e.code]&&!e.ctrlKey&&!e.metaKey&&!document.body.classList.contains('menu')) e.preventDefault(); });
function updateWalk(dt){
  let r=0,f=0;
  if(!document.body.classList.contains('menu')&&!HSM_NAH.focus) for(const c in KEYS) if(held.has(c)){ r+=KEYS[c][0]; f+=KEYS[c][1]; }
  const n=Math.hypot(r,f)||1, sp=17/Math.max(0.75,zoom);
  // Blickrichtung: vorwärts = vom Betrachter weg, rechts = Bildschirm-rechts
  const tx=(Math.sin(az)*r-Math.cos(az)*f)/n*sp, tz=(-Math.cos(az)*r-Math.sin(az)*f)/n*sp, k=1-Math.exp(-dt*(r||f?12:14));
  walk.x+=(tx-walk.x)*k; walk.z+=(tz-walk.z)*k;
  if(Math.abs(walk.x)+Math.abs(walk.z)<0.01) return;
  HOME.x=clamp(HOME.x+walk.x*dt,ROOM.x0,ROOM.x1); HOME.z=clamp(HOME.z+walk.z*dt,ROOM.z0,ROOM.z1);
}

/* ---------- Licht, Bewegung, Raumklang ---------- */
const _applyNight=applyNight;
applyNight=function(){ _applyNight(); const d=ROOMS[levelIdx]; if(d&&d.light) d.light(S.night); };
const _updateGlows=updateGlows;
updateGlows=function(){
  _updateGlows();
  const d=ROOMS[levelIdx]; if(!d||!amb) return;
  const src=[];
  for(const r of placed) if(d.lamps&&d.lamps[r.k]){ const [y,c,i]=d.lamps[r.k]; src.push([r.x,y,r.z,c,i]); }
  if(d.glows) d.glows((x,y,z,c,i)=>src.push([x,y,z,c,i]),amb);
  let i=glows.findIndex(g=>g.intensity===0); if(i<0) return;
  for(const q of src){ if(i>=glows.length) break; const l=glows[i++]; l.position.set(q[0],q[1],q[2]); l.color.setHex(q[3]); l.intensity=q[4]*(1+0.07*Math.sin(time*9+i*2)); }
};
const _updateFurn=updateFurn;
updateFurn=function(dt){
  _updateFurn(dt); updateWalk(dt);
  const d=ROOMS[levelIdx]; if(!d||!amb) return;
  amb.t+=dt; amb.frame+=dt;
  if(amb.frame>0.09){ amb.frame=0; for(const w of amb.windows) w.draw(amb.t); }
  if(!inBurg()) for(const f of flames){ const k=1+0.14*Math.sin(time*13+f.p); f.g.scale.set(1,k,1); }
  if(d.update) d.update(dt,amb);
};

/* anklickbare Dinge, die nicht zu einem Möbel gehören (an Wänden, in der Luft) */
const hot=(key,obj)=>{ obj.userData.tap=key; amb.hot.push(obj); return obj; };
const seen=o=>{ for(;o;o=o.parent) if(!o.visible) return false; return true; };
const _pick=pickAtPointer;
pickAtPointer=function(){
  const o=_pick(); if(o||!amb||!ROOMS[levelIdx]) return o;
  const hit=ray.intersectObjects(amb.hot,true).find(h=>seen(h.object));
  return hit?ownerOf(hit.object):null;
};

/* ---------- Räume anmelden, speichern, laden ---------- */
/* ---------- Anordnungen der festen Möbel und ihre Farben ---------- */
/* Jeder Raum hat 2–3 durchdachte Anordnungen (layouts). Ein frischer Raum nimmt beim ersten Mal eine davon,
   jeder Neustart des Raums danach die nächste. Ein laufender Raum behält seine Anordnung. */
let fixed=[], tint={}, layoutIdx=0;
function chooseLayout(n,d){
  const k=d.layouts?d.layouts.length:1, s=S.levels[n];
  if(s) return Math.min(s.layout||0,k-1);
  S.layoutNext=S.layoutNext||{};
  let i=S.layoutNext[n]; if(i===undefined) i=Math.floor(Math.random()*k);
  i=Math.min(i,k-1); S.layoutNext[n]=(i+1)%k; return i;
}
function paint(f){
  const d=ROOMS[levelIdx], v=tint[f.id]||0, map=v&&d.tints?d.tints[v-1]:null;
  if(d.palette){ for(const [m] of palMeshes(f.g,true)) m.material.color.setHex(m.userData.c0); if(v) (d.faerben||palApply)(f.g,d.palette[v-1][1],true,false,f.id); return; }
  f.g.traverse(m=>{
    if(!m.isMesh||m.material===OUT_MAT||!m.material.color||m.material.map) return;
    const u=m.userData; if(u.c0===undefined) u.c0=m.material.color.getHex();
    const c=map?map[u.c0]:undefined; m.material.color.setHex(c===undefined?u.c0:c);
  });
}
function tintable(f){
  if(f.canTint!==undefined) return f.canTint;
  const d=ROOMS[levelIdx]; let ok=false;
  if(d.palette) return f.canTint=!(d.tintSkip||[]).includes(f.id)&&(!!d.faerben||palTintable(f.g));
  if(d.tints&&!(d.tintSkip||[]).includes(f.id)) f.g.traverse(m=>{ if(m.isMesh&&m.material.color&&!m.material.map&&d.tints.some(t=>t[m.userData.c0??m.material.color.getHex()]!==undefined)) ok=true; });
  return f.canTint=ok;
}
function fixedAt(){
  const o=pickAtPointer(); if(o&&(o.item||o.box||o.actor||o.mobel)) return null;
  const hit=ray.intersectObjects(furns.filter(f=>f.g.visible).map(f=>f.g),true)[0]; if(!hit) return null;
  for(let q=hit.object;q;q=q.parent) if(q.userData.fixed) return tintable(q.userData.fixed)?q.userData.fixed:null;
  return null;
}
// ein aufgestelltes Möbel wieder in die Möbel-Kiste (Tutorial-Vorführung)
function unplace(rec){
  if(!placed.includes(rec)||items.some(i=>isOn(i)&&i.rootF===rec.furn)) return false;
  unbuild(rec); blockWalls(); queue.push(rec.k+':'+(rec.v||0)); puff(rec.x,0.3,rec.z,1.2); saveGame(); return true;
}
function recolorFixed(f){
  const n=(ROOMS[levelIdx].palette||ROOMS[levelIdx].tints).length+1; tint[f.id]=((tint[f.id]||0)+1)%n; if(!tint[f.id]) delete tint[f.id];
  paint(f); sfx.pop(); const r=f.rect; puff((r.x0+r.x1)/2,1.2,(r.z0+r.z1)/2,0.9); saveGame();
}
/* F über etwas Platziertem (ohne Anklicken): feste Möbel, selbst aufgestellte Möbel und abgelegte Dinge wechseln ihre Farbe,
   sofern sie andere Farboptionen haben. Im Tutorial bleibt alles beim Alten (nur feste Möbel). */
const inTutorial=()=>istTut();   // Level 10 = Tutorial (bleibt unverändert)
function nextItemVariant(it){   // nächste Farbvariante gleicher Größe, sonst -1
  const vs=VARIANTS[it.type]; if(!vs||vs.length<2||it.state!=='placed') return -1;
  const dim=(x)=>[x.r||it.def.r,x.h||it.def.h].join(':'), cur=dim(variantOf(it.type,it.v));
  for(let k=1;k<vs.length;k++){ const w=(it.v+k)%vs.length, x=vs[w]; if(!x.hide&&dim(x)===cur) return w; }
  return -1;
}
function colorTarget(){
  const o=pickAtPointer();
  if(!inTutorial()){
    if(o&&o.item&&nextItemVariant(o.item)>=0) return {kind:'item',it:o.item};
    const rec=o&&(o.mobel||(o.cont&&placed.find(r=>r.furn===o.cont.f)));   // auch über Schublade oder Tür eines aufgestellten Möbels
    if(rec&&!HSM_NAH.focus&&(VARIANTS[rec.k]||[]).filter(v=>!v.hide).length>=2&&placed.includes(rec)) return {kind:'mobel',rec};
  }
  if(HSM_NAH.focus) return null;
  const f=fixedAt(); return f?{kind:'fixed',f}:null;
}
function recolorTarget(t){
  if(t.kind==='fixed') return recolorFixed(t.f);
  if(t.kind==='item'){
    const it=t.it, w=nextItemVariant(it); if(w<0) return;
    it.v=w; const g=it.group; for(let i=g.children.length-1;i>=0;i--) g.remove(g.children[i]);
    buildItem(g,it.type,it.v,it.stand||undefined); sfx.pop(); puff(it.x,it.y+it.h*0.5,it.z,0.5); saveGame(); return;
  }
  // selbst aufgestelltes Möbel: kurz aufnehmen, nächste Variante, am selben Platz wieder hinstellen (Inhalt wandert mit)
  const rec=t.rec; lift(rec); const it_=dragging&&dragging.item; if(!it_) return;
  dragging=null; hover=null; footMark.visible=false; tip.hidden=true;
  nextVariant(it_);
  items.splice(items.indexOf(it_),1); scene.remove(it_.group);
  const bump=sfx.bump; sfx.bump=()=>{};
  try{ settleLoad(commit(it_.type,it_.v,it_.home.x,it_.home.z,it_.home.face),it_); } finally{ sfx.bump=bump; }
  saveGame();
}
function register(n,d){
  ROOMS[n]=d;
  BUILDERS[n]=()=>{
    if(d.bau&&S.levels[n]&&S.levels[n].bau!==d.bau) delete S.levels[n];   // Grundriss umgebaut (neue `bau`-Nummer): der Raum fängt frisch an
    layoutIdx=chooseLayout(n,d);
    amb={t:0,frame:0,windows:[],hot:[],L:layoutIdx,P:d.layouts?d.layouts[layoutIdx]:{}}; flames.length=0; torches.length=0; d.build(amb);
    fixed=furns.slice(); tint=Object.assign({},(S.levels[n]&&S.levels[n].tint)||{});
    for(const f of fixed){ f.g.userData.fixed=f; if(tint[f.id]) paint(f); }
    restorePlaced(n);
  };
  LEVELS[n].items=lst(d.items);
  if(d.hint) LEVELS[n].hint=d.hint+' Möbel kommen aus der Möbel-Kiste (R dreht, F wechselt die Variante), F über einem festen Möbel wechselt seine Farbe, leeren Boden ziehen oder WASD verschiebt die Ansicht, eine Kiste gedrückt halten und ziehen verschiebt sie.';
  if(d.bg) LEVELS[n].bg=d.bg;
  if(d.actor) LEVELS[n].actor=d.actor;
}
const _saveGame=saveGame;
saveGame=function(){
  if(!loaded) return;
  _saveGame();
  if(ROOMS[levelIdx]){ const s=S.levels[levelIdx]; s.mobel=placed.map(r=>({k:r.k,v:r.v,id:r.id,x:r.x,z:r.z,face:r.face,g:r.g})); s.layout=layoutIdx; s.tint=Object.assign({},tint); if(ROOMS[levelIdx].bau) s.bau=ROOMS[levelIdx].bau; persist(); }
};
const _loadLevel=loadLevel;
loadLevel=function(n){
  pan=null; footMark.visible=false; tip.hidden=true; zoomT=zoom=1;
  { const w=(ROOMS[n]&&ROOMS[n].schatten)||19; Object.assign(sun.shadow.camera,{left:-w,right:w,top:w,bottom:-w}); } sun.shadow.camera.updateProjectionMatrix();
  _loadLevel(n);
  fitView(); TARGET.copy(HOME); setCam();
  // Möbel landen immer in der Möbel-Kiste
  queue=queue.map(k=>k.startsWith('m_')?k.split(':').slice(0,2).join(':'):k); applyNight();
};
/* ---------- Kamerawinkel hoch/runter: rechte Maustaste halten und ziehen kippt die Ansicht, Rechtsklick springt zum Standard ---------- */
// (links/rechts drehen geht schon mit Q und E)
const CAM_KEY='hsm-camel', EL_MIN=T.MathUtils.degToRad(18), EL_MAX=T.MathUtils.degToRad(62);
const camDefault=()=>{ try{ const v=localStorage.getItem(CAM_KEY); if(v!==null&&isFinite(+v)) return clamp(+v,EL_MIN,EL_MAX); }catch(e){} return EL0; };
let camEl=camDefault();
const camOff=()=>Math.abs(camEl-camDefault())>0.01;
function camHome(){ camEl=camDefault(); }
window.HSM_CAM={
  builtin:EL0, def:camDefault, home:camHome,
  el:()=>istTut()?EL0:camEl,                                                                  // Tutorial bleibt unverändert
  setDefault(){ try{ localStorage.setItem(CAM_KEY,String(camEl)); }catch(e){} },                   // aktuellen Winkel zum neuen Standard machen
  reset(){ try{ localStorage.removeItem(CAM_KEY); }catch(e){} camHome(); }                        // zurück auf den Winkel des Spiels
};
{
  let rd=null, swallow=false;
  const usable=()=>!istTut()&&!dragging&&!petDrag&&!HSM_NAH.focus;
  addEventListener('pointerdown',e=>{ if(e.button===2&&e.target===canvas&&e.pointerType==='mouse'&&usable()){ rd={x:e.clientX,y:e.clientY,moved:false}; swallow=false; } },true);
  addEventListener('pointermove',e=>{
    if(!rd) return;
    if(!(e.buttons&2)||!usable()){ rd=null; return; }
    const dy=e.clientY-rd.y; if(!rd.moved&&Math.hypot(e.clientX-rd.x,dy)<5) return;   // seitliches Ziehen zählt als Ziehen (kein Zurücksetzen), kippt aber nichts
    rd.moved=true; rd.y=e.clientY; camEl=clamp(camEl+dy*0.005,EL_MIN,EL_MAX); EL=camEl; canvas.style.cursor='ns-resize';
  },true);
  addEventListener('pointerup',e=>{
    if(e.button!==2||!rd) return;
    if(rd.moved){ swallow=true; fitView(); }                    // war ein Kippen: Raum neu einpassen
    else if(camOff()){ camHome(); sfx.pop(); swallow=true; fitView(); }   // Rechtsklick: zurück zum Standardwinkel
    rd=null;
  },true);
  // Rechtsklick ohne Kippen und schon am Standardwinkel: setzt wie bisher ein Leckerli
  addEventListener('contextmenu',e=>{
    if(e.target!==canvas||dragging||istTut()) return;
    if(rd||swallow){ swallow=false; e.preventDefault(); e.stopImmediatePropagation(); }
  },true);
}
/* einmal nach dem großen Umbau: alle Räume fangen neu an, der alte Stand bleibt als Sicherung */
function start(){
  if(S.muster===2) return;
  if(Object.keys(S.levels).length) localStorage.setItem('hsm-save-1-vor-0.23',JSON.stringify(S));
  S.levels={}; S.muster=2; persist();
}
/* Punkt lx/lz im Möbel-Raster einer Anordnung [x,z,Richtung] in Weltkoordinaten */
const at=(p,lx,lz)=>{ const q=FACES[p[2]||'S'][2], c=Math.cos(q), s=Math.sin(q); return {x:p[0]+lx*c+lz*s,z:p[1]-lx*s+lz*c,ry:q}; };
return {colorTarget,recolorTarget,nextItemVariant,yawOf,ROOMS,MOBEL,palette,register,at,start,mobel,kasten,hot,it,col,legs,ring,liveCanvas,screen,deco,block,quiet,floorFor,polyShell,stufen,inPoly,canPlace,stoert,wandLage:geo,commit,footprint,fixedAt,recolorFixed,unplace,
  get placed(){ return placed; },get amb(){ return amb; },get home(){ return HOME; }};
})();
