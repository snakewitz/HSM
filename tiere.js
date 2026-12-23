/* Tiere: Wegfinden (A* auf 0,25er Raster), Tragen ohne durch Möbel zu rutschen,
   Absetzen auf freien Möbelflächen, Rückzugsort je Level mit Ausruhen und seltenem Nickerchen. */
(function(){
const CELL=0.25;
/* ---------- Wegfinden ---------- */
let gridC=null;
function grid(rad){
  const sig=rad.toFixed(2)+'|'+ROOM.x0+','+ROOM.x1+','+ROOM.z0+','+ROOM.z1+'|'+blocked.map(r=>(r.x0+r.x1*3+r.z0*7+r.z1*11+(r.o?r.o.x+r.o.z:0)).toFixed(2)).join(',');
  if(gridC&&gridC.sig===sig) return gridC;
  const nx=Math.floor((ROOM.x1-ROOM.x0)/CELL)+1, nz=Math.floor((ROOM.z1-ROOM.z0)/CELL)+1, free=new Uint8Array(nx*nz);
  for(let j=0;j<nz;j++) for(let i=0;i<nx;i++) free[j*nx+i]=isBlocked(ROOM.x0+i*CELL,ROOM.z0+j*CELL,rad)?0:1;
  return gridC={sig,nx,nz,free};
}
const cx=(G,i)=>ROOM.x0+i*CELL, cz=(G,j)=>ROOM.z0+j*CELL;
function nearCell(G,x,z,maxR){
  const i0=Math.round((x-ROOM.x0)/CELL), j0=Math.round((z-ROOM.z0)/CELL);
  let best=-1, bd=1e9;
  for(let r=0;r<=maxR&&best<0;r++) for(let j=j0-r;j<=j0+r;j++) for(let i=i0-r;i<=i0+r;i++){
    if(i<0||j<0||i>=G.nx||j>=G.nz||!G.free[j*G.nx+i]) continue;
    const d=Math.hypot(cx(G,i)-x,cz(G,j)-z); if(d<bd){ bd=d; best=j*G.nx+i; }
  }
  return best;
}
function los(x0,z0,x1,z1,rad){
  const d=Math.hypot(x1-x0,z1-z0), n=Math.ceil(d/0.1);
  for(let k=1;k<n;k++){ const u=k/n; if(isBlocked(x0+(x1-x0)*u,z0+(z1-z0)*u,rad)) return false; }
  return true;
}
function plan(a,tx,tz){
  const rad=a.rad, G=grid(rad), s=nearCell(G,a.x,a.z,4), g=nearCell(G,tx,tz,6);
  if(s<0||g<0) return null;
  const N=G.nx*G.nz, gs=new Float32Array(N).fill(1e9), from=new Int32Array(N).fill(-1), shut=new Uint8Array(N);
  const gx=g%G.nx, gz=(g/G.nx)|0, h=k=>{ const dx=Math.abs(k%G.nx-gx), dz=Math.abs(((k/G.nx)|0)-gz); return Math.max(dx,dz)+0.414*Math.min(dx,dz); };
  const heap=[]; const push=(k,f)=>{ heap.push([f,k]); let i=heap.length-1; while(i>0){ const p=(i-1)>>1; if(heap[p][0]<=heap[i][0]) break; [heap[p],heap[i]]=[heap[i],heap[p]]; i=p; } };
  const pop=()=>{ const top=heap[0], last=heap.pop(); if(heap.length){ heap[0]=last; let i=0; for(;;){ const l=i*2+1, r=l+1; let m=i; if(l<heap.length&&heap[l][0]<heap[m][0]) m=l; if(r<heap.length&&heap[r][0]<heap[m][0]) m=r; if(m===i) break; [heap[m],heap[i]]=[heap[i],heap[m]]; i=m; } } return top[1]; };
  gs[s]=0; push(s,h(s)); let found=false;
  while(heap.length){
    const k=pop(); if(shut[k]) continue; shut[k]=1; if(k===g){ found=true; break; }
    const i=k%G.nx, j=(k/G.nx)|0;
    for(let dj=-1;dj<=1;dj++) for(let di=-1;di<=1;di++){
      if(!di&&!dj) continue; const ni=i+di, nj=j+dj; if(ni<0||nj<0||ni>=G.nx||nj>=G.nz) continue;
      const q=nj*G.nx+ni; if(!G.free[q]||shut[q]) continue;
      if(di&&dj&&(!G.free[j*G.nx+ni]||!G.free[nj*G.nx+i])) continue; // keine Ecken schneiden
      const ng=gs[k]+(di&&dj?1.414:1); if(ng<gs[q]){ gs[q]=ng; from[q]=k; push(q,ng+h(q)); }
    }
  }
  if(!found) return null;
  const pts=[]; for(let k=g;k!==s&&k>=0;k=from[k]) pts.push({x:cx(G,k%G.nx),z:cz(G,(k/G.nx)|0)});
  pts.reverse();
  if(!isBlocked(tx,tz,rad)&&(!pts.length||los(pts[pts.length-1].x,pts[pts.length-1].z,tx,tz,rad))) pts.push({x:tx,z:tz});
  if(!pts.length) pts.push({x:cx(G,s%G.nx),z:cz(G,(s/G.nx)|0)});
  // glätten: Punkte überspringen, solange freie Sicht besteht
  const out=[]; let px=a.x, pz=a.z, i=0;
  while(i<pts.length){
    let j=pts.length-1; while(j>i&&!los(px,pz,pts[j].x,pts[j].z,rad*0.98)) j--;
    out.push(pts[j]); px=pts[j].x; pz=pts[j].z; i=j+1;
  }
  return out;
}
const _walk=walkTo;
walkTo=function(a,tx,tz,speed,dt){
  if(a.flyer) return _walk(a,tx,tz,speed,dt);
  const key=tx.toFixed(2)+','+tz.toFixed(2);
  if(a._pk!==key||!a._path||time-(a._ptime||0)>0.5){
    a._pk=key; a._path=plan(a,tx,tz); a._pi=0; a._rp=0; a._pdur=0;
    if(!a._path){ a._pk=null; a.walkT=0; a.stuck=0; return 2; }
  }
  a._ptime=time; a._pdur+=dt;
  const P=a._path, end=()=>{ a._path=null; a._pk=null; a.walkT=0; a.stuck=0; };
  if(a._pdur>30){ end(); return 2; }
  if(a._pi<P.length-1&&Math.hypot(P[a._pi].x-a.x,P[a._pi].z-a.z)<0.3){ a._pi++; a.walkT=0; }
  const w=P[a._pi], r=_walk(a,w.x,w.z,speed,dt);
  if(r===1){ if(a._pi>=P.length-1){ end(); return 1; } a._pi++; a.walkT=0; return 0; }
  if(r===2){
    if(++a._rp>2){ end(); return 2; }
    a._path=plan(a,tx,tz); a._pi=0; if(!a._path){ end(); return 2; }
  }
  return 0;
};
const reach=(a,x,z)=>{ const p=plan(a,x,z); if(!p) return false; a._pk=x.toFixed(2)+','+z.toFixed(2); a._path=p; a._pi=0; a._rp=0; a._pdur=0; a._ptime=time; return true; };
// Unfug nur mit erreichbarem Anlaufpunkt
const _mischief=mischief;
mischief=function(a){
  for(let n=0;n<5;n++){
    if(!_mischief(a)) return false;
    if(!a.bp||reach(a,a.bp.x,a.bp.z)) return true;
    a.state='idle';
  }
  return false;
};

/* ---------- Tragen und Absetzen ---------- */
const bx=new T.Box3();
function topOf(o){
  const g=o.g; if(!g||!g.visible) return 0;
  const k=g.position.x+','+g.position.y+','+g.position.z+','+g.rotation.y;
  if(o._tk!==k){ o._tk=k; bx.setFromObject(g); o._top=bx.min.y-(o.y0||0)<0.9?bx.max.y:0; }
  return o._top;
}
function topAt(x,z,rad){
  let h=0;
  for(const f of furns) if(f.rect&&!f.hang&&rectDist(f.rect,x,z)<rad) h=Math.max(h,topOf(f));
  if(typeof boxes!=='undefined') for(const b of boxes) if(b.rect&&b.g&&rectDist(b.rect,x,z)<rad) h=Math.max(h,topOf(b));
  return h;
}
const hOf=a=>a.kind==='narr'?1.4:a.kind==='turtle'?0.45:a.kind==='drache'?0.9:0.7;
const okSurf=(a,s)=>a.kind!=='vac'&&s.kind==='furn'&&!s.cont&&!s.rail&&s.y<5&&(s.clear||99)>=hOf(a)
  &&(s.o?Math.min(s.hw,s.hd)*2:Math.min(s.x1-s.x0,s.z1-s.z0))>=a.rad*1.3;
perchHit=function(a){ ray.setFromCamera(ndc,camera); return surfaceHit(s=>okSurf(a,s),null); };
// freier Platz für das Tier auf einer Fläche (nicht auf Dingen)
function spotOn(s,x,z,rad){
  const m=rad*0.75, own=items.filter(i=>isOn(i)&&i.baseSurf===s);
  const free=p=>own.every(i=>Math.hypot(i.x-p.x,i.z-p.z)>i.r+rad*0.6);
  if(s.o){
    const hw=s.hw-m, hd=s.hd-m; if(hw<0||hd<0) return null;
    const L=toLocal(s,x,z), u0=clamp(L.u,-hw,hw), v0=clamp(L.v,-hd,hd), c=[];
    for(let u=-hw;u<=hw+1e-6;u+=0.25) for(let v=-hd;v<=hd+1e-6;v+=0.25) c.push({u,v});
    c.push({u:u0,v:v0}); c.sort((p,q)=>Math.hypot(p.u-u0,p.v-v0)-Math.hypot(q.u-u0,q.v-v0));
    for(const q of c){ const p=toWorldS(s,q.u,q.v); if(free(p)) return p; }
    return null;
  }
  const x0=s.x0+m, x1=s.x1-m, z0=s.z0+m, z1=s.z1-m; if(x1<x0||z1<z0) return null;
  const px=clamp(x,x0,x1), pz=clamp(z,z0,z1), c=[{x:px,z:pz}];
  for(let u=x0;u<=x1+1e-6;u+=0.25) for(let v=z0;v<=z1+1e-6;v+=0.25) c.push({x:u,z:v});
  c.sort((p,q)=>Math.hypot(p.x-px,p.z-pz)-Math.hypot(q.x-px,q.z-pz));
  return c.find(free)||null;
}
updateHeld=function(a,dt){
  const b=perchHit(a);
  if(b){
    const k=1-Math.exp(-dt*18), r=a.rad*0.8;
    let nx=a.x+(b.px-a.x)*k, nz=a.z+(b.pz-a.z)*k;
    const tNext=topAt(nx,nz,r), ty=Math.max(b.y,topAt(b.px,b.pz,r),tNext,topAt(a.x,a.z,r))+1.0;
    if(tNext>a.y-0.02){ nx=a.x; nz=a.z; } // erst hoch, dann drüber: nie durch Möbel
    a.x=nx; a.z=nz; a.y+=(ty-a.y)*(1-Math.exp(-dt*22));
  }
  a.g.position.set(a.x,a.y,a.z); a.g.rotation.y=a.heading;
  if(a.legs){ a.phase+=dt*9; a.legs.forEach((l,i)=>l.rotation.x=Math.sin(a.phase+i*2)*0.35); if(a.inner) a.inner.rotation.x=-0.2; }
};
dropActor=function(){
  const a=petDrag; petDrag=null; if(!a) return;
  const b=perchHit(a); a.tgt=null; a.walkT=0; a._path=null; a.goRest=null;
  const it=RZ(), fin=()=>{ puff(a.x,a.y,a.z,0.8); sfx.thud(); placeActor(a); };
  if(it&&a.kind!=='vac'&&b&&Math.hypot(b.px-it.x,b.pz-it.z)<it.r+0.25){ const p=restSpot(it); a.x=p.x; a.z=p.z; a.y=p.y; beginRest(a,it); fin(); return; }
  const s=b&&b.cand.surf&&b.cand.surf.kind==='furn'?b.cand.surf:null, p=s&&spotOn(s,b.px,b.pz,a.rad);
  if(p){ a.x=p.x; a.z=p.z; a.y=s.y; a.state='idle'; a.t=rnd(6,10); }
  else { const q=nearestFree(b?b.px:a.x,b?b.pz:a.z,a.rad); a.x=q.x; a.z=q.z; a.y=hoeheAn(q.x,q.z); a.state='idle'; a.t=rnd(2,4); }
  fin();
};

/* ---------- Rückzugsort ---------- */
const RZ=()=>{ const k=(window.HSM_RUECKZUG||{})[levelIdx]; return k?items.find(i=>i.type===k&&i.state==='placed')||null:null; };
function restSpot(it){
  const s=(window.HSM_RUECKZUG_SPOT||{})[it.type]||{x:0,z:0,y:it.h}, c=Math.cos(it.yaw), n=Math.sin(it.yaw);
  return {x:it.x+s.x*c+s.z*n, z:it.z-s.x*n+s.z*c, y:it.y+s.y};
}
// hohe Rückzugsorte nur auf den Boden, keiner in Schränke, an Stangen oder auf Dinge
const _eval=evalPlacement;
evalPlacement=function(item,b){
  const r=_eval(item,b); const d=item.def;
  if(r.valid&&d&&d.rueckzug){
    const s=r.surf, fl=s&&(s.kind==='floor'||s.kind==='rug');
    if((r.sup&&r.sup.kind==='item')||(s&&(s.cont||s.rail))||(d.low===false&&!fl)){ r.valid=false; r.reason=d.low===false?'Steht nur auf dem Boden':'Kein Platz'; }
  }
  return r;
};
const _knock=knockItem;
knockItem=function(it,f){ if(it&&it.def&&it.def.rueckzug) return; return _knock(it,f); };
// beim Laden: Rückzugsort auf einen freien Platz am Rand stellen, falls er fehlt
function ensureRZ(n){
  const k=(window.HSM_RUECKZUG||{})[n]; if(!k||!ITEMDEF[k]) return;
  if(items.some(i=>i.type===k)||queue.some(q=>q.split(':')[0]===k)) return;
  const it=createItem(k+':0'), rad=it.r+0.25; let best=null;
  for(let i=0;i<120;i++){
    const x=rnd(ROOM.x0+rad,ROOM.x1-rad), z=rnd(ROOM.z0+rad,ROOM.z1-rad);
    if(isBlocked(x,z,rad)||items.some(o=>isOn(o)&&o.y-hoeheAn(o.x,o.z)<0.1&&Math.hypot(o.x-x,o.z-z)<o.r+rad)) continue;
    const e=Math.min(x-ROOM.x0,ROOM.x1-x,z-ROOM.z0,ROOM.z1-z)+Math.abs(x)*0.05;
    if(!best||e<best.e) best={x,z,e};
  }
  const p=best||nearestFree(0,1,rad);
  it.yaw=Math.atan2(-p.x,-p.z); it.group.rotation.y=it.yaw; // schaut in den Raum
  dropOnFloorNear(it,p.x,p.z); total++; saveGame();
}
const _load=loadLevel;
loadLevel=function(n){ _load(n); ensureRZ(n); };

/* ---------- Ausruhen und Nickerchen ---------- */
const RESTING=s=>s==='rest'||s==='nap'||s==='toRest';
function unpose(a){
  a.stretch=null;
  if(!a._posed) return; a._posed=false;
  a.g.scale.set(1,1,1); if(a.head) a.head.rotation.x=0;
  const o=a._o; if(!o) return;   // Haltung zurücksetzen
  if(o.fly){ a.inner.rotation.copy(o.ir); a.inner.position.copy(o.ip); a.inner.scale.set(1,1,1); if(a.wings) a.wings.forEach(w=>w.rotation.set(0,0,0)); return; }
  a.body.rotation.set(0,0,0); a.tail.rotation.copy(o.tr);
  a.body.position.y=o.by; a.body.scale.set(1,1,1); a.inner.rotation.copy(o.ir);
  a.head.position.copy(o.hp); a.head.rotation.copy(o.hr); a.head.scale.set(1,1,1);
  a.tail.rotation.copy(o.tr); a.legs.forEach((l,i)=>{ l.position.copy(o.lp[i]); l.rotation.set(0,0,0); l.scale.set(1,1,1); });
}
function beginRest(a,it){
  a.rz=it; a.state='rest'; a.t=rnd(14,26); a.goRest=null; a.moving=false;
  a.heading=it.yaw; a.napNext=a.napNext||rnd(180,300);
}
function leaveRest(a){
  unpose(a); a.state='idle'; a.t=rnd(0.6,1.5); a.rz=null; a.restCd=rnd(35,70);
}
function goRest(a){
  const it=RZ(); if(!it||!it.baseSurf) return false;
  const p=restSpot(it); if(p.y-hoeheAn(p.x,p.z)>3.2) return false;
  if(a.flyer){ a.rz=it; a.state='toRest'; return true; }
  const ap=Math.hypot(p.x-a.x,p.z-a.z)<0.2&&!isBlocked(p.x,p.z,a.rad)?{x:p.x,z:p.z}:nearestFree(p.x,p.z,a.rad);
  if(!reach(a,ap.x,ap.z)) return false;
  a.wp=ap; a.state='wander'; a.goRest=it; return true;
}
const _pick=pickPetGoal;
pickPetGoal=function(a){
  a.goRest=null;
  if(a.y-hoeheAn(a.x,a.z)<=0.05&&!treats.length&&a.mood>=40&&(a.restCd||0)<=0&&Math.random()<0.45&&goRest(a)) return;
  _pick(a);
};
function pose1(a,dt){
  a._posed=true; const nap=a.state==='nap', k=Math.min(1,dt*6);
  const sy=nap?0.78:0.86; a.g.scale.x+=(1.06-a.g.scale.x)*k; a.g.scale.z+=(1.06-a.g.scale.z)*k; a.g.scale.y+=(sy-a.g.scale.y)*k;
  if(a.legs) a.legs.forEach(l=>l.rotation.x*=1-k);
  if(a.head) a.head.rotation.x+=((nap?0.45:0.1)-a.head.rotation.x)*k;
  if(a.tail){ a.tailT=(a.tailT||0)+dt*(nap?0.8:2); a.tail.rotation.y=Math.sin(a.tailT)*0.3; }
  if(a.wings) a.wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*0.1);
}
/* Kapitel 1: eigene Haltungen. Ausruhen = entspannt daliegen und sich umsehen, Nickerchen = einrollen und atmen. */
const CH1=k=>k==='dog'||k==='cat'||k==='turtle'||k==='rabbit'||k==='hermelin'||k==='gans'||k==='narr';
/* Kapitel 2, Flieger ohne Beine: Eule sitzt aufgeplustert auf der Stange, Drache liegt zusammengerollt auf dem Hort */
function poseFly(a,dt){
  a._posed=true;
  if(!a._o) a._o={fly:1,ir:a.inner.rotation.clone(),ip:a.inner.position.clone()};
  const nap=a.state==='nap', k=Math.min(1,dt*4), t=(a.poseT=(a.poseT||0)+dt), owl=a.kind==='eule';
  const to=(obj,prop,v)=>{ obj[prop]+=(v-obj[prop])*k; };
  const sway=(f,amp)=>Math.sin(t*f)*amp*Math.max(0,Math.min(1,Math.sin(t*f*0.5)*3));
  const br=Math.sin(t*(nap?1.2:2)), I=a.inner;
  const sx=nap?1.05:1, sy=(nap?(owl?0.86:0.8):1)+br*(nap?0.035:0.02);
  to(I.scale,'x',sx); to(I.scale,'z',sx); I.scale.y+=(sy-I.scale.y)*Math.min(1,dt*8);
  to(I.position,'y',a._o.ip.y+(owl?0:(nap?-0.14:-0.09)));
  to(I.rotation,'x',nap?(owl?0.22:0.32):0);
  to(I.rotation,'y',nap?(owl?0.3:0.5):sway(owl?0.7:0.6,owl?0.75:0.45));
  const sb=a.stretch!=null?Math.sin(Math.PI*Math.max(0,Math.min(1,1-a.stretch/0.9))):0;
  if(sb) I.scale.y*=1+0.08*sb;
  if(a.wings) a.wings.forEach((w,i)=>{ const d=(owl?0.12:(nap?1.05:0.75))*(1-sb); w.rotation.z+=((i?-1:1)*d+(i?1:-1)*0.7*sb-w.rotation.z)*k; });
  a.g.scale.set(1,1,1);
}
function pose(a,dt){
  if((a.kind==='eule'||a.kind==='drache')&&a.inner) return poseFly(a,dt);
  if(!(CH1(a.kind)||a.ruhe)||!a.body||!a.legs||a.legs.length<4) return pose1(a,dt);
  a._posed=true;
  if(!a._o) a._o={by:a.body.position.y,hp:a.head.position.clone(),hr:a.head.rotation.clone(),tr:a.tail.rotation.clone(),ir:a.inner.rotation.clone(),lp:a.legs.map(l=>l.position.clone())};
  const o=a._o, nap=a.state==='nap', k=Math.min(1,dt*4), t=(a.poseT=(a.poseT||0)+dt), kind=a.species||a.kind;
  const to=(obj,prop,v,kk)=>{ obj[prop]+=(v-obj[prop])*(kk||k); };
  const sway=(f,amp)=>Math.sin(t*f)*amp*Math.max(0,Math.min(1,Math.sin(t*f*0.5)*3));   // schaut sich um, hält dann kurz still
  const br=Math.sin(t*(nap?1.3:(kind==='rabbit'?3:2)));
  // Zielwerte je Tier und Zustand
  const P={y:o.by,front:0,back:0,legS:1,headX:0,headY:0,headZ:o.hp.z,headS:1,tailX:o.tr.x,tailY:0,tailZ:o.tr.z,bodyX:0};
  if(a.ruhe) Object.assign(P,a.ruhe(nap,t,sway,o,P));   // eigene Haltung aus der Tierart
  else if(kind==='dog'){
    Object.assign(P,{y:nap?0.25:0.27,front:-1.35,back:1.25,headX:nap?0.7:0.05,headY:nap?0.6:sway(0.9,0.6),tailY:nap?0.8:Math.sin(t*1.6)*0.3});
  } else if(kind==='cat'){
    Object.assign(P,{y:nap?0.18:0.2,legS:0.28,headX:nap?0.85:0.05,headY:nap?0.4:sway(0.8,0.55),tailX:-1.45,tailY:nap?1.1:Math.sin(t*0.9)*0.3});
  } else if(kind==='rabbit'){
    Object.assign(P,{y:nap?0.24:0.27,legS:0.3,headX:nap?0.65:0.1,headY:nap?0.3:sway(1.1,0.5),tailY:0});
    if(!nap) P.headS=1+Math.sin(t*14)*0.025*Math.max(0,Math.sin(t*0.7));   // Näschen zuckt
  } else if(kind==='hermelin'){   // Hermelin: Brotlaib, Schwanz um den Körper
    Object.assign(P,{y:nap?0.3:0.31,legS:0.28,headX:nap?0.75:0.05,headY:nap?0.55:sway(1,0.6),tailX:nap?0.2:0.25,tailY:nap?1.0:Math.sin(t*1.4)*0.35});
  } else if(kind==='gans'){   // Gans brütet: Hals aufrecht, im Schlaf auf den Rücken gelegt
    Object.assign(P,{y:nap?0.25:0.27,legS:0.2,headX:nap?-1.45:-0.1,headY:nap?0:sway(0.8,0.8),tailX:nap?0.1:0.05,tailY:nap?0:Math.sin(t*2.2)*0.25});
  } else if(kind==='narr'){   // Narr sitzt mit ausgestreckten Beinen, Hut wippt; im Schlaf nach vorn gesackt
    Object.assign(P,{y:nap?0.1:0.12,front:-1.45,back:nap?-0.9:-0.6,headX:nap?0.75:0.05,headY:nap?0.3:sway(0.9,0.7),bodyX:nap?0.3:0,tailZ:Math.sin(t*(nap?0.8:1.7))*(nap?0.1:0.22)});
  } else {   // Schildkröte
    Object.assign(P,{y:nap?0.26:0.3,legS:nap?0.2:0.4,headX:0,headY:nap?0:sway(0.7,0.7),headZ:nap?o.hp.z-0.22:o.hp.z,headS:nap?0.55:1});
  }
  if(a.stretch!=null){   // vor dem Aufstehen strecken: erst Verbeugung, dann hoch
    const s=Math.max(0,Math.min(1,1-a.stretch/0.9)), bw=Math.sin(Math.PI*s), m=Math.min(1,s*1.4);
    P.y+=(o.by-P.y)*m; P.legS+=(1-P.legS)*m; P.front=P.front*(1-m)-0.45*bw; P.back*=1-m; P.bodyX+=0.22*bw;
    P.headX=P.headX*(1-m)-0.25*bw; P.headY*=1-m; P.headS+=(1-P.headS)*m; P.headZ+=(o.hp.z-P.headZ)*m; P.tailX+=(o.tr.x-P.tailX)*m;
  }
  to(a.body.position,'y',P.y+br*0.008);
  a.body.scale.y+=((1+br*(nap?0.035:0.02))-a.body.scale.y)*Math.min(1,dt*8);
  to(a.inner.rotation,'x',0); to(a.inner.rotation,'z',0);
  to(a.head.rotation,'x',P.headX); to(a.head.rotation,'y',P.headY); to(a.head.position,'z',P.headZ);
  to(a.head.scale,'x',P.headS); to(a.head.scale,'y',P.headS); to(a.head.scale,'z',P.headS);
  a.legs.forEach((l,i)=>{ to(l.rotation,'x',i<2?P.front:P.back); to(l.scale,'y',P.legS); });
  to(a.tail.rotation,'x',P.tailX); to(a.tail.rotation,'y',P.tailY); to(a.tail.rotation,'z',P.tailZ); to(a.body.rotation,'x',P.bodyX);
  a.g.scale.set(1,1,1);
}
const _upd=updatePet;
updatePet=function(a,dt){
  a.restCd=(a.restCd==null?rnd(15,30):a.restCd)-dt;
  a.napT=(a.napT||0)+dt; if(!a.napNext) a.napNext=rnd(180,300);
  if(a.flyer&&a.state==='idle'&&a.t<=0.05&&!treats.length&&a.mood>=40&&a.restCd<=0&&Math.random()<0.45) goRest(a);
  if(!RESTING(a.state)){
    if(a._posed) unpose(a);
    _upd(a,dt);
    // Weg zum Rückzugsort zu Ende: hochspringen bzw. hineinlegen
    if(a.goRest&&a.state!=='wander'){
      const it=a.goRest; a.goRest=null;
      if(a.state==='idle'&&items.includes(it)&&it.state==='placed'){
        const p=restSpot(it), d=Math.hypot(p.x-a.x,p.z-a.z);
        if(d<1.6){ a.heading=Math.atan2(p.x-a.x,p.z-a.z); startJump(a,p.x,p.z,p.y,0.35+0.18*Math.min(3,p.y+d),()=>beginRest(a,it)); a.state='jump'; }
        else a.restCd=8;
      } else a.restCd=8;
    }
    return;
  }
  a.petCd-=dt; if(a.grace>0) a.grace-=dt;
  const it=a.rz, slow=a.kind==='turtle'?0.45:1;
  if(!it||!items.includes(it)||it.state!=='placed'){ leaveRest(a); placeActor(a); return; }
  const p=restSpot(it);
  if(a.state==='toRest'){ // nur Flieger
    a.mood=Math.max(0,a.mood-a.drain*dt);
    const dx=p.x-a.x, dy=p.y-a.y, dz=p.z-a.z, d=Math.hypot(dx,dy,dz);
    if(d<0.15){ a.x=p.x; a.y=p.y; a.z=p.z; beginRest(a,it); }
    else { const k=Math.min(1,2.4*dt/d); a.x+=dx*k; a.y+=dy*k; a.z+=dz*k; if(Math.hypot(dx,dz)>0.1) turnTo(a,Math.atan2(dx,dz),dt); if(a.wings) a.wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*Math.sin(time*14)*0.9); }
    placeActor(a); return;
  }
  if(Math.hypot(p.x-a.x,p.z-a.z)>0.4||Math.abs(p.y-a.y)>0.3){ leaveRest(a); placeActor(a); return; } // Rückzugsort wurde verschoben
  a.x=p.x; a.z=p.z; a.y=p.y; a.t-=dt;
  if(a.stretch!=null){ a.stretch-=dt; if(a.state==='nap') a.state='rest'; pose(a,dt); placeActor(a); if(a.stretch<=0) leaveRest(a); return; }
  if(a.state==='rest'){
    a.mood=Math.max(0,a.mood-a.drain*dt*0.5*slow); // liegt nur da: Leiste sinkt halb so schnell
    if(a.napT>a.napNext){ a.state='nap'; a.t=20; a.zz=0.4; a.napT=0; a.napNext=rnd(180,300); }
    else if(a.t<=0||a.mood<25||treats.length){ if(a.kind==='vac') leaveRest(a); else a.stretch=treats.length?0.35:0.9; }
  } else {
    a.mood=Math.min(100,a.mood+1.5*dt); // Nickerchen füllt langsam auf
    a.zz-=dt; if(a.zz<=0){ a.zz=3.2; cheer(a,'💤'); }
    if(a.t<=0||treats.length){ a.state='rest'; a.t=rnd(4,8); }
  }
  if(a.state==='rest'||a.state==='nap') pose(a,dt);
  placeActor(a);
};
// Streicheln oder Hochheben weckt
const _pet=petActor;
petActor=function(a){ if(a&&(a.state==='rest'||a.state==='nap')){ unpose(a); a.rz=null; a.restCd=rnd(20,40); } return _pet(a); };
const _lift=liftActor;
liftActor=function(a){ if(a){ unpose(a); a.goRest=null; if(RESTING(a.state)){ a.rz=null; a.restCd=rnd(20,40); } } return _lift(a); };

