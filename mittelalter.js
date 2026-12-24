'use strict';
/* =========================================================
   Kapitel 2: Die Ritterburg
   Wird nach dem Hauptspiel geladen und ergänzt Items, Räume, Figuren und Aktionen.
   ========================================================= */
const CH2=5;                                   // erster Level-Index der Burg
const inBurg=()=>levelIdx>=CH2&&levelIdx<CH2+5;
const HOLZ=0x8c5a32, HOLZ2=0x6a4128, EISEN=0x55586a, STEIN=0x9a96a8, GOLD=0xf2c14e, KROT=0xb8323c;

/* ---------- Items ---------- */
const def=(name,r,h,build,o)=>Object.assign({name,r,h,build},o||{});
const RX=Math.PI/2;
Object.assign(ITEMDEF,{
  krone:def('Krone',0.3,0.4,g=>{ cy(g,0.24,0.24,0.14,GOLD,0,0.09,0,{},18); for(let i=0;i<6;i++){ const a=i/6*TAU; cy(g,0.001,0.07,0.2,GOLD,Math.cos(a)*0.2,0.26,Math.sin(a)*0.2,{out:0.02},6); sp(g,0.035,i%2?KROT:0x4da6ff,Math.cos(a)*0.24,0.09,Math.sin(a)*0.24,{out:0}); } }),
  zepter:def('Zepter',0.28,0.95,g=>{ cy(g,0.16,0.2,0.08,HOLZ2,0,0.04,0); cy(g,0.035,0.035,0.72,GOLD,0,0.42,0); sp(g,0.11,KROT,0,0.83,0); sp(g,0.05,GOLD,0,0.95,0); }),
  kelch:def('Kelch',0.2,0.46,g=>{ cy(g,0.13,0.15,0.04,GOLD,0,0.02,0); cy(g,0.03,0.03,0.18,GOLD,0,0.13,0); cy(g,0.16,0.07,0.22,GOLD,0,0.33,0); cy(g,0.13,0.13,0.02,0x7a1f3a,0,0.44,0,{out:0}); }),
  muenzen:def('Goldmünzen',0.3,0.2,g=>{ [[0,0],[0.17,0.08],[-0.15,0.1],[0.03,-0.17]].forEach(([x,z],i)=>cy(g,0.11,0.11,0.06+(i===0?0.12:0.04*i%0.08),GOLD,x,(0.06+(i===0?0.12:0.04*i%0.08))/2,z,{out:0.02},14)); }),
  schatulle:def('Schatulle',0.36,0.36,g=>{ bx(g,0.56,0.22,0.36,HOLZ,0,0.11,0); cy(g,0.18,0.18,0.56,HOLZ2,0,0.22,0,{r:[0,0,RX],s:[0.7,1,1]},14); bx(g,0.06,0.3,0.39,GOLD,-0.18,0.17,0,{out:0}); bx(g,0.06,0.3,0.39,GOLD,0.18,0.17,0,{out:0}); sp(g,0.05,GOLD,0,0.18,0.2,{out:0.02}); }),
  leuchter:def('Kerzenleuchter',0.34,0.9,g=>{ cy(g,0.18,0.22,0.06,GOLD,0,0.03,0); cy(g,0.035,0.035,0.5,GOLD,0,0.3,0); bx(g,0.56,0.04,0.04,GOLD,0,0.5,0,{out:0.02}); [-0.26,0,0.26].forEach(x=>{ cy(g,0.045,0.045,0.2,0xfff3d6,x,0.64,0,{out:0.02}); cy(g,0.001,0.04,0.11,0xffd23f,x,0.8,0,{out:0,m:{emissive:0xffa628,emissiveIntensity:1}}); }); }),
  helm:def('Ritterhelm',0.32,0.62,g=>{ cy(g,0.25,0.27,0.34,0xb8c2d0,0,0.18,0,{},18); sp(g,0.25,0xb8c2d0,0,0.35,0,{s:[1,0.6,1]}); bx(g,0.3,0.05,0.06,0x2a1f3d,0,0.26,0.25,{out:0}); bx(g,0.04,0.2,0.05,GOLD,0,0.22,0.27,{out:0}); sp(g,0.09,KROT,0,0.54,-0.04,{s:[0.6,1,1.6]}); }),
  kettenhemd:def('Kettenhemd',0.45,0.22,g=>{ bx(g,0.66,0.16,0.7,0x8d96a8,0,0.08,0,{out:0.03}); [-0.4,0.4].forEach(x=>bx(g,0.2,0.12,0.3,0x8d96a8,x,0.06,-0.18,{out:0.03})); for(let i=-2;i<=2;i++) bx(g,0.62,0.012,0.04,0xb8c2d0,0,0.167,i*0.13,{out:0}); },{flat:true}),
  stiefel:def('Lederstiefel',0.5,0.62,g=>{ [-0.2,0.2].forEach(x=>{ bx(g,0.26,0.14,0.56,HOLZ2,x,0.07,0.05); bx(g,0.24,0.46,0.28,HOLZ,x,0.37,-0.09); bx(g,0.28,0.09,0.32,0x4a2a18,x,0.58,-0.09,{out:0.02}); }); }),
  gewand:def('Gewand',0.45,0.24,g=>{ bx(g,0.72,0.12,0.78,0x6a3a8a,0,0.06,0,{out:0.03}); bx(g,0.68,0.11,0.6,0x8a52aa,0,0.175,0.04,{out:0.03}); bx(g,0.1,0.015,0.6,GOLD,0,0.238,0.04,{out:0}); },{flat:true}),
  pantoffel:def('Seidenschuhe',0.4,0.2,g=>{ [-0.17,0.17].forEach(x=>{ sp(g,0.14,KROT,x,0.08,0,{s:[0.9,0.6,1.8]}); sp(g,0.05,GOLD,x,0.14,0.18,{out:0.02}); }); }),
  spiegel:def('Handspiegel',0.26,0.16,g=>{ cy(g,0.22,0.22,0.07,GOLD,0,0.04,-0.08,{},20); cy(g,0.17,0.17,0.02,0xcfeaff,0,0.085,-0.08,{out:0},20); bx(g,0.09,0.06,0.3,GOLD,0,0.035,0.24,{out:0.02}); }),
  puppe:def('Stoffritter',0.3,0.7,g=>{ bx(g,0.3,0.28,0.18,0x4a6ad0,0,0.26,0); sp(g,0.14,0xf2d0b0,0,0.52,0); cy(g,0.001,0.14,0.16,0x8d96a8,0,0.66,0); [-0.09,0.09].forEach(x=>{ bx(g,0.09,0.14,0.11,HOLZ2,x,0.07,0); sp(g,0.02,0x2a1f3d,x*0.5,0.54,0.13,{out:0}); }); }),
  /* Küche */
  kessel:def('Kupferkessel',0.4,0.56,g=>{ sp(g,0.3,0xc0713a,0,0.26,0,{s:[1,0.9,1]}); cy(g,0.27,0.27,0.07,0x9a5528,0,0.49,0); add(g,new T.TorusGeometry(0.24,0.022,6,18,Math.PI),EISEN,0,0.5,0,{out:0.02}); }),
  holzschale:def('Holzschale',0.34,0.2,g=>{ cy(g,0.32,0.2,0.18,0xb98650,0,0.09,0,{},18); cy(g,0.27,0.27,0.02,HOLZ2,0,0.182,0,{out:0},18); }),
  holzteller:def('Holzteller',0.36,0.09,g=>{ cy(g,0.36,0.31,0.08,0xc99a63,0,0.04,0,{},22); add(g,new T.TorusGeometry(0.28,0.016,5,22),HOLZ,0,0.083,0,{r:[RX,0,0],out:0}); },{flat:true}),
  krug:def('Tonkrug',0.28,0.66,g=>{ sp(g,0.22,0xc07a50,0,0.22,0,{s:[1,1.05,1]}); cy(g,0.1,0.14,0.22,0xc07a50,0,0.47,0); cy(g,0.13,0.11,0.08,0xa86040,0,0.61,0); add(g,new T.TorusGeometry(0.14,0.035,8,14),0xa86040,0.22,0.4,0,{out:0.02}); }),
  wurst:def('Würste',0.36,0.18,g=>{ [-0.14,0,0.14].forEach((z,i)=>{ cy(g,0.065,0.065,0.46,0xa8503a,0,0.075,z,{r:[0,0,RX]}); [-0.24,0.24].forEach(x=>sp(g,0.065,0xa8503a,x,0.075,z,{out:0.02})); }); }),
  braten:def('Braten',0.45,0.4,g=>{ cy(g,0.44,0.4,0.05,0x8d96a8,0,0.025,0,{},22); sp(g,0.24,0xb8682e,0,0.2,0,{s:[1.25,0.75,1]}); [-0.3,0.3].forEach(x=>{ cy(g,0.035,0.035,0.18,0xfff3d6,x,0.25,0,{r:[0,0,x>0?-0.9:0.9]}); }); sp(g,0.06,0x6fcf7e,0.18,0.09,0.24,{out:0.02}); sp(g,0.06,0xe0425a,-0.16,0.09,0.26,{out:0.02}); }),
  mehlsack:def('Mehlsack',0.34,0.62,g=>{ sp(g,0.28,0xe8d8b8,0,0.24,0,{s:[1,0.95,0.85]}); cy(g,0.08,0.14,0.14,0xe8d8b8,0,0.52,0); add(g,new T.TorusGeometry(0.09,0.02,5,14),HOLZ,0,0.5,0,{r:[RX,0,0],out:0}); }),
  fass:def('Fässchen',0.34,0.58,g=>{ cy(g,0.26,0.26,0.54,HOLZ,0,0.27,0,{},16); sp(g,0.29,HOLZ,0,0.27,0,{s:[1,0.6,1],out:0}); [0.1,0.44].forEach(y=>add(g,new T.TorusGeometry(0.275,0.022,6,20),EISEN,0,y,0,{r:[RX,0,0],out:0})); cy(g,0.23,0.23,0.02,0xb98650,0,0.545,0,{out:0},16); }),
  kraeuterbund:def('Kräuterbund',0.28,0.2,g=>{ for(let i=0;i<5;i++) stick(g,[(i-2)*0.04,0.05,-0.26],[(i-2)*0.1,0.1,0.22],0.022,0x6a9a4a); for(let i=0;i<7;i++) sp(g,0.07,i%3?0x6fa858:0x9a7ac8,(i%4-1.5)*0.12,0.1,0.16+(i%2)*0.08,{out:0.015}); cy(g,0.07,0.07,0.05,0xc99a63,0,0.06,-0.14,{r:[RX,0,0],out:0.02}); }),
  /* Thronsaal */
  pokal:def('Pokal',0.26,0.66,g=>{ bx(g,0.28,0.1,0.28,HOLZ2,0,0.05,0); cy(g,0.04,0.04,0.2,GOLD,0,0.2,0); sp(g,0.19,GOLD,0,0.45,0,{s:[1,1.05,1]}); cy(g,0.19,0.19,0.03,0xfff0b0,0,0.6,0,{out:0.02}); [-0.21,0.21].forEach(x=>add(g,new T.TorusGeometry(0.09,0.025,6,14),GOLD,x,0.46,0,{out:0})); }),
  juwel:def('Juwelen',0.26,0.22,g=>{ [[0,0,0x4da6ff,0.14],[0.16,0.08,KROT,0.1],[-0.14,0.08,0x3fc47a,0.1],[0.04,-0.15,0xc06adf,0.09]].forEach(([x,z,c,r])=>add(g,new T.OctahedronGeometry(r),c,x,r,z,{out:0.025})); }),
  laute:def('Laute',0.38,1.1,g=>{ sp(g,0.27,0xc98a4a,0,0.3,0,{s:[1,1.15,0.5]}); cy(g,0.08,0.08,0.02,0x3a2416,0,0.34,0.14,{r:[RX,0,0],out:0}); bx(g,0.09,0.5,0.07,HOLZ2,0,0.77,0); bx(g,0.13,0.2,0.07,HOLZ2,0,1.04,-0.06,{r:[-0.6,0,0]}); [-0.02,0.02].forEach(x=>bx(g,0.006,0.7,0.006,0xfff3d6,x,0.6,0.15,{out:0})); }),
  /* Schmiede */
  hammer:def('Hammer',0.32,0.18,g=>{ cy(g,0.035,0.035,0.56,HOLZ,0,0.08,0.06,{r:[RX,0,0]}); bx(g,0.34,0.15,0.16,EISEN,0,0.08,-0.24); }),
  zange:def('Zange',0.3,0.1,g=>{ stick(g,[-0.1,0.05,0.3],[0.04,0.05,-0.16],0.028,EISEN); stick(g,[0.1,0.05,0.3],[-0.04,0.05,-0.16],0.028,EISEN); [-1,1].forEach(k=>stick(g,[k*0.04,0.05,-0.16],[k*0.01,0.05,-0.32],0.035,EISEN)); sp(g,0.045,0x2a1f3d,0,0.06,-0.05,{out:0}); }),
  hufeisen:def('Hufeisen',0.26,0.09,g=>{ add(g,new T.TorusGeometry(0.2,0.055,6,18,Math.PI*1.45),0x8d96a8,0,0.055,0,{r:[RX,0,-0.72],out:0.025}); }),
  barren:def('Eisenbarren',0.36,0.18,g=>{ bx(g,0.56,0.16,0.24,0x8d96a8,0,0.08,0); bx(g,0.44,0.02,0.15,0xb8c2d0,0,0.17,0,{out:0}); },{flat:true}),
  schwert:def('Schwert',0.55,0.14,g=>{ bx(g,0.13,0.04,0.86,0xd8dee8,0,0.05,-0.15,{out:0.025}); cy(g,0.001,0.09,0.14,0xd8dee8,0,0.05,-0.65,{r:[-RX,0,0],s:[1,1,0.35],out:0.02},4); bx(g,0.42,0.09,0.09,GOLD,0,0.06,0.32); cy(g,0.045,0.045,0.24,HOLZ2,0,0.06,0.48,{r:[RX,0,0]}); sp(g,0.07,GOLD,0,0.06,0.63); }),
  schild:def('Schild',0.45,0.18,g=>{ cy(g,0.44,0.44,0.1,KROT,0,0.05,0,{},24); add(g,new T.TorusGeometry(0.42,0.04,6,26),EISEN,0,0.1,0,{r:[RX,0,0],out:0}); bx(g,0.12,0.02,0.7,GOLD,0,0.11,0,{out:0}); bx(g,0.7,0.02,0.12,GOLD,0,0.11,0,{out:0}); sp(g,0.1,EISEN,0,0.12,0,{s:[1,0.6,1],out:0.02}); },{flat:true}),
  axt:def('Axt',0.4,0.16,g=>{ cy(g,0.04,0.04,0.8,HOLZ,0,0.07,0,{r:[RX,0,0]}); bx(g,0.3,0.1,0.24,EISEN,0.14,0.07,-0.3); bx(g,0.08,0.06,0.36,0xb8c2d0,0.32,0.07,-0.3,{out:0.02}); }),
  eimer:def('Eimer',0.3,0.62,g=>{ cy(g,0.26,0.21,0.4,HOLZ,0,0.2,0,{},14); [0.07,0.33].forEach(y=>add(g,new T.TorusGeometry(y>0.2?0.252:0.22,0.018,5,18),EISEN,0,y,0,{r:[RX,0,0],out:0})); cy(g,0.23,0.23,0.02,0x4da6ff,0,0.4,0,{out:0},14); add(g,new T.TorusGeometry(0.25,0.018,5,18,Math.PI),EISEN,0,0.4,0,{out:0}); }),
  kohle:def('Kohlenkorb',0.36,0.4,g=>{ cy(g,0.32,0.24,0.24,0xb98650,0,0.12,0,{},12); [[0,0.3,0],[0.14,0.27,0.08],[-0.15,0.27,0.05],[0.02,0.27,-0.15],[-0.05,0.28,0.15]].forEach(([x,y,z])=>add(g,new T.DodecahedronGeometry(0.11),0x2a2a32,x,y,z,{out:0.02})); }),
  /* Bibliothek */
  rolle:def('Schriftrolle',0.32,0.18,g=>{ cy(g,0.09,0.09,0.62,0xf2e2b8,0,0.09,0,{r:[0,0,RX]}); [-0.33,0.33].forEach(x=>sp(g,0.06,HOLZ,x,0.09,0,{out:0.02})); cy(g,0.095,0.095,0.07,KROT,0,0.09,0,{r:[0,0,RX],out:0}); }),
  tintenfass:def('Tintenfass',0.22,0.7,g=>{ cy(g,0.15,0.17,0.2,0x3a3550,0,0.1,0); cy(g,0.07,0.07,0.07,EISEN,0,0.23,0); stick(g,[0,0.2,0],[0.18,0.62,-0.06],0.016,0xf2f2f7); sp(g,0.08,0xf2f2f7,0.15,0.55,-0.05,{s:[0.5,2,0.25],r:[0,0,-0.4],out:0.02}); }),
  sanduhr:def('Sanduhr',0.24,0.6,g=>{ [0.03,0.54].forEach(y=>cy(g,0.19,0.19,0.06,HOLZ,0,y,0)); cy(g,0.13,0.02,0.22,0xcfeaff,0,0.17,0); cy(g,0.02,0.13,0.22,0xcfeaff,0,0.4,0); cy(g,0.02,0.09,0.11,0xf0c968,0,0.12,0.02,{out:0}); [-0.15,0.15].forEach(x=>cy(g,0.015,0.015,0.48,HOLZ2,x,0.29,0,{out:0})); }),
  kristall:def('Kristallkugel',0.3,0.62,g=>{ cy(g,0.16,0.22,0.14,GOLD,0,0.07,0); sp(g,0.24,0x9ad8ff,0,0.36,0,{m:{emissive:0x5fa8ff,emissiveIntensity:0.6}}); sp(g,0.07,0xffffff,-0.08,0.44,0.17,{out:0}); }),
  schaedel:def('Totenschädel',0.26,0.36,g=>{ sp(g,0.2,0xf0ead8,0,0.22,-0.02,{s:[1,0.95,1.05]}); bx(g,0.22,0.1,0.18,0xf0ead8,0,0.06,0.07); [-0.07,0.07].forEach(x=>sp(g,0.05,0x2a1f3d,x,0.21,0.17,{out:0})); sp(g,0.025,0x2a1f3d,0,0.14,0.19,{out:0}); }),
  trank:def('Zaubertrank',0.2,0.6,g=>{ sp(g,0.19,0x6fe08a,0,0.19,0,{m:{emissive:0x2fa85a,emissiveIntensity:0.5}}); cy(g,0.06,0.07,0.2,0xcfeaff,0,0.44,0); cy(g,0.07,0.07,0.08,HOLZ,0,0.56,0); }),
  zauberbuch:def('Zauberbuch',0.45,0.22,g=>{ bx(g,0.74,0.2,0.56,0x4a2a7a,0,0.1,0); bx(g,0.66,0.13,0.6,0xfff3d6,0.04,0.1,0,{out:0.02}); add(g,new T.OctahedronGeometry(0.09),GOLD,0,0.22,0,{s:[1,0.3,1],out:0.02}); [-0.3,0.3].forEach(x=>bx(g,0.05,0.215,0.57,GOLD,x,0.1,0,{out:0})); },{flat:true})
});
function paintPortrait(g,w,h){ g.fillStyle='#3a2a4a'; g.fillRect(0,0,w,h); g.fillStyle='#8a2a3a'; g.beginPath(); g.moveTo(w*.1,h); g.lineTo(w*.5,h*.55); g.lineTo(w*.9,h); g.fill(); g.fillStyle='#f2c9a0'; g.beginPath(); g.arc(w*.5,h*.42,w*.2,0,TAU); g.fill(); g.fillStyle='#f2c14e'; g.fillRect(w*.32,h*.16,w*.36,h*.1); for(let i=0;i<3;i++) g.fillRect(w*(.32+i*.15),h*.09,w*.06,h*.1); g.fillStyle='#2a1f3d'; g.fillRect(w*.42,h*.4,w*.05,h*.04); g.fillRect(w*.54,h*.4,w*.05,h*.04); }
function paintCrest(g,w,h){ g.fillStyle='#b8323c'; g.fillRect(0,0,w,h); g.fillStyle='#f2c14e'; g.fillRect(w*.42,0,w*.16,h); g.fillRect(0,h*.38,w,h*.16); g.fillStyle='#35286b'; g.beginPath(); g.arc(w*.5,h*.46,w*.18,0,TAU); g.fill(); }
const banner=(c,c2)=>({h:2.3,r:0.6,build(g){
  cy(g,0.05,0.05,1.3,GOLD,0,2.24,0.09,{r:[0,0,RX]}); bx(g,1.0,1.8,0.05,c,0,1.3,0.05,{out:0.03});
  [-0.25,0.25].forEach(x=>cy(g,0.001,0.25,0.4,c,x,0.2,0.05,{r:[Math.PI,0,0],s:[1,1,0.12],out:0.02},4));
  add(g,new T.OctahedronGeometry(0.26),c2,0,1.45,0.09,{s:[1,1.3,0.15],out:0}); bx(g,1.0,0.09,0.06,c2,0,2.05,0.055,{out:0});
}});
const BANNERS=[banner(KROT,GOLD),banner(0x2f4fa0,0xf2f2f7),banner(0x2f7a52,GOLD),banner(0x6a3a8a,0xf2f2f7)];
const PORTRAITS=[framed(1.3,1.7,paintPortrait,GOLD),framed(1.2,1.2,paintCrest,HOLZ),framed(2.0,1.3,paintMount,GOLD),framed(1.0,1.4,paintFlower,HOLZ2)];
ITEMDEF.banner=Object.assign({name:'Banner',wall:true},BANNERS[0]);
ITEMDEF.gemaelde=Object.assign({name:'Gemälde',wall:true},PORTRAITS[0]);
ITEMDEF.geweih=def('Geweih',0.65,0.9,g=>{ bx(g,0.4,0.5,0.08,HOLZ,0,0.25,0.04); sp(g,0.14,0xa8764a,0,0.3,0.14,{s:[0.9,1.2,0.8]}); [-1,1].forEach(k=>{ stick(g,[k*0.08,0.4,0.14],[k*0.45,0.66,0.14],0.04,0xf0e2c0); stick(g,[k*0.45,0.66,0.14],[k*0.6,0.9,0.14],0.032,0xf0e2c0); stick(g,[k*0.3,0.56,0.14],[k*0.26,0.82,0.14],0.028,0xf0e2c0); }); },{wall:true});
ITEMDEF.kreuzschwerter=def('Gekreuzte Schwerter',0.6,1.3,g=>{ [-1,1].forEach(k=>{ const p=new T.Group(); p.position.set(0,0.65,0.07+(k>0?0.04:0)); p.rotation.z=k*0.75; g.add(p); bx(p,0.11,1.0,0.035,0xd8dee8,0,0.15,0,{out:0.025}); bx(p,0.36,0.08,0.06,GOLD,0,-0.38,0); cy(p,0.04,0.04,0.2,HOLZ2,0,-0.52,0); }); },{wall:true});

