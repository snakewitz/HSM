'use strict';
/* =========================================================
   Rückzugsorte der Tiere: je Level ein verschiebbarer Gegenstand,
   auf den sich das Tier zurückziehen kann (Körbchen, Kratzbaum,
   Ladestation, Höhle, Nest, Hort, Sitzstange ...). Jeder Ort ist
   eigen und wiederholt sich in keinem anderen Raum.
   HSM_RUECKZUG: Level -> Gegenstand, HSM_RUECKZUG_SPOT: Liegeplatz.
   ========================================================= */
(()=>{
const {it}=KIT, RX=Math.PI/2;
const ring=(g,R,t,c,y,o)=>add(g,new T.TorusGeometry(R,t,7,22),c,0,y,0,Object.assign({r:[RX,0,0]},o||{}));
// Kapitel 1: Rückzugsorte größer, damit die Tiere (Dackel ~1,6 lang) wirklich hineinpassen
const K={rz_hundekorb:1.6,rz_kratzbaum:1.4,rz_ladestation:1.6,rz_steinhoehle:1.6,rz_heuhaus:1.5,rz_samtkorb:1.6,rz_strohnest:1.5,rz_kissenhaufen:1.5,rz_goldhort:1.6,rz_sitzstange:1.3};
const rz=(key,name,r,h,build,opts)=>it(key,name,r*K[key],h*K[key],g=>{ const s=new T.Group(); s.scale.setScalar(K[key]); g.add(s); build(s); },opts);
const glow=(c,e,i)=>({out:0,m:{emissive:e,emissiveIntensity:i||0.9,color:c}});

/* 0 Dachzimmer, Dackel: ovales gepolstertes Körbchen mit Knochen */
rz('rz_hundekorb','Hundekörbchen',0.62,0.32,g=>{
  cy(g,0.58,0.55,0.1,0x8a5a3a,0,0.05,0,{s:[1,1,0.8]},20);
  ring(g,0.5,0.1,0xb07a4a,0.2,{s:[1,0.8,1]});
  cy(g,0.44,0.44,0.08,0xd85a5a,0,0.13,0,{s:[1,1,0.8],out:0.03},20);
  sp(g,0.1,0xb07a4a,-0.42,0.22,0.22,{s:[1,1,1]});
  const k=new T.Group(); k.position.set(0.18,0.2,0.08); k.rotation.y=0.6; g.add(k);
  stick(k,[-0.09,0,0],[0.09,0,0],0.025,0xf4ecd8);
  [-1,1].forEach(s=>[-1,1].forEach(t=>sp(k,0.035,0xf4ecd8,s*0.1,0,t*0.03,{out:0.02})));
},{rueckzug:true,low:true});

/* 1 Retro-Diner, Katze: Kratzbaum mit Höhle, Plattform und Spielball */
rz('rz_kratzbaum','Kratzbaum',0.6,1.65,g=>{
  bx(g,1.0,0.08,0.9,0x5ac8c8,0,0.04,0);
  bx(g,0.5,0.45,0.5,0xff8fb0,-0.22,0.305,0);
  cy(g,0.13,0.13,0.02,0x2a1f3d,-0.22,0.3,0.255,{r:[RX,0,0],out:0},16);
  [[0.28,-0.2],[0.28,0.22]].forEach(p=>cy(g,0.07,0.07,1.45,0xd8c08a,p[0],0.8,p[1],{},10));
  cy(g,0.07,0.07,0.85,0xd8c08a,-0.22,0.95,0,{},10);
  bx(g,0.62,0.06,0.62,0x5ac8c8,0.1,1.55,0);
  cy(g,0.24,0.24,0.06,0xff8fb0,0.1,1.61,0,{out:0.03},16);
  bx(g,0.4,0.05,0.35,0x5ac8c8,-0.32,1.0,0.05);
  stick(g,[0.38,1.52,0.25],[0.38,1.22,0.25],0.008,0xeeeeee);
  sp(g,0.06,0xffd23a,0.38,1.18,0.25,{out:0.02});
},{rueckzug:true,low:false});

/* 2 Wohnzimmer, Saugroboter: flache Ladestation mit Turm und LED */
rz('rz_ladestation','Ladestation',0.6,0.42,g=>{
  bx(g,1.0,0.04,0.8,0x3a3a44,0,0.02,0.1);
  bx(g,0.7,0.4,0.18,0xe8e8ec,0,0.2,-0.35);
  bx(g,0.7,0.06,0.2,0x3a3a44,0,0.43,-0.35);
  bx(g,0.14,0.1,0.02,0x2a1f3d,0,0.26,-0.25,{out:0});
  bx(g,0.5,0.03,0.01,0x6aff9a,0,0.36,-0.255,glow(0x6aff9a,0x3aff6a,1.4));
  sp(g,0.045,0x6aff9a,0,0.26,-0.24,glow(0x6aff9a,0x3aff6a,1.4));
  [-0.15,0.15].forEach(x=>bx(g,0.08,0.02,0.1,0xd9b44a,x,0.05,-0.18,{out:0,m:{metalness:0.6,roughness:0.3}}));
},{rueckzug:true,low:false});

/* 3 Spa-Bad, Schildkröte: Steinhöhle mit kleiner Wärmelampe */
rz('rz_steinhoehle','Steinhöhle',0.6,0.5,g=>{
  bx(g,0.95,0.04,0.8,0xc8b48a,0,0.02,0);
  add(g,new T.SphereGeometry(0.36,8,6,0,Math.PI*2,0,Math.PI/2),0x9a958c,-0.12,0.04,-0.2,{s:[1.1,0.85,1]});   // Höhle steht hinten, davor ist Platz zum Liegen
  cy(g,0.16,0.16,0.02,0x2a1f3d,-0.12,0.13,0.17,{r:[RX,0,0],s:[1.2,1,1],out:0},12);
  [[0.15,0.3,0.1],[-0.38,0.28,0.08],[0.1,-0.28,0.09]].forEach(s=>add(g,new T.DodecahedronGeometry(s[2]),0xb0aca2,s[0],0.06,s[1]));
  stick(g,[0.36,0.04,-0.22],[0.36,0.48,-0.22],0.02,0x4a4a52);
  stick(g,[0.36,0.48,-0.22],[0.2,0.46,-0.1],0.015,0x4a4a52);
  cy(g,0.03,0.08,0.08,0x4a4a52,0.2,0.42,-0.1,{},10);
  sp(g,0.045,0xffb04a,0.2,0.37,-0.1,glow(0xffb04a,0xff7a2a,1.6));
},{rueckzug:true,low:true});

/* 4 Baumhaus, Hase: Holzhäuschen mit Heudach und runder Tür */
rz('rz_heuhaus','Heuhäuschen',0.55,0.5,g=>{
  bx(g,0.7,0.3,0.55,0xa87a4a,0,0.15,0);
  cy(g,0.12,0.12,0.02,0x3a2416,0,0.13,0.28,{r:[RX,0,0],out:0},14);
  bx(g,0.6,0.05,0.25,0xe8d070,0,0.03,0.42,{out:0.03});
  [-1,1].forEach(s=>bx(g,0.82,0.05,0.38,0xe8c860,0,0.38,s*0.15,{r:[s*0.6,0,0]}));
  for(let i=0;i<5;i++) stick(g,[-0.3+i*0.15,0.38,0.36],[-0.33+i*0.15,0.3,0.4],0.012,0xd8b048);
  sp(g,0.06,0xf08a3a,0.22,0.05,0.42,{s:[0.6,0.6,1.6],out:0.02});
},{rueckzug:true,low:true});

/* 5 Turmgemach, Hermelin: kleines Körbchen mit Samtkissen und Goldquasten */
rz('rz_samtkorb','Samtkörbchen',0.45,0.26,g=>{
  cy(g,0.42,0.34,0.18,0x6a4a2a,0,0.09,0,{},8);
  ring(g,0.4,0.04,0x8a6a3a,0.19);
  bx(g,0.56,0.1,0.56,0x7a1a3a,0,0.2,0,{r:[0,Math.PI/4,0]});
  [0,1,2,3].forEach(i=>{ const a=i*RX; const x=Math.cos(a)*0.4,z=Math.sin(a)*0.4;
    sp(g,0.03,0xe8c040,x,0.2,z,{out:0.02,m:{metalness:0.5,roughness:0.3}});
    cy(g,0.005,0.03,0.07,0xe8c040,x,0.14,z,{out:0},6); });
  sp(g,0.05,0xe8c040,0,0.26,0,{out:0.02,s:[1,0.5,1]});
},{rueckzug:true,low:true});

/* 6 Gewölbeküche, Gans: großes Strohnest mit Ei */
rz('rz_strohnest','Strohnest',0.6,0.3,g=>{
  ring(g,0.42,0.16,0xd8b050,0.14,{s:[1,1,1.4]});
  cy(g,0.4,0.36,0.1,0xb88a38,0,0.06,0,{},14);
  for(let i=0;i<10;i++){ const a=i*0.63, r=0.5+(i%3)*0.04;
    stick(g,[Math.cos(a)*r,0.08+(i%2)*0.1,Math.sin(a)*r],[Math.cos(a+0.35)*(r+0.1),0.2,Math.sin(a+0.35)*(r+0.1)],0.012,0xe8c860); }
  sp(g,0.07,0xfaf4e4,0.12,0.16,-0.08,{s:[1,1.3,1]});
},{rueckzug:true,low:true});

/* 7 Thronsaal, Narr: Haufen bunter Kissen mit Quasten und Narrenschelle */
rz('rz_kissenhaufen','Kissenhaufen',0.65,0.42,g=>{
  const K=[[0xd83a3a,-0.22,0.07,-0.12,0.1],[0x3a6ad8,0.24,0.07,0.04,-0.4],[0x3ab86a,-0.02,0.07,0.28,0.5],[0xe8c040,0.02,0.19,-0.02,0.3],[0xa04ac8,-0.03,0.3,0.03,-0.2]];
  K.forEach(k=>{ sp(g,0.26,k[0],k[1],k[2]+0.01,k[3],{r:[0,k[4],0],s:[1,0.3,0.82]});
    [-1,1].forEach(s=>sp(g,0.025,0xf4e4a0,k[1]+Math.cos(k[4])*0.25*s,k[2],k[3]-Math.sin(k[4])*0.25*s,{out:0})); });
  stick(g,[0.35,0.02,0.35],[0.5,0.05,0.12],0.015,0x6a4128);
  [[0.5,0.12],[0.56,0.04],[0.46,0.02]].forEach((p,i)=>sp(g,0.035,[0xd83a3a,0x3ab86a,0x3a6ad8][i],p[0],0.08,p[1],{out:0.02}));
  sp(g,0.04,0xe8c040,0.53,0.08,0.06,{out:0.02,m:{metalness:0.6,roughness:0.3}});
},{rueckzug:true,low:true});

/* 8 Schmiede, Drache: Goldmünzenhaufen mit Edelsteinen und Pokal */
rz('rz_goldhort','Goldhort',0.65,0.4,g=>{
  const G={m:{color:0xe8c040,metalness:0.6,roughness:0.35,emissive:0x5a4000,emissiveIntensity:0.3}};
  add(g,new T.SphereGeometry(0.58,10,6,0,Math.PI*2,0,Math.PI/2),0xe8c040,0,0,0,Object.assign({s:[1,0.4,0.9]},G));
  for(let i=0;i<12;i++){ const a=i*2.4, r=0.3+(i%4)*0.08;
    cy(g,0.06,0.06,0.02,0xf0d050,Math.cos(a)*r,0.06+(3-i%4)*0.03,Math.sin(a)*r*0.9,Object.assign({r:[0.3*(i%3),0,0.2],out:0.02},G),10); }
  [[0xd8304a,-0.15,0.22,0.05],[0x30a8d8,0.18,0.18,-0.12],[0x3ad870,0.05,0.2,0.22]].forEach(s=>
    add(g,new T.OctahedronGeometry(0.06),s[0],s[1],s[2],s[3],{out:0.02,m:{emissive:s[0],emissiveIntensity:0.4}}));
  const p=new T.Group(); p.position.set(0.32,0.08,-0.2); g.add(p);
  cy(p,0.07,0.07,0.02,0xe8c040,0,0.01,0,G); cy(p,0.015,0.015,0.12,0xe8c040,0,0.08,0,G);
  cy(p,0.08,0.03,0.1,0xe8c040,0,0.19,0,G); sp(p,0.025,0xd8304a,0.075,0.19,0,{out:0,m:{emissive:0xd8304a,emissiveIntensity:0.4}});
},{rueckzug:true,low:true});

/* 9 Zauberturm, Eule: Sitzstange auf Ständer mit Nistkasten */
rz('rz_sitzstange','Sitzstange',0.55,1.85,g=>{
  cy(g,0.4,0.45,0.08,0x5a3a22,0,0.04,0,{},12);
  stick(g,[0,0.08,0],[0,1.6,0],0.05,0x7a5030);
  stick(g,[-0.45,1.6,0],[0.45,1.6,0],0.04,0x8a6038);
  sp(g,0.05,0x7a5030,-0.45,1.6,0,{out:0.02}); sp(g,0.05,0x7a5030,0.45,1.6,0,{out:0.02});
  bx(g,0.3,0.32,0.28,0x6a7aa8,0,1.06,0.12);
  bx(g,0.36,0.04,0.34,0x3a3a6a,0,1.24,0.12);
  cy(g,0.06,0.06,0.02,0x2a1f3d,0,1.1,0.27,{r:[RX,0,0],out:0},12);
  stick(g,[0,1.0,0.27],[0,1.0,0.34],0.012,0x5a3a22);
  sp(g,0.035,0xb8a0ee,0.3,1.66,0,glow(0xb8a0ee,0x8a6ae8,1.2));
  stick(g,[0.3,1.62,0],[0.3,1.64,0],0.01,0x2a1f3d);
},{rueckzug:true,low:false});

/* 10 Tutorial, Welpe: kleineres schlichtes Körbchen in Blau/Weiß mit Ball */
it('rz_welpenkorb','Welpenkörbchen',0.48,0.26,g=>{
  bx(g,0.8,0.08,0.6,0x4a8ad8,0,0.04,0);
  [[0,-0.27,0.8,0.06],[0,0.27,0.8,0.06]].forEach(r=>bx(g,r[2],0.16,r[3],0x4a8ad8,r[0],0.16,r[1]));
  [-1,1].forEach(s=>bx(g,0.06,0.16,0.48,0x4a8ad8,s*0.37,0.16,0));
  bx(g,0.66,0.06,0.46,0xf4f4f8,0,0.11,0,{out:0.03});
  [-0.2,0,0.2].forEach(x=>sp(g,0.02,0x4a8ad8,x,0.14,0,{out:0}));
  sp(g,0.07,0xff7a3a,0.22,0.21,0.1,{out:0.02});
},{rueckzug:true,low:true});

window.HSM_RUECKZUG={0:'rz_hundekorb',1:'rz_kratzbaum',2:'rz_ladestation',3:'rz_steinhoehle',4:'rz_heuhaus',5:'rz_samtkorb',6:'rz_strohnest',7:'rz_kissenhaufen',8:'rz_goldhort',9:'rz_sitzstange'};
// Liegeplatz je Gegenstand (lokal, y = Höhe der Liegefläche über dem Boden des Gegenstands):
window.HSM_RUECKZUG_SPOT=(()=>{
  const S={
    rz_hundekorb:{x:0,z:0,y:0.17}, rz_kratzbaum:{x:0.1,z:0,y:1.64}, rz_ladestation:{x:0,z:0.15,y:0},
    rz_steinhoehle:{x:-0.1,z:0.28,y:0.04}, rz_heuhaus:{x:0,z:0.4,y:0.06}, rz_samtkorb:{x:0,z:0,y:0.25},
    rz_strohnest:{x:0,z:0,y:0.11}, rz_kissenhaufen:{x:0,z:0,y:0.38}, rz_goldhort:{x:0,z:0,y:0.24},
    rz_sitzstange:{x:0,z:0,y:1.64}, rz_welpenkorb:{x:0,z:0,y:0.14}
  };
  const RAUM=window.HSM_RAUM||{};   // neue Räume: rueckzug:{key,x,z,y}, der Gegenstand steht in der Raum-Datei
  for(const n in RAUM){ const r=RAUM[n].rueckzug; if(r){ window.HSM_RUECKZUG[n]=r.key; S[r.key]={x:r.x||0,z:r.z||0,y:r.y||0}; } }
  for(const k in K){ const q=S[k]; S[k]={x:q.x*K[k],z:q.z*K[k],y:q.y*K[k]}; }
  return S;
})();

})();
