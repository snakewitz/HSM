'use strict';
/* =========================================================
   Musterräume: Thronsaal und Wohnzimmer mit eigener Form,
   stellbaren Möbeln, Verschieben der Ansicht und Stimmung
   ========================================================= */
(()=>{
const WOHN=2, THRON=CH2+2, MUSTER=[WOHN,THRON];
const RX=Math.PI/2, HOME=HSM_NAH.HOME;
const YAW={S:0,E:RX,N:Math.PI,W:-RX}, FACE_ORDER=['S','E','N','W'];
let placed=[], amb=null;                    // gestellte Möbel und Stimmung des aktuellen Raums

/* ---------- Möbel-Katalog (lokal: Vorderseite = +z) ----------
   surf: [y, x0, x1, z0, z1, Höhe darüber, Fach mit Rastplätzen] */
const MOBEL={};
function mobel(key,name,w,d,h,draw,surf){
  MOBEL[key]={name,w,d,h,draw,surf:surf||[]};
  ITEMDEF[key]={name,r:Math.min(1.3,Math.max(w,d)/2),h,mobel:true,build:draw};
}
const legs=(g,w,d,h,c,t)=>[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>bx(g,t||0.12,h,t||0.12,c,a*(w/2-0.12),h/2,b*(d/2-0.12),{out:0.03}));
/* Wohnzimmer, Anfang der 2000er */
mobel('m_sofa','Cordsofa',5.0,2.2,1.9,g=>{ const c=0x8a9a4a,c2=0x9cae58;
  bx(g,5,0.55,2.2,c,0,0.4,0); bx(g,5,1.25,0.55,c,0,1.25,-0.82); [-2.28,2.28].forEach(x=>{ bx(g,0.44,0.75,2.2,c,x,0.98,0); cy(g,0.24,0.24,2.2,c2,x,1.36,0,{r:[RX,0,0]}); });
  [-1.36,0,1.36].forEach(x=>bx(g,1.32,0.26,1.55,c2,x,0.8,0.27)); legs(g,5,2.2,0.14,0x3a2416,0.18); },
  [[0.93,-1.6,1.6,-0.35,0.9]]);
mobel('m_sessel','Aufblas-Sessel',2.0,1.9,1.7,g=>{ const c=0x4db8f0, m={transparent:true,opacity:0.82,roughness:0.25};
  cy(g,0.9,0.9,0.55,c,0,0.3,0,{m},20); add(g,new T.TorusGeometry(0.72,0.3,10,22,Math.PI),c,0,0.85,-0.15,{r:[-RX,0,0],m}); [-0.72,0.72].forEach(x=>sp(g,0.34,c,x,0.82,0.1,{m})); sp(g,0.6,c,0,0.95,-0.62,{s:[1.2,1.05,0.55],m}); },
  [[0.6,-0.45,0.45,-0.1,0.7]]);
mobel('m_sitzsack','Sitzsack',1.7,1.7,1.3,g=>{ sp(g,0.85,0xe05a8a,0,0.48,0,{s:[1,0.62,1]}); sp(g,0.62,0xe05a8a,0,0.82,-0.28,{s:[1,0.85,0.7]}); sp(g,0.45,0xf07aa8,0,0.9,0.22,{s:[1.1,0.22,1],out:0}); },
  [[1.02,-0.4,0.4,-0.05,0.55]]);
mobel('m_couchtisch','Glastisch',2.8,1.6,1.1,g=>{ bx(g,2.8,0.08,1.6,0xbfe8f4,0,1.06,0,{m:{transparent:true,opacity:0.6,roughness:0.1}}); bx(g,2.5,0.08,1.3,0x9aa4b4,0,0.38,0);
  [[-1.28,-0.68],[1.28,-0.68],[-1.28,0.68],[1.28,0.68]].forEach(([x,z])=>cy(g,0.07,0.07,1.05,0xd8dee8,x,0.52,z)); },
  [[1.1,-1.3,1.3,-0.7,0.7]]);
mobel('m_cdturm','CD-Turm',1.1,0.9,3.7,g=>{ [-0.48,0.48].forEach(x=>[-0.36,0.36].forEach(z=>cy(g,0.04,0.04,3.7,0xd8dee8,x,1.85,z))); [0.3,1.15,2.0,2.85].forEach(y=>bx(g,1.1,0.08,0.9,0x30343f,0,y-0.04,0)); sp(g,0.1,0x4d8fe0,0,3.72,0); },
  [0.3,1.15,2.0,2.85].map((y,i)=>[y,-0.45,0.45,-0.35,0.4,i<3?0.75:99,true]));
mobel('m_wuerfel','Würfelregal',3.1,0.95,3.2,g=>{ bx(g,3.1,3.0,0.06,0xf4ece0,0,1.55,-0.44);
  [-1.5,-0.5,0.5,1.5].forEach(x=>bx(g,0.1,3.1,0.95,0xfff7ea,x,1.55,0)); [0.15,1.15,2.15,3.15].forEach(y=>bx(g,3.1,0.1,0.95,0xfff7ea,0,y-0.05,0));
  [[-1,0.65,0xf29a4a],[1,1.65,0x4db8a8],[0,2.65,0xe05a8a]].forEach(([x,y,c])=>bx(g,0.86,0.86,0.03,c,x,y,-0.39,{out:0})); },
  [].concat(...[0.15,1.15,2.15].map(y=>[-1,0,1].map(x=>[y,x-0.42,x+0.42,-0.36,0.44,0.86,true]))));
mobel('m_beistell','Nierentisch',1.5,1.2,1.2,g=>{ cy(g,0.7,0.7,0.12,0xf29a4a,0,1.14,0,{s:[1.05,1,0.82]},22); [[0,0.35],[-0.4,-0.25],[0.4,-0.25]].forEach(([x,z])=>stick(g,[x*1.3,0,z*1.3],[x*0.5,1.1,z*0.5],0.05,0x3a2416)); },
  [[1.2,-0.62,0.62,-0.45,0.45]]);
mobel('m_korb','Korbtruhe',2.0,1.2,0.8,g=>{ bx(g,2,0.6,1.2,0xb98650,0,0.3,0); for(let i=0;i<4;i++) bx(g,2.04,0.05,1.24,0x8c6238,0,0.08+i*0.15,0,{out:0}); bx(g,2.1,0.12,1.3,0xd9ac72,0,0.66,0); },
  [[0.72,-0.9,0.9,-0.5,0.5]]);
mobel('m_stehlampe','Bogenlampe',1.0,1.0,3.6,g=>{ cy(g,0.42,0.46,0.1,0x30343f,0,0.05,0); cy(g,0.05,0.05,2.6,0xd8dee8,0,1.35,0); add(g,new T.TorusGeometry(0.55,0.05,6,16,Math.PI/2),0xd8dee8,0.55,2.65,0,{r:[0,Math.PI,-Math.PI/2],out:0});
  cy(g,0.2,0.42,0.5,0xfff0c0,0.5,2.95,0,{m:{emissive:0xffc860,emissiveIntensity:0.7}}); });
mobel('m_palme','Zimmerpalme',1.2,1.2,2.8,g=>{ cy(g,0.4,0.3,0.6,0x4db8a8,0,0.3,0); cy(g,0.07,0.1,1.5,0x8c6238,0,1.3,0); for(let i=0;i<7;i++){ const a=i/7*TAU; sp(g,0.5,i%2?0x3f9a57:0x58b368,Math.cos(a)*0.45,2.1+(i%2)*0.18,Math.sin(a)*0.45,{s:[1.2,0.12,0.42],r:[0,-a,-0.45],out:0.02}); } });
/* Thronsaal */
mobel('m_tafel','Ratstafel',3.8,1.5,1.35,g=>{ bx(g,3.8,0.18,1.5,0x4a2e20,0,1.26,0); [-1.4,1.4].forEach(x=>{ bx(g,0.4,1.1,1.3,0x5a5668,x,0.6,0); bx(g,0.7,0.14,1.5,0x46425a,x,0.07,0); }); bx(g,2.6,0.14,0.14,0x3a3a46,0,0.6,0); bx(g,3.82,0.06,0.45,0x6a1a26,0,1.36,0,{out:0}); },
  [[1.39,-1.8,1.8,-0.65,0.65]]);
mobel('m_bank','Steinbank',3.0,1.0,0.8,g=>{ bx(g,3,0.22,1,0x6e6880,0,0.66,0); [-1.15,1.15].forEach(x=>{ bx(g,0.35,0.55,0.85,0x585270,x,0.28,0); sp(g,0.14,0x8a84a4,x,0.45,0.45); }); bx(g,2.6,0.05,0.7,0x6a1a26,0,0.79,0,{out:0.02}); },
  [[0.82,-1.0,1.0,-0.42,0.42]]);
mobel('m_feuer','Feuerschale',1.2,1.2,2.2,g=>{ [0,TAU/3,TAU*2/3].forEach(a=>stick(g,[Math.cos(a)*0.55,0,Math.sin(a)*0.55],[Math.cos(a)*0.2,1.35,Math.sin(a)*0.2],0.05,0x2f2f3a)); cy(g,0.55,0.26,0.36,0x3a3a46,0,1.5,0,{},12); [-0.2,0,0.2].forEach((x,i)=>flame(g,x,1.62,(i-1)*0.08,i===1?1.5:1)); });
mobel('m_sockel','Trophäensockel',1.1,1.1,1.5,g=>{ bx(g,1.1,0.2,1.1,0x46425a,0,0.1,0); cy(g,0.32,0.4,1.0,0x8a84a4,0,0.7,0,{},8); bx(g,1.0,0.16,1.0,0x6e6880,0,1.28,0); bx(g,0.82,0.08,0.82,0x6a1a26,0,1.4,0,{out:0.02}); },
  [[1.45,-0.4,0.4,-0.4,0.4]]);
mobel('m_steinregal','Trophäenwand',3.2,1.0,3.5,g=>{ bx(g,3.2,3.4,0.1,0x46425a,0,1.7,-0.45); [-1.5,1.5].forEach(x=>{ bx(g,0.22,3.5,1,0x6e6880,x,1.75,0); sp(g,0.17,0xd9a84a,x,3.62,0); }); [0.3,1.4,2.5,3.5].forEach(y=>bx(g,3.2,0.14,1,0x8a84a4,0,y-0.07,0)); },
  [0.3,1.4,2.5].map((y,i)=>[y,-1.35,1.35,-0.38,0.44,0.95,true]));
mobel('m_schatztruhe','Offene Schatztruhe',2.4,1.4,1.5,g=>{ bx(g,2.4,0.7,1.4,0x5a3a20,0,0.35,0); [-0.85,0.85].forEach(x=>bx(g,0.18,0.74,1.44,0x3a3a46,x,0.37,0,{out:0.02})); bx(g,2.2,0.05,1.2,0xd9a84a,0,0.72,0,{out:0}); bx(g,2.4,0.9,0.14,0x5a3a20,0,1.12,-0.72,{r:[-0.28,0,0]}); [-0.85,0.85].forEach(x=>bx(g,0.18,0.9,0.18,0x3a3a46,x,1.12,-0.71,{r:[-0.28,0,0],out:0.02})); },
  [[0.76,-1.05,1.05,-0.52,0.56]]);
mobel('m_ruestung','Rüstungsständer',1.2,1.0,2.9,g=>{ cy(g,0.45,0.55,0.16,0x46425a,0,0.08,0); [-0.2,0.2].forEach(x=>cy(g,0.13,0.11,1.1,0x8d96a8,x,0.72,0)); cy(g,0.42,0.3,0.85,0xb8c2d0,0,1.7,0,{s:[1,1,0.7]}); [-0.5,0.5].forEach(x=>{ sp(g,0.22,0x8d96a8,x,2.0,0); cy(g,0.1,0.09,0.7,0x8d96a8,x*1.12,1.6,0); }); sp(g,0.26,0xb8c2d0,0,2.4,0); bx(g,0.3,0.05,0.06,0x14101f,0,2.4,0.24,{out:0}); sp(g,0.11,0x8a1f2a,0,2.72,-0.05,{s:[0.6,1,1.6]}); stick(g,[0.66,0.1,0.1],[0.66,2.9,0.1],0.035,0x6a4128); cy(g,0.001,0.09,0.3,0xd8dee8,0.66,3.0,0.1); });

/* ---------- Neue Gegenstände ---------- */
const it=(key,name,r,h,build,o)=>{ ITEMDEF[key]=Object.assign({name,r,h,build},o||{}); };
const col=(key,base,list)=>{ VARIANTS[key]=[{},...pairs(base,list)]; };
it('cds','CD-Hülle',0.27,0.11,g=>{ bx(g,0.46,0.09,0.42,0x9fd0ff,0,0.045,0); bx(g,0.34,0.012,0.34,0xe05a8a,0.03,0.097,0,{out:0}); cy(g,0.06,0.06,0.006,0xd8dee8,0.03,0.106,0,{out:0},16); },{flat:true});
col('cds',[0xe05a8a],[[0x8fce5a],[0xf2cf4e],[0x8a63c9],[0xf29a4a]]);
it('vhs','Videokassette',0.33,0.17,g=>{ bx(g,0.6,0.15,0.36,0x22222c,0,0.075,0); bx(g,0.36,0.012,0.2,0xfff7ea,0,0.155,0,{out:0}); bx(g,0.3,0.006,0.05,0x4d8fe0,0,0.165,0,{out:0}); },{flat:true});
col('vhs',[0x4d8fe0],[[0xe0526a],[0x6fbf6a],[0xf2cf4e]]);
it('klapphandy','Klapphandy',0.2,0.5,g=>{ bx(g,0.24,0.09,0.34,0xb8c2d0,0,0.045,0.06); bx(g,0.24,0.34,0.08,0xb8c2d0,0,0.25,-0.14,{r:[-0.25,0,0]}); bx(g,0.18,0.2,0.012,0x4db8f0,0,0.27,-0.095,{r:[-0.25,0,0],out:0,m:{emissive:0x2a7ab0,emissiveIntensity:0.7}}); for(let i=0;i<6;i++) sp(g,0.022,0x30343f,(i%3-1)*0.07,0.095,0.04+Math.floor(i/3)*0.09,{out:0}); cy(g,0.02,0.02,0.12,0x30343f,0.1,0.46,-0.19); });
it('mp3','MP3-Player',0.2,0.1,g=>{ bx(g,0.26,0.07,0.42,0xf4f4f8,0,0.035,0); bx(g,0.19,0.01,0.14,0x8fd6d0,0,0.076,-0.1,{out:0}); cy(g,0.08,0.08,0.012,0xc8cdd8,0,0.078,0.09,{out:0},18); add(g,new T.TorusGeometry(0.1,0.01,4,18),0xf4f4f8,0.17,0.02,0.17,{r:[RX,0,0],out:0.008}); },{flat:true});
it('tamagotchi','Tamagotchi',0.18,0.34,g=>{ sp(g,0.16,0xf07ab0,0,0.19,0,{s:[1,1.15,0.6]}); bx(g,0.15,0.13,0.02,0xc8e8b0,0,0.22,0.095,{out:0.012}); [-0.06,0,0.06].forEach(x=>sp(g,0.018,0xf2cf4e,x,0.09,0.1,{out:0})); add(g,new T.TorusGeometry(0.035,0.01,4,10),0xd8dee8,0,0.39,0,{out:0}); });
it('discman','Discman',0.3,0.12,g=>{ cy(g,0.26,0.26,0.09,0x8d9ab8,0,0.045,0,{},24); cy(g,0.17,0.17,0.012,0x30343f,0,0.096,0,{out:0},20); cy(g,0.05,0.05,0.016,0xd8dee8,0,0.102,0,{out:0}); add(g,new T.TorusGeometry(0.2,0.016,5,20,Math.PI),0x30343f,0.04,0.03,0.2,{r:[RX,0,0],out:0}); },{flat:true});
it('lavalampe','Lavalampe',0.2,0.8,g=>{ cy(g,0.12,0.19,0.2,0xc8cdd8,0,0.1,0); cy(g,0.08,0.14,0.46,0xb04ac0,0,0.43,0,{m:{transparent:true,opacity:0.75,emissive:0x7a1a90,emissiveIntensity:0.6}}); [[0.02,0.3,0.06],[-0.02,0.46,0.045],[0.01,0.58,0.035]].forEach(([x,y,r])=>sp(g,r,0xffa02a,x,y,0.09,{out:0,m:{emissive:0xff8010,emissiveIntensity:0.9}})); cy(g,0.05,0.09,0.1,0xc8cdd8,0,0.71,0); });
it('trinkhorn','Trinkhorn',0.3,0.3,g=>{ add(g,new T.ConeGeometry(0.13,0.6,12),0xe8d8b0,0,0.13,0,{r:[0,0,-RX]}); add(g,new T.TorusGeometry(0.125,0.025,6,16),0xd9a84a,-0.28,0.13,0,{r:[0,RX,0],out:0.012}); add(g,new T.TorusGeometry(0.07,0.018,6,14),0xd9a84a,0.05,0.13,0,{r:[0,RX,0],out:0}); },{flat:false});
it('goldbarren','Goldbarren',0.3,0.15,g=>{ bx(g,0.46,0.13,0.22,0xf2c14e,0,0.065,0,{m:{roughness:0.35,metalness:0.4}}); bx(g,0.34,0.015,0.13,0xffe08a,0,0.138,0,{out:0}); },{flat:true});
it('siegel','Königssiegel',0.2,0.42,g=>{ cy(g,0.14,0.16,0.08,0xd9a84a,0,0.04,0); cy(g,0.05,0.08,0.2,0x6a1a26,0,0.18,0); sp(g,0.09,0x6a1a26,0,0.32,0); });
it('gameboy','Gameboy',0.22,0.13,g=>{ bx(g,0.3,0.1,0.46,0x8a63c9,0,0.05,0); bx(g,0.22,0.012,0.18,0xa8c880,0,0.106,-0.09,{out:0}); bx(g,0.09,0.015,0.03,0x22222c,-0.06,0.11,0.1,{out:0}); bx(g,0.03,0.015,0.09,0x22222c,-0.06,0.11,0.1,{out:0}); [0.05,0.1].forEach((x,i)=>sp(g,0.025,0xe0526a,x,0.11,0.11-i*0.04,{out:0})); },{flat:true});
col('gameboy',[0x8a63c9],[[0x4db8a8],[0xf29a4a]]);
it('fotoalbum','Fotoalbum',0.34,0.18,g=>{ bx(g,0.5,0.15,0.6,0xc0554a,0,0.075,0); bx(g,0.46,0.1,0.58,0xfff3d6,0.04,0.075,0,{out:0}); bx(g,0.5,0.02,0.6,0xc0554a,0,0.16,0,{out:0.02}); bx(g,0.26,0.012,0.22,0xfff7ea,0,0.175,-0.05,{out:0}); },{flat:true});
col('fotoalbum',[0xc0554a],[[0x2f6fb0],[0x3f8a52],[0x8a63c9]]);
it('telefon','Schnurlostelefon',0.2,0.6,g=>{ bx(g,0.3,0.1,0.3,0x30343f,0,0.05,0); bx(g,0.18,0.48,0.1,0xb8c2d0,0,0.33,-0.02,{r:[-0.15,0,0]}); bx(g,0.12,0.12,0.012,0x9fe0a0,0,0.44,0.02,{r:[-0.15,0,0],out:0}); cy(g,0.015,0.015,0.14,0x30343f,0.06,0.64,-0.07); });
it('popcorn','Popcorn-Eimer',0.3,0.55,g=>{ cy(g,0.24,0.17,0.4,0xfff7ea,0,0.2,0,{},12); for(let i=0;i<6;i++){ const a=i/6*TAU; bx(g,0.07,0.38,0.02,0xe0526a,Math.cos(a)*0.2,0.2,Math.sin(a)*0.2,{r:[0,RX-a,0],out:0}); } [[0,0],[0.12,0.04],[-0.11,0.06],[0.03,-0.12],[-0.07,-0.08]].forEach(([x,z])=>sp(g,0.09,0xffe9a8,x,0.44,z,{out:0.012})); });
it('zinnritter','Zinnritter',0.2,0.55,g=>{ cy(g,0.16,0.18,0.06,0x46425a,0,0.03,0); cy(g,0.09,0.11,0.24,0xb8c2d0,0,0.18,0); sp(g,0.085,0xd8dee8,0,0.37,0); sp(g,0.04,0x8a1f2a,0,0.48,-0.02,{s:[0.7,1,1.5]}); cy(g,0.1,0.1,0.02,0x2f5a9a,0.11,0.2,0.05,{r:[RX,0,0]}); stick(g,[-0.12,0.08,0.02],[-0.12,0.52,0.02],0.014,0x6a4128); });
col('zinnritter',[0x2f5a9a],[[0x8a1f2a],[0x2f6a3a],[0xd9a84a]]);
it('urkunde','Urkunde',0.3,0.16,g=>{ cy(g,0.08,0.08,0.56,0xf2e2b8,0,0.08,0,{r:[0,0,RX]}); cy(g,0.085,0.085,0.08,0x6a1a26,0,0.08,0,{r:[0,0,RX],out:0}); sp(g,0.07,0xd9a84a,0,0.06,0.12,{s:[1,0.5,1]}); },{flat:true});
it('amphore','Amphore',0.34,0.85,g=>{ cy(g,0.14,0.18,0.06,0x2a2230,0,0.03,0); sp(g,0.27,0x4a2a5a,0,0.33,0,{s:[1,1.15,1]}); cy(g,0.09,0.13,0.22,0x4a2a5a,0,0.67,0); add(g,new T.TorusGeometry(0.11,0.03,6,16),0xd9a84a,0,0.79,0,{r:[RX,0,0]}); add(g,new T.TorusGeometry(0.27,0.018,5,20),0xd9a84a,0,0.36,0,{r:[RX,0,0],out:0}); [-0.2,0.2].forEach(x=>add(g,new T.TorusGeometry(0.1,0.025,6,12),0xd9a84a,x,0.58,0,{out:0.012})); });
col('amphore',[0x4a2a5a,0x2a2230],[[0x1f3a5a,0x14202f],[0x5a1f2a,0x2f1018],[0x1f4a3a,0x10281f]]);
CATS.medien.types+=',gameboy,telefon'; CATS.deko.types+=',fotoalbum,popcorn'; CATS.zierde.types+=',urkunde,amphore,zinnritter';
Object.assign(STACK,{fotoalbum:{step:0,max:3},cds:{step:0,max:5},vhs:{step:0,max:4},goldbarren:{step:0,max:4}});
CATS.medien.types+=',cds,vhs,klapphandy,mp3,discman';
CATS.spielzeug.types+=',tamagotchi';
CATS.deko.types+=',lavalampe';
CATS.zierde.types+=',trinkhorn,goldbarren,siegel';
for(const k of ['muenzen','goldbarren','juwel','pokal','kelch','siegel']) CATS.zierde.types=CATS.zierde.types.split(',').filter(t=>t!==k).join(',');
CATS.schatz={label:'Schätze',types:'muenzen,goldbarren,juwel,pokal,kelch,siegel'};
CATS.moebel={label:'Möbel',types:Object.keys(MOBEL).join(',')};

const list=s=>{ const out=[]; for(const p of s.split(',')){ const [t,c]=p.split('*'); for(let i=0;i<(+c||1);i++) out.push(t); } return out; };
LEVELS[WOHN].items=list('dvd*5,sofakissen*4,fernbedienung*2,controller*2,konsole,plattenspieler,platten*5,zeitschrift*6,chips,spiel*5,kamera,globus,aquarium,ukulele,vase*3,kerze*4,kaktus,wolle,radio,cds*8,vhs*6,klapphandy,mp3,tamagotchi,discman,lavalampe,gameboy*3,fotoalbum*3,buch*5,kopfhoerer,telefon,popcorn,wandbild*7,poster*2,'+
  'm_sofa,m_sessel,m_sitzsack,m_couchtisch,m_cdturm,m_wuerfel,m_beistell,m_korb,m_stehlampe,m_palme');
LEVELS[THRON].items=list('wappenbecher*4,banner*5,wappen*2,geweih,zepter,reichsapfel,pokal*4,kelch*5,juwel*4,muenzen*8,fanfare*2,schachfigur*6,trinkhorn*3,goldbarren*6,siegel*2,urkunde*3,amphore*4,leuchter*3,sanduhr,zinnritter*4,'+
  'm_tafel,m_bank*2,m_feuer*4,m_sockel*3,m_steinregal,m_schatztruhe,m_ruestung');
LEVELS[WOHN].hint='Stell die Möbel aus der Möbel-Kiste auf (R dreht sie). Leeren Boden ziehen = Ansicht verschieben. Fernseher, Uhr und Lichterkette kann man anklicken.';
LEVELS[THRON].hint='Stell die Möbel aus der Möbel-Truhe auf (R dreht sie). Leeren Boden ziehen = Ansicht verschieben. Gong und Teppichrolle kann man anklicken.';
LEVELS[WOHN].bg='#3a3050,#201a36,#120e22';
LEVELS[THRON].bg='#2a1a30,#160e1e,#08050c';

/* ---------- Möbel aufstellen und wieder aufnehmen ---------- */
function footprint(m,x,z,face){ const s=face==='E'||face==='W', hw=(s?m.d:m.w)/2, hd=(s?m.w:m.d)/2; return {x0:x-hw,x1:x+hw,z0:z-hd,z1:z+hd,hw,hd}; }
const overlap=(a,b)=>a.x0<b.x1-0.02&&a.x1>b.x0+0.02&&a.z0<b.z1-0.02&&a.z1>b.z0+0.02;
function canPlace(key,x,z,face){
  const m=MOBEL[key], r=footprint(m,x,z,face);
  if(r.x0<ROOM.x0-0.01||r.x1>ROOM.x1+0.01||r.z0<ROOM.z0-0.01||r.z1>ROOM.z1+0.01) return 'Passt nicht in den Raum';
  if(blocked.some(b=>overlap(r,b))) return 'Hier steht schon etwas';
  if(boxes.some(b=>!b.toss&&overlap(r,{x0:b.x-0.7,x1:b.x+0.7,z0:b.z-0.7,z1:b.z+0.7}))) return 'Da steht eine Kiste';
  for(const i of items){
    if(!isOn(i)||!i.baseSurf) continue;
    const k=i.baseSurf.kind;
    if(k==='floor'||k==='rug'){ if(Math.hypot(i.x-clamp(i.x,r.x0,r.x1),i.z-clamp(i.z,r.z0,r.z1))<i.r*0.7) return 'Da liegt etwas am Boden'; }
    else if(k==='wall'&&i.y<m.h){
      const w=walls[i.baseSurf.i], along=w.n.x!==0, face_=faceOf(w), e=dimsOf(i);
      const near=along?Math.min(Math.abs(r.x0-face_),Math.abs(r.x1-face_)):Math.min(Math.abs(r.z0-face_),Math.abs(r.z1-face_));
      const u=along?i.z:i.x, a=along?r.z0:r.x0, b=along?r.z1:r.x1;
      if(near<0.6&&u+e.hx>a&&u-e.hx<b) return 'Da hängt etwas an der Wand';
    }
  }
  return '';
}
function build(rec){
  const m=MOBEL[rec.k], U=unit('mob'+rec.id,m.name,rec.x,rec.z,rec.face,m.w,m.d);
  m.draw(U.l);
  for(const [y,x0,x1,z0,z1,clear,slots] of m.surf){ const s=surf(U,y,x0,x1,z0,z1,clear||99,'mobel'); if(slots) s.slots=true; }
  U.f.g.userData.mobel=rec; rec.furn=U.f;
}
function unbuild(rec){
  const f=rec.furn; world.remove(f.g);
  furns.splice(furns.indexOf(f),1);
  for(let i=surfs.length-1;i>=0;i--) if(surfs[i].furn===f) surfs.splice(i,1);
  blocked.splice(blocked.indexOf(f.rect),1);
  placed.splice(placed.indexOf(rec),1);
}
const restorePlaced=n=>{ placed=((S.levels[n]&&S.levels[n].mobel)||[]).map(r=>Object.assign({},r)); for(const r of placed) build(r); };
extraDone=()=>placed.length;
const free=()=>placed.length?Math.max(...placed.map(r=>r.id))+1:1;
function commit(key,x,z,face){
  const rec={k:key,id:free(),x,z,face}; placed.push(rec); build(rec); blockWalls(levelIdx);
  for(const a of actors) if(isBlocked(a.x,a.z,a.rad)&&a.y<0.5){ const p=nearestFree(a.x,a.z,a.rad); a.x=p.x; a.z=p.z; }
  puff(x,0.3,z,1.4); sfx.bump(); return rec;
}
const footMark=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0x7dffa8,transparent:true,opacity:0.4,depthWrite:false}));
footMark.rotation.x=-RX; footMark.visible=false; scene.add(footMark);
function mobelHover(it_){
  ray.setFromCamera(ndc,camera);
  const o=ray.ray.origin, d=ray.ray.direction, t=-o.y/d.y; if(t<=0) return null;
  const m=MOBEL[it_.type]; it_.face=it_.face||'S';
  const r=footprint(m,0,0,it_.face);
  let x=Math.round((o.x+d.x*t)*4)/4, z=Math.round((o.z+d.z*t)*4)/4;
  x=clamp(x,ROOM.x0+r.hw,ROOM.x1-r.hw); z=clamp(z,ROOM.z0+r.hd,ROOM.z1-r.hd);
  // nah an der Wand rückt es bündig heran
  if(x-r.hw-ROOM.x0<0.5) x=ROOM.x0+r.hw; if(ROOM.x1-x-r.hw<0.5) x=ROOM.x1-r.hw;
  if(z-r.hd-ROOM.z0<0.5) z=ROOM.z0+r.hd; if(ROOM.z1-z-r.hd<0.5) z=ROOM.z1-r.hd;
  const why=canPlace(it_.type,x,z,it_.face);
  it_.yaw=YAW[it_.face];
  return {mobel:true,valid:!why,reason:why,x,y:0,z,surf:floorSurf,t,hw:r.hw,hd:r.hd};
}
const turnMobel=(it_,dir)=>{ it_.face=FACE_ORDER[(FACE_ORDER.indexOf(it_.face||'S')+dir+4)%4]; sfx.pop(); };
const _rotateSlot=rotateSlot;
rotateSlot=function(dir){ if(dragging&&dragging.item.def.mobel){ turnMobel(dragging.item,dir); return; } _rotateSlot(dir); };
const _updateHover=updateHover;
updateHover=function(dt){
  if(dragging&&dragging.item.def.mobel){
    ray.setFromCamera(ndc,camera); wallMark.visible=false; marker.visible=false; showSlots([]); canvas.style.cursor='grabbing';
    hover=mobelHover(dragging.item);
    const bh=ray.intersectObjects(boxes.map(b=>b.g),true)[0];
    overBox=bh&&hover&&bh.distance<hover.t?ownerOf(bh.object).box:null;
    if(overBox&&(!overBox.open||overBox.toss)) overBox=null;
    footMark.visible=!!hover&&!overBox;
    if(footMark.visible){ footMark.position.set(hover.x,0.09,hover.z); footMark.scale.set(hover.hw*2,hover.hd*2,1); footMark.material.color.set(hover.valid?0x7dffa8:0xff6b7d); }
    return;
  }
  footMark.visible=false; _updateHover(dt);
  if(!dragging&&!petDrag){ const o=pickAtPointer(); if(o&&o.tap) canvas.style.cursor='pointer'; else if(o&&o.mobel) canvas.style.cursor='grab'; else if(!o&&MUSTER.includes(levelIdx)) canvas.style.cursor='move'; }
};
const _endDrag=endDrag;
endDrag=function(){
  const it_=dragging&&dragging.item;
  if(!it_||!it_.def.mobel){ _endDrag(); return; }
  updateHover(0);
  const h=hover, box=overBox; dragging=null; hover=null; marker.visible=false; footMark.visible=false; overBox=null;
  if(box){ it_.cat=box.cat; returnToBox(it_); saveGame(); return; }
  if(h&&h.valid){
    items.splice(items.indexOf(it_),1); scene.remove(it_.group);
    commit(it_.type,h.x,h.z,it_.face); popupAt(new T.Vector3(h.x,MOBEL[it_.type].h+0.6,h.z),'+10','plus'); saveGame(); return;
  }
  sfx.nope(); if(h&&h.reason) popupAt(new T.Vector3(h.x,1.5,h.z),h.reason,'info');
  putBack(it_); saveGame();
};
function putBack(it_){
  if(it_.home){ items.splice(items.indexOf(it_),1); scene.remove(it_.group); commit(it_.type,it_.home.x,it_.home.z,it_.home.face); }
  else returnToBox(it_);
}
const _cancelDrag=cancelDrag;
cancelDrag=function(){
  if(dragging&&dragging.item.def.mobel){ const it_=dragging.item; dragging=null; hover=null; footMark.visible=false; putBack(it_); saveGame(); return; }
  _cancelDrag();
};
function lift(rec){
  if(items.some(i=>isOn(i)&&i.rootF===rec.furn)){ sfx.nope(); popupAt(new T.Vector3(rec.x,MOBEL[rec.k].h+0.4,rec.z),'Erst abräumen','info'); return; }
  unbuild(rec); blockWalls(levelIdx);
  const it_=createItem(rec.k+':0'); it_.group.position.set(rec.x,0.5,rec.z); it_.face=rec.face; it_.home=rec; it_.cat='moebel';
  newDrag(it_);
}
const _ownerOf=ownerOf;
ownerOf=function(obj){
  const base=_ownerOf(obj); if(base) return base;
  for(let o=obj;o;o=o.parent){ if(o.userData.tap) return {tap:o.userData.tap}; if(o.userData.mobel) return {mobel:o.userData.mobel}; }
  return null;
};

