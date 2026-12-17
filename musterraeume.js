'use strict';
/* =========================================================
   Wohnzimmer (2000er) und Thronsaal (Burg)
   ========================================================= */
(()=>{
const {register,mobel,kasten,it,col,legs,liveCanvas,quiet,at}=KIT;
const WOHN=2, THRON=CH2+2, RX=Math.PI/2;
let amb=null;
/* Wohnzimmer, Anfang der 2000er */
mobel('m_sofa','Cordsofa',5.0,2.2,1.9,g=>{ const c=0x8a9a4a,c2=0x9cae58;
  bx(g,5,0.55,2.2,c,0,0.4,0); bx(g,5,1.25,0.55,c,0,1.25,-0.82); [-2.28,2.28].forEach(x=>{ bx(g,0.44,0.75,2.2,c,x,0.98,0); cy(g,0.24,0.24,2.2,c2,x,1.36,0,{r:[RX,0,0]}); });
  [-1.36,0,1.36].forEach(x=>bx(g,1.32,0.26,1.55,c2,x,0.8,0.27)); legs(g,5,2.2,0.14,0x3a2416,0.18); },
  [[0.93,-1.6,1.6,-0.35,0.9]],[0x8a9a4a,0x9cae58],[[0x6a5a9a,0x8270b4],[0xc0553a,0xd56c50]]);
mobel('m_sessel','Aufblas-Sessel',2.0,1.9,1.7,g=>{ const c=0x4db8f0, m={transparent:true,opacity:0.82,roughness:0.25};
  cy(g,0.9,0.9,0.55,c,0,0.3,0,{m},20); add(g,new T.TorusGeometry(0.72,0.3,10,22,Math.PI),c,0,0.85,-0.15,{r:[-RX,0,0],m}); [-0.72,0.72].forEach(x=>sp(g,0.34,c,x,0.82,0.1,{m})); sp(g,0.6,c,0,0.95,-0.62,{s:[1.2,1.05,0.55],m}); },
  [[0.6,-0.45,0.45,-0.1,0.7]],[0x4db8f0],[[0xf07ab0],[0x8fe06a]]);
mobel('m_sitzsack','Sitzsack',1.7,1.7,1.3,g=>{ sp(g,0.85,0xe05a8a,0,0.48,0,{s:[1,0.62,1]}); sp(g,0.62,0xe05a8a,0,0.82,-0.28,{s:[1,0.85,0.7]}); sp(g,0.45,0xf07aa8,0,0.9,0.22,{s:[1.1,0.22,1],out:0}); },
  [[1.02,-0.4,0.4,-0.05,0.55]],[0xe05a8a,0xf07aa8],[[0x4db8a8,0x6fd0c0],[0xf29a4a,0xf6b066]]);
mobel('m_couchtisch','Glastisch',2.8,1.6,1.1,g=>{ bx(g,2.8,0.08,1.6,0xbfe8f4,0,1.06,0,{m:{transparent:true,opacity:0.6,roughness:0.1}}); bx(g,2.5,0.08,1.3,0x9aa4b4,0,0.38,0);
  [[-1.28,-0.68],[1.28,-0.68],[-1.28,0.68],[1.28,0.68]].forEach(([x,z])=>cy(g,0.07,0.07,1.05,0xd8dee8,x,0.52,z)); },
  [[1.1,-1.3,1.3,-0.7,0.7],[0.42,-1.15,1.15,-0.55,0.55,0.58]],[0xbfe8f4,0xd8dee8],[[0xf2c2d8,0xc0713a],[0xc8e8b0,0x3a3446]]);
mobel('m_cdturm','CD-Turm',1.1,0.9,3.7,g=>{ [-0.48,0.48].forEach(x=>[-0.36,0.36].forEach(z=>cy(g,0.04,0.04,3.7,0xd8dee8,x,1.85,z))); [0.3,1.15,2.0,2.85].forEach(y=>bx(g,1.1,0.08,0.9,0x30343f,0,y-0.04,0)); sp(g,0.1,0x4d8fe0,0,3.72,0); },
  [0.3,1.15,2.0,2.85].map((y,i)=>[y,-0.45,0.45,-0.35,0.4,i<3?0.75:99,true]),[0xd8dee8,0x30343f],[[0x3a3446,0xe05a8a],[0xc99a63,0x8c6238]]);
mobel('m_wuerfel','Würfelregal',3.1,0.95,3.2,g=>{ bx(g,3.1,3.0,0.06,0xf4ece0,0,1.55,-0.44);
  [-1.5,-0.5,0.5,1.5].forEach(x=>bx(g,0.1,3.1,0.95,0xfff7ea,x,1.55,0)); [0.15,1.15,2.15,3.15].forEach(y=>bx(g,3.1,0.1,0.95,0xfff7ea,0,y-0.05,0));
  [[-1,0.65,0xf29a4a],[1,1.65,0x4db8a8],[0,2.65,0xe05a8a]].forEach(([x,y,c])=>bx(g,0.86,0.86,0.03,c,x,y,-0.39,{out:0})); },
  [].concat(...[0.15,1.15,2.15].map(y=>[-1,0,1].map(x=>[y,x-0.42,x+0.42,-0.36,0.44,0.86,true]))).concat([[3.15,-1.45,1.45,-0.38,0.42,99,true]]),[0xfff7ea,0xf4ece0,0xf29a4a,0x4db8a8,0xe05a8a],[[0x8c6238,0x6a4a30,0xf2cf4e,0xd9785a,0x8a9a4a],[0x3a3446,0x2a2634,0x4d8fe0,0xe0526a,0x8fce5a]]);
mobel('m_beistell','Nierentisch',1.5,1.2,1.2,g=>{ cy(g,0.7,0.7,0.12,0xf29a4a,0,1.14,0,{s:[1.05,1,0.82]},22); [[0,0.35],[-0.4,-0.25],[0.4,-0.25]].forEach(([x,z])=>stick(g,[x*1.3,0,z*1.3],[x*0.5,1.1,z*0.5],0.05,0x3a2416)); },
  [[1.2,-0.62,0.62,-0.45,0.45]],[0xf29a4a],[[0x4db8a8],[0x8a63c9]]);
mobel('m_korb','Korbtruhe',2.0,1.2,0.8,g=>{ bx(g,2,0.6,1.2,0xb98650,0,0.3,0); for(let i=0;i<4;i++) bx(g,2.04,0.05,1.24,0x8c6238,0,0.08+i*0.15,0,{out:0}); bx(g,2.1,0.12,1.3,0xd9ac72,0,0.66,0); },
  [[0.72,-0.9,0.9,-0.5,0.5]],[0xb98650,0x8c6238,0xd9ac72],[[0xf4ece0,0xc8bca8,0xfff7ea],[0x8a63c9,0x6a48a8,0xa884e0]]);
mobel('m_stehlampe','Bogenlampe',1.0,1.0,3.6,g=>{ cy(g,0.42,0.46,0.1,0x30343f,0,0.05,0); cy(g,0.05,0.05,2.6,0xd8dee8,0,1.35,0); add(g,new T.TorusGeometry(0.55,0.05,6,16,Math.PI/2),0xd8dee8,0.55,2.65,0,{r:[0,Math.PI,-Math.PI/2],out:0});
  cy(g,0.2,0.42,0.5,0xfff0c0,0.5,2.95,0,{m:{emissive:0xffc860,emissiveIntensity:0.7}}); },[],[0xfff0c0,0xd8dee8],[[0xffc2d8,0x3a3446],[0xc8f0e0,0xd9a84a]]);
mobel('m_palme','Zimmerpalme',1.2,1.2,2.8,g=>{ cy(g,0.4,0.3,0.6,0x4db8a8,0,0.3,0); cy(g,0.07,0.1,1.5,0x8c6238,0,1.3,0); for(let i=0;i<7;i++){ const a=i/7*TAU; sp(g,0.5,i%2?0x3f9a57:0x58b368,Math.cos(a)*0.45,2.1+(i%2)*0.18,Math.sin(a)*0.45,{s:[1.2,0.12,0.42],r:[0,-a,-0.45],out:0.02}); } },[],[0x4db8a8,0x58b368,0x3f9a57],[[0xe0526a,0x8fce5a,0x6aa83a],[0xf4ece0,0x3fa08a,0x2f7a6a]]);
mobel('m_esstisch','Esstisch mit Stühlen',3.4,2.9,2.1,(g,i)=>{ const top=i===1?0xfff7ea:0xc99a63, leg=i===1?0xd8dee8:0x8c6238, seat=[0xe05a8a,0x4db8a8,0xf29a4a][i];
  bx(g,2.6,0.12,1.5,top,0,1.3,0); if(i===2) cy(g,0.2,0.3,1.24,leg,0,0.62,0); else [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>bx(g,0.12,1.24,0.12,leg,a*1.15,0.62,b*0.6,{out:0.03}));
  [[-0.65,1],[0.65,1],[-0.65,-1],[0.65,-1]].forEach(([x,k])=>{ const z=k*1.15; bx(g,0.8,0.1,0.75,seat,x,0.85,z); bx(g,0.8,0.9,0.1,leg,x,1.35,z+k*0.33); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>bx(g,0.07,0.8,0.07,leg,x+a*0.33,0.4,z+b*0.3,{out:0.02})); }); },
  [[1.36,-1.2,1.2,-0.66,0.66]],[0xc99a63],[[0xfff7ea],[0x8c6238]]);
mobel('m_buecherregal','Bücherregal',2.8,0.95,4.2,(g,i)=>{ const c=0xb98650, d=0x8c6238;
  bx(g,2.8,4.1,0.08,d,0,2.05,-0.44); [-1.35,1.35].forEach(x=>bx(g,0.1,4.2,0.95,c,x,2.1,0)); [0.12,1.12,2.12,3.12,4.12].forEach(y=>bx(g,2.8,0.1,0.95,c,0,y-0.05,0));
  if(i===1) bx(g,2.9,0.16,1.0,d,0,4.25,0); if(i===2) [-0.45,0.45].forEach(x=>bx(g,0.06,4.0,0.9,c,x,2.05,0)); },
  [0.12,1.12,2.12,3.12].map((y,k)=>[y,-1.25,1.25,-0.36,0.42,k<3?0.88:99,true]),[0xb98650,0x8c6238],[[0xfff7ea,0xe8e0d0],[0x3a3446,0x2a2634]]);
kasten('m_sideboard','Sideboard',3.4,1.1,1.5,(U,i)=>{
  drawers(U,{h:1.3,color:i===2?0x3a3446:0xfff7ea,front:[0xd8323c,0x4db8a8,0xd9a84a][i],topColor:i===2?0x2a2634:0xe8e0d0,rows:1,cols:3,top:'ablage'});
  [-1.5,1.5].forEach(x=>[-0.4,0.4].forEach(z=>cy(U.l,0.05,0.04,0.2,0x30343f,x,-0.02,z)));
});
mobel('m_hifi','Stereoanlage',2.6,1.0,1.9,(g,i)=>{ const c=i===1?0x30343f:0xc8cdd8, sp_=i===2?0x6a4a30:0x30343f;
  bx(g,1.2,0.06,0.9,0x30343f,0,0.2,0); [0.5,0.9,1.3].forEach((y,k)=>{ bx(g,1.1,0.34,0.8,c,0,y,0); bx(g,0.5,0.1,0.02,k===1?0x4dc8f0:0x22222c,-0.15,y+0.03,0.41,{out:0,m:k===1?{emissive:0x2a8ac0,emissiveIntensity:0.7}:{}}); cy(g,0.08,0.08,0.03,0x8d96a8,0.35,y,0.41,{r:[RX,0,0],out:0}); });
  [-0.95,0.95].forEach(x=>{ bx(g,0.6,1.8,0.7,sp_,x,0.9,0); [0.55,1.15].forEach((y,k)=>cy(g,k?0.14:0.22,k?0.14:0.22,0.03,0x14101f,x,y,0.36,{r:[RX,0,0],out:0})); }); },
  [[1.48,-0.5,0.5,-0.36,0.36]],[0xc8cdd8,0x30343f],[[0x30343f,0x22222c],[0xc0553a,0x30343f]]);
mobel('m_fernsehsessel','Fernsehsessel',1.8,2.0,1.9,(g,i)=>{ const c=0x8c5a3a, c2=0xa86a46;
  bx(g,1.5,0.6,1.3,c,0,0.45,-0.25); bx(g,1.5,1.3,0.35,c,0,1.2,-0.8,{r:[-0.12,0,0]}); [-0.68,0.68].forEach(x=>bx(g,0.3,0.55,1.3,c2,x,0.95,-0.25)); bx(g,1.3,0.25,0.6,c2,0,0.85,-0.1);
  bx(g,1.3,0.22,0.6,c,0,0.55,0.65,{r:[0.25,0,0]}); bx(g,1.2,0.12,1.2,0x3a2416,0,0.06,-0.2); },
  [[1.24,0.53,0.82,-0.8,0.3]],[0x8c5a3a,0xa86a46],[[0x3a3446,0x4a4458],[0x6a8a4a,0x7c9c58]]);
mobel('m_kamin','Elektrokamin',2.6,0.9,2.3,(g,i)=>{ const c=[0xfff7ea,0x8a8494,0xc0553a][i];
  bx(g,2.6,1.7,0.8,c,0,0.85,-0.05); bx(g,2.9,0.16,1.0,i===2?0x6a4a30:0xe8e0d0,0,1.78,0); bx(g,1.5,1.0,0.1,0x22222c,0,0.75,0.36,{out:0.02});
  [-0.35,0,0.35].forEach((x,k)=>flame(g,x,0.38,0.33,k===1?1.4:1)); bx(g,1.2,0.12,0.2,0x4a3020,0,0.3,0.3,{out:0}); },
  [[1.86,-1.35,1.35,-0.45,0.45]],[0xfff7ea],[[0x8a8494],[0xc0553a]]);
mobel('m_gummibaum','Gummibaum',1.3,1.3,3.4,(g,i)=>{ const pot=[0xfff7ea,0xe05a8a,0x30343f][i];
  cy(g,0.48,0.38,0.75,pot,0,0.38,0); cy(g,0.44,0.44,0.05,0x5a3b2a,0,0.74,0,{out:0}); cy(g,0.05,0.07,2.4,0x6a4a30,0,1.9,0);
  for(let k=0;k<11;k++){ const a=k*2.4, y=1.2+k*0.2; sp(g,0.3,k%2?0x2f6a3e:0x3f8a52,Math.cos(a)*0.32,y,Math.sin(a)*0.32,{s:[0.55,0.12,1],r:[0.3,-a,0.6]}); } },[],[0xfff7ea],[[0xe05a8a],[0x30343f]]);
/* Thronsaal */
mobel('m_tafel','Ratstafel',3.8,1.5,1.35,g=>{ bx(g,3.8,0.18,1.5,0x4a2e20,0,1.26,0); [-1.4,1.4].forEach(x=>{ bx(g,0.4,1.1,1.3,0x5a5668,x,0.6,0); bx(g,0.7,0.14,1.5,0x46425a,x,0.07,0); }); bx(g,2.6,0.14,0.14,0x3a3a46,0,0.6,0); bx(g,3.82,0.06,0.45,0x6a1a26,0,1.36,0,{out:0}); },
  [[1.39,-1.8,1.8,-0.65,0.65]],[0x4a2e20,0x6a1a26],[[0x2f2a30,0x24427a],[0x6a4a30,0x1f5a4a]]);
mobel('m_bank','Steinbank',3.0,1.0,0.8,g=>{ bx(g,3,0.22,1,0x6e6880,0,0.66,0); [-1.15,1.15].forEach(x=>{ bx(g,0.35,0.55,0.85,0x585270,x,0.28,0); sp(g,0.14,0x8a84a4,x,0.45,0.45); }); bx(g,2.6,0.05,0.7,0x6a1a26,0,0.79,0,{out:0.02}); },
  [[0.82,-1.0,1.0,-0.42,0.42]],[0x6a1a26,0x6e6880],[[0x24427a,0x8a8494],[0x1f5a4a,0x5a5668]]);
mobel('m_feuer','Feuerschale',1.2,1.2,2.2,g=>{ [0,TAU/3,TAU*2/3].forEach(a=>stick(g,[Math.cos(a)*0.55,0,Math.sin(a)*0.55],[Math.cos(a)*0.2,1.35,Math.sin(a)*0.2],0.05,0x2f2f3a)); cy(g,0.55,0.26,0.36,0x3a3a46,0,1.5,0,{},12); [-0.2,0,0.2].forEach((x,i)=>flame(g,x,1.62,(i-1)*0.08,i===1?1.5:1)); },[],[0x3a3a46,0x2f2f3a],[[0xc0843a,0x8a5a2a],[0x8d96a8,0x5a6070]]);
mobel('m_sockel','Trophäensockel',1.1,1.1,1.5,g=>{ bx(g,1.1,0.2,1.1,0x46425a,0,0.1,0); cy(g,0.32,0.4,1.0,0x8a84a4,0,0.7,0,{},8); bx(g,1.0,0.16,1.0,0x6e6880,0,1.28,0); bx(g,0.82,0.08,0.82,0x6a1a26,0,1.4,0,{out:0.02}); },
  [[1.45,-0.4,0.4,-0.4,0.4]],[0x8a84a4,0x6a1a26],[[0xd8d0c4,0x24427a],[0x5a5668,0x1f5a4a]]);
mobel('m_steinregal','Trophäenwand',3.2,1.0,3.5,g=>{ bx(g,3.2,3.4,0.1,0x46425a,0,1.7,-0.45); [-1.5,1.5].forEach(x=>{ bx(g,0.22,3.5,1,0x6e6880,x,1.75,0); sp(g,0.17,0xd9a84a,x,3.62,0); }); [0.3,1.4,2.5,3.5].forEach(y=>bx(g,3.2,0.14,1,0x8a84a4,0,y-0.07,0)); },
  [0.3,1.4,2.5].map((y,i)=>[y,-1.35,1.35,-0.38,0.44,0.95,true]),[0x8a84a4,0x6e6880,0x46425a],[[0x8c5a32,0x6a4128,0x4a2e1c],[0xd8d0c4,0xb8b0a4,0x6e6880]]);
mobel('m_schatztruhe','Offene Schatztruhe',2.4,1.4,1.5,g=>{ bx(g,2.4,0.7,1.4,0x5a3a20,0,0.35,0); [-0.85,0.85].forEach(x=>bx(g,0.18,0.74,1.44,0x3a3a46,x,0.37,0,{out:0.02})); bx(g,2.2,0.05,1.2,0xd9a84a,0,0.72,0,{out:0}); bx(g,2.4,0.9,0.14,0x5a3a20,0,1.12,-0.72,{r:[-0.28,0,0]}); [-0.85,0.85].forEach(x=>bx(g,0.18,0.9,0.18,0x3a3a46,x,1.12,-0.71,{r:[-0.28,0,0],out:0.02})); },
  [[0.76,-1.05,1.05,-0.52,0.56]],[0x5a3a20,0x3a3a46],[[0x6a1a26,0xd9a84a],[0x2f2a30,0x8d96a8]]);
mobel('m_ruestung','Rüstungsständer',1.2,1.0,2.9,g=>{ cy(g,0.45,0.55,0.16,0x46425a,0,0.08,0); [-0.2,0.2].forEach(x=>cy(g,0.13,0.11,1.1,0x8d96a8,x,0.72,0)); cy(g,0.42,0.3,0.85,0xb8c2d0,0,1.7,0,{s:[1,1,0.7]}); [-0.5,0.5].forEach(x=>{ sp(g,0.22,0x8d96a8,x,2.0,0); cy(g,0.1,0.09,0.7,0x8d96a8,x*1.12,1.6,0); }); sp(g,0.26,0xb8c2d0,0,2.4,0); bx(g,0.3,0.05,0.06,0x14101f,0,2.4,0.24,{out:0}); sp(g,0.11,0x8a1f2a,0,2.72,-0.05,{s:[0.6,1,1.6]}); stick(g,[0.66,0.1,0.1],[0.66,2.9,0.1],0.035,0x6a4128); cy(g,0.001,0.09,0.3,0xd8dee8,0.66,3.0,0.1); },[],[0xb8c2d0,0x8d96a8,0x8a1f2a],[[0x4a4e60,0x34384a,0x24427a],[0xd9a84a,0xb0843a,0x2f6a3a]]);

// weitere eigene Möbel für den großen Thronsaal
mobel('m_fahnen','Fahnenständer',1.4,1.0,3.6,g=>{ bx(g,1.2,0.3,0.8,0x46425a,0,0.15,0); [-0.3,0.3].forEach((x,i)=>{ stick(g,[x,0.3,0],[x*1.6,3.5,0],0.05,0x4a2e20); sp(g,0.08,0xd9a84a,x*1.62,3.55,0);
  bx(g,0.62,1.3,0.04,i?0x24427a:0x8a1f2a,x*1.6+(i?0.32:-0.32),2.75,0.02,{r:[0,0,i?-0.08:0.08]}); bx(g,0.62,0.08,0.05,0xd9a84a,x*1.6+(i?0.32:-0.32),2.1,0.02,{out:0}); sp(g,0.13,0xd9a84a,x*1.6+(i?0.32:-0.32),2.8,0.05,{s:[1,1,0.3],out:0}); }); },[]);
mobel('m_podest','Spielmannspodest',3.0,2.4,1.9,g=>{ bx(g,3.0,0.5,2.0,0x5a3a20,0,0.25,-0.2); for(let k=0;k<6;k++) bx(g,3.02,0.02,0.05,0x4a2e20,0,0.5,-1.1+k*0.36,{out:0});
  [0.17,0.34].forEach((y,n)=>bx(g,1.2,0.17,0.2,0x6a4a30,0,y-0.085,1.0-n*0.2)); bx(g,2.4,0.05,0.05,0xd9a84a,0,0.48,0.81,{out:0});
  stick(g,[-1.0,0.5,-0.9],[-1.0,1.55,-0.9],0.04,0x4a2e20); bx(g,0.6,0.42,0.04,0x4a2e20,-1.0,1.62,-0.84,{r:[-0.5,0,0]}); bx(g,0.5,0.32,0.01,0xf2e2b8,-1.0,1.64,-0.82,{r:[-0.5,0,0],out:0});
  cy(g,0.22,0.22,0.06,0x8a1f2a,1.05,0.92,-0.8); [[0.9,-0.95],[1.2,-0.95],[1.05,-0.6]].forEach(([x,z])=>stick(g,[x,0.5,z],[1.05,0.9,-0.8],0.025,0x4a2e20)); },
  [[0.5,-1.3,0.55,-1.1,0.75]]);
mobel('m_wandteppich','Wandteppich-Gestell',3.4,0.9,3.5,g=>{ [-1.55,1.55].forEach(x=>{ bx(g,0.18,3.4,0.18,0x4a2e20,x,1.7,0); bx(g,0.3,0.12,0.85,0x4a2e20,x,0.06,0); sp(g,0.11,0xd9a84a,x,3.48,0); });
  bx(g,3.3,0.1,0.1,0x4a2e20,0,3.25,0); bx(g,2.8,2.6,0.05,0xd9a84a,0,1.92,0.02); bx(g,2.6,2.4,0.06,0x24427a,0,1.92,0.03,{out:0});
  bx(g,0.5,1.0,0.07,0xd9a84a,0,2.0,0.04,{out:0}); sp(g,0.28,0xd9a84a,0,2.7,0.05,{s:[1,1,0.2],out:0}); [-0.85,0.85].forEach(x=>bx(g,0.4,0.4,0.07,0x8a1f2a,x,2.6,0.04,{r:[0,0,0.785],out:0}));
  for(let k=0;k<7;k++) cy(g,0.03,0.001,0.16,0xd9a84a,-1.2+k*0.4,0.56,0.03,{out:0}); },[]);
mobel('m_schachtisch','Schachtisch',2.6,2.6,1.1,g=>{ bx(g,1.3,0.12,1.3,0x4a2e20,0,0.9,0); cy(g,0.12,0.16,0.84,0x5a3a20,0,0.42,0); bx(g,0.8,0.08,0.8,0x46425a,0,0.04,0);
  for(let a=0;a<4;a++) for(let b=0;b<4;b++) bx(g,0.25,0.012,0.25,(a+b)%2?0xf4ece0:0x2a2230,-0.375+a*0.25,0.966,-0.375+b*0.25,{out:0});
  [-1,1].forEach(k=>{ cy(g,0.3,0.3,0.12,0x8a1f2a,k*1.0,0.62,0); [0,TAU/3,TAU*2/3].forEach(q=>stick(g,[k*1.0+Math.cos(q)*0.25,0,Math.sin(q)*0.25],[k*1.0+Math.cos(q)*0.12,0.56,Math.sin(q)*0.12],0.04,0x4a2e20)); }); },
  [[0.97,-0.55,0.55,-0.55,0.55]]);
mobel('m_prunkbuffet','Prunkbuffet',4.0,1.2,2.7,g=>{ bx(g,4.0,1.0,1.2,0x4a2e20,0,0.5,0); [-1.3,0,1.3].forEach(x=>{ bx(g,1.1,0.7,0.04,0x5a3a20,x,0.5,0.61,{out:0.02}); sp(g,0.05,0xd9a84a,x,0.5,0.65,{out:0}); });
  bx(g,4.1,0.1,1.25,0x5a3a20,0,1.02,0); bx(g,3.9,1.6,0.08,0x5a3a20,0,1.85,-0.56); [-1.9,1.9].forEach(x=>bx(g,0.12,1.7,0.5,0x4a2e20,x,1.9,-0.35));
  [1.65,2.35].forEach(y=>bx(g,3.7,0.07,0.48,0x5a3a20,0,y-0.035,-0.33)); bx(g,4.0,0.14,0.55,0x4a2e20,0,2.72,-0.33); sp(g,0.12,0xd9a84a,0,2.86,-0.4); },
  [[1.07,-1.9,1.9,-0.05,0.55],[1.65,-1.75,1.75,-0.55,-0.1,0.62,true],[2.35,-1.75,1.75,-0.55,-0.1,0.3,true]]);
mobel('m_ehrenbank','Ehrenbank mit Baldachin',3.4,1.4,3.3,g=>{ bx(g,3.2,0.5,1.0,0x4a2e20,0,0.25,-0.1); bx(g,3.1,0.14,0.9,0x8a1f2a,0,0.57,-0.08,{out:0.02}); bx(g,3.2,2.0,0.16,0x4a2e20,0,1.55,-0.55);
  bx(g,2.9,1.4,0.04,0x8a1f2a,0,1.5,-0.46,{out:0}); [-1.62,1.62].forEach(x=>bx(g,0.16,3.2,0.16,0x4a2e20,x,1.6,0.58)); bx(g,3.4,0.16,1.3,0x5a3a20,0,3.2,0.02);
  for(let k=0;k<8;k++) bx(g,0.42,0.3,0.04,k%2?0xd9a84a:0x8a1f2a,-1.47+k*0.42,2.98,0.66,{out:0}); },
  [[0.64,-1.45,1.45,-0.45,0.3,2.3]]);
mobel('m_gabentisch','Gabentisch',3.0,1.6,1.2,g=>{ bx(g,3.0,0.1,1.6,0x4a2e20,0,1.0,0); [-1.35,1.35].forEach(x=>[-0.65,0.65].forEach(z=>bx(g,0.12,0.95,0.12,0x4a2e20,x,0.48,z)));
  bx(g,3.06,0.04,1.66,0x8a1f2a,0,1.07,0,{out:0.02}); [-1,1].forEach(k=>{ bx(g,3.06,0.5,0.03,0x8a1f2a,0,0.82,k*0.83,{out:0.02}); bx(g,3.06,0.05,0.035,0xd9a84a,0,0.58,k*0.83,{out:0}); }); },
  [[1.09,-1.4,1.4,-0.7,0.7]]);
mobel('m_brunnen','Zierbrunnen',2.4,2.4,2.3,g=>{ cy(g,1.15,1.2,0.55,0x8a84a4,0,0.28,0,{},8); cy(g,1.0,1.0,0.06,0x5aa8d0,0,0.5,0,{m:{transparent:true,opacity:0.8,roughness:0.1}},8);
  cy(g,0.16,0.22,1.2,0x6e6880,0,1.05,0,{},8); cy(g,0.5,0.25,0.2,0x8a84a4,0,1.7,0,{},8); cy(g,0.42,0.42,0.04,0x5aa8d0,0,1.79,0,{m:{transparent:true,opacity:0.8,roughness:0.1}},8);
  cy(g,0.05,0.07,0.45,0xbfe8f4,0,2.05,0,{m:{transparent:true,opacity:0.55,roughness:0.1}}); sp(g,0.09,0xd9a84a,0,2.32,0); },[]);
/* ---------- Neue Gegenstände ---------- */
it('zauberwuerfel','Zauberwürfel',0.2,0.32,g=>{ bx(g,0.3,0.3,0.3,0x22222c,0,0.15,0); [[0xe0526a,0,0.15,0.152,0,0],[0x4d8fe0,0.152,0.15,0,0,RX],[0xf2cf4e,0,0.302,0,-RX,0]].forEach(([c,x,y,z,rx,ry])=>{ const f=new T.Group(); f.position.set(x,y,z); f.rotation.set(rx,ry,0); g.add(f); for(let i=0;i<9;i++) bx(f,0.078,0.078,0.004,c,(i%3-1)*0.092,(Math.floor(i/3)-1)*0.092,0,{out:0}); }); });
it('walkman','Walkman',0.24,0.14,g=>{ bx(g,0.3,0.12,0.42,0x2f6fb0,0,0.06,0); bx(g,0.22,0.012,0.17,0xcfeaff,0,0.126,-0.05,{out:0}); [-0.05,0.05].forEach(x=>cy(g,0.03,0.03,0.006,0x30343f,x,0.134,-0.05,{out:0})); [-0.08,0,0.08].forEach(x=>bx(g,0.055,0.03,0.04,0xd8dee8,x,0.13,0.15,{out:0})); },{flat:true});
it('kassette','Musikkassette',0.24,0.09,g=>{ bx(g,0.42,0.07,0.27,0xf29a4a,0,0.035,0); bx(g,0.34,0.008,0.13,0xfff7ea,0,0.074,-0.03,{out:0}); [-0.08,0.08].forEach(x=>cy(g,0.028,0.028,0.006,0x30343f,x,0.082,-0.03,{out:0})); bx(g,0.22,0.012,0.05,0x30343f,0,0.072,0.09,{out:0}); },{flat:true});
col('kassette',[0xf29a4a],[[0x6fbf6a],[0xc05ab0],[0x4db8f0]]);
Object.assign(STACK,{kassette:{step:0,max:5}});
CATS.spielzeug.types+=',zauberwuerfel'; CATS.medien.types+=',walkman,kassette';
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

/* ===== Wohnzimmer: groß, L-förmig, verregneter Abend ===== */
function buildWohnzimmer(a){
  ROOM={x0:-10.5,x1:10.5,z0:-7.5,z1:7.5,h:6.5}; const W=10.5,D=7.5,CX=-3.5,CZ=-2, P=a.P;
  amb=Object.assign(a,{tvOn:false,lights:true,next:0,tick:0});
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
  buildRug(P.rug,(g,w,h)=>{ g.fillStyle='#5a3f8a'; g.fillRect(0,0,w,h); [['#e05a8a',14,18,13],['#f29a4a',44,40,16],['#4db8a8',48,12,9],['#f2cf4e',18,48,8]].forEach(([c,x,y,r])=>{ for(let k=r;k>2;k-=4){ g.fillStyle=k%8<4?c:'#fff0d0'; g.beginPath(); g.arc(x,y,k,0,TAU); g.fill(); } }); },0x5a3f8a);
  // Fenster mit Regen und Stadt am Abend
  const rain=liveCanvas(64,64,(g,w,h,s)=>{ const gr=g.createLinearGradient(0,0,0,h); gr.addColorStop(0,'#2a3468'); gr.addColorStop(1,'#d9808a'); g.fillStyle=gr; g.fillRect(0,0,w,h); g.fillStyle='#1a1a38'; [[0,44,12],[12,36,10],[22,48,14],[36,30,9],[45,42,19]].forEach(([x,y,ww])=>g.fillRect(x,y,ww,h-y)); g.fillStyle='#ffd86b'; [[3,48],[15,40],[17,52],[39,34],[39,44],[50,48],[57,52]].forEach(([x,y])=>g.fillRect(x,y,3,3)); g.fillStyle='rgba(200,225,255,.6)'; for(let i=0;i<26;i++){ const x=(i*37+s*14)%w, y=(i*23+s*(90+i%5*14))%h; g.fillRect(x,y,1,4); } });
  const window_=(wall,x,y,z,ry,w)=>{ const g=new T.Group(); g.position.set(x,y,z); g.rotation.y=ry; wall.add(g); bx(g,w+0.4,2.8,0.1,0xfff7ea,0,0,0,{out:0.03,cast:false}); const p=new T.Mesh(new T.PlaneGeometry(w,2.4),new T.MeshBasicMaterial({map:rain.t})); p.position.z=0.06; g.add(p); bx(g,0.08,2.4,0.05,0xfff7ea,0,0,0.09,{out:0,cast:false}); bx(g,w,0.08,0.05,0xfff7ea,0,0.1,0.09,{out:0,cast:false}); [-1,1].forEach(a=>bx(g,0.55,3.3,0.16,0x8a3a6a,a*(w/2+0.35),-0.15,0.16,{cast:false})); const u=ry?z:x; wallBlocks.push({g:wall,u0:u-w/2-0.65,u1:u+w/2+0.65,y0:y-1.8,y1:y+1.55}); };
  window_(L,-W+0.06,3.6,3.0,RX,3.0); window_(B,5.3,3.7,-D+0.06,0,1.9);
  // Fernsehecke mit Röhrenfernseher
  drawers(unit('tvboard','TV-Schrank',...P.tv,4.2,1.4),{h:1.2,color:0x8c6238,front:0xc99a63,topColor:0x6a4a30,rows:1,cols:3});
  const tv=liveCanvas(48,36,(g,w,h,s)=>{ if(!amb||!amb.tvOn){ g.fillStyle='#1a2028'; g.fillRect(0,0,w,h); g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(5,4,10,3); return; } if(s%6<0.25){ for(let x=0;x<w;x+=3)for(let y=0;y<h;y+=3){ const v=Math.random()*255|0; g.fillStyle='rgb('+v+','+v+','+v+')'; g.fillRect(x,y,3,3); } return; } g.fillStyle='#7ac8f8'; g.fillRect(0,0,w,h); g.fillStyle='#58b368'; g.fillRect(0,24,w,12); g.fillStyle='#fff0a0'; g.beginPath(); g.arc(38,9,5,0,TAU); g.fill(); const x=(s*11)%60-6; g.fillStyle='#e0526a'; g.fillRect(x,18,9,7); g.fillStyle='#f6d2b4'; g.fillRect(x+2,13,5,5); });
  { const q=at(P.tv,0,-0.05), U=unit('tv','Fernseher',q.x,q.z,P.tv[2],2.2,0.9), set=new T.Group(); set.userData.tap='tv'; set.position.y=1.2; U.l.add(set); bx(set,2.1,1.7,0.9,0xb8bcc8,0,0.95,0); bx(set,1.6,1.3,0.5,0x9a9eaa,0,0.95,-0.6); bx(set,2.3,0.14,1.0,0x8a8e9a,0,0.07,0); const scr=new T.Mesh(new T.PlaneGeometry(1.7,1.26),new T.MeshBasicMaterial({map:tv.t})); scr.position.set(0,1.02,0.47); set.add(scr); [0.6,0.8].forEach(x=>sp(set,0.05,0x30343f,x,0.24,0.46,{out:0}));
  }
  { const f=furns.find(f=>f.id==='tvboard'), U={f,toWorld:(x0,x1,z0,z1)=>{ const p=at(P.tv,x0,z0), q=at(P.tv,x1,z1); return {x0:Math.min(p.x,q.x),x1:Math.max(p.x,q.x),z0:Math.min(p.z,q.z),z1:Math.max(p.z,q.z)}; }};
    surf(U,1.2,-2.05,-1.15,-0.6,0.6,99,'ablage'); surf(U,1.2,1.15,2.05,-0.6,0.6,99,'ablage'); }
  cabinet(unit('schrankwand','Schrankwand',...P.schrank,2.7,1.15),{y1:4.8,color:0x8c6238,inner:0x6a4a30,door:0xc99a63,shelves:[0.14,1.7,3.25],tag:'regal'});
  // PC-Ecke mit beigem Röhrenmonitor
  { const U=unit('pctisch','PC-Tisch',...P.pc,2.8,1.35), l=U.l; bx(l,2.8,0.12,1.35,0xc99a63,0,1.54,0); [-1.28,1.28].forEach(x=>bx(l,0.14,1.5,1.2,0x8c6238,x,0.75,0)); bx(l,1.15,1.0,0.8,0xd9d2bc,-0.45,2.22,-0.15); bx(l,0.85,0.68,0.03,0x2a6ab0,-0.45,2.26,0.27,{out:0.02,m:{emissive:0x1a4a80,emissiveIntensity:0.7}}); bx(l,0.5,0.14,0.4,0xc8c0aa,-0.45,1.66,0); bx(l,1.0,0.07,0.36,0xd9d2bc,-0.45,1.64,0.42); bx(l,0.5,1.1,0.8,0xd9d2bc,0.85,0.56,0.1); surf(U,1.6,0.3,1.3,-0.55,0.6,99,'tisch'); }
  drawers(unit('kommode','Kommode',...P.kommode,3.8,1.3),{h:1.7,color:0x8c6238,front:0xc99a63,topColor:0x6a4a30,rows:2,cols:2,top:'ablage'});
  // Pendeluhr an der Innenwand
  { const g=new T.Group(); g.position.set(CX+0.12,4.6,-2.75); g.rotation.y=RX; g.userData.tap='uhr'; L2.add(g); bx(g,0.95,1.5,0.18,0x6a4a30,0,0,0); cy(g,0.33,0.33,0.04,0xfff7ea,0,0.35,0.11,{r:[RX,0,0]},24); stick(g,[0,0.35,0.15],[0,0.57,0.15],0.02,0x22222c); stick(g,[0,0.35,0.15],[0.15,0.35,0.15],0.02,0x22222c); const p=new T.Group(); p.position.set(0,0,0.13); g.add(p); stick(p,[0,0,0],[0,-0.55,0],0.02,0xd9a84a); sp(p,0.12,0xf2c14e,0,-0.58,0,{s:[1,1,0.3]}); amb.pendel=p; wallBlocks.push({g:L2,u0:-3.3,u1:-2.2,y0:3.7,y1:5.4}); }
  // Lichterkette
  { const g=new T.Group(); g.userData.tap='licht'; B.add(g); amb.bulbs=[]; for(let i=0;i<22;i++){ const x=-3.0+i*0.6, y=5.85-Math.abs(Math.sin(i*0.8))*0.28, c=[0xff6a8a,0xffd23f,0x6fe0a0,0x6ac8ff][i%4]; const b=sp(g,0.09,c,x,y,-D+0.14,{out:0.02,cast:false,m:{emissive:c,emissiveIntensity:0.9}}); amb.bulbs.push(b); if(i) stick(g,[x-0.6,5.85-Math.abs(Math.sin((i-1)*0.8))*0.28+0.08,-D+0.08],[x,y+0.08,-D+0.08],0.012,0x30343f); } wallBlocks.push({g:B,u0:-3.2,u1:10.2,y0:5.4,y1:6.5}); }
  buildBox(...P.box);
}

/* ===== Thronsaal: lang, düster und mächtig, draußen tobt ein Gewitter ===== */
function buildThronsaal(a){
  ROOM={x0:-6,x1:6,z0:-13,z1:13,h:8}; room={}; const P=a.P;
  amb=Object.assign(a,{next:6,flash:0,crackle:0,wind:0,gong:0,cloth:[],columns:[]});
  const W=buildShell({floorRep:[3,6.5],slab:0x1e1a2a,wallBase:0x3e3850,trim:0x2a2636,
    floor(g){ g.fillStyle='#2a2634'; g.fillRect(0,0,64,64); for(let i=0;i<2;i++)for(let j=0;j<2;j++){ g.fillStyle=(i+j)%2?'#4a4458':'#3a3448'; g.fillRect(i*32+1,j*32+1,30,30); g.fillStyle='rgba(255,255,255,.07)'; g.fillRect(i*32+3,j*32+3,12,2); } },
    wall:stoneWall('#2e2a3c','#4e4862','#46405a')});
  noRug();
  // Buntglasfenster mit Gewitter
  const storm=liveCanvas(32,64,(g,w,h)=>{ const lit=amb&&amb.flash>0; g.fillStyle='#14101f'; g.fillRect(0,0,w,h); const c=lit?['#e8f0ff','#cfe0ff','#f4f8ff']:['#6a1a3a','#24427a','#7a5a1a','#1f5a4a']; for(let y=0;y<8;y++)for(let x=0;x<4;x++){ g.fillStyle=c[(x*3+y*5)%c.length]; g.fillRect(x*8+1,y*8+1,6,6); } g.fillStyle=lit?'#fff':'#d9a84a'; g.beginPath(); g.arc(16,20,6,0,TAU); g.fill(); });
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
  { const U=unit('nische1','Wandnische',...P.nische,2.9,0.9), l=U.l;
    bx(l,2.9,3.4,0.1,0x1e1a2a,0,1.75,-0.4,{out:0.02}); [-1.38,1.38].forEach(x=>bx(l,0.22,3.4,0.9,0x6e6880,x,1.7,0)); bx(l,3.0,0.3,0.95,0x6e6880,0,3.5,0); [1.0,2.3].forEach(y=>bx(l,2.9,0.14,0.9,0x8a84a4,0,y-0.07,0)); bx(l,2.9,0.3,0.9,0x56506a,0,0.15,0);
    [0.3,1.0,2.3].forEach((y,i)=>surf(U,y,-1.25,1.25,-0.34,0.4,[0.55,1.15,1.0][i],'regal').slots=true); }
  // Gong
  { const [gx,gz]=P.gong, g=new T.Group(); g.position.set(gx,0,gz); g.userData.tap='gong'; world.add(g); [-0.95,0.95].forEach(x=>bx(g,0.18,2.9,0.18,0x3a2416,x,1.45,0)); bx(g,2.2,0.2,0.2,0x3a2416,0,2.95,0); const disc=new T.Group(); disc.position.set(0,2.85,0); g.add(disc); cy(disc,0.8,0.8,0.14,0xc0843a,0,-1.1,0,{r:[RX,0,0]},28); sp(disc,0.26,0xd9a84a,0,-1.1,0.08,{s:[1,1,0.4]}); [-0.4,0.4].forEach(x=>stick(disc,[x,0,0],[x,-0.45,0],0.015,0x22222c)); amb.disc=disc; blocked.push({x0:gx-1.1,x1:gx+1.1,z0:gz-0.5,z1:gz+0.5}); }
  // Teppichrolle vor dem Podest
  { const R=unit('laeufer','Teppich',0,-8.4,'S',3.0,0.1,true); R.f.hang=false; const g=new T.Group(); g.userData.act='laeufer'; R.l.add(g); const roll=new T.Group(); g.add(roll); cy(roll,0.4,0.4,2.8,0x6a1220,0,0.4,0,{r:[0,0,RX]},18); [-1.25,1.25].forEach(x=>add(roll,new T.TorusGeometry(0.41,0.05,6,20),0xd9a84a,x,0.4,0,{r:[0,RX,0],out:0})); const strip=new T.Group(); R.l.add(strip); bx(strip,2.7,0.03,1,0x6a1220,0,0.02,0.5,{out:0,cast:false}); [-1.15,1.15].forEach(x=>bx(strip,0.14,0.034,1,0xd9a84a,x,0.022,0.5,{out:0,cast:false})); strip.visible=false;
    room={u:0,target:0,roll,strip,set(v){ this.u=this.target=v; }}; }
  buildBox(-1.6,11.8);
}

function tap(k){
  if(k==='tv'){ amb.tvOn=!amb.tvOn; tone('square',amb.tvOn?2600:900,amb.tvOn?5200:200,0.12,0.06); if(amb.tvOn) noise(0.35,0.25,'highpass',2500,0.05); }
  else if(k==='uhr'){ [0,0.7,1.4].forEach(t=>{ tone('sine',660,650,0.9,0.22,t); tone('sine',990,null,0.6,0.08,t); }); }
  else if(k==='licht'){ amb.lights=!amb.lights; sfx.pop(); }
  else if(k==='gong'){ amb.gong=1.6; [73,110,147,196].forEach((f,i)=>tone('sine',f,f*0.99,3.2,0.45-i*0.08)); noise(0.6,0.3,'bandpass',500); }
}
register(WOHN,{build:buildWohnzimmer,tap,
  items:'dvd*5,sofakissen*4,fernbedienung,controller*2,konsole,plattenspieler,platten*3,zeitschrift*3,chips,spiel*2,kamera,globus,aquarium,ukulele,vase*2,kerze*2,kaktus,wolle,radio,cds*3,vhs*3,klapphandy,mp3,tamagotchi,discman,lavalampe,gameboy,fotoalbum*2,zauberwuerfel,walkman,kassette*2,telefon,popcorn,buch*4,pflanze,uhr,bonsai,salzlampe,salzstangen,disketten,webcam,pcboxen,knabberschale,brettspiel*2,wandbild*6,'+
  'm_sofa,m_sessel,m_sitzsack,m_couchtisch,m_cdturm,m_wuerfel,m_beistell,m_korb,m_stehlampe,m_palme,m_esstisch,m_buecherregal,m_sideboard,m_hifi,m_fernsehsessel,m_kamin,m_gummibaum',
  hint:'Fernseher, Uhr und Lichterkette kann man anklicken.', bg:'#3a3050,#201a36,#120e22',
  lamps:{m_stehlampe:[3.0,0xffd28a,0.9],m_kamin:[0.8,0xff9a40,0.8]},
  light(night){ if(!night){ hemi.intensity=0.68; hemi.color.set(0xffe4d0); sun.intensity=0.6; sun.color.set(0xffd2a8); } },
  layouts:[
    {tv:[1.7,-6.8,'S'],schrank:[-1.95,-6.9,'S'],pc:[8.7,-6.8,'S'],kommode:[-7.1,-1.3,'S'],rug:{x0:-4.5,x1:4.5,z0:-1.6,z1:4.6},box:[-7.5,4.2]},   // Fernsehecke in der Mitte der Rückwand
    {tv:[-7.0,-1.3,'S'],schrank:[-1.95,-6.9,'S'],pc:[8.7,-6.8,'S'],kommode:[1.6,-6.85,'S'],rug:{x0:-10.0,x1:-3.0,z0:0.4,z1:5.6},box:[4.4,2.6]},  // Fernsehecke im Seitenflügel
    {tv:[-1.1,-6.8,'S'],schrank:[2.35,-6.9,'S'],pc:[9.8,-3.6,'W'],kommode:[8.4,-6.85,'S'],rug:{x0:-4.5,x1:4.5,z0:-1.6,z1:4.6},box:[-7.5,4.2]}],  // Fernseher links neben der Schrankwand, PC an der rechten Wand
  tints:[{0x8c6238:0xe8e0d0,0x6a4a30:0xc8bca8,0xc99a63:0xfff7ea},{0x8c6238:0x3a3446,0x6a4a30:0x2a2634,0xc99a63:0x5a5468}],
  glows(add_){ const q=at(amb.P.tv,0,1.0); if(amb.lights) for(const x of [-1,3.5,8]) add_(x,5.3,-6.6,0xffb0c0,0.45); if(amb.tvOn) add_(q.x,2.3,q.z,0x8ac8ff,0.8); for(const i of items) if(i.type==='lavalampe'&&isOn(i)&&!isShut(i)) add_(i.x,i.y+0.6,i.z,0xd060e0,0.6); },
  update(dt){
    if(amb.pendel) amb.pendel.rotation.z=Math.sin(amb.t*3.1)*0.3;
    // in der Nahansicht darf die Innenwand den Schrank nicht verdecken
    const f=HSM_NAH.focus; if(f&&f.to.z<amb.cz-0.5&&f.to.x>-3.5){ amb.notch.visible=false; for(const i of items) if(i.baseSurf&&i.baseSurf.kind==='wall'&&walls[i.baseSurf.i].g===amb.notch) i.group.visible=false; }
    amb.bulbs.forEach((b,i)=>{ b.material.emissiveIntensity=amb.lights?0.65+0.45*Math.max(0,Math.sin(amb.t*2.4+i*0.9)):0.04; });
    amb.next-=dt; amb.tick-=dt;
    if(!quiet()){ if(amb.next<=0){ amb.next=rnd(0.25,0.9); const f=rnd(520,1100); tone('sine',f,f*1.35,0.09,rnd(0.012,0.03)); if(Math.random()<0.25) tone('sine',f*1.5,f*1.9,0.07,0.01,0.03); }
      if(amb.tick<=0){ amb.tick=1.2; tone('sine',amb.odd?330:262,amb.odd?300:240,0.09,0.07); noise(0.03,0.05,'bandpass',900); amb.odd=!amb.odd; } }
  }});
register(THRON,{build:buildThronsaal,tap,
  items:'wappenbecher*4,banner*3,wappen*2,geweih,zepter,reichsapfel,pokal*2,kelch*2,juwel*2,muenzen*2,fanfare,schachfigur*3,trinkhorn*2,goldbarren*2,siegel,urkunde*2,amphore*2,zinnritter*2,lorbeerkranz,glocke,karaffe,prunkteller,pfauenfedern,schachbrett,schalmei,tamburin,kroenungskissen,silberkanne,brokatballen,'+
  'm_tafel,m_bank*2,m_feuer*2,m_sockel*2,m_steinregal,m_schatztruhe,m_ruestung,m_fahnen*2,m_podest,m_wandteppich,m_schachtisch,m_prunkbuffet,m_ehrenbank,m_gabentisch,m_brunnen',
  hint:'Gong und Teppichrolle kann man anklicken. Der Hofnarr klaut, wenn ihm langweilig ist.', bg:'#2a1a30,#160e1e,#08050c',
  lamps:{m_feuer:[2.6,0xff8a3c,1.5]},
  light(night){ hemi.intensity=night?0.3:0.5; hemi.color.set(0x9c94cc); sun.intensity=night?0.18:0.42; sun.color.set(0xc4ccff); },
  layouts:[
    {nische:[-5.55,-5,'E'],gong:[4.6,-11.6]},    // Wandnische links vorn am Thron, Gong rechts
    {nische:[-5.55,9,'E'],gong:[-4.6,-11.6]},    // Wandnische links am Saaleingang, Gong links
    {nische:[-5.55,2.5,'E'],gong:[4.6,-11.6]}],  // Wandnische links in der Saalmitte, Gong rechts
  tints:[{0x6a1220:0x24427a,0x8a1f2a:0x2f5a9a},{0x6a1220:0x1f5a4a,0x8a1f2a:0x2f6a3a,0xd9a84a:0xc8ccd8}],
  glows(add_){ for(const t of torches) if(t.wall.visible) add_(t.x,t.y,t.z,0xff9a4a,1.0); },
  update(dt){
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
    if(!quiet()){ if(amb.crackle<=0){ amb.crackle=rnd(0.05,0.35); noise(0.04,rnd(0.03,0.09),'bandpass',rnd(700,1800)); } if(amb.wind<=0){ amb.wind=3.6; noise(4.5,0.05,'lowpass',rnd(250,420),0,1.8); } }
  }});
})();
