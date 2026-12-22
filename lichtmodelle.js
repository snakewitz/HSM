'use strict';
/* =========================================================
   Lichter zum Selbstaufstellen: die Modelle (je Raum 7 eigene).
   L(Raum, Schlüssel, Name, Halterung, Eigenschaften, Bauplan)
   Halterung: t = Tisch/Boden, b = nur Boden, w = Wand, d = hängend
   Eigenschaften: r/h Größe, c Lichtfarbe, i Stärke, R Reichweite,
     pat Muster an Wand und Boden, fx Flackern ab Werk, beam 1 Strahl nach unten / 2 nach oben,
     v Gehäusefarben [Haupt, Detail] (F wechselt)
   Bauplan (g, c, h): feste Teile mit bx/cy/sp/stick, leuchtende mit h.*, h.src = Lichtpunkt, h.an = Bewegung
   Das Verhalten steht in lichter.js.
   ========================================================= */
window.HSM_LICHTMODELLE=(()=>{
const RX=Math.PI/2, list=[];
const L=(lv,key,name,mount,o,draw)=>list.push(Object.assign({lv,key:'li_'+key,name,mount,draw},o));
const tor=(g,R,t,c,x,y,z,o)=>add(g,new T.TorusGeometry(R,t,7,22),c,x,y,z,Object.assign({r:[RX,0,0],out:0.02},o||{}));
const lathe=(pts,seg)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),seg||16);
const MET={m:{metalness:0.18,roughness:0.38}};
// Kerze mit lebendiger Flamme
function kerze(g,h,x,y,z,hh,wax){
  cy(g,0.05,0.055,hh,wax||0xf6ead0,x,y+hh/2,z,{out:0.015},8);
  const f=h.cone(0.045,0.15,x,y+hh+0.085,z,{k:0.7}); h.flame(f); h.src(x,y+hh+0.1,z,0.42);
}
const kette=(g,a,b,n,c)=>{ for(let i=0;i<n;i++){ const k=(i+0.5)/n; add(g,new T.TorusGeometry(0.035,0.011,4,8),c,a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k,{r:[0,i%2?RX:0,0],out:0,cast:false}); } };

/* ================= 0 Dachzimmer: Träume und Sterne ================= */
L(0,'mond','Mondlampe','t',{r:0.32,h:0.85,c:0xffe9b8,i:1,R:4.6,v:[[0x9a6a42,0xf2c14e],[0x8a74c4,0xf4e6ff],[0xf4ece0,0xe89ab0]]},(g,c,h)=>{
  cy(g,0.24,0.28,0.07,c[0],0,0.035,0,{},16); [0,2.1,4.2].forEach(a=>stick(g,[Math.cos(a)*0.2,0.06,Math.sin(a)*0.2],[Math.cos(a)*0.13,0.24,Math.sin(a)*0.13],0.022,c[1]));
  h.sp(0.31,0,0.5,0,{k:0.5}); [[0.15,0.62,0.2,0.07],[-0.12,0.45,0.265,0.09],[0.1,0.36,0.24,0.05],[0.27,0.48,0.08,0.06],[-0.24,0.62,0.1,0.05]].forEach(q=>h.sp(q[3],q[0],q[1],q[2],{k:0,dim:0.8,s:[1,1,0.35]}));
  h.src(0,0.5,0,1.15);
});
L(0,'sternwurf','Sternenprojektor','t',{r:0.3,h:0.5,c:0x9ab4ff,i:0.8,R:7.5,pat:1,v:[[0x3a3560,0xffd86b],[0xf4ece0,0x9a82d0],[0x6cc4a8,0xfff6d8]]},(g,c,h)=>{
  cy(g,0.26,0.3,0.12,c[0],0,0.06,0,{},18); tor(g,0.27,0.02,c[1],0,0.13,0);
  const k=new T.Group(); k.position.y=0.14; g.add(k); add(k,new T.SphereGeometry(0.25,16,8,0,TAU,0,RX),c[0],0,0,0,{out:0.03});
  for(let i=0;i<14;i++){ const a=i*2.4, q=0.25+(i%4)*0.32, s=Math.sin(q)*0.255; h.on(k).oct(i%3?0.025:0.04,Math.cos(a)*s,Math.cos(q)*0.255,Math.sin(a)*s,{k:0.6}); }
  h.src(0,0.42,0,0.9); h.an(t=>{ k.rotation.y=t*0.25; });
});
L(0,'wolke','Regenwolke','d',{r:0.6,h:1.25,c:0xdfe6ff,i:0.95,R:5,v:[[0xf4f4ff,0xffd86b],[0xffe0ea,0xb8a0ee],[0xd8ecff,0xff9ab0]]},(g,c,h)=>{
  [[0,1.0,0,0.3],[0.3,0.95,0.03,0.22],[-0.3,0.94,0,0.24],[0.12,1.12,-0.05,0.2],[-0.14,1.1,0.06,0.2]].forEach(q=>h.sp(q[3],q[0],q[1],q[2],{k:0.75,s:[1,0.8,0.85]}));
  const D=[]; [-0.36,-0.18,0,0.18,0.36].forEach((x,i)=>{ const l=0.28+((i*7)%4)*0.11, q=new T.Group(); q.position.set(x,0.8,((i%2)-0.5)*0.12); g.add(q); stick(q,[0,0,0],[0,-l,0],0.006,c[1]); (i%2?h.on(q).oct(0.06,0,-l-0.04,0,{k:0.4,c:c[1]}):h.on(q).cone(0.05,0.13,0,-l-0.03,0,{k:0.3,c:0x9ac4ff})); D.push(q); });
  h.src(0,1.0,0,1.5); h.top(1.28); h.an(t=>D.forEach((q,i)=>{ q.rotation.z=Math.sin(t*1.1+i)*0.07; }));
});
L(0,'papierstern','Papierstern','d',{r:0.5,h:1.05,c:0xffc878,i:1,R:5.2,pat:5,v:[[0xfff0d8,0xd86a8a],[0xe6d8ff,0x8a74c4],[0xffd8c0,0xf2c14e]]},(g,c,h)=>{
  const s=new T.Group(); s.position.y=0.52; g.add(s); h.on(s).sp(0.18,0,0,0,{k:0.8});
  [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[0.6,0.6,0.55],[-0.6,0.6,0.55],[0.6,-0.6,0.55],[-0.6,-0.6,0.55],[0.6,0.6,-0.55],[-0.6,0.6,-0.55],[0.6,-0.6,-0.55],[-0.6,-0.6,-0.55]].forEach((d,i)=>{
    const v=new T.Vector3(...d).normalize(), m=h.on(s).cone(0.11,i<6?0.38:0.28,v.x*0.29,v.y*0.29,v.z*0.29,{k:i%2?0.25:0.5,seg:4,dim:i%2?0.82:1}); m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v); });
  h.src(0,0.52,0,1.3); h.top(1.02); h.an(t=>{ s.rotation.y=Math.sin(t*0.35)*0.5; });
});
L(0,'schaf','Schäfchen-Nachtlicht','t',{r:0.32,h:0.62,c:0xfff2dc,i:0.7,R:3.6,fx:2,v:[[0x4a3a4a,0xffb8c8],[0x8a6a4a,0x9ad0ff],[0x6a5a8a,0xffd86b]]},(g,c,h)=>{
  [[-0.12,0.12],[0.12,0.12],[-0.12,-0.12],[0.12,-0.12]].forEach(p=>cy(g,0.035,0.04,0.16,c[0],p[0],0.08,p[1],{out:0.02},6));
  [[0,0.3,0,0.2],[0.13,0.34,0.05,0.12],[-0.13,0.33,0.05,0.12],[0,0.42,-0.05,0.14],[0.08,0.3,-0.17,0.12],[-0.09,0.31,-0.17,0.12],[0,0.24,0.12,0.13]].forEach(q=>h.sp(q[3],q[0],q[1],q[2],{k:0.8}));
  sp(g,0.11,c[0],0,0.4,0.25,{s:[0.85,1,0.9]}); [-1,1].forEach(k=>{ sp(g,0.05,c[0],k*0.12,0.42,0.22,{s:[1.4,0.5,0.7],out:0.02}); bx(g,0.045,0.008,0.01,0xfff6e8,k*0.045,0.41,0.348,{out:0}); });
  h.sp(0.08,0,0.51,0.2,{k:0.8}); stick(g,[-0.08,0.31,0.27],[0.08,0.31,0.27],0.018,c[1]); sp(g,0.032,0xf2c14e,0,0.275,0.3,{out:0.01});
  h.src(0,0.33,0,1);
});
L(0,'fotokette','Foto-Lichterkette','w',{r:0.8,h:0.95,c:0xffcf80,i:0.7,R:3.6,v:[[0xf4ece0,0x8c6238],[0xffd8e4,0x6a4a8a],[0xd8f0e8,0x4a6a8a]]},(g,c,h)=>{
  const Y=x=>0.72-0.22*(1-(x/0.95)*(x/0.95)); for(let i=0;i<12;i++){ const a=-0.95+i*0.158, b=a+0.158; stick(g,[a,Y(a),0.05],[b,Y(b),0.05],0.008,c[1]); }
  for(let i=0;i<9;i++){ const x=-0.86+i*0.215; h.sp(0.045,x,Y(x)-0.03,0.07,{k:0.6}); if(i%2===0) h.src(x,Y(x)-0.03,0.09,0.42); }
  const F=[]; [[-0.65,0x9ad0ff,0x6cc46a],[-0.215,0xffc0a0,0xd8604a],[0.215,0x8a74c4,0xffd86b],[0.65,0xb8e8d0,0x4a8ac0]].forEach((q,i)=>{ const p=new T.Group(); p.position.set(q[0],Y(q[0]),0.05); g.add(p);
    bx(p,0.045,0.09,0.03,0xc99a63,0,-0.02,0,{out:0.01}); bx(p,0.24,0.3,0.015,c[0],0,-0.19,0,{out:0.015}); bx(p,0.19,0.19,0.018,q[1],0,-0.165,0,{out:0}); bx(p,0.19,0.07,0.02,q[2],0,-0.225,0,{out:0}); F.push(p); });
  h.an(t=>F.forEach((p,i)=>{ p.rotation.z=Math.sin(t*0.9+i*1.7)*0.05; }));
});
L(0,'buchlampe','Bücherturm-Stehlampe','b',{r:0.45,h:2.35,c:0xffd096,i:1.25,R:6,beam:1,v:[[0xe8a0b8,0x7a62b8],[0x8ac8b0,0xd87a4a],[0xf2dca0,0x4a7ab0]]},(g,c,h)=>{
  let y=0; [[0.72,0.13,0.54,c[1],0.1],[0.66,0.1,0.5,0xf0a080,-0.18],[0.7,0.14,0.5,0x6ca8e0,0.22],[0.58,0.11,0.46,c[0],-0.08],[0.52,0.1,0.4,0xf2cf4e,0.3]].forEach(b=>{ const q=new T.Group(); q.position.y=y; q.rotation.y=b[4]; g.add(q); bx(q,b[0],b[1]-0.015,b[2],b[3],0,b[1]/2,0,{out:0.025}); bx(q,b[0]-0.05,b[1]-0.06,b[2]+0.005,0xfff6e4,0.03,b[1]/2,0.005,{out:0}); y+=b[1]; });
  stick(g,[0,y,0],[0,1.95,0],0.03,0x8c6238); const s=new T.Group(); s.position.set(0,2.0,0); s.rotation.z=0.1; g.add(s);
  add(s,new T.CylinderGeometry(0.24,0.42,0.46,16,1,true),c[0],0,0.05,0,{out:0.02,m:{side:T.DoubleSide}}); h.on(s).cy(0.235,0.41,0.4,0,0.05,0,{k:0.35,a:0.5,open:true}); tor(s,0.42,0.02,c[1],0,-0.18,0); h.on(s).sp(0.1,0,-0.02,0,{k:0.9});
  stick(g,[0.2,1.85,0.12],[0.2,1.55,0.12],0.006,0xeeeeee); sp(g,0.03,c[1],0.2,1.53,0.12,{out:0.01}); h.src(0,1.96,0,1.5);
});

