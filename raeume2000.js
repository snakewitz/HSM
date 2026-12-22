'use strict';
/* =========================================================
   2000er: Dachzimmer, Retro-Diner, Spa-Bad, Baumhaus
   sowie Schildkröte und Hase
   ========================================================= */
(()=>{
const {register,mobel,kasten,hot,it,col,legs,ring,liveCanvas,screen,quiet,polyShell,at}=KIT;
const RX=Math.PI/2;
const rectPts=(w,d)=>[[-w,-d],[w,-d],[w,d],[-w,d]];
const glow=(c,i)=>({out:0,cast:false,m:{emissive:c,emissiveIntensity:i===undefined?1:i}});

/* ---------- Bausteine ---------- */
/* Fenster in Wand-Koordinaten (u entlang der Wand) */
function win(w,u,y,ww,hh,o){
  const f=w.f; let m;
  if(o.round){
    cy(f,ww/2+0.2,ww/2+0.2,0.12,o.frame,u,y,0.04,{r:[RX,0,0],cast:false,out:0.03},24);
    m=new T.Mesh(new T.CircleGeometry(ww/2,28),new T.MeshBasicMaterial({map:o.tex?o.tex.t:null}));
  } else {
    bx(f,ww+0.32,hh+0.32,0.1,o.frame,u,y,0.04,{cast:false,out:0.03});
    m=new T.Mesh(new T.PlaneGeometry(ww,hh),new T.MeshBasicMaterial({map:o.tex?o.tex.t:null}));
  }
  m.position.set(u,y,0.11); f.add(m); if(!o.tex) glasses.push(m.material); else if(o.tag) nachtDunkel(m.material,0x2c3a68);   // tag: Blick ins Helle
  bx(f,0.08,hh,0.05,o.frame,u,y,0.13,{out:0,cast:false}); bx(f,ww,0.08,0.05,o.frame,u,y,0.13,{out:0,cast:false});
  w.block(u-ww/2-0.3,u+ww/2+0.3,y-hh/2-0.3,y+hh/2+0.3);
  return m;
}
const nightSky=a=>liveCanvas(96,96,(g,w,h,s)=>{
  g.fillStyle='#1c2050'; g.fillRect(0,0,w,h);
  g.fillStyle='#2c3470'; g.fillRect(0,h*0.62,w,h*0.38);
  g.fillStyle='#fff6c0'; for(let i=0;i<34;i++) if(Math.sin(s*1.7+i*2.3)>-0.55){ const q=i%6?1:2; g.fillRect((i*37)%w,(i*i*7+i*13)%h,q,q); }
  g.beginPath(); g.arc(w*0.7,h*0.28,w*0.1,0,TAU); g.fill(); g.fillStyle='#1c2050'; g.beginPath(); g.arc(w*0.76,h*0.24,w*0.085,0,TAU); g.fill();
  if(a.shoot>0){ const u=1-a.shoot; g.strokeStyle='#ffffff'; g.lineWidth=2; g.beginPath(); g.moveTo(w*u*1.2,h*(0.1+u*0.55)); g.lineTo(w*(u*1.2-0.22),h*(0.1+u*0.55-0.11)); g.stroke(); }
});
function motes(a,n,color,size,make){
  a.motes=[];
  for(let i=0;i<n;i++){ const m=new T.Mesh(new T.BoxGeometry(size,size*0.3,size*0.7),new T.MeshBasicMaterial({color:Array.isArray(color)?color[i%color.length]:color,transparent:true,opacity:0.8,depthWrite:false})); world.add(m); const p={m,i}; make(p,true); a.motes.push(p); }
}

/* ---------- Neue Gegenstände ---------- */
it('schneekugel','Schneekugel',0.24,0.52,g=>{ cy(g,0.2,0.23,0.14,0xc0554a,0,0.07,0); sp(g,0.21,0xdff4ff,0,0.32,0,{m:{transparent:true,opacity:0.55,roughness:0.1}}); cy(g,0.001,0.08,0.18,0x3f9a57,0,0.3,0,{out:0.012}); sp(g,0.05,0xfff7ea,0.08,0.22,0.04,{out:0}); for(let i=0;i<6;i++) sp(g,0.016,0xffffff,Math.cos(i*2)*0.12,0.3+(i%3)*0.06,Math.sin(i*2)*0.12,{out:0}); });
col('schneekugel',[0xc0554a],[[0x4d8fe0],[0x6fbf6a]]);
it('spieluhr','Spieluhr',0.28,0.55,g=>{ cy(g,0.24,0.25,0.2,0xf7c4d8,0,0.1,0,{},8); cy(g,0.2,0.2,0.02,0xcfeaff,0,0.21,0,{out:0}); sp(g,0.06,0xfff3d6,0,0.4,0); cy(g,0.001,0.11,0.13,0xf29ab0,0,0.3,0); cy(g,0.015,0.015,0.14,0xf6d2b4,0.02,0.5,0,{out:0.012}); bx(g,0.04,0.1,0.1,0xf2c14e,0.26,0.1,0); });
it('schal','Schal',0.34,0.14,g=>{ bx(g,0.56,0.1,0.34,0xc0553a,0,0.05,0); [-0.15,0.05].forEach(x=>bx(g,0.09,0.105,0.345,0xf4e2c0,x,0.052,0,{out:0})); for(let i=0;i<6;i++) bx(g,0.09,0.03,0.022,0xc0553a,0.32,0.03,-0.14+i*0.055,{out:0.008}); },{flat:true});
col('schal',[0xc0553a,0xf4e2c0],[[0x35507a,0xc8d8f0],[0x3f7a52,0xf2cf4e]]);
it('handtasche','Handtasche',0.34,0.62,g=>{ bx(g,0.52,0.34,0.24,0xd9778a,0,0.17,0); bx(g,0.54,0.14,0.26,0xc0607a,0,0.34,0); sp(g,0.035,0xf2c14e,0,0.3,0.14,{out:0.012}); add(g,new T.TorusGeometry(0.15,0.025,6,16,Math.PI),0xc0607a,0,0.42,0,{out:0.012}); });
col('handtasche',[0xd9778a,0xc0607a],[[0x4a4458,0x35304a],[0xd9a84a,0xb98a30]]);
const dream=c=>({r:0.45,h:1.4,build(g){ add(g,new T.TorusGeometry(0.38,0.035,6,24),0x8c6238,0,1.0,0.06,{out:0.02}); for(let i=0;i<4;i++) bx(g,0.74,0.012,0.012,0xfff7ea,0,1.0,0.06,{r:[0,0,i*Math.PI/4],out:0}); sp(g,0.06,c,0,1.0,0.07); [-0.24,0,0.24].forEach((x,i)=>{ const l=i===1?0.5:0.35; bx(g,0.012,l,0.012,0xfff7ea,x,0.64-l/2-(i===1?0:-0.02),0.06,{out:0}); sp(g,0.07,c,x,0.62-l,0.07,{s:[0.6,1.7,0.3],out:0.012}); }); }});
const DREAMS=[dream(0x4db8a8),dream(0xc05ab0),dream(0xf29a4a)];
VARIANTS.traumfaenger=DREAMS; ITEMDEF.traumfaenger=Object.assign({name:'Traumfänger',wall:true},DREAMS[0]);
Object.assign(STACK,{schal:{step:0,max:3}});
CATS.kleidung.types+=',schal,handtasche'; CATS.deko.types+=',schneekugel,spieluhr,traumfaenger';

/* =========================================================
   Möbel
   ========================================================= */
/* --- Dachzimmer --- */
kasten('m_schrank','Kleiderschrank',2.6,1.2,3.0,(U,i)=>{
  cabinet(U,{y1:2.9,color:0xb98650,inner:0x8c6238,door:0xd9ac72,shelves:[0.14,1.5],tag:'kleider',single:i===2});
  if(i===1) add(U.l,new T.CylinderGeometry(0.62,0.62,U.d,3,1,false,-RX,Math.PI),0xb98650,0,2.9,0,{r:[RX,0,0],s:[2.1,1,0.5]});
  else bx(U.l,U.w+0.16,0.14,U.d+0.16,0xd9ac72,0,2.98,0);
},[0xb98650,0x8c6238,0xd9ac72],[[0xe8e2f4,0xb9aede,0xfaf7ff],[0x5f8f9a,0x3f6a76,0x7cb0ba]]);
mobel('m_kleiderstange','Kleiderstange',2.6,1.0,3.1,(g,i)=>{
  [-1.22,1.22].forEach(x=>{ cy(g,0.06,0.06,2.9,0x8d96a8,x,1.5,0); bx(g,0.14,0.1,0.95,0x55586a,x,0.06,0); });
  cy(g,0.045,0.045,2.5,0x8d96a8,0,2.75,0,{r:[0,0,RX]}); bx(g,2.5,0.1,0.9,0xd9ac72,0,0.36,0); bx(g,2.5,0.1,0.65,0xd9ac72,0,2.98,0);
  if(i===1) [-1.22,1.22].forEach(x=>sp(g,0.1,0xd9ac72,x,2.98,0)); if(i===2) bx(g,2.5,0.05,0.04,0x8d96a8,0,1.3,0.36);
},[[0.42,-1.15,1.15,-0.4,0.4,0.95],[3.04,-1.15,1.15,-0.28,0.28,99,true]],[0xd9ac72,0x8d96a8],[[0xf4ece0,0xd9a84a],[0x4a4458,0x30343f]]);
KIT.MOBEL.m_kleiderstange.rails=[[2.73,-1.1,1.1,0]];
mobel('m_leiterregal','Leiterregal',2.0,0.95,3.3,(g,i)=>{
  [-0.94,0.94].forEach(x=>{ stick(g,[x,0,0.4],[x,3.3,-0.35],0.055,0xd9ac72); stick(g,[x,0,-0.42],[x,3.3,-0.42],0.055,0xd9ac72); });
  [0.4,1.35,2.3].forEach((y,n)=>bx(g,1.9,0.09,i===1?0.8:0.85-n*0.14,0xb98650,0,y-0.05,i===1?0:-n*0.07));
},[[0.4,-0.85,0.85,-0.36,0.38,0.85,true],[1.35,-0.85,0.85,-0.38,0.22,0.85,true],[2.3,-0.85,0.85,-0.38,0.08,99,true]],[0xd9ac72,0xb98650],[[0xf4ece0,0xd8cff2],[0x6a4a38,0x8c6238]]);
kasten('m_schminktisch','Schminktisch',2.4,1.1,3.0,(U,i)=>{
  drawers(U,{h:1.4,color:0xeadfc7,front:0xf6eedb,topColor:0xd9a8c0,rows:1,cols:2,top:'ablage'});
  const z=-U.d/2+0.08;
  if(i===1){ bx(U.l,1.5,1.3,0.08,0xd9a8c0,0,2.2,z); bx(U.l,1.3,1.1,0.02,0xcfeaff,0,2.2,z+0.06,{out:0}); }
  else { cy(U.l,0.72,0.72,0.08,0xd9a8c0,0,2.3,z,{r:[RX,0,0],s:i===2?[1.25,1,0.9]:[0.85,1,1]},24); cy(U.l,0.6,0.6,0.02,0xcfeaff,0,2.3,z+0.06,{r:[RX,0,0],out:0,s:i===2?[1.25,1,0.9]:[0.85,1,1]},24); }
},[0xeadfc7,0xf6eedb,0xd9a8c0],[[0x5f8f9a,0x7cb0ba,0xf4ece0],[0x6a4a38,0x8c6238,0xd9a84a]]);
mobel('m_koffer','Kofferstapel',1.8,1.1,1.2,(g,i)=>{
  if(i===2){ bx(g,1.7,1.0,1.0,0xa8704a,0,0.5,0); [-0.55,0.55].forEach(x=>bx(g,0.12,1.04,1.04,0x6a4128,x,0.5,0,{out:0.02})); bx(g,1.74,0.12,1.06,0x6a4128,0,1.05,0); return; }
  [[1.75,0.42,1.05,0xa8503a,0.21],[1.5,0.36,0.95,0x4a7a78,0.6],[1.3,0.32,0.85,0xd9a84a,0.94]].forEach(([w,h,d,c,y],n)=>{ bx(g,w,h,d,c,i===1?(n-1)*0.08:0,y,0); bx(g,0.3,0.07,0.04,0x3a2416,i===1?(n-1)*0.08:0,y,d/2+0.01,{out:0.012}); });
},[[1.12,-0.62,0.62,-0.4,0.4]],[0xa8503a,0x4a7a78,0xd9a84a],[[0x6a5a9a,0xd9778a,0xf4ece0],[0x35507a,0x6a4a38,0x8a9a4a]]);
mobel('m_puff','Sitzhocker',1.2,1.2,0.75,(g,i)=>{
  if(i===1) bx(g,1.1,0.62,1.1,0xc05ab0,0,0.34,0); else cy(g,0.56,i===2?0.4:0.56,0.62,0xc05ab0,0,0.34,0,{},i===2?8:22);
  cy(g,0.46,0.46,0.1,0xf2a8d0,0,0.68,0,{out:0.02},22); sp(g,0.05,0xfff3d6,0,0.74,0,{out:0.012});
},[[0.75,-0.38,0.38,-0.38,0.38]],[0xc05ab0,0xf2a8d0],[[0x4db8a8,0x8fe0d0],[0xf29a4a,0xf6c08a]]);
mobel('m_fensterbank','Polsterbank',2.6,1.0,0.95,(g,i)=>{
  legs(g,2.6,1.0,0.75,0x6a4a38); bx(g,2.6,0.12,1.0,0xb98650,0,0.3,0); bx(g,2.6,0.1,1.0,0xb98650,0,0.7,0); bx(g,2.5,0.16,0.92,0x8a9ad0,0,0.83,0);
  if(i===1) [-1.24,1.24].forEach(x=>bx(g,0.14,0.55,0.9,0xb98650,x,1.0,0)); if(i===2) bx(g,2.5,0.7,0.14,0x8a9ad0,0,1.2,-0.43);
},[[0.92,-1.1,1.1,-0.34,0.42]],[0xb98650,0x8a9ad0],[[0xf4ece0,0xd9778a],[0x6a4a38,0xd9a84a]]);
mobel('m_standspiegel','Standspiegel',1.3,0.8,3.0,(g,i)=>{
  [-0.55,0.55].forEach(x=>{ bx(g,0.1,1.7,0.1,0x8c6238,x,0.85,0); bx(g,0.12,0.09,0.75,0x8c6238,x,0.05,0); });
  if(i===0){ cy(g,0.55,0.55,0.1,0xb98650,0,1.85,0,{r:[RX,0,0],s:[0.85,1,1.7]},24); cy(g,0.45,0.45,0.02,0xcfeaff,0,1.85,0.07,{r:[RX,0,0],s:[0.85,1,1.7],out:0},24); }
  else { bx(g,0.95,i===1?2.1:1.6,0.1,0xb98650,0,1.85,0); bx(g,0.8,i===1?1.95:1.45,0.02,0xcfeaff,0,1.85,0.07,{out:0}); if(i===2) cy(g,0.48,0.48,0.1,0xb98650,0,2.65,0,{r:[RX,0,0]},24); }
},[],[0x8c6238,0xb98650],[[0xd9a84a,0xf2c14e],[0xb9aede,0xf4ece0]]);
mobel('m_wuerfelhocker','Nachtregal',1.2,1.0,1.7,(g,i)=>{
  if(i===2){ legs(g,1.2,1.0,1.6,0x6a4a38,0.08); [0.3,0.95,1.62].forEach(y=>cy(g,0.56,0.56,0.08,0xd9ac72,0,y-0.04,0,{s:[1,1,0.85]},22)); return; }
  [-0.55,0.55].forEach(x=>bx(g,0.1,1.6,1.0,0xd9ac72,x,0.8,0)); bx(g,1.2,1.6,0.08,0xb98650,0,0.8,-0.46);
  [0.3,0.95,1.62].forEach(y=>bx(g,1.2,0.1,1.0,0xd9ac72,0,y-0.05,0)); if(i===1) add(g,new T.TorusGeometry(0.5,0.07,6,16,Math.PI),0xd9ac72,0,1.62,-0.42,{r:[0,0,0]});
},[[0.3,-0.42,0.42,-0.36,0.42,0.5,true],[0.95,-0.42,0.42,-0.36,0.42,0.52,true],[1.62,-0.42,0.42,-0.3,0.42,99,true]],[0xd9ac72,0xb98650],[[0xf4ece0,0x8a9ad0],[0x5f8f9a,0x3f6a76]]);
mobel('m_waeschekorb','Wäschekorb',1.2,1.2,1.2,(g,i)=>{
  if(i===1) bx(g,1.1,1.0,0.95,0xb98650,0,0.5,0); else cy(g,0.55,i===2?0.55:0.42,1.0,0xb98650,0,0.5,0,{},i===2?8:18);
  [0.22,0.5,0.78].forEach(y=>add(g,new T.TorusGeometry(i===1?0.5:0.5,0.025,5,i===1?4:20),0x8c6238,0,y,0,{r:[RX,0,i===1?Math.PI/4:0],s:i===1?[1.5,1.3,1]:[1,1,1],out:0})); cy(g,0.55,0.55,0.12,0xd9ac72,0,1.07,0,{},i===2?8:18);
},[[1.14,-0.36,0.36,-0.36,0.36]],[0xb98650,0x8c6238,0xd9ac72],[[0xf4ece0,0xc8bca8,0xfff7ea],[0x6a7a9a,0x4a5a7a,0x8a9aba]]);

/* --- Retro-Diner --- */
mobel('m_eckbank','Diner-Sitzbank',3.0,1.3,2.2,(g,i)=>{
  bx(g,3.0,0.7,1.3,0xf4ece0,0,0.35,0); bx(g,2.9,0.3,1.0,0xd8404a,0,0.85,0.14); bx(g,3.0,1.35,0.32,0xd8404a,0,1.5,-0.49);
  if(i===1) for(let n=0;n<7;n++) cy(g,0.2,0.2,1.3,n%2?0xf4ece0:0xd8404a,-1.29+n*0.43,1.45,-0.4,{out:0.02},10);
  if(i===2) [-1,0,1].forEach(x=>cy(g,0.52,0.52,0.3,0xd8404a,x,2.0,-0.49,{r:[RX,0,0]},20)); else bx(g,3.04,0.1,0.36,0xd8dee8,0,2.2,-0.49);
},[[1.02,-1.3,1.3,-0.28,0.6]],[0xd8404a,0xf4ece0],[[0x3fb0a0,0xf4ece0],[0x35507a,0xf2cf4e]]);
mobel('m_dinertisch','Chromtisch',2.0,2.0,1.5,(g,i)=>{
  cy(g,0.55,0.62,0.09,0xd8dee8,0,0.05,0); cy(g,0.11,0.11,1.3,0xd8dee8,0,0.7,0);
  if(i===1){ bx(g,1.9,0.14,1.6,0xf4ece0,0,1.43,0); bx(g,1.96,0.08,1.66,0xd8404a,0,1.4,0,{out:0.02}); }
  else { cy(g,0.98,0.98,0.14,0xf4ece0,0,1.43,0,{},i===2?8:28); add(g,new T.TorusGeometry(0.97,0.05,6,i===2?8:28),0xd8404a,0,1.43,0,{r:[RX,0,i===2?Math.PI/8:0],out:0}); }
},[[1.52,-0.7,0.7,-0.65,0.65]],[0xd8404a,0xf4ece0],[[0x3fb0a0,0xfff3d6],[0x30343f,0xf2a8c4]]);
mobel('m_vitrine','Kuchenvitrine',2.2,1.1,2.4,(g,i)=>{
  bx(g,2.2,0.8,1.1,0xd8404a,0,0.4,0); [-1.06,1.06].forEach(x=>[-0.5,0.5].forEach(z=>cy(g,0.035,0.035,1.5,0xd8dee8,x,1.55,z)));
  bx(g,2.2,0.07,1.1,0xd8dee8,0,0.84,0); bx(g,2.2,0.06,0.9,0xbfe8f4,0,1.52,-0.08,{m:{transparent:true,opacity:0.55}}); bx(g,2.2,0.09,1.1,0xd8dee8,0,2.3,0);
  if(i===1) cy(g,0.56,0.56,2.2,0xd8404a,0,2.32,0,{r:[0,0,RX],s:[0.5,1,1]},18); if(i===2) [-0.7,0,0.7].forEach(x=>sp(g,0.12,0xf2cf4e,x,2.45,0));
},[[0.88,-0.95,0.95,-0.38,0.45,0.58,true],[1.56,-0.95,0.95,-0.42,0.3,0.7,true]],[0xd8404a],[[0x3fb0a0],[0x8a63c9]]);
mobel('m_chromregal','Chromregal',2.4,0.95,3.3,(g,i)=>{
  [-1.15,1.15].forEach(x=>[-0.4,0.4].forEach(z=>cy(g,0.04,0.04,3.3,0xd8dee8,x,1.65,z)));
  [0.4,1.3,2.2,3.1].forEach(y=>{ bx(g,2.35,0.05,0.9,0xbfc8d6,0,y-0.03,0,{out:0.02}); if(i===1) bx(g,2.4,0.1,0.04,0xd8404a,0,y,0.45,{out:0}); });
  if(i===2) [-1.15,1.15].forEach(x=>sp(g,0.11,0xd8404a,x,3.4,0.4));
},[0.4,1.3,2.2,3.1].map((y,n)=>[y,-1.05,1.05,-0.36,0.4,n<3?0.82:99,true]),[0xbfc8d6,0xd8404a],[[0x8a929f,0x3fb0a0],[0xd9a84a,0x30343f]]);
mobel('m_servierwagen','Servierwagen',1.9,1.1,1.7,(g,i)=>{
  [-0.85,0.85].forEach(x=>[-0.45,0.45].forEach(z=>{ cy(g,0.035,0.035,1.4,0xd8dee8,x,0.82,z); cy(g,0.11,0.11,0.07,0x30343f,x,0.11,z,{r:[0,0,RX]}); }));
  [0.45,1.45].forEach(y=>{ if(i===2) cy(g,0.95,0.95,0.09,0x3fb0a0,0,y-0.05,0,{s:[1,1,0.6]},24); else bx(g,1.85,0.09,1.05,0x3fb0a0,0,y-0.05,0); });
  cy(g,0.045,0.045,1.0,i===1?0xd8404a:0xd8dee8,0.98,1.6,0,{r:[RX,0,0]});
},[[1.45,-0.75,0.75,-0.38,0.38],[0.45,-0.75,0.75,-0.38,0.38,0.85]],[0x3fb0a0],[[0xd8404a],[0xf4ece0]]);
kasten('m_geschirrschrank','Geschirrschrank',2.4,1.1,3.2,(U,i)=>{
  cabinet(U,{y1:3.1,color:0xf4ece0,inner:0xd8d0c0,door:0x9fe0cc,shelves:[0.14,1.6],tag:'kueche',single:i===2});
  if(i===1) add(U.l,new T.CylinderGeometry(0.5,0.5,U.w,16,1,false,0,Math.PI),0xf4ece0,0,3.1,0,{r:[0,0,RX],s:[0.45,1,1]}); else bx(U.l,U.w+0.14,0.14,U.d+0.14,0xd8404a,0,3.17,0);
},[0xf4ece0,0xd8d0c0,0x9fe0cc],[[0xd8404a,0xa83038,0xf4ece0],[0x35507a,0x26385a,0x8fb8f0]]);
kasten('m_anrichte','Anrichte',2.8,1.2,1.7,(U,i)=>{
  drawers(U,{h:1.6,color:0xf2cf9a,front:0xf8dfb4,topColor:0xd8404a,rows:i===1?2:1,cols:2,top:'arbeit'});
},[0xf2cf9a,0xf8dfb4,0xd8404a],[[0x7ac8b8,0x9fe0cc,0xf4ece0],[0xb8c2d0,0xd8dee8,0x35507a]]);
mobel('m_kisten','Limokisten',1.5,1.1,1.5,(g,i)=>{
  [0.35,1.02].forEach((y,n)=>{ const x=i===1?(n?0.1:-0.05):0; bx(g,1.4,0.62,1.0,0xd8404a,x,y,0); bx(g,1.2,0.14,0.02,0xf4ece0,x,y,0.51,{out:0}); for(let k=0;k<5;k++) bx(g,0.05,0.4,0.02,0x8a2a32,x-0.56+k*0.28,y-0.1,0.505,{out:0}); });
  bx(g,1.46,0.08,1.06,0xd9ac72,0,1.38,0); if(i===2) for(let k=0;k<4;k++) cy(g,0.08,0.08,0.34,0x6fbf6a,-0.45+k*0.3,1.6,-0.4);
},[[1.42,-0.55,0.55,-0.25,0.42]],[0xd8404a,0x8a2a32],[[0x35507a,0x1f2f4a],[0x3f8a52,0x245a34]]);
mobel('m_kaugummi','Kaugummiautomat',1.1,1.1,2.4,(g,i)=>{
  cy(g,0.42,0.5,0.14,0x30343f,0,0.07,0); cy(g,0.09,0.09,0.9,0xd8404a,0,0.55,0); cy(g,0.32,0.36,0.4,0xd8404a,0,1.18,0,{},i===1?6:18); bx(g,0.18,0.14,0.06,0xd8dee8,0,1.18,0.33);
  if(i===2) bx(g,0.85,0.8,0.85,0xdff4ff,0,1.83,0,{m:{transparent:true,opacity:0.35}}); else sp(g,0.48,0xdff4ff,0,1.82,0,{m:{transparent:true,opacity:0.35}});
  for(let k=0;k<22;k++) sp(g,0.085,[0xf2cf4e,0x4d8fe0,0x6fbf6a,0xf07ab0][k%4],Math.cos(k*2.4)*0.24,1.6+(k%5)*0.07,Math.sin(k*2.4)*0.24,{out:0}); cy(g,0.2,0.24,0.12,0xd8404a,0,2.33,0);
},[],[0xd8404a],[[0x3fb0a0],[0xd9a84a]]);

/* --- Spa-Bad --- */
mobel('m_handtuchleiter','Handtuchleiter',1.8,0.9,3.0,(g,i)=>{
  [-0.82,0.82].forEach(x=>stick(g,[x,0,0.3],[x,3.0,-0.3],0.06,0xc99a63));
  [0.55,1.5,2.45].forEach(y=>bx(g,1.66,0.08,i===1?0.62:0.5,0xd9ac72,0,y-0.05,0.3-y*0.2));
  if(i===2) [-0.82,0.82].forEach(x=>stick(g,[x,0,-0.4],[x,2.0,-0.1],0.05,0xc99a63));
},[[0.55,-0.72,0.72,-0.02,0.4,0.85,true],[1.5,-0.72,0.72,-0.2,0.2,0.85,true],[2.45,-0.72,0.72,-0.38,0.02,99,true]],[0xc99a63,0xd9ac72],[[0xf4f0e8,0xffffff],[0x6a4a38,0x8c6238]]);
mobel('m_bambusregal','Bambusregal',2.2,0.95,2.6,(g,i)=>{
  [-1.04,1.04].forEach(x=>[-0.38,0.38].forEach(z=>{ cy(g,0.065,0.065,2.55,0xc8b060,x,1.27,z); [0.8,1.7].forEach(y=>cy(g,0.08,0.08,0.05,0x9a8440,x,y,z,{out:0})); }));
  [0.4,1.35,2.3].forEach((y,n)=>{ const w=i===1?2.2-n*0.25:2.2; bx(g,w,0.08,0.9,0xd9c878,0,y-0.05,0); if(i===2) for(let k=0;k<8;k++) bx(g,0.04,0.02,0.88,0x9a8440,-0.95+k*0.27,y,0,{out:0}); });
},[0.4,1.35,2.3].map((y,n)=>[y,-0.82,0.82,-0.36,0.4,n<2?0.86:99,true]),[0xc8b060,0xd9c878,0x9a8440],[[0x8c6238,0xa8784a,0x5a3a20],[0xf4f0e8,0xffffff,0xc8bca8]]);
mobel('m_teakhocker','Teakhocker',1.1,1.0,0.85,(g,i)=>{
  if(i===2) cy(g,0.44,0.34,0.72,0xa8704a,0,0.36,0,{},9); else legs(g,1.1,1.0,0.72,0x8c5a32,0.14);
  if(i===1) cy(g,0.54,0.54,0.12,0xb8825a,0,0.79,0,{},24); else for(let k=0;k<4;k++) bx(g,0.24,0.1,1.0,0xb8825a,-0.39+k*0.26,0.79,0,{out:0.02});
},[[0.86,-0.42,0.42,-0.38,0.38]],[0xa8704a,0x8c5a32,0xb8825a],[[0x6a4a38,0x4a3022,0x8c6238],[0xf4f0e8,0xd8d0c4,0xffffff]]);
kasten('m_badschrank','Badschrank',1.8,1.0,3.0,(U,i)=>{
  cabinet(U,{y1:2.9,color:0xc99a63,inner:0x8c6238,door:0xe8c795,shelves:[0.14,1.5],tag:'bad',single:i!==1});
  if(i===2) cy(U.l,0.9,0.9,0.1,0xc99a63,0,2.95,0,{s:[1,1,0.55]},20); else bx(U.l,U.w+0.12,0.12,U.d+0.12,0xe8c795,0,2.96,0);
},[0xc99a63,0x8c6238,0xe8c795],[[0xf4f0e8,0xc8d8d0,0xffffff],[0x5a7a68,0x3f5a4c,0x8fae98]]);
kasten('m_badkommode','Schubladenturm',1.7,1.1,2.1,(U,i)=>{
  drawers(U,{h:2.0,color:0x8fae98,front:0xa8c8b0,topColor:0xc99a63,rows:i===1?1:2,cols:1,top:'ablage'});
  if(i===2) legs(U.l,U.w,U.d,0.2,0x6a4a38);
},[0x8fae98,0xa8c8b0,0xc99a63],[[0xe8c795,0xf4dcb4,0x8c6238],[0xf4f0e8,0xffffff,0xb8825a]]);
mobel('m_bambusbank','Spa-Bank',3.0,1.0,0.8,(g,i)=>{
  [-1.3,1.3].forEach(x=>bx(g,0.16,0.62,0.95,0x8c5a32,x,0.31,0)); bx(g,2.6,0.08,0.7,0xa8784a,0,0.24,0);
  if(i===1) for(let k=0;k<5;k++) cy(g,0.1,0.1,3.0,0xc8b060,0,0.66,-0.4+k*0.2,{r:[0,0,RX],out:0.02}); else bx(g,3.0,0.14,1.0,0xb8825a,0,0.69,0);
  if(i===2) bx(g,1.2,0.1,0.98,0xf4f0e8,-0.8,0.8,0);
},[[0.82,-1.3,1.3,-0.38,0.38]],[0x8c5a32,0xa8784a,0xb8825a],[[0x5a3a20,0x6a4a38,0x8c6238],[0xc8bca8,0xf4f0e8,0xffffff]]);
mobel('m_rollwagen','Rollwagen',1.5,0.9,2.2,(g,i)=>{
  [-0.66,0.66].forEach(x=>[-0.36,0.36].forEach(z=>{ cy(g,0.035,0.035,2.0,0xd9a84a,x,1.1,z); sp(g,0.08,0x30343f,x,0.08,z); }));
  [0.4,1.2,2.0].forEach(y=>{ bx(g,1.45,0.09,0.86,0xf4f0e8,0,y-0.05,0); if(i===1) add(g,new T.TorusGeometry(0.3,0.02,5,4),0xd9a84a,0,y+0.02,0,{r:[RX,0,Math.PI/4],s:[3.3,1.9,1],out:0}); });
  if(i===2) cy(g,0.04,0.04,0.8,0xd9a84a,0.75,2.2,0,{r:[RX,0,0]});
},[0.4,1.2,2.0].map((y,n)=>[y,-0.56,0.56,-0.3,0.34,n<2?0.7:99,true]),[0xf4f0e8,0xd9a84a],[[0x8fae98,0xd8dee8],[0x6a4a38,0xc0713a]]);
mobel('m_liege','Ruheliege',3.2,1.3,1.5,(g,i)=>{
  legs(g,3.0,1.3,0.4,0x8c5a32,0.16); bx(g,3.2,0.16,1.3,0xb8825a,0,0.44,0); bx(g,3.0,0.18,1.15,0xf4f0e8,0.05,0.6,0);
  bx(g,0.9,0.18,1.15,0xf4f0e8,-1.18,0.92,0,{r:[0,0,i===1?-0.75:-0.45]}); cy(g,0.17,0.17,0.9,0x8fae98,-1.25,1.18,0,{r:[RX,0,0]});
  if(i===2) bx(g,0.7,0.1,1.2,0x8fae98,1.0,0.73,0);
},[[0.71,-0.3,1.3,-0.45,0.45]],[0xf4f0e8,0x8fae98,0xb8825a],[[0x8fc8d0,0xf2a8c4,0x8c6238],[0xe8c795,0x6a7a9a,0x5a3a20]]);
mobel('m_paravent','Paravent',2.8,0.8,2.8,(g,i)=>{
  [[-0.93,0.3],[0,-0.3],[0.93,0.3]].forEach(([x,a])=>{ const p=new T.Group(); p.position.set(x,0,0); p.rotation.y=a; g.add(p); bx(p,0.95,2.6,0.07,0x8c5a32,0,1.45,0); bx(p,0.8,2.4,0.02,0xf4ead8,0,1.45,0.05,{out:0});
    if(i===0) for(let k=0;k<5;k++) sp(p,0.1,0xe0708a,((k*37)%5-2)*0.13,0.9+k*0.34,0.07,{s:[1,1,0.3],out:0});
    else if(i===1) for(let k=0;k<3;k++) cy(p,0.02,0.02,2.2,0x3f8a52,-0.2+k*0.2,1.4,0.07,{out:0});
    else for(let k=0;k<6;k++) bx(p,0.8,0.04,0.02,0x8c5a32,0,0.45+k*0.4,0.07,{out:0}); });
},[],[0x8c5a32,0xf4ead8],[[0x30343f,0xc8d8d0],[0xc99a63,0xfde8d8]]);
mobel('m_bambus','Bambuspflanze',1.0,1.0,3.2,(g,i)=>{
  cy(g,0.42,0.32,0.55,0x55586a,0,0.28,0,{},i===1?4:18); cy(g,0.38,0.38,0.04,0x6a4128,0,0.56,0,{out:0});
  if(i===2){ sp(g,0.65,0x3f9a57,0,1.6,0,{s:[0.75,1.3,0.75]}); cy(g,0.06,0.08,1.0,0x8c6238,0,0.9,0); return; }
  [[-0.14,0,2.6],[0.08,0.1,3.0],[0.14,-0.12,2.2]].forEach(([x,z,h])=>{ cy(g,0.045,0.05,h,0x8fbf4a,x,0.5+h/2,z); [0.5,0.75,1].forEach((q,k)=>sp(g,0.24,0x58a84a,x+(k%2?0.17:-0.17),0.4+h*q,z,{s:[1,0.14,0.34],r:[0,k,k%2?0.4:-0.4],out:0.012})); });
},[],[0x55586a,0x8fbf4a,0x58a84a,0x3f9a57],[[0xf4ead8,0xc8b060,0x8fbf4a,0x58a84a],[0xc0713a,0x6a8a3a,0x3f7a52,0x2f7a52]]);
mobel('m_kerzenbaum','Kerzenbaum',0.9,0.9,2.3,(g,i)=>{
  cy(g,0.3,0.4,0.1,0xd9a84a,0,0.05,0); cy(g,0.05,0.05,1.8,0xd9a84a,0,1.0,0);
  const spots=i===1?[[0,1.95,0]]:i===2?[[-0.3,1.5,0],[0,1.95,0],[0.3,1.7,0]]:[[-0.32,1.75,0],[0,1.95,0],[0.32,1.75,0]];
  spots.forEach(([x,y,z])=>{ if(x) stick(g,[0,y-0.25,0],[x,y-0.05,z],0.03,0xd9a84a); cy(g,0.14,0.1,0.06,0xd9a84a,x,y-0.03,z); cy(g,0.07,0.07,i===1?0.45:0.24,0xfff3d6,x,y+(i===1?0.22:0.12),z); flame(g,x,y+(i===1?0.46:0.25),z,0.45); });
},[],[0xd9a84a],[[0x55586a],[0xc0713a]]);

/* --- Baumhaus --- */
mobel('m_tipi','Spielzelt',2.4,2.4,2.8,(g,i)=>{
  add(g,new T.ConeGeometry(1.2,2.4,i===2?4:7,1,true,0.55,TAU-1.1),0xf4a05a,0,1.2,0,{m:{side:T.DoubleSide},out:0});
  [0,1,2,3].forEach(k=>{ const a=k*RX+0.8; stick(g,[Math.cos(a)*1.1,0,Math.sin(a)*1.1],[-Math.cos(a)*0.25,2.8,-Math.sin(a)*0.25],0.04,0x8c5a32); });
  if(i===1) [0.6,1.2].forEach(y=>add(g,new T.TorusGeometry(1.2*(1-y/2.4)+0.02,0.04,5,7),0xfff3d6,0,y,0,{r:[RX,0,0],out:0}));
  cy(g,0.95,0.95,0.14,0x8fd6d0,0,0.07,0,{out:0.02},20);
},[[0.16,-0.55,0.55,-0.3,0.85]],[0xf4a05a,0x8fd6d0],[[0x8a9ad0,0xf2cf4e],[0x6fbf6a,0xf2a8c4]]);
mobel('m_kindertisch','Basteltisch',2.2,1.6,1.1,(g,i)=>{
  legs(g,2.2,1.6,0.98,0x4da6ff,0.16);
  if(i===1) cy(g,1.1,1.1,0.14,0xffd86b,0,1.03,0,{s:[1,1,0.73]},24); else bx(g,2.2,0.14,1.6,0xffd86b,0,1.03,0);
  if(i===2) bx(g,2.0,0.08,1.4,0x4da6ff,0,0.45,0);
},[[1.1,-0.85,0.85,-0.55,0.55]],[0xffd86b,0x4da6ff],[[0xf4f0e8,0xe0526a],[0x8fce5a,0x8c5a32]]);
mobel('m_pilz','Pilzhocker',1.3,1.3,0.95,(g,i)=>{
  cy(g,0.24,0.34,0.62,0xf4ead8,0,0.31,0); cy(g,0.62,0.66,0.22,0xe0425a,0,0.72,0,{},i===2?8:22); sp(g,0.62,0xe0425a,0,0.82,0,{s:[1,0.14,1],out:0});
  if(i!==1) [[0,0],[0.34,0.2],[-0.32,0.16],[0.1,-0.36],[-0.22,-0.26]].forEach(([x,z])=>sp(g,0.09,0xfff7ea,x,0.89,z,{s:[1,0.3,1],out:0}));
},[[0.93,-0.4,0.4,-0.4,0.4]],[0xe0425a],[[0xf29a4a],[0x8a63c9]]);
mobel('m_puppenhaus','Puppenhaus',2.4,1.1,3.4,(g,i)=>{
  [-1.15,1.15].forEach(x=>bx(g,0.1,2.6,1.1,0xf7c4d8,x,1.3,0)); bx(g,2.4,2.6,0.07,0xfde8d8,0,1.3,-0.52); [0.12,0.98,1.84,2.66].forEach(y=>bx(g,2.4,0.1,1.1,0xffffff,0,y-0.05,0));
  if(i===2) bx(g,2.45,0.3,1.14,0xc0554a,0,2.82,0); else [-1,1].forEach(k=>bx(g,1.5,0.1,1.16,i===1?0x4da6ff:0xc0554a,k*0.6,2.98,0,{r:[0,0,-k*(i===1?0.3:0.55)]}));
  [-0.55,0.55].forEach(x=>bx(g,0.3,0.3,0.02,0xcfeaff,x,2.25,-0.47,{out:0.012}));
},[0.12,0.98,1.84].map(y=>[y,-1.02,1.02,-0.44,0.46,0.72,true]),[0xf7c4d8,0xfde8d8,0xc0554a],[[0x8fd6d0,0xfff3d6,0x35507a],[0xf2cf4e,0xfffaee,0x3f8a52]]);
kasten('m_spieltruhe','Spielzeugkommode',2.8,1.2,1.5,(U,i)=>{
  drawers(U,{h:1.4,color:0xff8a5c,front:0xffd86b,topColor:0xffffff,rows:1,cols:i===1?3:2,top:'ablage'});
},[0xff8a5c,0xffd86b],[[0x4da6ff,0x8fd6d0],[0x8a63c9,0xf2a8c4]]);
kasten('m_kinderschrank','Kinderschrank',2.2,1.1,3.0,(U,i)=>{
  cabinet(U,{y1:2.8,color:0x4da6ff,inner:0x2f6fc0,door:0xffd86b,shelves:[0.14,1.45],tag:'kleider',single:i===2});
  if(i===1) [-0.6,0.6].forEach(x=>sp(U.l,0.28,0x4da6ff,x,2.84,0,{s:[1,1,0.5]})); else add(U.l,new T.ConeGeometry(0.8,0.45,4),0xe0526a,0,3.0,0,{r:[0,Math.PI/4,0],s:[2,1,0.95]});
},[0x4da6ff,0x2f6fc0,0xffd86b],[[0x6fbf6a,0x3f7a42,0xfff3d6],[0xf07ab0,0xb04a80,0xffffff]]);
mobel('m_baumregal','Baumregal',2.6,0.9,3.4,(g,i)=>{
  cy(g,0.14,0.22,3.1,0x8c5a32,0,1.55,-0.28);
  [[-0.6,0.45],[0.6,1.25],[-0.6,2.05],[0.6,2.85]].forEach(([x,y],n)=>{ bx(g,1.3,0.09,0.8,0xc99a63,i===1?0:x,y-0.05,0); if(i===1) return; sp(g,0.22,0x58a84a,x*2.0,y+0.02,-0.2,{s:[0.8,0.5,0.8],out:0.012}); });
  if(i!==2) sp(g,0.45,0x58a84a,0,3.3,-0.28,{s:[1.5,0.6,0.7]}); else [-0.3,0.3].forEach(x=>sp(g,0.3,0xf2a8c4,x,3.25,-0.28));
},[[0.45,-1.15,-0.1,-0.28,0.36,0.7,true],[1.25,0.1,1.15,-0.28,0.36,0.7,true],[2.05,-1.15,-0.1,-0.28,0.36,0.7,true],[2.85,0.1,1.15,-0.28,0.36,99,true]],[0x8c5a32,0xc99a63,0x58a84a],[[0xf4f0e8,0xffffff,0x8fd6d0],[0x6a4a38,0xa8784a,0xf29a4a]]);
mobel('m_schaukelpferd','Schaukelpferd',2.4,0.9,2.0,(g,i)=>{
  [-0.3,0.3].forEach(z=>add(g,new T.TorusGeometry(1.35,0.07,6,20,1.7),0xc0554a,0,1.42,z,{r:[0,0,-RX-0.85]}));
  [-0.6,0.6].forEach(x=>[-0.22,0.22].forEach(z=>stick(g,[x*1.15,0.22,z*1.3],[x*0.75,0.95,z],0.07,0xc99a63)));
  bx(g,1.5,0.55,0.55,0xe8c795,0,1.15,0); bx(g,0.32,0.8,0.34,0xe8c795,0.75,1.55,0,{r:[0,0,-0.45]}); bx(g,0.62,0.32,0.32,0xe8c795,1.05,1.88,0); [-0.11,0.11].forEach(z=>cy(g,0.001,0.07,0.2,0xc99a63,0.85,2.12,z));
  bx(g,0.62,0.12,0.62,0x4da6ff,-0.1,1.46,0); stick(g,[-0.75,1.35,0],[-1.1,0.85,0],0.09,0x6a4128);
  if(i===2) cy(g,0.001,0.07,0.35,0xfff3b0,1.2,2.18,0,{r:[0,0,-0.5]});
},[[1.54,-0.4,0.22,-0.26,0.26]],[0xe8c795,0xc99a63,0x4da6ff,0xc0554a],[[0xf4f4f8,0xc8c8d8,0xe0526a,0x8a63c9],[0x8c5a32,0x6a4128,0x6fbf6a,0x35507a]]);
mobel('m_kaufladen','Kaufladen',2.6,1.3,3.2,(g,i)=>{
  bx(g,2.6,1.1,0.55,0xc99a63,0,0.55,0.36); bx(g,2.7,0.12,0.68,0xe8c795,0,1.16,0.34); [-1.22,1.22].forEach(x=>bx(g,0.1,3.0,0.1,0xc99a63,x,1.5,-0.55)); bx(g,2.5,2.0,0.06,0xfde8d8,0,1.95,-0.62);
  [1.55,2.3].forEach(y=>bx(g,2.4,0.08,0.45,0xe8c795,0,y-0.05,-0.38));
  for(let k=0;k<6;k++) bx(g,0.45,0.08,0.8,k%2?0xffffff:0xe0526a,-1.12+k*0.45,3.12,-0.28,{r:[0.3,0,0],out:i===2?0.03:0.02});
  if(i===1) bx(g,1.3,0.3,0.05,0x8fd6d0,0,0.7,0.66);
},[[1.24,-1.15,1.15,0.1,0.62],[1.55,-1.1,1.1,-0.58,-0.2,0.66,true],[2.3,-1.1,1.1,-0.58,-0.2,0.6,true]],[0xc99a63,0xe8c795,0xe0526a],[[0x8fb8f0,0xf4f0e8,0x3f8a52],[0xf2a8c4,0xfff3d6,0x8a63c9]]);
mobel('m_kistenregal','Obstkistenregal',2.0,1.0,2.0,(g,i)=>{
  const off=i===1?[0.14,-0.14,0.1]:[0,0,0];
  [0.1,0.75,1.4].forEach((y,n)=>{ bx(g,1.8,0.08,0.95,0xd9ac72,off[n],y-0.04,0); [-0.88,0.88].forEach(x=>bx(g,0.08,0.55,0.95,0xb98650,x+off[n],y+0.28,0)); bx(g,1.8,0.3,0.05,0xd9ac72,off[n],y+0.34,-0.46,{out:0.02}); });
  if(i===2) [-0.8,0.8].forEach(x=>cy(g,0.15,0.15,0.08,0x30343f,x,0.0,0.45,{r:[RX,0,0]}));
},[[0.1,-0.68,0.68,-0.38,0.42,0.55,true],[0.75,-0.68,0.68,-0.38,0.42,0.55,true],[1.4,-0.68,0.68,-0.38,0.42,99,true]],[0xd9ac72,0xb98650],[[0x8fd6d0,0x4da6ff],[0xf4f0e8,0xe0708a]]);

/* Standdeko je Raum (ersetzt die überall gleiche Topfpflanze) */
const standDeko=(x,z,make)=>{ const g=new T.Group(); g.position.set(x,0,z); world.add(g); make(g); blocked.push({x0:x-0.5,x1:x+0.5,z0:z-0.5,z1:z+0.5}); return g; };
const pampas=(x,z)=>standDeko(x,z,g=>{   // Bodenvase mit Pampasgras
  cy(g,0.3,0.4,0.5,0xe8d8c8,0,0.25,0,{},14); cy(g,0.2,0.3,0.55,0xe8d8c8,0,0.75,0,{},14); cy(g,0.24,0.2,0.08,0xd8c4b0,0,1.06,0,{},14);
  [[0,0.1,2.6],[0.35,-0.1,2.3],[-0.35,0.05,2.4],[0.15,0.35,2.15],[-0.15,-0.35,2.2]].forEach(([dx,dz,h])=>{ stick(g,[0,1.0,0],[dx,h-0.35,dz],0.025,0xc8b48a); sp(g,0.16,0xf2e6cc,dx*1.08,h-0.1,dz*1.08,{s:[0.9,2.4,0.9],out:0.015}); });
});
const garderobe=(x,z)=>standDeko(x,z,g=>{   // Chrom-Garderobe mit Jacke und Kappe
  cy(g,0.4,0.45,0.08,0xd8dee8,0,0.04,0,{},16); cy(g,0.05,0.05,2.9,0xd8dee8,0,1.5,0);
  for(let k=0;k<4;k++){ const q=k*Math.PI/2+0.4; stick(g,[0,2.6,0],[Math.cos(q)*0.42,2.85,Math.sin(q)*0.42],0.03,0xd8dee8); sp(g,0.07,0xd8323c,Math.cos(q)*0.44,2.88,Math.sin(q)*0.44,{out:0}); }
  sp(g,0.13,0xd8323c,0,3.0,0); bx(g,0.55,1.1,0.22,0x3f6fb0,0.18,2.15,0.28,{r:[0.15,0.4,0]}); bx(g,0.5,0.14,0.5,0xf4f0e8,-0.25,2.75,-0.2,{r:[0,0.6,0.2]});
});
const sonnenblumen=(x,z)=>standDeko(x,z,g=>{   // Gießkanne mit Sonnenblumen
  cy(g,0.38,0.42,0.7,0x6fa8c8,0,0.35,0,{},16); stick(g,[0.35,0.4,0],[0.85,0.95,0],0.07,0x6fa8c8); cy(g,0.1,0.06,0.1,0x5a90b0,0.88,0.98,0,{r:[0,0,-0.8]});
  add(g,new T.TorusGeometry(0.25,0.04,6,14,Math.PI),0x5a90b0,-0.1,0.72,0,{r:[0,0,RX*0.4]});
  [[0,0,2.5],[0.25,0.15,2.1],[-0.2,-0.15,1.8]].forEach(([dx,dz,h],i)=>{ stick(g,[dx*0.4,0.6,dz*0.4],[dx,h,dz],0.035,0x4f9a3f); sp(g,0.22,0x58a84a,dx*0.7+0.15,h*0.6,dz*0.7,{s:[1.4,0.3,0.7],out:0.012});
    cy(g,0.34,0.34,0.06,0xf2c62e,dx,h,dz+0.05,{r:[RX-0.3,0,0]},14); cy(g,0.15,0.15,0.08,0x6a4128,dx,h+0.01,dz+0.08,{r:[RX-0.3,0,0]},10); });
});

/* =========================================================
   Raum 1: Dachzimmer
   ========================================================= */
function buildAttic(a){
  const P=a.P; a.lights=true; a.shoot=0; a.swing=0; a.next=4; a.bulbs=[];
  const W=polyShell({pts:rectPts(7,5.5),h:3.4,tile:2.4,slab:0x57438f,wallBase:0xf4dcd8,trim:0x8c5a32,skirt:0xb98650,
    floor(g){ const c=['#d9a86c','#cf9c60','#e2b47a','#c69054']; for(let i=0;i<4;i++){ g.fillStyle=c[i]; g.fillRect(0,i*16,64,16); g.fillStyle='rgba(80,45,20,.4)'; g.fillRect(0,i*16,64,1); g.fillRect((i*29+11)%64,i*16,1,16); } },
    wall(c){ c.fillStyle='#f6e0dc'; c.fillRect(0,0,32,64); c.fillStyle='#ecc8cc'; [[5,8],[21,20],[9,36],[25,50]].forEach(([x,y])=>{ c.fillRect(x,y,3,1); c.fillRect(x+1,y-1,1,3); }); }});
  const [B,R,F,L]=W;
  // Giebel an den Seitenwänden
  [[L,0xf0d4d4],[R,0xf0d4d4]].forEach(([w,c])=>{
    const s=new T.Shape([new T.Vector2(-5.5,3.4),new T.Vector2(5.5,3.4),new T.Vector2(0,6.3)]);
    add(w.f,new T.ExtrudeGeometry(s,{depth:0.4,bevelEnabled:false}),c,0,0,-0.4,{out:0.03,cast:false});
    stick(w.f,[-5.6,3.42,0],[0,6.36,0],0.13,0x8c5a32); stick(w.f,[5.6,3.42,0],[0,6.36,0],0.13,0x8c5a32); stick(w.f,[-3.0,4.75,0.04],[3.0,4.75,0.04],0.09,0x8c5a32);
    w.block(-3.0,3.0,4.63,4.87); const q=walls.find(q=>q.g===w.g); if(q) q.giebel=u=>6.3-Math.abs(u)*2.9/5.5;   // im Giebel darf man auch etwas aufhängen
  });
  [B,F].forEach(w=>{ bx(w.f,14.2,0.22,0.3,0x8c5a32,0,3.44,0.02); [-6.2,-3.4,-0.9,5.4].forEach(x=>stick(w.f,[x,3.5,0.08],[x,4.25,0.85],0.09,0x8c5a32)); });
  // Fenster mit Sternenhimmel
  const sky=nightSky(a), du=1.9;
  // Fenster sitzt ganz in der Wand unter der Dachkante, über der Fensterbank
  const glass=win(B,du,2.3,2.5,1.65,{tex:sky,frame:0xfff7ea}); hot('stern',glass);
  [-1.6,1.6].forEach(x=>bx(B.f,0.42,1.95,0.14,0x8a9ad0,du+x,2.3,0.14));
  // rundes Fenster im Giebel
  hot('stern',win(L,0,4.55,1.3,1.3,{round:true,tex:sky,frame:0x8c5a32}));
  buildRug({x0:-2.2,x1:2.8,z0:-1.2,z1:2.6},(g,w,h)=>{ g.fillStyle='#35507a'; g.fillRect(0,0,w,h); g.fillStyle='#4a6a9a'; g.fillRect(5,5,w-10,h-10); g.fillStyle='#fff0b0'; [[14,14],[46,20],[24,44],[50,48],[34,28]].forEach(([x,y])=>{ g.fillRect(x-3,y,7,1); g.fillRect(x,y-3,1,7); }); },0x35507a);
  // Palettenbett mit gepolstertem Kopfteil und Lichterkette (steht schon)
  (()=>{
    const U=unit('bett','Palettenbett',...P.bett,3.4,4.6), l=U.l;
    [0,0.3].forEach(y=>{ [-1.5,0,1.5].forEach(x=>[-2.05,0,2.05].forEach(z=>bx(l,0.3,0.16,0.4,0xb98650,x,y+0.08,z))); bx(l,3.4,0.07,4.6,0xd9b07a,0,y+0.2,0);
      for(let k=0;k<7;k++) bx(l,3.42,0.071,0.06,0xb98650,0,y+0.2,-2.1+k*0.7,{out:0}); });
    bx(l,3.2,0.42,4.4,0xffffff,0,0.75,0); bx(l,3.3,0.16,3.0,0xd9778a,0,1.0,0.7,{out:0.04}); bx(l,3.3,0.17,0.4,0xf2b8c4,0,1.02,-0.72);
    [-0.75,0.75].forEach(x=>sp(l,0.55,0xfff3d6,x,1.13,-1.7,{s:[1.3,0.4,0.85]}));
    const posts=new T.Group(); posts.userData.tap='licht'; l.add(posts);
    bx(posts,3.4,1.7,0.22,0xe8b4c0,0,1.15,-2.22); [-1,0,1].forEach(x=>bx(posts,0.04,1.4,0.03,0xd49aa8,x*1.1,1.2,-2.1,{out:0}));
    [-1.62,1.62].forEach(x=>cy(posts,0.05,0.05,2.6,0xf4ece0,x,1.3,-2.22));
    const bulb=(x,y,z,n)=>{ const c=[0xfff0a0,0xffb0c0,0xa0e0ff][n%3]; a.bulbs.push(sp(posts,0.08,c,x,y,z,{out:0,cast:false,m:{emissive:c,emissiveIntensity:1}})); };
    for(let i=0;i<13;i++){ const q=i/12; bulb(-1.62+q*3.24,2.55-Math.sin(q*Math.PI*2)**2*0.32,-2.08,i); }
    for(let i=0;i<6;i++){ const q=i/5; bulb(-1.62,2.5-q*1.6,-2.1+Math.sin(q*3)*0.05,i+1); bulb(1.62,2.5-q*1.6,-2.1,i+2); }
    surf(U,1.08,-1.45,1.45,-1.2,2.1,99,'bett');
  })();
  drawers(unit('sitzfenster','Fensterschubladen',1.9,-4.85,'S',3.6,1.3),{h:1.1,color:0xb98650,front:0xd9ac72,topColor:0xd9778a,rows:1,cols:2,top:'ablage'});
  drawers(unit('nachttisch','Nachttisch',...P.nacht,1.3,1.1),{h:1.2,color:0xb98650,front:0xd9ac72,rows:1,top:'tisch'});
  // Windspiel
  const chime=new T.Group(); chime.position.set(6.2,3.6,-4.6); world.add(chime); hot('mobile',chime); a.chime=chime;
  stick(chime,[0,0.9,0],[0,0.1,0],0.02,0x6a4128); cy(chime,0.36,0.36,0.08,0x8c5a32,0,0.1,0); [[-0.24,0.7],[0,0.9],[0.24,0.55],[0.1,0.65]].forEach(([x,len],i)=>{ cy(chime,0.04,0.04,len,0xd8dee8,x,-len/2,i===3?0.2:0); });
  pampas(6.2,4.6);
  motes(a,26,0xfff0b0,0.05,(p,first)=>{ p.m.position.set(rnd(-6,6),first?rnd(0.6,4.6):0.6,rnd(-4.5,4.5)); });
  buildBox(2.6,3.9);
}
register(0,{build:buildAttic,
  items:'shirt*3,pulli*2,kleid,jeans*2,socken*2,schuhe*2,kappe*2,rucksack,kissen,decke,nagellack*2,reihe*5,tagebuch,brille,schmuckkasten,parfuem*2,lampe,wecker,kopfhoerer,bild,foto*2,poster*3,schneekugel,spieluhr,schal*2,handtasche,traumfaenger*2,m_schrank,m_kleiderstange,m_leiterregal,m_schminktisch,m_koffer,m_puff,m_fensterbank,m_standspiegel,m_wuerfelhocker,m_waeschekorb',
  hint:'Fenster, Lichterkette und Windspiel kann man anklicken.', bg:'#453a72,#251f48,#141030', actor:'dog',
  lamps:{m_schminktisch:[2.6,0xffd8c0,0.5]},
  light(night){ if(!night){ hemi.intensity=0.66; hemi.color.set(0xffe8e0); sun.intensity=0.55; sun.color.set(0xffdcc0); } },
  layouts:[
    {bett:[-4.6,0.7,'E'],nacht:[-6.35,-2.0,'E']},   // Kopfende an der Giebelwand, Nachttisch daneben
    {bett:[-4.6,-3.2,'S'],nacht:[-2.2,-4.95,'S']},  // Kopfende an der Rückwand in der Ecke
    {bett:[-4.6,3.6,'E'],nacht:[-6.35,1.0,'E']}],   // Bett in der vorderen Ecke an der Giebelwand
  tints:[{0xb98650:0xe8e2f4,0xd9ac72:0xfaf7ff,0x8c6238:0xb9aede,0xd9778a:0x9a8ad0,0xf2b8c4:0xc8bcec,0xe8b4c0:0xd8ccf0},
         {0xb98650:0x5f8f9a,0xd9ac72:0x7cb0ba,0x8c6238:0x3f6a76,0xf4ece0:0x6a4a38,0xd9778a:0x35507a,0xf2b8c4:0x8fb8d0,0xe8b4c0:0xa8c8d8}],
  glows(add_,a){ if(a.lights){ const b=a.P.bett, q=at(b,0,-1.7), p=at(b,-1.5,-1.4); add_(q.x,2.6,q.z,0xffc890,0.8); add_(p.x,2.3,p.z,0xffb0c0,0.4); } add_(1.9,2.4,-4.6,0x8ab0ff,0.35); for(const i of items) if(i.type==='lampe'&&isOn(i)&&!isShut(i)) add_(i.x,i.y+0.8,i.z,0xffd090,0.7); },
  update(dt,a){
    a.shoot=Math.max(0,a.shoot-dt*0.9); a.swing=Math.max(0,a.swing-dt);
    a.chime.rotation.z=Math.sin(a.t*(a.swing?9:1.2))*(0.03+a.swing*0.12);
    a.bulbs.forEach((b,i)=>{ b.material.emissiveIntensity=a.lights?0.7+0.4*Math.max(0,Math.sin(a.t*2+i*0.8)):0.04; });
    for(const p of a.motes){ p.m.position.y+=dt*0.14; p.m.position.x+=Math.sin(a.t*0.7+p.i)*dt*0.12; p.m.material.opacity=a.lights?0.35+0.3*Math.sin(a.t*2+p.i):0.12; if(p.m.position.y>4.8) p.m.position.y=0.6; }
    a.next-=dt; if(a.next<=0){ a.next=rnd(1.2,3.5); if(!quiet()){ const f=[1175,1319,1568,1760][Math.floor(rnd(0,4))]; tone('sine',f,null,0.9,0.014); tone('sine',f*2,null,0.5,0.006,0.01); } }
  },
  tap(k,a){
    if(k==='licht'){ a.lights=!a.lights; sfx.pop(); }
    else if(k==='stern'){ a.shoot=1; [1568,1976,2637].forEach((f,i)=>tone('sine',f,null,0.5,0.12,i*0.12)); }
    else if(k==='mobile'){ a.swing=1.6; [1319,1760,1480,2093,1175,1568].forEach((f,i)=>tone('triangle',f,null,0.8,0.11,i*0.13)); }
  }});

/* =========================================================
   Raum 2: Retro-Diner
   ========================================================= */
function buildDiner(a){
  const P=a.P; a.neon=true; a.song=0; a.next=1; a.steam=0; a.lamps=[];
  const W=polyShell({pts:rectPts(8,5.5),h:5.0,tile:2.2,slab:0x8a2a32,wallBase:0xb8e8dc,trim:0xd8404a,skirt:0xd8dee8,
    floor(g){ for(let i=0;i<4;i++)for(let j=0;j<4;j++){ g.fillStyle=(i+j)%2?'#f4f0e8':'#34303c'; g.fillRect(i*16,j*16,16,16); } },
    wall(c){ c.fillStyle='#b8e8dc'; c.fillRect(0,0,32,64); c.fillStyle='#f4f0e8'; c.fillRect(0,40,32,24); c.fillStyle='#d8404a'; c.fillRect(0,37,32,4); c.fillStyle='rgba(60,90,90,.3)'; for(let x=0;x<32;x+=8) c.fillRect(x,41,1,23); c.fillRect(0,52,32,1); }});
  const [B,R,F,L]=W;
  // Fenster zur nächtlichen Straße
  const street=liveCanvas(128,64,(g,w,h,s)=>{
    g.fillStyle='#2a2a55'; g.fillRect(0,0,w,h); g.fillStyle='#1a1a36'; [[4,30,22],[30,22,18],[54,36,26],[86,26,20],[110,34,18]].forEach(([x,y,bw])=>g.fillRect(x,y,bw,h-y));
    g.fillStyle='#ffe9a8'; for(let i=0;i<26;i++) if(Math.sin(i*7.3+Math.floor(s*0.4+i*0.13))>-0.3) g.fillRect((i*31)%122+3,34+(i*11)%18,3,3);
    g.fillStyle='#44405a'; g.fillRect(0,h-10,w,10); const cx=((s*26)%180)-30; g.fillStyle='#d8404a'; g.fillRect(cx,h-18,22,8); g.fillRect(cx+5,h-23,12,6); g.fillStyle='#14101f'; g.fillRect(cx+3,h-11,5,4); g.fillRect(cx+15,h-11,5,4); g.fillStyle='#fff6c0'; g.fillRect(cx+21,h-16,3,3);
  });
  win(L,1.4,3.2,4.2,2.0,{tex:street,frame:0xd8dee8});
  // Neonschrift
  const neon=new T.Group(); neon.position.set(P.neon,4.1,0.08); B.f.add(neon); hot('neon',neon); B.block(P.neon-1.7,P.neon+1.7,3.4,4.8);
  const nc=document.createElement('canvas'); nc.width=128; nc.height=48; { const g=nc.getContext('2d'); g.font='900 38px sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.shadowColor='#ff4a8a'; g.shadowBlur=9; g.fillStyle='#ffd0e4'; g.fillText('DINER',64,25); g.fillText('DINER',64,25); }
  const nt=new T.CanvasTexture(nc); nt.magFilter=T.NearestFilter;
  bx(neon,3.3,1.25,0.1,0x2a2440,0,0,0); a.sign=new T.Mesh(new T.PlaneGeometry(3.1,1.16),new T.MeshBasicMaterial({map:nt,transparent:true})); a.sign.position.z=0.07; neon.add(a.sign);
  buildRug({x0:-4.2,x1:2.2,z0:2.0,z1:3.6},(g,w,h)=>{ g.fillStyle='#d8404a'; g.fillRect(0,0,w,h); g.fillStyle='#f4f0e8'; g.fillRect(0,8,w,4); g.fillRect(0,52,w,4); },0xd8404a);
  // Retro-Kühlschrank (Prachtstück)
  (()=>{
    const U=unit('kuehlschrank','Kühlschrank',...P.kuehl,2.2,1.6);
    cabinet(U,{y1:3.5,color:0x8fd8c4,inner:0xf4fbff,door:0xa8e8d4,shelves:[0.14,1.25,2.35],tag:'kuehl',single:true});
    add(U.l,new T.CylinderGeometry(1.1,1.1,1.6,24,1,false,-RX,Math.PI),0x8fd8c4,0,3.5,0,{r:[-RX,0,0],s:[1,1,0.45]});
    bx(U.l,0.6,0.1,0.05,0xd8dee8,0,3.68,0.84,{out:0.012}); [-0.8,0.8].forEach(x=>cy(U.l,0.07,0.05,0.16,0xd8dee8,x,0.0,0.6));
  })();
  drawers(unit('zeile','Küchenzeile',...P.zeile,4.2,1.3),{h:1.8,color:0xd8404a,front:0xe8626a,topColor:0xd8dee8,rows:1,cols:2,top:'arbeit'});
  (()=>{
    const U=unit('herd','Herd',...P.herd,2.0,1.3), l=U.l;
    bx(l,2.0,1.7,1.3,0xf4f0e8,0,0.85,0); bx(l,2.08,0.12,1.38,0x34303c,0,1.76,0); bx(l,1.5,0.8,0.06,0x2a2a35,0,0.75,0.66,{out:0.03}); bx(l,1.3,0.08,0.1,0xd8dee8,0,1.3,0.72);
    [-0.5,0.5].forEach(x=>cy(l,0.34,0.34,0.03,0x77738a,x,1.84,0,{out:0},18)); [-0.6,-0.2,0.2,0.6].forEach(x=>sp(l,0.07,0xd8404a,x,1.55,0.68));
    surf(U,1.86,-0.9,0.9,-0.55,0.55,99,'herd'); a.stove={x:P.herd[0],z:P.herd[1]};
  })();
  { const q=at(P.zeile,0,-0.25); cabinet(unit('oben','Hängeschrank',q.x,q.z,P.zeile[2],3.8,0.8,true),{y0:3.1,y1:4.7,color:0xf4f0e8,inner:0xc8d8d0,door:0x9fe0cc,shelves:[3.24],tag:'kueche'}); }
  // Theke mit Barhockern
  (()=>{
    const U=unit('theke','Theke',...P.theke,5.4,1.2), l=U.l;
    bx(l,5.2,1.7,0.9,0xd8404a,0,0.85,-0.05); for(let i=0;i<10;i++) bx(l,0.2,1.5,0.04,0xf4f0e8,-2.34+i*0.52,0.85,0.42,{out:0.012});
    bx(l,5.4,0.18,1.2,0xf4f0e8,0,1.79,0); bx(l,5.46,0.07,1.26,0xd8dee8,0,1.73,0,{out:0.02});
    const bell=new T.Group(); bell.position.set(2.35,1.88,0.25); bell.userData.tap='klingel'; l.add(bell); sp(bell,0.2,0xf2c14e,0,0.02,0,{s:[1,0.8,1]}); sp(bell,0.05,0x30343f,0,0.19,0);
    surf(U,1.89,-2.55,2.0,-0.5,0.5,99,'arbeit'); // ganze Platte bis zur Klingel
    // Barhocker gehören zur Theke, wandern mit ihr und nehmen ihre Farbe an
    [-1.9,-0.2,1.5].forEach(lx=>{ const q=at(P.theke,lx,1.25), g=new T.Group(); g.position.set(lx,0,1.25); l.add(g); cy(g,0.34,0.4,0.08,0xd8dee8,0,0.04,0); cy(g,0.07,0.07,1.1,0xd8dee8,0,0.6,0); cy(g,0.42,0.42,0.2,0xd8404a,0,1.22,0,{},20); add(g,new T.TorusGeometry(0.42,0.035,6,22),0xd8dee8,0,1.14,0,{r:[RX,0,0],out:0}); blocked.push({x0:q.x-0.42,x1:q.x+0.42,z0:q.z-0.42,z1:q.z+0.42}); });
  })();
  // Jukebox
  (()=>{
    const U=unit('jukebox','Jukebox',...P.juke,2.1,1.4), l=U.l, g=new T.Group(); g.userData.tap='jukebox'; l.add(g);
    bx(g,2.0,2.2,1.3,0x8c5a32,0,1.1,0); cy(g,1.0,1.0,1.3,0x8c5a32,0,2.2,0,{r:[RX,0,0]},28); bx(g,1.5,1.0,0.06,0x2a2030,0,0.85,0.66);
    for(let i=0;i<6;i++) bx(g,0.08,0.85,0.05,0xf2c14e,-0.55+i*0.22,0.85,0.7,{out:0});
    cy(g,0.62,0.62,0.06,0x14101f,0,2.1,0.66,{r:[RX,0,0]},28); a.disc=cy(g,0.22,0.22,0.03,0xf07ab0,0,2.1,0.7,{r:[RX,0,0],out:0},6);
    a.lamps=[]; for(let i=0;i<11;i++){ const q=Math.PI*i/10; a.lamps.push(sp(g,0.09,0xf2cf4e,Math.cos(q)*0.86,2.2+Math.sin(q)*0.86,0.66,{out:0,cast:false,m:{emissive:0xf2a000,emissiveIntensity:0.5}})); }
  })();
  garderobe(7.2,4.6);
  motes(a,14,0xffffff,0.13,(p,first)=>{ const q=at(P.herd,rnd(-0.5,0.5),rnd(-0.3,0.3)); p.m.position.set(q.x,first?rnd(1.9,3.4):1.9,q.z); });
  buildBox(...P.box);
}
const SONG=[523,659,784,659,880,784,659,523,587,698,880,698,784,659,587,523];
register(1,{build:buildDiner,
  items:'gewuerz*5,teller*4,tasse*4,topf*2,pfanne*2,schuessel*2,milch,kaese,apfel,brot,marmelade,muesli,flasche,kanne,toaster,mixer,messerblock,brett,loeffel,nudeln,waffeleisen,eier,kuchen,kraeuter,ketchup*2,zuckerstreuer,salzpfeffer,milkshake*2,donuts,pancakes,pommes,limo*2,bananen,ananas,saft,kuechenbild*3,m_eckbank,m_dinertisch,m_vitrine,m_chromregal,m_servierwagen,m_geschirrschrank,m_anrichte,m_kisten,m_kaugummi',
  hint:'Jukebox, Neonschild und Klingel kann man anklicken.', bg:'#2f5a5a,#1d3440,#101c28', actor:'cat',
  light(night){ if(!night){ hemi.intensity=0.68; hemi.color.set(0xf0fff8); sun.intensity=0.55; sun.color.set(0xfff0d8); } },
  layouts:[
    {kuehl:[-6.8,-4.6,'S'],zeile:[-3.4,-4.85,'S'],herd:[-0.2,-4.85,'S'],theke:[-1.4,-0.6,'S'],juke:[6.7,-4.65,'S'],neon:2.6,box:[4.2,2.4]},  // Küchenzeile links, Jukebox rechts
    {kuehl:[6.8,-4.6,'S'],zeile:[1.5,-4.85,'S'],herd:[4.6,-4.85,'S'],theke:[1.6,-0.6,'S'],juke:[-6.7,-4.65,'S'],neon:-2.9,box:[-3.4,1.4]},  // spiegelverkehrt: Küche rechts
    {kuehl:[-6.8,-4.6,'S'],zeile:[-3.4,-4.85,'S'],herd:[-0.2,-4.85,'S'],theke:[4.4,-1.6,'W'],juke:[6.7,-4.65,'S'],neon:2.6,box:[0.4,1.4]}],  // Bartresen längs auf der rechten Seite
  tints:[{0xd8404a:0x3fb0a0,0xe8626a:0x5fc8b8,0x8fd8c4:0xf4b8c8,0xa8e8d4:0xf8cad6,0x9fe0cc:0xf8cad6,0x8c5a32:0x6a4a38},
         {0xd8404a:0x35507a,0xe8626a:0x4d6a9a,0x8fd8c4:0xf2cf4e,0xa8e8d4:0xf6dc78,0x9fe0cc:0xf6dc78,0x8c5a32:0x30343f}],
  glows(add_,a){ const P=a.P, j=at(P.juke,0,1.05), k=at(P.kuehl,0,1.2); if(a.neon) add_(P.neon,4.1,-4.6,0xff5a9a,0.8); add_(j.x,2.4,j.z,0xffb040,0.6); add_(k.x,3.2,k.z,0xa0f0e0,0.3); },
  update(dt,a){
    a.sign.material.opacity=a.neon?(Math.sin(a.t*19)>0.985||Math.sin(a.t*3.3)>0.995?0.35:1):0.14;
    const playing=a.song>0; a.lamps.forEach((m,i)=>{ m.material.emissiveIntensity=playing?(Math.floor(a.t*8+i)%3?0.25:1.2):0.45+0.15*Math.sin(a.t*2+i*0.5); }); if(playing) a.disc.rotation.y+=dt*5;
    if(playing){ a.song-=dt; a.beat=(a.beat||0)-dt; if(a.beat<=0){ a.beat=0.22; const n=SONG[(a.note=(a.note||0)+1)%SONG.length]; tone('triangle',n,null,0.16,0.05); tone('triangle',n/2,null,0.2,0.1); if(a.note%4===0) noise(0.05,0.08,'bandpass',1800); } }
    for(const p of a.motes){ p.m.position.y+=dt*0.55; p.m.material.opacity=Math.max(0,0.35-(p.m.position.y-1.9)*0.22); if(p.m.position.y>3.5) p.m.position.y=1.9; }
    a.next-=dt; if(a.next<=0){ a.next=rnd(0.5,2.2); if(!quiet()&&!playing){ noise(0.12,rnd(0.02,0.05),'bandpass',rnd(500,1100),0,0.02); if(Math.random()<0.2) tone('sine',rnd(200,260),null,0.5,0.02); } }
  },
  tap(k,a){
    if(k==='jukebox'){ a.song=a.song>0?0:10.5; a.note=-1; a.beat=0; sfx.pop(); }
    else if(k==='neon'){ a.neon=!a.neon; noise(0.12,0.2,'bandpass',3000); tone('sawtooth',120,null,0.1,0.06); }
    else if(k==='klingel'){ tone('sine',2093,null,0.9,0.3); tone('sine',3136,null,0.6,0.12); }
  }});

/* =========================================================
   Raum 4: Spa-Bad
   ========================================================= */
function buildSpa(a){
  const P=a.P; a.lit=true; a.next=1; a.splash=0; a.ring=0; a.candles=[];
  const W=polyShell({pts:[[-4,-6],[4,-6],[7,-3],[7,3],[4,6],[-4,6],[-7,3],[-7,-3]],h:5.0,tile:2.4,slab:0x3f5a4c,wallBase:0x9fb8a4,trim:0xc99a63,skirt:0xc99a63,
    floor(g){ g.fillStyle='#8a9890'; g.fillRect(0,0,64,64); [['#c8d4c8',1,1,30,30],['#b8c8bc',33,1,30,18],['#d4ddd0',33,21,30,10],['#d0d9cc',1,33,18,30],['#c0cec2',21,33,42,30]].forEach(([c,x,y,w,h])=>{ g.fillStyle=c; g.fillRect(x,y,w,h); }); },
    wall(c){ c.fillStyle='#9fb8a4'; c.fillRect(0,0,32,64); for(let x=0;x<32;x+=8){ c.fillStyle='#b98a5a'; c.fillRect(x,30,6,34); c.fillStyle='#8c6238'; c.fillRect(x+6,30,2,34); } c.fillStyle='#e8d8b8'; c.fillRect(0,27,32,3); }});
  const [B,BR,R,FR,F,FL,L,BL]=W;
  const garden=liveCanvas(96,96,(g,w,h,s)=>{
    g.fillStyle='#f6c8a0'; g.fillRect(0,0,w,h); g.fillStyle='#e89878'; g.fillRect(0,h*0.55,w,h*0.45); g.fillStyle='#ffe8b0'; g.beginPath(); g.arc(w*0.66,h*0.4,w*0.12,0,TAU); g.fill();
    g.strokeStyle='#4a6a4a'; g.lineWidth=4; [[14,0],[30,1.7],[78,3.1]].forEach(([x,p])=>{ const d=Math.sin(s*0.9+p)*3; g.beginPath(); g.moveTo(x,h); g.lineTo(x+d,h*0.22); g.stroke(); g.fillStyle='#6a8a5a'; for(let k=0;k<4;k++){ g.beginPath(); g.ellipse(x+d*(0.5+k*0.12)+(k%2?7:-7),h*(0.3+k*0.13),8,2.5,k%2?-0.4:0.4,0,TAU); g.fill(); } });
  });
  win(BL,0,3.1,1.9,1.9,{round:true,tex:garden,tag:1,frame:0x8c5a32});
  buildRug(P.rug,(g,w,h)=>{ g.fillStyle='#e8d8b8'; g.fillRect(0,0,w,h); g.fillStyle='#c8b088'; for(let i=4;i<64;i+=8) g.fillRect(0,i,w,3); },0xc8b088);
  // versenkte Wanne (Prachtstück)
  (()=>{
    const U=unit('wanne','Badewanne',...P.wanne,4.6,4.0), l=U.l;
    const tub=new T.Group(); tub.userData.tap='wasser'; l.add(tub);
    for(let i=0;i<8;i++){ const q=i*Math.PI/4, g=new T.Group(); g.position.set(Math.sin(q)*1.95,0,Math.cos(q)*1.65); g.rotation.y=Math.atan2(Math.sin(q)/1.95,Math.cos(q)/1.65); tub.add(g); bx(g,i%2?1.45:1.6,0.6,0.42,0xe8e2d4,0,0.3,0,{out:0.03}); bx(g,i%2?1.5:1.66,0.1,0.5,0xc99a63,0,0.65,0,{out:0.02}); }
    const water=liveCanvas(64,64,(g,w,h,s)=>{ g.fillStyle='#7ad0d8'; g.fillRect(0,0,w,h); g.strokeStyle='#c8f4f0'; g.lineWidth=1.5; for(let i=0;i<7;i++){ const r=((s*5+i*9)%22); g.globalAlpha=1-r/22; g.beginPath(); g.arc((i*23+10)%60,(i*37+8)%58,r,0,TAU); g.stroke(); } g.globalAlpha=1; if(a.splash>0){ g.lineWidth=3; for(let i=1;i<4;i++){ g.beginPath(); g.arc(w/2,h/2,(1-a.splash)*30+i*5,0,TAU); g.stroke(); } } });
    const wm=new T.Mesh(new T.CircleGeometry(1.8,8),new T.MeshBasicMaterial({map:water.t,transparent:true,opacity:0.88})); wm.rotation.x=-RX; wm.scale.set(1,0.85,1); wm.position.y=0.34; tub.add(wm);
    [[-1.2,0.6],[-1.0,0.85],[-1.35,0.3],[1.1,-0.7],[1.3,-0.45],[0.9,-0.9],[-0.2,-1.2]].forEach(([x,z],i)=>sp(tub,0.14+(i%3)*0.05,0xffffff,x,0.4,z,{out:0,cast:false}));
    surf(U,0.37,-1.0,1.0,-0.7,0.7,99,'wanne');
    surf(U,0.71,-0.7,0.7,-1.85,-1.5,99,'ablage'); /* seitliche Ränder bleiben für die Kerzen frei */
    [[-2.05,-1.55],[2.05,-1.55],[-2.05,1.55],[2.05,1.55],[2.25,1.0]].forEach(([x,z],i)=>{ const c=new T.Group(); c.position.set(x,0,z); c.userData.tap='kerzen'; l.add(c); const h=0.3+(i%3)*0.16; cy(c,0.13,0.13,h,0xfff3d6,0,h/2,0); a.candles.push(flame(c,0,h,0,0.55)); });
    a.tub={x:P.wanne[0],z:P.wanne[1]};
  })();
  (()=>{
    const U=unit('waschtisch','Waschtisch',...P.wasch,2.6,1.3), l=U.l;
    drawers(U,{h:1.8,color:0xc99a63,front:0xe8c795,topColor:0xf4f0e8,rows:1,cols:2});
    cy(l,0.55,0.42,0.3,0xf4f0e8,-0.55,1.95,0,{},22); cy(l,0.42,0.42,0.02,0x9fd8e0,-0.55,2.1,0,{out:0},22); cy(l,0.05,0.05,0.55,0xd9a84a,-0.55,2.07,-0.45); bx(l,0.08,0.08,0.35,0xd9a84a,-0.55,2.35,-0.3);
    surf(U,1.8,0.1,1.2,-0.55,0.55,99,'arbeit');
  })();
  { const q=at(P.wasch,0,-0.3); cabinet(unit('spiegel','Spiegelschrank',q.x,q.z,P.wasch[2],2.4,0.8,true),{y0:3.0,y1:4.7,color:0xc99a63,inner:0xcfe0ea,door:0xcfeaff,shelves:[3.14,3.9],tag:'bad'}); }
  (()=>{
    const U=unit('wc','Toilette',...P.wc,1.3,1.6), l=U.l;
    bx(l,1.2,1.6,0.55,0xf4f0e8,0,0.8,-0.5); bx(l,1.3,0.12,0.65,0xc99a63,0,1.66,-0.5); cy(l,0.45,0.32,0.72,0xf4f0e8,0,0.36,0.2,{},20); cy(l,0.5,0.5,0.1,0xc99a63,0,0.76,0.2,{},20);
    surf(U,1.73,-0.55,0.55,-0.78,-0.22,99,'ablage');
  })();
  // Klangschale
  const bowl=new T.Group(); bowl.position.set(P.bowl[0],0,P.bowl[1]); world.add(bowl); hot('schale',bowl); a.bowl=bowl;
  cy(bowl,0.5,0.6,0.7,0x8c5a32,0,0.35,0,{},8); cy(bowl,0.45,0.28,0.32,0xd9a84a,0,0.88,0,{},22); add(bowl,new T.TorusGeometry(0.45,0.035,6,24),0xf2c14e,0,1.04,0,{r:[RX,0,0],out:0}); blocked.push({x0:P.bowl[0]-0.6,x1:P.bowl[0]+0.6,z0:P.bowl[1]-0.6,z1:P.bowl[1]+0.6});
  motes(a,34,0xffffff,0.16,(p,first)=>{ p.m.position.set(a.tub.x+rnd(-1.5,1.5),first?rnd(0.4,3.2):0.45,a.tub.z+rnd(-1.3,1.3)); });
  buildBox(...P.box);
}
register(3,{build:buildSpa,
  items:'badeoel*4,handtuch*4,klorolle*4,shampoo*2,zahnbecher*2,zahnpasta*2,buerste*2,seife*2,ente*2,foehn,rasierer,creme*2,schwamm*2,waage,badesalz*2,lippenstift*2,duftstaebchen,wattedose,badebombe*2,mundwasser,taschentuecher,badbild*3,m_handtuchleiter,m_bambusregal,m_teakhocker,m_badschrank,m_badkommode,m_bambusbank,m_rollwagen,m_liege,m_paravent,m_bambus,m_kerzenbaum',
  hint:'Wasser, Kerzen und Klangschale kann man anklicken. Die Schildkröte hat es nie eilig.', bg:'#3f6258,#263c3a,#122022', actor:'turtle',
  lamps:{m_kerzenbaum:[2.4,0xffb060,0.8]},
  light(night){ if(!night){ hemi.intensity=0.62; hemi.color.set(0xeafff0); sun.intensity=0.48; sun.color.set(0xffd8b0); } },
  layouts:[
    {wanne:[1.0,-2.4,'S'],wasch:[-2.6,-5.3,'S'],wc:[-6.15,1.9,'E'],bowl:[5.4,-3.7],rug:{x0:-4.6,x1:-1.2,z0:1.4,z1:3.6},box:[3.4,2.8]},   // Wanne hinten, Waschtisch an der Rückwand
    {wanne:[0.2,0.6,'S'],wasch:[-6.35,-1.0,'E'],wc:[2.6,-5.2,'S'],bowl:[5.4,-3.7],rug:{x0:-5.0,x1:-2.2,z0:2.4,z1:4.6},box:[3.6,3.4]},    // Wanne frei in der Mitte
    {wanne:[-1.4,-2.6,'S'],wasch:[2.4,-5.3,'S'],wc:[6.15,0.6,'W'],bowl:[5.4,3.7],rug:{x0:-4.6,x1:-1.2,z0:1.4,z1:3.6},box:[2.0,2.4]}],   // Wanne links hinten, WC an der rechten Wand
  tints:[{0xc99a63:0xf4f0e8,0xe8c795:0xffffff},{0xc99a63:0x5a7a68,0xe8c795:0x8fae98}],
  glows(add_,a){ if(a.lit){ add_(a.tub.x-2.0,1.3,a.tub.z+1.5,0xffa850,0.6); add_(a.tub.x+2.0,1.3,a.tub.z-1.5,0xffa850,0.6); } },
  update(dt,a){
    a.splash=Math.max(0,a.splash-dt*1.2); a.ring=Math.max(0,a.ring-dt);
    a.bowl.rotation.z=Math.sin(a.t*26)*0.025*a.ring;
    a.candles.forEach(c=>{ c.visible=a.lit; });
    for(const p of a.motes){ p.m.position.y+=dt*(0.25+(p.i%4)*0.06); p.m.position.x+=Math.sin(a.t*0.8+p.i)*dt*0.18; p.m.material.opacity=Math.max(0,0.3-p.m.position.y*0.09); if(p.m.position.y>3.3) p.m.position.set(1.0+rnd(-1.5,1.5),0.45,-2.4+rnd(-1.3,1.3)); }
    a.next-=dt; if(a.next<=0){ a.next=rnd(1.4,4); if(!quiet()){ const f=rnd(380,760); tone('sine',f,f*1.5,0.12,0.04); tone('sine',f*2,null,0.08,0.012,0.02); } }
  },
  tap(k,a){
    if(k==='wasser'){ a.splash=1; noise(0.6,0.3,'lowpass',1100,0,0.05); noise(0.3,0.12,'bandpass',1800,0.05); puff(a.tub.x,0.6,a.tub.z,1.2); }
    else if(k==='kerzen'){ a.lit=!a.lit; if(a.lit) sfx.fire(); else noise(0.25,0.25,'lowpass',900); }
    else if(k==='schale'){ a.ring=2; [261,392,523].forEach((f,i)=>tone('sine',f,f*0.995,3.5,0.22-i*0.06)); }
  }});

/* =========================================================
   Raum 5: Baumhaus
   ========================================================= */
function buildTree(a){
  const P=a.P; a.ball=null; a.next=2; a.rustle=0; a.crowns=[];
  const W=polyShell({pts:[[-7,-6],[1,-6],[7,-3],[7,5.5],[-7,5.5]],h:4.6,tile:2.4,slab:0x6a4128,wallBase:0xb98a5a,trim:0x6a4128,skirt:0x8c5a32,
    floor(g){ const c=['#c99a63','#bd8e58','#d2a46e','#b38450']; for(let i=0;i<4;i++){ g.fillStyle=c[i]; g.fillRect(i*16,0,16,64); g.fillStyle='rgba(70,40,15,.45)'; g.fillRect(i*16,0,1,64); g.fillRect(i*16,(i*23+9)%64,16,1); } },
    wall(c){ const col_=['#b98a5a','#a87c4e','#c49664','#b08252']; for(let i=0;i<4;i++){ c.fillStyle=col_[i]; c.fillRect(i*8,0,8,64); c.fillStyle='#8c6238'; c.fillRect(i*8,0,1,64); c.fillRect(i*8+3,(i*19+7)%60,2,3); } }});
  const [B,D,R,F,L]=W;
  const view=liveCanvas(96,96,(g,w,h,s)=>{
    g.fillStyle='#a8dcff'; g.fillRect(0,0,w,h); g.fillStyle='#ffffff'; const cx=((s*5)%150)-30; g.beginPath(); g.arc(cx,24,9,0,TAU); g.arc(cx+11,21,12,0,TAU); g.arc(cx+23,25,8,0,TAU); g.fill();
    for(let i=0;i<22;i++){ g.fillStyle=['#58a84a','#6fbf5a','#3f8a42'][i%3]; g.beginPath(); g.arc((i*29)%110-7+Math.sin(s*1.3+i)*2.5,h-((i*13)%34),11,0,TAU); g.fill(); }
  });
  win(B,2.2,3.0,1.8,1.8,{round:true,tex:view,tag:1,frame:0x6a4128}); win(L,P.winL===undefined?-1.6:P.winL,3.0,1.8,1.8,{round:true,tex:view,tag:1,frame:0x6a4128}); win(D,-2.0,2.9,1.8,1.8,{round:true,tex:view,tag:1,frame:0x6a4128});
  // Äste und Blätterdach
  const crown=(w,u,y,s)=>{ const g=new T.Group(); g.position.set(u,y,0.05); w.f.add(g); [[0,0,1],[0.5,-0.15,0.75],[-0.5,-0.1,0.8],[0.15,0.3,0.7]].forEach(([x,yy,r],i)=>sp(g,0.5*s*r,[0x58a84a,0x6fbf5a,0x3f8a42][i%3],x*s,yy*s,i*0.04,{s:[1,0.75,0.5],cast:false})); a.crowns.push(g); hot('blaetter',g); };
  [[B,-3.2,4.7,1.2],[B,0.4,4.85,0.9],[B,3.4,4.6,1.0],[D,-2.4,4.75,1.1],[D,2.2,4.65,1.0],[L,-4.2,4.7,1.1],[L,1.0,4.8,1.3],[L,4.4,4.6,0.9],[R,0,4.75,1.2],[F,0,4.75,1.2]].forEach(([w,u,y,s])=>crown(w,u,y,s));
  [[B,[-4,4.3,0.12],[0.8,4.75,0.12]],[L,[-5,4.55,0.12],[0.5,4.2,0.12]],[D,[-3,4.3,0.12],[1.5,4.7,0.12]]].forEach(([w,p,q])=>stick(w.f,p,q,0.16,0x6a4128));
  cy(world,0.42,0.6,5.4,0x6a4128,6.4,2.7,-2.6,{},9); blocked.push({x0:5.8,x1:7,z0:-3.2,z1:-2.0});
  buildRug(P.rug,(g,w,h)=>{ g.fillStyle='#6fbf6a'; g.fillRect(0,0,w,h); [26,20,14,8].forEach((r,i)=>{ g.fillStyle=i%2?'#f2cf4e':'#fff3d6'; g.beginPath(); g.arc(w/2,h/2,r,0,TAU); g.fill(); }); },0x6fbf6a);
  // Hochbett mit Rutsche (Prachtstück)
  (()=>{
    const U=unit('hochbett','Hochbett',...P.bett,3.4,3.8), l=U.l;
    [[-1.6,-1.8],[1.6,-1.8],[-1.6,1.8],[1.6,1.8]].forEach(([x,z])=>cy(l,0.14,0.16,3.6,0x6a4128,x,1.8,z));
    bx(l,3.4,0.24,3.8,0x8c5a32,0,2.35,0); bx(l,3.1,0.3,3.5,0xffffff,0,2.62,0); bx(l,3.15,0.12,2.2,0x4da6ff,0,2.82,0.55,{out:0.03}); sp(l,0.55,0xfff3b0,0,2.9,-1.3,{s:[1.4,0.4,0.85]});
    bx(l,0.12,0.12,3.6,0xc99a63,1.62,3.35,0); bx(l,3.2,0.12,0.12,0xc99a63,0,3.35,-1.82); bx(l,1.5,0.12,0.12,0xc99a63,-0.85,3.35,1.82);
    [-0.3,0.3].forEach(x=>stick(l,[x+1.0,0,2.05],[x+1.0,2.45,1.9],0.06,0xc99a63)); [0.5,1.1,1.7].forEach(y=>bx(l,0.72,0.09,0.14,0xc99a63,1.0,y,2.02-y*0.05));
    bx(l,3.0,0.3,2.8,0xc99a63,0,0.16,-0.4); sp(l,0.45,0xf07ab0,-0.9,0.5,-1.2,{s:[1.2,0.5,0.9]});
    surf(U,2.89,-1.35,1.35,0.2,1.6,99,'bett');
  })();
  (()=>{
    const q=at(P.bett,-0.7,3.05), U=unit('rutsche','Rutsche',q.x,q.z,P.bett[2],1.5,2.3,true), l=U.l, g=new T.Group(); g.userData.tap='rutsche'; l.add(g);
    const len=Math.hypot(2.3,2.2), ang=Math.atan2(2.2,2.3);
    const p=new T.Group(); p.position.set(0,1.36,0); p.rotation.x=ang; g.add(p); bx(p,1.0,0.1,len,0xf2cf4e,0,0,0); [-0.52,0.52].forEach(x=>bx(p,0.12,0.26,len,0xe0526a,x,0.1,0));
    bx(g,1.0,0.1,0.5,0xf2cf4e,0,0.24,1.3); stick(g,[-0.45,0,0.4],[-0.45,0.85,0.4],0.06,0x6a4128); stick(g,[0.45,0,0.4],[0.45,0.85,0.4],0.06,0x6a4128);
    U.f.hang=false; blocked.push(U.f.rect);
    a.slide={x:q.x,z:q.z,dx:Math.sin(q.ry),dz:Math.cos(q.ry)};
  })();
  bookcase(unit('spielregal','Spielzeugregal',...P.regal,3.2,0.95),[0.5,1.75],0xd9ac72,0x8c5a32,'regal');
  sonnenblumen(...P.plant);
  motes(a,28,[0x6fbf5a,0xf2a83a,0x58a84a,0xe8c84a],0.17,(p,first)=>{ p.m.position.set(rnd(-6.5,6.5),first?rnd(0.3,5.2):5.2,rnd(-5,5)); }); a.motes.forEach(p=>nachtDunkel(p.m.material,0x4a5070));
  buildBox(...P.box);
}
register(4,{build:buildTree,
  items:'matroschka*4,kloetze*3,auto*3,rakete,dino*2,trommel,stifte*2,roboter*2,zug,teddy*2,ball*2,ranzen,puzzle*2,ringturm,kreisel*2,malbuch*2,sparschwein,nachtlicht,jojo*2,murmeln,flugzeug,xylophon,springseil,taschenlampe,knete*2,seifenblasen,kaleidoskop,kinderbild*4,m_tipi,m_kindertisch,m_pilz,m_puppenhaus,m_spieltruhe,m_kinderschrank,m_baumregal,m_schaukelpferd,m_kaufladen,m_kistenregal',
  hint:'Rutsche und Blätterdach kann man anklicken. Der Hase hoppelt, wohin er will.', bg:'#8fd0f0,#5a9ac0,#2f5a78', actor:'rabbit',
  light(night){ if(!night){ hemi.intensity=0.74; hemi.color.set(0xf4ffe8); sun.intensity=0.68; sun.color.set(0xfff0c8); } },
  layouts:[
    {bett:[-5.3,-4.1,'S'],regal:[-1.7,-5.52,'S'],rug:{x0:-2.6,x1:3.0,z0:-1.8,z1:2.4},plant:[6.2,4.6],box:[3.6,2.6]},     // Hochbett in der hinteren Ecke, Rutsche nach vorn
    {bett:[-5.1,3.7,'E'],regal:[-3.6,-5.52,'S'],rug:{x0:-2.6,x1:3.0,z0:-2.4,z1:1.8},plant:[6.2,4.6],box:[2.6,2.6],winL:1.6},  // Hochbett links vorn, Rutsche zur Raummitte
    {bett:[-5.1,-4.2,'E'],regal:[-6.52,3.5,'E'],rug:{x0:-2.0,x1:3.6,z0:-1.4,z1:2.8},plant:[6.2,4.6],box:[3.4,3.8]}],     // Hochbett längs an der linken Wand, Regal links vorn
  tints:[{0x6a4128:0xc8a878,0x8c5a32:0xe8d4b0,0xc99a63:0xfff3d6,0xd9ac72:0xfff3d6,0x4da6ff:0xf07ab0,0xf2cf4e:0x4db8f0,0xe0526a:0xf2cf4e},
         {0x6a4128:0x35507a,0x8c5a32:0x4d8fe0,0xc99a63:0xf2cf4e,0xd9ac72:0x6fbf6a,0x4da6ff:0x6fbf6a,0xf2cf4e:0xe0526a,0xe0526a:0x4d8fe0}],
  glows(add_,a){ const q=at(a.P.bett,0,1.1); add_(q.x,1.6,q.z,0xffc070,0.35); for(const i of items) if(i.type==='nachtlicht'&&isOn(i)&&!isShut(i)) add_(i.x,i.y+0.5,i.z,0xffd23f,0.7); },
  update(dt,a){
    a.rustle=Math.max(0,a.rustle-dt);
    a.crowns.forEach((c,i)=>{ c.rotation.z=Math.sin(a.t*(1.1+a.rustle*6)+i)*(0.035+a.rustle*0.07); });
    for(const p of a.motes){ const m=p.m; m.position.y-=dt*(0.35+(p.i%5)*0.07)*(1+a.rustle); m.position.x+=Math.sin(a.t*1.3+p.i)*dt*0.5+dt*0.12; m.rotation.x+=dt*(1+p.i%3); m.rotation.y+=dt; if(m.position.y<0.1||m.position.x>6.6){ m.position.set(rnd(-6.5,6),5.2,rnd(-5,5)); } }
    if(a.ball){ const b=a.ball, S_=a.slide; b.t+=dt*0.9; const u=Math.min(1.4,b.t), k=Math.min(1,u*u), d=u<1?-1.1+2.3*k:1.2+(u-1)*1.6; b.m.position.set(S_.x+S_.dx*d,u<1?2.6-2.15*k:0.45,S_.z+S_.dz*d); b.m.rotation.x+=dt*12; if(u>=1.4){ world.remove(b.m); a.ball=null; sfx.thud(); } }
    a.next-=dt; if(a.next<=0){ a.next=rnd(2.5,7); if(!quiet()){ const f=rnd(1500,2300); for(let i=0;i<3;i++) tone('sine',f,f*(i%2?0.85:1.2),0.12,0.025,i*0.14); noise(2.2,0.03,'lowpass',600,0.2,1.0); } }
  },
  tap(k,a){
    if(k==='rutsche'){ if(a.ball) return; const g=new T.Group(); sp(g,0.2,0xe0526a,0,0,0); add(g,new T.TorusGeometry(0.2,0.03,5,16),0xfff7ea,0,0,0,{out:0}); world.add(g); a.ball={m:g,t:0}; tone('sine',900,280,0.9,0.18); }
    else if(k==='blaetter'){ a.rustle=1.5; noise(0.7,0.22,'bandpass',3200); noise(0.5,0.16,'highpass',5000,0.15); }
  }});

/* =========================================================
   Schildkröte und Hase
   ========================================================= */
function makeTurtle(){
  const g=new T.Group(), inner=new T.Group(); g.add(inner);
  const body=new T.Group(); body.position.y=0.44; inner.add(body);
  const shell=0x4a8a4a, plate=0x6aaa5a, skin=0x9ac878;
  sp(body,0.38,shell,0,-0.2,0,{s:[1,0.66,1.15]}); cy(body,0.4,0.4,0.07,0xc8b060,0,-0.23,0,{s:[1,1,1.13]},18);
  sp(body,0.14,plate,0,0.04,0,{s:[1,0.3,1.2],out:0}); [[-0.2,0.14],[0.2,0.14],[-0.2,-0.18],[0.2,-0.18]].forEach(([x,z])=>sp(body,0.11,plate,x,-0.03,z,{s:[1,0.35,1],out:0}));
  const head=new T.Group(); head.position.set(0,-0.18,0.46); body.add(head);
  sp(head,0.14,skin,0,0.04,0.08); [-0.07,0.07].forEach(x=>{ sp(head,0.028,0x1a1a1a,x,0.09,0.19,{out:0.01}); sp(head,0.03,0xff9ab0,x*1.5,0.0,0.18,{out:0}); });
  const tail=new T.Group(); tail.position.set(0,-0.24,-0.44); body.add(tail); cy(tail,0.001,0.06,0.16,skin,0,0,-0.05,{r:[-RX,0,0]});
  const legs_=[]; [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([x,z])=>{ const l=new T.Group(); l.position.set(x*0.28,-0.2,z*0.26); body.add(l); cy(l,0.08,0.095,0.24,skin,x*0.04,-0.12,0); legs_.push(l); });
  return {g,inner,body,head,tail,legs:legs_};
}
function makeRabbit(){
  const g=new T.Group(), inner=new T.Group(); g.add(inner);
  const body=new T.Group(); body.position.y=0.44; inner.add(body);
  const fur=0xe8e0d8, patch=0xb08a6a;
  sp(body,0.24,fur,0,-0.06,-0.06,{s:[0.95,0.95,1.25]}); sp(body,0.14,patch,0,0.08,-0.12,{s:[1.2,0.6,1.2],out:0});
  const head=new T.Group(); head.position.set(0,0.18,0.26); body.add(head);
  sp(head,0.18,fur,0,0,0.02); [-0.08,0.08].forEach((x,i)=>{ sp(head,0.07,i?patch:fur,x,0.3,-0.04,{s:[0.8,2.9,0.5],r:[-0.15,0,-x*1.6]}); sp(head,0.04,0xffb3c1,x,0.3,-0.005,{s:[0.7,3.2,0.3],r:[-0.15,0,-x*1.6],out:0}); sp(head,0.03,0x2a1f3d,x,0.04,0.17,{out:0.01}); });
  sp(head,0.03,0xff8fa3,0,-0.03,0.2,{out:0}); [-0.05,0.05].forEach(x=>sp(head,0.055,0xfff7ea,x,-0.07,0.14,{out:0}));
  const tail=new T.Group(); tail.position.set(0,-0.02,-0.34); body.add(tail); sp(tail,0.1,0xffffff,0,0,-0.02);
  const legs_=[]; [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([x,z])=>{ const l=new T.Group(); l.position.set(x*0.13,-0.18,z*0.16); body.add(l); sp(l,0.075,fur,0,-0.2,z<0?0.04:0.02,{s:[1,0.8,z<0?2:1.3]}); cy(l,0.05,0.05,0.18,fur,0,-0.1,0,{out:0.02}); legs_.push(l); });
  return {g,inner,body,head,tail,legs:legs_};
}
const mine=a=>a.kind==='turtle'||a.kind==='rabbit';
Object.assign(sfx,{
  turtle(){ tone('sine',240,330,0.22,0.3); tone('sine',300,210,0.3,0.22,0.2); },
  rabbit(){ tone('sine',1500,1900,0.07,0.16); tone('sine',1700,2100,0.07,0.14,0.11); noise(0.05,0.12,'highpass',4000,0.2); }
});
// Stimme wie beim jeweiligen Tier statt Miauen
const voiced=(a,fn)=>{ if(!mine(a)) return fn(); const m=sfx.meow; sfx.meow=sfx[a.kind]; fn(); sfx.meow=m; };
const _spawnActor=spawnActor;
spawnActor=function(kind){
  if(kind!=='turtle'&&kind!=='rabbit'){ _spawnActor(kind); return; }
  _spawnActor('cat'); const a=actors[actors.length-1]; scene.remove(a.g);
  Object.assign(a,kind==='turtle'?makeTurtle():makeRabbit(),{kind,rad:kind==='turtle'?0.45:0.3,drain:kind==='turtle'?1.6:1.0,name:kind==='turtle'?'Schildkröte':'Hase'});
  a.g.userData.actor=a; placeActor(a); scene.add(a.g);
};
const _liftActor=liftActor;
liftActor=function(a){ voiced(a,()=>_liftActor(a)); };
/* Beide stupsen nur, was sie von unten erreichen */
const _mischief=mischief;
mischief=function(a){
  if(!mine(a)) return _mischief(a);
  const max=a.kind==='turtle'?1.2:2.0;
  const c=items.filter(i=>reachable(i)&&!i.rootF.hang&&i.baseSurf.y<=max); if(!c.length) return false;
  const q=pick(c), b=bumpFor(q.rootF,a,a.rad,a.rad+0.12); if(!b) return false;
  a.tgt=q; a.bp=b.pt; a.state='nudge'; a.walkT=0; return true;
};
const _updatePet=updatePet;
updatePet=function(a,dt){
  if(!mine(a)){ _updatePet(a,dt); return; }
  const slow=a.kind==='turtle'?0.45:1;
  if(a.state==='nudge'){
    a.petCd-=dt; a.moving=false; a.fast=false; if(a.grace>0) a.grace-=dt; else a.mood=Math.max(0,a.mood-a.drain*dt*slow);
    const r=walkTo(a,a.bp.x,a.bp.z,a.kind==='turtle'?1.1:2.6,dt);
    if(r===1){ const q=a.tgt; if(reachable(q)){ const f=q.rootF; knockItem(q,f); shake(f,0.05); cheer(a,'Stups!'); voiced(a,()=>sfx.meow()); a.mood=Math.min(100,a.mood+25); } a.state='idle'; a.t=rnd(3,5); }
    else if(r===2){ a.state='idle'; a.t=1; }
    animatePet(a,dt);
  } else voiced(a,()=>_updatePet(a,a.state==='held'?dt:dt*slow));
  // der Hase hoppelt
  if(a.kind==='rabbit') a.inner.position.y=a.moving?Math.abs(Math.sin(a.phase*0.55))*0.22:0;
  placeActor(a);
};
})();
