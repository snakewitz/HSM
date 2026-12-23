'use strict';
/* =========================================================
   Türen: jeder Raum hat eine Tür, logisch zum Grundriss gesetzt.
   Drei Arten:  Zimmertür (Dachzimmer, Wohnzimmer, Spa-Bad),
                Sondertür (Diner-Schwingtür, Baumhaus-Falltür),
                Rundbogentür der Burg (alle Burgräume).
   Jede Tür sieht anders aus. Anklicken öffnet sie kurz (dahinter ein
   kleiner Blick in den Flur/Gang), mit eigenem Klang; das Tier schaut nach.
   Wird beim Bauen des Raums gesetzt (vor dem Raum-Thema, das sie mitfärbt).
   Vor der Tür bleibt der Boden frei, an der Wand daneben hängt nichts.
   ========================================================= */
(()=>{
const RX=Math.PI/2;
const pix=(w,h,draw)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; const g=c.getContext('2d'); draw(g,w,h); const t=new T.CanvasTexture(c); t.magFilter=T.NearestFilter; t.minFilter=T.NearestFilter; return t; };
const flat=(t,w,h)=>new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}));
const R=(g,c,x,y,w,h)=>{ g.fillStyle=c; g.fillRect(x,y,w,h); };

/* ---------- Blick hinter die Tür: kleine Szenen in Zentralperspektive ---------- */
// Raum hinter der Türöffnung: x quer (Öffnung −0,5…0,5), y hoch (0…1,5), z in die Tiefe (0 = Türebene)
function rng(seed){ let s=seed; return ()=>((s=(s*16807)%2147483647)/2147483647); }
function V(g,W,H,o={}){
  const ey=o.ey??0.78, f=o.f??0.9, HH=1.5, fk=o.fk??0.22, fog=new T.Color(o.fog??0);
  const S=z=>f/(f+Math.max(z,-f*0.8));
  const P=(x,y,z)=>{ const s=S(z); return [W/2+x*W*s, H*(1-(ey+(y-ey)*s)/HH)]; };
  const col=(hex,z=0,k=1)=>{ const c=new T.Color(hex).multiplyScalar(k); c.r=Math.min(1,c.r); c.g=Math.min(1,c.g); c.b=Math.min(1,c.b); c.lerp(fog,1-Math.exp(-Math.max(0,z)*fk)); return c.getStyle(); };
  const path=pts=>{ g.beginPath(); pts.forEach((p,i)=>{ const q=P(p[0],p[1],p[2]); i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]); }); g.closePath(); };
  const poly=(c,pts)=>{ g.fillStyle=c; path(pts); g.fill(); };
  const line=(c,a,b,lw=1)=>{ g.strokeStyle=c; g.lineWidth=lw; g.beginPath(); const p=P(...a), q=P(...b); g.moveTo(p[0],p[1]); g.lineTo(q[0],q[1]); g.stroke(); };
  const wallX=(x,y0,y1,z0,z1,c)=>poly(c,[[x,y0,z0],[x,y1,z0],[x,y1,z1],[x,y0,z1]]);
  const flatY=(y,x0,x1,z0,z1,c)=>poly(c,[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]]);
  const front=(z,x0,x1,y0,y1,c)=>poly(c,[[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]]);
  const box=(x0,x1,y0,y1,z0,z1,hex,k=1)=>{
    if(y1<ey) flatY(y1,x0,x1,z0,z1,col(hex,z0,1.18*k)); else if(y0>ey) flatY(y0,x0,x1,z0,z1,col(hex,z0,0.55*k));
    if(x0>0) wallX(x0,y0,y1,z0,z1,col(hex,z0,0.7*k)); else if(x1<0) wallX(x1,y0,y1,z0,z1,col(hex,z0,0.7*k));
    front(z0,x0,x1,y0,y1,col(hex,z0,0.95*k));
  };
  const ell=(x,y,z,rx,ry,c)=>{ const p=P(x,y,z), s=S(z); g.fillStyle=c; g.beginPath(); g.ellipse(p[0],p[1],Math.max(0.6,rx*W*s),Math.max(0.6,ry*W*s),0,0,Math.PI*2); g.fill(); };
  const glow=(x,y,z,r,rgb,a=0.6)=>{ const p=P(x,y,z), rr=Math.max(1,r*W*S(z)); const gr=g.createRadialGradient(p[0],p[1],0,p[0],p[1],rr); gr.addColorStop(0,`rgba(${rgb},${a})`); gr.addColorStop(1,`rgba(${rgb},0)`); g.fillStyle=gr; g.fillRect(p[0]-rr,p[1]-rr,rr*2,rr*2); };
  // Gang: Boden, Decke, Wände in Scheiben (nach hinten dunkler), dann Rückwand
  const hall=(hw,D,c,y0=0,y1=HH)=>{ const n=Math.ceil(D/0.15);
    for(let i=n-1;i>=0;i--){ const za=i*D/n, zb=(i+1)*D/n+0.01;
      flatY(y0,-hw,hw,za,zb,col(c.floor,za)); flatY(y1,-hw,hw,za,zb,col(c.ceil,za,0.8));
      wallX(-hw,y0,y1,za,zb,col(c.wall,za,0.92)); wallX(hw,y0,y1,za,zb,col(c.wall,za,0.78)); }
    front(D,-hw,hw,y0,y1,col(c.back,D)); };
  // Mauerwerk auf Seitenwänden und Rückwand
  const bricks=(hw,D,y0,y1,rh,c)=>{ for(let y=y0+rh,r=0;y<y1;y+=rh,r++){ [-hw,hw].forEach(x=>line(c,[x,y,0],[x,y,D])); line(c,[-hw,y,D],[hw,y,D]);
      for(let z=(r%2)*0.15;z<D;z+=0.3) [-hw,hw].forEach(x=>line(c,[x,y-rh,z],[x,y,z]));
      for(let x=-hw+(r%2)*0.12;x<hw;x+=0.24) line(c,[x,y-rh,D],[x,y,D]); } };
  const vign=(a=0.5)=>{ const gr=g.createRadialGradient(W/2,H*0.5,W*0.25,W/2,H*0.5,H*0.72); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(1,`rgba(0,0,0,${a})`); g.fillStyle=gr; g.fillRect(0,0,W,H); };
  const tint=c=>{ g.fillStyle=c; g.fillRect(0,0,W,H); };
  return {P,S,col,poly,line,wallX,flatY,front,box,ell,glow,hall,bricks,vign,tint,ey,W,H};
}
const VIEW={
  // Dachzimmer: Treppenhaus, Treppe führt nach unten, Geländer rechts, Fenster unten
  0:(g,W,H)=>{ const v=V(g,W,H,{ey:1.25,fk:0.3,fog:0x231a2a}), hw=0.62, D=2.9, yb=-1.6;
    v.hall(hw,D,{floor:0x6a5440,ceil:0xf0e8de,wall:0xe2d2b2,back:0xd2c2a2},yb,1.5);
    for(let z=0.1;z<D;z+=0.18) v.line(v.col(0xcbb994,z),[-hw,yb,z],[-hw,1.5,z]);
    v.front(D,-0.3,0.15,-0.9,0.05,'#bfe0ff'); v.line('#e8f0f8',[-0.075,-0.9,D],[-0.075,0.05,D],1); v.line('#e8f0f8',[-0.3,-0.42,D],[0.15,-0.42,D],1); v.glow(-0.07,-0.4,D,0.9,'220,240,255',0.45);
    v.wallX(-hw+0.002,0.45,0.85,0.75,1.15,v.col(0x8c6238,0.75)); v.wallX(-hw+0.004,0.5,0.8,0.79,1.11,v.col(0x7ab0d8,0.75));
    const z0=0.25, st=0.27, rh=0.17, N=9, xr=0.36;
    for(let i=N-1;i>=0;i--){ const za=z0+i*st, y=-(i+1)*rh; v.box(-hw,xr,y-0.07,y,za,za+st+0.01,0xc0905e); v.flatY(y+0.001,-hw,xr,za+st*0.7,za+st+0.01,v.col(0x8a6440,za,0.9)); v.front(za,-hw,xr,y-0.07,y,v.col(0x5a3a22,za)); v.flatY(y+0.001,-hw,xr,za,za+0.025,v.col(0xf0cc98,za)); }
    v.box(-hw,hw,-0.06,0,0,z0,0x9a7a52); v.flatY(0.001,-0.3,0.25,0.02,z0-0.03,v.col(0x6cc8c8,0));
    const rail=z=>0.95-(z-z0)/st*rh;
    for(let i=0;i<N;i++){ const z=z0+i*st+st/2; v.line(v.col(0xf4ece0,z),[xr,-(i+1)*rh,z],[xr,rail(z),z],1.6); }
    v.line('#7a4a2a',[xr,rail(z0),z0],[xr,rail(z0+N*st),z0+N*st],2.6); v.box(xr-0.04,xr+0.04,0,1.0,z0-0.04,z0+0.04,0x7a4a2a);
    v.ell(0,1.47,1.3,0.12,0.03,'#fff2c0'); v.glow(0,1.4,1.3,1.0,'255,240,190',0.4); v.vign(0.45); },
  // Retro-Diner: Küche mit Schachbrettboden, Edelstahl-Arbeitsplatte, Herd mit Töpfen und Dampf
  1:(g,W,H)=>{ const v=V(g,W,H,{fk:0.16,fog:0x1e2c34}), hw=0.78, D=2.6;
    v.hall(hw,D,{floor:0xf2f2f2,ceil:0xdfe8e6,wall:0xeef8f4,back:0xe4f2ee});
    for(let i=0;i*0.2<D;i++) for(let j=0;j*0.26<hw*2;j++) if((i+j)%2) v.flatY(0.001,-hw+j*0.26,Math.min(hw,-hw+(j+1)*0.26),i*0.2,Math.min(D,(i+1)*0.2),v.col(0x22242c,i*0.2));
    for(let y=0.82;y<1.5;y+=0.1){ [-hw,hw].forEach(x=>v.line(v.col(0xbfd8d2,0.3),[x,y,0],[x,y,D])); v.line('#c4d8d4',[-hw,y,D],[hw,y,D]); }
    [-hw,hw].forEach(x=>v.wallX(x,0.68,0.76,0,D,v.col(0xd8323c,0.5))); v.front(D,-hw,hw,0.68,0.76,v.col(0xd8323c,D));
    v.front(D,-0.42,0.3,0.86,1.12,v.col(0x30343f,D)); for(let x=-0.36;x<0.25;x+=0.13) v.front(D,x,x+0.08,0.96,1.08,'#fffbe8');
    v.ell(0.52,1.12,D,0.1,0.1,v.col(0xffffff,D)); v.ell(0.52,1.12,D,0.085,0.085,v.col(0xf4f0e0,D)); v.line('#30343f',[0.52,1.12,D],[0.52,1.18,D]); v.line('#30343f',[0.52,1.12,D],[0.56,1.12,D]);
    v.box(-hw,-0.36,0,0.56,0.3,2.3,0xb8c4cc); v.flatY(0.561,-hw,-0.36,0.3,2.3,v.col(0xe8eef2,0.3)); v.front(0.3,-hw,-0.36,0.38,0.42,'#8a96a0');
    v.box(-0.6,-0.45,0.56,0.82,1.0,1.15,0xf07ab0); v.ell(-0.52,0.82,1.07,0.07,0.02,'#f4f4f4');
    [1.5,1.62,1.74].forEach(z=>v.box(-0.62,-0.42,0.56,0.6,z,z+0.08,0xffffff));
    v.box(0.32,hw,1.12,1.32,0.5,1.7,0xc0c8d0);
    v.box(0.32,hw,0,0.52,0.5,1.7,0x30343f); v.wallX(0.321,0.08,0.4,0.7,1.5,v.col(0xe8823a,0.7)); v.glow(0.33,0.24,1.1,0.4,'255,150,60',0.5);
    [[0.5,0.8,0xd8323c],[0.55,1.25,0xf2cf4e]].forEach(([x,z,c])=>{ v.box(x-0.12,x+0.12,0.52,0.7,z,z+0.22,c); v.ell(x,0.7,z+0.11,0.12,0.035,v.col(0x30343f,z)); });
    [[0.5,0.95,0.9],[0.56,1.1,1.35],[0.46,1.25,1.0]].forEach(([x,y,z])=>v.glow(x,y,z,0.2,'255,255,255',0.75));
    v.line('#555a66',[0,1.5,1.4],[0,1.32,1.4]); v.ell(0,1.3,1.4,0.1,0.04,'#d8323c'); v.glow(0,1.2,1.4,0.8,'255,240,200',0.35); v.vign(0.4); },
  // Wohnzimmer: Flur mit Dielenboden, Läufer, Garderobe mit Jacken, Haustür mit Glas
  2:(g,W,H)=>{ const v=V(g,W,H,{fk:0.2,fog:0x2a2218}), hw=0.72, D=3.0;
    v.hall(hw,D,{floor:0xb8885a,ceil:0xf4ece0,wall:0xeedcb8,back:0xe0ccaa});
    for(let x=-hw+0.12;x<hw;x+=0.12) v.line(v.col(0x8c6238,1),[x,0.001,0],[x,0.001,D]);
    for(let z=0.15;z<D;z+=0.18){ [-hw,hw].forEach(x=>v.line(v.col(0xd8c49c,z),[x,0.48,z],[x,1.5,z])); }
    [-hw,hw].forEach(x=>{ v.wallX(x,0,0.46,0,D,v.col(0xa8784a,0.6)); v.line(v.col(0x6a4a2a,0.5),[x,0.46,0],[x,0.46,D],1.4); });
    v.front(D,-hw,hw,0,0.46,v.col(0xa8784a,D));
    v.front(D,-0.28,0.28,0,1.15,v.col(0x6a3a22,D)); v.front(D,-0.18,0.18,0.62,1.02,'#fff0c0'); v.glow(0,0.8,D,1.0,'255,235,170',0.5); v.ell(0.2,0.55,D,0.025,0.025,'#d9a84a');
    v.flatY(0.004,-0.22,0.22,D-0.3,D-0.02,v.col(0x7a5a32,D));
    v.flatY(0.003,-0.24,0.24,0.1,D-0.45,v.col(0xa83a4a,0.5)); [-0.19,0.19].forEach(x=>v.line(v.col(0xf2cf4e,1),[x,0.004,0.1],[x,0.004,D-0.45]));
    const wx=-hw+0.01; v.wallX(wx,1.0,1.07,0.45,1.55,v.col(0x6a4128,0.5));
    [[0.6,0x4d8fe0],[0.9,0xf29a4a],[1.2,0x6a8a4a]].forEach(([z,c])=>{ const xo=-hw+0.06; v.poly(v.col(c,z),[[xo,1.02,z-0.05],[xo,1.02,z+0.05],[xo+0.02,0.5,z+0.1],[xo+0.02,0.5,z-0.1]]); v.line(v.col(c,z,0.7),[xo+0.01,0.98,z],[xo+0.02,0.55,z]); });
    v.ell(-hw+0.07,1.12,1.45,0.08,0.05,v.col(0x8c3a3a,1.45));
    [[0.55,0x2a2a34],[0.75,0x8c5a32]].forEach(([z,c])=>v.box(-hw+0.05,-hw+0.22,0,0.06,z,z+0.1,c));
    v.box(0.44,hw,0,0.42,1.25,1.75,0x8c6238); v.ell(0.6,0.5,1.4,0.07,0.08,'#6a8a4a'); v.ell(0.6,0.6,1.45,0.09,0.1,'#7ab86a');
    v.wallX(hw-0.01,0.68,1.12,1.3,1.7,v.col(0xd9a84a,1.3)); v.wallX(hw-0.012,0.72,1.08,1.33,1.67,v.col(0x9fd0f0,1.3));
    v.ell(0,1.47,1.0,0.13,0.035,'#fff6d0'); v.glow(0,1.38,1.0,1.1,'255,236,180',0.4); v.vign(0.42); },
  // Spa-Bad: Sauna mit Holzwänden, Stufenbänken, Ofen mit Steinen, Kübel
  3:(g,W,H)=>{ const v=V(g,W,H,{fk:0.3,fog:0x3a1e0c}), hw=0.82, D=1.9;
    v.hall(hw,D,{floor:0x8c6238,ceil:0xc89858,wall:0xe0b070,back:0xd8a868});
    for(let y=0.1;y<1.5;y+=0.1){ [-hw,hw].forEach(x=>v.line(v.col(0xb07838,0.4),[x,y,0],[x,y,D])); v.line(v.col(0xb07838,D),[-hw,y,D],[hw,y,D]); }
    v.box(-hw,hw,0.86,0.93,1.45,D,0xd09858); v.front(1.45,-hw,hw,0.47,0.86,v.col(0xb07838,1.45)); for(let x=-hw+0.1;x<hw;x+=0.1) v.line(v.col(0x8c5a2a,1.45),[x,0.47,1.45],[x,0.86,1.45]);
    v.flatY(0.935,-0.5,-0.15,1.5,1.85,v.col(0xffffff,1.5)); v.line(v.col(0x6cc8c8,1.5),[-0.5,0.936,1.6],[-0.15,0.936,1.6],1.5);
    v.box(-hw,hw,0.42,0.49,1.02,1.45,0xd8a060); v.front(1.02,-hw,hw,0,0.42,v.col(0xb07838,1.02)); for(let x=-hw+0.1;x<hw;x+=0.1) v.line(v.col(0x8c5a2a,1.02),[x,0,1.02],[x,0.42,1.02]);
    v.box(0.3,0.74,0,0.5,0.35,0.78,0x4a4a54); v.front(0.35,0.4,0.64,0.1,0.26,'#e0623a'); v.glow(0.52,0.18,0.34,0.25,'255,140,60',0.7);
    [[0.4,0.45],[0.52,0.5],[0.63,0.44],[0.46,0.62],[0.6,0.66],[0.52,0.74]].forEach(([x,z],i)=>v.ell(x,0.52,z,0.07,0.04,i%2?'#8a8a94':'#6a6a74'));
    v.box(-0.66,-0.42,0,0.2,0.5,0.72,0xb8885a); v.ell(-0.54,0.2,0.61,0.12,0.03,'#3a2a1a'); [0.06,0.14].forEach(y=>v.front(0.5,-0.66,-0.42,y,y+0.02,'#8d96a8')); v.line('#8c6238',[-0.5,0.2,0.6],[-0.36,0.42,0.6],2);
    v.front(D,0.45,0.53,1.0,1.25,v.col(0xf4f0e8,D)); v.front(D,0.48,0.5,1.03,1.18,v.col(0xd8323c,D));
    v.glow(-0.4,1.3,1.2,1.1,'255,200,120',0.35); [[0.45,0.8,0.55],[0.55,1.0,0.6]].forEach(([x,y,z])=>v.glow(x,y,z,0.22,'255,250,240',0.45));
    v.tint('rgba(255,170,90,0.12)'); v.vign(0.5); },
  // Turmgemach: Wendeltreppe aus Stein mit Mittelsäule, Fackel, Schießscharte
  5:(g,W,H)=>{ const v=V(g,W,H,{fk:0.34,fog:0x120f18}), hw=0.62, D=2.3;
    v.hall(hw,D,{floor:0x6a6478,ceil:0x3a3446,wall:0x8a84a4,back:0x6e6880});
    v.bricks(hw,D,0,1.5,0.15,'rgba(30,26,40,.55)');
    v.front(D,-0.05,0.05,0.75,1.2,'#bfe6ff'); v.glow(0,0.95,D,0.5,'200,230,255',0.5);
    const cz=1.25, cx=0.22, steps=[];
    for(let i=0;i<8;i++) steps.push({x0:-hw,x1:cx-0.05+Math.min(0,(i-4))*0.0,y:i*0.15+0.15,z:0.3+i*0.21});
    const drawStep=s=>{ v.box(s.x0,s.x1,s.y-0.15,s.y,s.z,s.z+0.24,0x9a94b0); v.flatY(s.y+0.001,s.x0,s.x1,s.z,s.z+0.03,v.col(0xc0bad4,s.z)); };
    steps.filter(s=>s.z>=cz).reverse().forEach(drawStep);
    for(let k=0;k<6;k++){ const x0=cx-0.17+k*0.057; v.front(cz,x0,x0+0.06,0,1.5,v.col(0x8a84a4,cz,0.65+Math.sin(k/5*Math.PI)*0.45)); }
    for(let y=0.15;y<1.5;y+=0.15) v.line('rgba(30,26,40,.5)',[cx-0.17,y,cz],[cx+0.17,y,cz]);
    steps.filter(s=>s.z<cz).reverse().forEach(drawStep);
    v.line('#5a3a22',[-hw+0.01,0.95,0.6],[-hw+0.1,1.1,0.6],2); v.ell(-hw+0.1,1.15,0.6,0.04,0.07,'#f2a03a'); v.ell(-hw+0.1,1.13,0.6,0.02,0.04,'#fff2b0'); v.glow(-hw+0.1,1.12,0.6,0.7,'255,170,80',0.55);
    v.vign(0.55); },
  // Gewölbeküche: Vorratskammer, Regal mit Gläsern, Fässer, Säcke, Würste am Balken
  6:(g,W,H)=>{ const v=V(g,W,H,{fk:0.3,fog:0x1a120c}), hw=0.72, D=2.2;
    v.hall(hw,D,{floor:0x6a5a48,ceil:0x5a4a3a,wall:0x8a7a6a,back:0x7a6a5a});
    v.bricks(hw,D,0,1.5,0.17,'rgba(40,28,20,.5)');
    for(let z=0.25;z<D;z+=0.25) v.line(v.col(0x4a3a2a,z),[-hw,0.001,z],[hw,0.001,z]); for(let x=-hw+0.24;x<hw;x+=0.24) v.line(v.col(0x4a3a2a,1),[x,0.001,0],[x,0.001,D]);
    v.front(D,0.1,0.32,0.95,1.25,'#cfe8ff'); v.poly('rgba(255,240,200,.16)',[[0.1,1.25,D],[0.32,1.25,D],[0.2,0,1.2],[-0.1,0,1.4]]);
    [[1.95,-0.35,0xd8c49c],[1.95,-0.1,0xc8b48c],[1.85,-0.5,0xe0cca4]].forEach(([z,x,c])=>{ v.ell(x,0.12,z,0.14,0.13,v.col(c,z)); v.ell(x,0.27,z,0.05,0.03,v.col(c,z,0.8)); });
    [0.42,0.8,1.15].forEach((y,j)=>{ v.box(-hw,-0.44,y-0.04,y,0.35,1.8,0x8c5a32);
      for(let z=0.45;z<1.7;z+=0.22){ const c=[0xd8323c,0xf2cf4e,0x7ab86a,0xe8823a][(Math.round(z*9)+j)%4]; v.box(-0.66,-0.54,y,y+0.15,z,z+0.1,c); v.box(-0.67,-0.53,y+0.15,y+0.18,z,z+0.1,0xb8885a); } });
    [[0.38,1.5],[0.42,0.85]].forEach(([x,z])=>{ v.box(x-0.18,x+0.18,0,0.48,z,z+0.3,0x8c5a32); [0.1,0.38].forEach(y=>v.front(z-0.001,x-0.18,x+0.18,y,y+0.03,v.col(0x3a3a46,z))); v.ell(x,0.48,z+0.15,0.18,0.06,v.col(0xb07a48,z)); for(let k=-1;k<=1;k++) v.line(v.col(0x6a4128,z),[x+k*0.09,0.03,z],[x+k*0.09,0.47,z]); });
    v.box(-hw,hw,1.3,1.38,0.55,0.65,0x5a3a22);
    [-0.35,-0.22,-0.1,0.1,0.22].forEach((x,i)=>{ const L=0.18+(i%2)*0.08; v.line('#3a2a1a',[x,1.3,0.6],[x,1.3-0.05,0.6]); v.ell(x,1.25-L/2,0.6,0.025,L/2,i%2?'#8a3a2a':'#a8503a'); });
    v.line('#3a2a1a',[0.4,1.3,0.6],[0.4,1.22,0.6]); v.ell(0.4,1.08,0.6,0.08,0.13,'#b0604a'); v.ell(0.4,0.96,0.6,0.03,0.04,'#f4ece0');
    v.vign(0.55); },
  // Thronsaal: Blick durchs Portal auf den Burghof (Ringmauer, Turm, Brunnen, Baum)
  7:(g,W,H)=>{ const v=V(g,W,H,{ey:0.72,fk:0.06,fog:0xcfe2ee});
    const sky=g.createLinearGradient(0,0,0,H*0.6); sky.addColorStop(0,'#6fb0e8'); sky.addColorStop(1,'#cfe8f8'); g.fillStyle=sky; g.fillRect(0,0,W,H);
    [[-1.2,2.6,9],[1.6,2.9,10],[0.2,3.3,12]].forEach(([x,y,z])=>{ v.ell(x,y,z,0.7,0.22,'#ffffff'); v.ell(x+0.5,y+0.12,z,0.5,0.25,'#f4f8ff'); });
    for(let i=24;i>=0;i--){ const za=i*0.5, zb=za+0.52; v.flatY(0,-12,12,za,zb,v.col(i%2?0xa8a090:0xb0a898,za)); }
    for(let x=-3;x<=3;x+=0.25) v.line('rgba(110,100,85,.45)',[x,0.001,0],[x,0.001,7]); for(let z=0.25;z<7;z+=0.25) v.line('rgba(110,100,85,.45)',[-3,0.001,z],[3,0.001,z]);
    [-1,1].forEach(k=>v.flatY(0.002,k*1.2,k*6,0,7,v.col(0x7ab86a,2)));
    const Z=7; v.front(Z,-8,8,0,1.6,v.col(0xc8c0b0,Z)); for(let x=-8;x<8;x+=0.45) v.front(Z,x,x+0.25,1.6,1.85,v.col(0xc8c0b0,Z));
    for(let y=0.25;y<1.6;y+=0.25) v.line(v.col(0xa8a090,Z),[-8,y,Z],[8,y,Z]);
    v.front(Z-0.01,-0.45,0.45,0,1.0,v.col(0x3a2a1a,Z)); v.ell(0,1.0,Z-0.01,0.45,0.42,v.col(0x3a2a1a,Z)); v.front(Z-0.02,-0.45,0.45,0,1.2,'rgba(0,0,0,0)');
    [-2.2,2.4].forEach((x,i)=>{ const z=Z-0.5; v.front(z,x-0.6,x+0.6,0,3.0,v.col(0xbab2a2,z)); for(let y=0.3;y<3;y+=0.3) v.line(v.col(0x9a9282,z),[x-0.6,y,z],[x+0.6,y,z]);
      v.poly(v.col(0xa81f33,z),[[x-0.72,3.0,z],[x+0.72,3.0,z],[x,4.3,z]]); v.front(z-0.01,x-0.08,x+0.08,1.6,2.1,v.col(0x3a2a1a,z));
      v.line('#5a4a3a',[x,4.3,z],[x,4.9,z]); v.poly('#a81f33',[[x,4.9,z],[x+0.45,4.75,z],[x,4.6,z]]); });
    [-1.2,1.2].forEach(x=>{ v.front(Z-0.03,x-0.18,x+0.18,0.7,1.5,v.col(0xa81f33,Z)); v.front(Z-0.04,x-0.06,x+0.06,0.95,1.2,v.col(0xd9a84a,Z)); });
    v.box(-1.9,-1.75,0,1.0,3.5,3.65,0x7a5438); v.ell(-1.82,1.35,3.55,0.5,0.45,'#5a9a4a'); v.ell(-1.65,1.55,3.5,0.38,0.35,'#7ab86a'); v.ell(-2.0,1.2,3.5,0.3,0.28,'#6aa85a');
    const wz=2.6; v.box(-0.35,0.35,0,0.35,wz,wz+0.5,0x8a84a4); v.ell(0,0.35,wz+0.25,0.35,0.08,v.col(0x3a4a6a,wz)); [-0.3,0.3].forEach(x=>v.box(x-0.03,x+0.03,0.35,0.95,wz+0.2,wz+0.26,0x6a4128)); v.poly(v.col(0xa8503a,wz),[[-0.45,0.92,wz+0.2],[0.45,0.92,wz+0.2],[0,1.2,wz+0.2]]);
    [[0.9,1.6],[1.05,1.75]].forEach(([x,z])=>{ v.ell(x,0.08,z,0.08,0.06,'#ffffff'); v.ell(x-0.06,0.13,z,0.03,0.03,'#ffffff'); v.ell(x-0.09,0.13,z,0.015,0.01,'#f29a4a'); });
    v.vign(0.25); },
  // Schmiede: Pferdestall, Holzwände, Heu, Pferd schaut über die Boxentür, Laterne
  8:(g,W,H)=>{ const v=V(g,W,H,{fk:0.28,fog:0x1e1208}), hw=0.76, D=2.5;
    v.hall(hw,D,{floor:0xd8b860,ceil:0x4a2e1a,wall:0x7a5438,back:0x6a4a30});
    for(let z=0.14;z<D;z+=0.14) [-hw,hw].forEach(x=>v.line(v.col(0x5a3a22,z),[x,0,z],[x,1.5,z])); for(let x=-hw+0.12;x<hw;x+=0.12) v.line(v.col(0x4a2e1a,D),[x,0,D],[x,1.5,D]);
    const r=rng(8); for(let i=0;i<70;i++){ const x=-hw+r()*hw*2, z=r()*D, a=r()*3; v.line(v.col(i%3?0xf2d880:0xb89840,z),[x,0.002,z],[x+Math.cos(a)*0.08,0.002,z+Math.sin(a)*0.08]); }
    [0.9,1.8].forEach(z=>v.box(-hw,hw,1.36,1.46,z,z+0.12,0x5a3a22));
    v.box(-0.5,-0.05,0.55,0.75,D-0.25,D,0x6a4128); v.ell(-0.27,0.78,D-0.12,0.24,0.08,'#e8c860');
    v.box(0.02,hw,0,0.72,1.1,D,0x8c5a32); v.front(1.1,0.02,hw,0,0.72,v.col(0x9a6a3a,1.1)); v.line(v.col(0x5a3a22,1.1),[0.04,0.02,1.1],[hw,0.7,1.1],2); v.line(v.col(0x5a3a22,1.1),[0.04,0.7,1.1],[hw,0.02,1.1],2);
    { const [bx,by]=v.P(0.42,0.72,1.18), k=W*v.S(1.18), Q=pts=>{ g.beginPath(); pts.forEach(([a,b],i)=>i?g.lineTo(bx+a*k,by-b*k):g.moveTo(bx+a*k,by-b*k)); g.closePath(); g.fill(); };
      g.fillStyle='#8c5a32'; Q([[-0.14,0],[0.14,0],[0.08,0.32],[-0.06,0.4]]);
      g.fillStyle='#9a6a3a'; Q([[-0.06,0.4],[0.06,0.36],[-0.06,0.22],[-0.3,0.1],[-0.36,0.14],[-0.34,0.22],[-0.14,0.46]]);
      g.fillStyle='#3a2414'; Q([[0.08,0.32],[0.14,0],[0.18,0],[0.12,0.36],[-0.02,0.5],[-0.06,0.44]]);
      g.fillStyle='#8c5a32'; Q([[-0.08,0.46],[-0.05,0.56],[-0.02,0.44]]);
      g.fillStyle='#f4ece0'; Q([[-0.12,0.42],[-0.08,0.4],[-0.28,0.16],[-0.31,0.18]]);
      g.fillStyle='#1a1410'; g.fillRect(bx-0.06*k,by-0.36*k,Math.max(1,0.03*k),Math.max(1,0.03*k)); g.fillRect(bx-0.33*k,by-0.17*k,1,1); }
    v.line('#2a1a10',[-0.25,1.5,0.7],[-0.25,1.22,0.7]); v.box(-0.29,-0.21,1.08,1.22,0.68,0.74,0x3a3a46); v.ell(-0.25,1.15,0.7,0.025,0.04,'#ffd070'); v.glow(-0.25,1.15,0.7,0.8,'255,190,90',0.5);
    v.line(v.col(0xb8885a,0.5),[-hw+0.03,0,0.5],[-hw+0.08,1.05,0.42],1.6); [-0.03,0,0.03].forEach(d=>v.line('#8d96a8',[-hw+0.08,1.05,0.42+d],[-hw+0.09,1.2,0.42+d]));
    v.wallX(-hw+0.01,0.82,0.86,1.1,1.6,v.col(0x3a2414,1.1)); v.ell(-hw+0.05,0.8,1.35,0.04,0.1,'#6a3a22');
    v.tint('rgba(255,170,80,0.08)'); v.vign(0.5); },
  // Zauberturm: schwebende Stufen hinauf in den Sternenhimmel, Mond, Runen
  9:(g,W,H)=>{ const v=V(g,W,H,{fk:0.1,fog:0x100c2c});
    const bg=g.createLinearGradient(0,0,0,H); bg.addColorStop(0,'#0c0a28'); bg.addColorStop(0.6,'#2a1a5a'); bg.addColorStop(1,'#3a2a6a'); g.fillStyle=bg; g.fillRect(0,0,W,H);
    [[W*0.3,H*0.35,40,'120,80,200'],[W*0.75,H*0.6,34,'60,160,200']].forEach(([x,y,r,c])=>{ const gr=g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,`rgba(${c},.35)`); gr.addColorStop(1,`rgba(${c},0)`); g.fillStyle=gr; g.fillRect(0,0,W,H); });
    const r=rng(9); for(let i=0;i<90;i++){ const x=r()*W, y=r()*H*0.85, b=r(); g.fillStyle=b>0.8?'#fff6c0':b>0.5?'#d8c8ff':'#8a80c8'; g.fillRect(x|0,y|0,1,1); if(b>0.93){ g.fillRect((x|0)-1,y|0,3,1); g.fillRect(x|0,(y|0)-1,1,3); } }
    g.fillStyle='#f4ecd0'; g.beginPath(); g.arc(W*0.72,H*0.16,9,0,Math.PI*2); g.fill(); g.fillStyle='#2a1a5a'; g.beginPath(); g.arc(W*0.72+4,H*0.16-2,8,0,Math.PI*2); g.fill();
    for(let i=9;i>=0;i--){ const a=i*0.62, x=Math.sin(a)*0.42, y=0.05+i*0.16, z=0.6+i*0.36; v.glow(x,y-0.05,z+0.1,0.3,'120,230,220',0.35); v.box(x-0.2,x+0.2,y-0.06,y,z,z+0.24,0x5a52a8); v.front(z-0.001,x-0.12,x+0.12,y-0.04,y-0.025,v.col(0x8ae0d8,z,1.3)); }
    v.box(-0.6,0.6,-0.1,0,0,0.5,0x3a3a6a); for(let x=-0.5;x<0.6;x+=0.2) v.line('rgba(20,16,50,.6)',[x,0.001,0],[x,0.001,0.5]);
    [[-0.5,0.9,1.4],[0.45,1.3,2.2],[-0.2,1.7,3.4]].forEach(([x,y,z])=>{ v.poly(v.col(0x8ae0d8,z,1.2),[[x,y+0.08,z],[x+0.04,y,z],[x,y-0.08,z],[x-0.04,y,z]]); v.glow(x,y,z,0.2,'140,240,230',0.5); });
    v.vign(0.35); },
};
// Baumhaus: Blick durch die Falltür nach unten, Leiter hinab ins Gras
const HATCH=(g,W,H)=>{ const cx=W/2, cy=H/2, S=d=>1/(1+d*0.9), P=(x,y,d)=>[cx+x*W*S(d),cy+y*H*S(d)];
  const q=(c,pts)=>{ g.fillStyle=c; g.beginPath(); pts.forEach((p,i)=>{ const a=P(...p); i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]); }); g.closePath(); g.fill(); };
  g.fillStyle='#6a4a30'; g.fillRect(0,0,W,H);
  const D=3.4; q('#5aa04a',[[-3,-3,D],[3,-3,D],[3,3,D],[-3,3,D]]);
  const r=rng(4); for(let i=0;i<60;i++){ const [x,y]=P(r()*4-2,r()*4-2,D); g.fillStyle=r()>0.5?'#4a8a3a':'#7ac05a'; g.fillRect(x|0,y|0,1,2); }
  q('#b8a070',[[-0.15,-3,D],[0.25,-3,D],[0.35,3,D],[-0.05,3,D]]);
  [[0.9,0.6,'#f2cf4e'],[-0.8,-0.5,'#f07ab0'],[0.7,-0.9,'#ffffff'],[-1.1,0.8,'#f2cf4e']].forEach(([x,y,c])=>{ const [a,b]=P(x,y,D); g.fillStyle=c; g.fillRect(a|0,b|0,2,2); });
  { const [a,b]=P(-0.7,0.9,D); g.fillStyle='#d8323c'; g.fillRect(a-1,b-1,4,2); g.fillStyle='#fff'; g.fillRect(a,b-1,1,1); }
  q('#7a5438',[[-0.5,-0.5,0],[-0.2,-0.5,0],[-0.2,-0.5,D],[-0.5,-0.5,D]]);
  q('#8c6238',[[-0.5,-0.5,0],[-0.5,0.5,0],[-0.5,0.5,D],[-0.5,-0.5,D]]);
  for(let d=0.3;d<D;d+=0.35){ const a=P(-0.5,-0.5,d), b=P(-0.5,0.5,d); g.strokeStyle='rgba(60,36,20,.5)'; g.lineWidth=1; g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.stroke(); }
  const lad=x=>{ const a=P(x,0.45,0.05), b=P(x,0.25,D); g.strokeStyle='#b8885a'; g.lineWidth=2.5; g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.stroke(); };
  lad(-0.22); lad(0.22); for(let i=0;i<9;i++){ const t=i/9, d=0.25+t*(D-0.4), y=0.45-t*0.2; const a=P(-0.22,y,d), b=P(0.22,y,d); g.strokeStyle='#d8a868'; g.lineWidth=2*S(d)+0.6; g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.stroke(); }
  const gr=g.createRadialGradient(cx,cy,W*0.12,cx,cy,W*0.7); gr.addColorStop(0,'rgba(255,250,200,.18)'); gr.addColorStop(0.55,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(20,10,0,.6)'); g.fillStyle=gr; g.fillRect(0,0,W,H);
  g.fillStyle='#3a2414'; g.fillRect(0,0,W,2); g.fillRect(0,H-2,W,2); g.fillRect(0,0,2,H); g.fillRect(W-2,0,2,H); };

