'use strict';
/* =========================================================
   Nachschub: Nach dem Messen (alle Möbel aufgestellt, alles verräumt)
   blieb in jedem Raum zu viel Stauraum frei. Hier kommen je Raum eigene
   neue Gegenstände und ein paar Möbel dazu, sodass Schränke und Regale
   fast voll werden (Puffer 1–2 Plätze) und der Boden gut genutzt ist.
   Jeder Gegenstand und jedes Möbel gibt es nur in einem Raum.
   Wird vor farben.js geladen, damit die Raumpalette die neuen Möbel kennt.
   ========================================================= */
(()=>{
const {it,col,mobel,legs,ROOMS}=KIT, RX=Math.PI/2;
const glass={transparent:true,opacity:0.6,roughness:0.15};
const more=(cat,types)=>{ CATS[cat].types+=(CATS[cat].types?',':'')+types; };
const NEU={};   // Raum -> 'typ*anzahl,...'
const neu=(n,s)=>{ NEU[n]=(NEU[n]?NEU[n]+',':'')+s; };

/* ---------- 1 Dachzimmer ---------- */
it('glaetteisen','Glätteisen',0.3,0.12,g=>{ [-0.035,0.035].forEach((z,i)=>bx(g,0.5,0.05,0.06,0x30343f,0,0.04+i*0.04,z,{r:[0,0,i?0.06:0]})); bx(g,0.3,0.03,0.05,0xd8d4cc,0.08,0.06,0,{out:0}); cy(g,0.012,0.012,0.3,0x22222c,-0.36,0.03,0,{r:[0,0,RX]}); },{flat:true});
col('glaetteisen',[0x30343f],[[0xe0708a],[0x8a63c9]]);
it('lipgloss','Lipgloss',0.1,0.3,g=>{ cy(g,0.06,0.06,0.18,0xf6b8d0,0,0.09,0,{m:glass},10); cy(g,0.045,0.045,0.14,0xe0526a,0,0.08,0,{out:0},10); cy(g,0.055,0.055,0.1,0xd8dee8,0,0.23,0,{},10); });
col('lipgloss',[0xe0526a],[[0xf29a4a],[0xc05ab0]]);
it('flipflops','Flip-Flops',0.28,0.1,g=>{ [-0.09,0.09].forEach(x=>{ bx(g,0.15,0.04,0.42,0x4db8f0,x,0.02,0,{s:[1,1,1]}); stick(g,[x,0.04,-0.1],[x-0.05,0.08,0.06],0.015,0xf2cf4e); stick(g,[x,0.04,-0.1],[x+0.05,0.08,0.06],0.015,0xf2cf4e); }); },{flat:true});
col('flipflops',[0x4db8f0,0xf2cf4e],[[0xf07ab0,0xfff7ea],[0x6fbf6a,0xf29a4a]]);
it('haarreif','Haarreif',0.22,0.16,g=>{ add(g,new T.TorusGeometry(0.17,0.022,6,18,Math.PI),0xc05ab0,0,0.02,0,{r:[RX,0,0],out:0.012}); sp(g,0.06,0xf2cf4e,0,0.03,0.17,{s:[1,0.6,1],out:0.012}); },{flat:true});
col('haarreif',[0xc05ab0,0xf2cf4e],[[0x4db8a8,0xfff7ea],[0x30343f,0xe0526a]]);
it('einhorn','Plüscheinhorn',0.26,0.5,g=>{ sp(g,0.17,0xfff4fa,0,0.17,0,{s:[1.2,0.9,0.9]}); sp(g,0.11,0xfff4fa,0.15,0.33,0); add(g,new T.ConeGeometry(0.03,0.16,6),0xf2cf4e,0.2,0.47,0,{r:[0,0,-0.4]}); [-0.08,0.08].forEach(z=>sp(g,0.04,0xc05ab0,0.04,0.38,z,{s:[1,1.6,0.5],out:0.012})); [[-0.1,-0.08],[-0.1,0.08],[0.1,-0.08],[0.1,0.08]].forEach(([x,z])=>cy(g,0.05,0.05,0.1,0xfff4fa,x,0.04,z)); sp(g,0.02,0x22222c,0.24,0.35,0.05,{out:0}); });
col('einhorn',[0xc05ab0],[[0x6ca8e0],[0x6cc4a8]]);
it('maeppchen','Federmäppchen',0.3,0.16,g=>{ cy(g,0.08,0.08,0.52,0x9a82d0,0,0.08,0,{r:[0,0,RX]},12); bx(g,0.5,0.02,0.02,0xd8dee8,0,0.155,0,{out:0}); sp(g,0.025,0xf2cf4e,0.24,0.15,0,{out:0}); },{flat:true});
col('maeppchen',[0x9a82d0],[[0xf0a080],[0x30343f]]);
it('guertel','Gürtel',0.26,0.08,g=>{ add(g,new T.TorusGeometry(0.17,0.035,4,20),0x6a4128,0,0.035,0,{r:[RX,0,0],s:[1,0.7,1],out:0.012}); bx(g,0.08,0.05,0.1,0xd9a84a,0.17,0.04,0,{out:0.012}); },{flat:true});
col('guertel',[0x6a4128,0xd9a84a],[[0x30343f,0xd8dee8],[0xfff7ea,0xd9a84a]]);
it('strickmuetze','Strickmütze',0.22,0.32,g=>{ sp(g,0.19,0xe0526a,0,0.06,0,{s:[1,1,1]}); cy(g,0.2,0.2,0.08,0xfff7ea,0,0.06,0,{out:0.012},14); sp(g,0.07,0xfff7ea,0,0.27,0,{out:0.012}); });
col('strickmuetze',[0xe0526a],[[0x6ca8e0],[0x6cc4a8]]);
more('kleidung','flipflops,guertel,strickmuetze,haarreif'); more('deko','lipgloss,einhorn,glaetteisen'); more('kram','maeppchen');
neu(0,'glaetteisen,lipgloss*3,einhorn,flipflops*2,haarreif*2,einhorn,maeppchen,guertel*2,strickmuetze*2');
mobel('m_haengesessel','Hängesessel',1.6,1.6,3.3,(g,i)=>{
  // Gestell: runder Fuß, gebogener Ständer, Arm mit Kette
  const ST=0x8d96a8, RAT=0xd9ac72, KIS=i===1?0x6ca8e0:i===2?0xf29a4a:0x9a82d0;
  cy(g,0.7,0.75,0.08,ST,0,0.04,0,{},20); stick(g,[0.55,0.08,-0.35],[0.62,2.4,-0.45],0.05,ST); stick(g,[0.62,2.4,-0.45],[0.35,3.05,-0.2],0.05,ST); stick(g,[0.35,3.05,-0.2],[0,3.1,0],0.05,ST);
  stick(g,[0,3.1,0],[0,2.55,0],0.018,0x55586a);
  // Korb aus Rattan: vorne offen, Rippen von oben nach unten über den Rücken, Querringe hinten
  const egg=new T.Group(); egg.position.set(0,1.75,0); egg.rotation.x=-0.12; g.add(egg);
  const RX_=0.62, RY=0.78;
  add(egg,new T.TorusGeometry(RX_,0.07,6,28),RAT,0,0,0.02,{s:[1,RY/RX_,1],out:0.015});
  for(let k=-3;k<=3;k++) add(egg,new T.TorusGeometry(RX_,0.03,4,16,Math.PI),RAT,0,0,0,{r:[0,RX+k*0.38,-RX],s:[RY/RX_,1,1],out:0.01});
  [-0.5,-0.2,0.15,0.45].forEach(y=>{ const r=RX_*Math.sqrt(1-(y/RY)**2); add(egg,new T.TorusGeometry(r,0.025,4,16,Math.PI),RAT,0,y,0,{r:[-RX,0,0],out:0.01}); });
  add(egg,new T.TorusGeometry(0.1,0.04,5,12),RAT,0,RY+0.06,0,{out:0.01});
  // Polster: Sitzkissen unten, Rückenkissen hinten, kleines Zierkissen
  sp(egg,0.46,KIS,0,-0.5,-0.06,{s:[1,0.3,0.85]}); sp(egg,0.42,KIS,0,-0.05,-0.3,{s:[1,1.15,0.38]});
  sp(egg,0.16,i===2?0xfff3d6:0xfff3d6,0.2,-0.28,0.08,{s:[1,0.8,0.5],r:[0,0,0.3]});
},[],[0xd9ac72,0x9a82d0],[[0xf4ece0,0x6ca8e0],[0x6a4a38,0xf29a4a]]);
neu(0,'m_haengesessel');

/* ---------- 2 Retro-Diner ---------- */
it('hotdog','Hotdog',0.24,0.2,g=>{ cy(g,0.08,0.08,0.42,0xd9a866,0,0.07,0,{r:[0,0,RX]},10); cy(g,0.055,0.055,0.48,0xb8503a,0,0.12,0,{r:[0,0,RX]},10); bx(g,0.36,0.02,0.04,0xf2c12e,0,0.17,0,{out:0}); },{flat:true});
it('burger','Burger',0.22,0.36,g=>{ cy(g,0.2,0.2,0.08,0xd9a866,0,0.04,0,{},16); cy(g,0.21,0.21,0.06,0x6a3a20,0,0.11,0,{},16); cy(g,0.22,0.22,0.02,0x6fbf5a,0,0.15,0,{out:0},16); cy(g,0.21,0.21,0.02,0xf2c12e,0,0.17,0,{out:0},4); sp(g,0.2,0xd9a866,0,0.18,0,{s:[1,0.6,1]}); });
it('eisbecher','Eisbecher',0.18,0.6,g=>{ cy(g,0.08,0.06,0.04,0xdff4ff,0,0.02,0,{m:glass}); cy(g,0.02,0.02,0.14,0xdff4ff,0,0.11,0,{m:glass}); cy(g,0.16,0.06,0.18,0xdff4ff,0,0.26,0,{m:glass},14); [[0,0.38,0xf29ab0],[0.06,0.44,0xfff7ea],[-0.05,0.45,0x8c5a32]].forEach(([x,y,c])=>sp(g,0.08,c,x,y,0)); sp(g,0.035,0xd8323c,0,0.54,0,{out:0}); });
col('eisbecher',[0xf29ab0],[[0x8fce5a],[0xf2cf4e]]);
it('serviettenspender','Serviettenspender',0.2,0.4,g=>{ bx(g,0.32,0.3,0.18,0xd8dee8,0,0.15,0,{m:{metalness:0.5,roughness:0.3}}); bx(g,0.26,0.1,0.12,0xfff7ea,0,0.32,0,{out:0}); });
it('strohhalme','Strohhalmglas',0.14,0.6,g=>{ cy(g,0.11,0.1,0.3,0xdff4ff,0,0.15,0,{m:glass},12); [0xd8323c,0x4db8f0,0xf2cf4e,0x3fb8b0].forEach((c,i)=>stick(g,[Math.cos(i*1.6)*0.04,0.04,Math.sin(i*1.6)*0.04],[Math.cos(i*1.6)*0.09,0.56,Math.sin(i*1.6)*0.09],0.012,c)); });
it('kaffeemaschine','Kaffeemaschine',0.26,0.66,g=>{ bx(g,0.38,0.08,0.4,0x30343f,0,0.04,0); bx(g,0.38,0.62,0.14,0x30343f,0,0.35,-0.13); bx(g,0.38,0.12,0.4,0x30343f,0,0.6,0); cy(g,0.12,0.1,0.26,0xdff4ff,0,0.2,0.06,{m:glass},12); cy(g,0.11,0.1,0.14,0x6a3a20,0,0.14,0.06,{out:0},12); sp(g,0.025,0xd8323c,0.12,0.6,0.2,{out:0,m:{emissive:0xd8323c,emissiveIntensity:0.6}}); });
col('kaffeemaschine',[0x30343f],[[0xd8323c],[0xfff7ea]]);
it('speisekarte','Speisekarte',0.24,0.06,g=>{ bx(g,0.4,0.03,0.52,0xd8323c,0,0.015,0); bx(g,0.34,0.005,0.44,0xfff7ea,0,0.032,0,{out:0}); [0.12,0.02,-0.08].forEach(z=>bx(g,0.24,0.004,0.03,0x30343f,0,0.036,z,{out:0})); },{flat:true});
Object.assign(STACK,{speisekarte:{step:0,max:4}});
it('kasse','Registrierkasse',0.32,0.56,g=>{ bx(g,0.56,0.22,0.46,0xd8dee8,0,0.11,0,{m:{metalness:0.4,roughness:0.35}}); bx(g,0.5,0.22,0.24,0xd8dee8,0,0.3,-0.08,{r:[-0.4,0,0]}); bx(g,0.3,0.12,0.05,0x30343f,0,0.48,-0.16); sp(g,0.02,0x6fbf5a,0,0.48,-0.13,{out:0,m:{emissive:0x6fbf5a,emissiveIntensity:0.6}}); for(let i=0;i<6;i++) bx(g,0.06,0.03,0.06,0xfff7ea,-0.14+(i%3)*0.14,0.36,-0.02+Math.floor(i/3)*0.1,{out:0}); });
it('kirschen','Kirschenschale',0.2,0.26,g=>{ cy(g,0.18,0.1,0.1,0xfff7ea,0,0.05,0,{},14); for(let i=0;i<7;i++){ const a=i/7*Math.PI*2; sp(g,0.045,0xb8102a,Math.cos(a)*0.09,0.13,Math.sin(a)*0.09,{out:0.01}); } stick(g,[0,0.15,0],[0.04,0.25,0.02],0.008,0x3a6a2a); });
more('vorraete','hotdog,burger,eisbecher,kirschen'); more('geschirr','serviettenspender,strohhalme,speisekarte'); more('kram','kaffeemaschine,kasse');
it('milchshake','Milchshake',0.16,0.56,g=>{ cy(g,0.12,0.08,0.34,0xdff4ff,0,0.17,0,{m:glass},12); cy(g,0.11,0.075,0.28,0xf29ab0,0,0.15,0,{out:0},12); sp(g,0.1,0xfff7ea,0,0.36,0,{s:[1,0.7,1]}); sp(g,0.03,0xd8323c,0,0.44,0,{out:0}); stick(g,[0.03,0.3,0],[0.08,0.54,0.02],0.012,0x4db8f0); });
col('milchshake',[0xf29ab0],[[0x8c5a32],[0x8fce5a]]); more('vorraete','milchshake');
neu(1,'milchshake*4,hotdog*4,burger*3,eisbecher*3,serviettenspender*3,strohhalme*2,kaffeemaschine*2,speisekarte*2,kasse,kirschen*2');
mobel('m_flipper','Flipperautomat',1.3,2.4,2.6,(g,i)=>{
  [[-0.55,-1.05],[0.55,-1.05],[-0.55,1.05],[0.55,1.05]].forEach(([x,z])=>cy(g,0.05,0.05,0.9,0x8d96a8,x,0.45,z));
  bx(g,1.25,0.5,2.3,0xd8323c,0,1.1,0,{r:[0.08,0,0]}); bx(g,1.1,0.03,2.1,0x1a2a4a,0,1.37,0,{r:[0.08,0,0],out:0});
  [[-0.25,0.3,0xf2cf4e],[0.25,0.1,0x4db8f0],[0,-0.3,0xf07ab0]].forEach(([x,z,c])=>cy(g,0.1,0.1,0.08,c,x,1.4,z,{m:{emissive:c,emissiveIntensity:0.4}}));
  bx(g,1.25,1.1,0.2,0xd8323c,0,2.0,-1.1); bx(g,1.05,0.8,0.02,i===1?0x3fb8b0:0xf2cf4e,0,2.0,-0.99,{out:0,m:{emissive:0x6a4a10,emissiveIntensity:0.5}});
},[],[0xd8323c],[[0x3fb8b0],[0x30343f]]);
neu(1,'m_flipper');

/* ---------- 3 Wohnzimmer ---------- */
it('untersetzer','Untersetzer',0.16,0.08,g=>{ for(let i=0;i<4;i++) cy(g,0.14,0.14,0.015,[0xf07ab0,0x4db8a8,0xf29a4a,0x8a63c9][i],0,0.008+i*0.016,0,{out:0.008},12); },{flat:true});
it('tanzmatte','Tanzmatte',0.42,0.06,g=>{ bx(g,0.78,0.03,0.78,0x30343f,0,0.015,0); [[0,0.24,0xf07ab0],[0,-0.24,0x4db8f0],[0.24,0,0xf2cf4e],[-0.24,0,0x6fbf6a]].forEach(([x,z,c])=>add(g,new T.ConeGeometry(0.1,0.14,3),c,x,0.035,z,{r:[RX,0,Math.atan2(x,z)+Math.PI],s:[1,1,0.1],out:0})); },{flat:true});
Object.assign(STACK,{tanzmatte:{step:0,max:2}});
it('porzellanfigur','Porzellanfigur',0.14,0.46,g=>{ cy(g,0.12,0.13,0.05,0xf4f4f0,0,0.025,0,{},12); add(g,new T.ConeGeometry(0.11,0.26,10),0x8ab8e0,0,0.18,0); sp(g,0.06,0xf4f4f0,0,0.36,0); sp(g,0.05,0xf2cf4e,0,0.41,-0.01,{s:[1,0.6,1],out:0}); });
col('porzellanfigur',[0x8ab8e0],[[0xf07ab0],[0x8a63c9]]);
it('kristallschale','Kristallschale',0.26,0.22,g=>{ cy(g,0.24,0.1,0.18,0xdff4ff,0,0.11,0,{m:glass},10); cy(g,0.1,0.12,0.03,0xdff4ff,0,0.015,0,{m:glass},10); });
it('briefmarken','Briefmarkenalbum',0.26,0.1,g=>{ bx(g,0.42,0.08,0.52,0x2f6a4a,0,0.04,0); bx(g,0.38,0.01,0.48,0xfff7ea,0.02,0.085,0,{out:0}); [[-0.08,0.1,0xd8323c],[0.08,0.1,0x4d8fe0],[-0.08,-0.1,0xf2cf4e],[0.08,-0.1,0x6fbf6a]].forEach(([x,z,c])=>bx(g,0.1,0.004,0.12,c,x,0.092,z,{out:0})); },{flat:true});
col('briefmarken',[0x2f6a4a],[[0x8a1f3a],[0x34507a]]);
Object.assign(STACK,{briefmarken:{step:0,max:3}});
it('teelicht','Teelichtglas',0.1,0.2,g=>{ cy(g,0.09,0.08,0.16,0xf29a4a,0,0.08,0,{m:{transparent:true,opacity:0.7,roughness:0.2}},12); cy(g,0.06,0.06,0.02,0xfff7ea,0,0.05,0,{out:0},12); sp(g,0.02,0xffc860,0,0.09,0,{out:0,m:{emissive:0xffa020,emissiveIntensity:0.8}}); });
col('teelicht',[0xf29a4a],[[0xf07ab0],[0x4db8a8]]);
it('dekokugeln','Dekokugeln',0.24,0.24,g=>{ cy(g,0.22,0.14,0.08,0x8c6238,0,0.04,0,{},12); [[-0.07,0.05],[0.08,0.04],[0,-0.08]].forEach(([x,z])=>sp(g,0.08,0xd9a866,x,0.14,z)); });
it('sekt','Sektflasche',0.13,0.8,g=>{ cy(g,0.11,0.12,0.44,0x2f5a3a,0,0.22,0,{m:glass},12); cy(g,0.04,0.11,0.2,0x2f5a3a,0,0.54,0,{m:glass},12); cy(g,0.045,0.045,0.12,0xd9a84a,0,0.7,0); bx(g,0.16,0.14,0.02,0xfff7ea,0,0.24,0.115,{out:0}); });
it('sektglas','Sektgläser',0.18,0.42,g=>{ [-0.06,0.06].forEach(x=>{ cy(g,0.05,0.05,0.02,0xdff4ff,x,0.01,0,{m:glass}); cy(g,0.012,0.012,0.18,0xdff4ff,x,0.1,0,{m:glass}); cy(g,0.045,0.03,0.2,0xdff4ff,x,0.3,0,{m:glass},10); }); });
it('nussknacker','Nussknacker',0.14,0.56,g=>{ cy(g,0.1,0.11,0.05,0x2f6a4a,0,0.025,0); [-0.04,0.04].forEach(x=>cy(g,0.03,0.03,0.16,0x30343f,x,0.12,0)); bx(g,0.16,0.16,0.12,0xd8323c,0,0.28,0); sp(g,0.06,0xf6d2b4,0,0.42,0); cy(g,0.07,0.07,0.12,0x30343f,0,0.51,0); bx(g,0.06,0.03,0.04,0xfff7ea,0,0.39,0.06,{out:0}); });
it('pralinen','Pralinenschachtel',0.24,0.12,g=>{ add(g,new T.CylinderGeometry(0.2,0.2,0.1,3,1),0xd8323c,0,0.05,0,{r:[0,RX,0]}); add(g,new T.CylinderGeometry(0.19,0.19,0.02,3,1),0xd9a84a,0,0.105,0,{r:[0,RX,0],out:0}); },{flat:true});
Object.assign(STACK,{pralinen:{step:0,max:3}});
it('holzelefant','Holzelefant',0.2,0.32,g=>{ sp(g,0.14,0x8c6238,0,0.18,0,{s:[1.3,1,0.9]}); sp(g,0.09,0x8c6238,0.17,0.22,0); stick(g,[0.24,0.2,0],[0.28,0.06,0],0.025,0x8c6238); [[-0.09,-0.06],[-0.09,0.06],[0.09,-0.06],[0.09,0.06]].forEach(([x,z])=>cy(g,0.035,0.035,0.1,0x8c6238,x,0.05,z)); [-0.07,0.07].forEach(z=>sp(g,0.06,0x6a4128,0.15,0.24,z,{s:[0.4,1,1],out:0})); });
it('naehkasten','Nähkästchen',0.26,0.32,g=>{ bx(g,0.46,0.22,0.3,0xc05a6a,0,0.11,0); bx(g,0.48,0.06,0.32,0xa84050,0,0.25,0); [[-0.12,0xf2cf4e],[0,0x4db8f0],[0.12,0xfff7ea]].forEach(([x,c])=>cy(g,0.035,0.035,0.06,c,x,0.31,0,{out:0.008})); });
it('telefonbuch','Telefonbuch',0.26,0.12,g=>{ bx(g,0.42,0.12,0.56,0xf2cf4e,0,0.06,0); bx(g,0.4,0.11,0.54,0xfff7ea,0.012,0.06,0,{out:0}); bx(g,0.2,0.004,0.1,0x30343f,0,0.122,0.12,{out:0}); },{flat:true});
it('pager','Pager',0.1,0.08,g=>{ bx(g,0.16,0.05,0.1,0x30343f,0,0.025,0); bx(g,0.1,0.004,0.05,0x8fce5a,0,0.052,0,{out:0,m:{emissive:0x4a8a2a,emissiveIntensity:0.5}}); },{flat:true});
col('pager',[0x30343f],[[0x4db8f0],[0xf07ab0]]);
more('medien','tanzmatte,pager,telefonbuch'); more('deko','untersetzer,porzellanfigur,kristallschale,teelicht,dekokugeln,holzelefant,nussknacker'); more('kram','briefmarken,sekt,sektglas,pralinen,naehkasten');
it('videorekorder','Videorekorder',0.34,0.16,g=>{ bx(g,0.62,0.12,0.42,0x30343f,0,0.06,0); bx(g,0.3,0.03,0.01,0x15151c,-0.1,0.08,0.21,{out:0}); bx(g,0.1,0.03,0.01,0x8fce5a,0.2,0.08,0.21,{out:0,m:{emissive:0x4a8a2a,emissiveIntensity:0.6}}); },{flat:true});
it('keksdose','Keksdose',0.22,0.2,g=>{ cy(g,0.2,0.2,0.14,0x2f5a9a,0,0.07,0,{},16); cy(g,0.21,0.21,0.04,0x2f5a9a,0,0.15,0,{},16); cy(g,0.12,0.12,0.005,0xf2cf4e,0,0.172,0,{out:0},12); });
col('keksdose',[0x2f5a9a],[[0xd8323c],[0x2f6a4a]]);
more('medien','videorekorder'); more('kram','keksdose');
neu(2,'videorekorder*2,keksdose*3,untersetzer*4,tanzmatte,porzellanfigur*4,kristallschale*3,briefmarken*4,teelicht*6,dekokugeln*4,sekt*3,sektglas*4,nussknacker*3,pralinen*4,holzelefant*4,naehkasten*2,telefonbuch*3,pager');
mobel('m_schaukelstuhl','Schaukelstuhl',1.4,1.8,2.2,(g,i)=>{
  [-0.6,0.6].forEach(x=>add(g,new T.TorusGeometry(1.4,0.05,5,20,0.9),0x8c6238,x,1.45,0,{r:[0,RX,-RX-0.45]}));
  [-0.6,0.6].forEach(x=>{ stick(g,[x,0.15,0.5],[x,0.9,0.45],0.05,0x8c6238); stick(g,[x,0.12,-0.45],[x,2.1,-0.75],0.05,0x8c6238); stick(g,[x,0.9,0.5],[x,0.95,-0.5],0.04,0x8c6238); });
  bx(g,1.2,0.1,1.0,0x8c6238,0,0.7,0); bx(g,1.1,1.2,0.1,0x8c6238,0,1.45,-0.62,{r:[-0.25,0,0]});
  bx(g,1.05,0.14,0.9,i===2?0x4db8a8:0xf29a4a,0,0.82,0.02,{out:0.03}); if(i!==1) bx(g,1.0,0.9,0.12,i===2?0x4db8a8:0xf29a4a,0,1.4,-0.52,{r:[-0.25,0,0],out:0.03});
},[],[0x8c6238,0xf29a4a],[[0x5a3a22,0x8a63c9],[0xd9b88a,0x4db8a8]]);
mobel('m_zeitungsstaender','Zeitungsständer',1.0,0.6,1.1,(g,i)=>{
  [-0.45,0.45].forEach(x=>{ stick(g,[x,0,0.25],[x,0.95,-0.15],0.035,0x30343f); stick(g,[x,0,-0.25],[x,0.95,0.15],0.035,0x30343f); });
  bx(g,0.92,0.04,0.5,0x30343f,0,0.18,0); bx(g,0.92,0.04,0.36,0x30343f,0,0.98,0);
  for(let k=0;k<3;k++) bx(g,0.06,0.55,0.4,[0xfff7ea,0xf29a4a,0x4db8f0][k],-0.2+k*0.18,0.5,0,{r:[0,0,(k-1)*0.12],out:0.012});
},[[1.0,-0.42,0.42,-0.15,0.15]],[0x30343f],[[0xd9a84a],[0xf07ab0]]);
mobel('m_heimtrainer','Heimtrainer',1.0,2.0,2.0,(g,i)=>{
  bx(g,0.9,0.1,0.2,0x30343f,0,0.05,0.85); bx(g,0.9,0.1,0.2,0x30343f,0,0.05,-0.85); bx(g,0.14,0.14,1.8,0xd8dee8,0,0.2,0);
  stick(g,[0,0.2,0.5],[0,1.0,0.2],0.06,0xd8dee8); stick(g,[0,0.2,-0.4],[0,1.6,-0.6],0.06,0xd8dee8);
  cy(g,0.38,0.38,0.12,i===1?0x4db8f0:0xf07ab0,0,0.55,-0.1,{r:[0,0,RX]},16); bx(g,0.4,0.12,0.5,0x30343f,0,1.06,0.2);
  stick(g,[-0.35,1.6,-0.6],[0.35,1.6,-0.6],0.04,0x30343f); bx(g,0.3,0.2,0.08,0x30343f,0,1.75,-0.62); bx(g,0.22,0.1,0.01,0x8fce5a,0,1.77,-0.57,{out:0,m:{emissive:0x4a8a2a,emissiveIntensity:0.5}});
},[],[0xf07ab0,0xd8dee8],[[0x4db8f0,0xd8dee8],[0xf2cf4e,0x30343f]]);
mobel('m_buegelbrett','Bügelbrett',2.4,0.8,1.6,(g,i)=>{
  stick(g,[-0.6,0,-0.3],[0.4,1.25,0.25],0.04,0xd8dee8); stick(g,[-0.6,0,0.3],[0.4,1.25,-0.25],0.04,0xd8dee8);
  stick(g,[0.5,0,-0.3],[-0.4,1.25,0.25],0.04,0xd8dee8); stick(g,[0.5,0,0.3],[-0.4,1.25,-0.25],0.04,0xd8dee8);
  bx(g,2.0,0.06,0.62,0xd8dee8,-0.1,1.3,0); bx(g,2.02,0.04,0.64,i===2?0xf29a4a:0x4db8f0,-0.1,1.35,0,{out:0.012}); add(g,new T.CylinderGeometry(0.32,0.32,0.06,3,1),i===2?0xf29a4a:0x4db8f0,1.0,1.35,0,{r:[0,RX,0],s:[0.9,1,1]});
},[[1.37,-1.0,0.6,-0.25,0.25]],[0x4db8f0,0xd8dee8],[[0xf07ab0,0xd8dee8],[0x8a63c9,0x30343f]]);
neu(2,'m_schaukelstuhl,m_zeitungsstaender,m_heimtrainer,m_buegelbrett');

/* ---------- 4 Spa-Bad ---------- */
it('peelinghandschuh','Peelinghandschuh',0.2,0.08,g=>{ bx(g,0.22,0.05,0.34,0xd8b890,0,0.025,0); bx(g,0.08,0.05,0.12,0xd8b890,0.13,0.025,0.06,{r:[0,0.5,0]}); for(let i=0;i<4;i++) bx(g,0.2,0.006,0.02,0xb89870,0,0.053,-0.12+i*0.08,{out:0}); },{flat:true});
col('peelinghandschuh',[0xd8b890],[[0x9ab88a],[0xb4a0d8]]);
it('bimsstein','Bimsstein',0.14,0.12,g=>{ sp(g,0.12,0xb8b4a8,0,0.06,0,{s:[1.3,0.6,0.9]}); for(let i=0;i<5;i++) sp(g,0.015,0x8a867c,-0.08+i*0.04,0.1,(i%2-0.5)*0.06,{out:0}); });
it('rosenschale','Rosenblütenschale',0.22,0.16,g=>{ cy(g,0.2,0.12,0.1,0xf4f0e8,0,0.05,0,{},14); for(let i=0;i<8;i++){ const a=i/8*Math.PI*2; sp(g,0.05,0xe0526a,Math.cos(a)*0.1,0.11,Math.sin(a)*0.1,{s:[1,0.4,1],out:0}); } });
it('bademantel','Bademantel',0.4,0.18,g=>{ bx(g,0.66,0.14,0.8,0xf4f0e8,0,0.07,0,{out:0.03}); bx(g,0.12,0.02,0.6,0xd8b890,0.12,0.15,0.04,{r:[0,0.3,0],out:0}); [-0.38,0.38].forEach(x=>bx(g,0.14,0.1,0.5,0xf4f0e8,x,0.05,0.1)); },{flat:true});
col('bademantel',[0xf4f0e8],[[0x6cc8c8],[0xb4a0d8]]);
it('saunakuebel','Saunakübel',0.24,0.44,g=>{ cy(g,0.2,0.17,0.28,0xb8885a,0,0.14,0,{},12); [0.06,0.22].forEach(y=>cy(g,0.205,0.205,0.03,0x8d96a8,0,y,0,{out:0},12)); stick(g,[0.1,0.25,0],[0.32,0.42,0],0.025,0xb8885a); cy(g,0.07,0.07,0.04,0xb8885a,0.34,0.43,0); });
it('haarspray','Haarspray',0.1,0.46,g=>{ cy(g,0.08,0.08,0.34,0xd8b890,0,0.17,0,{},12); cy(g,0.08,0.06,0.06,0xd8dee8,0,0.37,0,{},12); cy(g,0.03,0.03,0.05,0xfff7ea,0,0.42,0); });
col('haarspray',[0xd8b890],[[0x6cc8c8],[0xf4f0e8]]);
it('duschhaube','Duschhaube',0.2,0.14,g=>{ sp(g,0.18,0x9ab88a,0,0.02,0,{s:[1,0.6,1]}); add(g,new T.TorusGeometry(0.17,0.02,5,16),0x7a9a6a,0,0.02,0,{r:[RX,0,0],out:0}); },{flat:true});
col('duschhaube',[0x9ab88a,0x7a9a6a],[[0xf29ab0,0xd07890],[0x6cc8c8,0x4aa8a8]]);
it('massageroller','Massageroller',0.24,0.14,g=>{ cy(g,0.06,0.06,0.2,0x9ab88a,0.06,0.06,0,{r:[0,0,RX]},10); stick(g,[0.06,0.06,0],[-0.24,0.06,0],0.02,0xd8b890); },{flat:true});
it('badeperlen','Badeperlenglas',0.14,0.36,g=>{ cy(g,0.12,0.12,0.26,0xdff4ff,0,0.13,0,{m:glass},12); for(let i=0;i<9;i++) sp(g,0.035,[0xf29ab0,0x6cc8c8,0xf2cf4e][i%3],Math.cos(i*2.1)*0.06,0.05+(i%4)*0.04,Math.sin(i*2.1)*0.06,{out:0}); cy(g,0.13,0.13,0.06,0xb8885a,0,0.29,0); });
it('zahnseide','Zahnseide',0.08,0.06,g=>{ bx(g,0.12,0.05,0.1,0x6cc8c8,0,0.025,0); bx(g,0.1,0.01,0.08,0xfff7ea,0,0.055,0,{out:0}); },{flat:true});
it('waermflasche','Wärmflasche',0.24,0.12,g=>{ bx(g,0.36,0.08,0.46,0xe0526a,0,0.04,0,{out:0.02}); cy(g,0.05,0.05,0.12,0xe0526a,0,0.05,-0.28,{r:[RX,0,0]}); for(let i=0;i<4;i++) bx(g,0.3,0.006,0.02,0xc0405a,0,0.084,-0.12+i*0.08,{out:0}); },{flat:true});
col('waermflasche',[0xe0526a,0xc0405a],[[0x6cc8c8,0x4aa8a8],[0xb4a0d8,0x9a82c0]]);
it('lockenwickler','Lockenwickler',0.18,0.1,g=>{ for(let i=0;i<5;i++) cy(g,0.04,0.04,0.16,[0xf29ab0,0xb4a0d8,0x6cc8c8][i%3],-0.12+i*0.06,0.04,0,{r:[RX,0,0],out:0.008},8); },{flat:true});
more('bad','peelinghandschuh,bimsstein,rosenschale,bademantel,saunakuebel,haarspray,duschhaube,massageroller,badeperlen,zahnseide,waermflasche,lockenwickler');
neu(3,'peelinghandschuh*2,bimsstein,rosenschale,bademantel,saunakuebel,haarspray,duschhaube*2,massageroller,badeperlen,zahnseide,waermflasche,lockenwickler*2');

/* ---------- 5 Baumhaus ---------- */
it('holzgemuese','Holzgemüse',0.2,0.16,g=>{ add(g,new T.ConeGeometry(0.05,0.24,8),0xf29a4a,-0.06,0.05,0,{r:[0,0,RX]}); sp(g,0.07,0xe0526a,0.08,0.07,0.04); sp(g,0.06,0x6ab25a,0.06,0.06,-0.08); },{flat:true});
it('spielkasse','Spielzeugkasse',0.24,0.3,g=>{ bx(g,0.4,0.16,0.32,0x5aa8e0,0,0.08,0); bx(g,0.36,0.14,0.14,0x5aa8e0,0,0.2,-0.06,{r:[-0.4,0,0]}); for(let i=0;i<4;i++) sp(g,0.03,[0xf2cf4e,0xf07a6a,0x6ab25a,0xfff7ea][i],-0.1+i*0.07,0.27,-0.06,{out:0}); });
col('spielkasse',[0x5aa8e0],[[0xf07a6a],[0x6ab25a]]);
it('pluschaffe','Plüschaffe',0.22,0.46,g=>{ sp(g,0.15,0x8c5a32,0,0.16,0,{s:[1,1.1,0.9]}); sp(g,0.11,0x8c5a32,0,0.36,0); sp(g,0.07,0xf0c8a0,0,0.34,0.08,{s:[1,0.8,0.5]}); [-0.12,0.12].forEach(x=>sp(g,0.05,0x8c5a32,x,0.4,0,{s:[0.5,1,1]})); [-0.03,0.03].forEach(x=>sp(g,0.015,0x22222c,x,0.4,0.09,{out:0})); });
it('fingerpuppen','Fingerpuppen',0.18,0.22,g=>{ [[-0.08,0xf07a6a],[0,0xf2cf4e],[0.08,0x5aa8e0]].forEach(([x,c])=>{ cy(g,0.035,0.035,0.12,c,x,0.06,0); sp(g,0.04,c,x,0.15,0); sp(g,0.01,0x22222c,x,0.16,0.035,{out:0}); }); });
it('bilderbuch','Bilderbuch',0.26,0.08,g=>{ bx(g,0.46,0.06,0.42,0xf2cf4e,0,0.03,0); bx(g,0.44,0.05,0.4,0xfff7ea,0.012,0.03,0,{out:0}); sp(g,0.06,0xf07a6a,0,0.062,0,{s:[1,0.1,1],out:0}); },{flat:true});
col('bilderbuch',[0xf2cf4e,0xf07a6a],[[0x5aa8e0,0xf2cf4e],[0x6ab25a,0xc05ab0]]);
Object.assign(STACK,{bilderbuch:{step:0,max:4}});
it('wasserpistole','Wasserpistole',0.24,0.22,g=>{ bx(g,0.36,0.1,0.1,0x6ab25a,0,0.16,0); bx(g,0.08,0.16,0.08,0x6ab25a,-0.1,0.06,0,{r:[0,0,0.3]}); cy(g,0.07,0.07,0.1,0xf2cf4e,0.02,0.25,0,{m:{transparent:true,opacity:0.8}}); cy(g,0.02,0.02,0.1,0xf07a6a,0.22,0.16,0,{r:[0,0,RX]}); });
col('wasserpistole',[0x6ab25a,0xf2cf4e],[[0xf07a6a,0x5aa8e0],[0xc05ab0,0xf2cf4e]]);
it('sandform','Sandförmchen',0.16,0.12,g=>{ add(g,new T.CylinderGeometry(0.13,0.09,0.1,5,1),0xf07a6a,0,0.05,0); },{flat:true});
col('sandform',[0xf07a6a],[[0x5aa8e0],[0xf2cf4e]]);
Object.assign(STACK,{sandform:{step:0,max:4}});
it('mundharmonika','Mundharmonika',0.18,0.08,g=>{ bx(g,0.3,0.06,0.08,0xd8dee8,0,0.03,0,{m:{metalness:0.5,roughness:0.3}}); for(let i=0;i<8;i++) bx(g,0.02,0.02,0.01,0x30343f,-0.12+i*0.034,0.03,0.04,{out:0}); },{flat:true});
it('stoffschaf','Stoffschaf',0.22,0.32,g=>{ sp(g,0.15,0xfff7ea,0,0.17,0,{s:[1.3,1,0.9]}); sp(g,0.07,0x30343f,0.18,0.2,0); [[-0.09,-0.06],[-0.09,0.06],[0.09,-0.06],[0.09,0.06]].forEach(([x,z])=>cy(g,0.025,0.025,0.1,0x30343f,x,0.05,z)); });
it('bauernhoftiere','Bauernhoftiere',0.22,0.2,g=>{ sp(g,0.07,0xfff7ea,-0.1,0.08,0,{s:[1.4,1,1]}); sp(g,0.04,0x30343f,-0.12,0.08,0.06,{out:0}); sp(g,0.06,0xf29ab0,0.08,0.07,0.04,{s:[1.3,1,1]}); sp(g,0.04,0xf2cf4e,0.06,0.06,-0.1); });
it('pinselbecher','Pinselbecher',0.14,0.44,g=>{ cy(g,0.11,0.1,0.2,0x5aa8e0,0,0.1,0,{},12); [[0xf07a6a,-0.04],[0xf2cf4e,0.03],[0x6ab25a,0]].forEach(([c,x],i)=>{ stick(g,[x,0.1,(i-1)*0.03],[x*2,0.38,(i-1)*0.05],0.012,0xd9b88a); sp(g,0.02,c,x*2,0.4,(i-1)*0.05,{s:[1,1.6,1],out:0}); }); });
more('spielzeug','holzgemuese,spielkasse,pluschaffe,fingerpuppen,bilderbuch,wasserpistole,sandform,mundharmonika,stoffschaf,bauernhoftiere'); more('kram','pinselbecher');
it('steckspiel','Steckspiel',0.24,0.24,g=>{ bx(g,0.4,0.06,0.4,0xd9b88a,0,0.03,0); [[-0.1,-0.1,0xf07a6a],[0.1,-0.1,0x5aa8e0],[-0.1,0.1,0xf2cf4e],[0.1,0.1,0x6ab25a]].forEach(([x,z,c],i)=>{ stick(g,[x,0.06,z],[x,0.22,z],0.012,0xd9b88a); for(let k=0;k<3-i%2;k++) cy(g,0.06-k*0.012,0.06-k*0.012,0.04,c,x,0.08+k*0.045,z,{out:0.008},10); }); });
more('spielzeug','steckspiel');
neu(4,'steckspiel*2,holzgemuese*5,spielkasse,pluschaffe,fingerpuppen*4,bilderbuch*3,wasserpistole,sandform*4,mundharmonika,stoffschaf*2,bauernhoftiere*3,pinselbecher');

/* ---------- Burg 1 Turmgemach ---------- */
it('hermelinmantel','Hermelinmantel',0.42,0.16,g=>{ bx(g,0.7,0.1,0.82,0x8a1f2a,0,0.05,0,{out:0.03}); bx(g,0.74,0.08,0.18,0xf4f0e8,0,0.11,-0.32,{out:0.02}); [-0.2,0,0.2].forEach(x=>bx(g,0.04,0.02,0.05,0x22222c,x,0.16,-0.32,{out:0})); },{flat:true});
HANG.hermelinmantel=(g=>{ HSM_HANGER(g,0xd9a84a); bx(g,0.12,1.4,0.7,0x8a1f2a,0,-0.86,0); bx(g,0.16,0.26,0.76,0xf4f0e8,0,-0.24,0); [-0.2,0,0.2].forEach(z=>bx(g,0.17,0.05,0.05,0x22222c,0,-0.24,z,{out:0})); bx(g,0.14,0.16,0.76,0xf4f0e8,0,-1.5,0); });
it('samtumhang','Samtumhang',0.4,0.14,g=>{ bx(g,0.66,0.08,0.78,0x2f4a8a,0,0.04,0,{out:0.03}); sp(g,0.05,0xd9a84a,0,0.1,-0.3,{out:0.01}); },{flat:true});
HANG.samtumhang=(g=>{ HSM_HANGER(g,0xd9a84a); add(g,new T.CylinderGeometry(0.16,0.4,1.4,4,1),0x2f4a8a,0,-0.86,0,{r:[0,Math.PI/4,0],s:[0.35,1,1.1]}); sp(g,0.06,0xd9a84a,0,-0.22,0.12,{out:0.01}); });
col('samtumhang',[0x2f4a8a],[[0x2a6a4a],[0x6a3a8a]]);
it('haube','Spitzenhaube',0.18,0.18,g=>{ sp(g,0.15,0xf4f0e8,0,0.05,0,{s:[1,0.8,1]}); add(g,new T.TorusGeometry(0.15,0.02,5,16),0xd8c8a8,0,0.04,0,{r:[RX,0,0],out:0}); });
it('spindel','Handspindel',0.14,0.5,g=>{ cy(g,0.12,0.12,0.04,0x8c5a32,0,0.06,0,{},14); stick(g,[0,0,0],[0,0.48,0],0.015,0x8c5a32); sp(g,0.08,0xe8e0d0,0,0.26,0,{s:[1,1.4,1]}); });
it('brosche','Silberbrosche',0.1,0.06,g=>{ cy(g,0.08,0.08,0.03,0xd8dee8,0,0.015,0,{m:{metalness:0.6,roughness:0.3}},12); sp(g,0.035,0xa81f33,0,0.035,0,{out:0}); },{flat:true});
col('brosche',[0xa81f33],[[0x2a7a56],[0x2f4fa0]]);
it('handschuhe','Lederhandschuhe',0.2,0.08,g=>{ [-0.06,0.06].forEach((x,i)=>{ bx(g,0.12,0.04,0.3,0x8c5a32,x,0.02+i*0.035,0,{r:[0,i*0.2,0]}); bx(g,0.13,0.045,0.08,0x6a4128,x,0.02+i*0.035,0.16,{out:0}); }); },{flat:true});
it('kraeutersack','Kräutersäckchen',0.12,0.2,g=>{ sp(g,0.09,0xd8c8a8,0,0.08,0,{s:[1,1.1,1]}); cy(g,0.04,0.06,0.06,0xd8c8a8,0,0.16,0); cy(g,0.045,0.045,0.02,0x6a3a8a,0,0.15,0,{out:0}); });
col('kraeutersack',[0x6a3a8a],[[0x2a7a56],[0xa81f33]]);
it('liebesbrief','Liebesbrief',0.18,0.04,g=>{ bx(g,0.3,0.02,0.22,0xf4ead8,0,0.01,0); cy(g,0.035,0.035,0.012,0xa81f33,0,0.025,0,{out:0},10); },{flat:true});
more('gewand','hermelinmantel,samtumhang,haube,handschuhe'); more('zierde','spindel,brosche,kraeutersack,liebesbrief');
neu(CH2,'hermelinmantel,samtumhang,haube,spindel,brosche*3,handschuhe*2,kraeutersack*2,liebesbrief');

/* ---------- Burg 2 Gewölbeküche ---------- */
it('schinken','Schinken',0.26,0.26,g=>{ sp(g,0.17,0xa8503a,0,0.15,0,{s:[1.4,0.9,1]}); sp(g,0.13,0xe8a8a0,0.18,0.15,0,{s:[0.3,0.8,0.8],out:0}); cy(g,0.04,0.04,0.12,0xf4ead8,-0.28,0.15,0,{r:[0,0,RX]}); });
it('birnen','Birnenschale',0.22,0.3,g=>{ cy(g,0.2,0.12,0.08,0x8c5a32,0,0.04,0,{},12); [[-0.07,0],[0.07,0.03],[0,-0.07]].forEach(([x,z])=>{ sp(g,0.07,0xc8b83a,x,0.13,z); sp(g,0.045,0xc8b83a,x,0.2,z); stick(g,[x,0.24,z],[x,0.28,z],0.008,0x6a4128); }); });
it('pilzkorb','Pilzkorb',0.24,0.3,g=>{ cy(g,0.2,0.16,0.16,0xb8885a,0,0.08,0,{},12); [[-0.07,0],[0.06,0.05],[0.02,-0.07]].forEach(([x,z])=>{ cy(g,0.025,0.025,0.06,0xf4ead8,x,0.19,z); sp(g,0.06,0x8c5a32,x,0.23,z,{s:[1,0.6,1]}); }); add(g,new T.TorusGeometry(0.17,0.02,5,14,Math.PI),0xb8885a,0,0.16,0,{out:0}); });
it('holzloeffel','Holzlöffelbund',0.22,0.1,g=>{ for(let i=0;i<3;i++){ stick(g,[-0.22,0.03,(i-1)*0.07],[0.1,0.03,(i-1)*0.07],0.015,0xb8885a); sp(g,0.05,0xb8885a,0.15,0.03,(i-1)*0.07,{s:[1.3,0.4,1]}); } cy(g,0.03,0.03,0.2,0x7a9a6a,-0.08,0.04,0,{r:[RX,0,0],out:0}); },{flat:true});
it('salzfass','Salzfass',0.16,0.3,g=>{ cy(g,0.13,0.14,0.22,0x8c6238,0,0.11,0,{},12); [0.04,0.18].forEach(y=>cy(g,0.142,0.142,0.02,0x55586a,0,y,0,{out:0},12)); cy(g,0.12,0.12,0.03,0xf4f4f0,0,0.22,0,{out:0},12); });
it('butterform','Butterform',0.18,0.16,g=>{ bx(g,0.3,0.12,0.22,0xb8885a,0,0.06,0); bx(g,0.22,0.05,0.14,0xf2e08a,0,0.12,0,{out:0}); sp(g,0.03,0xb8885a,0,0.15,0,{out:0}); });
it('hirsesack','Hirsesack',0.24,0.46,g=>{ sp(g,0.2,0xd8c8a0,0,0.18,0,{s:[1,1.1,0.9]}); cy(g,0.08,0.14,0.14,0xd8c8a0,0,0.36,0); cy(g,0.085,0.085,0.03,0x7a5a3a,0,0.34,0,{out:0}); for(let i=0;i<6;i++) sp(g,0.02,0xe8c860,Math.cos(i)*0.05,0.43,Math.sin(i)*0.05,{out:0}); });
it('lauchbund','Lauchbund',0.26,0.12,g=>{ for(let i=0;i<3;i++){ cy(g,0.04,0.04,0.3,0xf4f0e0,-0.08,0.04,(i-1)*0.08,{r:[0,0,RX]}); cy(g,0.03,0.05,0.22,0x5a8a3a,0.18,0.04,(i-1)*0.08,{r:[0,0,RX]}); } },{flat:true});
it('brezelstab','Brezelstange',0.22,0.44,g=>{ cy(g,0.12,0.14,0.04,0x8c6238,0,0.02,0); stick(g,[0,0,0],[0,0.42,0],0.02,0x8c6238); [0.16,0.28].forEach(y=>add(g,new T.TorusGeometry(0.08,0.03,6,12),0xb8702a,0,y,0,{s:[1,0.8,1]})); });
it('gewuerzsack','Gewürzsäckchen',0.12,0.18,g=>{ sp(g,0.09,0xc0653a,0,0.07,0,{s:[1,1,1]}); cy(g,0.04,0.05,0.05,0xc0653a,0,0.15,0); cy(g,0.045,0.045,0.015,0x6a4128,0,0.14,0,{out:0}); });
col('gewuerzsack',[0xc0653a],[[0x7a9a6a],[0xd8b84a]]);
it('schmalztopf','Schmalztopf',0.16,0.26,g=>{ cy(g,0.13,0.11,0.2,0xc8a878,0,0.1,0,{},12); cy(g,0.14,0.14,0.04,0xf4f0e8,0,0.21,0,{out:0.012},12); stick(g,[0,0.2,0],[0.04,0.3,0.02],0.012,0x8c6238); });
more('vorraete','schinken,birnen,pilzkorb,butterform,hirsesack,lauchbund,brezelstab,gewuerzsack,schmalztopf'); more('geschirr','holzloeffel,salzfass');
it('kaeselaib','Käselaib',0.24,0.2,g=>{ cy(g,0.22,0.22,0.16,0xe8c060,0,0.08,0,{},16); cy(g,0.2,0.2,0.005,0xd8a840,0,0.163,0,{out:0},16); bx(g,0.14,0.15,0.005,0xf2d88a,0.1,0.08,0.18,{r:[0,0.6,0],out:0}); });
more('vorraete','kaeselaib');
neu(CH2+1,'kaeselaib*4,schinken*2,birnen*3,pilzkorb*3,holzloeffel*4,salzfass*2,butterform*2,hirsesack,lauchbund,brezelstab*3,gewuerzsack*3,schmalztopf*2');
mobel('m_butterfass','Butterfass',1.0,1.0,2.0,(g,i)=>{
  cy(g,0.42,0.48,1.2,0xb8885a,0,0.6,0,{},14); [0.15,0.6,1.05].forEach(y=>cy(g,0.47-y*0.04,0.47-y*0.04,0.06,0x55586a,0,y,0,{out:0},14));
  cy(g,0.4,0.4,0.06,0x8c6238,0,1.22,0,{},14); stick(g,[0,1.2,0],[0,1.95,0],0.04,0x8c6238); cy(g,0.12,0.12,0.06,0x8c6238,0,1.96,0);
},[],[0xb8885a,0x8c6238],[[0xc0653a,0x6a4128],[0x7a9a6a,0x5a4a30]]);
mobel('m_backtrog','Backtrog',2.0,1.0,1.4,(g,i)=>{
  legs(g,2.0,1.0,0.7,0x6a4128); bx(g,2.0,0.5,1.0,0xb8885a,0,0.95,0); bx(g,2.06,0.08,1.06,0x8c6238,0,1.24,0);
  if(i===1) bx(g,1.6,0.08,0.7,0xf4ead8,0,1.3,0); if(i===2) [-0.7,0.7].forEach(x=>bx(g,0.12,0.12,0.4,0x6a4128,x,1.34,0));
},[[1.28,-0.9,0.9,-0.42,0.42]],[0xb8885a,0x8c6238],[[0xc0653a,0x6a4128],[0x34507a,0x5a4a30]]);
mobel('m_mehlsaecke','Mehlsackstapel',1.8,1.2,1.4,(g,i)=>{
  [[-0.45,0.3,0],[0.45,0.3,0],[0,0.8,0.1]].forEach(([x,y,r],k)=>{ sp(g,0.5,0xe8dcc0,x,y,0,{s:[0.95,0.55,1.1]}); cy(g,0.12,0.18,0.14,0xe8dcc0,x,y+0.02,0.55,{r:[RX,0,0]}); cy(g,0.13,0.13,0.04,0x7a5a3a,x,y+0.02,0.5,{r:[RX,0,0],out:0}); });
  if(i!==1) sp(g,0.14,0xc0653a,0,0.92,0.02,{s:[1.6,0.1,1.6],out:0}); if(i===2) bx(g,0.3,0.2,0.3,0x8c6238,0.6,0.72,0.2);
},[],[0xe8dcc0,0x7a5a3a],[[0xd8c8a0,0x6a4128],[0xc8b890,0x34507a]]);
mobel('m_wasserbottich','Wasserbottich',1.4,1.4,1.2,(g,i)=>{
  cy(g,0.62,0.55,0.9,0xb8885a,0,0.45,0,{},16); [0.15,0.75].forEach(y=>cy(g,0.62-y*0.05,0.62-y*0.05,0.06,0x55586a,0,y,0,{out:0},16));
  cy(g,0.56,0.56,0.02,0x5a8ab0,0,0.84,0,{out:0,m:{roughness:0.15}},16); stick(g,[0.4,0.6,0.2],[0.75,1.15,0.3],0.03,0x8c6238); cy(g,0.12,0.1,0.12,0x8c6238,0.78,1.15,0.3);
},[],[0xb8885a,0x55586a],[[0x8c6238,0x3a3a46],[0xc0653a,0x6a4128]]);
neu(CH2+1,'m_butterfass,m_backtrog,m_mehlsaecke,m_wasserbottich');

/* ---------- Burg 3 Thronsaal ---------- */
it('medaille','Ehrenmedaille',0.12,0.06,g=>{ cy(g,0.09,0.09,0.03,0xd9a84a,0,0.015,0,{m:{metalness:0.6,roughness:0.3}},14); bx(g,0.08,0.012,0.16,0xa81f33,0,0.01,0.14,{out:0}); sp(g,0.03,0xa81f33,0,0.035,0,{s:[1,0.3,1],out:0}); },{flat:true});
it('siegelring','Siegelring',0.08,0.1,g=>{ add(g,new T.TorusGeometry(0.05,0.015,6,14),0xd9a84a,0,0.05,0,{out:0.008}); bx(g,0.05,0.03,0.04,0xd9a84a,0,0.1,0,{out:0.008}); });
col('siegelring',[0xd9a84a],[[0xd8dee8]]);
it('buestchen','Marmorbüste',0.18,0.5,g=>{ bx(g,0.26,0.1,0.26,0x6e6880,0,0.05,0); sp(g,0.13,0xe8e4dc,0,0.2,0,{s:[1.4,0.8,0.8]}); sp(g,0.1,0xe8e4dc,0,0.38,0,{s:[0.9,1.1,1]}); });
it('tafelaufsatz','Tafelaufsatz',0.26,0.5,g=>{ cy(g,0.14,0.18,0.05,0xd9a84a,0,0.025,0); stick(g,[0,0.05,0],[0,0.3,0],0.03,0xd9a84a); cy(g,0.26,0.08,0.1,0xd9a84a,0,0.35,0,{m:{metalness:0.5,roughness:0.35}},14); [[-0.08,0xa81f33],[0.08,0x2a7a56],[0,0xd9a84a]].forEach(([x,c],i)=>sp(g,0.06,c,x,0.44,(i-1)*0.06)); });
it('trauben','Weintraubenschale',0.2,0.24,g=>{ cy(g,0.18,0.1,0.06,0xd8dee8,0,0.03,0,{m:{metalness:0.5,roughness:0.3}},12); for(let i=0;i<10;i++) sp(g,0.035,0x6a3a8a,(i%3-1)*0.05,0.09+Math.floor(i/4)*0.04,((i*7)%3-1)*0.04,{out:0}); });
col('trauben',[0x6a3a8a],[[0x9ab84a]]);
it('zuckerwerk','Zuckerwerk',0.2,0.18,g=>{ cy(g,0.18,0.18,0.03,0xf4f0e8,0,0.015,0,{},14); for(let i=0;i<6;i++){ const a=i/6*Math.PI*2; sp(g,0.04,[0xf29ab0,0xf2cf4e,0xfff7ea][i%3],Math.cos(a)*0.1,0.06,Math.sin(a)*0.1,{s:[1,0.8,1]}); } sp(g,0.05,0xa81f33,0,0.08,0); });
it('wuerfelbecher','Würfelbecher',0.12,0.26,g=>{ cy(g,0.1,0.09,0.22,0x6a4128,0,0.11,0,{},12); [[0.14,0.04],[0.18,-0.08]].forEach(([x,z])=>bx(g,0.06,0.06,0.06,0xf4f0e8,x,0.03,z)); });
it('hackbrett','Hackbrett',0.36,0.14,g=>{ add(g,new T.CylinderGeometry(0.3,0.42,0.1,4,1),0x8c5a32,0,0.05,0,{r:[0,Math.PI/4,0],s:[1,1,0.6]}); for(let i=0;i<8;i++) bx(g,0.6-i*0.04,0.005,0.006,0xd8dee8,0,0.105,-0.18+i*0.05,{out:0}); },{flat:true});
it('federbarett','Federbarett',0.2,0.3,g=>{ cy(g,0.18,0.16,0.06,0x2f4fa0,0,0.03,0,{},14); sp(g,0.16,0x2f4fa0,0,0.06,0,{s:[1,0.35,1]}); stick(g,[0.08,0.08,0],[0.24,0.3,-0.04],0.025,0xf4f0e8); });
col('federbarett',[0x2f4fa0],[[0xa81f33],[0x2a7a56]]);
it('geschenk','Geschenkkästchen',0.16,0.24,g=>{ bx(g,0.24,0.18,0.24,0xa81f33,0,0.09,0); bx(g,0.25,0.19,0.05,0xd9a84a,0,0.09,0,{out:0}); bx(g,0.05,0.19,0.25,0xd9a84a,0,0.09,0,{out:0}); sp(g,0.05,0xd9a84a,0,0.2,0,{s:[1.5,0.6,0.8],out:0}); });
col('geschenk',[0xa81f33],[[0x2f4fa0],[0x2a7a56]]);
it('goldwaage','Goldwaage',0.24,0.44,g=>{ bx(g,0.3,0.04,0.18,0x6a4128,0,0.02,0); stick(g,[0,0.04,0],[0,0.4,0],0.02,0xd9a84a); stick(g,[-0.2,0.38,0],[0.2,0.38,0],0.012,0xd9a84a); [-0.2,0.2].forEach(x=>{ stick(g,[x,0.38,0],[x,0.2,0],0.006,0xd9a84a); cy(g,0.07,0.05,0.02,0xd9a84a,x,0.19,0,{},10); }); });
more('zierde','medaille,buestchen,tafelaufsatz,trauben,zuckerwerk,wuerfelbecher,hackbrett,federbarett,geschenk'); more('schatz','siegelring,goldwaage');
it('reliquiar','Reliquiar',0.2,0.42,g=>{ bx(g,0.3,0.06,0.22,0xd9a84a,0,0.03,0); bx(g,0.26,0.2,0.18,0xd9a84a,0,0.16,0,{m:{metalness:0.5,roughness:0.35}}); add(g,new T.CylinderGeometry(0.01,0.16,0.12,4,1),0xd9a84a,0,0.32,0,{r:[0,Math.PI/4,0],s:[1,1,0.7]}); sp(g,0.035,0xa81f33,0,0.17,0.095,{out:0}); });
it('silberteller','Silberteller',0.24,0.08,g=>{ cy(g,0.24,0.2,0.04,0xd8dee8,0,0.02,0,{m:{metalness:0.6,roughness:0.25}},18); cy(g,0.16,0.16,0.005,0xb8c2d0,0,0.042,0,{out:0},16); },{flat:true});
Object.assign(STACK,{silberteller:{step:0,max:4}});
more('schatz','reliquiar,silberteller');
neu(CH2+2,'reliquiar*3,silberteller*3,medaille*5,siegelring*4,buestchen*4,tafelaufsatz*3,trauben*4,zuckerwerk*5,wuerfelbecher*3,hackbrett*2,federbarett*2,geschenk*4,goldwaage*2');
mobel('m_prunkvase','Prunkvase',1.0,1.0,2.4,(g,i)=>{
  cy(g,0.35,0.42,0.2,0x6e6880,0,0.1,0,{},8); sp(g,0.45,0x2f4fa0,0,0.85,0,{s:[1,1.3,1]}); cy(g,0.2,0.3,0.6,0x2f4fa0,0,1.55,0,{},14); cy(g,0.3,0.2,0.12,0xd9a84a,0,1.9,0,{},14);
  cy(g,0.46,0.46,0.06,0xd9a84a,0,0.9,0,{out:0},16); if(i!==1) for(let k=0;k<3;k++) stick(g,[0,1.9,0],[Math.cos(k*2)*0.4,2.35,Math.sin(k*2)*0.4],0.02,0x6a8a3a);
},[],[0x2f4fa0,0xd9a84a],[[0xa81f33,0xd9a84a],[0x2a7a56,0xd8dee8]]);
mobel('m_bueste','Ehrenbüste',1.0,1.0,2.6,(g,i)=>{
  bx(g,0.9,0.2,0.9,0x6e6880,0,0.1,0); cy(g,0.32,0.36,1.2,0x8a84a4,0,0.8,0,{},i===1?4:10); bx(g,0.8,0.12,0.8,0x6e6880,0,1.46,0);
  sp(g,0.3,0xe8e4dc,0,1.7,0,{s:[1.5,0.7,0.8]}); sp(g,0.22,0xe8e4dc,0,2.05,0,{s:[0.9,1.15,1]}); if(i===2) add(g,new T.TorusGeometry(0.22,0.04,5,14),0xd9a84a,0,2.22,0,{r:[RX,0,0]});
},[],[0x8a84a4,0x6e6880],[[0x8a1f3a,0x5a1a2a],[0x2a7a56,0x1f4a3a]]);
mobel('m_ehrenregal','Ehrenregal',2.2,0.9,2.8,(g,i)=>{
  [-1.04,1.04].forEach(x=>{ bx(g,0.14,2.8,0.9,0x4a2e20,x,1.4,0); sp(g,0.1,0xd9a84a,x,2.86,0.3); });
  [0.3,1.15,2.0].forEach(y=>bx(g,2.1,0.1,0.86,0x6a4128,0,y-0.05,0)); bx(g,2.2,0.14,0.2,0x4a2e20,0,2.75,-0.35);
  bx(g,2.1,2.5,0.06,i===1?0x2f4fa0:0xa81f33,0,1.4,-0.42,{out:0}); if(i===2) bx(g,2.2,0.12,0.9,0xd9a84a,0,2.78,0);
},[0.3,1.15,2.0].map((y,n)=>[y,-0.9,0.9,-0.32,0.38,n<2?0.75:0.7,true]),[0x4a2e20,0xa81f33],[[0x2a2430,0x2f4fa0],[0x6a4128,0x2a7a56]]);
neu(CH2+2,'m_prunkvase,m_bueste,m_ehrenregal');

/* ---------- Burg 4 Schmiede ---------- */
it('lederschuerze','Lederschürze',0.38,0.12,g=>{ bx(g,0.6,0.06,0.8,0x8c5a32,0,0.03,0,{out:0.02}); stick(g,[-0.2,0.06,-0.4],[0.2,0.06,-0.4],0.015,0x6a4128); },{flat:true});
HANG.lederschuerze=(g=>{ HSM_HANGER(g,0x55586a); bx(g,0.08,1.2,0.6,0x8c5a32,0,-0.8,0); stick(g,[0,-0.15,-0.2],[0,-0.15,0.2],0.015,0x6a4128); bx(g,0.09,0.25,0.4,0x6a4128,0,-0.9,0,{out:0}); });
it('wappenrock','Wappenrock',0.4,0.12,g=>{ bx(g,0.66,0.08,0.82,0xb84a2a,0,0.04,0,{out:0.02}); add(g,new T.OctahedronGeometry(0.12),0xa87a3a,0,0.1,0,{s:[1,0.2,1.3],out:0}); },{flat:true});
HANG.wappenrock=(g=>{ HSM_HANGER(g,0x55586a); bx(g,0.1,1.3,0.66,0xb84a2a,0,-0.85,0); add(g,new T.OctahedronGeometry(0.16),0xa87a3a,0.06,-0.7,0,{s:[0.2,1.3,1],out:0}); });
col('wappenrock',[0xb84a2a],[[0x34507a],[0x2f6a4a]]);
it('gambeson','Gambeson',0.4,0.18,g=>{ bx(g,0.68,0.14,0.8,0xd8c8a0,0,0.07,0,{out:0.02}); for(let i=0;i<5;i++) bx(g,0.66,0.01,0.02,0xb8a880,0,0.145,-0.3+i*0.15,{out:0}); },{flat:true});
HANG.gambeson=(g=>{ HSM_HANGER(g,0x55586a); bx(g,0.16,0.9,0.68,0xd8c8a0,0,-0.62,0); [-1,1].forEach(k=>bx(g,0.14,0.5,0.22,0xd8c8a0,0,-0.4,k*0.44,{r:[k*0.4,0,0]})); for(let i=0;i<5;i++) bx(g,0.17,0.02,0.66,0xb8a880,0,-0.3-i*0.15,0,{out:0}); });
it('kettenrolle','Kettenrolle',0.2,0.22,g=>{ for(let i=0;i<5;i++) add(g,new T.TorusGeometry(0.06,0.018,5,10),0x8d96a8,Math.cos(i*1.3)*0.08,0.06+i*0.03,Math.sin(i*1.3)*0.08,{r:[RX,0,i*0.7],out:0}); });
it('pfeilbuendel','Pfeilbündel',0.3,0.12,g=>{ for(let i=0;i<5;i++){ const z=(i-2)*0.035; stick(g,[-0.3,0.05,z],[0.26,0.05,z],0.01,0xb8885a); add(g,new T.ConeGeometry(0.025,0.07,4),0x8d96a8,0.3,0.05,z,{r:[0,0,-RX],out:0}); bx(g,0.08,0.03,0.005,0xf4f0e8,-0.27,0.07,z,{out:0}); } cy(g,0.06,0.06,0.04,0x6a4128,0,0.05,0,{r:[RX,0,0],out:0}); },{flat:true});
it('speerspitze','Speerspitze',0.2,0.08,g=>{ add(g,new T.ConeGeometry(0.06,0.3,4),0xb8c2d0,0.04,0.03,0,{r:[0,0,-RX],s:[1,1,0.3]}); cy(g,0.03,0.035,0.1,0x55586a,-0.15,0.03,0,{r:[0,0,RX]}); },{flat:true});
Object.assign(STACK,{speerspitze:{step:0,max:4}});
it('meissel','Meißel',0.2,0.06,g=>{ bx(g,0.28,0.03,0.04,0x8d96a8,0.04,0.02,0); bx(g,0.06,0.04,0.05,0x55586a,-0.13,0.025,0); },{flat:true});
it('lederriemen','Lederriemen',0.22,0.08,g=>{ add(g,new T.TorusGeometry(0.14,0.025,4,16),0x6a4128,0,0.03,0,{r:[RX,0,0],out:0.01}); add(g,new T.TorusGeometry(0.09,0.025,4,14),0x8c5a32,0,0.06,0,{r:[RX,0,0],out:0.01}); },{flat:true});
it('drahtrolle','Drahtrolle',0.16,0.12,g=>{ cy(g,0.14,0.14,0.1,0xa87a3a,0,0.05,0,{m:{metalness:0.5,roughness:0.4}},14); cy(g,0.05,0.05,0.11,0x3a3a46,0,0.05,0,{out:0},10); });
it('nietendose','Nietendose',0.14,0.16,g=>{ cy(g,0.12,0.12,0.12,0x55586a,0,0.06,0,{},12); for(let i=0;i<6;i++) sp(g,0.02,0xb8c2d0,Math.cos(i)*0.06,0.13,Math.sin(i)*0.06,{out:0}); });
more('gewand','lederschuerze,wappenrock,gambeson'); more('werkzeug','kettenrolle,meissel,lederriemen,drahtrolle,nietendose'); more('waffen','pfeilbuendel,speerspitze');
it('wetzstein','Wetzstein',0.2,0.1,g=>{ bx(g,0.34,0.06,0.12,0x8a8478,0,0.03,0,{r:[0,0.2,0]}); bx(g,0.34,0.02,0.12,0x6e6a60,0,0.07,0,{r:[0,0.2,0],out:0}); },{flat:true});
more('werkzeug','wetzstein');
neu(CH2+3,'wetzstein*2,lederschuerze,wappenrock,gambeson,kettenrolle,pfeilbuendel*3,speerspitze*2,meissel*3,lederriemen,drahtrolle,nietendose');
mobel('m_sattelbock','Sattelbock',1.8,0.9,1.6,(g,i)=>{
  [[-0.7,-0.3],[-0.7,0.3],[0.7,-0.3],[0.7,0.3]].forEach(([x,z])=>stick(g,[x*1.1,0,z*1.3],[x,1.0,0],0.06,0x6a4128)); bx(g,1.6,0.14,0.18,0x6a4128,0,1.02,0);
  sp(g,0.5,0x8c5a32,0,1.12,0,{s:[1.4,0.45,0.9]}); bx(g,0.2,0.3,0.06,0x8c5a32,0.55,1.25,0); stick(g,[0,1.1,0.42],[0,0.55,0.48],0.02,0x55586a); add(g,new T.TorusGeometry(0.08,0.02,5,10),0x8d96a8,0,0.5,0.48,{out:0});
  if(i===2) bx(g,1.1,0.04,0.95,0xb84a2a,0,1.08,0,{out:0});
},[],[0x8c5a32,0x6a4128],[[0x3a3a46,0x55586a],[0xa87a3a,0x6a4128]]);
mobel('m_loeschtrog','Löschtrog',2.2,1.0,1.0,(g,i)=>{
  bx(g,2.2,0.7,1.0,0x6e6880,0,0.35,0); bx(g,1.9,0.02,0.7,0x3a5a7a,0,0.66,0,{out:0,m:{roughness:0.15}}); bx(g,2.26,0.1,1.06,0x55586a,0,0.72,0);
  if(i!==1){ stick(g,[0.6,0.7,0.1],[1.0,1.0,0.3],0.03,0x3a3a46); add(g,new T.TorusGeometry(0.06,0.02,5,10),0x3a3a46,1.0,1.0,0.3,{out:0}); } if(i===2) bx(g,0.5,0.06,0.3,0x8c5a32,-0.7,0.8,0);
},[],[0x6e6880,0x55586a],[[0x8a7a6a,0x6a4128],[0x5a5668,0x3a3a46]]);
neu(CH2+3,'m_sattelbock,m_loeschtrog');

/* ---------- Burg 5 Zauberturm ---------- */
const glow_=c=>({m:{emissive:c,emissiveIntensity:0.6}});
it('kristallsplitter','Kristallsplitter',0.14,0.3,g=>{ [[0,0.2,0],[-0.06,0.12,0.4],[0.06,0.14,-0.4]].forEach(([x,h,r])=>add(g,new T.ConeGeometry(0.04,h,6),0xb8a0ee,x,h/2,0,Object.assign({r:[0,0,r]},glow_(0x8a63c9)))); cy(g,0.1,0.12,0.04,0x6e6880,0,0.02,0); });
col('kristallsplitter',[0xb8a0ee],[[0x8ae0d8],[0xf2d98a]]);
it('mondsteine','Mondsteine',0.16,0.12,g=>{ cy(g,0.14,0.12,0.04,0x3a2416,0,0.02,0,{},12); [[-0.05,0.03],[0.05,0.02],[0,-0.06]].forEach(([x,z])=>sp(g,0.045,0xe8e8f4,x,0.07,z,Object.assign({s:[1,0.7,1]},glow_(0x6a6a9a)))); });
it('feenstaub','Feenstaubglas',0.12,0.32,g=>{ cy(g,0.09,0.09,0.24,0xdff4ff,0,0.12,0,{m:glass},12); cy(g,0.07,0.07,0.14,0xf2d98a,0,0.08,0,Object.assign({out:0},glow_(0xd9b44a)),12); cy(g,0.05,0.07,0.06,0x8c5a32,0,0.27,0); });
col('feenstaub',[0xf2d98a],[[0xb8a0ee],[0x8ae0d8]]);
it('zauberspiegel','Zauberspiegel',0.2,0.5,g=>{ cy(g,0.12,0.14,0.05,0x3a2416,0,0.025,0); stick(g,[0,0.05,0],[0,0.14,0],0.03,0x3a2416); cy(g,0.17,0.17,0.04,0xd9b44a,0,0.32,0,{r:[RX,0,0]},16); cy(g,0.14,0.14,0.02,0x8ae0d8,0,0.32,0.02,Object.assign({r:[RX,0,0],out:0},glow_(0x3a9a9a)),16); });
it('pendel','Pendel',0.12,0.4,g=>{ bx(g,0.2,0.03,0.14,0x3a2416,0,0.015,0); stick(g,[-0.08,0.03,0],[-0.08,0.38,0],0.012,0x3a2416); stick(g,[-0.08,0.38,0],[0.04,0.38,0],0.012,0x3a2416); stick(g,[0.04,0.38,0],[0.04,0.12,0],0.004,0xd9b44a); add(g,new T.ConeGeometry(0.04,0.08,6),0xb8a0ee,0.04,0.08,0,Object.assign({r:[Math.PI,0,0]},glow_(0x8a63c9))); });
it('glaskolben','Glaskolben',0.14,0.38,g=>{ sp(g,0.12,0xdff4ff,0,0.12,0,{m:glass}); cy(g,0.03,0.03,0.18,0xdff4ff,0,0.28,0,{m:glass}); sp(g,0.1,0x3a9a9a,0,0.1,0,Object.assign({s:[1,0.7,1],out:0},glow_(0x2a7a7a))); });
col('glaskolben',[0x3a9a9a],[[0xa81f33],[0x7a4ab0]]);
it('retorte','Retorte',0.22,0.36,g=>{ sp(g,0.13,0xdff4ff,-0.06,0.14,0,{m:glass}); stick(g,[0,0.22,0],[0.22,0.32,0],0.025,0xdff4ff); sp(g,0.1,0x7a4ab0,-0.06,0.12,0,Object.assign({s:[1,0.6,1],out:0},glow_(0x5a2a90))); cy(g,0.14,0.16,0.03,0x3a2416,-0.06,0.015,0); });
it('runenwuerfel','Runenwürfel',0.12,0.14,g=>{ [[-0.04,0],[0.05,0.03]].forEach(([x,z],i)=>{ bx(g,0.08,0.08,0.08,0xe8e0d0,x,0.04+i*0.0,z,{r:[0,i*0.6,0]}); bx(g,0.04,0.005,0.01,0x3a3a8a,x,0.082,z,{out:0,r:[0,i*0.6,0]}); }); });
Object.assign(STACK,{runenwuerfel:{step:0,max:3}});
it('kompass','Kompass',0.12,0.08,g=>{ cy(g,0.1,0.1,0.04,0xd9b44a,0,0.02,0,{},14); cy(g,0.085,0.085,0.005,0xf4ead8,0,0.043,0,{out:0},14); add(g,new T.ConeGeometry(0.015,0.14,4),0xa81f33,0,0.05,0,{r:[RX,0,0.6],s:[1,1,0.3],out:0}); },{flat:true});
it('rollenkoecher','Rollenköcher',0.14,0.6,g=>{ cy(g,0.11,0.1,0.44,0x6a4128,0,0.22,0,{},10); [-0.04,0.03,0].forEach((x,i)=>cy(g,0.035,0.035,0.24,0xf4ead8,x,0.5,(i-1)*0.04,{},8)); cy(g,0.115,0.115,0.04,0xd9b44a,0,0.4,0,{out:0},10); });
it('drachenschuppe','Drachenschuppe',0.14,0.06,g=>{ cy(g,0.12,0.04,0.04,0x2a7a56,0,0.02,0,Object.assign({s:[1,1,1.3]},glow_(0x1a4a36)),6); },{flat:true});
col('drachenschuppe',[0x2a7a56],[[0xa81f33],[0x3a3a8a]]);
it('zauberschluessel','Zauberschlüssel',0.18,0.06,g=>{ add(g,new T.TorusGeometry(0.06,0.015,5,12),0xd9b44a,-0.12,0.02,0,{r:[RX,0,0]}); bx(g,0.22,0.025,0.025,0xd9b44a,0.04,0.02,0); [0.1,0.14].forEach(x=>bx(g,0.025,0.025,0.06,0xd9b44a,x,0.02,0.03)); },{flat:true});
more('wissen','kristallsplitter,mondsteine,feenstaub,zauberspiegel,pendel,glaskolben,retorte,runenwuerfel,kompass,rollenkoecher,drachenschuppe,zauberschluessel');
it('orakelkugel','Orakelkugel',0.18,0.4,g=>{ add(g,new T.CylinderGeometry(0.12,0.16,0.1,3,1),0x3a2416,0,0.05,0); sp(g,0.15,0xb8d0ff,0,0.24,0,{m:{transparent:true,opacity:0.75,emissive:0x5a6ab0,emissiveIntensity:0.5}}); sp(g,0.06,0xf4f0ff,0.02,0.26,0.02,{out:0,m:{emissive:0xb8a0ee,emissiveIntensity:0.8}}); });
it('astrolabium','Astrolabium',0.2,0.44,g=>{ cy(g,0.12,0.14,0.04,0x3a2416,0,0.02,0); stick(g,[0,0.04,0],[0,0.14,0],0.02,0xd9b44a); [0,1.2].forEach(r=>add(g,new T.TorusGeometry(0.15,0.015,5,18),0xd9b44a,0,0.29,0,{r:[0,r,0]})); add(g,new T.TorusGeometry(0.15,0.015,5,18),0xd9b44a,0,0.29,0,{r:[RX,0,0]}); sp(g,0.04,0x3a3a8a,0,0.29,0,{out:0}); });
more('wissen','orakelkugel,astrolabium');
neu(CH2+4,'orakelkugel*3,astrolabium*3,kristallsplitter*4,mondsteine*4,feenstaub*4,zauberspiegel*3,pendel*3,glaskolben*4,retorte*3,runenwuerfel*3,kompass*2,rollenkoecher*2,drachenschuppe*3,zauberschluessel*2');
mobel('m_hexenkessel','Hexenkessel',1.4,1.4,1.6,(g,i)=>{
  [0,2.1,4.2].forEach(a=>stick(g,[Math.cos(a)*0.55,0,Math.sin(a)*0.55],[Math.cos(a)*0.4,0.5,Math.sin(a)*0.4],0.05,0x2a2a35));
  sp(g,0.62,0x2a2a35,0,0.85,0,{s:[1,0.85,1]}); cy(g,0.5,0.5,0.06,0x3a9a9a,0,1.22,0,{out:0,m:{emissive:0x2a7a7a,emissiveIntensity:0.8}},18);
  add(g,new T.TorusGeometry(0.55,0.06,6,20),0x2a2a35,0,1.22,0,{r:[RX,0,0]}); if(i===2) stick(g,[0.2,1.1,0],[0.5,1.65,0.1],0.04,0x6a4128);
},[],[0x2a2a35],[[0x6a4a30],[0x3a3a8a]]);
mobel('m_himmelsglobus','Himmelsglobus',1.2,1.2,2.6,(g,i)=>{
  [0,2.1,4.2].forEach(a=>stick(g,[Math.cos(a)*0.5,0,Math.sin(a)*0.5],[0,0.9,0],0.05,0x3a2416)); cy(g,0.06,0.06,0.5,0x3a2416,0,1.1,0);
  sp(g,0.5,0x3a3a8a,0,1.8,0); add(g,new T.TorusGeometry(0.58,0.04,6,24),0xd9b44a,0,1.8,0,{r:[0,0,0.4]}); add(g,new T.TorusGeometry(0.58,0.03,6,24),0xd9b44a,0,1.8,0,{r:[RX,0,0]});
  for(let k=0;k<7;k++) sp(g,0.03,0xf2d98a,Math.cos(k*0.9)*0.46,1.8+Math.sin(k*1.7)*0.2,Math.sin(k*0.9)*0.46,{out:0,m:{emissive:0xd9b44a,emissiveIntensity:0.8}});
},[],[0x3a3a8a,0xd9b44a],[[0x7a4ab0,0xd8dee8],[0x3a9a9a,0xd9b44a]]);
mobel('m_teleskop','Sternenfernrohr',1.4,1.4,2.8,(g,i)=>{
  [0,2.1,4.2].forEach(a=>stick(g,[Math.cos(a)*0.6,0,Math.sin(a)*0.6],[0,1.3,0],0.05,0x3a2416)); cy(g,0.1,0.1,0.12,0xd9b44a,0,1.32,0);
  const t=new T.Group(); t.position.set(0,1.5,0); t.rotation.z=0.7; g.add(t);
  cy(t,0.16,0.12,1.5,i===1?0x7a4ab0:0x3a3a8a,0,0,0,{r:[0,0,RX]},14); [-0.6,0.1,0.75].forEach(x=>cy(t,0.17,0.17,0.06,0xd9b44a,x,0,0,{r:[0,0,RX],out:0},14));
  cy(t,0.14,0.14,0.02,0x8ae0d8,-0.76,0,0,{r:[0,0,RX],out:0,m:{emissive:0x3a9a9a,emissiveIntensity:0.6}},14);
},[],[0x3a3a8a,0xd9b44a],[[0x7a4ab0,0xd8dee8],[0x2a7a56,0xd9b44a]]);
neu(CH2+4,'m_hexenkessel,m_himmelsglobus,m_teleskop');

/* ---------- in die Räume eintragen ---------- */
for(const n in NEU){
  const add=NEU[n].split(','), list=[];
  for(const p of add){ const [t,c]=p.split('*'); for(let i=0;i<(+c||1);i++) list.push(t); }
  LEVELS[n].items.push(...list);
  if(ROOMS[n]) ROOMS[n].items+=','+NEU[n];
}
// Material-Klang
if(window.HSM_MAT) HSM_MAT({
  glas:'milchshake,orakelkugel,lipgloss,eisbecher,strohhalme,kristallschale,teelicht,sekt,sektglas,badeperlen,feenstaub,glaskolben,retorte',
  holz:'holzelefant,holzgemuese,spielkasse,holzloeffel,salzfass,butterform,brezelstab,wuerfelbecher,hackbrett',
  metall:'silberteller,reliquiar,astrolabium,keksdose,serviettenspender,kasse,siegelring,medaille,tafelaufsatz,goldwaage,kettenrolle,speerspitze,meissel,drahtrolle,nietendose,kompass,zauberschluessel',
  stoff:'flipflops,strickmuetze,bademantel,duschhaube,hermelinmantel,samtumhang,haube,handschuhe,kraeutersack,lederschuerze,wappenrock,gambeson,lederriemen,einhorn,pluschaffe,stoffschaf,fingerpuppen',
  papier:'speisekarte,briefmarken,pralinen,telefonbuch,bilderbuch,liebesbrief'
});

/* ---------- Spielstände von früher: Nachschub kommt in die Kisten ---------- */
const _loadLevel=loadLevel;
loadLevel=function(n){
  const had=!!S.levels[n];
  _loadLevel(n);
  if(!had||!NEU[n]) return;
  const want={}; for(const t of LEVELS[n].items) want[t]=(want[t]||0)+1; for(const t in weg) if(want[t]) want[t]=Math.max(0,want[t]-weg[t]);
  const have={};
  for(const k of queue){ const t=k.split(':')[0]; have[t]=(have[t]||0)+1; }
  for(const i of items) if(!i.kat){ have[i.type]=(have[i.type]||0)+1; }
  if(KIT.placed) for(const r of KIT.placed) if(!r.g) have[r.k]=(have[r.k]||0)+1;
  let added=0;
  for(const p of NEU[n].split(',')){ const t=p.split('*')[0]; const miss=(want[t]||0)-(have[t]||0);
    for(let i=0;i<miss;i++){ const vs=VARIANTS[t]||[{}]; queue.push(t+':'+Math.floor(Math.random()*vs.length)); added++; } have[t]=want[t]; }
  if(added){ total+=added; if(!boxes.length){ const sp=boxSpot(); addBox(sp.x,sp.z,'kram'); } saveGame(); }
};
window.HSM_NACHSCHUB=NEU;
})();