/* ---------- Saugroboter: fährt ab und zu zur Ladestation ---------- */
const _vac=updateVac;
updateVac=function(a,dt){
  if(a.state==='held'||a.off){ if(a.state==='dock'||a.state==='toDock') a.state='idle'; _vac(a,dt); return; }
  a.dockCd=(a.dockCd==null?rnd(40,70):a.dockCd)-dt;
  if(a._ledc!=null&&a.state!=='dock'){ a.led.material.emissive.setHex(a._ledc); a._ledc=null; }
  const it=RZ();
  if(a.state!=='dock'&&a.state!=='toDock'){
    if(a.dockCd<=0&&it&&it.y<0.05){ a.state='toDock'; a.rz=it; } else { _vac(a,dt); return; }
  }
  if(!it||it!==a.rz){ a.state='idle'; a.dockCd=rnd(40,70); _vac(a,dt); return; }
  const p=restSpot(it);
  if(a.state==='toDock'){
    a.brush.rotation.y+=dt*12;
    const r=walkTo(a,p.x,p.z,1.3,dt);
    if(r===1){ a.state='dock'; a.dt_=rnd(15,25); }
    else if(r===2){ a.state='idle'; a.dockCd=rnd(30,50); }
  } else {
    a.dt_-=dt; if(a._ledc==null) a._ledc=a.led.material.emissive.getHex();
    a.led.material.emissive.setHex(0x40e070); a.led.material.emissiveIntensity=0.55+0.45*Math.sin(time*1.6);   // lädt: grün atmend
    a.lz=(a.lz||0)-dt; if(a.lz<=0){ a.lz=rnd(5,8); cheer(a,'🔋'); }
    if(Math.hypot(p.x-a.x,p.z-a.z)>0.4||a.dt_<=0){ a.state='idle'; a.dockCd=rnd(60,110); a.t=0; }
    else { a.x=p.x; a.z=p.z; turnTo(a,it.yaw+Math.PI,dt); }
  }
  a.g.position.set(a.x,0,a.z); a.g.rotation.y=a.heading;
};
// Admin: Ausruhen bzw. Nickerchen sofort auslösen (geht zum Rückzugsort)
function rastNow(a,nap){
  if(!a||a.state==='held') return false;
  const it=RZ(); if(!it) return false; const p=restSpot(it);
  unpose(a); a._path=null; a.goRest=null; puff(a.x,a.y+0.3,a.z,0.8);
  a.x=p.x; a.z=p.z; a.heading=it.yaw;
  if(a.kind==='vac'){ a.off=false; a.rz=it; a.state='dock'; a.dt_=20; a.dockCd=rnd(60,110); }
  else { a.y=p.y; beginRest(a,it); if(nap){ a.state='nap'; a.t=20; a.zz=0.4; a.napT=0; a.napNext=rnd(180,300); } }
  puff(a.x,a.y+0.3,a.z,0.8); placeActor(a); return true;
}
window.HSM_TIERE={plan,restSpot,RZ,spotOn,rest:a=>rastNow(a,false),nap:a=>rastNow(a,true)};
})();