/* ---------- Ansicht: Raum ganz sichtbar, zum Verschieben ziehen ---------- */
function fitView(){
  if(!MUSTER.includes(levelIdx)){ VIEW_H=21.5; return; }
  const c=Math.SQRT1_2, se=Math.sin(EL), ce=Math.cos(EL), W=ROOM.x1, D=ROOM.z1;
  const wide=2*c*(W+D)+1, high=2*se*c*(W+D)+ce*(ROOM.h*0.72)+1.2;
  VIEW_H=Math.max(high,wide*innerHeight/innerWidth,18);
}
addEventListener('resize',fitView);
let pan=null;
addEventListener('pointerdown',e=>{
  if(e.target!==canvas||e.button!==0||dragging) return;
  setNdc(e); const o=pickAtPointer();
  if(o&&o.tap){ tap(o.tap); e.stopImmediatePropagation(); return; }
  if(o&&o.mobel&&!HSM_NAH.focus){ audioInit(); lift(o.mobel); e.stopImmediatePropagation(); return; }
  if(!o&&MUSTER.includes(levelIdx)&&!HSM_NAH.focus) pan={x:e.clientX,y:e.clientY};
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

/* ---------- Wände mit beliebiger Lage (für Räume, die kein Rechteck sind) ---------- */
function faceOf(w){ return w.face!==undefined?w.face:(w.n.x!==0?-w.n.x*ROOM.x1:-w.n.y*ROOM.z1); }
const rangeOf=w=>w.n.x!==0?[w.u0??ROOM.z0,w.u1??ROOM.z1]:[w.u0??ROOM.x0,w.u1??ROOM.x1];
blockWalls=function(n){
  world.updateMatrixWorld(true);
  walls.forEach(w=>{
    w.blocks=wallBlocks.filter(b=>b.g===w.g);
    const alongZ=w.n.x!==0, face=faceOf(w), [a,b_]=rangeOf(w);
    for(const f of furns){
      const b=new T.Box3().setFromObject(f.g);
      const gap=alongZ?(w.n.x>0?b.min.x-face:face-b.max.x):(w.n.y>0?b.min.z-face:face-b.max.z);
      const lo=alongZ?b.min.z:b.min.x, hi=alongZ?b.max.z:b.max.x;
      if(gap<0.6&&gap>-1&&hi>a&&lo<b_) w.blocks.push({u0:lo,u1:hi,y0:b.min.y,y1:b.max.y});
    }
  });
};
wallPlacement=function(item){
  const o=ray.ray.origin, d=ray.ray.direction, e=dimsOf(item); let best=null;
  for(let i=0;i<walls.length;i++){
    const w=walls[i], nx=w.n.x, nz=w.n.y;
    if(!w.g.visible||d.x*nx+d.z*nz>=0) continue;
    const alongZ=nx!==0, face=faceOf(w), [a,b]=rangeOf(w);
    const t=alongZ?(face-o.x)/d.x:(face-o.z)/d.z;
    let u=alongZ?o.z+d.z*t:o.x+d.x*t; const hy=o.y+d.y*t;
    if(t<=0||u<a||u>b||hy<0||hy>ROOM.h||(best&&t>=best.t)) continue;
    u=clamp(Math.round(u*10)/10,a+e.hx+0.05,b-e.hx-0.05);
    const y=clamp(Math.round((hy-e.h/2)*10)/10,0.4,ROOM.h-e.h-0.1);
    const hit=(u0,u1,y0,y1)=>u+e.hx>u0+0.02&&u-e.hx<u1-0.02&&y+e.h>y0+0.02&&y<y1-0.02;
    const surfW={id:'wand'+i,furn:null,tag:'wand',kind:'wall',i,wall:w,y,clear:99};
    const used=w.blocks.some(q=>hit(q.u0,q.u1,q.y0,q.y1))||items.some(q=>{
      if(q===item||!isOn(q)||!q.baseSurf||q.baseSurf.kind!=='wall'||q.baseSurf.i!==i) return false;
      const qe=dimsOf(q), qu=alongZ?q.z:q.x; return hit(qu-qe.hx,qu+qe.hx,q.y,q.y+qe.h);
    });
    const x=alongZ?face+nx*0.01:u, z=alongZ?u:face+nz*0.01;
    best={valid:!used,reason:used?'Da ist kein Platz an der Wand':'',x,y,z,yaw:Math.atan2(nx,nz),sup:{kind:'surf',surf:surfW},surf:surfW,wall:true,t};
  }
  if(best) return best;
  const b=surfaceHit(null,null);
  return b?{valid:false,reason:'Das gehört an die Wand',x:b.px,y:b.y,z:b.pz,sup:null,surf:b.cand.surf,t:b.t}:null;
};

/* ---------- Stimmung: bewegte Fenster, Klickdinge, Klänge ---------- */
function liveCanvas(w,h,draw){ const c=document.createElement('canvas'); c.width=w; c.height=h; const g=c.getContext('2d'); draw(g,w,h,0); const t=new T.CanvasTexture(c); t.magFilter=T.NearestFilter; t.minFilter=T.NearestFilter; return {t,draw:s=>{ draw(g,w,h,s); t.needsUpdate=true; }}; }
const quiet=()=>muted||!AC||AC.state!=='running';
function tap(k){
  audioInit();
  if(k==='tv'){ amb.tvOn=!amb.tvOn; tone('square',amb.tvOn?2600:900,amb.tvOn?5200:200,0.12,0.06); if(amb.tvOn) noise(0.35,0.25,'highpass',2500,0.05); }
  else if(k==='uhr'){ [0,0.7,1.4].forEach(t=>{ tone('sine',660,650,0.9,0.22,t); tone('sine',990,null,0.6,0.08,t); }); }
  else if(k==='licht'){ amb.lights=!amb.lights; sfx.pop(); }
  else if(k==='gong'){ amb.gong=1.6; [73,110,147,196].forEach((f,i)=>tone('sine',f,f*0.99,3.2,0.45-i*0.08)); noise(0.6,0.3,'bandpass',500); }
}

/* ===== Wohnzimmer: groß, L-förmig, verregneter Abend ===== */
function buildWohnzimmer(){
  ROOM={x0:-10.5,x1:10.5,z0:-7.5,z1:7.5,h:6.5}; const W=10.5,D=7.5,CX=-3.5,CZ=-2;
  amb={tvOn:false,lights:true,windows:[],t:0,next:0,tick:0};
  const floorTex=(rx,ry)=>ctex(64,64,g=>{ const c=['#a8703f','#9c6638','#b07844','#935f34']; for(let i=0;i<4;i++)for(let j=-1;j<2;j++){ g.fillStyle=c[(i+(j&1)*2)%4]; g.fillRect(j*32+(i%2)*16,i*16,32,16); g.fillStyle='rgba(40,20,8,.4)'; g.fillRect(j*32+(i%2)*16,i*16,1,16); g.fillRect(0,i*16,64,1); } },rx,ry);
  const floor=(x0,x1,z0,z1)=>{ const m=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),new T.MeshStandardMaterial(Object.assign({map:floorTex((x1-x0)/3,(z1-z0)/3),roughness:0.85},sunk(4000)))); m.rotation.x=-RX; m.position.set((x0+x1)/2,0,(z0+z1)/2); m.receiveShadow=true; world.add(m); bx(world,x1-x0,0.6,z1-z0,0x3a2a50,(x0+x1)/2,-0.31,(z0+z1)/2,{out:0,m:sunk(8000)}); };
  floor(-W,W,CZ,D); floor(CX,W,-D,CZ);
  const paint=c=>{ c.fillStyle='#d9784a'; c.fillRect(0,0,32,64); c.fillStyle='#e6925c'; for(let i=0;i<32;i+=8) c.fillRect(i,0,3,64); c.fillStyle='#f4e2c0'; c.fillRect(0,40,32,24); c.fillStyle='#4db8a8'; c.fillRect(0,37,32,3); c.fillStyle='rgba(120,90,50,.3)'; for(let i=0;i<32;i+=8) c.fillRect(i,40,1,24); };
  const seg=(nx,nz,face,u0,u1)=>{
    const g=new T.Group(); world.add(g); const len=u1-u0, th=0.4, tex=ctex(32,64,paint,len/1.6,1);
    const mats=[0,1,2,3,4,5].map(()=>mat(0xd9784a)); const idx=nx===1?0:nx===-1?1:nz===1?4:5; mats[idx]=new T.MeshStandardMaterial({map:tex,roughness:0.95}); mats[2]=mat(0xfff0d0);
    const m=new T.Mesh(new T.BoxGeometry(nx?th:len,ROOM.h,nx?len:th),mats); m.receiveShadow=true;
    const mid=(u0+u1)/2; m.position.set(nx?face-nx*th/2:mid,ROOM.h/2,nx?mid:face-nz*th/2); g.add(m);
    bx(g,nx?0.12:len,0.35,nx?len:0.12,0xfff7ea,nx?face+nx*0.06:mid,0.17,nx?mid:face+nz*0.06,{cast:false,out:0.02});
    walls.push({g,n:new T.Vector2(nx,nz),m:mats[idx],face,u0,u1}); return g;
  };
  const L=seg(1,0,-W,CZ,D), R=seg(-1,0,W,-D,D), B=seg(0,1,-D,CX,W), F=seg(0,-1,D,-W,W);
  const L2=seg(1,0,CX,-D,CZ), B2=seg(0,1,CZ,-W,CX); amb.notch=B2; amb.cz=CZ;
  floorSurf={id:'boden',furn:null,tag:'boden',kind:'floor',y:0,x0:ROOM.x0,x1:ROOM.x1,z0:ROOM.z0,z1:ROOM.z1,clear:99};
  blocked.push({x0:-W,x1:CX,z0:-D,z1:CZ});
  buildRug({x0:-4.5,x1:4.5,z0:-1.6,z1:4.6},(g,w,h)=>{ g.fillStyle='#5a3f8a'; g.fillRect(0,0,w,h); [['#e05a8a',14,18,13],['#f29a4a',44,40,16],['#4db8a8',48,12,9],['#f2cf4e',18,48,8]].forEach(([c,x,y,r])=>{ for(let k=r;k>2;k-=4){ g.fillStyle=k%8<4?c:'#fff0d0'; g.beginPath(); g.arc(x,y,k,0,TAU); g.fill(); } }); },0x5a3f8a);
  // Fenster mit Regen und Stadt am Abend
  const rain=liveCanvas(64,64,(g,w,h,s)=>{ const gr=g.createLinearGradient(0,0,0,h); gr.addColorStop(0,'#2a3468'); gr.addColorStop(1,'#d9808a'); g.fillStyle=gr; g.fillRect(0,0,w,h); g.fillStyle='#1a1a38'; [[0,44,12],[12,36,10],[22,48,14],[36,30,9],[45,42,19]].forEach(([x,y,ww])=>g.fillRect(x,y,ww,h-y)); g.fillStyle='#ffd86b'; [[3,48],[15,40],[17,52],[39,34],[39,44],[50,48],[57,52]].forEach(([x,y])=>g.fillRect(x,y,3,3)); g.fillStyle='rgba(200,225,255,.6)'; for(let i=0;i<26;i++){ const x=(i*37+s*14)%w, y=(i*23+s*(90+i%5*14))%h; g.fillRect(x,y,1,4); } });
  const window_=(wall,x,y,z,ry,w)=>{ const g=new T.Group(); g.position.set(x,y,z); g.rotation.y=ry; wall.add(g); bx(g,w+0.4,2.8,0.1,0xfff7ea,0,0,0,{out:0.03,cast:false}); const p=new T.Mesh(new T.PlaneGeometry(w,2.4),new T.MeshBasicMaterial({map:rain.t})); p.position.z=0.06; g.add(p); bx(g,0.08,2.4,0.05,0xfff7ea,0,0,0.09,{out:0,cast:false}); bx(g,w,0.08,0.05,0xfff7ea,0,0.1,0.09,{out:0,cast:false}); [-1,1].forEach(a=>bx(g,0.55,3.3,0.16,0x8a3a6a,a*(w/2+0.35),-0.15,0.16,{cast:false})); const u=ry?z:x; wallBlocks.push({g:wall,u0:u-w/2-0.65,u1:u+w/2+0.65,y0:y-1.8,y1:y+1.55}); };
  window_(L,-W+0.06,3.6,3.0,RX,3.0); window_(B,5.3,3.7,-D+0.06,0,1.9);
  amb.windows.push(rain);
  // Fernsehecke mit Röhrenfernseher
  drawers(unit('tvboard','TV-Schrank',1.7,-6.8,'S',4.2,1.4),{h:1.2,color:0x8c6238,front:0xc99a63,topColor:0x6a4a30,rows:1,cols:3});
  const tv=liveCanvas(48,36,(g,w,h,s)=>{ if(!amb||!amb.tvOn){ g.fillStyle='#1a2028'; g.fillRect(0,0,w,h); g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(5,4,10,3); return; } if(s%6<0.25){ for(let x=0;x<w;x+=3)for(let y=0;y<h;y+=3){ const v=Math.random()*255|0; g.fillStyle='rgb('+v+','+v+','+v+')'; g.fillRect(x,y,3,3); } return; } g.fillStyle='#7ac8f8'; g.fillRect(0,0,w,h); g.fillStyle='#58b368'; g.fillRect(0,24,w,12); g.fillStyle='#fff0a0'; g.beginPath(); g.arc(38,9,5,0,TAU); g.fill(); const x=(s*11)%60-6; g.fillStyle='#e0526a'; g.fillRect(x,18,9,7); g.fillStyle='#f6d2b4'; g.fillRect(x+2,13,5,5); });
  { const set=new T.Group(); set.userData.tap='tv'; set.position.set(1.7,1.2,-6.85); world.add(set); bx(set,2.1,1.7,0.9,0xb8bcc8,0,0.95,0); bx(set,1.6,1.3,0.5,0x9a9eaa,0,0.95,-0.6); bx(set,2.3,0.14,1.0,0x8a8e9a,0,0.07,0); const scr=new T.Mesh(new T.PlaneGeometry(1.7,1.26),new T.MeshBasicMaterial({map:tv.t})); scr.position.set(0,1.02,0.47); set.add(scr); [0.6,0.8].forEach(x=>sp(set,0.05,0x30343f,x,0.24,0.46,{out:0}));
    const U={f:{id:'tv',name:'Fernseher',g:set,facing:new T.Vector2(0,1),rect:{x0:0.6,x1:2.8,z0:-7.3,z1:-6.4},shake:null,shakeOff:{x:0,z:0},hang:false}}; furns.push(U.f); }
  { const U=furns.find(f=>f.id==='tvboard'); const side=(x0,x1)=>surfs.push({id:'tvboard_'+surfs.length,furn:U,tag:'ablage',kind:'furn',y:1.2,clear:99,cont:null,slots:false,x0,x1,z0:-7.4,z1:-6.2}); side(-0.35,0.55); side(2.85,3.75); }
  amb.windows.push(tv);
  cabinet(unit('schrankwand','Schrankwand',-1.95,-6.9,'S',2.7,1.15),{y1:4.8,color:0x8c6238,inner:0x6a4a30,door:0xc99a63,shelves:[0.14,1.7,3.25],tag:'regal'});
  // PC-Ecke mit beigem Röhrenmonitor
  { const U=unit('pctisch','PC-Tisch',8.7,-6.8,'S',2.8,1.35), l=U.l; bx(l,2.8,0.12,1.35,0xc99a63,0,1.54,0); [-1.28,1.28].forEach(x=>bx(l,0.14,1.5,1.2,0x8c6238,x,0.75,0)); bx(l,1.15,1.0,0.8,0xd9d2bc,-0.45,2.22,-0.15); bx(l,0.85,0.68,0.03,0x2a6ab0,-0.45,2.26,0.27,{out:0.02,m:{emissive:0x1a4a80,emissiveIntensity:0.7}}); bx(l,0.5,0.14,0.4,0xc8c0aa,-0.45,1.66,0); bx(l,1.0,0.07,0.36,0xd9d2bc,-0.45,1.64,0.42); bx(l,0.5,1.1,0.8,0xd9d2bc,0.85,0.56,0.1); surf(U,1.6,0.3,1.3,-0.55,0.6,99,'tisch'); }
  drawers(unit('kommode','Kommode',-7.1,CZ+0.7,'S',3.8,1.3),{h:1.7,color:0x8c6238,front:0xc99a63,topColor:0x6a4a30,rows:2,cols:2,top:'ablage'});
  // Pendeluhr an der Innenwand
  { const g=new T.Group(); g.position.set(CX+0.12,4.6,-2.75); g.rotation.y=RX; g.userData.tap='uhr'; L2.add(g); bx(g,0.95,1.5,0.18,0x6a4a30,0,0,0); cy(g,0.33,0.33,0.04,0xfff7ea,0,0.35,0.11,{r:[RX,0,0]},24); stick(g,[0,0.35,0.15],[0,0.57,0.15],0.02,0x22222c); stick(g,[0,0.35,0.15],[0.15,0.35,0.15],0.02,0x22222c); const p=new T.Group(); p.position.set(0,0,0.13); g.add(p); stick(p,[0,0,0],[0,-0.55,0],0.02,0xd9a84a); sp(p,0.12,0xf2c14e,0,-0.58,0,{s:[1,1,0.3]}); amb.pendel=p; wallBlocks.push({g:L2,u0:-3.3,u1:-2.2,y0:3.7,y1:5.4}); }
  // Lichterkette
  { const g=new T.Group(); g.userData.tap='licht'; B.add(g); amb.bulbs=[]; for(let i=0;i<22;i++){ const x=-3.0+i*0.6, y=5.85-Math.abs(Math.sin(i*0.8))*0.28, c=[0xff6a8a,0xffd23f,0x6fe0a0,0x6ac8ff][i%4]; const b=sp(g,0.09,c,x,y,-D+0.14,{out:0.02,cast:false,m:{emissive:c,emissiveIntensity:0.9}}); amb.bulbs.push(b); if(i) stick(g,[x-0.6,5.85-Math.abs(Math.sin((i-1)*0.8))*0.28+0.08,-D+0.08],[x,y+0.08,-D+0.08],0.012,0x30343f); } wallBlocks.push({g:B,u0:-3.2,u1:10.2,y0:5.4,y1:6.5}); }
  buildBox(-7.5,4.2);
  restorePlaced(WOHN);
}

