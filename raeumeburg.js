'use strict';
/* =========================================================
   Burg: Turmzimmer, Gewölbeküche, Schmiede im Hof, Zauberturm
   ========================================================= */
(()=>{
const {register,mobel,kasten,hot,it,col,legs,liveCanvas,quiet,polyShell,at}=KIT;
const RX=Math.PI/2;
const glowM=(c,i)=>({out:0,cast:false,m:{emissive:c,emissiveIntensity:i===undefined?1:i}});
// regelmäßiges Vieleck, hinten/links/rechts/vorne liegen gerade
const round=(n,a)=>{ const R=a/Math.cos(Math.PI/n); return Array.from({length:n},(_,i)=>{ const q=Math.PI/n+i*TAU/n; return [Math.cos(q)*R,Math.sin(q)*R]; }); };

/* ---------- Bausteine an Vieleck-Wänden ---------- */
function slit(w,u,y,ww,hh,tex,frame){
  const f=w.f, m=new T.MeshBasicMaterial({map:tex?tex.t:null,color:0xffffff}); if(!tex) glasses.push(m);
  bx(f,ww+0.36,hh,0.1,frame,u,y,0.02,{cast:false,out:0.03}); cy(f,ww/2+0.18,ww/2+0.18,0.1,frame,u,y+hh/2,0.02,{r:[RX,0,0],cast:false,out:0.03},20);
  const a=new T.Mesh(new T.PlaneGeometry(ww,hh-0.1),m); a.position.set(u,y,0.085); f.add(a);
  const b=new T.Mesh(new T.CircleGeometry(ww/2,20,0,Math.PI),m); b.position.set(u,y+hh/2-0.05,0.085); f.add(b);
  bx(f,0.05,hh+ww/2,0.05,0x3a3a46,u,y+ww/4,0.1,{out:0,cast:false});
  w.block(u-ww/2-0.25,u+ww/2+0.25,y-hh/2-0.2,y+hh/2+ww/2+0.2);
  return a;
}
function wtorch(w,u,y){
  const g=new T.Group(); g.position.set(u,y,0); w.f.add(g);
  bx(g,0.22,0.4,0.1,0x55586a,0,0,0.05); stick(g,[0,-0.15,0.1],[0,0.35,0.4],0.07,0x6a4128); flame(g,0,0.35,0.42,1);
  w.block(u-0.35,u+0.35,y-0.5,y+0.9);
  torches.push({wall:w.g,x:w.x+w.nz*u+w.nx*0.6,y:y+0.5,z:w.z-w.nx*u+w.nz*0.6});
}
const nightSky=a=>liveCanvas(48,96,(g,w,h,s)=>{
  g.fillStyle='#141a44'; g.fillRect(0,0,w,h); g.fillStyle='#24306a'; g.fillRect(0,h*0.6,w,h*0.4);
  g.fillStyle='#fff6d8'; for(let i=0;i<20;i++) if(Math.sin(s*1.4+i*2.1)>-0.6) g.fillRect((i*19)%w,(i*i*5+i*11)%(h*0.75),i%5?1:2,i%5?1:2);
  g.beginPath(); g.arc(w*0.62,h*0.24,w*0.17,0,TAU); g.fill(); g.fillStyle='rgba(140,150,200,.5)'; g.beginPath(); g.arc(w*0.56,h*0.22,w*0.05,0,TAU); g.arc(w*0.68,h*0.28,w*0.035,0,TAU); g.fill();
  g.fillStyle='#0c0e24'; for(let x=0;x<w;x+=6) g.fillRect(x,h*0.82+((x*7)%11),6,h);
  if(a.shoot>0){ const u=1-a.shoot; g.strokeStyle='#fff'; g.lineWidth=2; g.beginPath(); g.moveTo(w*(u*1.6-0.2),h*(0.08+u*0.4)); g.lineTo(w*(u*1.6-0.6),h*(0.08+u*0.4-0.07)); g.stroke(); }
});
function motes(a,n,colors,size,make){
  a.motes=[];
  for(let i=0;i<n;i++){ const m=new T.Mesh(new T.BoxGeometry(size,size,size),new T.MeshBasicMaterial({color:colors[i%colors.length],transparent:true,opacity:0.85,depthWrite:false})); world.add(m); const p={m,i,v:rnd(0.6,1.4)}; make(p,true); a.motes.push(p); }
}
const crackle=(a,dt,v)=>{ a.crackle=(a.crackle||0)-dt; if(a.crackle<=0){ a.crackle=rnd(0.05,0.35); if(!quiet()) noise(0.04,rnd(v*0.3,v*0.7),'bandpass',rnd(700,1900)); } };

/* ---------- Neue Gegenstände ---------- */
it('samtkissen','Samtkissen',0.36,0.26,g=>{ bx(g,0.56,0.14,0.56,0x6a2a8a,0,0.07,0); sp(g,0.3,0x6a2a8a,0,0.14,0,{s:[0.9,0.35,0.9],out:0}); [[-0.29,-0.29],[0.29,-0.29],[-0.29,0.29],[0.29,0.29]].forEach(([x,z])=>sp(g,0.055,0xf2c14e,x,0.07,z,{out:0.012})); sp(g,0.05,0xf2c14e,0,0.25,0,{s:[1,0.5,1],out:0.012}); },{flat:true});
col('samtkissen',[0x6a2a8a],[[0x9c2a38],[0x2f4fa0],[0x2f6a4a]]);
CATS.zierde.types+=',samtkissen';

/* =========================================================
   Möbel
   ========================================================= */
/* --- Turmzimmer --- */
kasten('m_gewandschrank','Gewandschrank',2.6,1.2,3.6,(U,i)=>{
  cabinet(U,{y1:3.2,color:0x8c5a32,inner:0x6a4128,door:0xa8704a,shelves:[0.14,1.7],tag:'kleider',single:i===2});
  if(i===0) add(U.l,new T.CylinderGeometry(1.3,1.3,U.d,3,1,false,-RX,Math.PI),0x8c5a32,0,3.2,0,{r:[-RX,0,0],s:[1,1,0.36]});
  else { bx(U.l,U.w+0.18,0.18,U.d+0.18,0x6a4128,0,3.28,0); if(i===1) [-1.1,-0.55,0,0.55,1.1].forEach(x=>bx(U.l,0.28,0.24,0.2,0x6a4128,x,3.48,0.55)); }
},[0x8c5a32,0x6a4128,0xa8704a],[[0x4a3550,0x35263a,0x6a4a72],[0xd8c8a8,0xa89878,0xf0e4c8]]);
mobel('m_putztisch','Frisiertisch',2.2,1.1,2.9,(g,i)=>{
  legs(g,2.2,1.1,1.25,0x6a4128,0.16); bx(g,2.2,0.16,1.1,0xa8704a,0,1.33,0); bx(g,2.0,0.35,0.95,0x8c5a32,0,1.08,0);
  if(i===1){ bx(g,1.3,1.2,0.08,0xf2c14e,0,2.15,-0.46); bx(g,1.12,1.02,0.02,0xcfeaff,0,2.15,-0.41,{out:0}); }
  else { cy(g,0.66,0.66,0.08,i===2?0xc8d0dc:0xf2c14e,0,2.2,-0.46,{r:[RX,0,0]},i===2?6:24); cy(g,0.54,0.54,0.02,0xcfeaff,0,2.2,-0.41,{r:[RX,0,0],out:0},i===2?6:24); }
},[[1.42,-0.95,0.95,-0.3,0.45]],[0x6a4128,0xa8704a,0x8c5a32],[[0x35263a,0x6a4a72,0x4a3550],[0x8a8698,0xd8d0c4,0xa8a2b4]]);
kasten('m_wappenkommode','Wappenkommode',2.8,1.2,1.7,(U,i)=>{
  drawers(U,{h:1.6,color:0x6a4128,front:0x8c5a32,topColor:0xa8704a,rows:i===1?2:1,cols:2,top:'ablage'});
},[0x6a4128,0x8c5a32,0xa8704a],[[0x5a2028,0x8a2a38,0xd9a84a],[0x24427a,0x35609a,0xc8d0dc]]);
mobel('m_kleidertruhe','Kleidertruhe',2.4,1.3,1.1,(g,i)=>{
  bx(g,2.4,0.8,1.3,0x8c5a32,0,0.4,0); [-0.9,0,0.9].forEach(x=>bx(g,0.14,0.84,1.34,0x3a3a46,x,0.42,0,{out:0.02}));
  if(i===1) cy(g,0.62,0.62,2.4,0x6a4128,0,0.82,0,{r:[0,0,RX],s:[0.38,1,1]},16); else bx(g,2.46,0.22,1.36,0x6a4128,0,0.92,0);
  bx(g,0.3,0.32,0.08,0xf2c14e,0,0.62,0.68); if(i===2) bx(g,1.2,0.06,1.38,0x9c2a38,0,1.06,0);
},[[1.08,-1.05,1.05,-0.45,0.45]],[0x8c5a32,0x6a4128,0x9c2a38],[[0x4a3550,0x35263a,0x2f6a4a],[0x6a6e80,0x4a4e60,0x24427a]]);
mobel('m_gewandstaender','Gewandständer',2.4,0.9,3.3,(g,i)=>{
  [-1.08,1.08].forEach(x=>{ bx(g,0.16,3.0,0.16,0x6a4128,x,1.5,0); bx(g,0.2,0.14,0.85,0x8c5a32,x,0.07,0); if(i===1) sp(g,0.14,0xf2c14e,x,3.08,0); else if(i===2) cy(g,0.001,0.13,0.4,0x8c5a32,x,3.2,0); else bx(g,0.26,0.12,0.26,0x8c5a32,x,3.04,0); });
  cy(g,0.045,0.045,2.2,i===1?0xf2c14e:0x8c5a32,0,2.88,0,{r:[0,0,RX]}); bx(g,2.0,0.08,0.1,0x6a4128,0,0.32,0);
},[],[0x6a4128,0x8c5a32],[[0x35263a,0x4a3550],[0x8a8698,0xa8a2b4]]);
KIT.MOBEL.m_gewandstaender.rails=[[2.86,-0.95,0.95,0]];
mobel('m_schemel','Fellschemel',1.2,1.2,0.8,(g,i)=>{
  [0,1,2].forEach(k=>{ const q=k*TAU/3; stick(g,[Math.cos(q)*0.45,0,Math.sin(q)*0.45],[Math.cos(q)*0.22,0.6,Math.sin(q)*0.22],0.07,0x6a4128); });
  cy(g,0.56,0.5,0.18,i===1?0x9c2a38:0xa8704a,0,0.66,0,{},i===2?6:20); if(i!==1) sp(g,0.5,0xf4ead8,0,0.75,0,{s:[1,0.1,1],out:0});
},[[0.8,-0.4,0.4,-0.4,0.4]],[0xa8704a,0xf4ead8],[[0x35263a,0xc8bca8],[0x8a8698,0x8a6a4a]]);
mobel('m_waschtisch_k','Waschgestell',1.4,1.4,1.6,(g,i)=>{
  [0,1,2].forEach(k=>{ const q=k*TAU/3+0.5; stick(g,[Math.cos(q)*0.6,0,Math.sin(q)*0.6],[Math.cos(q)*0.42,1.3,Math.sin(q)*0.42],0.05,i===2?0xf2c14e:0x55586a); });
  cy(g,0.5,0.5,0.05,0x8c5a32,0,0.42,0,{},18); cy(g,0.66,0.44,0.28,0xc8d0dc,0,1.28,0,{},i===1?8:22); cy(g,0.56,0.56,0.02,0x8ac8e8,0,1.42,0,{out:0},i===1?8:22);
},[[0.45,-0.35,0.35,-0.35,0.35,0.7]],[0xc8d0dc,0x8c5a32],[[0xc0713a,0x6a4128],[0xf4f0e8,0x35263a]]);
mobel('m_standbord','Standbord',2.4,0.95,3.0,(g,i)=>{
  [-1.14,1.14].forEach(x=>{ bx(g,0.14,3.0,0.95,0x6a4128,x,1.5,0); if(i===1) sp(g,0.13,0xf2c14e,x,3.06,0.3); });
  [0.3,1.25,2.2].forEach(y=>bx(g,2.3,0.12,0.92,0xa8704a,0,y-0.06,0)); if(i===2) add(g,new T.TorusGeometry(1.14,0.08,6,20,Math.PI),0x6a4128,0,2.98,-0.4,{s:[1,0.45,1]}); else bx(g,2.4,0.14,0.2,0x6a4128,0,2.93,-0.4);
},[0.3,1.25,2.2].map((y,n)=>[y,-0.98,0.98,-0.38,0.42,n<2?0.82:0.65,true]),[0x6a4128,0xa8704a],[[0x35263a,0x6a4a72],[0x5a2028,0xc99a63]]);
mobel('m_lehnstuhl','Lehnstuhl',1.7,1.6,2.6,(g,i)=>{
  legs(g,1.7,1.6,0.6,0x6a4128,0.18); bx(g,1.7,0.2,1.6,0x6a4128,0,0.66,0); bx(g,1.4,0.18,1.3,0x9c2a38,0,0.84,0.06);
  bx(g,1.7,1.7,0.2,0x6a4128,0,1.6,-0.7); bx(g,1.25,1.3,0.06,0x9c2a38,0,1.7,-0.58,{out:0.02}); [-0.76,0.76].forEach(x=>bx(g,0.18,0.45,1.4,0x6a4128,x,1.05,0));
  if(i===0) [-0.75,0.75].forEach(x=>sp(g,0.14,0xf2c14e,x,2.55,-0.7)); else if(i===1) cy(g,0.85,0.85,0.2,0x6a4128,0,2.45,-0.7,{r:[RX,0,0]},20); else add(g,new T.ConeGeometry(0.85,0.6,4),0x6a4128,0,2.75,-0.7,{r:[0,Math.PI/4,0],s:[1.35,1,0.2]});
},[[0.95,-0.55,0.55,-0.4,0.6]],[0x9c2a38,0x6a4128],[[0x24427a,0x35263a],[0x2f6a4a,0x8c5a32]]);
mobel('m_kandelaber','Kandelaber',1.0,1.0,2.9,(g,i)=>{
  cy(g,0.34,0.46,0.14,0x3a3a46,0,0.07,0); cy(g,0.06,0.06,2.3,0x3a3a46,0,1.25,0);
  const n=i===1?5:3, r=i===2?0.3:0.42; for(let k=0;k<n;k++){ const q=k*TAU/n, x=Math.cos(q)*r, z=Math.sin(q)*r; stick(g,[0,2.1,0],[x,2.35,z],0.035,0x3a3a46); cy(g,0.07,0.07,0.28,0xfff3d6,x,2.5,z); flame(g,x,2.64,z,0.42); }
},[],[0x3a3a46],[[0xd9a84a],[0xc8d0dc]]);
mobel('m_wiege','Wiege',2.0,1.2,1.5,(g,i)=>{
  [-0.85,0.85].forEach(x=>add(g,new T.TorusGeometry(0.75,0.06,6,18,1.6),0x6a4128,x,0.8,0,{r:[0,RX,0],s:[1,1,1]}));
  bx(g,1.8,0.14,0.95,0x8c5a32,0,0.4,0); [-0.5,0.5].forEach(z=>bx(g,1.85,0.5,0.1,0xa8704a,0,0.68,z)); [-0.9,0.9].forEach(x=>bx(g,0.1,0.55,1.05,0xa8704a,x,0.7,0)); bx(g,1.65,0.12,0.85,0xfff7ea,0,0.54,0);
  if(i===1) cy(g,0.55,0.55,0.6,0x9c2a38,-0.62,0.95,0,{r:[0,0,RX],s:[1,1,0.95]},18); if(i===2) [-0.9,0.9].forEach(x=>sp(g,0.11,0xf2c14e,x,1.05,0.5));
},[[0.62,-0.7,0.7,-0.34,0.34]],[0x8c5a32,0xa8704a,0x6a4128],[[0xd8c8a8,0xf0e4c8,0xa89878],[0x4a3550,0x6a4a72,0x35263a]]);
mobel('m_harfe','Harfe',1.6,0.9,3.2,(g,i)=>{
  const c=0xd9a84a; bx(g,1.4,0.2,0.8,c,0,0.1,0); stick(g,[-0.6,0.1,0],[-0.55,3.0,0],0.09,c); stick(g,[-0.55,3.0,0],[0.1,2.55,0],0.08,c); stick(g,[0.1,2.55,0],[0.65,2.75,0],0.07,c); stick(g,[0.65,2.75,0],[0.2,0.2,0],0.11,c);
  for(let k=0;k<7;k++){ const x=-0.45+k*0.14; bx(g,0.012,2.3-k*0.15,0.012,0xfff7ea,x,1.45+k*0.03,0,{out:0}); }
  if(i===1) sp(g,0.17,0x4da6ff,-0.55,3.1,0); else if(i===2) sp(g,0.2,c,-0.55,3.12,0,{s:[1,1.3,0.7]});
},[],[0xd9a84a],[[0x8c5a32],[0xc8d0dc]]);

/* --- Gewölbeküche --- */
mobel('m_hackklotz','Hackklotz',1.6,1.6,1.1,(g,i)=>{
  if(i===1) bx(g,1.4,0.95,1.4,0xa8704a,0,0.48,0); else cy(g,0.72,0.8,0.95,0xa8704a,0,0.48,0,{},i===2?8:18);
  cy(g,0.66,0.66,0.04,0xd9b47a,0,0.98,0,{out:0.02},i===1?4:18); add(g,new T.TorusGeometry(0.76,0.05,5,i===2?8:20),0x3a3a46,0,0.55,0,{r:[RX,0,0],out:0});
},[[1.02,-0.55,0.55,-0.55,0.55]],[0xa8704a,0xd9b47a],[[0x6a4128,0xa8704a],[0x8a8698,0xd8d0c4]]);
mobel('m_fassregal','Fassregal',2.6,1.1,2.7,(g,i)=>{
  [-1.22,1.22].forEach(x=>bx(g,0.18,2.6,1.0,0x6a4128,x,1.3,0)); [0.25,1.35,2.5].forEach(y=>bx(g,2.6,0.14,1.05,0x8c5a32,0,y-0.07,0));
  if(i===1) [-1,1].forEach(k=>stick(g,[-1.2*k,0.3,-0.45],[1.2*k,2.4,-0.45],0.07,0x6a4128)); else bx(g,2.5,2.4,0.06,0x6a4128,0,1.35,-0.48,{out:0.02});
  if(i===2) [-1.22,1.22].forEach(x=>cy(g,0.16,0.16,0.2,0x55586a,x,2.7,0));
},[0.25,1.35,2.5].map((y,n)=>[y,-1.05,1.05,-0.4,0.46,n<2?0.95:99,true]),[0x6a4128,0x8c5a32],[[0x46425a,0x6e6880],[0x8a5a3a,0xc99a63]]);
mobel('m_kuechentafel','Küchentafel',3.6,1.8,1.5,(g,i)=>{
  bx(g,3.6,0.2,1.8,0xc99a63,0,1.4,0); if(i===1) [-1.3,1.3].forEach(x=>{ stick(g,[x-0.3,0,-0.6],[x+0.3,1.3,0.6],0.09,0x6a4128); stick(g,[x-0.3,0,0.6],[x+0.3,1.3,-0.6],0.09,0x6a4128); }); else legs(g,3.6,1.8,1.32,0x6a4128,i===2?0.34:0.2);
  bx(g,3.1,0.12,0.14,0x6a4128,0,0.35,0);
},[[1.52,-1.2,1.2,-0.75,0.75]],[0xc99a63,0x6a4128],[[0x8c5a32,0x46425a],[0xd9b47a,0x8c5a32]]);
mobel('m_brotregal','Brotregal',2.2,0.95,3.0,(g,i)=>{
  [-1.04,1.04].forEach(x=>stick(g,[x,0,0.3],[x,3.0,-0.35],0.08,0x8c5a32)); [-1.04,1.04].forEach(x=>stick(g,[x,0,-0.4],[x,3.0,-0.4],0.08,0x8c5a32));
  [0.35,1.3,2.25].forEach(y=>{ if(i===1) for(let k=0;k<4;k++) bx(g,2.1,0.07,0.16,0xc99a63,0,y-0.04,-0.3+k*0.2); else bx(g,2.1,0.1,0.82,0xc99a63,0,y-0.05,0); if(i===2) bx(g,2.1,0.16,0.05,0x8c5a32,0,y+0.04,0.42,{out:0.02}); });
},[0.35,1.3,2.25].map((y,n)=>[y,-0.9,0.9,-0.34,0.36,n<2?0.82:99,true]),[0x8c5a32,0xc99a63],[[0x46425a,0x8a8698],[0x5a2028,0xd9b47a]]);
kasten('m_speiseschrank','Speiseschrank',2.4,1.2,3.2,(U,i)=>{
  cabinet(U,{y1:3.1,color:0x6a4128,inner:0x4a2e1c,door:0x8c5a32,shelves:[0.14,1.6],tag:'kueche',single:i===2});
  bx(U.l,U.w+0.16,0.16,U.d+0.16,0x4a2e1c,0,3.18,0); if(i===1) [-0.8,0,0.8].forEach(x=>cy(U.l,0.16,0.2,0.3,0xc07a50,x,3.42,0));
},[0x6a4128,0x4a2e1c,0x8c5a32],[[0x46425a,0x35303f,0x6e6880],[0xc99a63,0xa8784a,0xe0bc84]]);
kasten('m_mehltruhe','Mehltruhe',2.4,1.2,1.4,(U,i)=>{
  drawers(U,{h:1.3,color:0xa8704a,front:0xc99a63,topColor:i===1?0x8a8698:0x8c5a32,rows:1,cols:2,top:'ablage'});
},[0xa8704a,0xc99a63,0x8c5a32],[[0x6a4128,0x8c5a32,0x46425a],[0xd8c8a8,0xf0e4c8,0xa89878]]);
mobel('m_regentonne','Weinfass',1.5,1.5,1.7,(g,i)=>{
  if(i===2){ cy(g,0.62,0.62,1.3,0x8c5a32,0,0.8,0,{r:[RX,0,0]},18); [-0.45,0.45].forEach(z=>add(g,new T.TorusGeometry(0.64,0.05,6,22),0x3a3a46,0,0.8,z,{out:0})); [-0.45,0.45].forEach(z=>bx(g,1.3,0.3,0.24,0x6a4128,0,0.15,z)); bx(g,1.2,0.1,0.9,0xa8704a,0,1.46,0); return; }
  cy(g,0.64,0.64,1.45,0x8c5a32,0,0.73,0,{},i===1?8:20); sp(g,0.72,0x8c5a32,0,0.73,0,{s:[1,0.62,1],out:0}); [0.2,1.25].forEach(y=>add(g,new T.TorusGeometry(0.68,0.05,6,22),0x3a3a46,0,y,0,{r:[RX,0,0],out:0})); cy(g,0.56,0.56,0.04,0xc99a63,0,1.47,0,{out:0},20);
},[[1.5,-0.42,0.42,-0.42,0.42]],[0x8c5a32,0xc99a63],[[0x6a4128,0x8c5a32],[0x5a2028,0xa8704a]]);
mobel('m_holzstapel','Holzstapel',2.4,1.0,1.4,(g,i)=>{
  const log=(x,y)=>{ cy(g,0.22,0.22,0.95,0x8c5a32,x,y,0,{r:[RX,0,0],out:0.02},i===1?6:10); [-0.48,0.48].forEach(z=>cy(g,0.17,0.17,0.02,0xd9b47a,x,y,z,{r:[RX,0,0],out:0},i===1?6:10)); };
  for(let k=0;k<5;k++) log(-0.92+k*0.46,0.22); for(let k=0;k<4;k++) log(-0.69+k*0.46,0.62); for(let k=0;k<(i===2?5:3);k++) log((i===2?-0.92:-0.46)+k*0.46,i===2?1.02:1.02);
  [-1.16,1.16].forEach(x=>bx(g,0.1,1.2,0.9,0x46425a,x,0.6,0)); bx(g,2.4,0.08,1.0,0x6a4128,0,1.28,0);
},[[1.33,-1.05,1.05,-0.4,0.4]],[0x8c5a32,0xd9b47a,0x6a4128],[[0xd8d0c4,0xf0e4c8,0x8a8698],[0x5a3a20,0xa8704a,0x3a2416]]);
mobel('m_krugbank','Krugbank',2.8,0.9,1.3,(g,i)=>{
  [-1.25,1.25].forEach(x=>bx(g,0.18,1.0,0.85,0x6e6880,x,0.5,0)); bx(g,2.8,0.16,0.9,i===1?0xa8704a:0x8a84a4,0,1.06,0); bx(g,2.4,0.1,0.75,0x8c5a32,0,0.35,0);
  if(i===2) [-1.25,1.25].forEach(x=>sp(g,0.14,0x8a84a4,x,1.24,0.3));
},[[1.16,-1.2,1.2,-0.36,0.36],[0.41,-1.05,1.05,-0.3,0.34,0.55]],[0x6e6880,0x8a84a4,0x8c5a32],[[0x8a5a3a,0xc99a63,0x6a4128],[0x46425a,0x5a5668,0x35303f]]);
mobel('m_gewuerzbord','Gewürzbord',1.8,0.7,2.8,(g,i)=>{
  [-0.84,0.84].forEach(x=>bx(g,0.12,2.8,0.6,0xa8704a,x,1.4,-0.04)); bx(g,1.8,2.7,0.07,0x6a4128,0,1.4,-0.3); [0.7,1.45,2.2].forEach(y=>{ bx(g,1.7,0.09,0.62,0xc99a63,0,y-0.05,-0.02); bx(g,1.7,0.12,0.04,0xa8704a,0,y+0.05,0.3,{out:0.012}); });
  if(i===1) add(g,new T.TorusGeometry(0.84,0.07,6,18,Math.PI),0xa8704a,0,2.8,-0.2,{s:[1,0.35,1]}); else if(i===2) for(let k=0;k<5;k++) sp(g,0.09,0x6fa858,-0.6+k*0.3,2.86,0,{s:[1,1.6,1],out:0.012});
},[0.7,1.45,2.2].map((y,n)=>[y,-0.74,0.74,-0.24,0.26,n<2?0.64:99,true]),[0xa8704a,0x6a4128,0xc99a63],[[0x5a5668,0x35303f,0x8a84a4],[0x5a2028,0x3a1418,0xd9b47a]]);

/* --- Schmiede --- */
kasten('m_werkbank','Werkbank',3.2,1.3,1.6,(U,i)=>{
  drawers(U,{h:1.5,color:0x6a4128,front:0x8c5a32,topColor:i===1?0x8d96a8:0xa8704a,rows:i===2?1:2,cols:3,top:'arbeit'});
},[0x6a4128,0x8c5a32,0xa8704a],[[0x46425a,0x6e6880,0x8a84a4],[0x5a2028,0x8a2a38,0x6a4128]]);
mobel('m_waffenstaender','Waffenständer',3.0,1.1,2.4,(g,i)=>{
  [-1.4,1.4].forEach(x=>{ bx(g,0.18,2.3,0.18,0x8c5a32,x,1.15,-0.4); bx(g,0.18,0.12,1.1,0x6a4128,x,0.06,0); if(i===1) sp(g,0.14,0x55586a,x,2.4,-0.4); });
  [0.35,1.35].forEach(y=>bx(g,2.95,0.1,0.95,0xa8704a,0,y-0.05,0)); bx(g,2.95,0.16,0.16,0x6a4128,0,2.25,-0.4); if(i===2) [-0.8,0,0.8].forEach(x=>cy(g,0.001,0.09,0.4,0xc8d0dc,x,2.55,-0.4));
},[[0.35,-1.25,1.25,-0.4,0.42,0.85,true],[1.35,-1.25,1.25,-0.4,0.42,99,true]],[0x8c5a32,0x6a4128,0xa8704a],[[0x55586a,0x3a3a46,0x8d96a8],[0x5a2028,0x3a1418,0x8c5a32]]);
kasten('m_ruestspind','Rüstspind',2.2,1.2,3.2,(U,i)=>{
  cabinet(U,{y1:3.1,color:0x5a3a20,inner:0x3a2416,door:0x8c5a32,shelves:[0.14,1.15,2.15],tag:'kueche',single:i===1});
  U.l.children.filter(m=>m.userData.cont).forEach(p=>[-0.85,0.85].forEach(y=>bx(p,U.w/(i===1?1.15:2.3),0.14,0.03,0x55586a,p.position.x<0?U.w/(i===1?2:4):-U.w/4,y,0.075,{out:0})));
  if(i===2) add(U.l,new T.ConeGeometry(0.9,0.55,4),0x3a3a46,0,3.38,0,{r:[0,Math.PI/4,0],s:[1.75,1,0.95]}); else bx(U.l,U.w+0.12,0.14,U.d+0.12,0x55586a,0,3.17,0);
},[0x5a3a20,0x3a2416,0x8c5a32],[[0x46425a,0x35303f,0x6e6880],[0x5a2028,0x3a1418,0x8a2a38]]);
mobel('m_helmbaum','Helmbaum',1.6,1.2,2.8,(g,i)=>{
  cy(g,0.4,0.5,0.16,0x46425a,0,0.08,0); cy(g,0.08,0.08,2.6,0x6a4128,0,1.4,0);
  [[0.95,-0.45],[1.75,0.45]].forEach(([y,x])=>{ stick(g,[0,y-0.3,0],[x,y-0.08,0],0.06,0x6a4128); cy(g,0.36,0.36,0.1,i===1?0x8d96a8:0x8c5a32,x,y-0.05,0,{},i===2?6:18); });
  cy(g,0.36,0.36,0.1,i===1?0x8d96a8:0x8c5a32,0,2.7,0,{},i===2?6:18);
},[[0.96,-0.72,-0.18,-0.28,0.28,0.65,true],[1.76,0.18,0.72,-0.28,0.28,0.8,true],[2.76,-0.28,0.28,-0.28,0.28,99,true]],[0x6a4128,0x8c5a32],[[0x3a3a46,0x55586a],[0x5a2028,0xd9a84a]]);
mobel('m_ruststange','Rüststange',2.4,1.0,3.0,(g,i)=>{
  [-1.08,1.08].forEach(x=>{ bx(g,0.14,2.8,0.14,0x55586a,x,1.4,0); bx(g,0.2,0.12,0.95,0x3a3a46,x,0.06,0); stick(g,[x,0.12,0.4],[x,1.0,0],0.04,0x55586a); stick(g,[x,0.12,-0.4],[x,1.0,0],0.04,0x55586a); });
  cy(g,0.05,0.05,2.3,0x8d96a8,0,2.7,0,{r:[0,0,RX]}); if(i===1) [-1.08,1.08].forEach(x=>cy(g,0.001,0.1,0.32,0x8d96a8,x,2.96,0)); if(i===2) bx(g,2.2,0.1,0.8,0x6a4128,0,0.42,0);
},[],[0x55586a,0x3a3a46],[[0x6a4128,0x4a2e1c],[0x8a2a38,0x5a2028]]);
KIT.MOBEL.m_ruststange.rails=[[2.68,-0.95,0.95,0]];
mobel('m_schleifbank','Schleifbank',2.6,1.1,1.4,(g,i)=>{
  legs(g,2.6,1.1,0.9,0x6a4128,0.18); bx(g,2.6,0.2,1.1,0x8c5a32,0,1.0,0);
  cy(g,0.4,0.4,0.18,0x9a96a8,-0.95,1.35,0,{r:[0,0,RX]},i===2?8:22); cy(g,0.04,0.04,0.45,0x55586a,-0.95,1.35,0,{r:[0,0,RX]});
  if(i===1) bx(g,2.4,0.08,0.9,0x6a4128,0,0.35,0);
},[[1.11,-0.55,1.2,-0.45,0.45]],[0x8c5a32,0x6a4128,0x9a96a8],[[0x6e6880,0x46425a,0xc99a63],[0xa8704a,0x5a2028,0x55586a]]);
mobel('m_kohlenkiste','Kohlenkiste',1.8,1.4,1.2,(g,i)=>{
  bx(g,1.8,0.9,1.4,i===1?0x55586a:0x6a4128,0,0.45,0); [0.25,0.7].forEach(y=>bx(g,1.84,0.08,1.44,0x3a3a46,0,y,0,{out:0})); bx(g,1.86,0.14,1.46,0x8c5a32,0,0.97,0);
  if(i===2) [-0.7,0.7].forEach(x=>cy(g,0.2,0.2,0.12,0x3a3a46,x,0.2,0.72,{r:[RX,0,0]}));
},[[1.06,-0.78,0.78,-0.55,0.55]],[0x6a4128,0x8c5a32,0x55586a],[[0x5a2028,0xa8704a,0x6e6880],[0x46425a,0x8a84a4,0x35303f]]);
mobel('m_eisenregal','Eisenregal',2.6,1.0,2.6,(g,i)=>{
  [-1.24,1.24].forEach(x=>[-0.4,0.4].forEach(z=>bx(g,0.1,2.55,0.1,0x3a3a46,x,1.28,z)));
  [0.3,1.2,2.1].forEach(y=>bx(g,2.6,0.1,0.95,i===1?0x8c5a32:0x55586a,0,y-0.05,0)); if(i===2) [-1,1].forEach(k=>stick(g,[-1.2*k,0.3,-0.42],[1.2*k,2.1,-0.42],0.045,0x3a3a46));
},[0.3,1.2,2.1].map((y,n)=>[y,-1.12,1.12,-0.38,0.42,n<2?0.78:99,true]),[0x3a3a46,0x55586a],[[0x8a5a3a,0xc0713a],[0x6a6e80,0x8d96a8]]);
mobel('m_heuballen','Heuballen',2.4,1.3,1.0,(g,i)=>{
  if(i===1){ cy(g,0.55,0.55,2.3,0xe0c060,0,0.55,0,{r:[0,0,RX]},14); [-0.6,0.6].forEach(x=>add(g,new T.TorusGeometry(0.56,0.03,5,18),0x8c6238,x,0.55,0,{r:[0,RX,0],out:0})); bx(g,2.0,0.06,0.8,0xe8d070,0,1.06,0,{out:0.02}); return; }
  bx(g,2.4,1.06,1.3,0xe0c060,0,0.53,0); [-0.6,0.6].forEach(x=>bx(g,0.1,1.09,1.34,0x8c6238,x,0.545,0,{out:0.012}));
  for(let k=0;k<16;k++) bx(g,0.26,0.03,0.04,0xf4dc80,-1+((k*37)%20)*0.1,1.065,-0.55+((k*23)%11)*0.1,{r:[0,k,0],out:0});
  if(i===2) bx(g,1.0,0.06,1.36,0x9c2a38,0.5,1.0,0,{out:0.02});
},[[1.08,-1.0,1.0,-0.42,0.42]],[0xe0c060,0xf4dc80],[[0xc8b068,0xe0cc88],[0xd8a848,0xeec860]]);
mobel('m_handkarren','Handkarren',3.0,1.7,1.5,(g,i)=>{
  bx(g,2.2,0.14,1.4,0x8c5a32,-0.2,0.75,0); [-0.66,0.66].forEach(z=>bx(g,2.2,0.4,0.08,0xa8704a,-0.2,1.0,z)); bx(g,0.08,0.4,1.4,0xa8704a,-1.3,1.0,0);
  [-0.78,0.78].forEach(z=>{ add(g,new T.TorusGeometry(0.55,0.08,6,i===2?8:22),0x6a4128,-0.3,0.63,z,{}); [0,1,2,3].forEach(k=>bx(g,1.0,0.07,0.05,0x6a4128,-0.3,0.63,z,{r:[0,0,k*Math.PI/4],out:0})); });
  [-0.45,0.45].forEach(z=>stick(g,[0.9,0.75,z],[1.45,i===1?0.1:0.75,z],0.06,0x6a4128));
},[[0.83,-1.2,0.75,-0.58,0.58,99]],[0x8c5a32,0xa8704a,0x6a4128],[[0x5a2028,0x8a2a38,0x46425a],[0x2f6a4a,0x3f8a5a,0x6a4128]]);

/* --- Zauberturm --- */
const BOOKS=[0x9c2a38,0x2f4fa0,0x2f7a52,0xd9a84a,0x6a3a8a];
mobel('m_folianten','Bücherschrank',2.6,0.95,3.6,(g,i)=>{
  [-1.23,1.23].forEach(x=>bx(g,0.15,3.5,0.95,0x6a4128,x,1.75,0)); bx(g,2.4,3.5,0.07,0x4a2e1c,0,1.75,-0.44); [0.3,1.35,2.4,3.5].forEach(y=>bx(g,2.5,0.13,0.92,0x8c5a32,0,y-0.07,0.01));
  if(i===1) add(g,new T.CylinderGeometry(1.3,1.3,0.9,3,1,false,-RX,Math.PI),0x6a4128,0,3.5,0,{r:[-RX,0,0],s:[1,1,0.3]}); else if(i===2) [-1.23,1.23].forEach(x=>sp(g,0.16,0xd9a84a,x,3.6,0.3));
},[0.3,1.35,2.4].map((y,n)=>[y,-1.06,1.06,-0.38,0.42,n<2?0.9:0.95,true]),[0x6a4128,0x4a2e1c,0x8c5a32],[[0x35263a,0x241a2a,0x5a4068],[0x46425a,0x35303f,0x6e6880]]);
mobel('m_rollenregal','Rollenregal',2.0,0.9,2.8,(g,i)=>{
  [-0.94,0.94].forEach(x=>bx(g,0.12,2.8,0.9,0xa8704a,x,1.4,0)); [0.25,1.1,1.95,2.8].forEach(y=>bx(g,2.0,0.1,0.9,0xc99a63,0,y-0.05,0));
  if(i===1) [0.25,1.1,1.95].forEach(y=>[-1,1].forEach(k=>stick(g,[-0.85*k,y,-0.38],[0.85*k,y+0.75,-0.38],0.035,0x6a4128))); else bx(g,1.9,2.7,0.05,0x6a4128,0,1.4,-0.43,{out:0.02});
  if(i===2) cy(g,0.14,0.14,2.0,0xc99a63,0,2.9,0,{r:[0,0,RX]});
},[0.25,1.1,1.95].map(y=>[y,-0.82,0.82,-0.36,0.4,0.73,true]),[0xa8704a,0xc99a63,0x6a4128],[[0x5a5668,0x8a84a4,0x35303f],[0x2f4a3a,0x4a6a52,0x1f3028]]);
mobel('m_lesepult','Lesepult',1.6,1.2,1.9,(g,i)=>{
  cy(g,0.5,0.6,0.14,0x6a4128,0,0.07,0,{},i===1?4:16); cy(g,0.1,0.12,1.2,0x6a4128,0,0.7,0); bx(g,1.6,0.12,1.2,0xa8704a,0,1.35,0); bx(g,1.6,0.14,0.08,0x8c5a32,0,1.44,0.58);
  if(i===2) [-0.7,0.7].forEach(x=>{ cy(g,0.05,0.05,0.3,0xfff3d6,x,1.55,-0.4); flame(g,x,1.7,-0.4,0.35); });
},[[1.42,-0.65,0.65,-0.45,0.45]],[0xa8704a,0x6a4128,0x8c5a32],[[0x6e6880,0x46425a,0x5a5668],[0x6a4a72,0x35263a,0x4a3550]]);
mobel('m_alchemietisch','Alchemietisch',3.0,1.4,2.0,(g,i)=>{
  bx(g,3.0,0.18,1.4,0x46425a,0,1.3,0); [-1.3,1.3].forEach(x=>{ bx(g,0.22,1.25,1.2,0x6e6880,x,0.62,0); }); bx(g,2.4,0.1,0.9,0x46425a,0,0.45,0);
  const c=[0x6fe08a,0xff7aa0,0x6ac8ff][i]; sp(g,0.22,c,-1.1,1.62,-0.4,glowM(c,0.7)); cy(g,0.05,0.05,0.3,0xcfeaff,-1.1,1.95,-0.4); add(g,new T.TorusGeometry(0.34,0.03,5,14,Math.PI),0xd8dee8,-0.76,1.96,-0.4,{out:0.012}); cy(g,0.14,0.08,0.24,0xc0713a,-0.45,1.52,-0.42);
},[[1.4,0.1,1.35,-0.52,0.55],[0.5,-1.1,1.1,-0.4,0.42,0.7]],[0x46425a,0x6e6880],[[0x6a4128,0x8c5a32],[0x35263a,0x5a4068]]);
kasten('m_kartenschrank','Kartenschrank',2.8,1.3,1.5,(U,i)=>{
  drawers(U,{h:1.4,color:0x4a2e1c,front:0x6a4128,topColor:0x8c5a32,rows:1,cols:i===2?2:1,top:'ablage'});
},[0x4a2e1c,0x6a4128,0x8c5a32],[[0x1f2a5a,0x2f3f7a,0xd9a84a],[0x2f4a3a,0x3f6a4a,0x8a84a4]]);
kasten('m_trankschrank','Trankschrank',2.0,1.0,3.0,(U,i)=>{
  cabinet(U,{y1:2.9,color:0x35263a,inner:0x241a2a,door:0x5a4068,shelves:[0.14,1.5],tag:'regal',single:i===2});
  if(i===0) add(U.l,new T.OctahedronGeometry(0.3),0x6fe08a,0,3.25,0,glowM(0x3fb060,0.8)); else if(i===1) sp(U.l,0.36,0xf0ead8,0,3.18,0); else bx(U.l,U.w+0.16,0.2,U.d+0.16,0xd9a84a,0,3.0,0);
},[0x35263a,0x241a2a,0x5a4068],[[0x1f3a4a,0x122430,0x2f5a6a],[0x5a2028,0x3a1418,0x8a2a38]]);
mobel('m_ohrensessel','Ohrensessel',1.8,1.7,2.5,(g,i)=>{
  legs(g,1.8,1.7,0.3,0x4a2e1c,0.2); bx(g,1.8,0.5,1.7,0x2f6a4a,0,0.5,0); bx(g,1.3,0.22,1.25,0x3f8a5a,0,0.86,0.15); bx(g,1.8,1.6,0.4,0x2f6a4a,0,1.55,-0.65);
  [-0.76,0.76].forEach(x=>{ bx(g,0.3,0.55,1.4,0x2f6a4a,x,1.02,0.1); if(i!==1) bx(g,0.24,0.8,0.5,0x2f6a4a,x,1.95,-0.35); });
  if(i===2) cy(g,0.9,0.9,0.4,0x2f6a4a,0,2.3,-0.65,{r:[RX,0,0],s:[1,1,0.5]},20);
},[[0.98,-0.55,0.55,-0.3,0.72]],[0x2f6a4a,0x3f8a5a],[[0x9c2a38,0xb8404a],[0x2f4fa0,0x4a6ac0]]);
mobel('m_runentruhe','Runentruhe',2.0,1.2,1.0,(g,i)=>{
  bx(g,2.0,0.85,1.2,0x46425a,0,0.43,0); bx(g,2.1,0.16,1.3,0x6e6880,0,0.93,0); const c=[0x8dd8ff,0xc08cff,0x7dffa8][i];
  for(let k=0;k<5;k++){ bx(g,0.05,0.32,0.02,c,-0.7+k*0.35,0.45,0.61,glowM(c,0.9)); bx(g,0.16,0.04,0.02,c,-0.7+k*0.35+(k%2?0.05:-0.05),0.5,0.61,glowM(c,0.9)); }
  if(i===1) [-0.95,0.95].forEach(x=>sp(g,0.13,0x6e6880,x,1.08,0.45));
},[[1.02,-0.85,0.85,-0.45,0.45]],[0x46425a,0x6e6880],[[0x35263a,0x5a4068],[0x2f4a3a,0x4a6a52]]);
mobel('m_buecherleiter','Bücherleiter',1.3,1.0,3.4,(g,i)=>{
  [-0.55,0.55].forEach(x=>stick(g,[x,0,0.4],[x,3.3,-0.35],0.07,0x8c5a32)); for(let k=1;k<=(i===1?5:7);k++){ const q=k/(i===1?6:8); bx(g,1.1,0.08,0.2,0xc99a63,0,3.3*q,0.4-0.75*q); }
  if(i===2) [-0.55,0.55].forEach(x=>cy(g,0.14,0.14,0.1,0x3a3a46,x,0.1,0.45,{r:[0,0,RX]}));
},[],[0x8c5a32,0xc99a63],[[0x35263a,0x6a4a72],[0x3a3a46,0x8a84a4]]);

/* =========================================================
   1: Turmzimmer
   ========================================================= */
function buildTower(a){
  const P=a.P; room={}; a.shoot=0; a.next=4; a.glow=0;
  const W=polyShell({pts:round(12,7),h:5.8,tile:2.6,slab:0x46425a,wallBase:0x8a8298,trim:0x6e6880,skirt:0x6e6880,
    floor(g){ planks(['#8c5a3a','#7e5034','#976442','#85543a'])(g); },
    wall:stoneWall('#5a5470','#908aa4','#837d98')});
  const sky=nightSky(a);
  W.forEach(w=>{ if(!w) return; [-1,1].forEach(k=>bx(w.f,0.8,0.55,0.45,0x8a8298,k*0.9,6.05,-0.2,{cast:false})); });
  [4,6,7,9].forEach(i=>hot('sterne',slit(W[i],0,2.7,0.8,1.9,sky,0xb0a8c0)));
  P.torches.forEach(([i,u,y])=>wtorch(W[i],u,y));
  [W[6],W[9]].forEach((w,n)=>{ const g=new T.Group(); w.f.add(g); bx(g,1.4,0.1,0.08,0xd9a84a,0,5.25,0.12); bx(g,1.2,1.1,0.05,n?0x2f4fa0:0x9c2a38,0,4.65,0.1); add(g,new T.OctahedronGeometry(0.25),0xf2c14e,0,4.65,0.16,{s:[1,1.2,0.15],out:0}); });
  // runder Teppich
  { const tex=ctex(96,96,(g,w,h)=>{ [['#6a1a2a',48],['#d9a84a',43],['#8a2a3a',38],['#d9a84a',20],['#6a1a2a',16],['#f2d98a',6]].forEach(([c,r])=>{ g.fillStyle=c; g.beginPath(); g.arc(48,48,r,0,TAU); g.fill(); }); g.fillStyle='#f2d98a'; for(let i=0;i<12;i++){ const q=i/12*TAU; g.fillRect(46+Math.cos(q)*30,46+Math.sin(q)*30,4,4); } });
    const m=new T.Mesh(new T.CircleGeometry(3.0,32),new T.MeshStandardMaterial({map:tex,roughness:1,polygonOffset:true,polygonOffsetFactor:-1})); m.rotation.x=-RX; m.position.set(P.rug[0],0.012,P.rug[1]); m.receiveShadow=true; world.add(m); noRug(); }
  // Himmelbett (Prachtstück) mit Vorhängen
  (()=>{
    const U=unit('bett','Himmelbett',...P.bett,3.6,4.8), l=U.l;
    bx(l,3.6,0.7,4.8,0x6a4128,0,0.35,0); bx(l,3.4,0.45,4.6,0xfff7ea,0,0.92,0); bx(l,3.5,0.16,3.0,0x9c2a38,0,1.2,0.72,{out:0.04}); bx(l,3.5,0.17,0.35,0xf2c14e,0,1.21,-0.8,{out:0.03});
    bx(l,3.6,1.9,0.18,0x8c5a32,0,1.5,-2.45); add(l,new T.TorusGeometry(0.9,0.12,6,20,Math.PI),0xf2c14e,0,2.45,-2.42,{s:[1.6,0.6,1]}); [-0.85,0.85].forEach(x=>sp(l,0.55,0xfff3d6,x,1.35,-1.8,{s:[1.4,0.4,0.85]}));
    const himmel=new T.Group(); himmel.userData.act='vorhang'; l.add(himmel);
    [[-1.72,-2.3],[1.72,-2.3],[-1.72,2.3],[1.72,2.3]].forEach(([x,z])=>{ cy(himmel,0.11,0.11,4.2,0x6a4128,x,2.1,z); sp(himmel,0.19,0xf2c14e,x,4.3,z); });
    [-2.3,2.3].forEach(z=>bx(himmel,3.6,0.32,0.12,0x6a2a8a,0,4.05,z)); [-1.72,1.72].forEach(x=>bx(himmel,0.12,0.32,4.7,0x6a2a8a,x,4.05,0));
    const curtains=[]; [-1.8,1.8].forEach(x=>{ const c=new T.Group(); c.position.set(x,0,-2.25); l.add(c); bx(c,0.1,3.2,1,0x6a2a8a,0,2.3,0.5,{out:0.03}); c.userData.act='vorhang'; curtains.push(c); });
    surf(U,1.29,-1.55,1.55,-1.25,2.2,99,'bett');
    room={u:0,target:0,curtains,set(v){ this.u=this.target=v; }};
  })();
  // Kamin
  (()=>{
    const U=unit('feuerstelle','Kamin',...P.kamin,3.4,1.4), l=U.l, g=new T.Group(); g.userData.tap='glut'; l.add(g);
    const S1=0xa8a2b4, S2=0x958fa4, S3=0xc0bacc, DU=0x2a2028;
    // Sockel und Feuerraum
    bx(g,3.4,0.14,1.4,0x6e6880,0,0.07,0); bx(g,2.0,1.95,0.12,DU,0,1.1,-0.6,{out:0}); bx(g,1.9,0.05,1.1,0x3a3040,0,0.16,-0.05,{out:0});
    // Pfeiler aus versetzten Quadern
    [-1,1].forEach(k=>{ for(let i=0;i<4;i++) bx(g,i%2?0.56:0.66,0.42,i%2?1.06:1.14,i%2?S2:S1,k*(i%2?1.29:1.25),0.35+i*0.42,-0.08,{out:0.02}); bx(g,0.72,0.16,1.24,S3,k*1.24,1.88,-0.06,{out:0.02}); });
    // Bogen aus Keilsteinen über dem Feuer, dahinter dunkel
    bx(g,1.9,0.5,0.9,DU,0,1.76,-0.18,{out:0});
    for(let i=0;i<7;i++){ const w=(i-3)/3*0.98, m=i===3; bx(g,m?0.36:0.31,m?0.52:0.42,m?0.2:0.14,m?S3:i%2?S1:S2,Math.sin(w)*1.02,0.92+Math.cos(w)*0.82,0.4+(m?0.03:0),{r:[0,0,-w*0.72],out:0.02}); }
    [-1,1].forEach(k=>bx(g,0.46,0.34,0.13,S2,k*0.86,1.86,0.38,{out:0.02}));
    // Sims
    bx(g,3.3,0.12,1.3,S2,0,2.02,-0.04,{out:0.02}); bx(g,3.4,0.2,1.4,S3,0,2.19,0);
    // Schornstein an der Wand: Quaderlagen, nach oben schmaler, mit Kranz
    const r=new T.Group(); l.add(r);
    for(let i=0;i<6;i++){ const b=2.3-i*0.14; bx(r,b,0.44,0.56-i*0.01,i%2?S2:S1,0,2.5+i*0.44,-0.41,{out:0.02}); }
    bx(r,1.86,0.16,0.68,S3,0,5.02,-0.37,{out:0.02}); bx(r,1.6,0.2,0.56,S2,0,5.2,-0.41,{out:0.02});
    // Wappenschild auf dem Schornstein
    const wp=new T.Group(); wp.position.set(0,3.55,-0.1); r.add(wp); bx(wp,0.78,0.6,0.07,0xf2c14e,0,0.16,0); add(wp,new T.CylinderGeometry(0.39,0.39,0.07,3),0xf2c14e,0,-0.25,0,{r:[RX,0,0],s:[1,1,0.9]}); bx(wp,0.62,0.5,0.05,0x9c2a38,0,0.15,0.03,{out:0}); add(wp,new T.OctahedronGeometry(0.17),0xf2c14e,0,0.14,0.07,{s:[1,1.25,0.25],out:0});
    // Feuerböcke, Scheite, Glut
    [-0.62,0.62].forEach(x=>{ stick(g,[x,0.18,0.36],[x,0.62,0.36],0.035,0x3a3a46); sp(g,0.07,0xd9a84a,x,0.68,0.36,{out:0.02}); bx(g,0.05,0.05,0.8,0x3a3a46,x,0.3,-0.02,{out:0}); });
    [[-0.12,0.4,0.08],[0.14,0.4,-0.06],[0.02,0.6,0.16]].forEach(([z,y,w])=>cy(g,0.12,0.12,1.35,0x6a4128,0,y,z,{r:[w*0.3,w,RX]}));
    for(let i=0;i<8;i++) sp(g,0.07,i%2?0xff7a2a:0xffb040,-0.6+i*0.17,0.21,0.08*(i%3)-0.05,{out:0,cast:false,m:{emissive:0xff5a1a,emissiveIntensity:0.9}});
    [-0.4,0,0.4].forEach((x,n)=>flame(g,x,0.5,0.05,n===1?1.7:1.2));
    surf(U,2.3,-1.62,1.62,-0.1,0.66,99,'ablage').neu=1;
  })();
  drawers(unit('fussbank','Bettbank',...P.bank,3.0,1.2),{h:1.0,color:0x6a4128,front:0x8c5a32,topColor:0x9c2a38,rows:1,cols:2,top:'ablage'});
  motes(a,16,[0xffb040,0xff7a2a,0xffd86b],0.06,(p,first)=>{ const q=at(P.kamin,rnd(-0.5,0.5),rnd(0,0.5)); p.m.position.set(q.x,first?rnd(0.6,2.0):0.6,q.z); });
  buildBox(...P.box);
}
register(CH2,{build:buildTower, actor:'hermelin',
  items:'flakon*4,krone,diadem,gewand*3,pantoffel,stiefel*2,samtkissen,faecher,stickrahmen,fell,schatulle,kette,spiegel,kamm,leuchter*2,puppe,nachttopf,laute,gemaelde*3,m_gewandschrank,m_putztisch,m_wappenkommode,m_kleidertruhe,m_gewandstaender,m_schemel,m_waschtisch_k,m_standbord,m_lehnstuhl,m_kandelaber,m_wiege,m_harfe',
  hint:'Bettvorhänge, Kamin und Fenster kann man anklicken.', bg:'#2a2a5a,#191938,#0a0a1c',
  lamps:{m_kandelaber:[3.0,0xffb860,1.0]},
  light(){ hemi.intensity=0.5; hemi.color.set(0x9aa6e8); sun.intensity=0.34; sun.color.set(0xbcc8ff); },
  layouts:[
    {bett:[-4.55,0,'E'],bank:[-1.35,0,'E'],kamin:[0,-6.3,'S'],rug:[0.6,0.6],box:[2.6,3.6],torches:[[5,0,4.5],[8,-1.45,3.9],[10,0,3.6]]},  // Bett an der linken Wand, Kamin hinten
    {bett:[0,-4.4,'S'],bank:[0,-1.35,'S'],kamin:[-6.3,0,'E'],rug:[0.4,1.4],box:[2.8,3.4],torches:[[10,0,3.6],[4,1.3,3.9]]}],            // Bett an der Rückwand, Kamin an der linken Wand
  tints:[{0x9c2a38:0x2f4fa0,0x6a2a8a:0x24427a},{0x6a4128:0xa8784a,0x8c5a32:0xc8a070,0x9c2a38:0x2f6a3a,0x6a2a8a:0x1f5a4a}],
  glows(add_,a){ const k=at(a.P.kamin,0,1.3); add_(k.x,1.3,k.z,0xff8a3c,1.2+a.glow); for(const t of torches) if(t.wall.visible&&!S.night) add_(t.x,t.y,t.z,0xff9a4a,0.6); },
  update(dt,a){
    a.shoot=Math.max(0,a.shoot-dt*0.8); a.glow=Math.max(0,a.glow-dt*0.6);
    for(const p of a.motes){ p.m.position.y+=dt*p.v*0.7*(1+a.glow); p.m.position.x+=Math.sin(a.t*3+p.i)*dt*0.2; p.m.material.opacity=Math.max(0,0.9-(p.m.position.y-0.6)*0.55); if(p.m.position.y>2.2){ const q=at(a.P.kamin,rnd(-0.5,0.5),rnd(0,0.5)); p.m.position.set(q.x,0.6,q.z); } }
    crackle(a,dt,0.09);
    a.next-=dt; if(a.next<=0){ a.next=rnd(9,20); if(!quiet()){ tone('sine',420,390,0.3,0.08); tone('sine',390,340,0.55,0.08,0.42); } }
  },
  tap(k,a){
    if(k==='sterne'){ a.shoot=1; [1175,1568,2093].forEach((f,i)=>tone('sine',f,null,0.7,0.12,i*0.14)); }
    else if(k==='glut'){ const q=at(a.P.kamin,0,0.4); a.glow=1.4; sfx.fire(); puff(q.x,1.0,q.z,0.8); }
  }});

/* =========================================================
   2: Gewölbeküche
   ========================================================= */
function buildCellar(a){
  const P=a.P; room={}; a.next=1; a.hang=[]; a.swing=0;
  const W=polyShell({pts:[[-8,-6.5],[8,-6.5],[8,5],[-8,5]],h:4.4,tile:3.2,slab:0x35303a,wallBase:0x9a7a6a,trim:0x6a5048,skirt:0x6a5a5a,
    floor(g){ flagstones('#4a3c38','#9a8478','#86726a')(g); },
    wall(c){ c.fillStyle='#8a6a5a'; c.fillRect(0,0,32,64); for(let r=0;r<10;r++){ const off=(r%2)*4; for(let i=-1;i<4;i++){ c.fillStyle=['#a87a62','#9c6e58','#b48a70'][(r+i+3)%3]; c.fillRect(i*8+off+1,r*6+1,7,5); } } }});
  const [B,R,F,L]=W;
  // Gewölbebögen
  const arch=(w,u,r)=>{ const g=new T.Group(); g.position.set(u,0,0.12); w.f.add(g); add(g,new T.TorusGeometry(r,0.24,6,26,Math.PI),0xc0b0a0,0,4.4-r*0.62,0,{s:[1,0.62,1],cast:false}); [-r,r].forEach(x=>{ bx(g,0.48,4.4-r*0.62,0.34,0xb0a090,x,(4.4-r*0.62)/2,0,{cast:false}); bx(g,0.66,0.22,0.42,0xd0c0b0,x,4.4-r*0.62,0,{cast:false}); }); w.block(u-r-0.35,u-r+0.35,0,4.4); w.block(u+r-0.35,u+r+0.35,0,4.4); };
  P.arches.forEach(([u,r])=>arch(B,u,r)); arch(L,-2.6,2.3); arch(L,2.6,2.3); arch(R,-2.6,2.3); arch(R,2.6,2.3); arch(F,-4,2.6); arch(F,2,2.6);
  // Kellerluke mit Mondlicht
  const sky=nightSky(a);
  [-2.6,2.6].forEach(u=>{ slit(L,u,3.0,1.1,0.55,sky,0x6a5a5a); [-0.3,0.3].forEach(x=>bx(L.f,0.07,1.1,0.07,0x3a3a46,u+x,3.2,0.14,{out:0})); });
  P.torches.forEach(u=>wtorch(B,u,2.5)); wtorch(L,0,2.5);
  // Balken mit Würsten und Kräutern
  { const [b0,bn]=P.balken; bx(B.f,(bn-1)*0.82+0.76,0.24,0.24,0x5a3a20,b0+(bn-1)*0.41,4.05,0.55);
    for(let i=0;i<bn;i++){ const g=new T.Group(); g.position.set(b0+i*0.82,3.95,0.55); B.f.add(g); stick(g,[0,0,0],[0,-0.3,0],0.015,0x3a2416);
      if(i%3===0){ for(let k=0;k<7;k++) sp(g,0.1,k%2?0x6fa858:0x8fbf6a,Math.cos(k)*0.09,-0.4-k*0.09,Math.sin(k*2)*0.07,{s:[1,1.4,1],out:0.012}); }
      else if(i%3===1) [-0.09,0.09].forEach(x=>{ cy(g,0.07,0.07,0.55,0xa8503a,x,-0.6,0,{r:[0,0,x]}); sp(g,0.07,0xa8503a,x*1.3,-0.87,0); });
      else for(let k=0;k<4;k++) sp(g,0.11,0xf4ead8,(k%2?0.06:-0.06),-0.38-k*0.16,0,{out:0.012});
      a.hang.push(g); hot('wuerste',g); } }
  noRug();
  // Riesenkamin mit Spanferkel (Prachtstück)
  (()=>{
    const U=unit('kamin','Feuerstelle',...P.kamin,4.8,1.8), l=U.l;
    [-2.05,2.05].forEach(x=>bx(l,0.7,2.8,1.6,0xa8a2b4,x,1.4,0)); bx(l,4.8,0.5,1.8,0xc0bacc,0,3.05,0); bx(l,3.4,2.8,0.2,0x2a2028,0,1.4,-0.75,{out:0.02}); bx(l,3.4,0.14,1.6,0x55505e,0,0.07,0);
    for(let i=0;i<3;i++) bx(l,3.5-i*0.22,0.42,0.62-i*0.02,i%2?0x958fa4:0xa8a2b4,0,3.5+i*0.42,-0.58,{out:0.02}); bx(l,3.2,0.16,0.76,0xc0bacc,0,4.63,-0.51,{out:0.02});   // gemauerter Schornstein an der Wand, davor bleibt der Sims frei
    [-0.7,0.1,0.9].forEach((x,i)=>cy(l,0.14,0.14,1.3,0x6a4128,x,0.26,0,{r:[RX,0,(i-1)*0.5]}));
    const fire=[-0.8,-0.1,0.65,1.3].map(x=>flame(l,x,0.32,0.12,1.25));
    const pot=new T.Group(); pot.userData.act='feuer'; l.add(pot);
    stick(pot,[-1.2,2.8,0.1],[-1.2,2.1,0.1],0.04,0x3a3a46); sp(pot,0.52,0x3a3a46,-1.2,1.65,0.15,{s:[1,0.85,1]}); cy(pot,0.44,0.44,0.1,0x55586a,-1.2,2.05,0.15,{},20); cy(pot,0.38,0.38,0.03,0xa8c060,-1.2,2.11,0.15,{out:0},20);
    [-0.25,1.75].forEach(x=>{ stick(l,[x,0,0.55],[x,1.5,0.55],0.06,0x3a3a46); }); stick(l,[-0.4,1.5,0.55],[1.9,1.5,0.55],0.04,0x3a3a46);
    const pig=new T.Group(); pig.position.set(0.75,1.5,0.55); l.add(pig); pig.userData.act='feuer';
    sp(pig,0.36,0xc87a48,0,0,0,{s:[1.6,0.95,0.95]}); sp(pig,0.22,0xd08a54,0.65,0.02,0); cy(pig,0.09,0.11,0.14,0xe09a6a,0.88,0,0,{r:[0,0,RX]}); [-0.1,0.1].forEach(z=>cy(pig,0.001,0.08,0.18,0xa86038,0.66,0.24,z));
    [[-0.3,0.24],[0.3,0.24],[-0.3,-0.24],[0.3,-0.24]].forEach(([x,z])=>cy(pig,0.07,0.07,0.28,0xa86038,x,-0.3,z,{r:[z>0?0.5:-0.5,0,0]}));
    a.pig=pig;
    surf(U,3.31,-2.3,2.3,-0.22,0.84,99,'ablage').neu=1;
    room={boost:0,fire};
  })();
  drawers(unit('steinbank','Steinanrichte',...P.bank,4.2,1.3),{h:1.7,color:0x8a84a4,front:0xa8704a,topColor:0xc0bacc,rows:1,cols:3,top:'arbeit'});
  { const [fx,fz]=P.fass; cy(world,0.62,0.55,0.6,0x8c5a32,fx,0.3,fz,{},14); blocked.push({x0:fx-0.7,x1:fx+0.7,z0:fz-0.7,z1:fz+0.7}); }
  motes(a,10,[0xffffff],0.14,(p,first)=>{ const q=at(P.kamin,-1.2+rnd(-0.3,0.3),0.2+rnd(-0.2,0.2)); p.m.position.set(q.x,first?rnd(2.2,3.4):2.2,q.z); });
  buildBox(...P.box);
}
register(CH2+1,{build:buildCellar, actor:'gans',
  items:'vorrat*5,kessel*2,holzschale*4,holzteller*8,krug*2,brotlaib*2,kaeserad*2,obstkorb,wurst,braten,mehlsack,fass*2,kraeuterbund*2,moerser,honigtopf,zwiebelzopf,kohlkopf,rueben,eierkorb,fisch,pastete,kuerbis,m_hackklotz,m_fassregal,m_kuechentafel,m_brotregal,m_speiseschrank,m_mehltruhe,m_regentonne,m_holzstapel,m_krugbank,m_gewuerzbord',
  hint:'Der Kessel schürt das Feuer, die Würste lassen sich anstupsen.', bg:'#4a2f22,#2a1c16,#140d0a',
  light(night){ hemi.intensity=night?0.34:0.5; hemi.color.set(0xffd8b0); sun.intensity=night?0.2:0.36; sun.color.set(0xffc890); },
  layouts:[
    {kamin:[-4.6,-5.6,'S'],bank:[-7.3,0.4,'E'],fass:[-6.9,4.0],arches:[[0.6,2.1],[5.2,2.1]],torches:[-1.5,7.5],balken:[-2.3,13],box:[2.2,2.6]},  // Feuerstelle links hinten, Anrichte an der linken Wand
    {kamin:[3.6,-5.6,'S'],bank:[-7.3,0.4,'E'],fass:[6.9,4.0],arches:[[-5.4,2.1],[-1.0,2.1]],torches:[-3.2,7.5],balken:[-7.4,11],box:[-2.0,2.4]},  // Feuerstelle rechts hinten, Balken über der linken Seite
    {kamin:[-4.6,-5.6,'S'],bank:[2.6,-5.85,'S'],fass:[-6.9,-2.6],arches:[[6.6,1.2]],torches:[-1.5,7.5],balken:[-2.3,13],box:[0.0,2.0]}],  // Anrichte unter dem Balken an der Rückwand, Fass neben der Feuerstelle
  tints:[{0x8a84a4:0xb09a80,0xc0bacc:0xd8c8a8,0xa8704a:0x6a4128},{0x8a84a4:0x6e6880,0xc0bacc:0x8a84a4,0xa8704a:0x5a7a9a}],
  glows(add_,a){ const k=at(a.P.kamin,0,1.2); add_(k.x,1.6,k.z,0xff7a2a,1.6+Math.min(1,room.boost)); for(const t of torches) if(t.wall.visible&&!S.night) add_(t.x,t.y,t.z,0xff9a4a,0.7); },
  update(dt,a){
    a.pig.rotation.x+=dt*(0.9+Math.min(1,room.boost)*2.5);
    a.swing=Math.max(0,a.swing-dt); a.hang.forEach((g,i)=>{ g.rotation.z=Math.sin(a.t*(1.3+a.swing*3)+i*1.7)*(0.04+a.swing*0.16); });
    for(const p of a.motes){ p.m.position.y+=dt*0.5; p.m.material.opacity=Math.max(0,0.3-(p.m.position.y-2.2)*0.22); if(p.m.position.y>3.5) p.m.position.y=2.2; }
    crackle(a,dt,0.14);
    a.next-=dt; if(a.next<=0){ a.next=rnd(0.3,1.4); if(!quiet()){ if(Math.random()<0.7) noise(0.06,0.06,'lowpass',rnd(200,500)); else tone('sine',rnd(1100,1500),600,0.08,0.05); } }
  },
  tap(k,a){ if(k==='wuerste'){ a.swing=1.8; sfx.thud(); noise(0.25,0.15,'bandpass',600,0.1); } }});

/* =========================================================
   4: Schmiede im Burghof
   ========================================================= */
function buildYard(a){
  const P=a.P; room={}; a.pump=0; a.next=1; a.hiss=0;
  const W=polyShell({pts:[[-8,-6],[0.6,-6],[8,-6],[8,6],[-8,6]],h:4.8,hs:{1:0.8,2:0.8,3:0.8},tile:2.8,slab:0x5a4a38,wallBase:0x8a8292,trim:0x6e6878,skirt:0,
    floor(g){ flagstones('#4a4450','#8a828c','#7a727e')(g); },
    wall:stoneWall('#57505f','#8c848f','#7e7682')});
  const [B,low1,low2,low3,L]=W;
  // Wiese unter freiem Himmel
  { const tex=ctex(64,64,(g,w,h)=>{ g.fillStyle='#6aa84a'; g.fillRect(0,0,w,h); for(let i=0;i<90;i++){ g.fillStyle=['#7ab858','#5a9840','#86c060'][i%3]; g.fillRect((i*37)%w,(i*i*3+i*11)%h,2,3); } },3,5);
    const s=new T.Shape([[0.6,-6],[8,-6],[8,6],[1.6,6],[0.4,3.4],[1.8,0.4],[0.2,-2.8]].map(([x,z])=>new T.Vector2(x,-z)));
    const m=new T.Mesh(new T.ShapeGeometry(s),new T.MeshStandardMaterial({map:tex,roughness:1,polygonOffset:true,polygonOffsetFactor:-1})); tex.repeat.set(0.3,0.3); m.rotation.x=-RX; m.position.y=0.012; m.receiveShadow=true; world.add(m);
    for(let i=0;i<34;i++){ const x=2.0+((i*37)%58)*0.1, z=-5.6+((i*53)%112)*0.1; [-0.05,0,0.05].forEach((d,k)=>cy(world,0.001,0.035,0.22+k%2*0.1,0x58983c,x+d,0.11,z+d,{out:0,cast:false},5)); if(i%7===0) sp(world,0.08,i%2?0xfff3d6:0xf2a8c4,x,0.24,z,{out:0.012}); } }
  noRug();
  [low1,low2,low3].forEach(w=>{ for(let u=-w.len/2+0.4;u<w.len/2;u+=1.2) bx(w.f,0.2,0.75,0.2,0x8c5a32,u,1.15,-0.2); bx(w.f,w.len,0.12,0.14,0xa8704a,0,1.35,-0.2); });
  slit(L,-1.6,2.6,0.9,1.3,null,0x8a8298); slit(L,3.0,2.6,0.9,1.3,null,0x8a8298); wtorch(L,0.7,3.2); wtorch(B,3.2,3.2);
  // Vordach über der Esse
  { const g=new T.Group(); g.position.x=P.esse[0]+4.6; B.f.add(g); for(let i=0;i<8;i++) bx(g,0.82,0.12,1.9,i%2?0x8c5a32:0x7a4a28,-3.4+i*0.82,4.75,0.8,{r:[0.28,0,0]}); [-3.7,3.0].forEach(u=>stick(g,[u,3.4,0.05],[u,4.45,1.55],0.1,0x6a4128)); }
  // Baum im Hof
  { const t=new T.Group(); t.position.set(6.6,0,-4.6); world.add(t); hot('baum',t); a.tree=t; cy(t,0.28,0.42,2.6,0x6a4128,0,1.3,0,{},8); [[0,3.2,0,1.2],[0.7,2.8,0.2,0.8],[-0.6,2.9,-0.3,0.85],[0.1,4.0,0,0.8]].forEach(([x,y,z,r],i)=>sp(t,r,i%2?0x4a8a3a:0x5aa044,x,y,z)); blocked.push({x0:6.1,x1:7.1,z0:-5.1,z1:-4.1}); }
  // große Esse mit Blasebalg (Prachtstück)
  (()=>{
    const U=unit('kamin','Esse',...P.esse,4.6,2.0), l=U.l;
    bx(l,3.4,1.5,2.0,0x8a5a52,-0.6,0.75,0); bx(l,2.4,0.2,1.2,0x2a2028,-0.7,1.55,0); cy(l,0.6,1.35,1.9,0x8a5a52,-0.7,3.3,-0.45,{r:[0,Math.PI/4,0],s:[1,1,0.6]},4); cy(l,0.42,0.42,1.6,0x6a4a48,-0.7,4.9,-0.55,{r:[0,Math.PI/4,0]},4);
    [-0.4,0.4].forEach(x=>bx(l,0.3,1.0,0.3,0x6a4a48,-0.7+x*3.2,2.0,-0.75));
    a.fire=[-1.25,-0.75,-0.25].map(x=>flame(l,x,1.6,0.05,1.1));
    const b=new T.Group(); b.userData.tap='balg'; b.position.set(1.7,0,0.1); l.add(b);
    bx(b,1.1,0.8,0.9,0x6a4128,0,0.4,0); const top=new T.Group(); top.position.set(0,1.0,0); b.add(top); bx(b,1.0,0.14,1.2,0x8c5a32,0,0.86,0); sp(top,0.5,0x8a4a2a,0,0.14,0,{s:[1,0.5,1.15]}); bx(top,1.0,0.12,1.25,0xa8704a,0,0.42,0); stick(top,[0.1,0.46,0.3],[0.55,0.95,0.55],0.06,0x6a4128); cy(b,0.06,0.12,0.8,0x55586a,-0.75,1.0,0,{r:[0,0,RX]});
    a.bellows=top;
    surf(U,1.51,0.35,0.95,-0.8,0.85,99,'ablage');
  })();
  // Amboss
  (()=>{
    const A=unit('amboss','Amboss',...P.amboss,1.8,1.2), l=A.l, an=new T.Group(); an.userData.act='amboss'; l.add(an);
    cy(an,0.55,0.62,0.8,0x6a4128,0,0.4,0,{},10); bx(an,0.7,0.35,0.55,0x55586a,0,0.97,0); bx(an,1.5,0.3,0.65,0x55586a,0,1.28,0); cy(an,0.001,0.24,0.6,0x55586a,1.02,1.3,0,{r:[0,0,-RX]},8);
    const glow=bx(an,0.9,0.07,0.14,0xffa040,-0.1,1.47,0,{out:0.02,m:{emissive:0xff6a1c,emissiveIntensity:1}}); glow.visible=false;
    room={hits:0,made:0,glow,ham:0};
  })();
  // Wassertrog zum Ablöschen
  (()=>{
    const U=unit('trog','Wassertrog',...P.trog,2.0,1.0), l=U.l, g=new T.Group(); g.userData.tap='trog'; l.add(g);
    bx(g,2.0,0.7,1.0,0x8a8698,0,0.35,0); bx(g,1.7,0.04,0.72,0x5a9ac8,0,0.72,0,{out:0});
  })();
  motes(a,40,[0xffd23f,0xff7a2a,0xffe27a],0.06,(p,first)=>{ const q=at(P.esse,-0.8+rnd(-0.6,0.6),rnd(-0.3,0.4)); p.m.position.set(q.x,first?rnd(1.7,3.6):1.7,q.z); });
  a.flies=[]; for(let i=0;i<12;i++){ const m=new T.Mesh(new T.BoxGeometry(0.07,0.07,0.07),new T.MeshBasicMaterial({color:0xe8ff90})); world.add(m); a.flies.push({m,x:rnd(2,7),y:rnd(0.6,2.6),z:rnd(-4,5),p:i*1.7}); }
  buildBox(1.6,3.2);
}
register(CH2+3,{build:buildYard,
  items:'meisterhammer*4,zange*3,hufeisen*4,barren*5,schwert*3,schild*3,axt*2,eimer*2,kohle*2,helm*3,kettenhemd*2,kreuzschwerter,blasebalg,schleifstein,naegel*2,dolch,streitkolben,sporen,giesskelle,gussform,feile,armschiene,m_werkbank,m_waffenstaender,m_ruestspind,m_helmbaum,m_ruststange,m_schleifbank,m_kohlenkiste,m_eisenregal,m_heuballen,m_handkarren',
  hint:'Fünfmal auf den Amboss schmiedet ein Schwert. Blasebalg, Trog und Baum kann man anklicken.', bg:'#f0a060,#9a5a82,#2e2a5a',
  light(night){ if(!night){ hemi.intensity=0.6; hemi.color.set(0xffd0b8); sun.intensity=0.62; sun.color.set(0xffa870); } },
  layouts:[
    {esse:[-4.6,-5.0,'S'],amboss:[-2.6,-1.6,'S'],trog:[-0.6,-5.3,'S']},   // Trog neben der Esse, Amboss davor
    {esse:[-3.4,-5.0,'S'],amboss:[-4.4,-1.4,'S'],trog:[-7.5,-2.6,'E']},   // Esse weiter rechts, Trog an der linken Wand
    {esse:[-4.6,-5.0,'S'],amboss:[-0.4,-2.2,'W'],trog:[-7.5,-1.0,'E']}],  // Amboss am Rand zum Hof, Trog an der linken Wand
  tints:[{0x8a5a52:0x6e6878,0x6a4a48:0x55505e,0x8a8698:0x6e6880,0x6a4128:0x4a3022},{0x8a5a52:0xb8784a,0x6a4a48:0x8a5a3a,0x8a8698:0xa8704a,0x6a4128:0x8c6238}],
  glows(add_,a){ const q=at(a.P.esse,-0.8,0.8); add_(q.x,2.0,q.z,0xff6a1c,1.2+a.pump*1.2); },
  update(dt,a){
    a.pump=Math.max(0,a.pump-dt*0.7); const k=a.pump>0?Math.abs(Math.sin(a.t*7)):0;
    a.bellows.position.y=1.0-k*0.2; for(const f of a.fire) f.scale.multiplyScalar(1+a.pump*(0.3+k*0.4));
    a.tree.children.forEach((m,i)=>{ if(i) m.position.x+=Math.sin(a.t*1.3+i)*dt*0.02; });
    for(const p of a.motes){ p.m.visible=p.i<14||a.pump>0; p.m.position.y+=dt*p.v*(1+a.pump*1.6); p.m.position.x+=Math.sin(a.t*4+p.i)*dt*0.4; p.m.material.opacity=Math.max(0,1-(p.m.position.y-1.7)*0.35); if(p.m.position.y>4.4){ const q=at(a.P.esse,-0.8+rnd(-0.6,0.6),rnd(-0.3,0.4)); p.m.position.set(q.x,1.7,q.z); } }
    for(const f of a.flies){ f.m.position.set(f.x+Math.sin(a.t*0.6+f.p)*0.8,f.y+Math.sin(a.t*1.3+f.p*2)*0.35,f.z+Math.cos(a.t*0.5+f.p)*0.8); f.m.visible=Math.sin(a.t*2.2+f.p*3)>-0.3; }
    crackle(a,dt,0.08);
    a.next-=dt; if(a.next<=0){ a.next=rnd(0.4,1.6); if(!quiet()){ const f=[1568,1760,2093][Math.floor(rnd(0,3))]; tone('sine',f,null,0.6,0.01); } }
  },
  tap(k,a){
    if(k==='balg'){ a.pump=1.5; noise(0.5,0.4,'lowpass',600); noise(0.5,0.4,'lowpass',600,0.6); sfx.fire(); }
    else if(k==='trog'){ noise(1.1,0.35,'highpass',3500); noise(0.3,0.3,'lowpass',900); puff(a.P.trog[0],1.0,a.P.trog[1],1.4); }
    else if(k==='baum'){ noise(0.6,0.2,'bandpass',3000); [2400,2900,2600].forEach((f,i)=>tone('sine',f,f*1.25,0.1,0.07,0.3+i*0.13)); }
  }});

/* =========================================================
   5: Zauberturm
   ========================================================= */
function buildSpire(a){
  const P=a.P; room={}; a.spin=0; a.next=3; a.float=[];
  const W=polyShell({pts:round(16,7.6),h:5.6,tile:2.6,slab:0x241f48,wallBase:0x2f3060,trim:0xd9a84a,skirt:0xd9a84a,
    floor(g){ g.fillStyle='#46425a'; g.fillRect(0,0,64,64); g.fillStyle='#4e4a66'; [[0,0],[32,32]].forEach(([x,y])=>g.fillRect(x,y,32,32)); g.fillStyle='#35324a'; g.fillRect(0,0,64,1); g.fillRect(0,32,64,1); g.fillRect(0,0,1,64); g.fillRect(32,0,1,64); },
    wall(c){ c.fillStyle='#2f3060'; c.fillRect(0,0,32,64); for(let r=0;r<5;r++){ const y=6+r*11; c.fillStyle='#8c5a32'; c.fillRect(0,y+9,32,2); for(let x=1,i=0;x<31;x+=3,i++){ c.fillStyle=['#8a3a4a','#3a5a9a','#3a7a5a','#b08a3a','#6a4a8a'][(i+r*2)%5]; c.fillRect(x,y+((i*r)%3),2,9-((i*r)%3)); } } }});
  // Sternenkuppel als Fensterkranz
  const dome=liveCanvas(48,32,(g,w,h,s)=>{ g.fillStyle='#10143a'; g.fillRect(0,0,w,h); g.fillStyle='#fff6d8'; for(let i=0;i<22;i++) if(Math.sin(s*1.8+i*2.7)>-0.5) g.fillRect((i*29)%w,(i*i*3+i*7)%h,i%6?1:2,i%6?1:2); g.strokeStyle='rgba(140,170,255,.55)'; g.lineWidth=1; g.beginPath(); g.moveTo(8,22); g.lineTo(18,10); g.lineTo(30,16); g.lineTo(40,6); g.stroke(); });
  W.forEach(w=>{ if(!w) return; const p=new T.Mesh(new T.PlaneGeometry(w.len-0.35,1.25),new T.MeshBasicMaterial({map:dome.t})); p.position.set(0,6.45,0.02); w.f.add(p); hot('kuppel',p);
    bx(w.f,0.18,1.5,0.2,0xd9a84a,-w.len/2,6.4,0,{cast:false,out:0.02}); add(w.f,new T.TorusGeometry(w.len/2-0.1,0.09,6,16,Math.PI),0xd9a84a,0,7.05,0,{s:[1,0.42,1],cast:false,out:0.02}); bx(w.f,w.len,0.18,0.28,0xd9a84a,0,5.7,0.05,{cast:false,out:0.02}); });
  // Sternkarte im Boden
  { const tex=ctex(128,128,(g,w,h)=>{ g.fillStyle='#1f2a5a'; g.beginPath(); g.arc(64,64,63,0,TAU); g.fill(); g.strokeStyle='#d9a84a'; g.lineWidth=2; [62,50,30].forEach(r=>{ g.beginPath(); g.arc(64,64,r,0,TAU); g.stroke(); }); for(let i=0;i<12;i++){ const q=i/12*TAU; g.beginPath(); g.moveTo(64+Math.cos(q)*50,64+Math.sin(q)*50); g.lineTo(64+Math.cos(q)*62,64+Math.sin(q)*62); g.stroke(); } g.fillStyle='#fff0b0'; for(let i=0;i<44;i++){ const q=i*2.4, r=(i*13)%46+4; g.fillRect(64+Math.cos(q)*r,64+Math.sin(q)*r,2,2); } });
    const m=new T.Mesh(new T.CircleGeometry(4.3,48),new T.MeshStandardMaterial({map:tex,roughness:0.9,polygonOffset:true,polygonOffsetFactor:-1})); m.rotation.x=-RX; m.position.set(0,0.012,-0.4); m.receiveShadow=true; world.add(m); noRug(); }
  // Sternenmodell (Prachtstück)
  (()=>{
    const U=unit('orrery','Sternenmodell',0,-0.6,'S',2.8,2.8), l=U.l, g=new T.Group(); g.userData.tap='orrery'; l.add(g);
    cy(g,1.25,1.4,0.35,0x6a4128,0,0.18,0,{},12); cy(g,0.95,1.05,0.4,0x8c5a32,0,0.55,0,{},12); add(g,new T.TorusGeometry(1.0,0.05,6,28),0xd9a84a,0,0.76,0,{r:[RX,0,0],out:0}); cy(g,0.08,0.12,1.9,0xd9a84a,0,1.7,0);
    a.sun=sp(g,0.42,0xffd23f,0,2.85,0,glowM(0xffa628,0.9));
    a.planets=[[0.8,2.85,0.13,0xc0713a,1.5],[1.15,2.5,0.18,0x4da6ff,1.0],[1.45,2.15,0.15,0xe0526a,0.7],[1.75,1.75,0.24,0xc8a86a,0.45]].map(([r,y,s,c,v],i)=>{ const q=new T.Group(); q.position.y=y; g.add(q); cy(q,0.022,0.022,r,0xd9a84a,r/2,0,0,{r:[0,0,RX],out:0}); sp(q,s,c,r,0,0); if(i===3) add(q,new T.TorusGeometry(s*1.6,0.025,5,20),0xf2e2b8,r,0,0,{r:[1.2,0,0],out:0}); q.rotation.y=i*1.9; return {q,v}; });
    add(g,new T.TorusGeometry(1.5,0.035,6,40),0xd9a84a,0,2.4,0,{r:[1.2,0,0.3],out:0});
    surf(U,0.78,-0.9,0.9,0.55,0.98,99,'ablage');
  })();
  // Geheimfach: sieht aus wie ein volles Regal
  (()=>{
    const c=cabinet(unit('geheim','Geheimfach',...P.geheim,3.0,1.1),{y1:4.8,color:0x6a4128,inner:0x3a2a5a,door:0x8c5a32,shelves:[0.14,1.6],tag:'regal'});
    c.pivots.forEach(p=>{ const k=p.dir<0?1:-1; [0.0,1.45,-1.45].forEach(y=>{ for(let i=0;i<5;i++) bx(p.g,0.17,0.85+(i%3)*0.12,0.06,BOOKS[(i+Math.round(y+2))%5],k*(0.25+i*0.24),y,0.09,{out:0.02,cast:false}); }); });
    c.locked=true; room.secretCont=c;
  })();
  bookcase(unit('regal2','Bücherwand',...P.regal,2.8,0.95),[0.5,1.9],0x8c5a32,0x6a4128,'regal');
  // Sockel für die Kristallkugel
  (()=>{
    const S_=unit('sockel','Sockel',...P.sockel,'S',1.3,1.3), p=S_.l;
    bx(p,1.3,0.2,1.3,0x9a96a8,0,0.1,0); cy(p,0.3,0.45,1.1,0xd8d0c4,0,0.75,0); cy(p,0.55,0.5,0.2,0x6a3a8a,0,1.4,0); add(p,new T.TorusGeometry(0.5,0.04,6,24),0xf2c14e,0,1.51,0,{r:[RX,0,0],out:0});
    surf(S_,1.52,-0.3,0.3,-0.3,0.3,99,'sockel');
  })();
  // fünf Kerzenständer
  const candles=[[-3.0,-4.6],[3.0,-4.6],[-5.0,3.2],[5.4,-1.6],[1.0,5.0]].map(([x,z],i)=>{
    const U=unit('kerze'+i,'Kerzenständer',x,z,'S',0.6,0.6), g=new T.Group(); g.userData.act='kerze'; g.userData.i=i; U.l.add(g);
    cy(g,0.28,0.34,0.1,0x55586a,0,0.05,0); cy(g,0.05,0.05,2.0,0x55586a,0,1.05,0); cy(g,0.2,0.12,0.12,0x55586a,0,2.1,0); cy(g,0.09,0.09,0.4,0xfff3d6,0,2.35,0);
    const fl=flame(g,0,2.56,0,0.75); fl.visible=false; return {x,z,fl,lit:false};
  });
  room.candles=candles; room.secret=false;
  // schwebende Kerzen
  [[-5.6,4.6,-2.6],[-4.2,5.2,-4.6],[-2.2,4.4,-6.0],[2.4,5.0,-5.8],[4.6,4.5,-4.2],[-6.2,5.1,1.4],[6.0,4.8,-2.0]].forEach(([x,y,z],i)=>{ const g=new T.Group(); g.position.set(x,y,z); world.add(g); cy(g,0.08,0.08,0.34,0xfff3d6,0,0,0,{out:0.02,cast:false}); flame(g,0,0.17,0,0.5); a.float.push({g,y,p:i*1.3}); });
  buildBox(-2.6,3.6);
}
register(CH2+4,{build:buildSpire,
  items:'foliant*5,rolle*5,tintenfass*2,sanduhr*2,kristall,schaedel*2,trank*5,astrolab,fernrohr*2,lupe,karte*3,zauberstab,federkiel,zauberhut,froschglas,mondglobus,eule,alraune,phiolen,kerzenbund,drachenei,runenstein,amulett,m_folianten,m_rollenregal,m_lesepult,m_alchemietisch,m_kartenschrank,m_trankschrank,m_ohrensessel,m_runentruhe,m_buecherleiter',
  hint:'Zünde die Kerzen an und fang die Zauberbücher. Die Kristallkugel sucht ihren Sockel …', bg:'#2a2a62,#171740,#08081c',
  layouts:[
    {geheim:[0,-7.0,'S'],regal:[-7.06,0,'E'],sockel:[5.7,1.4]},   // Geheimfach hinten, Bücherwand links
    {geheim:[-7.0,0,'E'],regal:[0,-7.06,'S'],sockel:[4.8,3.8]}],  // Geheimfach links, Bücherwand hinten
  tints:[{0x6a4128:0x2a2634,0x8c5a32:0x3a3446,0x6a3a8a:0x24427a},{0x6a4128:0xb8b0a4,0x8c5a32:0xd8d0c4,0x6a3a8a:0x2f7a52}],
  glows(add_,a){ add_(0,3.0,-0.6,0xffc050,0.7+Math.min(1,a.spin)*0.6); },
  update(dt,a){
    a.spin=Math.max(0,a.spin-dt*0.4);
    for(const p of a.planets) p.q.rotation.y+=dt*p.v*(0.35+a.spin*2.2);
    a.sun.material.emissiveIntensity=0.8+0.2*Math.sin(a.t*2)+a.spin*0.3;
    for(const f of a.float){ f.g.position.y=f.y+Math.sin(a.t*1.1+f.p)*0.22; }
    a.next-=dt; if(a.next<=0){ a.next=rnd(2,6); if(!quiet()){ const f=[784,988,1175,1319,1568][Math.floor(rnd(0,5))]; tone('sine',f,f*1.005,1.6,0.04); tone('sine',f*1.5,null,1.2,0.02,0.25); } }
  },
  tap(k,a){
    if(k==='orrery'){ a.spin=2.5; sfx.magic(); }
    else if(k==='kuppel'){ [1047,1319,1568,2093].forEach((f,i)=>tone('sine',f,null,0.6,0.1,i*0.1)); }
  }});

/* =========================================================
   Eigene Burg-Tiere: Hermelin im Königsgemach (klettert wie eine Katze),
   Gans in der Burgküche (rempelt wie ein Hund an Möbel)
   ========================================================= */
function makeErmine(){
  const g=new T.Group(), inner=new T.Group(); g.add(inner);
  const body=new T.Group(); body.position.y=0.44; inner.add(body);
  const fur=0xfaf8f4, belly=0xfff6e8, dark=0x2a1f3d;
  sp(body,0.2,fur,0,-0.14,0,{s:[0.8,0.75,2.1]}); sp(body,0.15,belly,0,-0.2,0.12,{s:[0.8,0.6,1.6],out:0});
  const head=new T.Group(); head.position.set(0,-0.06,0.42); body.add(head);
  sp(head,0.15,fur,0,0,0,{s:[0.95,0.9,1.15]}); sp(head,0.03,0xff9ab0,0,-0.02,0.17,{out:0.01});
  [-0.065,0.065].forEach(x=>{ sp(head,0.03,dark,x,0.04,0.12,{out:0.01}); sp(head,0.055,fur,x*1.6,0.12,-0.02,{s:[1,1,0.5]}); sp(head,0.03,0xffd0d8,x*1.6,0.12,0.0,{s:[1,1,0.4],out:0}); });
  const tail=new T.Group(); tail.position.set(0,-0.1,-0.4); body.add(tail);
  stick(tail,[0,0,0],[0,0.12,-0.36],0.06,fur); sp(tail,0.08,dark,0,0.15,-0.42,{s:[1,1,1.5]});
  const legs_=[]; [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([x,z])=>{ const l=new T.Group(); l.position.set(x*0.1,-0.2,z*0.24); body.add(l); cy(l,0.05,0.055,0.24,fur,0,-0.1,0,{out:0.02}); sp(l,0.06,fur,0,-0.22,0.03,{s:[1,0.6,1.4]}); legs_.push(l); });
  return {g,inner,body,head,tail,legs:legs_};
}
function makeGoose(){
  const g=new T.Group(), inner=new T.Group(); g.add(inner);
  const body=new T.Group(); body.position.y=0.48; inner.add(body);
  const white=0xf4f2ee, grey=0xc8c4c0, orange=0xf29a3a;
  sp(body,0.3,white,0,0.02,0,{s:[0.95,0.85,1.35]}); [-1,1].forEach(k=>sp(body,0.2,grey,k*0.2,0.06,-0.05,{s:[0.35,0.7,1.3],out:0.015}));
  const head=new T.Group(); head.position.set(0,0.16,0.3); body.add(head);
  stick(head,[0,0,0],[0,0.48,0.08],0.085,white); sp(head,0.13,white,0,0.55,0.12,{s:[0.9,0.95,1.15]});
  cy(head,0.03,0.06,0.2,orange,0,0.52,0.3,{r:[RX,0,0]}); [-0.065,0.065].forEach(x=>sp(head,0.026,0x2a1f3d,x,0.6,0.2,{out:0.01}));
  const tail=new T.Group(); tail.position.set(0,0.12,-0.38); body.add(tail); cy(tail,0.001,0.14,0.26,white,0,0.06,-0.04,{r:[-RX-0.6,0,0]});
  const legs_=[];
  [[-0.12,0.04],[0.12,-0.04],[0.12,0.04],[-0.12,-0.04]].forEach(([x,z],i)=>{ const l=new T.Group(); l.position.set(x,-0.2,z); body.add(l); if(i<2){ cy(l,0.03,0.03,0.28,orange,0,-0.14,0,{out:0.015}); bx(l,0.16,0.03,0.18,orange,0,-0.27,0.06,{out:0.015}); } legs_.push(l); });
  return {g,inner,body,head,tail,legs:legs_};
}
Object.assign(sfx,{
  hermelin(){ tone('sine',1700,2300,0.07,0.12); tone('sine',1900,2500,0.07,0.1,0.1); },
  gans(){ tone('sawtooth',420,370,0.16,0.1); tone('sawtooth',400,350,0.22,0.1,0.2); }
});
// Hermelin spielt die Katze, die Gans den Hund – mit eigener Stimme, eigenem Ruf und eigenem Aussehen
const SPECIES={hermelin:{base:'cat',make:makeErmine,name:'Hermelin',rad:0.26,drain:1.0,call:'Fiep!',snd:'meow'},
               gans:{base:'dog',make:makeGoose,name:'Gans',rad:0.36,drain:1.1,call:'Schnatter!',snd:'bark'}};
window.HSM_TIERART=(kind,d)=>{ SPECIES[kind]=d; };   // neue Räume melden ihr Tier hier an
const CALLS={'Miau!':1,'Wuff!':1};
let speaking=null;
const _popupAt=popupAt;
popupAt=function(p,text,cls){ return _popupAt(p,speaking&&CALLS[text]?SPECIES[speaking].call:text,cls); };
const asSpecies=(a,fn)=>{ const sp_=a&&a.species&&SPECIES[a.species]; if(!sp_) return fn(); const k=sp_.snd, keep=sfx[k], was=speaking; sfx[k]=sfx[a.species]; speaking=a.species; try{ return fn(); } finally{ sfx[k]=keep; speaking=was; } };
const _spawnActor=spawnActor;
spawnActor=function(kind){
  const sp_=SPECIES[kind]; if(!sp_){ _spawnActor(kind); return; }
  _spawnActor(sp_.base); const a=actors[actors.length-1]; scene.remove(a.g);
  Object.assign(a,sp_.make(),{species:kind,name:sp_.name,rad:sp_.rad,drain:sp_.drain,ruhe:sp_.ruhe});
  a.g.userData.actor=a; placeActor(a); scene.add(a.g);
};
for(const fn of ['updatePet','petActor','liftActor','dogHit']){ const old=window[fn]; window[fn]=function(a,...r){ return asSpecies(a,()=>old(a,...r)); }; }
{ const old=updatePet; updatePet=function(a,dt){ old(a,dt); const s=a.species&&SPECIES[a.species]; if(s&&s.nach) s.nach(a,dt); }; }   // eigene Bewegung je Tierart
KIT.start();
})();