/* ================= 1 Retro-Diner: Neon und Chrom ================= */
L(1,'neonpfeil','Neon-Pfeil','w',{r:0.7,h:1.05,c:0xff4a6a,i:0.95,R:4.6,v:[[0x2a3a4a,0xffe27a],[0x7a1a2a,0x9af0ff],[0x1a5a58,0xffb8d8]]},(g,c,h)=>{
  bx(g,1.2,0.42,0.1,c[0],-0.08,0.62,0.05); add(g,new T.CylinderGeometry(0.42,0.42,0.1,3),c[0],0.62,0.62,0.05,{r:[RX,0,0],s:[1,1,1]});
  [0.45,0.79].forEach(y=>h.bx(1.12,0.04,0.04,-0.08,y,0.13,{k:0.4})); h.bx(0.04,0.38,0.04,-0.64,0.62,0.13,{k:0.4});
  const B=[]; for(let i=0;i<6;i++) B.push(h.sp(0.055,-0.48+i*0.2,0.62,0.13,{k:0.7,c:c[1]})); B.push(h.sp(0.07,0.78,0.62,0.13,{k:0.7,c:c[1]}));
  h.src(0.1,0.62,0.2,1.3); h.an((t,dt,v)=>B.forEach((m,i)=>{ m.userData.glow.m=((Math.floor(t*7)-i)%7+7)%7<3?1:0.25; }));
});
L(1,'neonshake','Neon-Milchshake','w',{r:0.45,h:1.35,c:0xff7ac0,i:0.9,R:4.4,v:[[0x24303a,0x6ae8ff],[0x5a1a3a,0xfff08a],[0x0f4a48,0xff8a5a]]},(g,c,h)=>{
  bx(g,0.86,1.3,0.05,c[0],0,0.66,0.025,{out:0.02}); const S=(a,b,o)=>h.stick([a[0],a[1],0.1],[b[0],b[1],0.1],0.025,o||{k:0.45});
  S([-0.26,0.86],[-0.16,0.24]); S([0.26,0.86],[0.16,0.24]); S([-0.16,0.24],[0.16,0.24]); S([-0.3,0.86],[0.3,0.86]); S([-0.2,0.12],[0.2,0.12],{k:0.4,c:c[1]}); S([0,0.24],[0,0.12],{k:0.4,c:c[1]});
  h.tor(0.13,0.025,-0.13,0.95,0.1,{k:0.5,arc:Math.PI}); h.tor(0.13,0.025,0.12,0.95,0.1,{k:0.5,arc:Math.PI}); h.tor(0.11,0.025,0,1.05,0.1,{k:0.5,arc:Math.PI});
  h.tor(0.05,0.022,-0.03,1.21,0.1,{k:0.3,c:0xff3a4a}); S([0.14,1.05],[0.25,1.26],{k:0.4,c:c[1]}); S([-0.22,0.62],[0.22,0.62],{k:0.4,c:c[1]});
  h.src(0,0.7,0.18,1.3);
});
L(1,'shakelampe','Erdbeershake-Lampe','t',{r:0.28,h:0.95,c:0xffa0b8,i:0.85,R:4,v:[[0xdfe8f0,0xe0323c],[0xf2cf4e,0x3fb8b0],[0xb8c4d0,0xf08ab0]]},(g,c,h)=>{
  cy(g,0.2,0.22,0.05,c[0],0,0.025,0,MET,18); cy(g,0.05,0.08,0.1,c[0],0,0.1,0,MET); h.cy(0.24,0.13,0.48,0,0.4,0,{k:0.35});
  for(let i=0;i<3;i++) tor(g,0.165+i*0.035,0.012,c[0],0,0.24+i*0.16,0,{out:0}); h.sp(0.2,0,0.67,0,{k:0.95,s:[1.1,0.6,1.1]}); h.sp(0.13,0.02,0.78,0,{k:0.95,s:[1,0.7,1]});
  sp(g,0.06,0xe0323c,0,0.88,0,{out:0.02}); stick(g,[0.1,0.66,0.04],[0.2,1.02,0.08],0.022,c[1]); [0.76,0.86,0.96].forEach(y=>cy(g,0.024,0.024,0.04,0xffffff,0.1+(y-0.66)*0.28,y,0.04+(y-0.66)*0.11,{out:0,r:[0,0,-0.27]},8));
  h.src(0,0.45,0,1.05);
});
L(1,'emaille','Emaille-Pendel','d',{r:0.45,h:0.6,c:0xffdca0,i:1.25,R:5.6,beam:1,v:[[0xd8323c,0xf4f4f4],[0x3fb8b0,0xf4f4f4],[0xf2cf4e,0x4a4a55]]},(g,c,h)=>{
  add(g,lathe([[0.46,0],[0.44,0.06],[0.34,0.2],[0.18,0.32],[0.09,0.42],[0.08,0.55]],20),c[0],0,0.02,0,{out:0.02,m:{side:T.DoubleSide,roughness:0.35}}); tor(g,0.455,0.022,c[1],0,0.03,0); cy(g,0.09,0.09,0.08,0xb8c0cc,0,0.58,0,MET);
  h.sp(0.13,0,0.12,0,{k:0.9}); h.cy(0.4,0.42,0.01,0,0.09,0,{k:0.7,a:0.45}); h.src(0,0.08,0,1.2); h.top(0.62);
});
L(1,'disco','Discokugel','d',{r:0.4,h:0.8,c:0xffffff,i:0.7,R:9,pat:2,v:[[0xc8d4e0,0x4a5568],[0xf0c8e0,0x8a3a6a],[0xf2dca0,0x8a6a2a]]},(g,c,h)=>{
  const b=new T.Group(); b.position.y=0.38; g.add(b); add(b,new T.IcosahedronGeometry(0.35,2),c[0],0,0,0,{m:{metalness:0.2,roughness:0.15,flatShading:true},out:0.03});
  for(let i=0;i<26;i++){ const y=1-(i+0.5)/13, r=Math.sqrt(Math.max(0,1-y*y)), a=i*2.4; const m=h.on(b).bx(0.07,0.07,0.01,Math.cos(a)*r*0.345,y*0.345,Math.sin(a)*r*0.345,{k:0.6,hue:i/26}); m.lookAt(new T.Vector3(Math.cos(a)*r*2,y*2,Math.sin(a)*r*2)); }
  cy(g,0.07,0.07,0.08,c[1],0,0.75,0,MET); h.src(0,0.38,0,1); h.top(0.78); h.an((t,dt,v)=>{ b.rotation.y+=dt*0.7*Math.min(1,v*2); });
});
L(1,'zapfkugel','Zapfsäulen-Leuchte','b',{r:0.42,h:2.15,c:0xfff0c8,i:1.1,R:5.4,v:[[0xd8323c,0xf4f0e0],[0x3fb8b0,0xfff0c8],[0xf2cf4e,0x3a4a5a]]},(g,c,h)=>{
  bx(g,0.62,0.1,0.52,0x3a4250,0,0.05,0); bx(g,0.52,1.2,0.42,c[0],0,0.7,0); bx(g,0.4,0.34,0.02,c[1],0,1.02,0.215,{out:0.01});
  ['0','1','2'].forEach((_,i)=>bx(g,0.09,0.13,0.01,0x2a2a35,-0.12+i*0.12,1.04,0.23,{out:0})); bx(g,0.4,0.05,0.02,0xb8c0cc,0,0.62,0.215,MET); cy(g,0.13,0.18,0.12,0xb8c0cc,0,1.36,0,MET);
  h.cy(0.33,0.33,0.16,0,1.76,0,{k:0.75,r:[RX,0,0],seg:24}); tor(g,0.335,0.03,c[0],0,1.76,0,{r:[0,0,0]}); add(g,new T.OctahedronGeometry(0.13),c[0],0,1.76,0.09,{s:[1,1.2,0.2],out:0});
  stick(g,[0.27,1.05,0],[0.38,0.9,0.08],0.025,0x2a2a35); stick(g,[0.38,0.9,0.08],[0.34,0.35,0.1],0.022,0x2a2a35); stick(g,[0.34,0.35,0.1],[0.27,0.45,0],0.022,0x2a2a35); h.src(0,1.76,0.05,1.4);
});
L(1,'blubber','Blubbersäule','b',{r:0.35,h:2.1,c:0x6ae0ff,i:1,R:5,v:[[0xd8dee8,0xf08ab0],[0x2a3a4a,0xf2cf4e],[0xe0323c,0xf4f4f4]]},(g,c,h)=>{
  cy(g,0.3,0.34,0.22,c[0],0,0.11,0,MET,18); tor(g,0.29,0.025,c[1],0,0.24,0); cy(g,0.27,0.25,0.12,c[0],0,2.02,0,MET,18); sp(g,0.08,c[1],0,2.12,0);
  h.cy(0.21,0.21,1.72,0,1.1,0,{k:0.25,a:0.55,seg:18}); const B=[]; for(let i=0;i<11;i++) B.push(h.sp(0.03+(i%3)*0.018,0,0.4,0.0,{k:0.95}));
  h.src(0,0.55,0,1.1); h.src(0,1.1,0,1.2); h.src(0,1.65,0,1.1);
  h.an((t,dt,v)=>B.forEach((m,i)=>{ const k=(t*(0.12+(i%4)*0.035)+i*0.093)%1; m.position.set(Math.sin(t*2+i*2)*0.09+Math.cos(i*3)*0.06,0.3+k*1.62,Math.cos(t*1.7+i)*0.08+0.05); }));
});

/* ================= 2 Wohnzimmer: Teenie-Zimmer der 2000er ================= */
L(2,'glasfaser','Glasfaser-Lampe','t',{r:0.38,h:1.0,c:0xff7ae0,i:0.75,R:4,fx:4,v:[[0x3a3550,0xc8d0dc],[0xf4f4f8,0xf07ab0],[0x2a6a78,0xf2cf4e]]},(g,c,h)=>{
  cy(g,0.13,0.22,0.3,c[0],0,0.15,0,{},18); tor(g,0.14,0.02,c[1],0,0.3,0); const S=new T.Group(); S.position.y=0.3; g.add(S);
  for(let i=0;i<17;i++){ const a=i*2.4, q=0.12+(i%5)*0.075, x1=Math.cos(a)*q*1.1, z1=Math.sin(a)*q*1.1, y1=0.62-q*0.55, x2=Math.cos(a)*q*2.0*0.42/0.42*0.8, z2=Math.sin(a)*q*1.6, y2=y1-q*0.35;
    h.on(S).stick([0,0,0],[x1*0.75,y1,z1*0.75],0.006,{k:0.2,dim:0.55}); h.on(S).stick([x1*0.75,y1,z1*0.75],[x2,y2,z2],0.005,{k:0.2,dim:0.6}); h.on(S).sp(0.022,x2,y2,z2,{k:0.75,hue:i/17*0.25}); }
  h.src(0,0.72,0,1.1); h.an(t=>{ S.rotation.y=t*0.18; });
});
L(2,'plasma','Plasmakugel','t',{r:0.32,h:0.78,c:0xb06aff,i:0.85,R:4.2,v:[[0x24222e,0x8a92a0],[0xe8e8f0,0xf07ab0],[0x4a2a6a,0x4db8f0]]},(g,c,h)=>{
  cy(g,0.17,0.26,0.2,c[0],0,0.1,0,{},18); tor(g,0.18,0.018,c[1],0,0.2,0); add(g,new T.SphereGeometry(0.28,18,14),0x9a8ad0,0,0.48,0,{out:0,cast:false,m:{transparent:true,opacity:0.2,roughness:0.1,depthWrite:false}});
  h.sp(0.06,0,0.48,0,{k:0.9}); const B=[]; for(let i=0;i<7;i++){ const p=new T.Group(); p.position.y=0.48; g.add(p); const s=[]; for(let j=0;j<4;j++) s.push(h.on(p).cy(0.008,0.012,0.075,0,0,0,{k:0.55,hue:(i%3)*0.06,seg:4})); B.push({p,s,a:Math.random()*6,b:Math.random()*3}); }
  h.src(0,0.48,0,1.05); h.an((t,dt,v)=>B.forEach((b,i)=>{ b.p.rotation.set(Math.sin(t*0.7+b.a)*1.6+b.b,Math.cos(t*0.5+b.a)*3,0); b.p.visible=v>0.05&&Math.sin(t*3.1+i*2)>-0.8; b.s.forEach((m,j)=>{ m.position.set(Math.sin(t*17+j*2+i)*0.016*(j+0.5),0.06+j*0.065,Math.cos(t*13+j*3+i)*0.016*(j+0.5)); }); }));
});
L(2,'papierturm','Reispapier-Turm','b',{r:0.4,h:2.3,c:0xffd8a0,i:1.2,R:5.6,v:[[0x3a2a24,0xf4ecd8],[0x8a63c9,0xffe8f4],[0x2f6a68,0xf0f8e8]]},(g,c,h)=>{
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>stick(g,[p[0]*0.27,0,p[1]*0.27],[p[0]*0.27,0.16,p[1]*0.27],0.022,c[0]));
  let y=0.14; [[0.29,0.46,0],[0.24,0.4,0.12],[0.3,0.44,-0.1],[0.23,0.38,0.16],[0.27,0.42,0]].forEach((b,i)=>{ const q=new T.Group(); q.position.y=y; q.rotation.y=b[2]; g.add(q); h.on(q).bx(b[0]*2,b[1]-0.02,b[0]*2,0,b[1]/2,0,{k:0.35+i*0.08,dim:i%2?0.9:1}); [0.12,0.24,0.36].forEach(k=>k<b[1]-0.05&&bx(q,b[0]*2+0.01,0.008,b[0]*2+0.01,c[0],0,k,0,{out:0,cast:false})); y+=b[1]; });
  bx(g,0.3,0.02,0.3,c[0],0,y,0,{out:0.01}); h.src(0,0.7,0,1.3); h.src(0,1.6,0,1.4);
});
L(2,'pixelherz','Pixelherz','w',{r:0.5,h:1.0,c:0xff4a8a,i:0.9,R:4.4,fx:2,v:[[0x2a2a38,0xf4f4f8],[0xf4f4f8,0xf07ab0],[0x4db8a8,0xf2f2f7]]},(g,c,h)=>{
  const M=['.##.##.','#######','#######','.#####.','..###..','...#...'], s=0.135, C=[];
  M.forEach((r,j)=>[...r].forEach((q,i)=>{ if(q!=='#') return; const x=(i-3)*s, y=0.88-j*s; bx(g,s,s,0.06,c[0],x,y,0.03,{out:0.02}); C.push([h.bx(s*0.8,s*0.8,0.03,x,y,0.075,{k:0.25+(i+j)%2*0.15}),x,y]); }));
  h.src(0,0.6,0.15,1.35); h.an(t=>C.forEach(q=>{ q[0].userData.glow.m=0.8+0.25*Math.sin(t*3-Math.hypot(q[1],q[2]-0.6)*9); }));
});
L(2,'sputnik','Sputnik-Leuchter','d',{r:0.55,h:1.0,c:0xffdca8,i:1.15,R:6,v:[[0xd9a84a,0xb88a3a],[0xc8d0dc,0x8a94a4],[0x2a2a35,0xd9a84a]]},(g,c,h)=>{
  const s=new T.Group(); s.position.y=0.5; g.add(s); sp(s,0.12,c[0],0,0,0,MET);
  [[1,0.15,0],[-1,-0.15,0.1],[0,0.2,1],[0.1,-0.2,-1],[0.65,0.75,0.4],[-0.65,0.7,-0.45],[0.6,-0.7,-0.5],[-0.55,-0.75,0.5],[0.7,0,0.75],[-0.75,0.1,-0.7],[0,-1,0.1]].forEach((d,i)=>{ const v=new T.Vector3(...d).normalize(), l=i%2?0.36:0.44; stick(s,[0,0,0],[v.x*l,v.y*l,v.z*l],0.014,c[1]); h.on(s).sp(0.06,v.x*(l+0.04),v.y*(l+0.04),v.z*(l+0.04),{k:0.85}); if(i<6) h.src(v.x*(l+0.04),0.5+v.y*(l+0.04),v.z*(l+0.04),0.55); });
  h.top(0.9); stick(s,[0,0.1,0],[0,0.4,0],0.02,c[0]);
});
L(2,'ufo','UFO-Lampe','d',{r:0.55,h:0.55,c:0x8affc0,i:1.15,R:5.5,beam:1,v:[[0xb8c4d0,0x8a63c9],[0x5a4a8a,0xf2cf4e],[0xf07ab0,0xf4f4f8]]},(g,c,h)=>{
  const u=new T.Group(); g.add(u); add(u,lathe([[0.16,0],[0.38,0.05],[0.55,0.15],[0.4,0.25],[0.2,0.3]],24),c[0],0,0.02,0,{out:0.03,m:{metalness:0.18,roughness:0.3,side:T.DoubleSide}});
  add(u,new T.SphereGeometry(0.2,14,8,0,TAU,0,RX),0x9ae8ff,0,0.3,0,{out:0.02,m:{transparent:true,opacity:0.55,roughness:0.1}}); sp(u,0.07,0x7ad86a,0,0.37,0,{out:0.01}); [-0.03,0.03].forEach(x=>sp(u,0.018,0x1a1a24,x,0.39,0.06,{out:0}));
  const B=[]; for(let i=0;i<10;i++){ const a=i/10*TAU; B.push(h.on(u).sp(0.035,Math.cos(a)*0.52,0.17,Math.sin(a)*0.52,{k:0.5,c:i%2?c[1]:0xffe27a})); } h.on(u).cy(0.16,0.14,0.03,0,0.01,0,{k:0.9});
  h.src(0,0.0,0,1.3); h.top(0.52); h.an((t,dt,v)=>{ u.rotation.y+=dt*0.5*Math.min(1,v*2); u.rotation.z=Math.sin(t*0.9)*0.05; B.forEach((m,i)=>m.userData.glow.m=(Math.floor(t*4)+i)%2?1:0.3); });
});
L(2,'vorhang','Lichtervorhang','w',{r:0.9,h:1.75,c:0xffe0a8,i:0.9,R:4.6,fx:3,v:[[0xc8d0dc,0xf4f4f8],[0xf07ab0,0xffe8f4],[0x3a3550,0xb8a0ee]]},(g,c,h)=>{
  stick(g,[-0.95,1.68,0.06],[0.95,1.68,0.06],0.025,c[0]); [-1,1].forEach(k=>sp(g,0.055,c[0],k*0.97,1.68,0.06));
  for(let i=0;i<9;i++){ const x=-0.84+i*0.21, l=1.15+((i*5)%4)*0.12; stick(g,[x,1.66,0.05],[x,1.66-l,0.05],0.005,c[1]); for(let j=0;j<5;j++) h.sp(0.028,x,1.56-l*(j+0.35)/5.2-((i%2)*0.08),0.06,{k:0.75}); if(i%2===0) h.src(x,1.0-((i%4)*0.12),0.1,0.75); }
});

