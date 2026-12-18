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

/* ---------- Blick hinter die Tür (je Raum eigenes Bild) ---------- */
const VIEW={
  // Dachzimmer: Treppe nach unten im Treppenhaus
  0:(g,w,h)=>{ R(g,'#6a5a70',0,0,w,h); R(g,'#8a7890',0,0,w,h*0.55); for(let i=0;i<8;i++){ R(g,'#b8885a',4+i*1.5,h*0.55+i*3.6,w-8-i*3,3); R(g,'#7a5638',4+i*1.5,h*0.55+i*3.6+3,w-8-i*3,1); } R(g,'#c8b8d0',w-7,10,2,h*0.5); R(g,'#fff2b0',w/2-3,8,6,5); },
  // Retro-Diner: Küche mit Kacheln, Herd und Dampf
  1:(g,w,h)=>{ for(let y=0;y<h;y+=4) for(let x=0;x<w;x+=4) R(g,(x+y)%8?'#e8f4f0':'#bfe6dc',x,y,4,4); R(g,'#c0c8d0',2,h*0.55,w-4,h*0.45); R(g,'#30343f',5,h*0.52,w-10,3); R(g,'#d8323c',6,h*0.6,8,6); R(g,'#f2cf4e',w-14,h*0.6,8,6); R(g,'rgba(255,255,255,.6)',8,h*0.3,5,9); R(g,'rgba(255,255,255,.45)',w-12,h*0.25,4,10); },
  // Wohnzimmer: Flur mit Garderobe und Läufer
  2:(g,w,h)=>{ R(g,'#e8d8b8',0,0,w,h); R(g,'#c8a878',0,h*0.75,w,h*0.25); R(g,'#a83a4a',w*0.3,h*0.78,w*0.4,h*0.22); R(g,'#8c6238',3,h*0.18,w-6,2); [[5,'#4d8fe0'],[13,'#f29a4a'],[21,'#6a8a4a']].forEach(([x,c])=>R(g,c,x,h*0.2,5,14)); R(g,'#fff2b0',w/2-2,3,4,3); },
  // Spa-Bad: Sauna aus Holz mit warmem Licht
  3:(g,w,h)=>{ R(g,'#d8a868',0,0,w,h); for(let y=2;y<h;y+=5) R(g,'#b8884a',0,y,w,1); R(g,'#8c6238',0,h*0.6,w,4); R(g,'#8c6238',0,h*0.8,w,4); R(g,'#5a5a64',w-12,h*0.72,8,10); R(g,'#e0623a',w-10,h*0.7,4,3); R(g,'rgba(255,220,150,.35)',0,0,w,h); },
  // Turmgemach: Wendeltreppe aus Stein
  5:(g,w,h)=>{ R(g,'#3a3446',0,0,w,h); for(let i=0;i<9;i++){ const x=(i%2?w*0.15:w*0.4); R(g,'#8a84a4',x,h-6-i*6,w*0.45,4); R(g,'#5a5668',x,h-2-i*6,w*0.45,2); } R(g,'#f2c14e',w-6,12,3,5); },
  // Gewölbeküche: Vorratskammer mit Fässern und Würsten
  6:(g,w,h)=>{ R(g,'#4a3428',0,0,w,h); R(g,'#6a4a38',0,h*0.7,w,h*0.3); [[4,'#8c5a32'],[16,'#7a4a2a']].forEach(([x,c])=>{ R(g,c,x,h*0.55,10,14); R(g,'#55586a',x,h*0.6,10,1); R(g,'#55586a',x,h*0.66,10,1); }); for(let i=0;i<5;i++) R(g,'#a8503a',4+i*5,8,3,9); R(g,'#3a2a20',2,6,w-4,2); },
  // Thronsaal: Burghof im Tageslicht
  7:(g,w,h)=>{ R(g,'#9fd0f0',0,0,w,h*0.5); R(g,'#c8c0b0',0,h*0.3,w,h*0.25); for(let x=0;x<w;x+=6) R(g,'#c8c0b0',x,h*0.26,3,3); R(g,'#a8a090',0,h*0.55,w,h*0.45); R(g,'#7ab86a',0,h*0.82,w,h*0.18); R(g,'#a81f33',w*0.45,h*0.08,2,h*0.24); R(g,'#a81f33',w*0.45+2,h*0.08,6,5); },
  // Schmiede: Stall mit Heu und Pferdekopf
  8:(g,w,h)=>{ R(g,'#6a4a30',0,0,w,h); for(let x=0;x<w;x+=6) R(g,'#5a3a22',x,0,1,h); R(g,'#e8c860',0,h*0.75,w,h*0.25); R(g,'#8c5a32',3,h*0.45,w-6,3); R(g,'#8c6238',w*0.45,h*0.28,9,7); R(g,'#8c6238',w*0.45+5,h*0.34,6,9); R(g,'#22222c',w*0.45+2,h*0.3,1,1); },
  // Zauberturm: Treppe in den Sternenhimmel
  9:(g,w,h)=>{ R(g,'#1a1840',0,0,w,h); for(let i=0;i<22;i++) R(g,i%3?'#fff6c0':'#b8a0ee',(i*13)%w,(i*i*7)%h,1,1); for(let i=0;i<6;i++) R(g,'#3a3a8a',w*0.2+i*2,h-6-i*7,w*0.5,3); R(g,'#b8a0ee',w*0.7,10,4,4); },
};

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
    const t=pix(32,48,VIEW[n]); t.repeat.set(1/w,1/h); t.offset.set(0.5,0);
    const m=new T.Mesh(new T.ShapeGeometry(sh),new T.MeshBasicMaterial({map:t})); m.position.z=0.015; F.add(m);
  } else {
    bx(F,w+0.36,0.2,0.16,fc,0,h+0.1,0.05,{out:0.02,cast:false});
    [-1,1].forEach(k=>bx(F,0.18,h+0.2,0.16,fc,k*(w/2+0.09),(h+0.2)/2,0.05,{out:0.02,cast:false}));
    const m=flat(pix(32,48,VIEW[n]),w,h); m.position.set(0,h/2,0.015); F.add(m);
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
    const hole=flat(pix(16,16,(g,w,h)=>{ R(g,'#2a1c12',0,0,w,h); R(g,'#4a3020',0,0,w,2); for(let y=3;y<h;y+=4) R(g,'#8c6238',3,y,w-6,1); R(g,'#6a4a30',3,0,1,h); R(g,'#6a4a30',w-4,0,1,h); }),s.w-0.1,s.d-0.1);
    hole.rotation.x=-RX; hole.position.y=0.012; F.add(hole);
    [[0,-hd],[0,hd]].forEach(([x,z])=>bx(F,s.w+0.2,0.06,0.12,0x6a4a30,x,0.03,z,{cast:false,out:0.012})); [[-hw,0],[hw,0]].forEach(([x,z])=>bx(F,0.12,0.06,s.d+0.2,0x6a4a30,x,0.03,z,{cast:false,out:0.012}));
    const P=new T.Group(); P.position.set(0,0.07,-hd); F.add(P);
    bx(P,s.w-0.08,0.08,s.d-0.08,0xb8885a,0,0,hd,{out:0.015}); for(let x=-hw+0.3;x<hw;x+=0.32) bx(P,0.02,0.01,s.d-0.12,0x8c6238,x,0.045,hd,{out:0});
    [-0.4,0.4].forEach(x=>bx(P,0.12,0.02,s.d-0.2,0x55586a,x,0.05,hd,{out:0})); add(P,new T.TorusGeometry(0.1,0.025,5,12),0x8d96a8,0,0.06,s.d-0.25,{r:[RX,0,0],out:0.01});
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
// Anklicken: Tür geht kurz auf
for(const n in DOORS){ const d=KIT.ROOMS[n]; if(!d) continue; const t0=d.tap; d.tap=(k,amb)=>{ if(k==='tuer'){ knock(); return; } if(t0) t0(k,amb); }; }
window.HSM_TUEREN={DOORS,knock,get cur(){ return cur; }};
})();
