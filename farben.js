'use strict';
/* =========================================================
   Gemeinsame Farben je Raum: Jedes Möbel (festes wie aufgestelltes)
   lässt sich in jede Farbe der Raumpalette umfärben (F).
   Zwischen den Räumen darf die Palette verschieden sein.
   Eintrag: [Name, Hauptfarbe, Akzent (Polster, zweite Fläche), Detail (Griffe, Leisten, Beine)]
   ========================================================= */
(()=>{
const CH2_=CH2, PFLANZEN=['m_palme','m_gummibaum','m_bambus'];
/* Rollen von Hand, wo die Automatik daneben liegt: Originalfarbe (oder n + Nummer des Teils) → m Haupt, a Akzent, d Detail, w Holz, x bleibt */
const ROLLEN={
  m_sessel:{n2:'a',n3:'a'}, m_wuerfel:{0xf4ece0:'creme'}, m_fernsehsessel:{0xa86a46:'a'}, m_sideboard:{0xe8e0d0:'m'}, tvboard:{0x6a4a30:'m'}, kommode:{0x6a4a30:'m'}, pctisch:{0xc99a63:'m'},
  m_standspiegel:{0xb98650:'m'}, m_wuerfelhocker:{n3:'holz',n4:'holz'}, m_haengesessel:{0x8d96a8:'m',0x9a82d0:'m'}, nachttisch:{0xb98650:'m',0xd9ac72:'a'}, m_schminktisch:{0xd9a8c0:'m'},
  m_vitrine:{0xd8404a:'m',n7:'m'}, m_liege:{0x8fae98:'a'}, m_badkommode:{0x8fae98:'a'}, hochbett:{0xc99a63:'m',0x4da6ff:'m'},
  bett:{0x6a2a8a:'m',0x9c2a38:'m'}, feuerstelle:{0xa8a2b4:'m',0x8a8298:'m'}, m_mehlsaecke:{n6:'a',n7:'a'}, m_teleskop:{0x3a3a8a:'m'},
  m_waschtisch_k:{0xc8d0dc:'m',0x8c5a32:'m'}, kerze:{teilen:true},
  kamin:{0xa8a2b4:'m',0x8a8298:'m',0xc87a48:'x',0xd08a54:'x',0xe09a6a:'x',0xa86038:'x',0xa8c060:'x',0x3a3a46:'x',0x55586a:'x'},   // Spanferkel und Kessel
  m_ehrenbank:{0x8a1f2a:'m',0x5a3a20:'m'}, m_fahnen:{0x8a1f2a:'m',0x24427a:'a'}, thron:{0x3a3448:'m',0x6a1220:'m'}
};
const WASSER=new Set([0x5a9ac8,0x5a8ab0,0x3a5a7a,0x9fd8e0,0x8ac8e8]);
const fuer=key=>ROLLEN[key]||ROLLEN[key.replace(/\d$/,'')]||{};   // kerze0, kerze1 … teilen sich einen Eintrag
const CACHE={}, hsl=hex=>new T.Color(hex).getHSL({}), lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const lab=c=>{ const f=v=>v>0.04045?((v+0.055)/1.055)**2.4:v/12.92, r=f(c.r), g=f(c.g), b=f(c.b), q=t=>t>0.008856?Math.cbrt(t):7.787*t+16/116,
  X=q((0.4124*r+0.3576*g+0.1805*b)/0.95), Y=q(0.2126*r+0.7152*g+0.0722*b), Z=q((0.0193*r+0.1192*g+0.9505*b)/1.089); return [116*Y-16,500*(X-Y),200*(Y-Z)]; };
const abstand=(a,b)=>{ const p=lab(a), q=lab(b); return Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]); };
// Welche Teile dürfen Farbe annehmen? Leuchtendes, Bilder, Glas, Blattgrün und Schwarz nicht
const art=(m,hex,leaf)=>{
  const M=m.material; if(!M.color||M.map||(M.emissive&&M.emissive.getHex())||(M.transparent&&M.opacity<=0.8)) return null;
  if(WASSER.has(hex)) return null; const c=new T.Color(hex), h=hsl(hex), ch=Math.max(c.r,c.g,c.b)-Math.min(c.r,c.g,c.b);
  if(leaf&&h.h>0.2&&h.h<0.47||h.h>0.47&&h.h<0.64&&h.l>0.76&&ch>0.1||h.l<0.16&&ch<0.14) return null;
  if(ch<0.14) return h.l>0.72?'creme':'metall';
  if(h.h>0.1&&h.h<0.15&&h.s>0.55&&h.l>0.45) return 'gold';
  return h.h>0.045&&h.h<0.13&&h.l<0.74&&h.s<0.8?'holz':'bunt';
};
/* Sichtbarer Anteil jeder Originalfarbe: das Möbel wird von schräg vorn (links und rechts) in ein kleines Tiefenbild gezeichnet.
   Offene Türen und Schubladen zählen wie geschlossen, damit die Rollen immer gleich ausfallen. */