const vs=(from,list)=>[{},...pairs(from,list)];
Object.assign(VARIANTS,{
  banner:BANNERS, gemaelde:PORTRAITS, geweih:[{}], kreuzschwerter:[{}],
  kelch:vs([GOLD],[[0xc8d0dc],[0xc0713a]]), leuchter:vs([GOLD],[[0x8d96a8],[0x55586a]]),
  gewand:vs([0x6a3a8a,0x8a52aa],[[0x8a2a32,0xb8323c],[0x1f4a7a,0x2f6fb0],[0x2f5a3a,0x3f8a52]]),
  pantoffel:vs([KROT],[[0x2f6fb0],[0x3f8a52],[0x8a52aa]]), puppe:vs([0x4a6ad0],[[KROT],[0x3f8a52]]),
  schatulle:vs([HOLZ,HOLZ2],[[0x3a3550,0x22202f],[0x8a2a32,0x6a1f28]]), helm:vs([KROT],[[0x2f4fa0],[0xf2f2f7]]),
  schild:vs([KROT],[[0x2f4fa0],[0x2f7a52],[0x6a3a8a]]), krug:vs([0xc07a50,0xa86040],[[0x6a8ab0,0x4a6a90],[0x9aa878,0x7a8858]]),
  holzschale:vs([0xb98650],[[0x8c5a32],[0xd9b47a]]), kissen:VARIANTS.kissen,
  trank:vs([0x6fe08a],[[0xff7aa0],[0x6ac8ff],[0xffc04a]]), rolle:vs([KROT],[[0x2f4fa0],[0x2f7a52]]),
  zauberbuch:vs([0x4a2a7a],[[0x7a2a32],[0x1f4a7a],[0x2f5a3a],[0x5a3a20],[0x2a2a35]])
});
Object.assign(STACK,{holzteller:{step:0,max:6},holzschale:{step:0.09,max:5},muenzen:{step:0,max:3},barren:{step:0,max:5},schild:{step:0.11,max:4},fass:{step:0,max:2}});

