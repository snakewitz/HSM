'use strict';
/* =========================================================
   Mehr Vielfalt: neue Gegenstände für alle zehn Räume
   (jeder Gegenstand gehört nur in einen Raum)
   ========================================================= */
(()=>{
const {it,col}=KIT, RX=Math.PI/2;
const more=(cat,types)=>{ CATS[cat].types+=(CATS[cat].types?',':'')+types; };
const glass={transparent:true,opacity:0.6,roughness:0.15};

/* ---------- Dachzimmer ---------- */
it('pulli','Kapuzenpulli',0.45,0.26,g=>{ bx(g,0.72,0.18,0.74,0x8a63c9,0,0.09,0,{out:0.03}); [-0.44,0.44].forEach(x=>bx(g,0.2,0.12,0.6,0x8a63c9,x,0.06,0.04,{out:0.03})); sp(g,0.2,0x7552b0,0,0.2,-0.3,{s:[1.2,0.5,0.8]}); bx(g,0.3,0.02,0.18,0x7552b0,0,0.185,0.18,{out:0}); },{flat:true});
col('pulli',[0x8a63c9,0x7552b0],[[0x3f8a52,0x2f6a3e],[0xe0708a,0xc05470],[0x30343f,0x22252e]]);
HANG.pulli=(g=>{ HSM_HANGER(g); bx(g,0.12,0.78,0.64,0x8a63c9,0,-0.56,0); [-1,1].forEach(k=>bx(g,0.1,0.72,0.18,0x8a63c9,0,-0.52,k*0.42,{r:[k*0.12,0,0]})); sp(g,0.2,0x7552b0,0,-0.24,0,{s:[0.5,0.7,1]}); bx(g,0.13,0.18,0.34,0x7552b0,0,-0.7,0,{out:0}); });
it('kleid','Sommerkleid',0.42,0.16,g=>{ bx(g,0.62,0.1,0.82,0xf2cf4e,0,0.05,0,{out:0.03}); bx(g,0.4,0.1,0.3,0xf2cf4e,0,0.12,-0.25,{out:0.03}); [[-0.15,0.1],[0.12,0.25],[0.05,-0.05]].forEach(([x,z])=>sp(g,0.05,0xfff7ea,x,0.11,z,{s:[1,0.3,1],out:0})); },{flat:true});
col('kleid',[0xf2cf4e],[[0x4db8f0],[0xe0526a]]);
HANG.kleid=(g=>{ HSM_HANGER(g); bx(g,0.1,0.5,0.4,0xf2cf4e,0,-0.42,0); add(g,new T.CylinderGeometry(0.2,0.44,0.75,4,1),0xf2cf4e,0,-1.04,0,{r:[0,Math.PI/4,0],s:[0.3,1,1.1]}); [-0.13,0.13].forEach(z=>stick(g,[0,-0.15,z],[0,-0.2,z*1.2],0.02,0xf2cf4e)); bx(g,0.12,0.07,0.42,0xfff7ea,0,-0.66,0,{out:0}); });
it('nagellack','Nagellack',0.12,0.34,g=>{ cy(g,0.09,0.1,0.16,0xe0526a,0,0.08,0,{m:{roughness:0.3}}); cy(g,0.05,0.05,0.16,0x22222c,0,0.24,0); });
col('nagellack',[0xe0526a],[[0x8a63c9],[0x4db8a8],[0xf2cf4e]]);
more('kleidung','pulli,kleid'); more('deko','nagellack');

/* ---------- Retro-Diner ---------- */
it('ketchup','Soßenflasche',0.15,0.66,g=>{ cy(g,0.13,0.13,0.44,0xd8323c,0,0.22,0,{},14); cy(g,0.13,0.06,0.1,0xd8323c,0,0.49,0); cy(g,0.02,0.04,0.14,0xfff7ea,0,0.6,0); bx(g,0.16,0.12,0.02,0xfff7ea,0,0.24,0.125,{out:0}); });
col('ketchup',[0xd8323c],[[0xf2c12e]]);
it('zuckerstreuer','Zuckerstreuer',0.16,0.6,g=>{ cy(g,0.13,0.14,0.36,0xdff4ff,0,0.18,0,{m:glass},14); cy(g,0.11,0.11,0.26,0xfff7ea,0,0.15,0,{out:0},12); cy(g,0.08,0.14,0.16,0xd8dee8,0,0.44,0,{m:{metalness:0.5,roughness:0.3}}); cy(g,0.015,0.015,0.12,0xd8dee8,0.04,0.56,0); });
it('salzpfeffer','Salz und Pfeffer',0.22,0.4,g=>{ [[-0.1,0xfff7ea],[0.1,0x30343f]].forEach(([x,c])=>{ cy(g,0.07,0.08,0.28,0xdff4ff,x,0.14,0,{m:glass},12); cy(g,0.06,0.06,0.22,c,x,0.12,0,{out:0},10); cy(g,0.06,0.075,0.08,0xd8dee8,x,0.32,0); }); });
it('milkshake','Milchshake',0.17,0.92,g=>{ cy(g,0.08,0.06,0.04,0xdff4ff,0,0.02,0,{m:glass}); cy(g,0.025,0.025,0.16,0xdff4ff,0,0.12,0,{m:glass}); cy(g,0.16,0.08,0.4,0xf29ab0,0,0.4,0,{},14); sp(g,0.15,0xfff7ea,0,0.62,0,{s:[1,0.7,1]}); sp(g,0.05,0xd8323c,0.03,0.73,0); stick(g,[-0.05,0.5,0],[-0.12,0.92,0.02],0.018,0x4db8f0); });
col('milkshake',[0xf29ab0],[[0x8c5a32],[0xf4e2b0]]);
it('donuts','Donut-Schachtel',0.4,0.32,g=>{ bx(g,0.7,0.12,0.5,0xfff0f4,0,0.06,0); bx(g,0.7,0.36,0.04,0xf29ab0,0,0.22,-0.27,{r:[-0.3,0,0]}); [[-0.18,0.08,0xf29ab0],[0.18,0.08,0x8c5a32],[-0.18,-0.12,0xfff7ea],[0.18,-0.12,0xf2cf4e]].forEach(([x,z,c])=>{ add(g,new T.TorusGeometry(0.1,0.055,6,14),0xd9a866,x,0.17,z,{r:[RX,0,0],out:0.015}); add(g,new T.TorusGeometry(0.1,0.045,6,14),c,x,0.2,z,{r:[RX,0,0],out:0}); }); },{flat:true});
it('pancakes','Pfannkuchenstapel',0.36,0.42,g=>{ cy(g,0.34,0.34,0.04,0xfff7ea,0,0.02,0,{},20); for(let i=0;i<4;i++) cy(g,0.24,0.24,0.06,0xd9a866,0,0.08+i*0.065,0,{},16); cy(g,0.2,0.24,0.03,0xa8641e,0,0.34,0,{out:0},16); bx(g,0.1,0.06,0.1,0xfff3b0,0,0.38,0,{out:0.012}); });
it('pommes','Pommes',0.2,0.6,g=>{ bx(g,0.3,0.34,0.2,0xd8323c,0,0.17,0); bx(g,0.26,0.08,0.02,0xf2cf4e,0,0.24,0.105,{out:0}); for(let i=0;i<9;i++) bx(g,0.035,0.26,0.035,0xf2cf4e,-0.11+(i%5)*0.055,0.42+(i%3)*0.03,i<5?0.04:-0.04,{r:[0,0,(i%3-1)*0.15],out:0.008}); });
it('limo','Limoflasche',0.13,0.78,g=>{ cy(g,0.11,0.12,0.42,0x7a3a20,0,0.21,0,{m:glass},12); cy(g,0.04,0.1,0.22,0x7a3a20,0,0.53,0,{m:glass},12); cy(g,0.045,0.045,0.04,0xd8323c,0,0.66,0); bx(g,0.15,0.14,0.02,0xd8323c,0,0.24,0.115,{out:0}); });
col('limo',[0x7a3a20,0xd8323c],[[0xf29a4a,0x4db8f0],[0x8fce5a,0xf2cf4e]]);
it('bananen','Bananen',0.32,0.22,g=>{ for(let i=0;i<4;i++){ add(g,new T.TorusGeometry(0.26,0.06,6,12,Math.PI*0.7),0xf2cf4e,0,0.07+(i%2)*0.04,(i-1.5)*0.09,{r:[RX,0,Math.PI*0.65],s:[1,1,0.7],out:0.015}); } cy(g,0.04,0.05,0.1,0x6a4a20,-0.2,0.12,0,{r:[0,0,0.8]}); });
it('ananas','Ananas',0.22,0.9,g=>{ sp(g,0.19,0xd9a03a,0,0.25,0,{s:[1,1.35,1]}); for(let i=0;i<6;i++){ const a=i/6*Math.PI*2; sp(g,0.06,0xa8701e,Math.cos(a)*0.17,0.25+(i%2)*0.12,Math.sin(a)*0.17,{out:0}); } for(let i=0;i<5;i++){ const a=i/5*Math.PI*2; sp(g,0.06,0x4aa35a,Math.cos(a)*0.06,0.62,Math.sin(a)*0.06,{s:[0.6,2.6,0.3],r:[0,-a,0.35]}); } });
it('saft','Orangensaft',0.2,0.74,g=>{ bx(g,0.3,0.52,0.3,0xf29a4a,0,0.26,0); bx(g,0.3,0.12,0.3,0xfff7ea,0,0.58,0,{r:[0,0,0],s:[1,1,0.1]}); add(g,new T.ConeGeometry(0.22,0.16,4),0xf29a4a,0,0.6,0,{r:[0,Math.PI/4,0],s:[1,1,0.15]}); sp(g,0.09,0xf2c14e,0,0.3,0.155,{s:[1,1,0.3],out:0}); cy(g,0.03,0.03,0.04,0x4aa35a,0.08,0.58,0.08); });
more('vorraete','ketchup,milkshake,donuts,pancakes,pommes,limo,bananen,ananas,saft'); more('geschirr','zuckerstreuer,salzpfeffer');
Object.assign(STACK,{donuts:{step:0,max:3}});

/* ---------- Wohnzimmer ---------- */
it('bonsai','Bonsai',0.3,0.62,g=>{ bx(g,0.5,0.12,0.32,0x30343f,0,0.06,0); bx(g,0.44,0.02,0.26,0x6a4a30,0,0.125,0,{out:0}); stick(g,[0,0.12,0],[0.06,0.3,0],0.04,0x6a4a30); stick(g,[0.06,0.3,0],[-0.12,0.42,0],0.03,0x6a4a30); [[-0.14,0.47,0],[0.1,0.4,0.05],[0,0.55,-0.04]].forEach(([x,y,z])=>sp(g,0.12,0x3f8a52,x,y,z,{s:[1.3,0.6,1.1]})); });
it('salzlampe','Salzkristall-Lampe',0.2,0.6,g=>{ cy(g,0.16,0.17,0.1,0x6a4a30,0,0.05,0); sp(g,0.17,0xf29a6a,0,0.3,0,{s:[1,1.4,1],m:{emissive:0xe0703a,emissiveIntensity:0.5,roughness:0.6}}); });
it('salzstangen','Salzstangen-Glas',0.18,0.62,g=>{ cy(g,0.15,0.15,0.4,0xdff4ff,0,0.2,0,{m:glass},14); for(let i=0;i<9;i++) cy(g,0.012,0.012,0.5,0xa8641e,Math.cos(i*2.4)*0.07,0.3,Math.sin(i*2.4)*0.07,{r:[(i%3-1)*0.15,0,(i%2-0.5)*0.2],out:0}); });
it('disketten','Diskettenbox',0.24,0.28,g=>{ bx(g,0.4,0.2,0.36,0x9fd0ff,0,0.1,0,{m:glass}); [0x30343f,0xe0526a,0x4d8fe0,0xf2cf4e].forEach((c,i)=>bx(g,0.36,0.28,0.03,c,0,0.17,-0.12+i*0.08,{r:[0.2,0,0],out:0.01})); });
it('webcam','Webcam',0.14,0.34,g=>{ cy(g,0.11,0.12,0.04,0x30343f,0,0.02,0); stick(g,[0,0.04,0],[0,0.14,0],0.02,0x30343f); sp(g,0.11,0xf4f4f8,0,0.22,0); cy(g,0.05,0.05,0.04,0x30343f,0,0.22,0.1,{r:[RX,0,0],out:0}); sp(g,0.025,0x4d8fe0,0,0.22,0.12,{out:0}); });
it('pcboxen','PC-Lautsprecher',0.28,0.42,g=>{ [-0.15,0.15].forEach(x=>{ bx(g,0.22,0.38,0.2,0xd9d2bc,x,0.19,0); cy(g,0.07,0.07,0.02,0x30343f,x,0.24,0.1,{r:[RX,0,0],out:0}); cy(g,0.035,0.035,0.02,0x30343f,x,0.1,0.1,{r:[RX,0,0],out:0}); }); });
it('knabberschale','Nussschale',0.26,0.24,g=>{ cy(g,0.24,0.14,0.14,0x6a4a30,0,0.07,0,{},16); for(let i=0;i<8;i++) sp(g,0.055,i%2?0xc99a63:0x8c5a32,Math.cos(i*2.1)*0.12,0.15+(i%3)*0.02,Math.sin(i*2.1)*0.12,{s:[1,0.7,1.3],out:0}); });
it('brettspiel','Kartenspiel',0.42,0.14,g=>{ bx(g,0.36,0.16,0.5,0xe0526a,-0.18,0.08,0,{}); bx(g,0.3,0.012,0.4,0xfff7ea,-0.18,0.166,0,{out:0}); [-0.35,0,0.35].forEach((r,i)=>bx(g,0.26,0.02,0.38,0xfff7ea,0.2+i*0.06,0.02+i*0.022,0.02,{r:[0,r,0]})); sp(g,0.05,0xe0526a,0.32,0.09,0.02,{s:[1,0.3,1],out:0}); },{flat:true});
col('brettspiel',[0x2f6fb0,0xe0526a],[[0x3f8a52,0xf2cf4e],[0xd8323c,0x4d8fe0]]);
Object.assign(STACK,{brettspiel:{step:0,max:4}});
more('deko','bonsai,salzlampe,knabberschale'); more('medien','disketten,webcam,pcboxen,brettspiel'); more('vorraete','salzstangen');

/* ---------- Spa-Bad ---------- */
it('duftstaebchen','Duftstäbchen',0.15,0.75,g=>{ cy(g,0.12,0.13,0.28,0x8fb8f0,0,0.14,0,{m:glass},12); cy(g,0.05,0.08,0.06,0x8fb8f0,0,0.3,0); for(let i=0;i<5;i++) stick(g,[0,0.3,0],[Math.cos(i*1.3)*0.12,0.74,Math.sin(i*1.3)*0.12],0.008,0x3a2416); });
it('wattedose','Wattedose',0.16,0.38,g=>{ cy(g,0.14,0.14,0.28,0xdff4ff,0,0.14,0,{m:glass},14); for(let i=0;i<5;i++) sp(g,0.06,0xffffff,Math.cos(i*1.7)*0.06,0.08+i*0.04,Math.sin(i*1.7)*0.06,{out:0}); cy(g,0.15,0.15,0.06,0xd8dee8,0,0.31,0); });
it('badebombe','Badebombe',0.14,0.24,g=>{ sp(g,0.13,0xf29ab0,0,0.12,0); sp(g,0.05,0xfff7ea,0.06,0.22,0.03,{out:0}); sp(g,0.04,0xfff7ea,-0.07,0.18,-0.06,{out:0}); });
col('badebombe',[0xf29ab0],[[0x8fd6d0],[0xb8a0ee]]);
it('mundwasser','Mundwasser',0.14,0.62,g=>{ bx(g,0.22,0.4,0.16,0x4dc8a8,0,0.2,0,{m:{transparent:true,opacity:0.8,roughness:0.2}}); cy(g,0.07,0.07,0.12,0xfff7ea,0,0.46,0); bx(g,0.16,0.1,0.02,0xfff7ea,0,0.22,0.085,{out:0}); });
it('taschentuecher','Taschentuchbox',0.26,0.36,g=>{ bx(g,0.46,0.24,0.28,0xb8e0d0,0,0.12,0); bx(g,0.2,0.01,0.08,0x6a9a88,0,0.245,0,{out:0}); sp(g,0.1,0xffffff,0,0.28,0,{s:[1.3,0.7,0.5],out:0.012}); });
more('bad','duftstaebchen,wattedose,badebombe,mundwasser,taschentuecher');

/* ---------- Baumhaus ---------- */
it('jojo','Jo-Jo',0.12,0.16,g=>{ [-0.035,0.035].forEach(z=>cy(g,0.1,0.1,0.05,0xe0526a,0,0.1,z,{r:[RX,0,0]},16)); cy(g,0.03,0.03,0.03,0xfff7ea,0,0.1,0,{r:[RX,0,0],out:0}); });
col('jojo',[0xe0526a],[[0x4d8fe0],[0x6fbf6a]]);
it('murmeln','Murmelglas',0.17,0.44,g=>{ cy(g,0.15,0.15,0.34,0xdff4ff,0,0.17,0,{m:glass},14); [0xe0526a,0x4d8fe0,0xf2cf4e,0x6fbf6a,0x8a63c9,0xf29a4a].forEach((c,i)=>sp(g,0.05,c,Math.cos(i*1.9)*0.07,0.07+Math.floor(i/3)*0.09,Math.sin(i*1.9)*0.07,{out:0})); cy(g,0.16,0.16,0.06,0xd9a866,0,0.37,0); });
it('flugzeug','Spielzeugflugzeug',0.42,0.4,g=>{ cy(g,0.08,0.06,0.7,0xf29a4a,0,0.2,0,{r:[RX,0,0]}); bx(g,0.8,0.04,0.2,0x4d8fe0,0,0.2,0.02); bx(g,0.3,0.03,0.12,0x4d8fe0,0,0.24,-0.3); bx(g,0.03,0.16,0.12,0x4d8fe0,0,0.32,-0.3); cy(g,0.02,0.02,0.18,0x30343f,0,0.2,0.37,{out:0}); stick(g,[-0.15,0.18,0.1],[-0.15,0.03,0.1],0.015,0x30343f); stick(g,[0.15,0.18,0.1],[0.15,0.03,0.1],0.015,0x30343f); [-0.15,0.15].forEach(x=>cy(g,0.04,0.04,0.03,0x30343f,x,0.04,0.1,{r:[0,0,RX]})); });
it('xylophon','Xylophon',0.38,0.2,g=>{ bx(g,0.66,0.06,0.42,0x8c6238,0,0.03,0); [0xe0526a,0xf29a4a,0xf2cf4e,0x6fbf6a,0x4d8fe0,0x8a63c9].forEach((c,i)=>bx(g,0.08,0.05,0.38-i*0.04,c,-0.25+i*0.1,0.09,0,{out:0.01})); stick(g,[0.2,0.15,0.25],[0.38,0.15,0.1],0.015,0xc99a63); sp(g,0.04,0xe0526a,0.2,0.15,0.25); },{flat:true});
it('springseil','Springseil',0.3,0.12,g=>{ add(g,new T.TorusGeometry(0.2,0.018,5,20),0xf07ab0,0,0.03,0,{r:[RX,0,0],out:0.01}); add(g,new T.TorusGeometry(0.14,0.018,5,18),0xf07ab0,0.04,0.05,0.02,{r:[RX,0,0],out:0.01}); [[-0.24,0.1],[0.2,-0.18]].forEach(([x,z])=>cy(g,0.035,0.035,0.18,0xf2cf4e,x,0.04,z,{r:[RX,0,x*3]})); });
it('taschenlampe','Taschenlampe',0.2,0.16,g=>{ cy(g,0.05,0.05,0.34,0x4d8fe0,0,0.06,0,{r:[RX,0,0]}); cy(g,0.08,0.05,0.1,0x4d8fe0,0,0.07,0.21,{r:[RX,0,0]}); cy(g,0.07,0.07,0.01,0xfff3b0,0,0.07,0.265,{r:[RX,0,0],out:0,m:{emissive:0xffe08a,emissiveIntensity:0.6}}); bx(g,0.04,0.03,0.06,0xf2cf4e,0,0.12,0); });
it('knete','Knetdose',0.13,0.24,g=>{ cy(g,0.11,0.11,0.16,0xf2cf4e,0,0.08,0,{},14); cy(g,0.12,0.12,0.06,0xe0526a,0,0.19,0,{},14); });
col('knete',[0xe0526a],[[0x4d8fe0],[0x6fbf6a]]);
Object.assign(STACK,{knete:{step:0,max:4}});
it('seifenblasen','Seifenblasen',0.12,0.46,g=>{ cy(g,0.08,0.08,0.26,0x8fd6d0,0,0.13,0,{},12); cy(g,0.085,0.085,0.06,0xf07ab0,0,0.29,0,{},12); stick(g,[0,0.32,0],[0,0.38,0],0.012,0xf07ab0); add(g,new T.TorusGeometry(0.05,0.012,5,12),0xf07ab0,0,0.43,0,{out:0}); });
it('kaleidoskop','Kaleidoskop',0.24,0.14,g=>{ cy(g,0.06,0.06,0.42,0x8a63c9,0,0.06,0,{r:[0,0,RX]},12); cy(g,0.07,0.07,0.06,0xf2cf4e,0.2,0.07,0,{r:[0,0,RX]},12); [0.06,-0.06].forEach(x=>bx(g,0.02,0.13,0.13,0xe0526a,x,0.06,0,{out:0})); });
more('spielzeug','jojo,murmeln,flugzeug,xylophon,springseil,taschenlampe,knete,seifenblasen,kaleidoskop');

/* ---------- Königsgemach ---------- */
it('faecher','Fächer',0.34,0.12,g=>{ for(let i=0;i<7;i++){ const a=-0.9+i*0.3; bx(g,0.08,0.02,0.5,i%2?0x9c2a38:0xf4e2c0,Math.sin(a)*0.2,0.03+i*0.004,-Math.cos(a)*0.2+0.2,{r:[0,-a,0],out:0.008}); } sp(g,0.04,0xf2c14e,0,0.05,0.2,{out:0}); },{flat:true});
it('stickrahmen','Stickrahmen',0.26,0.12,g=>{ add(g,new T.TorusGeometry(0.22,0.025,6,22),0xa8704a,0,0.03,0,{r:[RX,0,0]}); cy(g,0.21,0.21,0.01,0xf4ead8,0,0.03,0,{out:0},20); sp(g,0.06,0x9c2a38,-0.05,0.04,0.02,{s:[1,0.15,1],out:0}); sp(g,0.05,0x2f6a4a,0.07,0.04,-0.04,{s:[1,0.15,1],out:0}); stick(g,[0.15,0.04,0.1],[0.3,0.07,0.2],0.008,0xc8d0dc); });
more('zierde','faecher,stickrahmen');

/* ---------- Burgküche ---------- */
it('zwiebelzopf','Zwiebelzopf',0.26,0.3,g=>{ for(let i=0;i<6;i++) sp(g,0.1,0xc8843a,(i-2.5)*0.1,0.1,(i%2-0.5)*0.08,{s:[1,0.9,1]}); stick(g,[-0.34,0.14,0],[0.34,0.14,0],0.02,0xd9c88a); },{});
it('kohlkopf','Kohlkopf',0.24,0.4,g=>{ sp(g,0.2,0x8fce5a,0,0.2,0); for(let i=0;i<5;i++){ const a=i/5*Math.PI*2; sp(g,0.14,0x6aa83a,Math.cos(a)*0.12,0.14,Math.sin(a)*0.12,{s:[1,1,0.5],r:[0,-a,0]}); } });
it('rueben','Rübenbund',0.3,0.24,g=>{ [-0.12,0,0.12].forEach((z,i)=>{ add(g,new T.ConeGeometry(0.07,0.42,8),i===1?0xe0e0f0:0xe0703a,0,0.08,z,{r:[0,0,RX]}); [0,1].forEach(k=>sp(g,0.06,0x4aa35a,-0.26-k*0.06,0.1+k*0.04,z,{s:[2,0.4,0.6]})); }); stick(g,[-0.2,0.08,-0.16],[-0.2,0.08,0.16],0.02,0xd9c88a); });
it('eierkorb','Eierkorb',0.3,0.36,g=>{ cy(g,0.27,0.2,0.2,0xa8704a,0,0.1,0,{},14); for(let i=0;i<5;i++) sp(g,0.08,i%2?0xf4ead8:0xd9a866,Math.cos(i*1.3)*0.12,0.22,Math.sin(i*1.3)*0.12,{s:[1,1.25,1],out:0.012}); add(g,new T.TorusGeometry(0.22,0.02,5,16,Math.PI),0x8c5a32,0,0.2,0,{out:0}); });
it('fisch','Fisch auf dem Brett',0.42,0.2,g=>{ bx(g,0.76,0.06,0.36,0xa8704a,0,0.03,0); sp(g,0.13,0x8d96a8,0,0.1,0,{s:[2.2,0.6,0.9]}); add(g,new T.ConeGeometry(0.1,0.16,3),0x8d96a8,0.33,0.1,0,{r:[0,0,-RX],s:[1,1,0.4]}); sp(g,0.02,0x22222c,-0.2,0.13,0.06,{out:0}); [0.04,-0.04].forEach(x=>sp(g,0.03,0x4aa35a,x-0.1,0.12,-0.14,{s:[2,0.4,1]})); },{flat:true});
it('pastete','Pastete',0.3,0.28,g=>{ cy(g,0.28,0.24,0.18,0xc8843a,0,0.09,0,{},18); cy(g,0.27,0.27,0.04,0xe0a860,0,0.2,0,{},18); for(let i=0;i<4;i++) bx(g,0.05,0.02,0.3,0xa8641e,0,0.225,0,{r:[0,i*Math.PI/4,0],out:0}); });
it('kuerbis','Kürbis',0.3,0.46,g=>{ for(let i=0;i<6;i++){ const a=i/6*Math.PI*2; sp(g,0.15,0xe0703a,Math.cos(a)*0.1,0.17,Math.sin(a)*0.1,{s:[0.8,1,1.1],r:[0,-a,0]}); } cy(g,0.03,0.05,0.12,0x4a6a20,0,0.38,0); });
more('vorraete','zwiebelzopf,kohlkopf,rueben,eierkorb,fisch,pastete,kuerbis');

/* ---------- Thronsaal ---------- */
it('lorbeerkranz','Lorbeerkranz',0.26,0.12,g=>{ for(let i=0;i<12;i++){ const a=i/12*Math.PI*1.7+0.3; sp(g,0.05,i%2?0x6aa83a:0x4a8a3a,Math.cos(a)*0.18,0.04,Math.sin(a)*0.18,{s:[1.8,0.4,0.8],r:[0,-a,0]}); } sp(g,0.04,0xf2c14e,0.18*Math.cos(0.15),0.05,-0.03,{out:0}); },{flat:true});
it('glocke','Tischglocke',0.16,0.46,g=>{ add(g,new T.CylinderGeometry(0.06,0.15,0.24,14,1,true),0xd9a84a,0,0.12,0,{m:{side:T.DoubleSide,metalness:0.4,roughness:0.35}}); cy(g,0.06,0.06,0.04,0xd9a84a,0,0.25,0); cy(g,0.03,0.04,0.16,0x6a1a26,0,0.35,0); sp(g,0.04,0x6a1a26,0,0.45,0); });
it('karaffe','Weinkaraffe',0.18,0.74,g=>{ sp(g,0.17,0x8a1f3a,0,0.2,0,{s:[1,1.1,1],m:{transparent:true,opacity:0.8,roughness:0.15}}); cy(g,0.05,0.08,0.3,0xcfe0ff,0,0.48,0,{m:glass}); sp(g,0.05,0xd9a84a,0,0.67,0); add(g,new T.TorusGeometry(0.1,0.015,5,14),0xd9a84a,0,0.36,0,{r:[RX,0,0],out:0}); });
it('prunkteller','Prunkteller',0.36,0.5,g=>{ cy(g,0.3,0.3,0.04,0xd9a84a,0,0.42,-0.05,{r:[1.3,0,0],m:{metalness:0.4,roughness:0.35}},22); cy(g,0.2,0.2,0.01,0x6a1a26,0,0.43,-0.02,{r:[1.3,0,0],out:0},18); bx(g,0.3,0.06,0.2,0x3a2416,0,0.03,0); stick(g,[0,0.06,0.06],[0,0.3,-0.1],0.02,0x3a2416); });
it('pfauenfedern','Pfauenfedern',0.18,1.1,g=>{ cy(g,0.13,0.1,0.34,0x24427a,0,0.17,0); for(let i=0;i<4;i++){ const a=(i-1.5)*0.25; stick(g,[0,0.3,0],[Math.sin(a)*0.3,1.0,0],0.01,0xd8c8a0); sp(g,0.08,0x1f6a7a,Math.sin(a)*0.3,1.0,0,{s:[0.7,1.2,0.2]}); sp(g,0.035,0x24427a,Math.sin(a)*0.3,1.0,0.015,{s:[0.7,1.1,0.3],out:0}); } });
more('schatz','lorbeerkranz,prunkteller'); more('zierde','glocke,karaffe,pfauenfedern');
it('schachbrett','Schachbrett',0.4,0.12,g=>{ bx(g,0.72,0.08,0.72,0x4a2e20,0,0.04,0); for(let a=0;a<4;a++) for(let b=0;b<4;b++) bx(g,0.15,0.012,0.15,(a+b)%2?0xf4ece0:0x2a2230,-0.225+a*0.15,0.085,-0.225+b*0.15,{out:0}); },{flat:true});
it('schalmei','Schalmei',0.36,0.14,g=>{ cy(g,0.035,0.06,0.6,0x8c5a32,0,0.07,0,{r:[0,0,RX]}); cy(g,0.06,0.13,0.14,0x6a4128,0.36,0.07,0,{r:[0,0,-RX]}); [-0.12,0,0.12].forEach(x=>sp(g,0.018,0x2a1f3d,x,0.115,0,{out:0})); cy(g,0.015,0.015,0.1,0xd9a84a,-0.34,0.07,0,{r:[0,0,RX]}); },{flat:true});
it('tamburin','Schellentrommel',0.3,0.12,g=>{ cy(g,0.27,0.27,0.1,0x8c5a32,0,0.05,0,{},20); cy(g,0.25,0.25,0.01,0xf2e2b8,0,0.1,0,{out:0},20); for(let i=0;i<6;i++){ const a=i/6*TAU; cy(g,0.05,0.05,0.02,0xd9a84a,Math.cos(a)*0.28,0.05,Math.sin(a)*0.28,{r:[RX,0,a],out:0}); } },{flat:true});
it('kroenungskissen','Krönungskissen',0.36,0.22,g=>{ bx(g,0.62,0.16,0.62,0x8a1f2a,0,0.09,0,{s:[1,1,1]}); sp(g,0.3,0x8a1f2a,0,0.12,0,{s:[1.05,0.32,1.05],out:0.02}); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>sp(g,0.05,0xd9a84a,a*0.31,0.1,b*0.31,{s:[1,1.6,1]})); });
it('silberkanne','Silberkanne',0.2,0.62,g=>{ cy(g,0.12,0.15,0.08,0xc8cdd8,0,0.04,0); sp(g,0.16,0xd8dee8,0,0.24,0,{s:[1,1.2,1],m:{metalness:0.5,roughness:0.3}}); cy(g,0.06,0.1,0.2,0xd8dee8,0,0.48,0); stick(g,[0.12,0.3,0],[0.26,0.52,0],0.03,0xc8cdd8); add(g,new T.TorusGeometry(0.1,0.025,6,12,Math.PI),0xc8cdd8,-0.16,0.32,0,{r:[0,0,RX]}); });
it('brokatballen','Brokatballen',0.38,0.3,g=>{ cy(g,0.14,0.14,0.7,0x24427a,0,0.14,0,{r:[0,0,RX]}); for(let k=0;k<4;k++) cy(g,0.145,0.145,0.04,0xd9a84a,-0.24+k*0.16,0.14,0,{r:[0,0,RX],out:0}); cy(g,0.03,0.03,0.78,0x4a2e20,0,0.14,0,{r:[0,0,RX]}); },{flat:true});
more('zierde','schachbrett,schalmei,tamburin,kroenungskissen,brokatballen'); more('schatz','silberkanne');

/* ---------- Schmiede ---------- */
it('dolch','Dolch',0.26,0.1,g=>{ add(g,new T.ConeGeometry(0.05,0.36,4),0xc8d0dc,0.14,0.04,0,{r:[0,0,-RX],s:[1,1,0.35]}); bx(g,0.04,0.04,0.2,0x6a4128,-0.06,0.04,0); bx(g,0.18,0.05,0.05,0x6a4128,-0.17,0.04,0); sp(g,0.035,0xd9a84a,-0.27,0.04,0,{out:0}); },{flat:true});
it('streitkolben','Streitkolben',0.34,0.24,g=>{ cy(g,0.03,0.03,0.6,0x6a4128,-0.08,0.08,0,{r:[0,0,RX]}); sp(g,0.11,0x55586a,0.26,0.11,0); for(let i=0;i<6;i++){ const a=i/6*Math.PI*2; add(g,new T.ConeGeometry(0.04,0.1,4),0x8d96a8,0.26,0.11+Math.cos(a)*0.11,Math.sin(a)*0.11,{r:[a,0,0]}); } });
it('sporen','Sporen',0.22,0.16,g=>{ [-0.09,0.09].forEach(x=>{ add(g,new T.TorusGeometry(0.09,0.02,5,14,Math.PI),0xb8c2d0,x,0.03,0,{r:[RX,0,0],out:0.01}); add(g,new T.TorusGeometry(0.04,0.01,4,8),0xd9a84a,x,0.06,0.11,{out:0}); }); });
it('giesskelle','Gießkelle',0.3,0.2,g=>{ cy(g,0.13,0.09,0.12,0x3a3a46,0.15,0.06,0,{},12); cy(g,0.1,0.1,0.01,0xff8a2a,0.15,0.115,0,{out:0,m:{emissive:0xff6a1a,emissiveIntensity:0.5}}); stick(g,[0.02,0.1,0],[-0.3,0.14,0],0.025,0x55586a); });
it('gussform','Gussform',0.28,0.16,g=>{ bx(g,0.46,0.12,0.34,0x6e6880,0,0.06,0); [-0.1,0.1].forEach(x=>bx(g,0.12,0.01,0.22,0x3a3448,x,0.125,0,{out:0})); });
Object.assign(STACK,{gussform:{step:0,max:3}});
it('feile','Feile',0.24,0.08,g=>{ bx(g,0.34,0.03,0.06,0x8d96a8,0.06,0.02,0); for(let i=0;i<6;i++) bx(g,0.01,0.032,0.062,0x55586a,-0.06+i*0.05,0.021,0,{out:0}); cy(g,0.03,0.03,0.14,0x8c5a32,-0.18,0.03,0,{r:[0,0,RX]}); },{flat:true});
it('armschiene','Armschiene',0.24,0.2,g=>{ cy(g,0.09,0.07,0.36,0xb8c2d0,0,0.09,0,{r:[0,0,RX],m:{metalness:0.4,roughness:0.4}},12); [-0.1,0.1].forEach(x=>cy(g,0.095,0.095,0.03,0x6a4128,x,0.09,0,{r:[0,0,RX],out:0},12)); });
more('waffen','dolch,streitkolben'); more('werkzeug','sporen,giesskelle,gussform,feile'); more('gewand','armschiene');

/* ---------- Zauberturm ---------- */
it('zauberstab','Zauberstab',0.24,0.08,g=>{ stick(g,[-0.24,0.03,0],[0.22,0.03,0],0.02,0x3a2416); sp(g,0.04,0xb8a0ee,0.24,0.03,0,{out:0,m:{emissive:0x8a63c9,emissiveIntensity:0.7}}); },{flat:true});
it('federkiel','Federkiel',0.22,0.1,g=>{ sp(g,0.12,0xf4f0e8,0.06,0.05,-0.02,{s:[2,0.35,0.75],r:[0,0.3,0]}); stick(g,[-0.18,0.03,0.06],[0.24,0.03,-0.07],0.008,0xd8c8a0); },{flat:true});
it('zauberhut','Zauberhut',0.3,0.72,g=>{ cy(g,0.3,0.3,0.03,0x2a2a6a,0,0.015,0,{},20); add(g,new T.ConeGeometry(0.18,0.62,14),0x2a2a6a,0.03,0.33,0,{r:[0,0,-0.12]}); [[0.05,0.2,0.16],[-0.06,0.38,0.11]].forEach(([x,y,z])=>sp(g,0.03,0xf2cf4e,x,y,z,{out:0})); });
it('froschglas','Froschglas',0.17,0.5,g=>{ cy(g,0.15,0.15,0.36,0xcfe8c0,0,0.18,0,{m:glass},14); sp(g,0.07,0x6aa83a,0,0.08,0,{s:[1,0.6,1.2]}); [-0.03,0.03].forEach(x=>sp(g,0.025,0x6aa83a,x,0.12,0.04,{out:0})); cy(g,0.16,0.16,0.06,0x8c5a32,0,0.39,0); });
it('mondglobus','Mondglobus',0.22,0.62,g=>{ cy(g,0.14,0.16,0.06,0x3a2416,0,0.03,0); stick(g,[0,0.06,0],[0,0.2,0],0.025,0x3a2416); sp(g,0.2,0xd8d4c8,0,0.4,0); [[0.08,0.48,0.14],[-0.1,0.36,0.13],[0.02,0.3,0.18]].forEach(([x,y,z])=>sp(g,0.04,0xb8b4a8,x,y,z,{out:0})); });
it('eule','Eulenfigur',0.18,0.5,g=>{ sp(g,0.15,0x8c6238,0,0.2,0,{s:[1,1.3,0.9]}); sp(g,0.11,0x8c6238,0,0.4,0); [-0.05,0.05].forEach(x=>{ sp(g,0.04,0xf2cf4e,x,0.42,0.08,{out:0}); sp(g,0.018,0x22222c,x,0.42,0.11,{out:0}); add(g,new T.ConeGeometry(0.03,0.08,4),0x8c6238,x*1.6,0.52,0); }); sp(g,0.08,0xd9b88a,0,0.18,0.1,{s:[1,1.4,0.4],out:0}); });
it('alraune','Alraune im Topf',0.2,0.6,g=>{ cy(g,0.16,0.12,0.24,0x8a5a3a,0,0.12,0); sp(g,0.07,0xc8a878,0,0.3,0,{s:[1,1.2,1]}); [-0.02,0.02].forEach(x=>sp(g,0.012,0x22222c,x,0.32,0.06,{out:0})); for(let i=0;i<5;i++){ const a=i/5*Math.PI*2; sp(g,0.07,0x4a8a3a,Math.cos(a)*0.06,0.48,Math.sin(a)*0.06,{s:[0.5,1.6,0.3],r:[0,-a,0.4]}); } });
it('phiolen','Phiolenständer',0.26,0.5,g=>{ bx(g,0.46,0.06,0.16,0x6a4128,0,0.03,0); bx(g,0.46,0.04,0.16,0x6a4128,0,0.3,0); [0xe0526a,0x6fbf6a,0x4d8fe0,0xf2cf4e].forEach((c,i)=>{ const x=-0.165+i*0.11; cy(g,0.035,0.035,0.38,0xdff4ff,x,0.25,0,{m:glass},8); cy(g,0.03,0.03,0.18,c,x,0.15,0,{out:0},8); }); });
it('kerzenbund','Wachskerzen',0.22,0.5,g=>{ [[-0.08,0.36],[0.06,0.48],[0.0,0.26],[0.1,0.3]].forEach(([x,h],i)=>{ cy(g,0.045,0.045,h,0xf4ead8,x,h/2,(i%2-0.5)*0.08,{},10); sp(g,0.03,0xffc860,x,h+0.04,(i%2-0.5)*0.08,{s:[0.7,1.4,0.7],out:0,m:{emissive:0xffa020,emissiveIntensity:0.8}}); }); cy(g,0.16,0.18,0.04,0x8d96a8,0,0.02,0); });
more('wissen','zauberstab,federkiel,zauberhut,froschglas,mondglobus,eule,alraune,phiolen,kerzenbund');

/* ---------- Material-Klang ---------- */
if(window.HSM_MAT) HSM_MAT({
  glas:'zuckerstreuer,salzpfeffer,milkshake,limo,salzstangen,duftstaebchen,wattedose,murmeln,karaffe,froschglas,phiolen,nagellack',
  holz:'xylophon,bonsai,knabberschale,zauberstab,prunkteller',
  metall:'dolch,streitkolben,sporen,giesskelle,gussform,feile,armschiene,glocke',
  stoff:'pulli,kleid,springseil',
  papier:'donuts,pommes,saft,disketten,brettspiel,taschentuecher,faecher'
});
})();
