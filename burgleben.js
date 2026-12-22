'use strict';
/* =========================================================
   Kapitel 2 lebendiger: wehende Banner und Wandteppiche, Wappen mit Helm (Visier klappt),
   Fackeln und Feuer zum Aufloderen, Vögel/Fledermäuse hinter den Fensterschlitzen.
   Alles zum Anklicken; sucht sich freie Wandstellen selbst (nicht vor Türen, Fenstern, Fackeln).
   ========================================================= */
(()=>{
const {ROOMS,hot,at}=KIT, RX=Math.PI/2;
const COL={5:[0x7a1a3a,0xe8c040],6:[0x3a7a4a,0xe8d890],8:[0xb8432a,0xd8d0c0],9:[0x2a3a8a,0xb8a0ee]};
const cloth=()=>{ noise(0.45,0.14,'bandpass',520,0.08); noise(0.3,0.08,'lowpass',900,0.1); };
const clank=n=>{ for(let i=0;i<n;i++){ tone('square',2400-i*260,1900-i*200,0.07,0.05,i*0.07); noise(0.05,0.1,'highpass',3200,0.3); } };

/* ---------- Bausteine (lokale Wandkoordinaten: x entlang der Wand, y hoch, z in den Raum) ---------- */
function stoff(f,u,yTop,wide,c,key){
  const [col,gold]=c, bw=wide?1.5:0.8, bl=wide?1.1:1.7, n=wide?6:8, sh=bl/n;
  const g=new T.Group(); g.position.set(u,0,0); f.add(g);
  bx(g,bw+0.24,0.07,0.07,0x4a3020,0,yTop,0.07,{out:0.01}); [-1,1].forEach(s=>sp(g,0.05,gold,s*(bw/2+0.14),yTop,0.07,{out:0.01}));
  const strips=[];
  for(let i=0;i<n;i++){
    const s=new T.Group(); s.position.set(0,yTop-0.06-(i+0.5)*sh,0.07); g.add(s);
    const k=!wide&&i>=n-3?1-(i-(n-4))*0.27:1, w=bw*k;
    bx(s,w,sh+0.012,0.03,col,0,0,0,{out:0.015,cast:false});
    if(k===1){ [-1,1].forEach(q=>bx(s,0.05,sh+0.012,0.034,gold,q*(w/2-0.02),0,0.003,{out:0,cast:false})); }
    if(wide&&(i===0||i===n-1)) bx(s,w,0.05,0.034,gold,0,0,0.003,{out:0,cast:false});
    if(wide&&i===2) add(s,new T.OctahedronGeometry(0.2),gold,0,-sh/2,0.03,{out:0.02,cast:false});
    if(!wide&&i===2) add(s,new T.OctahedronGeometry(0.15),gold,0,0,0.03,{out:0.02,cast:false});
    strips.push({s,i,z0:0.07});
  }
  hot(key,g); return {type:'stoff',g,strips,n,amp:wide?0.6:1};
}
function wappen(f,u,yC,c,key){
  const [col,gold]=c, g=new T.Group(); g.position.set(u,yC,0.07); f.add(g);
  const sw=[0.72,-0.72].map(r=>{ const q=new T.Group(); q.rotation.z=r; q.position.z=-0.01; g.add(q);
    bx(q,0.07,1.25,0.03,0xb8c0cc,0,0.1,0,{out:0.015,cast:false}); bx(q,0.32,0.06,0.06,gold,0,-0.5,0,{out:0.01,cast:false}); sp(q,0.045,gold,0,-0.62,0,{out:0.01});
    bx(q,0.03,1.1,0.035,0xe8eef8,0,0.1,0.004,{out:0,cast:false}); return q; });
  const sh=new T.Group(); g.add(sh);
  bx(sh,0.64,0.7,0.05,gold,0,0.02,0.03,{out:0.015,cast:false}); bx(sh,0.46,0.46,0.05,gold,0,-0.3,0.03,{r:[0,0,Math.PI/4],out:0.015,cast:false});
  bx(sh,0.56,0.62,0.06,col,0,0.02,0.045,{out:0.015,cast:false}); bx(sh,0.38,0.38,0.06,col,0,-0.3,0.045,{r:[0,0,Math.PI/4],out:0.015,cast:false});
  bx(sh,0.08,0.5,0.07,gold,0,-0.02,0.06,{out:0,cast:false}); bx(sh,0.36,0.08,0.07,gold,0,0.08,0.06,{out:0,cast:false});
  // Helm auf Konsole darunter, das Visier klappt
  const h=new T.Group(); h.position.set(0,-1.02,0.08); g.add(h);
  bx(h,0.34,0.05,0.24,0x4a3020,0,-0.22,0,{out:0.01,cast:false});
  sp(h,0.21,0x9aa4b6,0,0,0,{s:[1,1.05,1.05],out:0.02}); bx(h,0.05,0.12,0.36,0x7a8498,0,0.2,0,{out:0.01,cast:false});
  const vis=new T.Group(); vis.position.set(0,0.06,0.17); h.add(vis);
  bx(vis,0.34,0.26,0.04,0x7a8498,0,-0.1,0.02,{out:0.015,cast:false});
  for(let i=0;i<3;i++) bx(vis,0.2,0.02,0.05,0x1c1c28,0,-0.04-i*0.07,0.025,{out:0,cast:false});
  hot(key,g); return {type:'wappen',g,sh,sw,vis,wob:0,vt:99};
}

/* ---------- freie Wandstellen finden ---------- */
function place(n){
  const cands=walls.filter(w=>w.g.children[0]&&w.geo.h>=3.4&&w.geo.b-w.geo.a>=2.6);
  const used=new Map(), out=[];
  const kinds=[['stoff',true,1.9],['wappen',false,1.7],['stoff',false,1.2],['stoff',false,1.2],['wappen',false,1.7]];
  const step=Math.max(1,Math.floor(cands.length/kinds.length)), off=(n*3)%Math.max(1,cands.length);
  kinds.forEach((k,j)=>{
    for(let t=0;t<cands.length;t++){
      const w=cands[(off+j*step+t)%cands.length], bl=wallBlocks.filter(b=>b.g===w.g&&b.y1>1.6).concat(used.get(w.g)||[]);
      const need=k[2]/2, lo=w.geo.a+need+0.2, hi=w.geo.b-need-0.2; if(hi<lo) continue;
      const us=[]; for(let u=lo;u<=hi+1e-6;u+=0.2) us.push(u); us.sort((p,q)=>Math.abs(p)-Math.abs(q));
      const u=us.find(u=>!bl.some(b=>b.u1>u-need&&b.u0<u+need));
      if(u===undefined) continue;
      const l=used.get(w.g)||[]; l.push({u0:u-need,u1:u+need,y1:9}); used.set(w.g,l);
      out.push({w,u,kind:k[0],wide:k[1]}); return;
    }
  });
  return out;
}

/* ---------- Fensterschlitze: Vögel am Tag, Fledermäuse nachts ---------- */
function winLife(f,pl,bat){
  const gp=pl.geometry.parameters, W={f,x:pl.position.x,y:pl.position.y,w:gp.width,h:gp.height,birds:[],next:rnd(3,9),pl};
  for(let i=0;i<3;i++){
    const g=new T.Group(); g.visible=false; f.add(g); const c=bat?0x0a0a14:0x2a2a38, sz=bat?0.075:0.055;
    sp(g,sz*0.6,c,0,0,0,{s:[1,0.8,1.3],out:0,cast:false});
    const wings=[-1,1].map(k=>{ const w=new T.Group(); g.add(w); bx(w,sz*2.6,0.012,sz*1.2,c,k*sz*1.3,0,0,{out:0,cast:false}); return w; });
    W.birds.push({g,wings,t:-1,dur:2,dir:1,y0:0,del:0,bat});
  }
  return W;
}
function fly(W,b,fast,del){
  b.t=-(del||0); b.dur=(b.bat?3.4:2.6)/(fast?2.2:1); b.dir=Math.random()<0.5?-1:1; b.y0=rnd(-0.25,0.2)*W.h; b.amp=rnd(0.1,0.3)*W.h;
}
function tickWin(W,dt,t){
  W.next-=dt; if(W.next<=0){ W.next=rnd(7,18); const b=W.birds.find(b=>b.t<0&&b.g.visible===false); if(b) fly(W,b,false,0); }
  for(const b of W.birds){
    if(b.t===-1&&!b.g.visible) continue;
    b.t+=dt; if(b.t<0) continue;
    const k=b.t/b.dur; if(k>=1){ b.g.visible=false; b.t=-1; continue; }
    b.g.visible=true;
    const x=(k*2-1)*b.dir*W.w*0.42, y=b.y0+Math.sin(k*Math.PI)*b.amp+(b.bat?Math.sin(k*17)*0.05:0);
    b.g.position.set(W.x+x,W.y+y,0.1); b.g.rotation.z=b.dir*(0.15-k*0.4)*(b.bat?2:1); b.g.scale.setScalar(Math.min(1,k*8,(1-k)*8)+0.001);
    const fl=Math.sin(t*(b.bat?22:16)+b.dur*3)*0.8; b.wings[0].rotation.z=fl; b.wings[1].rotation.z=-fl;
  }
}

/* ---------- je Raum einhängen ---------- */
for(const ns in COL){
  const n=+ns, d=ROOMS[n]; if(!d) continue; const b0=d.build, u0=d.update, t0=d.tap, c=COL[n];
  d.build=function(a){
    b0.call(this,a);
    const L=a.lb={t:0,flare:0,pieces:[],wins:[],esse:null};
    place(n).forEach((p,i)=>{
      const w=p.w, f=w.g.children[0], h=w.geo.h, yTop=Math.min(h-0.5,4.3);
      L.pieces.push(p.kind==='wappen'?wappen(f,p.u,Math.min(h-1.15,3.4),c,'wappen'):stoff(f,p.u,yTop,p.wide,c,p.wide?'teppich':'banner'));
    });
    // Fenster
    walls.forEach(w=>{ const f=w.g.children[0]; if(!f) return;
      f.children.forEach(m=>{ if(m.isMesh&&m.geometry&&m.geometry.type==='PlaneGeometry'&&Math.abs(m.position.z-0.085)<1e-3&&m.material.type==='MeshBasicMaterial'){
        if(!m.userData.tap) hot('fenster',m);
        L.wins.push(winLife(f,m,n===5||S.night));
      } });
    });
    // Fackeln
    scene.updateMatrixWorld(true);
    torches.forEach(t=>{
      const s=new T.Mesh(new T.SphereGeometry(0.42,8,6),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));
      s.position.copy(t.wall.worldToLocal(new T.Vector3(t.x,t.y,t.z))); t.wall.add(s); hot('fackel',s);
    });
    // Feuerstelle / Esse
    const P=a.P, fp=n===6?P.kamin:n===8?P.esse:null;
    if(fp){ const q=at(fp,0,0.8), s=new T.Mesh(new T.SphereGeometry(0.9,8,6),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})); s.position.set(q.x,1.1,q.z); world.add(s); hot('esse',s); L.esse=q; }
  };
  d.update=function(dt,a){
    if(u0) u0.call(this,dt,a);
    const L=a.lb; if(!L) return; L.t+=dt; const t=L.t;
    L.flare=Math.max(0,L.flare-dt*0.7);
    if(L.flare>0) for(const fl of flames){ const k=1+L.flare*0.9; fl.g.scale.set(1+L.flare*0.35,fl.g.scale.y*k,1+L.flare*0.35); }
    for(const p of L.pieces){
      if(p.type==='stoff'){
        p.fl=Math.max(0,(p.fl||0)-dt*0.5);
        const amp=0.03+p.fl*0.2;
        for(const q of p.strips){ const r=(q.i+1)/p.n; q.s.position.z=q.z0+Math.sin(t*1.7+q.i*0.6+p.g.position.x)*amp*r*p.amp+(p.fl>0?Math.sin(t*9-q.i*0.9)*p.fl*0.07*r:0); }
      } else {
        p.wob=Math.max(0,p.wob-dt*0.9); const w=Math.sin(t*28)*p.wob*0.12;
        p.sh.rotation.z=w; p.sw[0].rotation.z=0.72-w*0.7; p.sw[1].rotation.z=-0.72-w*0.7;
        if(p.vt<1.4){ const o=p.vt/1.4; p.vis.rotation.x=-1.25*Math.min(1,Math.sin(Math.PI*o)*2.2); const was=p.vt; p.vt+=dt; if(was<1.3&&p.vt>=1.3) clank(1); } else p.vis.rotation.x=0;
      }
    }
    for(const W of L.wins) tickWin(W,dt,t);
  };
  d.tap=function(k,a){
    const L=a.lb;
    if(L){
      if(k==='banner'||k==='teppich'){ L.pieces.forEach(p=>{ if(p.type==='stoff') p.fl=1; }); cloth(); return; }
      if(k==='wappen'){ L.pieces.forEach(p=>{ if(p.type==='wappen'){ p.wob=1; p.vt=0; } }); clank(3); return; }
      if(k==='fackel'||k==='esse'){ L.flare=1.2; sfx.fire(); if(k==='esse'&&L.esse) puff(L.esse.x,1.0,L.esse.z,0.8); return; }
      if(k==='fenster'||k==='sterne'){ noise(0.16,0.1,'highpass',2600,0.4); L.wins.forEach(W=>W.birds.forEach((b,i)=>fly(W,b,true,i*0.12))); if(k==='fenster') return; }
    }
    if(t0) t0.call(this,k,a);
  };
}
})();