/* ================= 3 Spa-Bad: Wasser und Stille ================= */
L(3,'seerose','Seerosen-Licht','t',{r:0.36,h:0.42,c:0xffb8d8,i:0.75,R:3.8,fx:2,v:[[0x4a9a6a,0xffe08a],[0x3a7a8a,0xfff6d8],[0x7a9a4a,0xffc0a0]]},(g,c,h)=>{
  cy(g,0.36,0.34,0.03,c[0],0,0.015,0,{},20); const P=[]; [[8,0.24,0.75],[7,0.17,0.42],[5,0.09,0.15]].forEach((q,k)=>{ for(let i=0;i<q[0];i++){ const p=new T.Group(); p.position.y=0.05+k*0.02; p.rotation.y=i/q[0]*TAU+k*0.4; g.add(p); const m=h.on(p).sp(0.1,0,0.1,q[1]*0.75,{k:0.25+k*0.22,s:[0.7,1.35,0.32]}); m.rotation.x=q[2]; P.push([p,k]); } });
  h.sp(0.06,0,0.13,0,{k:0.5,c:c[1]}); h.src(0,0.2,0,1); h.an((t,dt,v)=>P.forEach(q=>{ q[0].scale.setScalar(0.86+0.14*Math.min(1,v)+Math.sin(t*0.8+q[1])*0.015); }));
});
L(3,'bambus','Bambus-Papierlaterne','b',{r:0.4,h:1.5,c:0xffd090,i:1.05,R:5,pat:6,v:[[0x8aa84a,0x3a2a20],[0x6a4a30,0x6a4a30],[0xc8a86a,0x5a7a4a]]},(g,c,h)=>{
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{ cy(g,0.04,0.04,1.4,c[0],p[0]*0.28,0.7,p[1]*0.28,{out:0.02},8); [0.35,0.75,1.15].forEach(y=>cy(g,0.048,0.048,0.025,c[1],p[0]*0.28,y,p[1]*0.28,{out:0},8)); });
  h.bx(0.5,0.85,0.5,0,0.72,0,{k:0.45}); [0.28,1.17].forEach(y=>bx(g,0.62,0.05,0.62,c[1],0,y,0,{out:0.02})); [0.55,0.85].forEach(y=>bx(g,0.52,0.02,0.52,c[1],0,y,0,{out:0,cast:false})); [-0.09,0.09].forEach(x=>{ bx(g,0.018,0.85,0.52,c[1],x,0.72,0,{out:0,cast:false}); bx(g,0.52,0.85,0.018,c[1],0,0.72,x,{out:0,cast:false}); });
  add(g,new T.ConeGeometry(0.5,0.22,4),c[1],0,1.42,0,{r:[0,Math.PI/4,0]}); h.src(0,0.72,0,1.5);
});
L(3,'qualle','Quallen-Leuchte','d',{r:0.45,h:1.35,c:0x8ad8ff,i:0.95,R:5.2,pat:3,fx:2,v:[[0xc8f0ff,0xffb8e0],[0xe0d0ff,0x8ae8d0],[0xffd8e0,0xffe08a]]},(g,c,h)=>{
  const b=new T.Group(); b.position.y=0.92; g.add(b); const d=h.on(b).geo(new T.SphereGeometry(0.36,18,9,0,TAU,0,RX*1.05),0,0,0,{k:0.35,a:0.75}); h.on(b).sp(0.2,0,0.06,0,{k:0.75,s:[1,0.7,1]}); h.on(b).tor(0.35,0.025,0,0,0,{k:0.6,flat:true});
  const S=[]; for(let i=0;i<9;i++){ const a=i/9*TAU, r=i%3===0?0.1:0.27, seg=[]; for(let j=0;j<5;j++) seg.push(h.on(b).cy(0.012-j*0.0015,0.014-j*0.0015,0.17,0,0,0,{k:0.3,c:i%3?0:c[1],dim:1-j*0.1,seg:5})); S.push({a,r,seg}); }
  h.src(0,0.95,0,1.4); h.src(0,0.45,0,0.6); h.top(1.3); h.an((t,dt,v)=>{ const p=Math.sin(t*1.4); d.scale.set(1+p*0.05,1-p*0.08,1+p*0.05); b.position.y=0.92+Math.sin(t*0.7)*0.03; S.forEach((s,i)=>s.seg.forEach((m,j)=>{ const w=Math.sin(t*1.4-j*0.7+i)*0.035*(j+1); m.position.set(Math.cos(s.a)*(s.r+w),-0.08-j*0.155,Math.sin(s.a)*(s.r+w)); m.rotation.z=Math.cos(s.a)*Math.cos(t*1.4-j*0.7+i)*0.2; })); });
});
L(3,'duftstein','Duftnebel-Lampe','t',{r:0.26,h:0.6,c:0xa8f0d8,i:0.7,R:3.8,fx:4,v:[[0xc8a070,0xf4ece0],[0x5a4a3a,0xd8c0a0],[0xe8e4dc,0xa8b89a]]},(g,c,h)=>{
  cy(g,0.23,0.25,0.12,c[0],0,0.06,0,{},18); h.geo(lathe([[0.22,0],[0.245,0.1],[0.2,0.24],[0.1,0.36],[0.045,0.42]],18),0,0.12,0,{k:0.55}); cy(g,0.05,0.05,0.03,c[1],0,0.55,0,{out:0.01});
  const N=[]; for(let i=0;i<7;i++){ const m=h.sp(0.06,0,0.6,0,{k:0.9,a:0.2}); m.userData.free=1; N.push(m); } h.src(0,0.27,0,0.95);
  h.an((t,dt,v)=>N.forEach((m,i)=>{ const k=(t*0.16+i/7)%1; m.position.set(Math.sin(t*0.8+i*2)*0.09*k,0.58+k*0.75,Math.cos(t*0.6+i)*0.09*k); m.scale.setScalar(0.5+k*1.7); m.material.opacity=0.22*(1-k)*Math.min(1,k*6)*Math.min(1,v); }));
});
L(3,'muschel','Perlmuschel','t',{r:0.36,h:0.5,c:0x8af0f0,i:0.85,R:6.5,pat:3,v:[[0xf4d8d0,0xe8a0a8],[0xd8e8f4,0x8ab0d8],[0xe8dcf4,0xb4a0d8]]},(g,c,h)=>{
  const half=(y,rx)=>{ const p=new T.Group(); p.position.set(0,y,-0.2); p.rotation.x=rx; g.add(p); for(let i=-3;i<=3;i++){ const a=i*0.27; bx(p,0.12,0.045,0.42-Math.abs(i)*0.025,i%2?c[1]:c[0],Math.sin(a)*0.22,0,Math.cos(a)*0.22,{r:[0,a,0],out:0.018}); } return p; };
  half(0.05,0.06); const o=half(0.12,-0.95); h.sp(0.12,0,0.2,0.02,{k:0.85}); h.src(0,0.22,0.04,1); h.an((t,dt,v)=>{ o.rotation.x+=((v>0.05?-0.95-Math.sin(t*0.7)*0.05:-0.12)-o.rotation.x)*Math.min(1,dt*3); });
});
L(3,'kiesel','Leuchtkiesel-Turm','t',{r:0.3,h:0.75,c:0xffe0b8,i:0.7,R:3.6,v:[[0x6a727c,0x8a929c],[0xb8a890,0xd8ccb8],[0x4a5a5a,0x7a9a8a]]},(g,c,h)=>{
  sp(g,0.28,c[0],0,0.09,0,{s:[1,0.34,0.86]}); h.sp(0.23,0.02,0.25,0,{k:0.35,s:[1,0.36,0.88]}); sp(g,0.19,c[1],-0.02,0.39,0.01,{s:[1,0.36,0.85]}); h.sp(0.15,0.01,0.51,0,{k:0.45,s:[1,0.4,0.9]}); sp(g,0.11,c[0],-0.01,0.61,0,{s:[1,0.4,0.85]}); h.sp(0.065,0.01,0.69,0,{k:0.65,s:[1,0.65,0.9]});
  h.src(0.02,0.26,0,0.95); h.src(0,0.53,0,0.65);
});
L(3,'koralle','Korallenfächer','w',{r:0.55,h:1.15,c:0xff9a80,i:0.8,R:4.2,pat:3,v:[[0xf4ece0,0xe8705a],[0x3a5a6a,0xf0b8a0],[0xd8c0a0,0x6cc8c8]]},(g,c,h)=>{
  h.cy(0.42,0.42,0.03,0,0.58,0.03,{k:0.45,r:[RX,0,0],a:0.85,seg:26}); tor(g,0.44,0.025,c[0],0,0.58,0.05,{r:[0,0,0]});
  const B=(x,y,a,l,t,n)=>{ const x2=x+Math.sin(a)*l, y2=y+Math.cos(a)*l; stick(g,[x,y,0.09],[x2,y2,0.09],t,c[1]); if(n>0){ B(x2,y2,a-0.45,l*0.78,t*0.72,n-1); B(x2,y2,a+0.4,l*0.74,t*0.72,n-1); } else sp(g,t*1.5,c[1],x2,y2,0.09,{out:0.01}); }; B(0,0.12,0,0.27,0.04,3);
  bx(g,0.4,0.09,0.14,c[0],0,0.09,0.07); h.src(0,0.6,0.12,1.4);
});