/* Truhen-Kategorien */
Object.assign(CATS,{
  gewand:{label:'Gewänder',types:'gewand,kettenhemd,stiefel,pantoffel,helm'},
  zierde:{label:'Zierde',types:'banner,gemaelde,geweih,kreuzschwerter,krone,zepter,kelch,muenzen,schatulle,leuchter,spiegel,pokal,juwel,laute,puppe'},
  waffen:{label:'Waffen',types:'schwert,schild,axt'},
  werkzeug:{label:'Werkzeug',types:'hammer,zange,hufeisen,barren,eimer,kohle'},
  wissen:{label:'Wissen',types:'rolle,tintenfass,sanduhr,kristall,schaedel,trank,zauberbuch'}
});
CATS.kueche.types+=',kessel,holzschale,holzteller,krug,wurst,braten,mehlsack,fass,kraeuterbund';

/* ---------- Level ---------- */
const list=s=>{ const out=[]; for(const part of s.split(',')){ const [t,n]=part.split('*'); for(let i=0;i<(+n||1);i++) out.push(t); } return out; };
LEVELS.push(
  {title:'1 · Turmgemach',actor:'cat',bg:'#6a3a5a,#38203a,#1e1224',hint:'Das Schlafgemach von König und Königin. Klick auf die Bettvorhänge, um sie zu ziehen.',
   items:list('krone*2,zepter,gewand*4,pantoffel*2,stiefel*2,kissen*3,decke*2,schatulle*2,spiegel*2,leuchter*2,kelch*2,juwel*2,puppe,laute,vase,gemaelde*3,banner*2')},
  {title:'2 · Gewölbeküche',actor:'dog',bg:'#6a4a32,#382618,#1e140c',hint:'Ein Festmahl will vorbereitet werden. Klick auf den Kessel am Feuer, um es zu schüren.',
   items:list('kessel*2,holzschale*4,holzteller*5,krug*3,brot*2,kaese*2,apfel*2,wurst*2,braten*2,mehlsack*2,fass*2,kraeuterbund*3,eier*2,kuchen,geweih')},
  {title:'3 · Thronsaal',actor:'narr',bg:'#7a2a3a,#40182a,#200c18',hint:'Schmück den Thronsaal. Klick auf den zusammengerollten Teppich. Der Hofnarr klaut, wenn ihm langweilig ist.',
   items:list('banner*5,gemaelde*3,kreuzschwerter,geweih,krone,zepter,pokal*3,kelch*5,juwel*3,muenzen*5,leuchter*3,kissen*2,laute,helm*2,schild*2,schwert')},
  {title:'4 · Schmiede',actor:'drache',bg:'#4a3a42,#2a2028,#140e14',hint:'Klick fünfmal auf den Amboss, um ein Schwert zu schmieden. Der kleine Drache will gekrault werden.',
   items:list('hammer*3,zange*2,hufeisen*5,barren*5,schwert*2,schild*3,axt*2,eimer*2,kohle*2,helm*3,kettenhemd*2,stiefel,kreuzschwerter,fass*2')},
  {title:'5 · Zauberturm',actor:'eule',bg:'#2a2a5a,#181838,#0c0c1e',hint:'Zünde die Kerzen an und fang die Zauberbücher. Die Kristallkugel sucht ihren Sockel …',
   items:list('buch*6,rolle*6,tintenfass*3,sanduhr*2,kristall,schaedel*2,trank*5,leuchter*2,kelch,gemaelde*2,banner,kissen*2,schatulle')}
);
STICKERS.push(
  ['done5','👑','Königliche Nachtruhe','Das Turmgemach einräumen'],['done6','🍗','Festschmaus','Die Gewölbeküche einräumen'],['done7','🏰','Hofstaat','Den Thronsaal einräumen'],
  ['done8','⚒️','Meisterschmied','Die Schmiede einräumen'],['done9','🦉','Gelehrt','Den Zauberturm einräumen'],['secret','🗝️','Geheimnis gelüftet','Finde das Geheimfach'],['catch','📖','Buchfänger','Alle Zauberbücher gefangen']
);

/* ---------- Bausteine für die Burg ---------- */
const flames=[], torches=[];
let room={};                                   // Zustand der Raum-Aktion
function flame(parent,x,y,z,s){
  const g=new T.Group(); g.position.set(x,y,z); parent.add(g);
  cy(g,0.001,0.16*s,0.45*s,0xff8a3c,0,0.22*s,0,{out:0,cast:false,m:{emissive:0xff6a1c,emissiveIntensity:1}},8);
  cy(g,0.001,0.09*s,0.28*s,0xffe27a,0,0.15*s,0.05*s,{out:0,cast:false,m:{emissive:0xffd23f,emissiveIntensity:1}},8);
  flames.push({g,p:Math.random()*9}); return g;
}
function torch(wall,x,y,z,ry){
  const g=new T.Group(); g.position.set(x,y,z); g.rotation.y=ry; wall.add(g);
  bx(g,0.22,0.4,0.1,EISEN,0,0,0.05); stick(g,[0,-0.15,0.1],[0,0.35,0.4],0.07,HOLZ2); flame(g,0,0.35,0.42,1);
  wallBlocks.push({g:wall,u0:(ry?z:x)-0.35,u1:(ry?z:x)+0.35,y0:y-0.5,y1:y+0.9});
  torches.push({wall,x:x+Math.sin(ry)*0.6,y:y+0.5,z:z+Math.cos(ry)*0.6});
}
function archWindow(wall,x,y,z,ry){
  const g=new T.Group(); g.position.set(x,y,z); g.rotation.y=ry; wall.add(g);
  bx(g,1.8,2.2,0.1,0x8a8698,0,0,0,{out:0.03,cast:false});
  cy(g,0.9,0.9,0.1,0x8a8698,0,1.1,0,{r:[RX,0,0],out:0.03,cast:false},20);
  const m=new T.MeshBasicMaterial({color:0xcfeaff}); glasses.push(m);
  const a=new T.Mesh(new T.PlaneGeometry(1.45,2.0),m); a.position.set(0,0,0.065); g.add(a);
  const b=new T.Mesh(new T.CircleGeometry(0.725,20,0,Math.PI),m); b.position.set(0,1.0,0.065); g.add(b);
  [-0.36,0.36].forEach(px=>bx(g,0.06,2.4,0.05,EISEN,px,0.15,0.09,{out:0,cast:false}));
  bx(g,1.45,0.06,0.05,EISEN,0,0.2,0.09,{out:0,cast:false});
  wallBlocks.push({g:wall,u0:(ry?z:x)-1.0,u1:(ry?z:x)+1.0,y0:y-1.15,y1:y+2.0});
}
const stoneWall=(base,a,b)=>c=>{ c.fillStyle=base; c.fillRect(0,0,32,64); for(let r=0;r<8;r++){ const off=(r%2)*8; for(let i=-1;i<2;i++){ c.fillStyle=(r+i)%3?a:b; c.fillRect(i*16+off+1,r*8+1,14,6); } } };
const flagstones=(base,a,b)=>g=>{ g.fillStyle=base; g.fillRect(0,0,64,64); [[1,1,30,20],[33,1,30,28],[1,23,18,24],[21,23,26,18],[49,31,14,32],[1,49,30,14],[33,43,14,20],[21,42,10,5]].forEach(([x,y,w,h],i)=>{ g.fillStyle=i%2?a:b; g.fillRect(x,y,w,h); }); };
const planks=(c)=>g=>{ for(let i=0;i<4;i++){ g.fillStyle=c[i]; g.fillRect(0,i*16,64,16); g.fillStyle='rgba(40,20,10,.45)'; g.fillRect(0,i*16,64,1); g.fillRect((i*23+9)%64,i*16,1,16); } };
function castleShell(o){
  ROOM={x0:-8,x1:8,z0:-6.5,z1:6.5,h:6.5}; flames.length=0; torches.length=0; room={};
  return buildShell(Object.assign({floorRep:[5,4],slab:0x4a4658,wallBase:0xa8a2b4,trim:0x7a7488,wall:stoneWall('#6e6880','#a8a2b4','#98929f'),floor:flagstones('#6a6472','#b4aeb8','#a29ca8')},o));
}
function barrelFurn(id,x,z){
  const U=unit(id,'Fass',x,z,'S',1.3,1.3), l=U.l;
  cy(l,0.6,0.6,1.3,HOLZ,0,0.65,0,{},18); [0.2,1.1].forEach(y=>add(l,new T.TorusGeometry(0.62,0.05,6,22),EISEN,0,y,0,{r:[RX,0,0],out:0}));
  surf(U,1.31,-0.45,0.45,-0.45,0.45,99,'ablage');
}
function rugC(rect,a,b){ buildRug(rect,(g,w,h)=>{ g.fillStyle=a; g.fillRect(0,0,w,h); g.fillStyle=b; g.fillRect(4,4,w-8,h-8); g.fillStyle=a; g.fillRect(8,8,w-16,h-16); g.fillStyle=b; for(let i=14;i<52;i+=12)for(let j=14;j<52;j+=12) g.fillRect(i,j,5,5); },0x6a2028); }
const chest4=(id,name,x,z,face,w)=>drawers(unit(id,name,x,z,face,w,1.3),{h:1.5,color:HOLZ,front:0xa8704a,topColor:HOLZ2,rows:2,cols:2,top:'ablage'});
const noRug=()=>{ RUG={x0:0,x1:0,z0:0,z1:0}; rugSurf={id:'teppich',furn:null,tag:'teppich',kind:'rug',y:RUG_Y,x0:0,x1:0,z0:0,z1:0,clear:99}; };