/* ---------- Bauteile ---------- */
// Klang je Türart (leise, weich)
const SND={
  zimmer:{ open(){ tone('square',1700,1100,0.03,0.06); noise(0.35,0.05,'bandpass',700,0.05,0.1); }, close(){ tone('sine',140,70,0.16,0.18); tone('square',1500,900,0.025,0.05,0.04); } },
  glas:{ open(){ tone('triangle',1900,1400,0.05,0.05); noise(0.3,0.05,'bandpass',900,0.03,0.08); }, close(){ tone('sine',170,90,0.14,0.15); tone('triangle',2300,null,0.12,0.03,0.05); } },
  sauna:{ open(){ tone('square',1300,900,0.03,0.05); noise(0.4,0.06,'lowpass',500,0.04,0.15); }, close(){ tone('sine',120,60,0.18,0.2); } },
  schwing:{ open(){ noise(0.28,0.12,'bandpass',1300,0,0.05); }, flap(k){ tone('sine',220-k*20,140,0.06,0.08/(k+1)); } },
  falltuer:{ open(){ tone('triangle',180,140,0.45,0.05); noise(0.5,0.06,'bandpass',450,0,0.15); }, close(){ tone('sine',110,50,0.22,0.24); noise(0.12,0.1,'lowpass',300); } },
  bogen:{ open(){ tone('triangle',95,72,0.8,0.06); noise(0.8,0.06,'bandpass',320,0,0.3); tone('sine',1400,null,0.25,0.025,0.05); }, close(){ tone('sine',80,38,0.3,0.26); noise(0.2,0.12,'lowpass',220); tone('sine',1250,null,0.3,0.02,0.08); } },
};
// Rahmen, Blick dahinter, Türblatt auf Scharnier (x=-w/2 oder +w/2); arch: Rundbogen oben
function frameAndView(F,s,n){
  const {w,h}=s, fc=s.frame;
  if(s.arch){
    const r=w/2, hs=h-r;   // gerade Seiten bis hs, darüber Halbkreis
    [-1,1].forEach(k=>bx(F,0.28,hs,0.18,fc,k*(r+0.14),hs/2,0.05,{out:0.02,cast:false}));
    add(F,new T.TorusGeometry(r+0.14,0.14,6,18,Math.PI),fc,0,hs,0.05,{out:0.02,cast:false});
    const sh=new T.Shape(); sh.moveTo(-r,0); sh.lineTo(r,0); sh.lineTo(r,hs); sh.absarc(0,hs,r,0,Math.PI,false); sh.lineTo(-r,0);
    const t=pix(96,144,VIEW[n]); t.repeat.set(1/w,1/h); t.offset.set(0.5,0);
    const m=new T.Mesh(new T.ShapeGeometry(sh),new T.MeshBasicMaterial({map:t})); m.position.z=0.015; F.add(m);
  } else {
    bx(F,w+0.36,0.2,0.16,fc,0,h+0.1,0.05,{out:0.02,cast:false});
    [-1,1].forEach(k=>bx(F,0.18,h+0.2,0.16,fc,k*(w/2+0.09),(h+0.2)/2,0.05,{out:0.02,cast:false}));
    const m=flat(pix(96,144,VIEW[n]),w,h); if(s.nachtBlick) nachtDunkel(m.material,s.nachtBlick); m.position.set(0,h/2,0.015); F.add(m);
  }
}
function leafPivot(F,x,z){ const p=new T.Group(); p.position.set(x,0,z); F.add(p); return p; }
// Blatt in Form des Bogens (für Burgtüren)
function archLeaf(P,w,h,c,dx){ const r=w/2, hs=h-r, sh=new T.Shape(); sh.moveTo(-r,0); sh.lineTo(r,0); sh.lineTo(r,hs); sh.absarc(0,hs,r,0,Math.PI,false); sh.lineTo(-r,0);
  return add(P,new T.ExtrudeGeometry(sh,{depth:0.12,bevelEnabled:false}),c,dx,0,0,{out:0.02}); }