/* ================= 4 Baumhaus: Wald und Abenteuer ================= */
L(4,'gluehglas','Glühwürmchen-Glas','t',{r:0.26,h:0.66,c:0xd8ff6a,i:0.7,R:4.2,pat:1,v:[[0xc99a63,0x6ab25a],[0x5aa8e0,0xf2cf4e],[0xf07a6a,0xf4ece0]]},(g,c,h)=>{
  add(g,new T.CylinderGeometry(0.22,0.22,0.44,18),0xcfeee4,0,0.23,0,{out:0.02,cast:false,m:{transparent:true,opacity:0.26,roughness:0.1,depthWrite:false}}); cy(g,0.2,0.21,0.05,c[1],0,0.035,0,{out:0},16); cy(g,0.18,0.2,0.05,0xdff4ea,0,0.47,0,{out:0.01,m:{transparent:true,opacity:0.5}}); cy(g,0.2,0.2,0.09,c[0],0,0.54,0,{},16);
  tor(g,0.16,0.012,0x8a94a0,0,0.58,0,{r:[0,0.4,0],out:0}); stick(g,[0,0.05,0.02],[0.06,0.26,-0.02],0.012,0x6a4a2a); sp(g,0.05,c[1],0.07,0.27,-0.02,{s:[1.3,0.4,0.8],out:0.01});
  const F=[]; for(let i=0;i<8;i++) F.push(h.sp(0.022,0,0.25,0,{k:0.6,ph:i})); h.src(0,0.26,0,0.95);
  h.an((t,dt,v)=>F.forEach((m,i)=>{ const a=t*(0.5+i*0.07)+i*1.7; m.position.set(Math.sin(a)*0.15*Math.cos(i),0.25+Math.sin(a*1.3+i)*0.15,Math.cos(a*0.9)*0.15); m.userData.glow.m=0.35+0.9*Math.pow(Math.max(0,Math.sin(t*1.6+i*2.1)),2); }));
});
L(4,'pilze','Leuchtpilze','t',{r:0.32,h:0.72,c:0x7affc8,i:0.75,R:3.8,fx:2,v:[[0x6a4a30,0xf4ead0],[0x5a7a3a,0xffe8d0],[0x8a94a0,0xe8f4e0]]},(g,c,h)=>{
  sp(g,0.3,c[0],0,0.03,0,{s:[1,0.3,0.85]}); [[0,0,0.52,0.2,0.05],[0.19,0.08,0.32,0.13,-0.18],[-0.18,0.07,0.26,0.12,0.22],[0.03,0.2,0.17,0.08,0.1]].forEach((q,i)=>{ const p=new T.Group(); p.position.set(q[0],0.06,q[1]); p.rotation.z=q[4]; g.add(p); cy(p,0.032,0.05,q[2],c[1],0,q[2]/2,0,{out:0.02},8); h.on(p).geo(new T.SphereGeometry(q[3],14,7,0,TAU,0,RX),0,q[2]-0.03,0,{k:0.3,s:[1,0.85,1],hue:i*0.05}); h.on(p).cy(q[3]*0.98,q[3]*0.7,0.03,0,q[2]-0.04,0,{k:0.75}); [[0.4,0.6],[-0.5,0.3],[0.1,-0.6]].forEach(d=>h.on(p).sp(q[3]*0.16,d[0]*q[3],q[2]+q[3]*0.58,d[1]*q[3]+0.02,{k:0.95})); });
  h.src(0,0.52,0,0.9); h.src(0.2,0.34,0.08,0.5); h.src(-0.2,0.3,0.07,0.5);
});
L(4,'blattkette','Blätter-Girlande','w',{r:0.85,h:0.75,c:0xffe08a,i:0.7,R:3.8,pat:6,v:[[0x6ab25a,0x6a4a30],[0xe89a3a,0x7a4a2a],[0x4a9a7a,0x4a3a2a]]},(g,c,h)=>{
  const Y=x=>0.62-0.3*(1-(x/0.98)*(x/0.98)); for(let i=0;i<12;i++){ const a=-0.98+i*0.1633,b=a+0.1633; stick(g,[a,Y(a),0.05],[b,Y(b),0.05],0.014,c[1]); }
  for(let i=0;i<14;i++){ const x=-0.92+i*0.1415; bx(g,0.1,0.16,0.02,i%3?c[0]:0x8ac86a,x,Y(x)+(i%2?0.07:-0.08),0.055,{r:[0.1,0.2,(i%2?0.7:-0.6)],out:0.012}); }
  for(let i=0;i<7;i++){ const x=-0.84+i*0.28; h.cone(0.05,0.12,x,Y(x)-0.13,0.08,{k:0.5,r:[Math.PI,0,0]}); if(i%2===0) h.src(x,Y(x)-0.14,0.1,0.5); }
});
L(4,'camping','Camping-Laterne','t',{r:0.26,h:0.75,c:0xfff0c0,i:1,R:4.8,v:[[0xd8423a,0x2a2a35],[0x4a7a3a,0xd8d0b0],[0x2f6fb0,0xf2cf4e]]},(g,c,h)=>{
  cy(g,0.2,0.23,0.14,c[0],0,0.07,0,{},16); h.cy(0.15,0.15,0.26,0,0.27,0,{k:0.75,a:0.9}); [0,1,2,3].forEach(i=>{ const a=i*RX+0.78; stick(g,[Math.cos(a)*0.175,0.13,Math.sin(a)*0.175],[Math.cos(a)*0.175,0.42,Math.sin(a)*0.175],0.012,c[1]); });
  add(g,new T.ConeGeometry(0.25,0.14,16),c[0],0,0.47,0); cy(g,0.07,0.07,0.06,c[1],0,0.55,0); tor(g,0.15,0.014,c[1],0,0.56,0,{r:[0,0,0]}); h.src(0,0.27,0,1.15);
});
L(4,'ballon','Heißluftballon','d',{r:0.5,h:1.45,c:0xffb050,i:1.05,R:5.4,fx:1,v:[[0xf07a6a,0xf2cf4e],[0x5aa8e0,0xf4f4f8],[0x6ab25a,0xf0a0c0]]},(g,c,h)=>{
  const b=new T.Group(); g.add(b); const N=10; for(let i=0;i<N;i++){ const m=add(b,new T.SphereGeometry(0.42,3,12,i/N*TAU,TAU/N,0,2.35),i%2?c[0]:c[1],0,0.98,0,{out:i?0:0.03,m:{side:T.DoubleSide,emissive:i%2?c[0]:c[1],emissiveIntensity:0}}); h.tint(m); }
  h.cone(0.06,0.2,0,0.5,0,{k:0.6}); h.flame(h.last()); bx(b,0.2,0.15,0.2,0xa8743a,0,0.12,0); tor(b,0.13,0.018,0x7a4a22,0,0.2,0); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>stick(b,[p[0]*0.09,0.2,p[1]*0.09],[p[0]*0.2,0.66,p[1]*0.2],0.007,0xe8d8b0));
  sp(b,0.05,0xf4c8a0,0.0,0.24,0,{out:0.01}); h.src(0,0.75,0,1.6); h.src(0,0.52,0,0.6); h.top(1.42); h.an(t=>{ b.rotation.y=t*0.12; b.position.y=Math.sin(t*0.8)*0.025; });
});
L(4,'glockenblume','Glockenblumen-Leuchte','b',{r:0.42,h:2.2,c:0xc8a0ff,i:1.05,R:5.2,beam:1,v:[[0x4a8a4a,0x8a5a3a],[0x7a9a3a,0x5aa8e0],[0x3a6a5a,0xf07a6a]]},(g,c,h)=>{
  cy(g,0.26,0.2,0.26,c[1],0,0.13,0,{},14); cy(g,0.27,0.27,0.05,c[1],0,0.27,0); let p=[0,0.25,0]; [[0.0,0.8,0],[0.03,1.35,0],[0.14,1.8,0],[0.32,1.98,0],[0.48,1.86,0]].forEach(q=>{ stick(g,p,q,0.03,c[0]); p=q; });
  const G=[]; const bell=(x,y,z,s)=>{ const b=new T.Group(); b.position.set(x,y,z); b.scale.setScalar(s); g.add(b); h.on(b).geo(lathe([[0.03,0],[0.11,-0.06],[0.13,-0.2],[0.2,-0.32]],7),0,0,0,{k:0.3,dbl:true}); h.on(b).sp(0.05,0,-0.26,0,{k:0.9,c:0xfff0a0}); cy(b,0.05,0.02,0.05,c[0],0,0.02,0,{out:0.01}); G.push(b); h.src(x,y-0.2*s,z,0.85*s); };
  bell(0.48,1.86,0,1); stick(g,[0.03,1.35,0],[-0.24,1.5,0.1],0.018,c[0]); bell(-0.24,1.5,0.1,0.75); stick(g,[0.0,0.95,0],[0.18,1.12,0.16],0.018,c[0]); bell(0.18,1.12,0.16,0.62);
  [[0.13,0.6,0.5],[-0.14,0.8,-0.6]].forEach(q=>sp(g,0.14,c[0],q[0],q[1],0,{s:[1.3,0.25,0.6],r:[0,0,q[2]],out:0.02})); h.an(t=>G.forEach((b,i)=>{ b.rotation.z=Math.sin(t*1.1+i*2)*0.09; b.rotation.x=Math.cos(t*0.8+i)*0.06; }));
});
L(4,'eicheln','Eichel-Laternen','d',{r:0.45,h:1.1,c:0xffc060,i:0.95,R:5,v:[[0x7a4a2a,0x6ab25a],[0x5a5a3a,0xe89a3a],[0x9a6a3a,0xf07a6a]]},(g,c,h)=>{
  stick(g,[-0.42,1.02,0.05],[0.44,1.06,-0.05],0.03,0x5a3a22); [[0.4,1.12],[-0.36,1.1],[0.05,1.13]].forEach((q,i)=>sp(g,0.1,c[1],q[0],q[1],0,{s:[1.3,0.35,0.8],r:[0,0,i-1],out:0.015}));
  const S=[]; [[-0.32,0.35],[0.02,0.62],[0.34,0.42]].forEach(q=>{ const p=new T.Group(); p.position.set(q[0],1.03,0); g.add(p); stick(p,[0,0,0],[0,-q[1]+0.14,0],0.007,0xc8a870); add(p,new T.SphereGeometry(0.13,12,7,0,TAU,0,RX),c[0],0,-q[1]+0.0,0,{out:0.02}); h.on(p).sp(0.115,0,-q[1]-0.03,0,{k:0.45,s:[1,1.25,1]}); h.src(q[0],1.0-q[1],0,0.8); S.push(p); });
  h.top(1.08); h.an(t=>S.forEach((p,i)=>{ p.rotation.z=Math.sin(t*1.0+i*1.6)*0.07; }));
});