/* 1: Königsgemach – Aktion: Bettvorhänge ziehen */
function buildGemach(){
  const W=castleShell({floor:planks(['#a8764a','#9c6c42','#b07e50','#94643c']),floorRep:[8,6.5]});
  archWindow(W.B,-1.0,3.6,-6.44,0); torch(W.B,1.4,3.6,-6.5,0); torch(W.L,-8,3.6,-2.6,RX);
  rugC({x0:-4.0,x1:2.4,z0:-1.6,z1:3.2},'#8a2a3a','#d9a84a');
  const U=unit('bett','Himmelbett',4.9,-3.9,'S',4.6,5.0), l=U.l;
  bx(l,4.6,0.7,5.0,HOLZ2,0,0.35,0); bx(l,4.4,0.45,4.8,0xfff7ea,0,0.92,0); bx(l,4.5,0.16,3.1,KROT,0,1.2,0.75,{out:0.04}); bx(l,4.5,0.17,0.35,GOLD,0,1.21,-0.85,{out:0.03});
  bx(l,4.6,1.9,0.18,HOLZ,0,1.5,-2.55); [-1.1,1.1].forEach(x=>sp(l,0.6,0xfff3d6,x,1.35,-1.85,{s:[1.4,0.4,0.85]}));
  const posts=[[-2.2,-2.4],[2.2,-2.4],[-2.2,2.4],[2.2,2.4]];
  const himmel=new T.Group(); himmel.userData.act='vorhang'; l.add(himmel);
  posts.forEach(([x,z])=>{ cy(himmel,0.11,0.11,4.3,HOLZ2,x,2.15,z); sp(himmel,0.17,GOLD,x,4.4,z); });
  [-2.4,2.4].forEach(z=>bx(himmel,4.5,0.3,0.12,KROT,0,4.15,z)); [-2.2,2.2].forEach(x=>bx(himmel,0.12,0.3,4.9,KROT,x,4.15,0));
  const curtains=[];
  [-2.3,2.3].forEach(x=>{ const c=new T.Group(); c.position.set(x,0,-2.3); l.add(c); bx(c,0.1,3.3,1,0x9c2a38,0,2.35,0.5,{out:0.03}); c.userData.act='vorhang'; curtains.push(c); });
  surf(U,1.29,-2.0,2.0,-1.3,2.3,99,'bett');
  room={u:0,target:0,curtains,set(v){ this.u=this.target=v; }};
  cabinet(unit('schrank','Gewandschrank',-5.9,-5.9,'S',3.4,1.2),{y1:4.4,color:HOLZ,inner:HOLZ2,door:0xa8704a,shelves:[0.14,1.45,2.8],tag:'kleider'});
  table(unit('frisiertisch','Frisiertisch',-2.9,-5.75,'S',2.2,1.3),1.8,0xa8704a,HOLZ2,'tisch'); table(unit('nachttisch','Nachttisch',1.6,-5.85,'S',1.4,1.2),1.5,0xa8704a,HOLZ2,'tisch');
  chest4('truhenbank','Kommode',-7.3,0.4,'E',3.8); bookcase(unit('regal','Regal',-7.48,4.2,'E',2.6,0.95),[0.5,1.9,3.3],HOLZ,HOLZ2,'regal');
  chest4('fussbank','Fußbank',4.9,-0.6,'S',3.6);
  wallShelf('brett',7.65,2.6,'W',3.2,[2.2,3.6],HOLZ,HOLZ2);
  table(unit('teetisch','Tischchen',-0.8,0.8,'S',2.4,1.6),1.1,0xa8704a,HOLZ2,'tisch');
  buildBox(2.4,4.4);
}

/* 2: Burgküche – Aktion: Feuer schüren */
function buildBurgkueche(){
  const W=castleShell({});
  archWindow(W.L,-7.94,3.6,3.4,RX); torch(W.L,-8,3.8,-1.6,RX); torch(W.B,7.2,3.8,-6.5,0);
  noRug();
  const U=unit('kamin','Feuerstelle',-4.6,-5.6,'S',4.6,1.8), l=U.l;
  [-1.95,1.95].forEach(x=>bx(l,0.7,3.0,1.6,STEIN,x,1.5,0)); bx(l,4.6,0.5,1.7,STEIN,0,3.25,0); bx(l,3.2,3.0,0.2,0x2a2028,0,1.5,-0.75,{out:0.02}); bx(l,3.2,0.14,1.6,0x55505e,0,0.07,0);
  [-0.5,0.1,0.6].forEach((x,i)=>cy(l,0.14,0.14,1.3,HOLZ2,x,0.28,0,{r:[RX,0,(i-1)*0.5]}));
  const fire=[-0.55,0,0.55].map(x=>flame(l,x,0.35,0.15,1.3));
  const pot=new T.Group(); pot.userData.act='feuer'; l.add(pot);
  stick(pot,[0,3.0,0.1],[0,2.2,0.1],0.04,EISEN); sp(pot,0.65,0x3a3a46,0,1.55,0.15,{s:[1,0.85,1]}); cy(pot,0.55,0.55,0.12,EISEN,0,2.08,0.15,{},20); cy(pot,0.48,0.48,0.03,0xa8c060,0,2.15,0.15,{out:0},20);
  surf(U,3.5,-2.2,2.2,-0.7,0.75,99,'ablage');
  room={boost:0,fire};
  cabinet(unit('vorrat','Vorratsschrank',0.0,-5.9,'S',3.0,1.2),{y1:4.2,color:HOLZ,inner:HOLZ2,door:0xa8704a,shelves:[0.14,1.45,2.8],tag:'kueche'});
  bookcase(unit('regal','Küchenregal',3.6,-6.02,'S',3.4,0.95),[0.5,1.9,3.3,4.7],0xa8704a,HOLZ2,'regal');
  table(unit('tafel','Küchentisch',1.0,-0.2,'S',5.0,2.4),1.7,0xc99a63,HOLZ2,'arbeit');
  chest4('anrichte','Anrichte',-7.3,0.6,'E',3.8);
  barrelFurn('fass1',6.9,-5.5); barrelFurn('fass2',7.0,-3.9); barrelFurn('fass3',-7.0,-3.4);
  table(unit('hackblock','Hackbank',6.9,0.6,'W',3.4,1.4),1.5,0xa8704a,HOLZ2,'arbeit');
  wallShelf('brett',7.65,0.6,'W',3.6,[2.8,4.2],HOLZ,HOLZ2); wallShelf('brett2',-7.65,-3.6,'E',2.4,[2.8,4.2],HOLZ,HOLZ2);
  buildBox(-2.6,3.6);
}

/* 3: Thronsaal – Aktion: Roten Teppich ausrollen */
function buildThron(){
  const W=castleShell({floor:flagstones('#7a707e','#d8d0c4','#c4bcb2'),wall:stoneWall('#746a80','#b8b0c0','#aaa2b2')});
  archWindow(W.B,-4.2,3.6,-6.44,0); archWindow(W.B,4.2,3.6,-6.44,0); torch(W.L,-8,3.8,-3.4,RX); torch(W.L,-8,3.8,3.2,RX);
  noRug();
  const U=unit('thron','Thron',0,-4.9,'S',4.2,2.8), l=U.l;
  bx(l,4.2,0.35,2.8,STEIN,0,0.17,0); bx(l,3.2,0.3,2.0,STEIN,0,0.5,-0.3);
  [-0.55,0.55].forEach((x,i)=>{ const k=i?0.9:1; bx(l,0.95,0.6,0.9,GOLD,x,0.95,-0.45); bx(l,0.8,0.16,0.75,KROT,x,1.33,-0.4); bx(l,0.95,2.2*k,0.18,GOLD,x,2.0,-0.95); bx(l,0.65,1.5*k,0.06,KROT,x,2.0,-0.83,{out:0.02}); sp(l,0.14,KROT,x,3.1*k+0.05,-0.95); });
  surf(U,1.41,-0.95,0.95,-0.7,0.0,99,'ablage'); surf(U,0.36,-2.0,2.0,0.75,1.35,99,'ablage');
  [[-6.6,-5.4],[6.6,-5.4],[-6.6,4.6]].forEach(([x,z])=>{ cy(world,0.5,0.55,5.6,0xd8d0c4,x,2.8,z,{},16); bx(world,1.3,0.3,1.3,STEIN,x,0.15,z); bx(world,1.3,0.3,1.3,STEIN,x,5.5,z); blocked.push({x0:x-0.65,x1:x+0.65,z0:z-0.65,z1:z+0.65}); });
  cabinet(unit('schatz','Schatzschrank',-3.9,-5.9,'S',2.4,1.1),{y1:2.4,color:HOLZ,inner:HOLZ2,door:GOLD,shelves:[0.14,1.2],tag:'kueche',top:'ablage'});
  cabinet(unit('schatz2','Schatzschrank',3.9,-5.9,'S',2.4,1.1),{y1:2.4,color:HOLZ,inner:HOLZ2,door:GOLD,shelves:[0.14,1.2],tag:'kueche',top:'ablage'});
  table(unit('tafel1','Festtafel',-4.6,0.4,'E',5.4,1.8),1.6,HOLZ,HOLZ2,'tisch');
  table(unit('tafel2','Festtafel',4.6,0.4,'W',5.4,1.8),1.6,HOLZ,HOLZ2,'tisch');
  bookcase(unit('regal','Schauregal',-7.48,0.2,'E',3.4,0.95),[0.5,1.9,3.3],HOLZ,HOLZ2,'regal');
  wallShelf('brett',7.65,0.2,'W',3.6,[2.4,3.8],HOLZ,HOLZ2);
  // zusammengerollter Teppich
  const R=unit('laeufer','Teppich',0,-3.0,'S',2.4,0.1,true); R.f.hang=false; const g=new T.Group(); g.userData.act='laeufer'; R.l.add(g);
  const roll=new T.Group(); g.add(roll); cy(roll,0.36,0.36,2.3,0x9c2a38,0,0.36,0,{r:[0,0,RX]},18); [-1.0,1.0].forEach(x=>add(roll,new T.TorusGeometry(0.37,0.04,6,20),GOLD,x,0.36,0,{r:[0,RX,0],out:0}));
  const strip=new T.Group(); R.l.add(strip); bx(strip,2.2,0.03,1,0x9c2a38,0,0.02,0.5,{out:0,cast:false}); [-0.95,0.95].forEach(x=>bx(strip,0.12,0.032,1,GOLD,x,0.022,0.5,{out:0,cast:false})); strip.visible=false;
  room={u:0,target:0,roll,strip,set(v){ this.u=this.target=v; }};
  buildBox(0,3.8);
}