/* ---------- die zehn Türen ---------- */
const DOORS={
  // Dachzimmer: weiße Holztür mit Herz-Türschild, hinten rechts in der Ecke
  0:{wall:0,u:5.3,w:1.5,h:2.75,frame:0xfff7ea,snd:'zimmer',hinge:-1,build(P,s){ bx(P,s.w,s.h,0.1,0xf4ece0,s.w/2,s.h/2,0.05); [0.75,1.95].forEach(y=>bx(P,s.w-0.4,0.9,0.03,0xe8dccc,s.w/2,y,0.11,{out:0.01})); sp(P,0.07,0xd9a84a,s.w-0.18,1.35,0.14,{out:0.01}); sp(P,0.14,0xf07ab0,s.w/2,2.2,0.12,{s:[1.2,1,0.25],out:0.01}); }},
  // Retro-Diner: Schwingtür mit Bullaugen zur Küche, links vorn
  1:{wall:3,u:-3.2,w:2.0,h:3.0,frame:0xd8dee8,snd:'schwing',swing:true,build(P,s,k){ const w2=s.w/2; bx(P,w2-0.04,s.h-0.3,0.1,0xd8323c,k*w2/2,s.h/2,0.05); bx(P,w2-0.04,0.18,0.12,0xd8dee8,k*w2/2,0.35,0.05,{m:{metalness:0.5,roughness:0.3}}); cy(P,0.25,0.25,0.12,0xd8dee8,k*w2/2,2.1,0.06,{r:[RX,0,0]},18); cy(P,0.19,0.19,0.13,0x9fd8e8,k*w2/2,2.1,0.07,{r:[RX,0,0],out:0},18); }},
  // Wohnzimmer: dunkle Holztür mit Glaseinsatz, an der Stufe zum Flur
  2:{wall:4,u:-4.1,w:1.6,h:3.2,frame:0xd9b88a,snd:'glas',hinge:1,build(P,s){ bx(P,s.w,s.h,0.1,0x8c6238,-s.w/2,s.h/2,0.05); bx(P,s.w-0.5,1.3,0.04,0xcfeaff,-s.w/2,2.2,0.1,{out:0,m:{transparent:true,opacity:0.7}}); [0.5,1.1].forEach(y=>bx(P,s.w-0.5,0.5,0.03,0x7a5430,-s.w/2,y,0.11,{out:0.01})); bx(P,0.1,0.3,0.06,0xd9a84a,-s.w+0.2,1.45,0.14,{out:0.01}); bx(P,0.22,0.05,0.05,0xd9a84a,-s.w+0.28,1.55,0.18,{out:0}); }},
  // Spa-Bad: Lamellentür zur Sauna, hinten in der Mitte
  3:{wall:0,u:-0.2,w:1.5,h:3.0,frame:0xb8885a,snd:'sauna',hinge:-1,build(P,s){ bx(P,s.w,s.h,0.1,0xd8a868,s.w/2,s.h/2,0.05); for(let y=0.3;y<s.h-0.2;y+=0.22) bx(P,s.w-0.24,0.06,0.04,0xb8884a,s.w/2,y,0.11,{out:0}); bx(P,0.5,0.3,0.04,0xf4f0e8,s.w/2,2.3,0.13,{out:0.01}); bx(P,0.3,0.06,0.01,0x6cc8c8,s.w/2,2.3,0.155,{out:0}); bx(P,0.08,0.4,0.08,0x8c6238,s.w-0.2,1.35,0.15,{out:0.01}); }},
  // Turmgemach: Rundbogentür mit Eisenbändern und Ringgriff, gegenüber vom Bett (die Turmwand hinten hat Fenster)
  5:{wall:2,u:0,w:1.7,h:3.4,frame:0x6e6880,arch:true,snd:'bogen',hinge:-1,build(P,s){ archLeaf(P,s.w,s.h,0x8c5a32,s.w/2); for(let x=-0.5;x<=0.5;x+=0.33) bx(P,0.02,s.h-0.95,0.01,0x6a4128,s.w/2+x,(s.h-0.85)/2,0.125,{out:0}); [0.6,1.9].forEach(y=>bx(P,s.w-0.1,0.12,0.04,0x3a3a46,s.w/2,y,0.14,{out:0.01})); add(P,new T.TorusGeometry(0.12,0.025,5,12),0xd9a84a,s.w-0.3,1.4,0.17,{out:0.01}); }},
  // Gewölbeküche: Bogentür mit Durchreiche-Klappe zur Vorratskammer, rechte Wand
  6:{wall:1,u:2.0,w:1.8,h:3.2,frame:0x8a7a6a,arch:true,snd:'bogen',hinge:-1,build(P,s){ archLeaf(P,s.w,s.h,0x6a4128,s.w/2); bx(P,0.7,0.5,0.03,0x8c5a32,s.w/2,1.9,0.135,{out:0.01}); bx(P,0.74,0.06,0.04,0x3a3a46,s.w/2,2.17,0.14,{out:0}); [0.5,1.3].forEach(y=>bx(P,s.w-0.12,0.1,0.04,0x3a3a46,s.w/2,y,0.14,{out:0.01})); stick(P,[s.w-0.35,1.25,0.16],[s.w-0.35,1.55,0.16],0.025,0x22222c); }},
  // Thronsaal: großes Doppelportal gegenüber dem Thron
  7:{wall:3,u:0,w:3.6,h:5.2,frame:0x6e6880,arch:true,snd:'bogen',double:true,build(P,s,k){ const w2=s.w/2;
    const hs=s.h-w2, sh=new T.Shape(); // halbes Bogenblatt, Ursprung in der Türmitte
    if(k<0){ sh.moveTo(-w2,0); sh.lineTo(0,0); sh.lineTo(0,hs+w2); sh.absarc(0,hs,w2,RX,Math.PI,false); sh.lineTo(-w2,0); } else { sh.moveTo(0,0); sh.lineTo(w2,0); sh.lineTo(w2,hs); sh.absarc(0,hs,w2,0,RX,false); sh.lineTo(0,0); }
    add(P,new T.ExtrudeGeometry(sh,{depth:0.14,bevelEnabled:false}),0x5a3a22,0,0,0,{out:0.02});
    [0.8,2.4,3.6].forEach(y=>bx(P,w2-0.1,0.16,0.04,0xd9a84a,k*w2/2,y,0.16,{out:0.01})); sp(P,0.1,0xd9a84a,k*0.3,2.0,0.19,{out:0.01}); add(P,new T.TorusGeometry(0.16,0.03,5,14),0xd9a84a,k*0.3,1.8,0.2,{out:0.01});
    bx(P,w2*0.5,0.7,0.03,0xa81f33,k*w2/2,3.0,0.165,{out:0}); }},
  // Schmiede: geteilte Stalltür (oben und unten getrennt) zum Pferdestall, linke Wand vorn
  8:{wall:4,u:-4.1,w:1.9,h:3.3,frame:0x55586a,arch:true,snd:'bogen',hinge:-1,split:true,build(P,s,half){ const r=s.w/2, hs=s.h-r;
    if(half===0){ bx(P,s.w,1.6,0.12,0x8c5a32,s.w/2,0.8,0.06); for(let x=0.2;x<s.w;x+=0.3) bx(P,0.02,1.5,0.01,0x6a4128,x,0.8,0.125,{out:0}); bx(P,s.w-0.1,0.1,0.04,0x3a3a46,s.w/2,0.4,0.14,{out:0.01}); bx(P,s.w+0.04,0.1,0.2,0x6a4128,s.w/2,1.6,0.06); }
    else { const sh=new T.Shape(); sh.moveTo(0,1.62); sh.lineTo(s.w,1.62); sh.lineTo(s.w,hs); sh.absarc(r,hs,r,0,Math.PI,false); sh.lineTo(0,1.62); add(P,new T.ExtrudeGeometry(sh,{depth:0.12,bevelEnabled:false}),0x8c5a32,0,0,0,{out:0.02}); bx(P,s.w-0.1,0.1,0.04,0x3a3a46,s.w/2,2.2,0.14,{out:0.01}); add(P,new T.TorusGeometry(0.14,0.03,5,12),0x8d96a8,s.w/2,2.65,0.16,{out:0.01}); } }},
  // Zauberturm: schmale Bogentür mit leuchtendem Runenstern
  9:{wall:9,u:0,w:1.4,h:3.3,frame:0x3a2416,arch:true,snd:'bogen',hinge:1,build(P,s){ archLeaf(P,s.w,s.h,0x35263a,-s.w/2); const c=0x8ae0d8;
    for(let k=0;k<5;k++){ const a=k*Math.PI*2/5; stick(P,[-s.w/2+Math.sin(a)*0.3,2.1+Math.cos(a)*0.3,0.14],[-s.w/2+Math.sin(a+Math.PI*0.8)*0.3,2.1+Math.cos(a+Math.PI*0.8)*0.3,0.14],0.02,c); }
    P.children.slice(-5).forEach(m=>{ m.material=m.material.clone(); m.material.emissive=new T.Color(0x3a9a9a); m.material.emissiveIntensity=0.8; });
    sp(P,0.08,0xd9b44a,-s.w+0.22,1.4,0.16,{out:0.01}); [0.5,1.2].forEach(y=>bx(P,s.w-0.1,0.08,0.03,0xd9b44a,-s.w/2,y,0.135,{out:0.01})); }},
  // Baumhaus: Falltür im Boden mit Leiter nach unten
  4:{floor:true,x:4.6,z:-1.2,w:1.6,d:1.6,snd:'falltuer'},
};