/* ===== Thronsaal: lang, düster und mächtig, draußen tobt ein Gewitter ===== */
function buildThronsaal(){
  ROOM={x0:-6,x1:6,z0:-13,z1:13,h:8}; flames.length=0; torches.length=0; room={};
  amb={next:6,flash:0,crackle:0,wind:0,gong:0,windows:[],cloth:[],columns:[],t:0};
  const W=buildShell({floorRep:[3,6.5],slab:0x1e1a2a,wallBase:0x3e3850,trim:0x2a2636,
    floor(g){ g.fillStyle='#2a2634'; g.fillRect(0,0,64,64); for(let i=0;i<2;i++)for(let j=0;j<2;j++){ g.fillStyle=(i+j)%2?'#4a4458':'#3a3448'; g.fillRect(i*32+1,j*32+1,30,30); g.fillStyle='rgba(255,255,255,.07)'; g.fillRect(i*32+3,j*32+3,12,2); } },
    wall:stoneWall('#2e2a3c','#4e4862','#46405a')});
  noRug();
  // Buntglasfenster mit Gewitter
  const storm=liveCanvas(32,64,(g,w,h)=>{ const lit=amb&&amb.flash>0; g.fillStyle='#14101f'; g.fillRect(0,0,w,h); const c=lit?['#e8f0ff','#cfe0ff','#f4f8ff']:['#6a1a3a','#24427a','#7a5a1a','#1f5a4a']; for(let y=0;y<8;y++)for(let x=0;x<4;x++){ g.fillStyle=c[(x*3+y*5)%c.length]; g.fillRect(x*8+1,y*8+1,6,6); } g.fillStyle=lit?'#fff':'#d9a84a'; g.beginPath(); g.arc(16,20,6,0,TAU); g.fill(); });
  amb.windows.push(storm);
  const glassWindow=(wall,x,z,ry)=>{ const g=new T.Group(); g.position.set(x,5.6,z); g.rotation.y=ry; wall.add(g); bx(g,1.9,3.2,0.14,0x6e6880,0,0,0,{cast:false}); cy(g,0.95,0.95,0.14,0x6e6880,0,1.6,0,{r:[RX,0,0],cast:false},20); const m=new T.MeshBasicMaterial({map:storm.t}); const a=new T.Mesh(new T.PlaneGeometry(1.5,3.0),m); a.position.z=0.08; g.add(a); const b=new T.Mesh(new T.CircleGeometry(0.75,18,0,Math.PI),m); b.position.set(0,1.5,0.08); g.add(b); bx(g,0.07,3.6,0.04,0x22202c,0,0.3,0.1,{out:0,cast:false}); wallBlocks.push({g:wall,u0:z-1.05,u1:z+1.05,y0:3.8,y1:8}); };
  const ray_=new T.MeshBasicMaterial({color:0x8a9aff,transparent:true,opacity:0.07,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
  for(const z of [-5,2.5,9]){ glassWindow(W.L,-5.94,z,RX); glassWindow(W.R,5.94,z,-RX);
    const p=new T.Mesh(new T.PlaneGeometry(6.4,1.5),ray_); p.position.set(-3.4,3.0,z); p.rotation.set(0,0,-0.82); p.raycast=()=>{}; W.L.add(p); }
  amb.ray=ray_;
  // Staub im Licht
  { const geo=new T.BufferGeometry(), pos=[]; for(let i=0;i<120;i++) pos.push(rnd(-5.5,0),rnd(0.5,5.5),rnd(-11,11)); geo.setAttribute('position',new T.Float32BufferAttribute(pos,3)); const pts=new T.Points(geo,new T.PointsMaterial({color:0xd8d8ff,size:2,sizeAttenuation:false,transparent:true,opacity:0.55})); pts.raycast=()=>{}; world.add(pts); amb.dust=pts; }
  // Säulen an den Wänden; auf der Kameraseite nur Stümpfe
  for(const x of [-5.45,5.45]) for(const z of [-8.4,-1.25,5.75,11.9]){
    const low=new T.Group(), high=new T.Group(); low.position.set(x,0,z); high.position.set(x,0,z); world.add(low,high);
    bx(low,1.25,0.4,1.25,0x46425a,0,0.2,0); cy(low,0.45,0.52,1.6,0x6e6880,0,1.2,0,{},10); cy(high,0.4,0.45,5.6,0x6e6880,0,4.8,0,{},10); bx(high,1.2,0.4,1.2,0x46425a,0,7.8,0); add(high,new T.TorusGeometry(0.46,0.07,6,14),0xd9a84a,0,2.1,0,{r:[RX,0,0],out:0});
    blocked.push({x0:x-0.62,x1:x+0.62,z0:z-0.62,z1:z+0.62}); amb.columns.push({g:high,side:Math.sign(x)}); wallBlocks.push({g:x<0?W.L:W.R,u0:z-0.65,u1:z+0.65,y0:0,y1:8});
    if(x<0&&z<8) torch(W.L,-6+1.05,3.4,z,RX);
  }
  torch(W.B,-4.6,4.0,-13,0); torch(W.B,4.6,4.0,-13,0);
  // Große wehende Banner hinter dem Thron
  for(const x of [-2.6,2.6]){ const geo=new T.PlaneGeometry(1.5,4.6,6,12); const tex=ctex(32,96,(g,w,h)=>{ g.fillStyle='#6a1220'; g.fillRect(0,0,w,h); g.fillStyle='#d9a84a'; g.fillRect(2,0,2,h); g.fillRect(w-4,0,2,h); g.beginPath(); g.moveTo(16,26); g.lineTo(26,42); g.lineTo(16,66); g.lineTo(6,42); g.fill(); g.fillStyle='#22101a'; g.beginPath(); g.arc(16,43,4,0,TAU); g.fill(); },1,1);
    const m=new T.Mesh(geo,new T.MeshStandardMaterial({map:tex,roughness:1,side:T.DoubleSide})); m.position.set(x,4.9,-12.85); W.B.add(m); cy(W.B,0.07,0.07,1.9,0xd9a84a,x,7.25,-12.82,{r:[0,0,RX]}); amb.cloth.push({m,p:x}); wallBlocks.push({g:W.B,u0:x-0.95,u1:x+0.95,y0:2.4,y1:8}); }
  // Thronpodest mit zwei Thronen
  { const U=unit('thron','Thron',0,-10.9,'S',6.6,4.0), l=U.l;
    bx(l,6.6,0.4,4.0,0x3a3448,0,0.2,0); bx(l,5.2,0.4,2.8,0x46425a,0,0.6,-0.4); bx(l,3.6,0.4,1.7,0x56506a,0,1.0,-0.8);
    [-0.85,0.85].forEach((x,i)=>{ const k=i?0.88:1; bx(l,1.1,0.7,1.0,0xd9a84a,x,1.55,-0.95); bx(l,0.9,0.16,0.8,0x6a1220,x,1.98,-0.9); bx(l,1.15,3.1*k,0.22,0x2a2230,x,2.6,-1.5); bx(l,0.75,2.1*k,0.06,0x6a1220,x,2.5,-1.36,{out:0.02}); [-0.5,0.5].forEach(a=>{ cy(l,0.001,0.12,0.6,0xd9a84a,x+a,2.6+1.55*k,-1.5); bx(l,0.16,0.5,0.85,0xd9a84a,x+a,2.1,-0.9); }); sp(l,0.17,0x8a1f2a,x,2.6+1.62*k,-1.45); });
    surf(U,0.8,-2.5,2.5,0.15,0.95,99,'ablage'); }
  // Wandnischen an der linken Wand
  for(const z of [-5]){ const U=unit('nische'+(z<0?1:2),'Wandnische',-5.55,z,'E',2.9,0.9), l=U.l;
    bx(l,2.9,3.4,0.1,0x1e1a2a,0,1.75,-0.4,{out:0.02}); [-1.38,1.38].forEach(x=>bx(l,0.22,3.4,0.9,0x6e6880,x,1.7,0)); bx(l,3.0,0.3,0.95,0x6e6880,0,3.5,0); [1.0,2.3].forEach(y=>bx(l,2.9,0.14,0.9,0x8a84a4,0,y-0.07,0)); bx(l,2.9,0.3,0.9,0x56506a,0,0.15,0);
    [0.3,1.0,2.3].forEach((y,i)=>surf(U,y,-1.25,1.25,-0.34,0.4,[0.55,1.15,1.0][i],'regal').slots=true); }
  // Gong
  { const g=new T.Group(); g.position.set(4.6,0,-11.6); g.userData.tap='gong'; world.add(g); [-0.95,0.95].forEach(x=>bx(g,0.18,2.9,0.18,0x3a2416,x,1.45,0)); bx(g,2.2,0.2,0.2,0x3a2416,0,2.95,0); const disc=new T.Group(); disc.position.set(0,2.85,0); g.add(disc); cy(disc,0.8,0.8,0.14,0xc0843a,0,-1.1,0,{r:[RX,0,0]},28); sp(disc,0.26,0xd9a84a,0,-1.1,0.08,{s:[1,1,0.4]}); [-0.4,0.4].forEach(x=>stick(disc,[x,0,0],[x,-0.45,0],0.015,0x22222c)); amb.disc=disc; blocked.push({x0:3.5,x1:5.7,z0:-12.1,z1:-11.1}); }
  // Teppichrolle vor dem Podest
  { const R=unit('laeufer','Teppich',0,-8.4,'S',3.0,0.1,true); R.f.hang=false; const g=new T.Group(); g.userData.act='laeufer'; R.l.add(g); const roll=new T.Group(); g.add(roll); cy(roll,0.4,0.4,2.8,0x6a1220,0,0.4,0,{r:[0,0,RX]},18); [-1.25,1.25].forEach(x=>add(roll,new T.TorusGeometry(0.41,0.05,6,20),0xd9a84a,x,0.4,0,{r:[0,RX,0],out:0})); const strip=new T.Group(); R.l.add(strip); bx(strip,2.7,0.03,1,0x6a1220,0,0.02,0.5,{out:0,cast:false}); [-1.15,1.15].forEach(x=>bx(strip,0.14,0.034,1,0xd9a84a,x,0.022,0.5,{out:0,cast:false})); strip.visible=false;
    room={u:0,target:0,roll,strip,set(v){ this.u=this.target=v; }}; }
  buildBox(-1.6,11.8);
  restorePlaced(THRON);
}
BUILDERS[WOHN]=buildWohnzimmer; BUILDERS[THRON]=buildThronsaal;

/* ---------- Licht ---------- */
const _applyNight=applyNight;
applyNight=function(){
  _applyNight();
  if(levelIdx===THRON){ hemi.intensity=S.night?0.3:0.5; hemi.color.set(0x9c94cc); sun.intensity=S.night?0.18:0.42; sun.color.set(0xc4ccff); }
  else if(levelIdx===WOHN&&!S.night){ hemi.intensity=0.68; hemi.color.set(0xffe4d0); sun.intensity=0.6; sun.color.set(0xffd2a8); }
};
const _updateGlows=updateGlows;
updateGlows=function(){
  _updateGlows();
  if(!MUSTER.includes(levelIdx)) return;
  const src=[];
  if(levelIdx===THRON){ for(const r of placed) if(r.k==='m_feuer') src.push([r.x,2.6,r.z,0xff8a3c,1.5]); for(const t of torches) if(t.wall.visible) src.push([t.x,t.y,t.z,0xff9a4a,1.0]); }
  else { for(const r of placed) if(r.k==='m_stehlampe') src.push([r.x,3.0,r.z,0xffd28a,0.9]); if(amb.lights) for(const x of [-1,3.5,8]) src.push([x,5.3,-6.6,0xffb0c0,0.45]); if(amb.tvOn) src.push([1.7,2.3,-5.8,0x8ac8ff,0.8]); for(const i of items) if(i.type==='lavalampe'&&isOn(i)&&!isShut(i)) src.push([i.x,i.y+0.6,i.z,0xd060e0,0.6]); }
  let i=glows.findIndex(g=>g.intensity===0); if(i<0) return;
  for(const q of src){ if(i>=glows.length) break; const l=glows[i++]; l.position.set(q[0],q[1],q[2]); l.color.setHex(q[3]); l.intensity=q[4]*(1+0.07*Math.sin(time*9+i*2)); }
};

/* ---------- Bewegung und Raumklang ---------- */
function ambience(dt){
  if(!amb) return; amb.t+=dt;
  amb.frame=(amb.frame||0)+dt; const redraw=amb.frame>0.09; if(redraw){ amb.frame=0; for(const w of amb.windows) w.draw(amb.t); }
  if(levelIdx===WOHN){
    if(amb.pendel) amb.pendel.rotation.z=Math.sin(amb.t*3.1)*0.3;
    // in der Nahansicht darf die Innenwand den Schrank nicht verdecken
    { const f=HSM_NAH.focus; if(f&&f.to.z<amb.cz-0.5&&f.to.x>-3.5){ amb.notch.visible=false; for(const i of items) if(i.baseSurf&&i.baseSurf.kind==='wall'&&walls[i.baseSurf.i].g===amb.notch) i.group.visible=false; } }
    amb.bulbs.forEach((b,i)=>{ b.material.emissiveIntensity=amb.lights?0.65+0.45*Math.max(0,Math.sin(amb.t*2.4+i*0.9)):0.04; });
    amb.next-=dt; amb.tick-=dt;
    if(!quiet()){ if(amb.next<=0){ amb.next=0.55; noise(0.75,0.035,'bandpass',1700+rnd(-300,300)); if(Math.random()<0.3) tone('sine',rnd(1500,2600),null,0.03,0.025); }
      if(amb.tick<=0){ amb.tick=1.02; tone('square',amb.odd?1150:900,null,0.015,0.018); amb.odd=!amb.odd; } }
  } else if(levelIdx===THRON){
    // Teppich rollt durch den ganzen Saal
    const len=7.2*room.u*2.4; room.strip.scale.z=Math.max(0.01,len); room.roll.position.z=len;
    for(const c of amb.cloth){ const a=c.m.geometry.attributes.position; for(let i=0;i<a.count;i++){ const y=a.getY(i), k=(2.3-y)/4.6; a.setZ(i,Math.sin(amb.t*1.7+y*1.8+a.getX(i)*2+c.p)*0.13*k); } a.needsUpdate=true; c.m.geometry.computeVertexNormals(); }
    for(const c of amb.columns) c.g.visible=c.side*Math.cos(az)<0.1;
    { const a=amb.dust.geometry.attributes.position; for(let i=0;i<a.count;i++){ let y=a.getY(i)-dt*0.12; if(y<0.4) y=5.6; a.setY(i,y); a.setX(i,a.getX(i)+Math.sin(amb.t*0.6+i)*dt*0.08); } a.needsUpdate=true; }
    amb.gong=Math.max(0,amb.gong-dt); amb.disc.rotation.x=Math.sin(amb.t*22)*0.09*amb.gong;
    amb.next-=dt; amb.flash-=dt;
    if(amb.next<=0){ amb.next=rnd(9,18); amb.flash=0.35; if(!quiet()){ noise(2.2,0.45,'lowpass',160,0.6); tone('sine',55,35,1.8,0.3,0.7); } }
    amb.ray.opacity=amb.flash>0?0.28:0.07;
    if(amb.flash>0){ hemi.intensity=1.15; amb.lit=true; } else if(amb.lit){ amb.lit=false; applyNight(); }
    amb.crackle-=dt; amb.wind-=dt;
    if(!quiet()){ if(amb.crackle<=0){ amb.crackle=rnd(0.05,0.35); noise(0.025,rnd(0.03,0.11),'highpass',rnd(1800,4500)); } if(amb.wind<=0){ amb.wind=2.4; noise(3.0,0.05,'bandpass',rnd(250,420)); } }
  }
}
const _updateFurn=updateFurn;
updateFurn=function(dt){ _updateFurn(dt); if(MUSTER.includes(levelIdx)) ambience(dt); };

/* ---------- Speichern und Laden ---------- */
const _saveGame=saveGame;
saveGame=function(){
  if(!loaded) return;
  _saveGame();
  if(MUSTER.includes(levelIdx)){ S.levels[levelIdx].mobel=placed.map(r=>({k:r.k,id:r.id,x:r.x,z:r.z,face:r.face})); persist(); }
};
const _loadLevel=loadLevel;
loadLevel=function(n){
  pan=null; footMark.visible=false;
  const big=MUSTER.includes(n); HOME.set(0,big?2.1:1.5,0); zoomT=zoom=1;
  Object.assign(sun.shadow.camera,{left:big?-18:-14,right:big?18:14,top:big?18:14,bottom:big?-18:-14}); sun.shadow.camera.updateProjectionMatrix();
  _loadLevel(n);
  TARGET.copy(HOME); fitView(); setCam();
  if(big){ // Möbel landen immer in der Möbel-Kiste
    queue=queue.map(k=>k.startsWith('m_')?k.split(':').slice(0,2).join(':'):k); applyNight(); }
};

/* Die beiden umgebauten Räume fangen einmal neu an (alter Stand bleibt als Sicherung liegen) */
if(!S.muster){
  if(S.levels[WOHN]||S.levels[THRON]) localStorage.setItem('hsm-save-1-vor-0.22',JSON.stringify(S));
  delete S.levels[WOHN]; delete S.levels[THRON]; S.muster=1; persist();
}
window.HSM_MUSTER={MOBEL,canPlace,commit,footprint,get placed(){ return placed; },get amb(){ return amb; },tap};
})();