function sichtbar(g,hexOf){
  const N=72, tri=[], v=[0,1,2].map(()=>new T.Vector3()), S=new Map(); let all=0;
  const geh=(o,P)=>{
    const c=o.userData.cont, L=new T.Matrix4().compose(c&&c.tray===o?new T.Vector3(o.position.x,o.position.y,0):o.position,c&&c.tray!==o?new T.Quaternion():o.quaternion,o.scale).premultiply(P);
    if(o.isMesh&&o.visible&&o.material!==OUT_MAT&&!(o.material.transparent&&o.material.opacity<=0.8)){
      const A=o.geometry.attributes.position, I=o.geometry.index, n=I?I.count:A.count;
      for(let i=0;i<n;i+=3) tri.push([hexOf(o),v.map((q,k)=>q.fromBufferAttribute(A,I?I.getX(i+k):i+k).applyMatrix4(L).toArray())]);
    }
    for(const k of o.children) geh(k,L);
  };
  const root=g.children.length===1&&!g.children[0].isMesh?g.children[0]:g; for(const k of root.children) geh(k,new T.Matrix4());
  for(const s of [-1,1]){
    const X=new T.Vector3(0.86,0,s*-0.51), D=new T.Vector3(s*0.51,0.55,0.86).normalize(), Y=D.clone().cross(X);
    const bild=p=>{ const q=new T.Vector3(...p); return [q.dot(X),q.dot(Y),q.dot(D)]; }, B=tri.map(([c,p])=>[c,p.map(bild)]);
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9; for(const [,p] of B) for(const q of p){ x0=Math.min(x0,q[0]); x1=Math.max(x1,q[0]); y0=Math.min(y0,q[1]); y1=Math.max(y1,q[1]); }
    const k=(N-1)/Math.max(x1-x0,y1-y0,0.01), tiefe=new Float32Array(N*N).fill(-1e9), F=new Array(N*N).fill(null);
    for(const [c,p] of B){
      const [[ax,ay],[ex,ey],[dx,dy]]=p.map(q=>[(q[0]-x0)*k,(q[1]-y0)*k]), W=(ex-ax)*(dy-ay)-(dx-ax)*(ey-ay); if(Math.abs(W)<1e-6) continue;
      for(let y=Math.max(0,Math.ceil(Math.min(ay,ey,dy)));y<=Math.min(N-1,Math.max(ay,ey,dy));y++) for(let x=Math.max(0,Math.ceil(Math.min(ax,ex,dx)));x<=Math.min(N-1,Math.max(ax,ex,dx));x++){
        const u=((x-ax)*(dy-ay)-(dx-ax)*(y-ay))/W, w=((ex-ax)*(y-ay)-(x-ax)*(ey-ay))/W; if(u<-1e-6||w<-1e-6||u+w>1.000001) continue;
        const z=p[0][2]+(p[1][2]-p[0][2])*u+(p[2][2]-p[0][2])*w; if(z>tiefe[y*N+x]){ tiefe[y*N+x]=z; F[y*N+x]=c; }
      }
    }
    for(const c of F) if(c!==null){ all++; S.set(c,(S.get(c)||0)+1); }
  }
  for(const [c,q] of S) S.set(c,q/all); return S;
}
// dünne Stäbe und kleine Knöpfe (Beine, Stangen, Leisten, Griffe)
const stab=m=>{ const g=m.geometry; if(!g.boundingBox) g.computeBoundingBox(); const s=g.boundingBox.getSize(new T.Vector3()).multiply(m.scale), a=[s.x,s.y,s.z].sort((p,q)=>p-q); return a[1]<=0.2&&a[2]>a[1]*1.6||a[2]<=0.24; };
// Rolle je Originalfarbe: die größte sichtbare Fläche trägt die Hauptfarbe, der Rest behält sein Material oder bekommt Akzent und Detail
function rollen(g,key,leaf,hexOf,list){
  const S=sichtbar(g,hexOf), fest=fuer(key), R={};
  const hx=[...new Set(list.map(hexOf))].map(hex=>({hex,h:hsl(hex),v:S.get(hex)||0,k:list.filter(m=>hexOf(m)===hex).map(m=>art(m,hex,leaf)).find(Boolean)})).filter(e=>e.k).sort((a,b)=>b.v-a.v);
  if(!hx.length) return {R,ref:0};
  const vorn=new Set(list.filter(m=>m.userData.front).map(hexOf));   // Schubladenfronten gehen vor
  const V=hx.find(e=>vorn.has(e.hex)&&e.k!=='gold'&&!fest[e.hex]), H=V||hx.find(e=>fest[e.hex]==='m')||hx.find(e=>!fest[e.hex])||hx[0]; let n=0;
  for(const e of hx){
    const dh=Math.abs(e.h.h-H.h.h), nah=e.k===H.k&&(H.k==='creme'||H.k==='metall'||Math.min(dh,1-dh)<0.05)&&Math.abs(e.h.l-H.h.l)<0.03;
    R[e.hex]=fest[e.hex]||(e===H||nah?'m':e.k==='bunt'?(n++%2?'d':'a'):e.k);
  }
  if(V) for(const e of hx) if(e.v>V.v&&!fest[e.hex]&&(e.k==='holz'||e.k==='bunt')) R[e.hex]='m';   // große Deckplatte wie die Fronten
  return {R,ref:H.h.l,chrom:H.k==='creme'||H.k==='metall',teilen:fest.teilen||hx.filter(e=>R[e.hex]!=='m').reduce((a,e)=>a+e.v,0)<0.12};   // fast einfarbig: dünne Teile werden Details
}
function faerben(d,g,hex,useC0,leaf,key){
  const P=d.palette.find(p=>p[1]===hex), list=[];
  g.traverse(m=>{ if(!m.isMesh||m.material===OUT_MAT||!m.material.color) return; if(useC0&&m.userData.c0===undefined) m.userData.c0=m.material.color.getHex(); list.push(m); });
  const hexOf=m=>useC0&&m.userData.c0!==undefined?m.userData.c0:m.material.color?m.material.color.getHex():0, id=d.nr+key;
  const Q=CACHE[id]=CACHE[id]||rollen(g,key,leaf,hexOf,list), main=new T.Color(hex), mh=hsl(hex), warm=mh.h<0.17||mh.h>0.88;
  const farbe=(h,s,l)=>new T.Color().setHSL(h,lim(s,0,1),lim(l,0.07,0.94)), um=(c,dl)=>{ const h=hsl(c); return farbe(h.h,h.s,h.l+dl); };
  const fern=(c,l)=>abstand(c,main)<20?new T.Color(l>0.5?P[2]:P[3]):c;   // Details heben sich immer von der Hauptfarbe ab
  const fest=fuer(key), neu=list.map((m,i)=>{
    const o=hexOf(m), r=fest['n'+i]||Q.R[o], h=hsl(o); if(!r||r==='x'||!art(m,o,leaf)) return null;
    if(r==='m') return Q.teilen&&stab(m)?new T.Color(Q.chrom?o:P[3]):um(hex,lim((h.l-Q.ref)*0.9,-0.03,0.03));
    if(r==='a') return um(P[2],lim((h.l-0.55)*0.25,-0.06,0.04));
    if(r==='d') return um(P[3],lim((h.l-0.5)*0.3,-0.05,0.08));
    if(r==='holz'||r==='w') return fern(farbe(h.h,h.s*(warm?1.05:0.85),h.l+(warm?-0.04:0.03)),h.l);
    if(r==='metall') return fern(new T.Color(o).lerp(main,0.08),h.l);
    if(r==='gold') return fern(new T.Color(o),0);
    return new T.Color(o).lerp(main,0.07);   // Creme und Weiß bleiben, mit einem Hauch der Farbe
  });
  list.forEach((m,i)=>{ if(neu[i]) m.material.color.copy(neu[i]); });
}
const P=(n,list,leaf)=>{ KIT.palette(n,list,leaf); const d=KIT.ROOMS[n]; d.nr=n; d.faerben=(...a)=>faerben(d,...a); };
P(0,[['Lavendel',0x9a82d0,0xf4c8dc,0x5a4494],['Minze',0x6cc4a8,0xfbe8b8,0x2f7a74],['Pfirsich',0xf0a080,0xfde6c4,0xb0566a],['Himmelblau',0x6ca8e0,0xf8e9b0,0x3a5a9e]]);
P(1,[['Kirschrot',0xd8323c,0xfbe3c4,0x7a1c30],['Türkis',0x3fb8b0,0xf8d8dc,0x1f6470],['Buttergelb',0xf2cf4e,0x8fd8c8,0xc0603a],['Rosa',0xf08ab0,0xfbe6b8,0xa83a68]]);
P(2,[['Pink',0xf07ab0,0xffd9a8,0x98357a],['Türkis',0x4db8a8,0xf6e0a0,0x226a72],['Orange',0xf29a4a,0xffe6b0,0xa04828],['Violett',0x8a63c9,0xe8c0ec,0x4a3088],['Himmelblau',0x4db8f0,0xfff0b8,0x2a62a8]],PFLANZEN);
P(3,[['Aquamarin',0x6cc8c8,0xf8e2c4,0x2f7a88],['Salbei',0x9ab88a,0xf4e6b8,0x567a58],['Sand',0xd8b890,0xa8d0c4,0x94684a],['Lavendel',0xb4a0d8,0xf6d4e2,0x6a549e]],PFLANZEN);
P(4,[['Moosgrün',0x6ab25a,0xf6e49a,0x34703c],['Sonnengelb',0xf2cf4e,0xf6a070,0xb8682a],['Himmelblau',0x5aa8e0,0xfbe8a0,0x2c5c9e],['Koralle',0xf07a6a,0xfde0a8,0xa83c50]]);
P(CH2_,[['Königsblau',0x3a56a8,0xa8bce8,0x1e2c62],['Burgunder',0x8a1f3a,0xd8a090,0x4a1026],['Waldgrün',0x2f6a4a,0xb8cc94,0x173a2a],['Gold',0xd9a84a,0xf6e2a8,0x7a4a22]]);
P(CH2_+1,[['Terrakotta',0xc0653a,0xf0cc9a,0x743018],['Salbei',0x7a9a6a,0xe4dca8,0x42603c],['Kupfer',0xb87a4a,0xf0d4a4,0x6a3a20],['Nachtblau',0x34507a,0xa8c0dc,0x182a48]]);
P(CH2_+2,[['Rubinrot',0xa81f33,0xe8b08c,0x560e20],['Königsblau',0x2f4fa0,0xa4b8e6,0x182858],['Smaragd',0x2a7a56,0xb0d8a4,0x123e2c],['Violett',0x6a3a8a,0xd0a8dc,0x361a4c]]);
P(CH2_+3,[['Eisengrau',0x6a707c,0xb8a488,0x343844],['Glutrot',0xb84a2a,0xf0b868,0x641e12],['Bronze',0xa87a3a,0xe8cc8c,0x5a3818],['Dunkelbraun',0x6a4a30,0xc8a070,0x34200f]]);
P(CH2_+4,[['Mitternacht',0x3a3a8a,0xa4a8e4,0x1c1c50],['Violett',0x7a4ab0,0xd8b4e8,0x40226a],['Türkis',0x3a9a9a,0xb8e4d0,0x185058],['Sternengold',0xd9b44a,0xf8ecb4,0x5a3a7a]]);
// Neue Räume: palette:[[Name,Haupt,Akzent,Detail]…], rollen:{…} in HSM_RAUM
for(const n in window.HSM_RAUM||{}){ const r=HSM_RAUM[n]; Object.assign(ROLLEN,r.rollen||{}); if(r.palette_) P(+n,r.palette_,r.pflanzen); }
})();