/* 4: Schmiede – Aktion: Schwert schmieden */
function buildSchmiede(){
  const W=castleShell({floor:flagstones('#4a4450','#7c7480','#6e6874'),wall:stoneWall('#4e4656','#80788a','#726a7c')});
  archWindow(W.L,-7.94,3.6,-2.4,RX); torch(W.L,-8,3.8,1.0,RX); torch(W.B,6.8,3.8,-6.5,0);
  noRug();
  const U=unit('kamin','Esse',-4.6,-5.5,'S',4.0,2.0), l=U.l;
  bx(l,4.0,1.5,2.0,0x8a5a52,0,0.75,0); bx(l,2.4,0.2,1.2,0x2a2028,-0.4,1.55,0); cy(l,0.6,1.3,2.0,0x8a5a52,-0.4,4.2,-0.4,{},4); cy(l,0.55,0.55,1.3,0x6a4a48,-0.4,5.8,-0.4,{},4);
  [-0.9,-0.4,0.1].forEach(x=>flame(l,x,1.6,0.1,1));
  surf(U,1.51,0.95,1.95,-0.8,0.85,99,'ablage');
  const A=unit('amboss','Amboss',-1.2,-1.6,'S',1.8,1.2), a=A.l, an=new T.Group(); an.userData.act='amboss'; a.add(an);
  cy(an,0.55,0.62,0.8,HOLZ2,0,0.4,0,{},10); bx(an,0.7,0.35,0.55,EISEN,0,0.97,0); bx(an,1.5,0.3,0.65,EISEN,0,1.28,0); cy(an,0.001,0.24,0.6,EISEN,1.02,1.3,0,{r:[0,0,-RX]},8);
  const glow=bx(an,0.9,0.07,0.14,0xffa040,-0.1,1.47,0,{out:0.02,m:{emissive:0xff6a1c,emissiveIntensity:1}}); glow.visible=false;
  room={hits:0,made:0,glow,ham:0};
  chest4('werkbank','Werkbank',0.4,-5.8,'S',3.8);
  bookcase(unit('regal','Werkzeugregal',4.3,-6.02,'S',3.2,0.95),[0.5,1.9,3.3,4.7],HOLZ,HOLZ2,'regal');
  cabinet(unit('spind','Rüstschrank',-7.2,-5.9,'S',1.4,1.2),{y1:4.0,color:HOLZ,inner:HOLZ2,door:0xa8704a,shelves:[0.14,1.4,2.65],tag:'kueche',single:true});
  bookcase(unit('regal2','Rüstregal',-7.48,3.6,'E',3.6,0.95),[0.5,1.9,3.3],HOLZ,HOLZ2,'regal');
  table(unit('tisch','Arbeitstisch',3.6,-0.4,'S',3.4,2.0),1.6,0xa8704a,HOLZ2,'arbeit');
  table(unit('waffenbank','Waffenbank',6.9,-1.0,'W',4.0,1.4),1.0,HOLZ,HOLZ2,'ablage');
  barrelFurn('fass1',7.0,3.4); barrelFurn('fass2',-7.0,0.2);
  wallShelf('brett',7.65,-1.0,'W',3.6,[2.4,3.8],HOLZ,HOLZ2); wallShelf('brett2',-7.65,-0.6,'E',2.0,[2.6,4.0],HOLZ,HOLZ2);
  buildBox(1.0,3.6);
}

/* 5: Bibliothek – Kerzen, fliegende Bücher, Geheimfach */
function buildBibliothek(){
  const W=castleShell({floor:planks(['#7a4e34','#70462e','#84563a','#66402a']),floorRep:[8,6.5],wall:stoneWall('#585270','#8a84a4','#7c7696')});
  archWindow(W.L,-7.94,3.6,3.6,RX);
  rugC({x0:-3.0,x1:3.0,z0:-1.2,z1:3.2},'#2a3a7a','#d9a84a');
  bookcase(unit('regal','Bücherwand',-5.7,-6.02,'S',3.8,0.95),[0.5,1.9,3.3,4.7],HOLZ,HOLZ2,'regal');
  bookcase(unit('regal1','Bücherwand',4.0,-6.02,'S',3.8,0.95),[0.5,1.9,3.3,4.7],HOLZ,HOLZ2,'regal');
  bookcase(unit('regal2','Bücherwand',-7.48,-2.4,'E',3.6,0.95),[0.5,1.9,3.3,4.7],HOLZ,HOLZ2,'regal');
  // Geheimfach: sieht aus wie ein volles Regal
  const c=cabinet(unit('geheim','Geheimfach',-1.0,-5.95,'S',3.0,1.1),{y1:4.8,color:HOLZ2,inner:0x3a2a5a,door:HOLZ,shelves:[0.14,1.6,3.1],tag:'regal'});
  c.pivots.forEach(p=>{ const k=p.dir<0?1:-1; [0.0,1.45,-1.45].forEach(y=>{ for(let i=0;i<5;i++) bx(p.g,0.17,0.85+(i%3)*0.12,0.06,[KROT,0x2f4fa0,0x2f7a52,GOLD,0x6a3a8a][(i+Math.round(y+2))%5],k*(0.25+i*0.24),y,0.09,{out:0.02,cast:false}); }); });
  c.locked=true; room.secretCont=c;
  const P=unit('sockel','Sockel',6.6,-2.0,'S',1.3,1.3), p=P.l;
  bx(p,1.3,0.2,1.3,STEIN,0,0.1,0); cy(p,0.3,0.45,1.1,0xd8d0c4,0,0.75,0); cy(p,0.55,0.5,0.2,0x6a3a8a,0,1.4,0); add(p,new T.TorusGeometry(0.5,0.04,6,24),GOLD,0,1.51,0,{r:[RX,0,0],out:0});
  surf(P,1.52,-0.3,0.3,-0.3,0.3,99,'sockel');
  table(unit('pult','Lesetisch',0.0,0.8,'S',3.8,2.2),1.6,0xa8704a,HOLZ2,'tisch');
  chair(unit('stuhl','Stuhl',0,3.0,'N',1.2,1.2),KROT,HOLZ2);
  chest4('kartenschrank','Kartenschrank',-7.3,1.2,'E',3.4); chest4('truhe','Kommode',7.3,2.4,'W',3.4);
  wallShelf('brett',7.65,-4.6,'W',2.6,[2.4,3.8],HOLZ,HOLZ2);
  const candles=[[-3.4,-4.6],[1.7,-4.6],[-5.6,3.4],[4.2,0.0],[5.6,4.6]].map(([x,z],i)=>{
    const U=unit('kerze'+i,'Kerzenständer',x,z,'S',0.6,0.6), g=new T.Group(); g.userData.act='kerze'; g.userData.i=i; U.l.add(g);
    cy(g,0.28,0.34,0.1,EISEN,0,0.05,0); cy(g,0.05,0.05,2.0,EISEN,0,1.05,0); cy(g,0.2,0.12,0.12,EISEN,0,2.1,0); cy(g,0.09,0.09,0.4,0xfff3d6,0,2.35,0);
    const fl=flame(g,0,2.56,0,0.75); fl.visible=false; return {x,z,fl,lit:false};
  });
  room={secretCont:c,candles,secret:false};
  buildBox(-3.2,3.4);
}
BUILDERS.push(buildGemach,buildBurgkueche,buildThron,buildSchmiede,buildBibliothek);