/* ================= 5 Turmgemach: Rosen, Perlen, Kristall ================= */
L(5,'rosenglas','Verzauberte Rose','t',{r:0.28,h:0.92,c:0xff6a8a,i:0.75,R:4,fx:2,v:[[0x5a3a22,0xd9a84a],[0x3a3a5a,0xc8d0dc],[0x6a1a2a,0xf2c14e]]},(g,c,h)=>{
  cy(g,0.27,0.29,0.08,c[0],0,0.04,0,{},20); tor(g,0.26,0.018,c[1],0,0.09,0); add(g,new T.CylinderGeometry(0.22,0.22,0.5,20,1,true),0xdfefff,0,0.34,0,{out:0,cast:false,m:{transparent:true,opacity:0.16,depthWrite:false,side:T.DoubleSide}}); add(g,new T.SphereGeometry(0.22,18,8,0,TAU,0,RX),0xdfefff,0,0.59,0,{out:0,cast:false,m:{transparent:true,opacity:0.22,depthWrite:false}}); sp(g,0.04,c[1],0,0.84,0,{out:0.015});
  stick(g,[0,0.08,0],[0.02,0.46,0],0.014,0x3a7a3a); [[0.05,0.24,0.6],[-0.05,0.33,-0.6]].forEach(q=>sp(g,0.05,0x4a8a4a,q[0],q[1],0,{s:[1.3,0.4,0.7],r:[0,0,q[2]],out:0.01}));
  h.sp(0.07,0.02,0.52,0,{k:0.35}); for(let i=0;i<5;i++){ const a=i/5*TAU; h.sp(0.055,0.02+Math.cos(a)*0.055,0.5,Math.sin(a)*0.055,{k:0.1,dim:0.9,s:[1,1.15,0.7],r:[0,-a+RX,0]}); }
  const P=[]; for(let i=0;i<4;i++) P.push(h.sp(0.026,0,0.1,0,{k:0.15,s:[1,0.35,0.8]})); h.src(0.02,0.5,0,1);
  h.an((t,dt,v)=>P.forEach((m,i)=>{ if(i<2){ m.position.set((i?0.1:-0.08),0.1,(i?0.06:-0.09)); return; } const k=(t*0.09+i*0.5)%1; m.position.set(Math.sin(k*9+i)*0.09,0.48-Math.min(1,k*1.2)*0.38,Math.cos(k*7+i)*0.09); m.rotation.z=k*9; }));
});
L(5,'luster','Kristall-Lüster','d',{r:0.6,h:1.15,c:0xffd8a0,i:1.3,R:6.2,pat:1,v:[[0xd9a84a,0xe8f4ff],[0xc8d0dc,0xd8c8ff],[0x8a5a2a,0xffd8e0]]},(g,c,h)=>{
  const s=new T.Group(); g.add(s); cy(s,0.05,0.09,0.4,c[0],0,0.75,0,MET); sp(s,0.11,c[0],0,0.55,0,MET); tor(s,0.46,0.025,c[0],0,0.55,0,MET);
  for(let i=0;i<6;i++){ const a=i/6*TAU, x=Math.cos(a)*0.46, z=Math.sin(a)*0.46; stick(s,[0,0.55,0],[x,0.55,z],0.016,c[0]); cy(s,0.07,0.04,0.05,c[0],x,0.59,z,{out:0.01}); kerze(s,h.on(s),x,0.61,z,0.16); add(s,new T.OctahedronGeometry(0.05),c[1],x,0.43,z,{s:[0.8,1.5,0.8],out:0,m:{transparent:true,opacity:0.8,emissive:c[1],emissiveIntensity:0.25}}); stick(s,[x,0.62,z],[0,0.93,0],0.006,c[1]); }
  [0.4,0.25].forEach((y,k)=>{ for(let i=0;i<4-k*3;i++){ const a=i/4*TAU+0.4, r=k?0:0.18; add(s,new T.OctahedronGeometry(k?0.09:0.05),c[1],Math.cos(a)*r,y,Math.sin(a)*r,{s:[0.8,1.5,0.8],out:0,m:{transparent:true,opacity:0.8,emissive:c[1],emissiveIntensity:0.3}}); } }); h.top(0.97); h.an(t=>{ s.rotation.y=Math.sin(t*0.25)*0.25; });
});
L(5,'spiegelblaker','Spiegel-Kerzenhalter','w',{r:0.42,h:1.2,c:0xffb868,i:0.95,R:4.6,fx:1,v:[[0xd9a84a,0xcfe4f4],[0xc8d0dc,0xe0d0f4],[0x7a4a2a,0xf4dcc8]]},(g,c,h)=>{
  cy(g,0.3,0.3,0.05,c[0],0,0.72,0.025,{r:[RX,0,0],s:[1,1,1.35],m:MET.m},24); cy(g,0.25,0.25,0.02,c[1],0,0.72,0.055,{r:[RX,0,0],s:[1,1,1.35],out:0,m:{metalness:0.25,roughness:0.1,emissive:c[1],emissiveIntensity:0.15}},24); sp(g,0.07,c[0],0,1.13,0.04); [-0.07,0.07].forEach(x=>sp(g,0.045,c[0],x*1.4,1.08,0.04));
  cy(g,0.1,0.06,0.06,c[0],0,0.25,0.06); [-1,1].forEach(k=>{ stick(g,[0,0.25,0.06],[k*0.2,0.2,0.16],0.018,c[0]); stick(g,[k*0.2,0.2,0.16],[k*0.27,0.32,0.18],0.018,c[0]); cy(g,0.08,0.05,0.04,c[0],k*0.27,0.34,0.18); kerze(g,h,k*0.27,0.36,0.18,0.24); });
});
L(5,'karussell','Spieluhr-Karussell','t',{r:0.36,h:0.95,c:0xffd0e0,i:0.8,R:4.2,pat:5,v:[[0xf4d8e4,0xd9a84a],[0x3a56a8,0xf2c14e],[0x8a1f3a,0xf4ece0]]},(g,c,h)=>{
  cy(g,0.33,0.35,0.1,c[0],0,0.05,0,{},20); tor(g,0.33,0.018,c[1],0,0.1,0); const s=new T.Group(); s.position.y=0.1; g.add(s); h.on(s).cy(0.05,0.05,0.5,0,0.27,0,{k:0.6});
  const H=[]; for(let i=0;i<4;i++){ const a=i/4*TAU, x=Math.cos(a)*0.22, z=Math.sin(a)*0.22; stick(s,[x,0,z],[x,0.54,z],0.009,c[1]); const p=new T.Group(); p.position.set(x,0.25,z); p.rotation.y=-a; s.add(p); const f=[0xfaf6f0,0xc89a6a,0x6a5a7a,0xf0c8d8][i]; sp(p,0.055,f,0,0,0,{s:[0.75,0.8,1.5],out:0.012}); sp(p,0.035,f,0,0.07,0.08,{s:[0.8,1.2,1],out:0.01}); [-0.05,0.05].forEach(k=>stick(p,[0,-0.02,k],[0,-0.1,k*1.5],0.011,f)); H.push(p); }
  for(let i=0;i<8;i++) add(s,new T.ConeGeometry(0.33,0.2,3,1,false,i/8*TAU,TAU/8),i%2?c[0]:c[1],0,0.65,0,{out:0,m:{side:T.DoubleSide}}); sp(s,0.04,c[1],0,0.78,0); for(let i=0;i<10;i++){ const a=i/10*TAU; h.on(s).sp(0.022,Math.cos(a)*0.32,0.545,Math.sin(a)*0.32,{k:0.7}); }
  h.src(0,0.42,0,1); h.src(0,0.66,0,0.7); h.an((t,dt,v)=>{ s.rotation.y+=dt*0.6*Math.min(1,v*1.5); H.forEach((p,i)=>{ p.position.y=0.25+Math.sin(s.rotation.y*3+i*1.6)*0.05; }); });
});
L(5,'schwan','Schwanen-Laterne','b',{r:0.42,h:1.85,c:0xffd8b0,i:1.05,R:5,v:[[0xfaf6f0,0xd9a84a],[0x3a3a4a,0xc8d0dc],[0xf4dce4,0x8a1f3a]]},(g,c,h)=>{
  cy(g,0.3,0.36,0.08,c[1],0,0.04,0,MET,18); sp(g,0.28,c[0],0,0.32,-0.02,{s:[0.85,0.75,1.25]}); [-1,1].forEach(k=>{ sp(g,0.2,c[0],k*0.2,0.42,-0.08,{s:[0.35,0.8,1.4],r:[-0.3,0,k*0.2]}); }); add(g,new T.ConeGeometry(0.1,0.24,8),c[0],0,0.42,-0.38,{r:[-1.1,0,0]});
  let p=[0,0.42,0.24]; [[0,0.75,0.34],[0,1.1,0.24],[0,1.42,0.12],[0,1.65,0.18],[0,1.72,0.34]].forEach((q,i)=>{ stick(g,p,q,0.07-i*0.006,c[0]); sp(g,0.07-i*0.006,c[0],...q,{out:0.02}); p=q; }); sp(g,0.085,c[0],0,1.7,0.36,{s:[0.9,0.9,1.2]}); add(g,new T.ConeGeometry(0.035,0.14,6),0xf29a3a,0,1.66,0.5,{r:[RX+0.25,0,0],out:0.01}); [-0.06,0.06].forEach(x=>sp(g,0.014,0x1a1a24,x,1.73,0.42,{out:0}));
  const l=new T.Group(); l.position.set(0,1.62,0.52); g.add(l); stick(l,[0,0,0],[0,-0.16,0],0.007,c[1]); cy(l,0.02,0.1,0.07,c[1],0,-0.19,0,{out:0.015},6); h.on(l).cy(0.09,0.075,0.2,0,-0.33,0,{k:0.6,seg:6,a:0.9}); cy(l,0.09,0.06,0.04,c[1],0,-0.45,0,{out:0.015},6); h.src(0,1.29,0.52,1.1); h.an(t=>{ l.rotation.z=Math.sin(t*1.2)*0.08; l.rotation.x=Math.cos(t*0.9)*0.05; });
});
L(5,'orientlaterne','Morgenland-Laterne','d',{r:0.38,h:1.0,c:0xffb060,i:1.05,R:6.5,pat:4,v:[[0xc88a3a,0x6a3a8a],[0x3a7a8a,0xe8c060],[0x8a2a3a,0xf0b84a]]},(g,c,h)=>{
  h.geo(lathe([[0.07,0],[0.28,0.16],[0.33,0.34],[0.24,0.52],[0.1,0.62]],8),0,0.16,0,{k:0.4}); for(let i=0;i<8;i++){ const a=i/8*TAU; let p=null; [[0.07,0.16],[0.285,0.32],[0.335,0.5],[0.245,0.68],[0.1,0.78]].forEach(q=>{ const n=[Math.cos(a)*q[0],q[1],Math.sin(a)*q[0]]; if(p) stick(g,p,n,0.012,c[0]); p=n; }); }
  [[0.29,0.32],[0.34,0.5],[0.25,0.68]].forEach(q=>tor(g,q[0],0.014,c[0],0,q[1],0,MET)); add(g,new T.ConeGeometry(0.15,0.16,8),c[0],0,0.87,0,MET); cy(g,0.09,0.03,0.07,c[0],0,0.13,0,MET); stick(g,[0,0.1,0],[0,-0.0,0],0.02,c[1]); sp(g,0.045,c[1],0,0.08,0,{out:0.01}); h.src(0,0.5,0,1.5); h.top(0.95);
});
L(5,'schleier','Schleierlichter','w',{r:0.85,h:1.45,c:0xffe0d0,i:0.8,R:4.2,fx:3,v:[[0xf4e4f0,0xd9a84a],[0xd8d8f8,0xc8d0dc],[0xf8e0c8,0x8a1f3a]]},(g,c,h)=>{
  stick(g,[-0.92,1.38,0.07],[0.92,1.38,0.07],0.028,c[1]); [-0.95,0.95].forEach(x=>sp(g,0.06,c[1],x,1.38,0.07));
  const V=[]; [-1,1].forEach(k=>{ for(let i=0;i<6;i++){ const x=k*(0.88-i*0.13), l=1.22-i*0.13; const m=bx(g,0.12,l,0.025,c[0],x,1.36-l/2,0.06+(i%2)*0.02,{out:0,cast:false,m:{transparent:true,opacity:0.7}}); V.push([m,i]); } });
  for(let i=0;i<13;i++){ const u=i/12*2-1, x=u*0.86, y=1.28-0.42*(1-u*u); h.sp(0.03,x,y,0.12,{k:0.7}); if(i%3===0) h.src(x,y,0.13,0.55); } for(let i=0;i<5;i++) [-1,1].forEach(k=>h.sp(0.024,k*0.85,1.05-i*0.19,0.12,{k:0.7})); h.src(-0.85,0.6,0.13,0.5); h.src(0.85,0.6,0.13,0.5);
  h.an(t=>V.forEach(q=>{ q[0].rotation.x=Math.sin(t*0.9+q[1]*0.6)*0.02; }));
});