/* ---------- Tür in den Raum setzen ---------- */
let cur=null;
function wallGeo(w){
  if(w.geo) return w.geo; const nx=w.n.x, nz=w.n.y;
  if(nx!==0){ const face=w.face!==undefined?w.face:-nx*ROOM.x1; return {o:{x:face,z:0},t:{x:0,z:1},a:w.u0??ROOM.z0,b:w.u1??ROOM.z1,h:w.h??ROOM.h}; }
  const face=w.face!==undefined?w.face:-nz*ROOM.z1; return {o:{x:0,z:face},t:{x:1,z:0},a:w.u0??ROOM.x0,b:w.u1??ROOM.x1,h:w.h??ROOM.h};
}
function blockRect(cx,cz,tx,tz,nx,nz,hw,d){   // Rechteck vor der Tür (achsparallele Hülle)
  const xs=[],zs=[]; for(const a of [-hw,hw]) for(const b of [0,d]){ xs.push(cx+tx*a+nx*b); zs.push(cz+tz*a+nz*b); }
  blocked.push({x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs),door:true});
}
function buildDoor(n){
  cur=null; const s=DOORS[n]; if(!s||!world) return;
  const hotOn=o=>{ o.userData.tap='tuer'; if(KIT.amb&&KIT.amb.hot) KIT.amb.hot.push(o); };
  if(s.floor){   // Falltür
    const F=new T.Group(); F.position.set(s.x,0,s.z); world.add(F); const hw=s.w/2, hd=s.d/2;
    const hole=flat(pix(64,64,s.blick||HATCH),s.w-0.1,s.d-0.1);
    hole.rotation.x=-RX; hole.position.y=0.012; F.add(hole);
    [[0,-hd],[0,hd]].forEach(([x,z])=>bx(F,s.w+0.2,0.06,0.12,0x6a4a30,x,0.03,z,{cast:false,out:0.012})); [[-hw,0],[hw,0]].forEach(([x,z])=>bx(F,0.12,0.06,s.d+0.2,0x6a4a30,x,0.03,z,{cast:false,out:0.012}));
    const P=new T.Group(); P.position.set(0,0.07,-hd); F.add(P);
    if(s.build) s.build(P,s,hd); else {
    bx(P,s.w-0.08,0.08,s.d-0.08,0xb8885a,0,0,hd,{out:0.015}); for(let x=-hw+0.3;x<hw;x+=0.32) bx(P,0.02,0.01,s.d-0.12,0x8c6238,x,0.045,hd,{out:0});
    [-0.4,0.4].forEach(x=>bx(P,0.12,0.02,s.d-0.2,0x55586a,x,0.05,hd,{out:0})); add(P,new T.TorusGeometry(0.1,0.025,5,12),0x8d96a8,0,0.06,s.d-0.25,{r:[RX,0,0],out:0.01});
    }
    hotOn(F);
    blocked.push({x0:s.x-hw-0.15,x1:s.x+hw+0.15,z0:s.z-hd-0.4,z1:s.z+hd+0.15,door:true});
    cur={s,n,parts:[{p:P,axis:'x',dir:-1,max:1.95}],t:-1,pos:{x:s.x,z:s.z+hd+1.2},kind:'floor'};
    return;
  }
  const w=walls[s.wall]; if(!w) return;
  const G=wallGeo(w), nx=w.n.x, nz=w.n.y, cx=G.o.x+G.t.x*s.u, cz=G.o.z+G.t.z*s.u;
  const F=new T.Group(); F.position.set(cx,0,cz); F.rotation.y=Math.atan2(nx,nz);
  // lokale x-Achse zeigt (nz,-nx); Wandkoordinate u läuft entlang G.t
  world.add(F); w.g.attach(F);
  frameAndView(F,s,n);
  const parts=[];
  if(s.double||s.swing){
    [-1,1].forEach(k=>{ const P=leafPivot(F,k*s.w/2,0.03); const L=new T.Group(); L.position.x=-k*s.w/2; P.add(L); s.build(L,s,k); parts.push({p:P,axis:'y',dir:k,max:s.swing?1.25:1.3}); });
  } else if(s.split){
    [0,1].forEach(half=>{ const P=leafPivot(F,-s.w/2,0.03); s.build(P,s,half); parts.push({p:P,axis:'y',dir:-1,max:half?1.5:1.35,delay:half?0:0.25}); });
  } else {
    const P=leafPivot(F,s.hinge*s.w/2,0.03); s.build(P,s); parts.push({p:P,axis:'y',dir:s.hinge,max:1.45});
  }
  hotOn(F);
  // an der Wand daneben hängt nichts, davor bleibt Platz
  wallBlocks.push({g:w.g,u0:s.u-s.w/2-0.35,u1:s.u+s.w/2+0.35,y0:0,y1:s.h+0.4});
  blockRect(cx,cz,G.t.x,G.t.z,nx,nz,s.w/2+0.2,1.35);
  cur={s,n,parts,t:-1,pos:{x:cx+nx*1.9,z:cz+nz*1.9},kind:s.swing?'swing':'door'};
}