/* ---------- Truhen statt Kartons ---------- */
const _addBox=addBox;
addBox=function(x,z,cat){
  if(!inBurg()){ _addBox(x,z,cat); return; }
  const g=new T.Group(); g.position.set(x,0,z); g.scale.setScalar(BOX_S); world.add(g);
  const rect={x0:x-1.0,x1:x+1.0,z0:z-0.75,z1:z+0.75}; blocked.push(rect);
  bx(g,1.6,0.75,1.05,HOLZ,0,0.38,0);
  [-0.62,0.62].forEach(px=>bx(g,0.13,0.79,1.09,EISEN,px,0.39,0,{out:0.02})); bx(g,1.64,0.1,1.09,EISEN,0,0.08,0,{out:0.02});
  const lm=labelMat(CATS[cat].label);
  [[1.04,0.52,0,0.36,0.536,0],[1.04,0.52,0,0.36,-0.536,Math.PI],[0.9,0.5,0.806,0.38,0,RX],[0.9,0.5,-0.806,0.38,0,-RX]].forEach(([w,h,px,py,pz,ry])=>{ const l=new T.Mesh(new T.PlaneGeometry(w,h),lm); l.position.set(px,py,pz); l.rotation.y=ry; g.add(l); });
  const stuff=new T.Group(); g.add(stuff);
  [[-0.35,0.1,GOLD],[0.05,-0.15,0xc06adf],[0.4,0.12,GOLD]].forEach(([px,pz,col])=>sp(stuff,0.27,col,px,0.72,pz,{s:[1,0.45,1]}));
  // gewölbter Deckel, hinten angeschlagen
  const lid=new T.Group(); lid.position.set(0,0.76,-0.525); g.add(lid);
  add(lid,new T.CylinderGeometry(0.525,0.525,1.6,18,1,false,0,Math.PI),HOLZ2,0,0,0.525,{r:[0,0,RX],s:[0.6,1,1]});
  bx(lid,1.6,0.05,1.05,HOLZ2,0,0.0,0.525,{out:0.02});
  [-0.62,0.62].forEach(px=>add(lid,new T.TorusGeometry(0.53,0.045,6,18,Math.PI),EISEN,px,0,0.525,{r:[0,RX,0],s:[1,0.6,1],out:0}));
  const lock=new T.Group(); lock.position.set(0,0.7,0.58); g.add(lock);
  bx(lock,0.26,0.26,0.1,GOLD,0,0,0); add(lock,new T.TorusGeometry(0.08,0.028,6,14,Math.PI),EISEN,0,0.13,0,{out:0.02}); sp(lock,0.035,0x2a1f3d,0,0,0.06,{out:0});
  const none={visible:false};
  const box={g,x,z,cat,rect,toss:null,open:false,anim:null,flaps:[{p:lid,axis:'x',open:-1.9}],stuff,strip:none,tabL:none,tabR:none,torn:none,lock,chest:true};
  stuff.visible=false; g.userData.box=box; boxes.push(box);
};
const _showOpen=showOpen;
showOpen=function(b){ _showOpen(b); if(b.lock) b.lock.visible=false; };
const _openBox=openBox;
openBox=function(b){ if(!b.chest){ _openBox(b); return; } if(b.open||b.anim) return; b.anim={t:0,done:false}; sfx.unlock(); };
const _updateBoxes=updateBoxes;
updateBoxes=function(dt){
  if(!inBurg()){ _updateBoxes(dt); return; }
  for(const b of boxes.slice()){
    if(b.toss){ updateToss(b,dt); continue; }
    const a=b.anim;
    if(!a){ if(b.open) b.stuff.visible=!isEmpty(b); continue; }
    a.t+=dt;
    if(a.t<0.55){
      // Schloss wackelt, springt auf und fällt ab
      if(a.t<0.3) b.lock.rotation.z=Math.sin(a.t*60)*0.25;
      else { const v=a.t-0.3; b.lock.position.set(v*0.8,Math.max(0.1,0.7-v*v*14),0.58+v); b.lock.rotation.x=Math.min(1.5,v*7); }
    } else {
      if(!a.done){ a.done=true; b.stuff.visible=true; sfx.creak(); puff(b.x,1.2,b.z,1.0); }
      const u=Math.min(1,(a.t-0.55)/0.8), e=1-Math.pow(1-u,3)+Math.sin(u*Math.PI)*0.08;
      setFlaps(b,e); b.lock.visible=u<0.5;
      if(u>=1){ showOpen(b); popupAt(new T.Vector3(b.x,1.8,b.z),'✨','info'); saveGame(); }
    }
  }
};

/* ---------- Sounds ---------- */
Object.assign(sfx,{
  unlock(){ for(let i=0;i<5;i++) noise(0.03,0.35,'highpass',3500,i*0.055); tone('square',1900,900,0.05,0.2,0.3); tone('triangle',520,180,0.12,0.4,0.33); noise(0.1,0.4,'lowpass',800,0.5); },
  creak(){ for(let i=0;i<14;i++) tone('sawtooth',150+i*13+rnd(-20,20),null,0.07,0.07,i*0.048); noise(0.2,0.3,'lowpass',500,0.72); [880,1175,1568,2093].forEach((f,i)=>tone('triangle',f,null,0.35,0.14,0.45+i*0.09)); },
  anvil(){ tone('triangle',1760,1700,0.5,0.45); tone('sine',2637,null,0.35,0.2); noise(0.05,0.5,'bandpass',2500); },
  fire(){ for(let i=0;i<22;i++) noise(0.04,rnd(0.1,0.3),'bandpass',rnd(700,2200),rnd(0,0.9)); noise(1.0,0.25,'lowpass',400,0,0.25); },
  magic(){ [523,659,784,1047,1319].forEach((f,i)=>tone('sine',f,f*1.01,0.5,0.22,i*0.09)); },
  cloth(){ noise(0.45,0.3,'bandpass',600); noise(0.3,0.2,'bandpass',900,0.15); },
  stone(){ noise(1.4,0.5,'lowpass',220); tone('sine',70,45,1.2,0.5); },
  eule(){ tone('sine',420,380,0.22,0.4); tone('sine',400,340,0.4,0.4,0.3); },
  drache(){ tone('sawtooth',300,620,0.16,0.18); tone('sawtooth',520,260,0.25,0.15,0.16); noise(0.3,0.2,'bandpass',900,0.1); },
  narr(){ [1568,2093,1760,2349].forEach((f,i)=>tone('triangle',f,null,0.12,0.2,i*0.07)); }
});

/* ---------- Licht ---------- */
const _updateGlows=updateGlows;
updateGlows=function(){
  _updateGlows();
  if(!inBurg()) return;
  const src=[], dunkel=S.night||levelIdx===CH2+4;
  if(levelIdx===CH2+4) for(const c of room.candles) if(c.lit) src.push([c.x,2.9,c.z,0xffb45a,1.0]);
  if(S.night) for(const t of torches) if(t.wall.visible) src.push([t.x,t.y,t.z,0xff9a4a,1.1]);
  if(dunkel) for(const it of items){ if(!isOn(it)||isShut(it)||!it.group.visible) continue; const p=it.group.position; if(it.type==='leuchter') src.push([p.x,p.y+1,p.z,0xffc877,0.9]); else if(it.type==='kristall') src.push([p.x,p.y+0.8,p.z,0x6ab8ff,0.8]); }
  let i=glows.findIndex(g=>g.intensity===0); if(i<0) return;
  for(const q of src){ if(i>=glows.length) break; const l=glows[i++]; l.position.set(q[0],q[1],q[2]); l.color.setHex(q[3]); l.intensity=q[4]*(1+0.06*Math.sin(time*9+i*2)); }
};
const _applyNight=applyNight;
applyNight=function(){
  _applyNight();
  if(levelIdx===CH2+4&&room.candles){
    const k=room.candles.filter(c=>c.lit).length/room.candles.length;
    hemi.intensity=0.48+0.34*k; hemi.color.set(0x9aa4ff).lerp(new T.Color(0xfff0dd),k); sun.intensity=0.28+0.45*k;
  }
};

/* ---------- Raum-Aktionen ---------- */
const _ownerOf=ownerOf;
ownerOf=function(obj){
  for(let o=obj;o;o=o.parent){ if(o.userData.item||o.userData.actor) break; if(o.userData.act) return {act:o.userData.act,g:o}; }
  return _ownerOf(obj);
};
/* Mitte eines festen Möbels (die Anordnung wechselt je nach Raum) */
const furnMid=id=>{ const f=furns.find(q=>q.id===id), r=f.rect; return {x:(r.x0+r.x1)/2,z:(r.z0+r.z1)/2}; };
function lightCandle(i){ const c=room.candles[i]; c.lit=!c.lit; c.fl.visible=c.lit; applyNight(); }
function forge(){
  const a=furns.find(f=>f.id==='amboss'), cx=(a.rect.x0+a.rect.x1)/2, cz=(a.rect.z0+a.rect.z1)/2;
  if(room.made>=3){ popupAt(new T.Vector3(cx,2.2,cz),'Genug Schwerter für heute','info'); return; }
  room.hits++; room.ham=0.25; room.glow.visible=true; sfx.anvil();
  for(let i=0;i<10;i++){ const m=new T.Mesh(new T.BoxGeometry(0.07,0.07,0.07),new T.MeshBasicMaterial({color:i%2?0xffd23f:0xff7a2a})); m.position.set(cx-0.1,1.55,cz); scene.add(m); parts.push({m,vx:rnd(-3,3),vy:rnd(2,5),vz:rnd(-3,3),life:0.6,type:'shard'}); }
  popupAt(new T.Vector3(cx,2.3,cz),room.hits+'/5','info');
  if(room.hits>=5){
    room.hits=0; room.made++; room.glow.visible=false; total++;
    const it=createItem('schwert:0'); it.group.position.set(cx,2.2,cz);
    const p=nearestFree(cx+1.6,cz+0.6,0.5); attach(it,{kind:'surf',surf:floorSurf},p.x,p.z,0); startDrop(it); rescore(it,true); sfx.magic();
    popupAt(new T.Vector3(cx,2.8,cz),'Ein neues Schwert!','info');
  }
}
function runAct(o){
  const k=o.act;
  if(k==='vorhang'){ room.target=room.target?0:1; sfx.cloth(); }
  else if(k==='feuer'){ const c=furnMid('kamin'); room.boost=6; sfx.fire(); popupAt(new T.Vector3(c.x,3.2,c.z+0.6),'🔥','info'); }
  else if(k==='laeufer'){ if(!room.target){ room.target=1; sfx.cloth(); } else { room.target=0; sfx.cloth(); } }
  else if(k==='amboss') forge();
  else if(k==='kerze'){ lightCandle(o.g.userData.i); if(room.candles[o.g.userData.i].lit) sfx.fire(); else sfx.pop(); }
  saveGame();
}
function unlockSecret(silent){
  room.secret=true; const c=room.secretCont; c.locked=false; c.target=1;
  if(silent) return;
  sfx.stone(); sfx.magic(); award('secret'); { const c=furnMid('geheim'); popupAt(new T.Vector3(c.x,5.2,c.z),'Ein Geheimfach öffnet sich!','info'); }
  const shelves=surfs.filter(s=>s.furn.id==='geheim');
  [['krone:0',0,-0.7],['muenzen:0',0,0.6],['juwel:0',1,-0.7],['pokal:0',1,0.6],['zauberbuch:1',2,0]].forEach(([key,n,dx])=>{
    const s=shelves[n], it=createItem(key); total++;
    const wide=s.x1-s.x0>=s.z1-s.z0; attach(it,{kind:'surf',surf:s},(s.x0+s.x1)/2+(wide?dx:0),(s.z0+s.z1)/2+(wide?0:dx),s.y); it.state='placed'; it.yaw=0; it.group.position.set(it.x,it.y,it.z); it.val=itemValue(it);
  });
}
const _setOpen=setOpen;
setOpen=function(c,v){ if(c.locked&&v) return; _setOpen(c,v); };

/* fliegende Zauberbücher */
const flying=()=>items.filter(i=>i.state==='flying');
function spawnFlying(n){
  for(let i=0;i<n;i++){ const it=createItem('zauberbuch:'+(i%6)); it.state='flying'; it.fly={a:i/n*TAU,r:2.2+(i%3)*0.9,h:2.6+(i%4)*0.5,s:(i%2?1:-1)*(0.35+0.05*i)}; }
}
function updateFlying(dt){
  for(const it of flying()){
    const f=it.fly; f.a+=dt*f.s; it.x=Math.cos(f.a)*f.r*1.5; it.z=Math.sin(f.a)*f.r*0.8+0.4; it.y=f.h+Math.sin(time*2+f.a*3)*0.25;
    it.group.position.set(it.x,it.y,it.z); it.group.rotation.set(0.25*Math.sin(time*7+f.a),-f.a,0.3*Math.sin(time*9+f.r)); it.group.visible=true;
  }
}

