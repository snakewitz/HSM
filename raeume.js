'use strict';
/* =========================================================
   Eigene Items je Raum, Sets, Einrasten, Material-Sounds,
   Fach-fertig-Moment und Nahansicht für Schränke
   ========================================================= */
(()=>{
const RX=Math.PI/2;
const item=(key,name,r,h,build,o)=>{ ITEMDEF[key]=Object.assign({name,r,h,build},o||{}); };
const colors=(key,base,others)=>{ VARIANTS[key]=[{},...pairs(base,others)]; };
const wallItem=(key,name,list)=>{ VARIANTS[key]=list; ITEMDEF[key]=Object.assign({name,wall:true},list[0]); };
const ring=(g,r,t,c,x,y,z,flat)=>add(g,new T.TorusGeometry(r,t,6,20),c,x,y,z,{r:flat?[RX,0,0]:[0,0,0],out:0.015});

/* ---------- Sets: jedes Teil ist ein bisschen größer, hat i+1 Punkte und eine eigene Farbe ---------- */
const SETS={};
const RAINBOW=[0xe0526a,0xf29a4a,0xf2cf4e,0x6fbf6a,0x4d8fe0];
const dots=(g,n,y,z)=>{ for(let k=0;k<n;k++) sp(g,0.022,0xfff7ea,(k-(n-1)/2)*0.056,y,z,{out:0,cast:false}); };
function set(key,name,n,style,palette){
  const list=[];
  for(let i=0;i<n;i++){
    const c=(palette||RAINBOW)[i%5], s=0.82+i*0.08; let h, r, build;
    if(style==='jar'){ r=0.19; h=0.5*s+0.12; build=g=>{ cy(g,0.16,0.16,0.4*s,c,0,0.2*s,0,{},14); cy(g,0.17,0.17,0.09,0x8c6238,0,0.4*s+0.045,0); bx(g,0.22,0.13,0.02,0xfff7ea,0,0.22*s,0.16,{out:0}); dots(g,i+1,0.09*s,0.17); }; }
    else if(style==='book'){ r=0.16; h=0.66*s+0.1; build=g=>{ bx(g,0.22,0.74*s,0.5,c,0,0.37*s,0); [0.12,0.62].forEach(f=>bx(g,0.23,0.035,0.51,0xf2c14e,0,0.74*s*f,0,{out:0})); dots(g,i+1,0.3*s,0.26); }; }
    else if(style==='bottle'){ r=0.17; h=0.62*s+0.12; build=g=>{ cy(g,0.14,0.15,0.36*s,c,0,0.18*s,0,{},14); cy(g,0.055,0.09,0.16,c,0,0.36*s+0.07,0); sp(g,0.08,0xf2c14e,0,0.36*s+0.21,0); dots(g,i+1,0.12*s,0.155); }; }
    else if(style==='doll'){ r=0.1+i*0.035; h=0.34+i*0.13; const q=h/0.62; build=g=>{ sp(g,0.19*q,c,0,0.2*q,0,{s:[1,1.15,1]}); sp(g,0.13*q,c,0,0.45*q,0); sp(g,0.09*q,0xf6d2b4,0,0.45*q,0.075*q,{s:[1,1,0.6],out:0}); [-0.035,0.035].forEach(x=>sp(g,0.014*q,0x2a1f3d,x*q,0.46*q,0.135*q,{out:0})); sp(g,0.07*q,0xfff3d6,0,0.19*q,0.17*q,{s:[1,1.2,0.4],out:0}); }; }
    else if(style==='cup'){ r=0.18; h=0.36*s+0.08; build=g=>{ cy(g,0.13,0.15,0.04,c,0,0.02,0); cy(g,0.035,0.035,0.14*s,c,0,0.1*s,0); cy(g,0.16,0.08,0.22*s,c,0,0.26*s,0); ring(g,0.15,0.018,0xf2c14e,0,0.36*s,0,true); dots(g,i+1,0.27*s,0.15); }; }
    else { r=0.3; h=0.2; build=g=>{ cy(g,0.035,0.035,0.5*s,0x8c5a32,0,0.08,0.07,{r:[RX,0,0]}); bx(g,0.26*s,0.14*s,0.15*s,c,0,0.08,-0.22*s); dots(g,i+1,0.17*s,-0.22*s); }; }
    list.push({r,h,build});
  }
  VARIANTS[key]=list; ITEMDEF[key]=Object.assign({name},list[0]);
  SETS[key]={n,name};
}
set('gewuerz','Gewürzglas',5,'jar');
set('reihe','Buchreihe',5,'book');
set('dvd','Filmreihe',5,'book',[0x35286b,0x5a3fa0,0x8a52c0,0xc05ab0,0xf07aa0]);
set('badeoel','Badeöl',4,'bottle',[0x7fd0d8,0x8fb8f0,0xb8a0ee,0xf2a8d0]);
set('matroschka','Matroschka',4,'doll');
set('flakon','Duftflakon',4,'bottle',[0xb8323c,0x8a52aa,0x2f6fb0,0x2f7a52]);
set('vorrat','Vorratstopf',5,'jar',[0xc07a50,0xb06a44,0xa05a3a,0x8c4c32,0x74402a]);
set('wappenbecher','Wappenbecher',4,'cup',[0xb8323c,0x2f4fa0,0x2f7a52,0x6a3a8a]);
set('meisterhammer','Schmiedehammer',4,'hammer',[0xb8c2d0,0x8d96a8,0x6c7488,0x50566a]);
set('foliant','Chronikband',5,'book',[0x6a1f28,0x7a4a20,0x2f5a3a,0x1f4a7a,0x3a2a6a]);

/* ---------- Schlafzimmer ---------- */
item('jeans','Jeans',0.4,0.24,g=>{ bx(g,0.6,0.1,0.66,0x4d74b0,0,0.05,0); bx(g,0.56,0.1,0.5,0x5a86c6,0,0.15,0.05); bx(g,0.56,0.02,0.07,0x8c5a32,0,0.21,-0.16,{out:0}); },{flat:true});
colors('jeans',[0x4d74b0,0x5a86c6],[[0x30343f,0x42485a],[0x8a9ab8,0xa8b8d0]]);
item('buegel','Kleiderbügel',0.34,0.1,g=>{ stick(g,[-0.3,0.04,0.1],[0,0.04,-0.1],0.025,0xc99a63); stick(g,[0,0.04,-0.1],[0.3,0.04,0.1],0.025,0xc99a63); stick(g,[-0.3,0.04,0.1],[0.3,0.04,0.1],0.02,0xc99a63); add(g,new T.TorusGeometry(0.07,0.015,5,12,Math.PI*1.4),0x8d96a8,0,0.04,-0.17,{r:[RX,0,0],out:0}); },{flat:true});
item('schmuckkasten','Schmuckkästchen',0.3,0.36,g=>{ bx(g,0.46,0.2,0.32,0xf2a8c4,0,0.1,0); bx(g,0.48,0.07,0.34,0xf7c4d8,0,0.23,0); sp(g,0.045,0xf2c14e,0,0.3,0); ring(g,0.07,0.015,0xf2c14e,0,0.14,0.17); });
item('brille','Brille',0.28,0.1,g=>{ [-0.13,0.13].forEach(x=>{ ring(g,0.1,0.018,0x35286b,x,0.03,0,true); cy(g,0.09,0.09,0.01,0xcfeaff,x,0.03,0,{out:0},14); }); bx(g,0.07,0.02,0.02,0x35286b,0,0.04,0,{out:0}); },{flat:true});
item('tagebuch','Tagebuch',0.3,0.14,g=>{ bx(g,0.4,0.1,0.52,0xc05ab0,0,0.05,0); bx(g,0.36,0.06,0.5,0xfff3d6,0.03,0.055,0,{out:0}); bx(g,0.1,0.02,0.14,0xf2c14e,0.17,0.11,0); sp(g,0.05,0xfff7ea,-0.02,0.11,-0.08,{s:[1,0.3,1],out:0}); },{flat:true});
/* ---------- Küche ---------- */
item('messerblock','Messerblock',0.3,0.62,g=>{ bx(g,0.34,0.4,0.3,0xc99a63,0,0.2,0); [-0.09,0,0.09].forEach((x,i)=>{ bx(g,0.05,0.16+i*0.02,0.07,0x30343f,x,0.48+i*0.01,0); bx(g,0.06,0.03,0.08,0xd8dee8,x,0.41,0,{out:0}); }); });
item('mixer','Standmixer',0.3,0.82,g=>{ bx(g,0.34,0.2,0.32,0xe0526a,0,0.1,0); cy(g,0.17,0.12,0.44,0xcfeaff,0,0.43,0,{},14); cy(g,0.11,0.1,0.16,0xf29ab0,0,0.3,0,{out:0},14); cy(g,0.18,0.18,0.07,0x30343f,0,0.69,0); sp(g,0.04,0xfff7ea,0,0.1,0.17,{out:0}); });
item('brett','Schneidebrett',0.45,0.14,g=>{ bx(g,0.62,0.07,0.42,0xd9a866,0,0.035,0); ring(g,0.06,0.022,0xc08a48,0.36,0.035,0,true); sp(g,0.09,0xe0425a,-0.12,0.13,0.03); sp(g,0.07,0x6fbf6a,0.08,0.11,-0.06,{s:[1.6,0.8,0.8]}); },{flat:true});
item('loeffel','Kochlöffel-Becher',0.24,0.72,g=>{ cy(g,0.17,0.15,0.28,0x5fa79a,0,0.14,0); [[-0.1,0xc99a63],[0,0xd8dee8],[0.1,0x8c5a32]].forEach(([x,c],i)=>{ stick(g,[x*0.3,0.18,0],[x*1.6,0.58,0],0.022,c); sp(g,0.065,c,x*1.7,0.63,0,{s:[1,1.3,0.45]}); }); });
item('nudeln','Nudelglas',0.22,0.72,g=>{ cy(g,0.17,0.17,0.56,0xdff4ff,0,0.28,0,{},14); for(let i=0;i<6;i++) cy(g,0.022,0.022,0.5,0xf2cf4e,Math.cos(i)*0.09,0.27,Math.sin(i)*0.09,{out:0}); cy(g,0.18,0.18,0.08,0xc0554a,0,0.6,0); });
item('waffeleisen','Waffeleisen',0.4,0.24,g=>{ cy(g,0.34,0.36,0.1,0x30343f,0,0.05,0,{},20); cy(g,0.3,0.34,0.09,0x42485a,0,0.15,0,{},20); bx(g,0.12,0.06,0.2,0xe0526a,0,0.13,0.38); });
/* ---------- Wohnzimmer ---------- */
item('controller','Controller',0.3,0.18,g=>{ bx(g,0.42,0.09,0.2,0x35286b,0,0.06,0); [-0.19,0.19].forEach(x=>sp(g,0.11,0x35286b,x,0.06,0.09,{s:[1,0.6,1.4]})); cy(g,0.04,0.04,0.05,0x8d96a8,-0.13,0.13,0); [0xe0526a,0x6fbf6a,0xf2cf4e].forEach((c,i)=>sp(g,0.025,c,0.09+i*0.045,0.12,i===1?-0.04:0.01,{out:0})); },{flat:true});
colors('controller',[0x35286b],[[0xe0526a]]);
item('konsole','Spielkonsole',0.45,0.24,g=>{ bx(g,0.66,0.16,0.44,0x30343f,0,0.09,0); bx(g,0.66,0.035,0.44,0x4d8fe0,0,0.19,0); bx(g,0.3,0.015,0.03,0x14101f,-0.1,0.1,0.225,{out:0}); sp(g,0.022,0x7dffa8,0.24,0.1,0.225,{out:0}); },{flat:true});
item('plattenspieler','Plattenspieler',0.46,0.32,g=>{ bx(g,0.74,0.16,0.56,0x8c6238,0,0.08,0); cy(g,0.23,0.23,0.03,0x14101f,-0.07,0.18,0,{},24); cy(g,0.07,0.07,0.035,0xe0526a,-0.07,0.185,0,{out:0}); stick(g,[0.27,0.19,-0.17],[0.08,0.21,0.08],0.016,0xd8dee8); sp(g,0.04,0xd8dee8,0.27,0.2,-0.18); });
item('chips','Chipsschale',0.32,0.3,g=>{ cy(g,0.3,0.18,0.18,0xe0526a,0,0.09,0,{},18); for(let i=0;i<9;i++) sp(g,0.085,0xf6cc62,Math.cos(i*2.3)*0.16*(i%3?1:0.3),0.2+(i%2)*0.03,Math.sin(i*2.3)*0.16,{s:[1,0.35,1],out:0.012}); });
item('sofakissen','Sofakissen',0.34,0.26,g=>{ sp(g,0.34,0xf29a4a,0,0.13,0,{s:[1,0.38,1]}); sp(g,0.06,0xfff3d6,0,0.26,0,{s:[1,0.5,1],out:0}); ring(g,0.22,0.018,0xfff3d6,0,0.22,0,true); },{flat:true});
colors('sofakissen',[0xf29a4a],[[0x6fbf6a],[0x4d8fe0],[0xc05ab0]]);
/* ---------- Badezimmer ---------- */
item('creme','Cremedose',0.22,0.2,g=>{ cy(g,0.18,0.18,0.12,0x8fb8f0,0,0.06,0,{},18); cy(g,0.19,0.19,0.06,0xf2f2f7,0,0.15,0,{},18); sp(g,0.05,0x4d8fe0,0,0.185,0,{s:[1,0.2,1],out:0}); });
colors('creme',[0x8fb8f0],[[0xf2a8d0],[0x8fe0b0]]);
item('zahnpasta','Zahnpasta',0.32,0.14,g=>{ cy(g,0.085,0.05,0.46,0xf2f2f7,0,0.085,0,{r:[0,0,RX]}); bx(g,0.14,0.11,0.1,0xe0526a,0.04,0.085,0.04,{out:0}); cy(g,0.045,0.045,0.09,0x4d8fe0,-0.27,0.085,0,{r:[0,0,RX]}); },{flat:true});
item('rasierer','Rasierer',0.24,0.12,g=>{ cy(g,0.035,0.035,0.34,0x4d8fe0,0,0.05,0.04,{r:[RX,0,0]}); bx(g,0.18,0.06,0.09,0xd8dee8,0,0.06,-0.16); },{flat:true});
item('schwamm','Badeschwamm',0.26,0.26,g=>{ sp(g,0.22,0xf2cf4e,0,0.13,0,{s:[1,0.6,0.8]}); for(let i=0;i<7;i++) sp(g,0.028,0xc9a030,Math.cos(i*1.9)*0.12,0.25,Math.sin(i*1.9)*0.08,{out:0,cast:false}); });
colors('schwamm',[0xf2cf4e,0xc9a030],[[0xf2a8d0,0xc87aa8]]);
item('waage','Personenwaage',0.42,0.12,g=>{ bx(g,0.62,0.08,0.62,0xd8dee8,0,0.04,0); cy(g,0.13,0.13,0.02,0xfff7ea,0,0.09,-0.14,{},18); bx(g,0.015,0.01,0.11,0xe0526a,0,0.105,-0.17,{out:0}); },{flat:true});
item('badesalz','Badesalz',0.22,0.46,g=>{ cy(g,0.17,0.17,0.32,0xdff4ff,0,0.16,0,{},14); cy(g,0.14,0.14,0.2,0xf2a8d0,0,0.11,0,{out:0},14); cy(g,0.12,0.14,0.08,0xc99a63,0,0.36,0); ring(g,0.13,0.02,0x8a63c9,0,0.3,0,true); });
item('lippenstift','Lippenstift',0.1,0.36,g=>{ cy(g,0.07,0.07,0.18,0xf2c14e,0,0.09,0); cy(g,0.05,0.05,0.1,0x30343f,0,0.23,0); cy(g,0.015,0.045,0.09,0xd83a5a,0,0.32,0); });
colors('lippenstift',[0xd83a5a],[[0xf0789a],[0x9a2a4a]]);
/* ---------- Kinderzimmer ---------- */
item('ranzen','Schulranzen',0.38,0.72,g=>{ bx(g,0.56,0.6,0.3,0x4d8fe0,0,0.3,0); bx(g,0.58,0.24,0.34,0xf2cf4e,0,0.52,0); bx(g,0.3,0.16,0.04,0xe0526a,0,0.2,0.17); ring(g,0.08,0.022,0x30343f,0,0.66,0); });
item('puzzle','Puzzle',0.45,0.1,g=>{ bx(g,0.7,0.05,0.54,0xfff3d6,0,0.025,0); [[-0.17,-0.13,0xe0526a],[0.17,-0.13,0x4d8fe0],[-0.17,0.13,0x6fbf6a],[0.19,0.15,0xf2cf4e]].forEach(([x,z,c])=>{ bx(g,0.3,0.03,0.22,c,x,0.065,z,{out:0.012}); sp(g,0.045,c,x*0.15,0.065,z,{s:[1,0.4,1],out:0}); }); },{flat:true});
item('ringturm','Ringturm',0.28,0.68,g=>{ cy(g,0.24,0.26,0.06,0xc99a63,0,0.03,0); cy(g,0.03,0.03,0.56,0xc99a63,0,0.32,0); RAINBOW.forEach((c,i)=>ring(g,0.18-i*0.022,0.06,c,0,0.11+i*0.11,0,true)); sp(g,0.06,0xe0526a,0,0.64,0); });
item('kreisel','Brummkreisel',0.26,0.48,g=>{ cy(g,0.24,0.02,0.2,0x8a63c9,0,0.1,0,{},18); cy(g,0.08,0.24,0.14,0xf29a4a,0,0.27,0,{},18); cy(g,0.03,0.03,0.12,0x30343f,0,0.4,0); ring(g,0.23,0.025,0xf2cf4e,0,0.2,0,true); });
item('malbuch','Malbuch',0.4,0.12,g=>{ bx(g,0.52,0.05,0.66,0xfff7ea,0,0.025,0); sp(g,0.12,0xf2cf4e,-0.08,0.05,-0.12,{s:[1,0.12,1],out:0}); bx(g,0.24,0.012,0.16,0x6fbf6a,0.06,0.056,0.14,{out:0}); stick(g,[0.12,0.09,-0.25],[0.22,0.09,0.14],0.028,0xe0526a); },{flat:true});
item('nachtlicht','Nachtlicht',0.24,0.56,g=>{ cy(g,0.14,0.18,0.1,0x35286b,0,0.05,0); sp(g,0.2,0xfff0b0,0,0.3,0,{m:{emissive:0xffd23f,emissiveIntensity:0.55}}); [-0.06,0.06].forEach(x=>sp(g,0.022,0x2a1f3d,x,0.33,0.19,{out:0})); add(g,new T.OctahedronGeometry(0.07),0xf2c14e,0,0.54,0,{out:0.012}); });

/* ---------- Wandbilder: je Raum eigene Motive ---------- */
const bg=(g,w,h,c)=>{ g.fillStyle=c; g.fillRect(0,0,w,h); };
const disc=(g,x,y,r,c)=>{ g.fillStyle=c; g.beginPath(); g.arc(x,y,r,0,TAU); g.fill(); };
const tri=(g,c,...p)=>{ g.fillStyle=c; g.beginPath(); g.moveTo(p[0],p[1]); for(let i=2;i<p.length;i+=2) g.lineTo(p[i],p[i+1]); g.fill(); };
wallItem('poster','Poster',[
  framed(1.1,1.5,(g,w,h)=>{ bg(g,w,h,'#2a2450'); disc(g,w*.5,h*.4,w*.28,'#fff0b0'); disc(g,w*.62,h*.34,w*.24,'#2a2450'); for(let i=0;i<14;i++) disc(g,(i*37)%w,(i*23)%h,1.3,'#fff'); },0xf2f2f7),
  framed(1.4,1.1,(g,w,h)=>{ bg(g,w,h,'#f7c8d8'); ['#e0526a','#f29a4a','#f2cf4e','#6fbf6a','#4d8fe0'].forEach((c,i)=>{ g.strokeStyle=c; g.lineWidth=w*.05; g.beginPath(); g.arc(w*.5,h*.85,w*(.4-i*.055),Math.PI,TAU); g.stroke(); }); },0xc99a63),
  framed(1.2,1.2,(g,w,h)=>{ bg(g,w,h,'#bfe8e0'); [[.3,.4],[.65,.3],[.5,.7]].forEach(([x,y])=>{ disc(g,w*x-w*.07,h*y,w*.09,'#e0526a'); disc(g,w*x+w*.07,h*y,w*.09,'#e0526a'); tri(g,'#e0526a',w*x-w*.155,h*y+h*.03,w*x+w*.155,h*y+h*.03,w*x,h*y+h*.19); }); },0x8a63c9)]);
wallItem('kuechenbild','Küchenbild',[
  framed(1.1,1.3,(g,w,h)=>{ bg(g,w,h,'#fdf3d8'); disc(g,w*.5,h*.55,w*.28,'#f29a4a'); disc(g,w*.5,h*.55,w*.21,'#f6b866'); g.fillStyle='#6fbf6a'; g.fillRect(w*.48,h*.2,w*.05,h*.14); disc(g,w*.6,h*.23,w*.08,'#6fbf6a'); },0x5fa79a),
  framed(1.5,1.0,(g,w,h)=>{ bg(g,w,h,'#8fc9bd'); [.25,.5,.75].forEach((x,i)=>{ g.fillStyle=['#e0526a','#f2cf4e','#fff7ea'][i]; g.fillRect(w*x-w*.09,h*.4,w*.18,h*.3); g.fillStyle='#35286b'; g.fillRect(w*x-w*.1,h*.33,w*.2,h*.08); }); },0xc99a63),
  framed(1.0,1.0,(g,w,h)=>{ bg(g,w,h,'#f7d9a8'); disc(g,w*.5,h*.52,w*.3,'#fff'); disc(g,w*.5,h*.52,w*.12,'#f2b83a'); },0xc0554a),
  framed(1.2,1.2,(g,w,h)=>{ bg(g,w,h,'#f6b8c0'); disc(g,w*.38,h*.62,w*.16,'#c0283a'); disc(g,w*.64,h*.66,w*.16,'#e0425a'); g.strokeStyle='#4a7a3a'; g.lineWidth=w*.03; g.beginPath(); g.moveTo(w*.38,h*.5); g.lineTo(w*.55,h*.2); g.lineTo(w*.64,h*.52); g.stroke(); },0xf2f2f7)]);
wallItem('badbild','Badezimmerbild',[
  framed(1.3,1.0,(g,w,h)=>{ bg(g,w,h,'#bfe4f8'); disc(g,w*.45,h*.6,w*.18,'#f2cf4e'); disc(g,w*.62,h*.4,w*.11,'#f2cf4e'); tri(g,'#f29a4a',w*.7,h*.4,w*.82,h*.43,w*.7,h*.47); g.fillStyle='#4d8fe0'; g.fillRect(0,h*.72,w,h*.28); },0xf2f2f7),
  framed(1.0,1.4,(g,w,h)=>{ bg(g,w,h,'#35507a'); [[.3,.7,.14],[.6,.5,.19],[.4,.28,.1],[.72,.2,.07]].forEach(([x,y,r])=>{ disc(g,w*x,h*y,w*r,'#bfe4f8'); disc(g,w*(x-r*.3),h*(y-r*.25),w*r*.25,'#fff'); }); },0x8fb8f0),
  framed(1.2,1.2,(g,w,h)=>{ bg(g,w,h,'#fde8d8'); tri(g,'#f29a4a',w*.2,h*.5,w*.4,h*.35,w*.4,h*.65); disc(g,w*.55,h*.5,w*.2,'#f29a4a'); disc(g,w*.64,h*.45,w*.035,'#2a1f3d'); },0x5fa79a)]);
wallItem('kinderbild','Kinderzeichnung',[
  framed(1.3,1.0,(g,w,h)=>{ bg(g,w,h,'#fff'); g.fillStyle='#e0526a'; g.fillRect(w*.3,h*.45,w*.35,h*.4); tri(g,'#8c5a32',w*.25,h*.47,w*.48,h*.18,w*.7,h*.47); disc(g,w*.84,h*.2,w*.09,'#f2cf4e'); g.fillStyle='#6fbf6a'; g.fillRect(0,h*.85,w,h*.15); },0xf2cf4e),
  framed(1.0,1.3,(g,w,h)=>{ bg(g,w,h,'#dff4ff'); tri(g,'#d8dee8',w*.38,h*.65,w*.5,h*.15,w*.62,h*.65); disc(g,w*.5,h*.42,w*.07,'#4d8fe0'); tri(g,'#f29a4a',w*.4,h*.66,w*.6,h*.66,w*.5,h*.92); },0x4d8fe0),
  framed(1.2,1.1,(g,w,h)=>{ bg(g,w,h,'#fff'); disc(g,w*.5,h*.55,w*.26,'#6fbf6a'); disc(g,w*.38,h*.3,w*.1,'#6fbf6a'); disc(g,w*.62,h*.3,w*.1,'#6fbf6a'); disc(g,w*.38,h*.3,w*.04,'#2a1f3d'); disc(g,w*.62,h*.3,w*.04,'#2a1f3d'); },0xe0526a),
  framed(1.1,1.1,(g,w,h)=>{ bg(g,w,h,'#f7c8e8'); for(let i=0;i<6;i++) disc(g,w*.5+Math.cos(i)*w*.2,h*.5+Math.sin(i)*h*.2,w*.11,'#8a63c9'); disc(g,w*.5,h*.5,w*.11,'#f2cf4e'); },0x6fbf6a)]);

/* ---------- Burg: neue Items ---------- */
item('fell','Schaffell',0.55,0.14,g=>{ sp(g,0.45,0xf4ead8,0,0.05,0,{s:[1.2,0.18,0.9]}); [[-0.45,-0.3],[0.45,-0.3],[-0.45,0.3],[0.45,0.3]].forEach(([x,z])=>sp(g,0.14,0xf4ead8,x,0.04,z,{s:[1,0.3,1]})); for(let i=0;i<8;i++) sp(g,0.09,0xfffaee,Math.cos(i*.8)*0.24,0.09,Math.sin(i*.8)*0.18,{s:[1,0.5,1],out:0}); },{flat:true});
item('kamm','Hornkamm',0.26,0.1,g=>{ bx(g,0.42,0.07,0.09,0xe8c795,0,0.04,-0.06); for(let i=0;i<9;i++) bx(g,0.022,0.05,0.14,0xe8c795,-0.18+i*0.045,0.03,0.05,{out:0.01}); },{flat:true});
item('diadem','Diadem',0.26,0.26,g=>{ ring(g,0.2,0.025,0xf2c14e,0,0.03,0,true); [-0.1,0,0.1].forEach((x,i)=>{ cy(g,0.001,0.04,i===1?0.18:0.11,0xf2c14e,x,i===1?0.12:0.08,0.17,{out:0.012},6); sp(g,0.03,i===1?0x4da6ff:0xf2f2f7,x,i===1?0.22:0.15,0.17,{out:0}); }); });
item('kette','Perlenkette',0.28,0.1,g=>{ for(let i=0;i<18;i++){ const a=i/18*TAU; sp(g,0.04,0xfaf0f4,Math.cos(a)*0.22,0.04,Math.sin(a)*0.16,{out:0.01}); } sp(g,0.07,0xb8323c,0,0.05,0.21); },{flat:true});
item('nachttopf','Nachttopf',0.3,0.3,g=>{ cy(g,0.22,0.16,0.26,0xf2f2f7,0,0.13,0,{},16); ring(g,0.22,0.03,0x2f4fa0,0,0.26,0,true); ring(g,0.08,0.025,0xf2f2f7,0.26,0.15,0); });
item('brotlaib','Brotlaib',0.34,0.26,g=>{ sp(g,0.28,0xc08040,0,0.11,0,{s:[1.15,0.5,0.85]}); [-0.13,0,0.13].forEach(x=>bx(g,0.035,0.02,0.24,0xf0d0a0,x,0.245-Math.abs(x)*0.12,0,{r:[0,0.5,0],out:0})); });
item('kaeserad','Käserad',0.34,0.22,g=>{ cy(g,0.32,0.32,0.18,0xf2c14e,0,0.09,0,{},22); bx(g,0.2,0.005,0.02,0xd9992a,0.1,0.183,0,{out:0}); sp(g,0.045,0xd9992a,-0.1,0.18,0.1,{s:[1,0.3,1],out:0}); sp(g,0.03,0xd9992a,0.05,0.18,-0.16,{s:[1,0.3,1],out:0}); },{flat:true});
item('obstkorb','Obstkorb',0.4,0.44,g=>{ cy(g,0.34,0.24,0.2,0xb98650,0,0.1,0,{},14); ring(g,0.34,0.03,0x8c5a32,0,0.2,0,true); [[-0.14,0.02,0xc0283a],[0.13,0.08,0x8fbf4a],[0,-0.13,0xe0425a],[0.04,0.1,0xf2a83a]].forEach(([x,z,c],i)=>sp(g,0.13,c,x,0.26+(i===3?0.07:0),z)); for(let i=0;i<5;i++) sp(g,0.055,0x6a3a8a,-0.08+(i%3)*0.05,0.33-(i>2?0.06:0),-0.02+(i>2?0.04:0),{out:0.012}); });
item('moerser','Mörser',0.24,0.46,g=>{ cy(g,0.2,0.14,0.22,0x8d96a8,0,0.11,0,{},16); cy(g,0.16,0.16,0.02,0x55586a,0,0.225,0,{out:0},16); stick(g,[-0.02,0.14,0],[0.2,0.42,0],0.04,0xb8c2d0); });
item('honigtopf','Honigtopf',0.26,0.48,g=>{ sp(g,0.21,0xe8a83a,0,0.19,0,{s:[1,0.95,1]}); cy(g,0.13,0.15,0.08,0xfff3d6,0,0.39,0); ring(g,0.14,0.018,0xb8323c,0,0.38,0,true); bx(g,0.2,0.14,0.02,0xfff3d6,0,0.19,0.205,{out:0}); sp(g,0.04,0x3a2416,0,0.19,0.22,{out:0}); });
item('reichsapfel','Reichsapfel',0.24,0.56,g=>{ cy(g,0.12,0.16,0.06,0xf2c14e,0,0.03,0); sp(g,0.19,0xf2c14e,0,0.24,0); ring(g,0.19,0.02,0xb8323c,0,0.24,0,true); bx(g,0.035,0.16,0.035,0xf2c14e,0,0.49,0); bx(g,0.11,0.035,0.035,0xf2c14e,0,0.5,0); });
item('fanfare','Fanfare',0.45,0.3,g=>{ cy(g,0.04,0.04,0.62,0xf2c14e,0,0.14,0,{r:[0,0,RX]}); cy(g,0.14,0.04,0.2,0xf2c14e,0.4,0.14,0,{r:[0,0,-RX]},16); sp(g,0.05,0xd9a030,-0.34,0.14,0); bx(g,0.26,0.02,0.24,0xb8323c,0,0.09,0.12,{out:0.012}); },{flat:true});
item('schachfigur','Königsfigur',0.2,0.66,g=>{ cy(g,0.16,0.19,0.08,0x30343f,0,0.04,0); cy(g,0.07,0.13,0.34,0x30343f,0,0.25,0); cy(g,0.11,0.07,0.1,0x30343f,0,0.47,0); bx(g,0.035,0.14,0.035,0xf2c14e,0,0.6,0); bx(g,0.1,0.035,0.035,0xf2c14e,0,0.6,0); });
colors('schachfigur',[0x30343f],[[0xf4ead8]]);
item('blasebalg','Blasebalg',0.45,0.22,g=>{ sp(g,0.26,0x8c5a32,0,0.09,0,{s:[1,0.34,1.2]}); sp(g,0.2,0x4a2a18,0,0.14,0.02,{s:[1,0.3,1.1]}); cy(g,0.025,0.05,0.24,0x55586a,0,0.08,-0.4,{r:[-RX,0,0]}); [-0.07,0.07].forEach(x=>cy(g,0.028,0.028,0.22,0xc99a63,x,0.09,0.38,{r:[RX,0,0]})); },{flat:true});
item('schleifstein','Schleifstein',0.38,0.66,g=>{ [-0.18,0.18].forEach(x=>bx(g,0.08,0.34,0.3,0x8c5a32,x,0.17,0)); cy(g,0.27,0.27,0.14,0x9a96a8,0,0.38,0,{r:[0,0,RX]},22); cy(g,0.03,0.03,0.52,0x55586a,0,0.38,0,{r:[0,0,RX]}); });
item('naegel','Nagelkiste',0.3,0.26,g=>{ bx(g,0.46,0.14,0.32,0xa8704a,0,0.07,0); for(let i=0;i<12;i++) stick(g,[-0.17+(i%4)*0.11,0.13,-0.09+(i%3)*0.09],[-0.14+(i%4)*0.11,0.22,-0.07+(i%3)*0.09],0.014,0xb8c2d0); });
item('astrolab','Astrolabium',0.34,0.74,g=>{ cy(g,0.17,0.22,0.08,0x8c5a32,0,0.04,0); cy(g,0.025,0.025,0.16,0xf2c14e,0,0.15,0); ring(g,0.25,0.022,0xf2c14e,0,0.46,0); ring(g,0.25,0.018,0xd9a030,0,0.46,0,true); add(g,new T.TorusGeometry(0.2,0.016,5,20),0xc0713a,0,0.46,0,{r:[0.9,0.6,0],out:0}); sp(g,0.08,0x4da6ff,0,0.46,0); });
item('fernrohr','Fernrohr',0.45,0.32,g=>{ cy(g,0.075,0.075,0.34,0x8c5a32,-0.2,0.16,0,{r:[0,0,RX]}); cy(g,0.095,0.095,0.3,0x6a4128,0.12,0.16,0,{r:[0,0,RX]}); [-0.37,-0.03,0.27].forEach(x=>cy(g,0.11,0.11,0.04,0xf2c14e,x,0.16,0,{r:[0,0,RX]})); bx(g,0.18,0.07,0.16,0x55586a,0,0.035,0); });
item('lupe','Lupe',0.28,0.12,g=>{ ring(g,0.15,0.03,0xf2c14e,0,0.05,-0.08,true); cy(g,0.13,0.13,0.012,0xcfeaff,0,0.05,-0.08,{out:0},18); cy(g,0.035,0.035,0.24,0x6a4128,0,0.05,0.19,{r:[RX,0,0]}); },{flat:true});
item('amulett','Amulett',0.22,0.14,g=>{ ring(g,0.16,0.018,0xf2c14e,0,0.03,-0.04,true); cy(g,0.11,0.11,0.06,0xf2c14e,0,0.05,0.14,{},8); add(g,new T.OctahedronGeometry(0.08),0x3fc47a,0,0.11,0.14,{out:0.012}); },{flat:true});
item('drachenei','Drachenei',0.3,0.62,g=>{ cy(g,0.24,0.2,0.1,0x8c5a32,0,0.05,0,{},12); sp(g,0.2,0x58b86a,0,0.33,0,{s:[1,1.35,1],m:{emissive:0x1f7a3a,emissiveIntensity:0.35}}); for(let i=0;i<9;i++) sp(g,0.04,0xc8e89a,Math.cos(i*2.2)*0.18,0.2+(i%4)*0.09,Math.sin(i*2.2)*0.18,{s:[1,1,0.5],out:0}); });
item('runenstein','Runenstein',0.26,0.44,g=>{ add(g,new T.DodecahedronGeometry(0.22),0x6e6880,0,0.2,0,{s:[1,1.15,0.7]}); bx(g,0.025,0.2,0.02,0x8dd8ff,0,0.21,0.16,{out:0,m:{emissive:0x5fa8ff,emissiveIntensity:1}}); bx(g,0.1,0.025,0.02,0x8dd8ff,0.04,0.25,0.162,{r:[0,0,0.6],out:0,m:{emissive:0x5fa8ff,emissiveIntensity:1}}); });
wallItem('wappen','Wappenschild',[['#b8323c','#f2c14e'],['#2f4fa0','#f2f2f7']].map(([a,b],i)=>framed(1.0,1.2,(g,w,h)=>{ bg(g,w,h,a); if(i){ tri(g,b,0,h*.75,w*.5,h*.3,w,h*.75,w,h*.95,w*.5,h*.52,0,h*.95); } else { g.fillStyle=b; g.fillRect(w*.4,0,w*.2,h); g.fillRect(0,h*.36,w,h*.18); } },0x8c5a32)));
const parchment=(g,w,h)=>bg(g,w,h,'#ead9ac');
wallItem('karte','Karte',[
  framed(1.7,1.2,(g,w,h)=>{ parchment(g,w,h); disc(g,w*.35,h*.5,w*.2,'#9ab86a'); disc(g,w*.62,h*.4,w*.14,'#9ab86a'); g.strokeStyle='#a0402a'; g.setLineDash([3,3]); g.lineWidth=2; g.beginPath(); g.moveTo(w*.2,h*.7); g.quadraticCurveTo(w*.5,h*.2,w*.82,h*.65); g.stroke(); g.setLineDash([]); disc(g,w*.82,h*.65,w*.03,'#a0402a'); },0x8c5a32),
  framed(1.3,1.3,(g,w,h)=>{ bg(g,w,h,'#1f2a5a'); g.strokeStyle='#d9a84a'; g.lineWidth=1.5; [.42,.28].forEach(r=>{ g.beginPath(); g.arc(w*.5,h*.5,w*r,0,TAU); g.stroke(); }); const p=[[.3,.35],[.45,.28],[.58,.42],[.7,.55],[.55,.7],[.38,.62]]; g.beginPath(); p.forEach(([x,y],i)=>i?g.lineTo(w*x,h*y):g.moveTo(w*x,h*y)); g.stroke(); p.forEach(([x,y])=>disc(g,w*x,h*y,w*.025,'#fff0b0')); },0xf2c14e)]);

/* ---------- Kategorien und Stapel ---------- */
const more=(cat,types)=>{ CATS[cat].types+=(CATS[cat].types?',':'')+types; };
more('kleidung','jeans,buegel,handtuch');
more('deko','schmuckkasten,poster,kuechenbild,badbild,kinderbild,nachtlicht');
more('kueche','gewuerz,messerblock,mixer,brett,loeffel,nudeln,waffeleisen,chips,brotlaib,kaeserad,obstkorb,moerser,honigtopf,vorrat');
more('spielzeug','matroschka,puzzle,ringturm,kreisel,malbuch');
more('bad','badeoel,creme,zahnpasta,rasierer,schwamm,waage,badesalz,lippenstift');
more('gewand','fell');
more('zierde','flakon,kamm,diadem,kette,nachttopf,wappenbecher,reichsapfel,fanfare,schachfigur,wappen,amulett,drachenei,runenstein');
more('werkzeug','meisterhammer,blasebalg,schleifstein,naegel');
more('wissen','foliant,astrolab,fernrohr,lupe,karte');
// Küche und Wohnzimmer sind groß: eigene Kisten, damit nicht alles in einer steckt
const own=(key,label,types)=>{ const l=types.split(','); for(const c in CATS) CATS[c].types=CATS[c].types.split(',').filter(t=>!l.includes(t)).join(','); CATS[key]={label,types}; };
own('geschirr','Geschirr','tasse,teller,topf,pfanne,schuessel,kanne,holzschale,holzteller,krug,kessel');
own('vorraete','Vorräte','milch,kaese,apfel,brot,marmelade,muesli,eier,kuchen,flasche,nudeln,gewuerz,brotlaib,kaeserad,obstkorb,wurst,braten,mehlsack,honigtopf,vorrat,fass,kraeuterbund');
own('medien','Medien','dvd,fernbedienung,controller,konsole,plattenspieler,platten,kamera,radio,ukulele,zeitschrift');
Object.assign(STACK,{jeans:{step:0.2,max:4},puzzle:{step:0,max:3},malbuch:{step:0,max:3},kaeserad:{step:0,max:3},fell:{step:0,max:2},brett:{step:0,max:3},creme:{step:0,max:3},konsole:{step:0,max:2},sofakissen:{step:0.2,max:3}});

/* ---------- Jeder Raum hat seine eigenen Sachen ----------
   Nur wenige sinnvolle Wiederholungen: Handtuch (Schlafzimmer, Bad), Teddy (Schlafzimmer, Kinderzimmer). */
const rooms=[
 'shirt*4,jeans*3,socken*3,schuhe*3,kappe*2,rucksack,handtuch*2,kissen*2,decke,buegel*3,buch*2,reihe*5,tagebuch,brille,schmuckkasten,parfuem,lampe,wecker,kopfhoerer,teddy,bild*2,foto*2,poster*3',
 'gewuerz*5,teller*3,tasse*3,topf*2,pfanne*2,schuessel*2,milch*2,kaese,apfel,brot,marmelade*2,muesli*2,flasche*2,kanne,toaster,mixer,messerblock,brett*2,loeffel,nudeln*2,waffeleisen,eier,kuchen,kraeuter*2,kuechenbild*4',
 'dvd*5,sofakissen*4,fernbedienung*2,controller*2,konsole,plattenspieler,platten*2,zeitschrift*3,chips,spiel*2,kamera,globus,aquarium,ukulele,pflanze*2,vase*2,kerze*2,uhr,kaktus,wolle,radio,wandbild*5',
 'badeoel*4,handtuch*4,klorolle*4,shampoo*3,zahnbecher*2,zahnpasta*2,buerste*2,seife*2,ente*3,foehn,rasierer,creme*3,schwamm*2,waage,badesalz*2,lippenstift*3,badbild*3',
 'matroschka*4,kloetze*3,auto*3,rakete*2,dino*3,trommel,stifte*2,roboter*2,zug,teddy,ball*2,ranzen,puzzle*2,ringturm,kreisel,malbuch*2,sparschwein,nachtlicht,kinderbild*4',
 'flakon*4,krone,diadem,gewand*4,pantoffel*2,stiefel*2,kissen*3,fell*2,schatulle,kette,spiegel,kamm,leuchter*2,puppe,nachttopf,laute,gemaelde*3',
 'vorrat*5,kessel*2,holzschale*3,holzteller*5,krug*3,brotlaib*2,kaeserad*2,obstkorb*2,wurst*2,braten*2,mehlsack*2,fass*2,kraeuterbund*3,moerser,honigtopf*2',
 'wappenbecher*4,banner*5,wappen*2,geweih,zepter,reichsapfel,pokal*3,kelch*3,juwel*3,muenzen*5,fanfare*2,schachfigur*4',
 'meisterhammer*4,zange*2,hufeisen*5,barren*5,schwert*2,schild*3,axt*2,eimer*2,kohle*2,helm*3,kettenhemd*2,kreuzschwerter,blasebalg,schleifstein,naegel*2',
 'foliant*5,rolle*6,tintenfass*3,sanduhr*2,kristall,schaedel*2,trank*5,astrolab,fernrohr,lupe,karte*3'
];
rooms.forEach((s,n)=>{ const out=[]; for(const p of s.split(',')){ const [t,c]=p.split('*'); for(let i=0;i<(+c||1);i++) out.push(t); } LEVELS[n].items=out; });

/* Geheimfach bekommt eigene Schätze */
unlockSecret=function(silent){
  room.secret=true; const c=room.secretCont; c.locked=false; c.target=1;
  if(silent) return;
  sfx.stone(); sfx.magic(); award('secret'); { const f=furns.find(q=>q.id==='geheim'), r=f.rect; popupAt(new T.Vector3((r.x0+r.x1)/2,5.2,(r.z0+r.z1)/2),'Ein Geheimfach öffnet sich!','info'); }
  const shelves=surfs.filter(s=>s.furn.id==='geheim');
  [['amulett',0,-0.6],['runenstein',0,0.6],['drachenei',1,0]].forEach(([key,n,dx])=>{
    const s=shelves[n], it=createItem(key+':0'); total++;
    const wide=s.x1-s.x0>=s.z1-s.z0; attach(it,{kind:'surf',surf:s},(s.x0+s.x1)/2+(wide?dx:0),(s.z0+s.z1)/2+(wide?0:dx),s.y); it.state='placed'; it.yaw=0; it.group.position.set(it.x,it.y,it.z); it.val=itemValue(it);
  });
};

/* ---------- Material-Sounds ---------- */
const MAT={
  glas:'gewuerz,badeoel,flakon,flasche,nudeln,badesalz,vase,parfuem,aquarium,sanduhr,kristall,trank,zahnbecher,brille,lupe,spiegel',
  holz:'matroschka,kloetze,brett,loeffel,buegel,messerblock,fass,holzschale,holzteller,eimer,schachfigur,trommel,ukulele,laute,schatulle,ringturm',
  metall:'meisterhammer,hammer,zange,hufeisen,barren,schwert,schild,axt,helm,kettenhemd,naegel,schleifstein,topf,pfanne,kessel,kelch,pokal,muenzen,krone,diadem,zepter,reichsapfel,fanfare,wappenbecher,leuchter,toaster,waffeleisen,astrolab,fernrohr,amulett,kette,juwel',
  keramik:'teller,tasse,schuessel,krug,vorrat,kanne,honigtopf,moerser,nachttopf,sparschwein,creme,pflanze,kaktus,kraeuter',
  stoff:'shirt,jeans,socken,schuhe,kappe,rucksack,ranzen,handtuch,kissen,sofakissen,decke,teddy,gewand,pantoffel,stiefel,fell,puppe,wolle,ball,mehlsack,banner',
  papier:'buch,reihe,dvd,foliant,tagebuch,zeitschrift,platten,malbuch,puzzle,spiel,rolle,karte,poster,kuechenbild,badbild,kinderbild,wandbild,bild,foto,gemaelde,wappen'
};
const matOf={}; for(const m in MAT) for(const t of MAT[m].split(',')) matOf[t]=m;
window.HSM_MAT=o=>{ for(const m in o) for(const t of o[m].split(',')) matOf[t]=m; };
const CLACK={
  glas(){ tone('sine',2100,1900,0.18,0.2); tone('sine',3150,null,0.12,0.1,0.03); },
  holz(){ tone('triangle',340,190,0.09,0.4); noise(0.04,0.25,'bandpass',900); },
  metall(){ tone('triangle',1250,1180,0.3,0.22); tone('sine',1880,null,0.22,0.12); },
  keramik(){ tone('sine',980,860,0.11,0.3); noise(0.03,0.2,'highpass',3000); },
  stoff(){ noise(0.16,0.35,'lowpass',700); },
  papier(){ noise(0.09,0.3,'bandpass',2200); tone('triangle',210,150,0.07,0.2,0.03); }
};

/* ---------- Glitzern, volle Fächer, fertige Sets ---------- */
function sparkle(x,y,z,n){
  for(let i=0;i<n;i++){ const m=new T.Mesh(new T.OctahedronGeometry(0.06),new T.MeshBasicMaterial({color:[0xfff0a0,0xffffff,0xff9ecf,0x8dd8ff][i%4]})); m.position.set(x+rnd(-0.3,0.3),y,z+rnd(-0.3,0.3)); scene.add(m); parts.push({m,vx:rnd(-1,1),vy:rnd(2,4),vz:rnd(-1,1),life:rnd(0.5,0.9),type:'shard'}); }
}
const celebrated=new Set();
const onSurf=s=>items.filter(i=>isOn(i)&&i.sup&&i.sup.kind==='surf'&&i.sup.surf===s);
const axisOf=list=>{ const xs=list.map(i=>i.x), zs=list.map(i=>i.z); return Math.max(...xs)-Math.min(...xs)>=Math.max(...zs)-Math.min(...zs)?'x':'z'; };
function checkSet(it){
  const def_=SETS[it.type]; if(!def_||!it.baseSurf||celebrated.has('set:'+it.type)) return false;
  const all=items.filter(i=>i.type===it.type&&isOn(i)&&i.baseSurf===it.baseSurf);
  if(all.length<def_.n) return false;
  const a=axisOf(all), o=a==='x'?'z':'x'; all.sort((p,q)=>p[a]-q[a]);
  const near=all.every((p,i)=>!i||(p[a]-all[i-1][a]<p.r+all[i-1].r+0.4&&Math.abs(p[o]-all[i-1][o])<0.45));
  const up=all.every((p,i)=>!i||p.v>all[i-1].v), down=all.every((p,i)=>!i||p.v<all[i-1].v);
  if(!near||!(up||down)) return false;
  celebrated.add('set:'+it.type);
  all.forEach((p,i)=>later(i*0.14,()=>{ sparkle(p.x,p.y+p.h,p.z,7); tone('triangle',[523,659,784,988,1175][i],null,0.4,0.25); }));
  popupAt(new T.Vector3(it.x,it.y+it.h+1,it.z),'✨ '+def_.name+': Set komplett!','info');
  return true;
}
function checkFull(it){
  const s=it.baseSurf; if(!s||!s.furn||celebrated.has(s)) return;
  const list=onSurf(s); if(list.length<3) return;
  const len=Math.max(s.x1-s.x0,s.z1-s.z0), a=s.x1-s.x0>=s.z1-s.z0?'x':'z';
  const iv=list.map(i=>[i[a]-i.r,i[a]+i.r]).sort((p,q)=>p[0]-q[0]); let used=0, end=-99;
  for(const [l,r] of iv){ used+=Math.max(0,r-Math.max(l,end)); end=Math.max(end,r); }
  if(used/len<0.8) return;
  celebrated.add(s);
  for(const i of list) sparkle(i.x,i.y+i.h*0.8,i.z,3);
  tone('sine',1319,null,0.35,0.18,0.1); tone('sine',1760,null,0.45,0.15,0.22);
}

/* ---------- Sauberes Einrasten auf Tischen und Ablagen ---------- */
function tidy(it){
  const s=it.sup&&it.sup.kind==='surf'&&it.sup.surf; if(!s||it.def.wall) return;
  // 8 Stufen: auf Boden und Teppich auf den nächsten 45°-Winkel (auf Möbeln richtet die Fläche aus)
  if(!s.slots&&!smoothTurn()){ const q=Math.round(it.yaw/SNAP)*SNAP; it.turn+=q-it.yaw; it.yaw=q; }
  if(!s.furn||s.slots) return;
  const others=onSurf(s).filter(o=>o!==it);
  const free=(x,z)=>x>=s.x0+0.05&&x<=s.x1-0.05&&z>=s.z0+0.05&&z<=s.z1-0.05&&others.every(o=>Math.hypot(o.x-x,o.z-z)>=(o.r+it.r)*0.82);
  let x=Math.round(it.x*5)/5, z=Math.round(it.z*5)/5;
  // an den Nachbarn ausrichten, damit eine saubere Reihe entsteht
  for(const o of others){ if(Math.abs(o.x-it.x)<1.3&&Math.abs(o.z-it.z)<0.35) z=o.z; if(Math.abs(o.z-it.z)<1.3&&Math.abs(o.x-it.x)<0.35) x=o.x; }
  if(!free(x,z)) return;
  it.x=x; it.z=z; if(it.anim) it.anim.to.set(x,it.y,z);
}
const _endDrag=endDrag;
endDrag=function(){
  const it=dragging&&dragging.item;
  _endDrag();
  if(!it||it.state!=='dropping'||!items.includes(it)) return;
  tidy(it);
  const m=matOf[it.type]; if(m) CLACK[m]();
  if(!checkSet(it)) checkFull(it);
  saveGame();
};

/* ---------- Nahansicht für Schränke ---------- */
const HOME=new T.Vector3(0,1.5,0), lamp=new T.PointLight(0xfff1d8,0,7,1.6); scene.add(lamp);
let focus=null;
const bar=document.createElement('div'); bar.id='nah'; bar.hidden=true; document.body.appendChild(bar);
const css=document.createElement('style');
css.textContent='#nah{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:8px;flex-wrap:wrap;justify-content:center;z-index:5;max-width:92vw}#nah[hidden]{display:none}';
document.head.appendChild(css);
/* Türen/Schubladenfronten und was von oben die Sicht verdeckt: durchscheinend.
   Türen und Fronten bleiben anklickbar (Klick schließt), Verdeckendes lässt Klicks durch. */
let ghosts=[];
function ghost(m,click){
  if(!m.isMesh||m.userData.orig) return;
  m.userData.orig=m.material; m.userData.ray=m.raycast; ghosts.push(m);
  if(m.material===OUT_MAT){ m.visible=false; return; }
  m.material=m.material.clone(); m.material.transparent=true; m.material.opacity=0.2; m.material.depthWrite=false; m.castShadow=false;
  if(!click) m.raycast=()=>{};
}
function unghost(){
  for(const m of ghosts){ m.material=m.userData.orig; m.raycast=m.userData.ray; delete m.userData.orig; m.visible=true; m.castShadow=true; }
  ghosts=[];
}
function doorsSee(c,through,top){
  if(!through){ unghost(); return; }
  for(const p of c.pivots) p.g.traverse(m=>ghost(m,true));
  if(!top) return;
  // Draufsicht: alles über dem Fach (Arbeitsplatte, obere Böden, Hängeschränke) wird durchsichtig
  const sh=surfs.filter(s=>s.cont===c), y0=Math.max(...sh.map(s=>s.y))+0.05, r=c.f.rect, M=1.2, bb=new T.Box3();
  world.updateMatrixWorld(true);
  for(const f of furns){
    if(!f.g.visible) continue;
    const own=f===c.f, m_=own?M:0.15;   // Nachbarmöbel nur, wenn sie wirklich darüber hängen
    f.g.traverse(m=>{
      if(!m.isMesh||m.userData.orig) return;
      for(let q=m;q;q=q.parent) if(q===c.tray) return;
      bb.setFromObject(m);
      if(bb.min.y>=y0&&bb.max.x>r.x0-m_&&bb.min.x<r.x1+m_&&bb.max.z>r.z0-m_&&bb.min.z<r.z1+m_) ghost(m,false);
    });
  }
  for(const it of items) if(isOn(it)&&it.y>=y0&&it.x>r.x0-M&&it.x<r.x1+M&&it.z>r.z0-M&&it.z<r.z1+M&&!(it.baseSurf&&it.baseSurf.cont===c)) it.group.traverse(m=>ghost(m,false));
}
function fillBar(){
  const list=boxes.filter(b=>!b.toss&&queue.some(k=>boxOf(k)===b.cat));
  const key=list.map(b=>b.cat+b.open+queue.filter(k=>boxOf(k)===b.cat).length).join('|');
  if(bar.dataset.key===key&&bar.childElementCount) return; bar.dataset.key=key; bar.innerHTML='';
  const btn=(text,fn)=>{ const el=document.createElement('button'); el.textContent=text; el.addEventListener('pointerdown',e=>{ if(e.button!==0) return; e.preventDefault(); audioInit(); fn(e); }); bar.appendChild(el); };
  btn('✕ Zurück',()=>leave(true));
  for(const b of list) btn((b.open?'📦 ':'🔒 ')+CATS[b.cat].label+' ('+queue.filter(k=>boxOf(k)===b.cat).length+')',e=>{ if(dragging) return; if(!b.open){ openBox(b); return; } setNdc(e); pickFromBox(b); });
}
// Schubladen und niedrige Türschränke: Draufsicht (steil von vorn oben), hohe Schränke: Nahansicht von vorn
const TOP_EL=T.MathUtils.degToRad(75);
function wantsTop(c){
  if(c.type==='drawer') return true;
  const sh=surfs.filter(s=>s.cont===c); return Math.max(...sh.map(s=>s.y+Math.min(s.clear,1.3)))-(c.f.y0||0)<=2.1;
}
function enter(c){
  if(focus&&focus.c===c) return;
  const shelves=surfs.filter(s=>s.cont===c); if(!shelves.length) return;
  const s0=shelves[0], F=c.f.facing, top=wantsTop(c);
  const lo=Math.min(...shelves.map(s=>s.y)), hi=Math.max(...shelves.map(s=>s.y+Math.min(s.clear,1.3)));
  const wide=Math.max(s0.x1-s0.x0,s0.z1-s0.z0);
  const prev=focus?focus.prev:{az:azT,zoom:zoomT};
  if(focus){ doorsSee(focus.c,false); if(focus.c!==c) focus.c.target=0; }
  // gleiche Blickrichtung wie vorn, von vorn auf den Schrank
  let a=Math.atan2(F.y,F.x)+0.22; a+=Math.round((az-a)/TAU)*TAU;
  if(top){
    const ys=shelves.map(s=>s.y), mid=shelves.reduce((m,s)=>({x:m.x+(s.x0+s.x1)/2/shelves.length,z:m.z+(s.z0+s.z1)/2/shelves.length}),{x:0,z:0});
    focus={c,prev,top:true,to:new T.Vector3(mid.x,Math.min(...ys),mid.z)};
    azT=a; zoomT=clamp(VIEW_H/Math.max(wide+5,9),1,2.6);   // nicht zu nah: ganze Schublade samt Umgebung
  } else {
    const vh=Math.max((hi-lo)*1.55+1.6,(wide+2.4)*innerHeight/innerWidth,6);
    focus={c,prev,top:false,to:new T.Vector3((s0.x0+s0.x1)/2,(lo+hi)/2,(s0.z0+s0.z1)/2)};
    azT=a; zoomT=clamp(VIEW_H/vh,1,3.4);
  }
  lamp.position.set(focus.to.x+F.x*1.5,focus.to.y+(top?2:0.8),focus.to.z+F.y*1.5);
  doorsSee(c,true,top); bar.hidden=false; bar.dataset.key=''; fillBar();
}
function leave(close){
  if(!focus) return;
  const f=focus; focus=null; doorsSee(f.c,false); if(close) f.c.target=0;
  azT=f.prev.az; zoomT=f.prev.zoom; bar.hidden=true;
}
// In der Draufsicht ist alles über dem Fach durchsichtig: dann darf die Ablage auch nicht dort oben landen
// (vorher fing z. B. die Platte des TV-Schranks das Item ab, obwohl man in die offene Schublade zielte)
const _surfaceHit=surfaceHit;
surfaceHit=function(filter,item){
  const all=_surfaceHit(filter,item);
  if(!focus||!focus.top||!item) return all;
  const c=focus.c, inC=h=>h&&h.cand&&((h.cand.surf&&h.cand.surf.cont===c)||(h.cand.item&&h.cand.item.baseSurf&&h.cand.item.baseSurf.cont===c));
  if(inC(all)) return all;
  const own=_surfaceHit(s=>s.cont===c&&(!filter||filter(s)),null);
  return inC(own)?own:all;
};
// Klick ins Innere eines offenen Schranks / einer offenen Schublade (nicht auf Tür oder Front)
function inside(){
  ray.setFromCamera(ndc,camera);
  const hit=ray.intersectObjects(furns.filter(f=>f.g.visible).map(f=>f.g),true).find(h=>h.object.visible&&h.object.material!==OUT_MAT);
  if(!hit) return null;
  for(let q=hit.object;q;q=q.parent){ if(q.userData.front) return null; if(q.userData.cont&&q.userData.cont.type==='door') return null; }
  const p=hit.point;
  for(const c of conts){
    if(c.target!==1) continue;
    for(const s of surfs){
      if(s.cont!==c||!s.o) continue;
      const off=c.type==='drawer'?c.off:{x:0,z:0}, l=toLocal(s,p.x-off.x,p.z-off.z);
      if(Math.abs(l.u)<=s.hw+0.25&&Math.abs(l.v)<=s.hd+0.3&&p.y>=s.y-0.25&&p.y<=s.y+Math.min(s.clear,1.6)+0.1) return c;
    }
  }
  return null;
}
// Erster Klick öffnet nur; die Ansicht kommt erst mit einem Klick ins Innere. Schließen beendet sie.
const _setOpen=setOpen;
setOpen=function(c,v){
  // beim Ziehen öffnet nur noch das Verweilen (autoFocus) etwas; das sofortige Aufspringen des Grundspiels schloss sonst die fokussierte Nachbarschublade
  if(v&&dragging&&!autoOpening) return;
  const was=c.target; _setOpen(c,v);
  if(was!==c.target&&!c.target&&focus&&focus.c===c) leave(false);
};
addEventListener('keydown',e=>{ if(e.key==='Escape'&&focus&&!dragging) leave(true); },true);
const _updateFurn=updateFurn;
updateFurn=function(dt){
  _updateFurn(dt);
  const k=1-Math.exp(-dt*6);
  TARGET.lerp(focus?focus.to:HOME,k);
  { const e=focus&&focus.top?TOP_EL:(window.HSM_CAM?HSM_CAM.el():EL0); EL+=(e-EL)*k; if(Math.abs(e-EL)<0.002) EL=e; }
  lamp.intensity+=((focus?0.75:0)-lamp.intensity)*k;
  if(focus){ if(!focus.c.target) leave(false); else fillBar(); }
};

/* Mit einem Item in der Hand kurz über einem Schrank oder einer Schublade verweilen:
   geht auf und die Ansicht fokussiert darauf (nur wenn das Item hineinpasst).
   Nach dem Ablegen geht die Ansicht zurück und der Schrank schließt sich wieder.
   Gegen Schleifen: Die Kamerafahrt schiebt andere Dinge unter den ruhenden Zeiger. Darum zählt nach jeder
   Fahrt erst wieder, was der Zeiger danach selbst tut (Ruhepunkt p0, gesetzt wenn die Kamera steht). */
const DWELL=0.4, SWITCH=0.45, AWAY=0.7, BACK=0.35, COOL=0.6, MOVED=8;   // MOVED: Pixel, ab denen der Zeiger als bewegt gilt
let autoOpening=false, cool=0, block=null, hov={c:null,t:0}, auto=null, openAtGrab=null;   // auto: {c,wasOpen,away,drop,p0}; block: {c} bis der Zeiger c verlassen hat
const dwRing=document.createElement('div');
dwRing.style.cssText='position:fixed;left:0;top:0;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;pointer-events:none;z-index:30;opacity:0;transition:opacity .12s;'+
  '-webkit-mask:radial-gradient(circle,transparent 9px,#000 10px);mask:radial-gradient(circle,transparent 9px,#000 10px)';
document.body.appendChild(dwRing);
function showRing(f){
  if(f<=0){ dwRing.style.opacity=0; return; }
  dwRing.style.opacity=0.9; dwRing.style.transform=`translate(${ptr.x+18}px,${ptr.y+18}px)`;
  dwRing.style.background=`conic-gradient(#ffe9a8 ${f*360}deg, rgba(255,255,255,.18) 0)`;
}
function contUnderPointer(){
  ray.setFromCamera(ndc,camera);
  const hit=ray.intersectObjects(furns.filter(f=>f.g.visible).map(f=>f.g),true).find(h=>h.object.visible&&h.object.material!==OUT_MAT);
  if(!hit) return null;
  let f=null;
  for(let q=hit.object;q;q=q.parent){ if(q.userData.cont&&conts.includes(q.userData.cont)) return q.userData.cont; const ff=furns.find(x=>x.g===q); if(ff){ f=ff; break; } }
  if(!f) return null;
  const own=conts.filter(c=>c.f===f||surfs.some(s=>s.cont===c&&s.furn===f)); if(!own.length) return null;
  // Platte, Deckel oder Aufsatz über dem Fach zählen nicht: Dinge, die man oben abstellt, lösen keine Nahansicht aus
  const topOf=c=>Math.max(...surfs.filter(s=>s.cont===c&&!s.rail&&s.clear<50).map(s=>s.y+s.clear),0);
  if(own.length===1) return hit.point.y>topOf(own[0])+0.04?null:own[0];
  const p=hit.point; let best=null, bd=1e9;   // der Fachkasten, dessen Böden dem Treffer am nächsten liegen
  for(const c of own) for(const s of surfs){ if(s.cont!==c||!s.o) continue; const l=toLocal(s,p.x,p.z), d=Math.max(0,Math.abs(l.u)-s.hw)+Math.max(0,Math.abs(l.v)-s.hd)+Math.max(0,s.y-p.y,p.y-(s.y+Math.min(s.clear,1.6))); if(d<bd){ bd=d; best=c; } }
  return bd<0.6&&best&&p.y<=topOf(best)+0.04?best:null;
}
function fitsIn(it,c){
  for(const s of surfs){
    if(s.cont!==c) continue;
    if(s.rail){ if(HANG[it.type]&&railSlots(it,s).length) return true; continue; }
    if(s.o&&slotsFor(it,s).list.length) return true;
  }
  return false;
}
function openAuto(c){
  hov={c:null,t:0};
  if(auto){ const a=auto; auto=null; if(!a.wasOpen) setOpen(a.c,false); }
  const wasOpen=!!(openAtGrab&&openAtGrab.has(c));
  if(!wasOpen){ autoOpening=true; try{ setOpen(c,1); } finally{ autoOpening=false; } }
  enter(c); cool=COOL;
  if(focus&&focus.c===c) auto={c,wasOpen,away:0,drop:0,p0:null};
}
function closeAuto(){
  const a=auto; auto=null; hov={c:null,t:0}; block={c:a.c}; cool=COOL;
  if(focus&&focus.c===a.c) leave(!a.wasOpen); else if(!a.wasOpen) setOpen(a.c,false);
}
function autoFocus(dt){
  const it=dragging&&dragging.item;
  if(it&&!openAtGrab) openAtGrab=new Set(conts.filter(c=>c.target===1)); else if(!it) openAtGrab=null;
  if(auto&&!it){   // abgelegt: kurz zeigen, dann zurück
    showRing(0); auto.drop+=dt;
    if(auto.drop>=BACK){ const a=auto; auto=null; if(focus&&focus.c===a.c) leave(!a.wasOpen); else if(!a.wasOpen) setOpen(a.c,false); }
    return;
  }
  if(!it||it.def.mobel||it.def.wall){ hov={c:null,t:0}; showRing(0); if(!it) block=null; return; }
  if(focus&&!auto){ showRing(0); return; }   // selbst geöffnete Ansicht bleibt wie sie ist
  if(cool>0){ cool-=dt; hov={c:null,t:0}; showRing(0); return; }   // Kamera fährt noch: nichts entscheiden
  const c=contUnderPointer();
  if(block&&c!==block.c) block=null;   // erst wenn der Zeiger die zugefahrene Schublade verlassen hat, darf sie wieder auf
  if(auto){
    if(!auto.p0){ auto.p0={x:ptr.x,y:ptr.y}; }   // Kamera steht: Ruhepunkt merken
    const moved=Math.hypot(ptr.x-auto.p0.x,ptr.y-auto.p0.y)>MOVED;
    // zielt die Ablage-Vorschau in die offene Schublade, bleibt sie offen, egal was der Strahl sonst trifft
    const aim=typeof hover!=='undefined'&&hover&&hover.surf&&hover.surf.cont===auto.c;
    if(!moved||aim||c===auto.c){ auto.away=0; hov={c:null,t:0}; showRing(0); return; }
    if(c&&!c.locked&&fitsIn(it,c)){   // andere Schublade: nach kurzem Verweilen dorthin wechseln
      auto.away=0;
      if(hov.c!==c) hov={c,t:0};
      hov.t+=dt; showRing(hov.t/SWITCH);
      if(hov.t>=SWITCH){ showRing(0); openAuto(c); }
      return;
    }
    hov={c:null,t:0}; showRing(0);
    auto.away+=dt; if(auto.away>=AWAY) closeAuto();
    return;
  }
  if(!c||c.locked||!fitsIn(it,c)||(block&&block.c===c)){ hov={c:null,t:0}; showRing(0); return; }
  if(hov.c!==c){ hov={c,t:0}; }
  hov.t+=dt; showRing(hov.t/DWELL);
  if(hov.t>=DWELL){ showRing(0); openAuto(c); }
}
const _updateFurn2=updateFurn;
updateFurn=function(dt){ _updateFurn2(dt); try{ autoFocus(dt); }catch(e){ auto=null; if(!window._afErr){ window._afErr=1; console.warn('autoFocus',e); } } };

const _loadLevel=loadLevel;
loadLevel=function(n){
  auto=null; hov={c:null,t:0}; openAtGrab=null; block=null; cool=0; showRing(0);
  leave(false); ghosts=[]; EL=window.HSM_CAM?HSM_CAM.el():EL0; TARGET.copy(HOME); lamp.intensity=0; celebrated.clear();
  _loadLevel(n);
};

/* Räume aus der Zeit vor den neuen Items fangen frisch an (alter Stand bleibt als Sicherung liegen) */
if(S.rev!==19){
  if(Object.keys(S.levels).length) localStorage.setItem('hsm-save-1-vor-0.19',JSON.stringify(S));
  S.levels={}; S.rev=19; persist();
}
window.HSM_NAH={HOME,enter,leave,inside,get focus(){ return focus; },SETS,get auto(){ return auto; },dbg:()=>{ const c=contUnderPointer(); return {hov:hov.c?conts.indexOf(hov.c):-1,t:+hov.t.toFixed(2),under:c?conts.indexOf(c):-1,fits:(c&&dragging)?fitsIn(dragging.item,c):null,drag:!!dragging}; }};
})();