/* ================= 6 Gewölbeküche: Kerzen, Kessel, Kürbis ================= */
L(6,'kuerbis','Kürbis-Laterne','t',{r:0.36,h:0.6,c:0xff9a2a,i:0.9,R:4.4,fx:1,v:[[0xe07a2a,0x5a7a3a],[0xd8d0b0,0x6a5a3a],[0x6a8a4a,0x4a3a2a]]},(g,c,h)=>{
  for(let i=0;i<8;i++){ const a=i/8*TAU+0.39; sp(g,0.2,c[0],Math.cos(a)*0.14,0.24,Math.sin(a)*0.14,{s:[0.8,1.15,0.8],out:0.02}); } cy(g,0.03,0.05,0.14,c[1],0.02,0.51,0,{r:[0,0,-0.25]},6);
  [-0.1,0.1].forEach(x=>h.geo(new T.CylinderGeometry(0.06,0.06,0.05,3),x,0.31,0.305,{k:0.5,r:[RX,RX,0]})); h.geo(new T.CylinderGeometry(0.03,0.03,0.05,3),0,0.245,0.32,{k:0.5,r:[RX,RX,0]}); [[-0.12,0.17],[-0.06,0.145],[0,0.155],[0.06,0.145],[0.12,0.17]].forEach(q=>h.bx(0.062,0.055,0.05,q[0],q[1],0.3-Math.abs(q[0])*0.3,{k:0.5}));
  h.src(0,0.25,0.36,0.95);
});
L(6,'wagenrad','Wagenrad-Leuchter','d',{r:0.7,h:1.0,c:0xffb458,i:1.35,R:6.4,fx:1,v:[[0x7a5030,0x3a3a46],[0x4a3020,0xb8843a],[0xa8845a,0x5a5a64]]},(g,c,h)=>{
  const s=new T.Group(); g.add(s); tor(s,0.62,0.05,c[0],0,0.3,0,{out:0.03}); cy(s,0.11,0.11,0.13,c[0],0,0.3,0); tor(s,0.64,0.018,c[1],0,0.3,0,MET); for(let i=0;i<4;i++){ const a=i/4*Math.PI; stick(s,[Math.cos(a)*0.6,0.3,Math.sin(a)*0.6],[-Math.cos(a)*0.6,0.3,-Math.sin(a)*0.6],0.03,c[0]); }
  for(let i=0;i<6;i++){ const a=i/6*TAU+0.26, x=Math.cos(a)*0.62, z=Math.sin(a)*0.62; cy(s,0.08,0.06,0.04,c[1],x,0.37,z,{out:0.01}); kerze(s,h.on(s),x,0.38,z,0.13+(i%3)*0.04,0xe8d8b0); } [0,1,2].forEach(i=>{ const a=i/3*TAU; kette(s,[Math.cos(a)*0.6,0.34,Math.sin(a)*0.6],[0,0.95,0],9,c[1]); }); h.top(0.95); h.an(t=>{ s.rotation.z=Math.sin(t*0.7)*0.015; s.rotation.y=Math.sin(t*0.2)*0.12; });
});
L(6,'oellampe','Öllämpchen','t',{r:0.34,h:0.42,c:0xffa840,i:0.7,R:3.6,fx:1,v:[[0xb8643a,0xe8c8a0],[0xb8843a,0x6a3a1a],[0x4a5a6a,0xb87a4a]]},(g,c,h)=>{
  cy(g,0.1,0.14,0.05,c[0],0,0.025,0); sp(g,0.19,c[0],-0.02,0.16,0,{s:[1.15,0.68,1]}); cy(g,0.07,0.07,0.04,c[1],-0.02,0.29,0,{out:0.01}); sp(g,0.035,c[1],-0.02,0.33,0,{out:0.01}); stick(g,[0.12,0.17,0],[0.3,0.24,0],0.045,c[0]); tor(g,0.09,0.02,c[1],-0.25,0.18,0,{r:[0,0,0]}); tor(g,0.19,0.012,c[1],-0.02,0.17,0,{out:0});
  const f=h.cone(0.045,0.16,0.31,0.345,0,{k:0.65}); h.flame(f); h.src(0.31,0.36,0,0.85);
});
L(6,'flasche','Tropfkerzen-Flasche','t',{r:0.22,h:0.95,c:0xffb060,i:0.75,R:3.8,fx:1,v:[[0x2f6a4a,0xf4e8d0],[0x6a2a3a,0xf0d8a0],[0x34507a,0xf4dcdc]]},(g,c,h)=>{
  add(g,lathe([[0.15,0],[0.155,0.3],[0.12,0.4],[0.055,0.5],[0.05,0.64],[0.065,0.66]],14),c[0],0,0,0,{out:0.03,m:{roughness:0.25,transparent:true,opacity:0.88}}); cy(g,0.14,0.14,0.02,c[0],0,0.01,0,{out:0}); bx(g,0.17,0.16,0.02,0xe8d8b0,0,0.2,0.148,{out:0.01});
  [[0.05,0.6,0,0.2],[-0.045,0.58,0.03,0.26],[0.01,0.56,0.06,0.18],[0.0,0.6,-0.05,0.22]].forEach(q=>{ stick(g,[q[0]*0.9,q[1]+0.06,q[2]*0.9],[q[0]*1.9,q[1]-q[3],q[2]*1.9],0.022,c[1]); sp(g,0.028,c[1],q[0]*1.9,q[1]-q[3],q[2]*1.9,{out:0.01}); }); kerze(g,h,0,0.63,0,0.18,c[1]);
});
L(6,'kessel','Glutkessel','b',{r:0.45,h:1.15,c:0xff7a2a,i:1,R:4.8,fx:1,beam:2,v:[[0x3a3a42,0x7a5030],[0x8a5a2a,0x3a3a42],[0x4a5a5a,0x9a6a3a]]},(g,c,h)=>{
  [0,1,2].forEach(i=>{ const a=i/3*TAU+0.5; stick(g,[Math.cos(a)*0.42,0,Math.sin(a)*0.42],[Math.cos(a)*0.05,1.12,Math.sin(a)*0.05],0.028,c[1]); }); add(g,new T.SphereGeometry(0.31,16,9,0,TAU,RX*0.75,Math.PI-RX*0.75),c[0],0,0.44,0,{out:0.03,m:{side:T.DoubleSide,metalness:0.3,roughness:0.6}}); tor(g,0.29,0.03,c[0],0,0.56,0); kette(g,[0.27,0.58,0],[0,1.05,0],6,c[0]); kette(g,[-0.27,0.58,0],[0,1.05,0],6,c[0]);
  h.cy(0.27,0.27,0.03,0,0.52,0,{k:0.35}); const B=[]; for(let i=0;i<7;i++){ const a=i*2.4, r=0.05+(i%3)*0.075; B.push(h.sp(0.05,Math.cos(a)*r,0.54,Math.sin(a)*r,{k:0.55,s:[1,0.6,1]})); } const F=[]; for(let i=0;i<5;i++) F.push(h.sp(0.014,0,0.6,0,{k:0.6}));
  h.src(0,0.62,0,1.3); h.an((t,dt,v)=>{ B.forEach((m,i)=>{ m.userData.glow.m=0.55+0.5*Math.sin(t*2.2+i*1.9); }); F.forEach((m,i)=>{ const k=(t*0.35+i*0.2)%1; m.visible=v>0.1; m.position.set(Math.sin(i*4+k*3)*0.14,0.56+k*0.6,Math.cos(i*3+k*2)*0.14); m.userData.glow.m=1-k; }); });
});
L(6,'hornlaterne','Horn-Laterne','w',{r:0.32,h:1.05,c:0xffb858,i:0.95,R:4.6,v:[[0x3a3a42,0x7a5030],[0x7a4a26,0x3a3a42],[0xb87a4a,0x4a3020]]},(g,c,h)=>{
  bx(g,0.12,0.4,0.05,c[1],0,0.82,0.025); stick(g,[0,0.92,0.04],[0,0.92,0.36],0.022,c[0]); stick(g,[0,0.68,0.04],[0,0.9,0.28],0.016,c[0]); const l=new T.Group(); l.position.set(0,0.9,0.34); g.add(l); stick(l,[0,0,0],[0,-0.12,0],0.008,c[0]); add(l,new T.ConeGeometry(0.18,0.14,8),c[0],0,-0.18,0); h.on(l).cy(0.13,0.13,0.32,0,-0.41,0,{k:0.4,seg:8,a:0.92}); for(let i=0;i<4;i++){ const a=i*RX+0.4; stick(l,[Math.cos(a)*0.14,-0.24,Math.sin(a)*0.14],[Math.cos(a)*0.14,-0.58,Math.sin(a)*0.14],0.012,c[0]); } cy(l,0.16,0.17,0.05,c[0],0,-0.6,0,{},8);
  h.src(0,0.49,0.36,1.15); h.an(t=>{ l.rotation.x=Math.sin(t*0.9)*0.04; l.rotation.z=Math.cos(t*1.1)*0.05; });
});
L(6,'kellen','Kellen-Leuchter','d',{r:0.55,h:1.2,c:0xffc070,i:1.05,R:5.4,fx:1,v:[[0xb87a4a,0x4a3020],[0x9aa4b0,0x7a5030],[0x4a4a52,0xb8843a]]},(g,c,h)=>{
  stick(g,[-0.5,1.05,0],[0.5,1.05,0],0.035,c[1]); [-1,1].forEach(k=>kette(g,[k*0.36,1.07,0],[0,1.2,0],5,0x3a3a42)); const S=[];
  [[-0.42,0.7,0.05],[-0.14,0.88,-0.05],[0.15,0.64,0.06],[0.42,0.82,-0.04]].forEach((q,i)=>{ const p=new T.Group(); p.position.set(q[0],1.03,q[2]); g.add(p); stick(p,[0,0,0],[0,-q[1]+0.08,-0.09],0.014,c[0]); add(p,new T.SphereGeometry(0.115,14,7,0,TAU,RX,RX),c[0],0,-q[1]+0.09,0,{out:0.02,m:{side:T.DoubleSide,metalness:0.18,roughness:0.35}}); cy(p,0.07,0.07,0.04,0xf4ead0,0,-q[1]+0.04,0,{out:0}); const f=h.on(p).cone(0.035,0.12,0,-q[1]+0.13,0,{k:0.7}); h.flame(f); h.src(q[0],1.03-q[1]+0.13,q[2],0.6); S.push(p); });
  h.top(1.2); h.an(t=>S.forEach((p,i)=>{ p.rotation.z=Math.sin(t*1.2+i*1.3)*0.06; }));
});

/* ================= 7 Thronsaal: Gold, Löwen, Buntglas ================= */
L(7,'loewe','Löwenkopf-Feuerschale','w',{r:0.42,h:1.4,c:0xff9a3a,i:1.15,R:5.6,fx:1,v:[[0xe0ae4c,0x8a5a28],[0xa2aabb,0x4a4e60],[0xb8863e,0x8a1f33]]},(g,c,h)=>{
  for(let i=0;i<13;i++){ const a=i/13*TAU; sp(g,0.105,c[1],Math.cos(a)*0.27,1.02+Math.sin(a)*0.27,0.06,{s:[1,1,0.6],out:0.02}); } sp(g,0.23,c[0],0,1.03,0.1,{s:[1,1,0.75]}); [-0.07,0.07].forEach(x=>sp(g,0.085,c[0],x,0.94,0.25,{s:[1,0.8,0.8],out:0.02})); sp(g,0.04,0x3a2418,0,1.0,0.32,{s:[1.3,0.8,0.6],out:0}); [-0.09,0.09].forEach(x=>{ h.sp(0.03,x,1.1,0.25,{k:0.4}); sp(g,0.06,c[0],x*2,1.25,0.1,{out:0.015}); });
  add(g,new T.TorusGeometry(0.13,0.02,6,18),c[1],0,0.8,0.3,{out:0.01}); [-1,1].forEach(k=>kette(g,[k*0.11,0.74,0.3],[k*0.2,0.3,0.32],5,0x3a3a46)); add(g,new T.SphereGeometry(0.24,16,8,0,TAU,RX,RX),c[0],0,0.29,0.32,{out:0.02,m:{side:T.DoubleSide,roughness:0.4}}); tor(g,0.24,0.02,c[1],0,0.29,0.32);
  [[0,0.44,0.34,0.1,0.34],[0.1,0.39,0.32,0.065,0.22],[-0.1,0.39,0.33,0.065,0.22]].forEach((q,i)=>h.flame(h.cone(q[3],q[4],q[0],q[1],q[2],{k:i?0.35:0.65}))); h.src(0,0.45,0.38,1.3);
});
L(7,'koenigsluster','Königs-Kronleuchter','d',{r:1.0,h:1.9,c:0xffc878,i:1.7,R:8.5,v:[[0xd9a84a,0xa81f33],[0xc8d0dc,0x2f4fa0],[0x8a5a2a,0x2a7a56]]},(g,c,h)=>{
  const s=new T.Group(); g.add(s); cy(s,0.07,0.07,1.45,c[0],0,1.05,0,MET); sp(s,0.16,c[0],0,0.32,0,MET); sp(s,0.08,c[1],0,0.12,0); [[0.9,0.5,8],[0.58,1.0,6],[0.28,1.45,3]].forEach((q,k)=>{ tor(s,q[0],0.04,c[0],0,q[1],0,Object.assign({out:0.025},MET)); for(let i=0;i<q[2];i++){ const a=i/q[2]*TAU+k*0.3, x=Math.cos(a)*q[0], z=Math.sin(a)*q[0]; stick(s,[0,q[1],0],[x,q[1],z],0.016,c[0]); cy(s,0.08,0.05,0.05,c[0],x,q[1]+0.05,z,{out:0.01}); kerze(s,h.on(s),x,q[1]+0.07,z,0.16); if(k<2&&i%2===0) sp(s,0.045,c[1],x,q[1]-0.09,z,{out:0.01,m:{roughness:0.2,emissive:c[1],emissiveIntensity:0.25}}); } });
  [0,1,2,3].forEach(i=>{ const a=i*RX+0.4; stick(s,[Math.cos(a)*0.9,0.5,Math.sin(a)*0.9],[0,1.75,0],0.01,c[0]); }); h.top(1.8); h.an(t=>{ s.rotation.y=Math.sin(t*0.18)*0.2; });
});
L(7,'buntglas','Buntglas-Laterne','t',{r:0.34,h:0.9,c:0xffe0b0,i:0.95,R:7,pat:7,v:[[0x3a3a46,0xd9a84a],[0xa8803a,0x2a2a35],[0x5a5a6a,0xa81f33]]},(g,c,h)=>{
  cy(g,0.28,0.32,0.08,c[0],0,0.04,0,{},6); const C=[0xe0364a,0x3a7ae0,0xf2c14e,0x3ab86a,0xa04ac8,0xf07a3a]; for(let i=0;i<6;i++){ const a=(i+0.5)/6*TAU, p=new T.Group(); p.rotation.y=a; g.add(p); h.on(p).bx(0.25,0.25,0.02,0,0.24,0.225,{k:0.12,c:C[i]}); h.on(p).bx(0.25,0.22,0.02,0,0.49,0.225,{k:0.12,c:C[(i+2)%6]}); add(p,new T.BoxGeometry(0.02,0.52,0.03),c[0],0.13,0.35,0.225,{out:0.01}); }
  [0.1,0.37,0.61].forEach(y=>add(g,new T.TorusGeometry(0.255,0.018,5,6),c[0],0,y,0,{r:[RX,0,0],out:0})); add(g,new T.ConeGeometry(0.33,0.2,6),c[0],0,0.71,0); sp(g,0.05,c[1],0,0.84,0); h.src(0,0.37,0,1.25);
});
L(7,'ritter','Ritter-Laterne','b',{r:0.5,h:2.2,c:0xffd08a,i:1.15,R:5.6,v:[[0x8d96a8,0xa81f33],[0x4a4a58,0x2f4fa0],[0xc8a04a,0x2a7a56]]},(g,c,h)=>{
  bx(g,0.75,0.12,0.6,0x46425a,0,0.06,0); [-0.13,0.13].forEach(x=>{ cy(g,0.09,0.08,0.75,c[0],x,0.5,0,MET); sp(g,0.1,c[0],x,0.55,0.03,MET); bx(g,0.15,0.09,0.28,c[0],x,0.16,0.05,MET); }); bx(g,0.52,0.6,0.32,c[0],0,1.15,0,MET); bx(g,0.3,0.45,0.02,c[1],0,1.12,0.17,{out:0.01}); add(g,new T.OctahedronGeometry(0.08),0xd9a84a,0,1.15,0.19,{s:[1,1.3,0.3],out:0}); [-1,1].forEach(k=>sp(g,0.14,c[0],k*0.33,1.38,0,MET));
  sp(g,0.18,c[0],0,1.68,0,Object.assign({s:[1,1.1,1]},MET)); bx(g,0.26,0.04,0.05,0x1a1a24,0,1.7,0.165,{out:0}); h.bx(0.05,0.025,0.02,-0.06,1.7,0.19,{k:0.5}); h.bx(0.05,0.025,0.02,0.06,1.7,0.19,{k:0.5}); add(g,new T.ConeGeometry(0.06,0.32,7),c[1],0,1.98,-0.05,{r:[-0.35,0,0]}); stick(g,[-0.36,1.36,0],[-0.4,0.92,0.12],0.065,c[0]); stick(g,[0.36,1.36,0],[0.44,1.35,0.4],0.065,c[0]); sp(g,0.08,c[0],0.44,1.36,0.44,MET);
  const l=new T.Group(); l.position.set(0.44,1.34,0.46); g.add(l); stick(l,[0,0,0],[0,-0.14,0],0.01,0x3a3a46); cy(l,0.03,0.13,0.08,0x3a3a46,0,-0.18,0,{},6); h.on(l).cy(0.11,0.1,0.26,0,-0.35,0,{k:0.55,seg:6,a:0.92}); cy(l,0.13,0.11,0.04,0x3a3a46,0,-0.5,0,{},6); h.src(0.44,0.99,0.46,1.25); h.an(t=>{ l.rotation.z=Math.sin(t*1.0)*0.07; });
});
L(7,'krone','Strahlende Krone','t',{r:0.32,h:0.62,c:0xffe08a,i:0.9,R:5.4,pat:5,beam:2,v:[[0xa81f33,0xe8b83a],[0x2f4fa0,0xd8dce4],[0x6a3a8a,0xe8b83a]]},(g,c,h)=>{
  bx(g,0.56,0.12,0.56,c[0],0,0.06,0,{out:0.03}); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>sp(g,0.045,c[1],p[0]*0.28,0.06,p[1]*0.28,{out:0.015})); const k=new T.Group(); k.position.y=0.17; g.add(k); add(k,new T.CylinderGeometry(0.2,0.19,0.1,18,1,true),c[1],0,0.04,0,{out:0.02,m:{metalness:0.2,roughness:0.3,side:T.DoubleSide}});
  for(let i=0;i<6;i++){ const a=i/6*TAU; add(k,new T.ConeGeometry(0.055,0.2,4),c[1],Math.cos(a)*0.2,0.17,Math.sin(a)*0.2,MET); h.on(k).sp(0.03,Math.cos(a)*0.2,0.29,Math.sin(a)*0.2,{k:0.7}); h.on(k).oct(0.032,Math.cos(a+0.52)*0.2,0.045,Math.sin(a+0.52)*0.2,{k:0.2,c:[0xe0364a,0x3a7ae0,0x3ab86a][i%3]}); } h.on(k).sp(0.09,0,0.06,0,{k:0.95}); h.src(0,0.26,0,1.25);
  h.an((t,dt,v)=>{ k.rotation.y+=dt*0.35*Math.min(1,v*2); k.position.y=0.17+Math.min(1,v)*(0.07+Math.sin(t*1.1)*0.025); });
});
L(7,'schild','Schild-Leuchter','w',{r:0.48,h:1.25,c:0xffb860,i:1.05,R:5,v:[[0xa81f33,0xd9a84a],[0x2f4fa0,0xc8d0dc],[0x2a7a56,0xd9a84a]]},(g,c,h)=>{
  h.cy(0.44,0.44,0.02,0,0.72,0.02,{k:0.45,r:[RX,0,0],a:0.7,seg:26}); const s=new T.Shape(); s.moveTo(-0.32,0.36); s.lineTo(0.32,0.36); s.lineTo(0.32,0); s.quadraticCurveTo(0.28,-0.3,0,-0.45); s.quadraticCurveTo(-0.28,-0.3,-0.32,0); s.lineTo(-0.32,0.36); add(g,new T.ExtrudeGeometry(s,{depth:0.05,bevelEnabled:false}),c[1],0,0.76,0.08,{out:0.02}); add(g,new T.ExtrudeGeometry(s,{depth:0.05,bevelEnabled:false}),c[0],0,0.76,0.1,{s:[0.84,0.84,1],out:0}); bx(g,0.08,0.62,0.02,c[1],0,0.74,0.155,{out:0}); bx(g,0.5,0.08,0.02,c[1],0,0.84,0.155,{out:0});
  stick(g,[-0.36,0.2,0.2],[0.36,0.2,0.2],0.025,c[1]); stick(g,[0,0.28,0.05],[0,0.2,0.2],0.025,c[1]); [-0.34,0,0.34].forEach(x=>{ cy(g,0.075,0.05,0.04,c[1],x,0.23,0.2,{out:0.01}); kerze(g,h,x,0.25,0.2,x?0.13:0.1); });
});
L(7,'schellen','Schellen-Girlande','d',{r:0.75,h:1.05,c:0xffd070,i:0.95,R:5.4,fx:3,v:[[0xd83a3a,0x3ab86a],[0xa04ac8,0xf2c14e],[0x3a6ad8,0xf4ece0]]},(g,c,h)=>{
  stick(g,[-0.7,1.0,0],[0.7,1.0,0],0.03,0xd9a84a); [-0.72,0.72].forEach(x=>sp(g,0.06,0xd9a84a,x,1.0,0)); const S=[]; for(let i=0;i<7;i++){ const x=-0.6+i*0.2, l=0.3+((i*3)%4)*0.12, p=new T.Group(); p.position.set(x,1.0,0); g.add(p); stick(p,[0,0,0],[0,-l,0],0.012,i%2?c[0]:c[1]); add(p,new T.ConeGeometry(0.075,0.1,6),i%2?c[0]:c[1],0,-l,0,{out:0.015}); h.on(p).sp(0.085,0,-l-0.1,0,{k:0.5,hue:0}); bx(p,0.1,0.014,0.175,0x5a3a1a,0,-l-0.11,0,{out:0}); if(i%2===0||i===3) h.src(x,0.9-l,0,0.65); S.push(p); }
  h.top(1.0); h.an(t=>S.forEach((p,i)=>{ p.rotation.z=Math.sin(t*1.3+i*0.8)*0.1; }));
});