/* Zeiger: Aktionen und fliegende Bücher zuerst */
addEventListener('pointerdown',e=>{
  if(!inBurg()||e.target!==canvas||e.button!==0||dragging) return;
  setNdc(e); ray.setFromCamera(ndc,camera);
  for(const it of flying()) if(screenDist(it.x,it.y+0.1,it.z)<40){
    it.prev=null; it.state='held'; newDrag(it); sfx.magic();
    if(!flying().length) award('catch'); e.stopImmediatePropagation(); return;
  }
  const o=pickAtPointer(); if(o&&o.act){ runAct(o); }
},true);
const _updateHover=updateHover;
updateHover=function(dt){
  _updateHover(dt);
  if(!inBurg()||dragging||petDrag) return;
  if(flying().some(it=>screenDist(it.x,it.y+0.1,it.z)<40)){ canvas.style.cursor='grab'; return; }
  const o=pickAtPointer(); if(o&&o.act) canvas.style.cursor='pointer';
};

function updateRoom(dt){
  for(const f of flames){ const k=1+0.14*Math.sin(time*13+f.p)+0.08*Math.sin(time*23+f.p*2); f.g.scale.set(1,k,1); }
  if(levelIdx===CH2){ room.u+=(room.target-room.u)*(1-Math.exp(-dt*6)); for(const c of room.curtains) c.scale.z=0.75+room.u*3.8; }
  else if(levelIdx===CH2+1){ room.boost=Math.max(0,room.boost-dt); const s=1+Math.min(1,room.boost)*0.7; for(const g of room.fire) g.scale.set(s,g.scale.y*s,s); if(room.boost>0&&Math.random()<dt*6){ const c=furnMid('kamin'); puff(c.x+rnd(-0.3,0.3),2.2,c.z+0.15,0.4); } }
  else if(levelIdx===CH2+2){ room.u+=clamp(room.target-room.u,-dt*0.7,dt*0.7); const len=7.2*room.u; room.strip.visible=len>0.05; room.strip.scale.z=Math.max(0.01,len); room.roll.position.z=len; room.roll.scale.set(1,1-0.6*room.u,1-0.6*room.u); }
  else if(levelIdx===CH2+3){ if(room.glow.visible) room.glow.material.emissiveIntensity=0.7+0.3*Math.sin(time*8); }
  else if(levelIdx===CH2+4){
    updateFlying(dt);
    if(!room.secret&&loaded&&items.some(i=>i.type==='kristall'&&i.state==='placed'&&i.baseSurf&&i.baseSurf.furn&&i.baseSurf.furn.id==='sockel')){ unlockSecret(false); saveGame(); }
  }
}

/* Zustand mitspeichern */
const extraState=()=>{
  if(levelIdx===CH2||levelIdx===CH2+2) return {t:room.target};
  if(levelIdx===CH2+3) return {made:room.made};
  if(levelIdx===CH2+4) return {lit:room.candles.map(c=>c.lit?1:0),secret:room.secret,flying:flying().length};
  return {};
};
const _saveGame=saveGame;
saveGame=function(){
  if(!loaded) return;
  const fl=flying(); for(const it of fl) items.splice(items.indexOf(it),1);
  _saveGame();
  items.push(...fl);
  if(inBurg()){ S.levels[levelIdx].extra=Object.assign(extraState(),levelIdx===CH2+4?{flying:fl.length}:{}); persist(); }
};
function applyExtra(x){
  if(levelIdx===CH2+4){
    if(x){ (x.lit||[]).forEach((v,i)=>{ if(v) lightCandle(i); }); if(x.secret) unlockSecret(true); spawnFlying(x.flying||0); }
    else { spawnFlying(6); total+=6; }
  } else if(x){
    if(room.set&&x.t!==undefined) room.set(x.t);
    if(x.made!==undefined) room.made=x.made;
  }
  applyNight();
}

/* ---------- Figuren: Hofnarr, Eule, Drache ---------- */
function makeJester(){
  const g=new T.Group(), inner=new T.Group(); g.add(inner);
  const body=new T.Group(); body.position.y=0.44; inner.add(body);
  bx(body,0.22,0.5,0.28,KROT,-0.11,0.22,0); bx(body,0.22,0.5,0.28,0x2f7a52,0.11,0.22,0);
  const head=new T.Group(); head.position.set(0,0.68,0); body.add(head);
  sp(head,0.22,0xf2d0b0,0,0,0); [-0.08,0.08].forEach(x=>sp(head,0.028,0x2a1f3d,x,0.03,0.2,{out:0})); sp(head,0.045,KROT,0,-0.03,0.22,{out:0});
  const tail=new T.Group(); tail.position.set(0,0.14,0); head.add(tail);
  [[-1,KROT],[0,GOLD],[1,0x2f7a52]].forEach(([k,c])=>{ stick(tail,[k*0.1,0,0],[k*0.34,0.3-Math.abs(k)*0.1,0],0.07,c); sp(tail,0.06,GOLD,k*0.36,0.33-Math.abs(k)*0.1,0); });
  const legs=[];
  [[-0.11,-0.02,0x2f7a52],[0.11,-0.02,KROT]].forEach(([x,y,c])=>{ const lg=new T.Group(); lg.position.set(x,y,0); body.add(lg); cy(lg,0.075,0.06,0.42,c,0,-0.2,0); sp(lg,0.09,GOLD,0,-0.4,0.07,{s:[0.9,0.7,1.6]}); legs.push(lg); });
  [-0.29,0.29].forEach((x,i)=>{ const a=new T.Group(); a.position.set(x,0.4,0); body.add(a); cy(a,0.055,0.055,0.38,i?KROT:0x2f7a52,0,-0.17,0); sp(a,0.07,0xf2d0b0,0,-0.38,0); legs.push(a); });
  return {g,inner,body,head,tail,legs};
}
function makeOwl(){
  const g=new T.Group(), inner=new T.Group(); g.add(inner);
  sp(inner,0.3,0x9a7250,0,0.34,0,{s:[1,1.2,0.95]}); sp(inner,0.2,0xf0e0c0,0,0.28,0.16,{s:[1,1.2,0.6]}); sp(inner,0.25,0x9a7250,0,0.72,0);
  [-0.1,0.1].forEach(x=>{ sp(inner,0.095,0xfff3d6,x,0.76,0.19,{s:[1,1,0.5],out:0.02}); sp(inner,0.045,0x2a1f3d,x,0.76,0.24,{out:0}); cy(inner,0.001,0.07,0.16,0x6a4a30,x*1.6,0.98,0); });
  cy(inner,0.001,0.055,0.12,GOLD,0,0.66,0.27,{r:[RX,0,0]});
  const wings=[-1,1].map(k=>{ const w=new T.Group(); w.position.set(k*0.27,0.48,0); inner.add(w); sp(w,0.22,0x7a5638,k*0.05,-0.08,-0.02,{s:[0.35,1.1,0.8]}); return w; });
  return {g,inner,wings};
}
function makeDragon(){
  const g=new T.Group(), inner=new T.Group(); g.add(inner); const c=0x58b86a, c2=0xc8e89a;
  sp(inner,0.3,c,0,0.4,0,{s:[1,1,1.35]}); sp(inner,0.2,c2,0,0.34,0.14,{s:[0.9,1,1.2]});
  sp(inner,0.24,c,0,0.74,0.34); bx(inner,0.2,0.14,0.24,c,0,0.69,0.56); [-0.1,0.1].forEach(x=>{ sp(inner,0.05,0x2a1f3d,x,0.82,0.53,{out:0}); cy(inner,0.001,0.06,0.2,0xfff3d6,x,0.99,0.28,{r:[-0.4,0,0]}); sp(inner,0.02,0x2a1f3d,x*0.5,0.74,0.69,{out:0}); cy(inner,0.08,0.09,0.18,c,x*1.6,0.1,0.14); });
  stick(inner,[0,0.35,-0.34],[0,0.2,-0.72],0.09,c); cy(inner,0.001,0.12,0.22,GOLD,0,0.2,-0.82,{r:[-RX,0,0]},4);
  [0.0,-0.2].forEach(z=>cy(inner,0.001,0.08,0.18,GOLD,0,0.74,z,{},4));
  const wings=[-1,1].map(k=>{ const w=new T.Group(); w.position.set(k*0.24,0.56,-0.06); inner.add(w); bx(w,0.55,0.04,0.34,0x3f9a57,k*0.3,0.02,0); bx(w,0.4,0.03,0.2,c2,k*0.34,0.045,-0.03,{out:0}); return w; });
  return {g,inner,wings};
}
const _spawnActor=spawnActor;
spawnActor=function(kind){
  if(kind!=='narr'&&kind!=='eule'&&kind!=='drache'){ _spawnActor(kind); return; }
  _spawnActor('cat'); const a=actors[actors.length-1]; scene.remove(a.g);
  const m=kind==='narr'?makeJester():kind==='eule'?makeOwl():makeDragon();
  Object.assign(a,m,{kind,rad:kind==='narr'?0.35:0.3,drain:kind==='narr'?1.1:0.95,flyer:kind!=='narr',name:kind,legs:m.legs||null});
  a.g.userData.actor=a; placeActor(a); scene.add(a.g);
};
const _petActor=petActor;
petActor=function(a){
  if(a.carry) dropCarried(a);
  if(!sfx[a.kind]||a.kind==='vac'){ _petActor(a); return; }
  const m=sfx.meow; sfx.meow=sfx[a.kind]; _petActor(a); sfx.meow=m;
};
/* Hofnarr: klaut etwas und lässt es woanders liegen */
const _mischief=mischief;
mischief=function(a){
  if(a.kind!=='narr') return _mischief(a);
  const c=items.filter(i=>reachable(i)&&!i.rootF.hang&&i.baseSurf.y<=2); if(!c.length) return false;
  const it=pick(c), b=bumpFor(it.rootF,a,a.rad,0.7); if(!b) return false;
  a.tgt=it; a.bp=b.pt; a.state='toSteal'; return true;
};
function dropCarried(a){ const it=a.carry; a.carry=null; if(it&&items.includes(it)&&it.state==='carried') dropOnFloorNear(it,a.x+Math.sin(a.heading)*0.5,a.z+Math.cos(a.heading)*0.5); }
function updateFlyer(a,dt){
  a.petCd-=dt;
  if(a.grace>0) a.grace-=dt; else if(a.state!=='petted') a.mood=Math.max(0,a.mood-a.drain*dt);
  const owl=a.kind==='eule', low=owl?2.6:1.2;
  if(a.state==='held'){ a.wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*Math.sin(time*18)*0.8); updateHeld(a,dt); return; }
  a.t-=dt;
  const flyTo=(x,y,z,sp_)=>{ const dx=x-a.x,dy=y-a.y,dz=z-a.z,d=Math.hypot(dx,dy,dz); if(d<0.15) return true; const k=Math.min(1,sp_*dt/d); a.x+=dx*k; a.y+=dy*k; a.z+=dz*k; if(Math.hypot(dx,dz)>0.1) turnTo(a,Math.atan2(dx,dz),dt); return false; };
  const choose=()=>{
    if(treats.length){ a.treat=treats[0]; a.state='toTreat'; return; }
    if(a.mood<25){ const c=items.filter(reachable); if(c.length){ a.tgt=pick(c); a.state='toKnock'; voice_(a); cheer(a,'❗'); return; } }
    if(a.mood<55){ a.wp={x:rnd(-2,3),y:owl?1.6:0.8,z:rnd(0,3)}; a.state='toBeg'; return; }
    const p=randFreePoint(0.4); a.wp={x:p.x,y:low+rnd(-0.4,0.8),z:p.z}; a.state='wander';
  };
  switch(a.state){
    case 'idle': if(a.t<=0) choose(); break;
    case 'petted': if(a.t<=0){ a.state='idle'; a.t=1; } break;
    case 'wander': if(flyTo(a.wp.x,a.wp.y,a.wp.z,2.4)){ a.state='idle'; a.t=rnd(2,5); } break;
    case 'toBeg': if(flyTo(a.wp.x,a.wp.y,a.wp.z,3)){ a.state='beg'; a.t=6; a.voice=0.3; } break;
    case 'beg': turnTo(a,Math.atan2(camera.position.x-a.x,camera.position.z-a.z),dt); a.voice-=dt; if(a.voice<=0){ a.voice=3.5; voice_(a); cheer(a,'💗?'); } if(a.t<=0){ a.state='idle'; a.t=0.2; } break;
    case 'toTreat': if(!treats.includes(a.treat)){ a.state='idle'; a.t=0.5; break; }
      if(flyTo(a.treat.x,0.2,a.treat.z,3.6)){ removeTreat(a.treat); sfx.munch(); a.mood=Math.min(100,a.mood+35); cheer(a,'Mjam! ❤️'); a.state='idle'; a.t=2; } break;
    case 'toKnock': { const it=a.tgt; if(!reachable(it)){ a.state='idle'; a.t=1; break; }
      if(flyTo(it.x+it.rootF.facing.x*0.4,it.y+0.2,it.z+it.rootF.facing.y*0.4,3.2)){ if(!owl) puff(it.x,it.y+0.3,it.z,1.5); knockItem(it,it.rootF); voice_(a); a.mood=Math.min(100,a.mood+30); a.state='idle'; a.t=rnd(3,5); } break; }
  }
  const moving=a.state!=='idle'||a.y>0.3;
  a.wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*(moving?Math.sin(time*(owl?11:16))*0.9:0.1));
  placeActor(a); if(moving) a.g.position.y+=Math.sin(time*5)*0.07;
}
const voice_=a=>sfx[a.kind]();
const _updatePet=updatePet;
updatePet=function(a,dt){
  if(a.flyer){ updateFlyer(a,dt); return; }
  if(a.carry){
    a.carry.group.position.set(a.x+Math.sin(a.heading)*0.35,a.y+1.15,a.z+Math.cos(a.heading)*0.35); a.carry.group.visible=true;
    if(a.state!=='carry') dropCarried(a);
  }
  if(a.state==='toSteal'||a.state==='carry'){
    a.petCd-=dt; a.moving=false; if(a.grace<=0) a.mood=Math.max(0,a.mood-a.drain*dt); else a.grace-=dt;
    if(a.state==='toSteal'){
      const it=a.tgt, r=reachable(it)?walkTo(a,a.bp.x,a.bp.z,2.6,dt):2;
      if(r===1){ rescore(it,false); detach(it); it.state='carried'; it.val=0; a.carry=it; a.wp=randFreePoint(a.rad); a.state='carry'; sfx.narr(); cheer(a,'Hihi!'); }
      else if(r===2){ a.state='idle'; a.t=1; }
    } else if(walkTo(a,a.wp.x,a.wp.z,2.8,dt)!==0){ dropCarried(a); a.mood=Math.min(100,a.mood+30); a.state='idle'; a.t=rnd(4,7); }
    animatePet(a,dt); placeActor(a); return;
  }
  _updatePet(a,dt);
};