/* ---------- Öffnen, Klang, Tier ---------- */
const OPEN=0.45, STAY=2.4, CLOSE=0.6;
function knock(){
  if(!cur) return;
  if(cur.t>=0&&cur.t<OPEN+STAY*0.6) return;   // geht schon auf
  cur.t=0; cur.closed=false; cur.flaps=0;
  if(!KIT.quiet()) SND[cur.s.snd].open();
  for(const a of actors){
    if(a.kind==='vac'||a.state==='held'||!(a.state==='idle'||a.state==='wander')) continue;
    a.wp={x:cur.pos.x,y:a.flyer?Math.max(1.2,a.y||0):(a.y||0),z:cur.pos.z}; a.state='wander'; a.t=4;
    if(typeof popupAt==='function') popupAt(new T.Vector3(a.x,(a.y||0)+1.7,a.z),'👀','info');
  }
}
function step(dt){
  if(!cur||cur.t<0) return;
  cur.t+=dt; const t=cur.t;
  if(cur.kind==='swing'){   // Schwingtür: auf, dann pendelt sie aus
    const a=t<0.25?t/0.25:Math.exp(-(t-0.25)*1.3)*Math.cos((t-0.25)*5.5);
    const k=Math.floor(Math.max(0,t-0.25)*5.5/Math.PI+0.5); if(k>cur.flaps&&k<6){ cur.flaps=k; if(!KIT.quiet()) SND.schwing.flap(k); }
    for(const q of cur.parts) q.p.rotation.y=q.dir*a*q.max;
    if(t>4){ for(const q of cur.parts) q.p.rotation.y=0; cur.t=-1; }
    return;
  }
  for(const q of cur.parts){
    const tt=t-(q.delay||0); let a;
    if(tt<0) a=0; else if(tt<OPEN) a=1-Math.pow(1-tt/OPEN,2); else if(tt<OPEN+STAY) a=1; else if(tt<OPEN+STAY+CLOSE){ const u=(tt-OPEN-STAY)/CLOSE; a=1-u*u; } else a=0;
    if(q.axis==='x') q.p.rotation.x=q.dir*a*q.max; else q.p.rotation.y=q.dir*a*q.max;
  }
  const end=OPEN+STAY+CLOSE+Math.max(...cur.parts.map(q=>q.delay||0));
  if(!cur.closed&&t>=end-0.05){ cur.closed=true; if(!KIT.quiet()) SND[cur.s.snd].close(); }
  if(t>=end){ cur.t=-1; }
}
let last=performance.now();
(function loop(now){ const dt=Math.min(0.05,(now-last)/1000); last=now; try{ step(dt); }catch(e){ cur=null; } requestAnimationFrame(loop); })(last);

/* beim Bauen jedes Raums mitsetzen (vor Kisten, Raum-Thema und Tier) */
const _buildRoom=buildRoom;
buildRoom=function(n){ _buildRoom(n); try{ buildDoor(n); blockWalls(n); }catch(e){ console.warn('Tür',e); } };
// Neue Räume bringen ihre Tür selbst mit (HSM_RAUM[n].tuer, siehe KAPITEL.md)
const RAUM=window.HSM_RAUM||{};
for(const n in RAUM){ const t=RAUM[n].tuer; if(!t) continue; DOORS[n]=t; if(t.blick) VIEW[n]=t.blick; if(t.klang) SND[t.snd=t.snd||'raum'+n]=t.klang; }
// Anklicken: Tür geht kurz auf
for(const n in DOORS){ const d=KIT.ROOMS[n]; if(!d) continue; const t0=d.tap; d.tap=(k,amb)=>{ if(k==='tuer'){ knock(); return; } if(t0) t0(k,amb); }; }
window.HSM_TUEREN={DOORS,knock,get cur(){ return cur; },tex:n=>DOORS[n].floor?pix(64,64,DOORS[n].blick||HATCH):pix(96,144,VIEW[n])};
})();