/* ================= 8 Schmiede: Glut, Eisen, Hof ================= */
L(8,'grubenlampe','Grubenlampe','t',{r:0.24,h:0.85,c:0xffc060,i:0.95,R:4.6,v:[[0xa87a3a,0x3a3a42],[0x6a707c,0xb84a2a],[0x3a3a42,0xa87a3a]]},(g,c,h)=>{
  cy(g,0.19,0.21,0.2,c[0],0,0.1,0,MET,14); tor(g,0.2,0.016,c[1],0,0.2,0); h.cy(0.12,0.12,0.24,0,0.33,0,{k:0.4,a:0.75}); const f=h.cone(0.045,0.16,0,0.32,0,{k:0.9}); h.flame(f); for(let i=0;i<5;i++){ const a=i/5*TAU; stick(g,[Math.cos(a)*0.17,0.2,Math.sin(a)*0.17],[Math.cos(a)*0.17,0.48,Math.sin(a)*0.17],0.013,c[1]); } cy(g,0.13,0.18,0.14,c[0],0,0.54,0,MET,14); cy(g,0.08,0.08,0.05,c[1],0,0.63,0); tor(g,0.1,0.014,c[1],0,0.72,0,{r:[0,0,0]}); h.src(0,0.34,0,1.05);
});
L(8,'schwert','Glühendes Schwert','b',{r:0.45,h:1.95,c:0xff6a2a,i:1.05,R:5,fx:2,v:[[0x6a6e78,0xa87a3a],[0x4a4450,0xc8d0dc],[0x7a6a5a,0xb84a2a]]},(g,c,h)=>{
  [[0,0.18,0,0.42],[0.26,0.12,0.12,0.24],[-0.25,0.12,0.1,0.22],[0.02,0.12,0.28,0.2]].forEach((q,i)=>add(g,new T.DodecahedronGeometry(q[3]),c[0],q[0],q[1],q[2],{s:[1,0.72,0.9],r:[0,i,0],m:{flatShading:true}})); h.bx(0.13,0.95,0.035,0,0.88,0,{k:0.35}); h.bx(0.04,0.95,0.05,0,0.88,0,{k:0.9}); [[0.1,0.42,0.18,0.5],[-0.12,0.4,0.2,-0.6],[0.02,0.36,0.3,0]].forEach(q=>h.bx(0.025,0.2,0.02,q[0],q[1]-0.03,q[2],{k:0.3,r:[-0.4,0,q[3]]}));
  bx(g,0.5,0.07,0.09,c[1],0,1.38,0,MET); [-0.26,0.26].forEach(x=>sp(g,0.05,c[1],x,1.38,0,MET)); cy(g,0.035,0.035,0.34,0x5a3422,0,1.58,0); [1.5,1.58,1.66].forEach(y=>cy(g,0.04,0.04,0.02,c[1],0,y,0,{out:0})); sp(g,0.07,c[1],0,1.8,0,MET); const F=[]; for(let i=0;i<6;i++) F.push(h.sp(0.013,0,0.6,0,{k:0.6}));
  h.src(0,0.75,0.05,1.2); h.src(0,1.15,0.05,0.8); h.an((t,dt,v)=>F.forEach((m,i)=>{ const k=(t*0.4+i/6)%1; m.visible=v>0.1; m.position.set(Math.sin(i*5+k*4)*0.14,0.5+k*1.3,Math.cos(i*4+k*3)*0.14); m.userData.glow.m=1-k; }));
});
L(8,'feuerkorb','Ketten-Feuerkorb','d',{r:0.45,h:1.35,c:0xff8a30,i:1.25,R:6,fx:1,v:[[0x3a3a42,0x4a3020],[0x6a4a30,0x3a3a42],[0x7a7e88,0x5a3422]]},(g,c,h)=>{
  const s=new T.Group(); g.add(s); [[0.24,0.1],[0.33,0.28],[0.38,0.45]].forEach(q=>tor(s,q[0],0.02,c[0],0,q[1],0)); for(let i=0;i<8;i++){ const a=i/8*TAU; stick(s,[Math.cos(a)*0.16,0.02,Math.sin(a)*0.16],[Math.cos(a)*0.39,0.5,Math.sin(a)*0.39],0.018,c[0]); } cy(s,0.18,0.14,0.04,c[0],0,0.03,0); [0.3,1.4,2.5].forEach((a,i)=>stick(s,[Math.cos(a)*0.24,0.14+i*0.07,Math.sin(a)*0.24],[-Math.cos(a)*0.24,0.16+i*0.07,-Math.sin(a)*0.24],0.05,c[1]));
  [[0,0.55,0,0.15,0.5],[0.12,0.48,0.06,0.1,0.34],[-0.12,0.46,-0.04,0.1,0.32],[0.02,0.45,0.13,0.08,0.28]].forEach((q,i)=>{ const f=h.on(s).cone(q[3],q[4],q[0],q[1],q[2],{k:i?0.3:0.6}); h.flame(f); }); [0,1,2].forEach(i=>{ const a=i/3*TAU; kette(s,[Math.cos(a)*0.38,0.48,Math.sin(a)*0.38],[0,1.3,0],11,c[0]); }); h.src(0,0.5,0,1.7); h.top(1.3); h.an(t=>{ s.rotation.z=Math.sin(t*0.8)*0.03; s.rotation.x=Math.cos(t*0.65)*0.025; });
});
L(8,'hufeisen','Hufeisen-Leuchter','w',{r:0.42,h:1.0,c:0xffb060,i:0.85,R:4.4,fx:1,v:[[0x5a5e6a,0x7a5030],[0xa87a3a,0x4a3020],[0x3a3a42,0xb84a2a]]},(g,c,h)=>{
  bx(g,0.7,0.12,0.06,c[1],0,0.88,0.03); bx(g,0.12,0.8,0.06,c[1],0,0.52,0.03); add(g,new T.TorusGeometry(0.24,0.06,6,16,Math.PI*1.3),c[0],0,0.56,0.1,{r:[0,0,Math.PI*0.85+Math.PI],s:[1,1.15,0.6],out:0.025,m:MET.m}); [0.55,1.2,1.95,2.6].forEach(a=>sp(g,0.02,0x1a1a22,Math.cos(a+Math.PI)*0.24,0.56+Math.sin(a+Math.PI)*0.27,0.14,{out:0}));
  stick(g,[-0.3,0.18,0.18],[0.3,0.18,0.18],0.028,c[0]); stick(g,[0,0.3,0.05],[0,0.18,0.18],0.024,c[0]); [-0.28,0.28].forEach(x=>{ cy(g,0.08,0.06,0.04,c[0],x,0.21,0.18); kerze(g,h,x,0.23,0.18,0.2,0xe8d8b0); });
});
L(8,'glutkugel','Funkenkugel','t',{r:0.32,h:0.62,c:0xff8a3a,i:0.9,R:6.5,pat:4,v:[[0x3a3a42,0xa87a3a],[0x6a3a26,0x3a3a42],[0x7a7e88,0xb84a2a]]},(g,c,h)=>{
  [0,1,2].forEach(i=>{ const a=i/3*TAU; stick(g,[Math.cos(a)*0.26,0,Math.sin(a)*0.26],[Math.cos(a)*0.16,0.14,Math.sin(a)*0.16],0.025,c[1]); }); tor(g,0.18,0.022,c[1],0,0.13,0); const s=new T.Group(); s.position.y=0.35; g.add(s); h.on(s).sp(0.21,0,0,0,{k:0.35});
  for(let i=0;i<4;i++) add(s,new T.TorusGeometry(0.235,0.026,5,20),c[0],0,0,0,{r:[0,i*Math.PI/4,0],out:0.01}); [-0.13,0,0.13].forEach(y=>add(s,new T.TorusGeometry(Math.sqrt(0.235*0.235-y*y),0.024,5,20),c[0],0,y,0,{r:[RX,0,0],out:0.01})); sp(s,0.045,c[1],0,0.25,0); h.src(0,0.35,0,1.15); h.an((t,dt,v)=>{ s.rotation.y+=dt*0.15; });
});
L(8,'wegelaterne','Hoflaterne','b',{r:0.4,h:2.5,c:0xffd890,i:1.2,R:6,beam:1,v:[[0x5a4030,0x3a3a42],[0x3a3a42,0xa87a3a],[0x7a5a3a,0x2f5a4a]]},(g,c,h)=>{
  add(g,new T.DodecahedronGeometry(0.28),0x7a7680,0,0.08,0,{s:[1.1,0.5,1],m:{flatShading:true}}); bx(g,0.13,2.35,0.13,c[0],0,1.2,0); bx(g,0.75,0.1,0.1,c[0],0.26,2.26,0); stick(g,[0.02,1.85,0],[0.4,2.22,0],0.035,c[0]); bx(g,0.5,0.17,0.05,c[0],-0.08,1.5,0.09,{r:[0,0,0.06]}); add(g,new T.ConeGeometry(0.1,0.12,3),c[0],0.22,1.52,0.09,{r:[RX,0,-RX],s:[1,1,0.6],out:0.01});
  const l=new T.Group(); l.position.set(0.54,2.2,0); g.add(l); kette(l,[0,0,0],[0,-0.14,0],3,c[1]); add(l,new T.ConeGeometry(0.2,0.14,4),c[1],0,-0.2,0,{r:[0,0.785,0]}); h.on(l).bx(0.2,0.28,0.2,0,-0.42,0,{k:0.55,a:0.92}); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>stick(l,[p[0]*0.11,-0.27,p[1]*0.11],[p[0]*0.11,-0.57,p[1]*0.11],0.013,c[1])); bx(l,0.27,0.04,0.27,c[1],0,-0.58,0); h.src(0.54,1.78,0,1.35); h.an(t=>{ l.rotation.z=Math.sin(t*1.1)*0.08; l.rotation.x=Math.cos(t*0.8)*0.05; });
});
L(8,'lavastein','Lavastein','t',{r:0.34,h:0.52,c:0xff5a2a,i:0.7,R:3.8,fx:2,v:[[0x2e2a30,0x3e383e],[0x4a3a36,0x5a4a44],[0x3a4048,0x4c545e]]},(g,c,h)=>{
  h.geo(new T.IcosahedronGeometry(0.245,1),0,0.24,0,{k:0.25,s:[1.15,0.92,1]}); [[1,0.2,0.3],[-0.9,0.3,0.4],[0.2,1,0.3],[0.3,0.1,1],[-0.4,0.6,0.8],[0.7,0.8,-0.3],[-0.6,-0.1,-0.8],[-0.7,0.9,-0.1],[0.7,-0.3,0.8],[-0.8,-0.4,0.6],[0.5,0.2,-0.9]].forEach((d,i)=>{ const v=new T.Vector3(...d).normalize(); const m=add(g,new T.DodecahedronGeometry(0.105+(i%3)*0.014),i%2?c[0]:c[1],v.x*0.225,0.24+v.y*0.18,v.z*0.2,{s:[1,1,0.55],out:0.015,m:{flatShading:true,roughness:1}}); m.lookAt(new T.Vector3(v.x*3,0.24+v.y*3,v.z*3)); });
  h.src(0,0.26,0,1);
});