/* ---------- Musik: Laute ---------- */
const LUTE=[[146.8,220,293.7,349.2],[130.8,196,261.6,329.6],[174.6,261.6,349.2,440],[146.8,220,261.6,329.6]];
let luteAt=0, luteN=0;
const _updateMusic=updateMusic;
updateMusic=function(){
  if(!inBurg()){ _updateMusic(); return; }
  if(!AC||muted||!S.music||AC.state!=='running') return;
  const now=AC.currentTime; if(now<luteAt-0.2) return;
  const d=Math.max(0,luteAt-now), c=LUTE[(luteN++)%LUTE.length];
  tone('triangle',c[0]/2,null,2.4,0.08,d);
  [0,1,2,3,2,1,3,2].forEach((n,i)=>{ tone('triangle',c[n]*(Math.random()<0.2?2:1),null,0.55,0.085,d+i*0.36); tone('square',c[n]*2,null,0.09,0.008,d+i*0.36); });
  luteAt=now+d+2.88;
};

/* ---------- Kapitelwahl und Zeitreise ---------- */
function levelButtons(){
  const bar=$('lvbtns'); bar.innerHTML='';
  const k=kapVon(levelIdx);
  for(const [p,i] of KAPITEL[k].raeume.entries()){ const b=document.createElement('button'); b.textContent=String(p+1); b.title=LEVELS[i].title; b.onclick=()=>loadLevel(i); b.classList.toggle('on',i===levelIdx); bar.appendChild(b); }
  KAPITEL.forEach((z,q)=>{ if(q===k||!kapOffen(q)) return; const b=document.createElement('button'); b.textContent='⏳ '+z.kurz; b.title='Zeitalter wechseln'; b.onclick=()=>loadLevel(z.raeume[0]); bar.appendChild(b); });
}
const _loadLevel=loadLevel;
loadLevel=function(n){
  const x=S.levels[n]&&S.levels[n].extra;
  _loadLevel(n);
  document.body.classList.toggle('burg',inBurg()); document.body.dataset.kapitel=istTut()?0:kapVon(n)+1;   // damit jedes Kapitel eigenes CSS haben kann
  if(!istTut()&&kapVon(n)) $('lvl').textContent=KAPITEL[kapVon(n)].vorsatz+LEVELS[n].title.replace(' · ','. ');
  if(inBurg()){ applyExtra(x); saveGame(); }
  levelButtons();
};
addEventListener('keydown',e=>{
  const k=istTut()?0:kapVon(levelIdx);
  if(k&&e.key.length===1&&e.key>='1'&&e.key<='9'){ const n=KAPITEL[k].raeume[+e.key-1]; e.stopImmediatePropagation(); if(n!==undefined) loadLevel(n); }
},true);

let travelling=false;
function timeTravel(k=1){   // Reise ins Kapitel k (Jahr und Begrüßung aus kapitel.js)
  const von=KAPITEL[k-1].jahr, ziel=KAPITEL[k];
  if(travelling) return; travelling=true; audioInit(); cancelDrag();
  const el=document.createElement('div'); el.id='zeitreise';
  el.innerHTML='<div class="ring"></div><div class="ring r2"></div><div class="ring r3"></div><div class="jahr">'+von+'</div><p>Alle Räume sind eingerichtet …</p>';
  document.body.appendChild(el);
  for(let i=0;i<40;i++) tone('sine',300+i*40,null,0.1,0.12,0.8+i*0.11);
  noise(4.5,0.18,'bandpass',700,0.6);
  const jahr=el.querySelector('.jahr'), txt=el.querySelector('p'), t0=performance.now();
  const step=()=>{
    const s=(performance.now()-t0)/1000, u=clamp((s-1)/4,0,1), e=u*u*(3-2*u);
    jahr.textContent=Math.round(von+e*(ziel.jahr-von));
    if(u>0.15) txt.textContent='Eine Zeitreise beginnt!';
    if(u<1){ setTimeout(step,40); return; }
    txt.textContent=ziel.gruss; sfx.magic();
    setTimeout(()=>{ kapOeffnen(k); loadLevel(ziel.raeume[0]); el.classList.add('weg'); setTimeout(()=>{ el.remove(); travelling=false; },1200); },1600);
  };
  step();
}
const _checkProgress=checkProgress;
let homeT=0;
checkProgress=function(dt){
  _checkProgress(dt);
  // nach dem letzten Raum der 2000er kurz den Raum bewundern, dann geht es los
  const k=S.stickers.home&&!S.travelled?1:istTut()?-1:KAPITEL.findIndex((_,i)=>i>1&&!kapOffen(i)&&kapOffen(i-1)&&kapFertig(i-1));
  // Menü, Schiffsansicht und die Ausfahrt des Schiffs gehen vor
  if(document.body.classList.contains('menu')||(window.HSM_SCHIFF&&HSM_SCHIFF.offen)||(k===3&&kapVon(levelIdx)===2&&!SCHIFF.stand().fahrt)){ homeT=0; return; }
  if(k>0&&!travelling){ homeT+=dt; if(homeT>4){ homeT=0; timeTravel(k); } }
};
const _updateRoomHook=updateFurn;
updateFurn=function(dt){ _updateRoomHook(dt); if(inBurg()) updateRoom(dt); };

const css=document.createElement('style');
css.textContent=`
  body.burg #tr:hover{background:#f1dfb4;border-color:#7a4a22;color:#3a2410}
  body.burg #tr:hover #stat,body.burg #tr:hover #help{color:#5a3a18}
  body.burg #tr:hover #help{border-color:#7a4a22}
  body.burg #tr:hover #score{color:#9a3a22;text-shadow:none}
  body.burg #tr:hover #head{text-shadow:none}
  body.burg #tl{font-family:Georgia,"Times New Roman",serif}
  #zeitreise{position:fixed;inset:0;z-index:20;background:radial-gradient(circle,#3a2a7a 0%,#120c2a 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;animation:rein .7s ease-out;transition:opacity 1.1s}
  #zeitreise.weg{opacity:0}
  #zeitreise .ring{position:absolute;width:56vmin;height:56vmin;border-radius:50%;border:6px dashed #ffd86b;animation:dreh 2.4s linear infinite}
  #zeitreise .r2{width:72vmin;height:72vmin;border:4px dotted #8dd8ff;animation-duration:3.6s;animation-direction:reverse}
  #zeitreise .r3{width:90vmin;height:90vmin;border:2px dashed #c08cff;animation-duration:6s}
  #zeitreise .jahr{font:900 16vmin Georgia,serif;color:#fff3d6;text-shadow:0 0 30px #ffd86b}
  #zeitreise p{font:700 22px Georgia,serif;color:#ffd86b;margin:8px 0 0}
  @keyframes dreh{to{transform:rotate(360deg)}}
  @keyframes rein{from{opacity:0}}
`;
document.head.appendChild(css);
if(new URLSearchParams(location.search).has('burg')){ S.travelled=true; S.level=CH2; persist(); }