/* ================= 9 Zauberturm: Magie ================= */
L(9,'kristalle','Leuchtkristalle','t',{r:0.32,h:0.8,c:0x9a7aff,i:0.85,R:4.4,fx:2,v:[[0x4a4660,0x6a6684],[0x3a5a5a,0x5a8080],[0x6a5a3a,0x9a8450]]},(g,c,h)=>{
  add(g,new T.DodecahedronGeometry(0.27),c[0],0,0.07,0,{s:[1.1,0.42,0.95],m:{flatShading:true}}); [[0,0.4,0,0.11,0.62,0,0],[0.14,0.3,0.06,0.075,0.42,-0.4,0],[-0.14,0.28,0.05,0.08,0.4,0.45,0],[0.03,0.23,0.17,0.06,0.3,0.05,0.5],[-0.05,0.27,-0.14,0.06,0.36,0.1,-0.45]].forEach((q,i)=>{ const p=new T.Group(); p.position.set(q[0],q[1],q[2]); p.rotation.set(q[6],0,q[5]); g.add(p); h.on(p).cy(q[3],q[3]*0.75,q[4]*0.75,0,-q[4]*0.1,0,{k:0.2+(i%2)*0.2,seg:6,a:0.93,hue:i*0.035}); h.on(p).cone(q[3],q[4]*0.32,0,q[4]*0.435,0,{k:0.6,seg:6,hue:i*0.035}); }); h.src(0,0.42,0,1.2);
});
L(9,'schwebekerzen','Schwebende Kerzen','d',{r:0.65,h:1.3,c:0xffc478,i:1.1,R:6,fx:1,frei:true,v:[[0xf6ead0,0xe8d8b0],[0xd8c8f4,0xb8a0e0],[0xc8e8e4,0x9ac8c4]]},(g,c,h)=>{
  const S=[]; [[0,0.35,0,0.3],[0.42,0.55,0.12,0.22],[-0.4,0.28,0.18,0.26],[0.2,0.85,-0.3,0.2],[-0.28,0.8,-0.22,0.24],[0.12,0.05,0.42,0.2],[-0.1,1.05,0.1,0.16]].forEach((q,i)=>{ const p=new T.Group(); p.position.set(q[0],q[1],q[2]); g.add(p); kerze(p,h.on(p),0,0,0,q[3],i%2?c[1]:c[0]); S.push([p,q[1],i]); });
  h.an(t=>S.forEach(q=>{ q[0].position.y=q[1]+Math.sin(t*0.8+q[2]*1.9)*0.06; q[0].rotation.z=Math.sin(t*0.6+q[2])*0.03; }));
});
L(9,'planeten','Planeten-Mobile','d',{r:0.65,h:1.0,c:0xffd86b,i:1.05,R:6.4,pat:1,v:[[0xd9b44a,0x3a3a8a],[0xc8d0dc,0x7a4ab0],[0xb87a4a,0x3a9a9a]]},(g,c,h)=>{
  h.sp(0.16,0,0.45,0,{k:0.6}); stick(g,[0,0.55,0],[0,0.95,0],0.014,c[0]); const O=[]; [[0.28,0.05,0x9ac4ff,0.9,0.2],[0.42,0.075,0xff9a6a,0.6,-0.25],[0.58,0.1,0x8ae0b0,0.38,0.12]].forEach((q,i)=>{ const p=new T.Group(); p.position.y=0.45; p.rotation.x=q[4]; g.add(p); tor(p,q[0],0.008,c[0],0,0,0,{out:0}); const r=new T.Group(); p.add(r); h.on(r).sp(q[1],q[0],0,0,{k:0.25,c:q[2],dim:0.9}); if(i===2) h.on(r).tor(q[1]*1.7,0.012,q[0],0,0,{k:0.5,flat:true}); r.rotation.y=i*2; O.push([r,q[3]]); });
  h.src(0,0.45,0,1.35); h.top(0.95); h.an((t,dt,v)=>O.forEach(q=>{ q[0].rotation.y+=dt*q[1]*Math.min(1,v*1.5); }));
});
L(9,'runenstein','Runenstein','b',{r:0.45,h:2.0,c:0x5ae0ff,i:1.05,R:5.4,v:[[0x5a5a6e,0x46465a],[0x3a3a4a,0x2c2c3a],[0x6a6456,0x524c40]]},(g,c,h)=>{
  add(g,new T.CylinderGeometry(0.24,0.38,1.8,5),c[0],0,0.92,0,{r:[0.02,0.3,0.03],s:[1,1,0.75],m:{flatShading:true}}); add(g,new T.ConeGeometry(0.24,0.22,5),c[0],0.03,1.92,0.02,{r:[0,0.3,0],s:[1,1,0.75],m:{flatShading:true}}); [[0.38,0.08,0.18],[-0.36,0.07,0.15],[0.1,0.07,0.34]].forEach((q,i)=>add(g,new T.DodecahedronGeometry(0.15),c[1],...q,{s:[1,0.7,1],r:[i,i,0],m:{flatShading:true}}));
  const R=[]; [[0.45,[[0,-1,0,1],[0,1,0.7,0.3],[0,0,0.7,-0.6]]],[0.8,[[-0.6,-1,0,1],[0.6,-1,0,1],[-0.35,-0.1,0.35,-0.1]]],[1.15,[[-0.5,1,-0.5,-1],[-0.5,1,0.5,0.2],[0.5,0.2,-0.5,-0.4]]],[1.5,[[0,1,0,-1],[-0.6,0.5,0.6,0.5],[-0.4,-0.4,0.4,-0.8]]]].forEach((q,i)=>{ const z=0.325-q[0]*0.075, a=[]; q[1].forEach(l=>a.push(h.stick([l[0]*0.09,q[0]+l[1]*0.12,z],[l[2]*0.09,q[0]+l[3]*0.12,z],0.017,{k:0.45}))); R.push(a); });
  h.src(0,0.9,0.32,1.2); h.src(0,1.45,0.28,0.8); h.an(t=>R.forEach((a,i)=>a.forEach(m=>{ m.userData.glow.m=0.5+0.65*Math.max(0,Math.sin(t*1.3-i*0.9)); })));
});
L(9,'traenke','Trank-Regal','w',{r:0.6,h:0.85,c:0x8affa0,i:0.8,R:4.2,v:[[0x5a3a22,0xd9b44a],[0x3a3a6a,0xc8d0dc],[0x4a4a3a,0xb87a4a]]},(g,c,h)=>{
  bx(g,1.12,0.07,0.34,c[0],0,0.18,0.18); [-0.42,0.42].forEach(x=>{ stick(g,[x,0.02,0.04],[x,0.15,0.28],0.022,c[1]); }); const B=[]; const fl=(x,r,col,k,y2)=>{ if(k===0) h.sp(r,x,0.22+r,0.18,{k:0.35,c:col}); else if(k===1) h.geo(new T.ConeGeometry(r*1.15,r*2.3,14),x,0.22+r*1.1,0.18,{k:0.35,c:col}); else h.cy(r*0.75,r*0.75,r*2.2,x,0.22+r*1.1,0.18,{k:0.35,c:col}); cy(g,0.035,0.035,0.14,0xdfeee8,x,y2,0.18,{out:0.01,m:{transparent:true,opacity:0.6}}); cy(g,0.042,0.036,0.05,0xb88a5a,x,y2+0.08,0.18,{out:0.01}); for(let i=0;i<3;i++) B.push([h.sp(0.014,x,0.3,0.18,{k:0.9,c:col}),x,i,y2]); h.src(x,0.22+r,0.24,0.75); };
  fl(-0.36,0.14,0x7affa0,0,0.54); fl(0.02,0.15,0xff7ad8,1,0.58); fl(0.37,0.12,0x6ac8ff,2,0.55); h.an((t,dt,v)=>B.forEach(q=>{ const k=(t*0.3+q[2]/3+q[1])%1; q[0].visible=v>0.08; q[0].position.set(q[1]+Math.sin(t*2+q[2]*2)*0.03,q[3]+0.1+k*0.28,0.18); q[0].userData.glow.m=1-k; }));
});
L(9,'irrlicht','Irrlicht im Käfig','t',{r:0.28,h:0.9,c:0x7af0ff,i:0.85,R:4.8,fx:2,v:[[0xd9b44a,0x3a3a8a],[0x4a4a5a,0x7a4ab0],[0xb87a4a,0x3a9a9a]]},(g,c,h)=>{
  cy(g,0.24,0.27,0.08,c[1],0,0.04,0,{},16); tor(g,0.235,0.018,c[0],0,0.09,0,MET); for(let i=0;i<10;i++){ const a=i/10*TAU, x=Math.cos(a), z=Math.sin(a); stick(g,[x*0.23,0.09,z*0.23],[x*0.23,0.5,z*0.23],0.009,c[0]); stick(g,[x*0.23,0.5,z*0.23],[x*0.12,0.68,z*0.12],0.009,c[0]); stick(g,[x*0.12,0.68,z*0.12],[0,0.73,0],0.009,c[0]); } tor(g,0.23,0.012,c[0],0,0.34,0,{out:0}); tor(g,0.06,0.012,c[0],0,0.8,0,{r:[0,0,0]});
  const w=h.sp(0.07,0,0.35,0,{k:0.75}), T_=[]; for(let i=0;i<6;i++) T_.push(h.sp(0.045-i*0.006,0,0.35,0,{k:0.4,a:0.7-i*0.1})); const s=h.src(0,0.35,0,1.05); const P=t=>[Math.sin(t*1.3)*0.11,0.36+Math.sin(t*2.1)*0.12,Math.cos(t*1.7)*0.11]; h.an(t=>{ w.position.set(...P(t)); s.p.set(...P(t)); T_.forEach((m,i)=>m.position.set(...P(t-0.09*(i+1)))); });
});
L(9,'portal','Zauberportal','w',{r:0.6,h:1.35,c:0xb06aff,i:1,R:5.4,pat:3,v:[[0x5a5a6e,0xd9b44a],[0x3a3a6a,0x3a9a9a],[0x6a5a4a,0xc8d0dc]]},(g,c,h)=>{
  for(let i=0;i<14;i++){ const a=i/14*TAU; bx(g,0.2,0.16,0.14,c[0],Math.cos(a)*0.52,0.67+Math.sin(a)*0.52,0.07,{r:[0,0,a+RX],out:0.02}); } [0,1,2,3].forEach(i=>{ const a=i*RX+0.785; add(g,new T.OctahedronGeometry(0.06),c[1],Math.cos(a)*0.52,0.67+Math.sin(a)*0.52,0.16,{out:0.01}); });
  h.cy(0.44,0.44,0.02,0,0.67,0.04,{k:0.05,dim:0.55,r:[RX,0,0],seg:28}); const s=new T.Group(); s.position.set(0,0.67,0.065); g.add(s); for(let j=0;j<3;j++) for(let i=0;i<9;i++){ const a=j/3*TAU+i*0.42, r=0.06+i*0.042; h.on(s).sp(0.055-i*0.003,Math.cos(a)*r,Math.sin(a)*r,0.0,{k:0.75-i*0.06,s:[1.2,1.2,0.25],hue:i*0.018}); } h.src(0,0.67,0.15,1.6); h.an((t,dt,v)=>{ s.rotation.z-=dt*0.9*Math.min(1.2,v*1.5); });
});
for(const n in window.HSM_RAUM||{}) if(HSM_RAUM[n].lichter) HSM_RAUM[n].lichter((...q)=>L(+n,...q),{tor,lathe,MET,kerze,kette,RX});
return list;
})();
