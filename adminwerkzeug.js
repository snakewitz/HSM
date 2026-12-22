/* Admin-Testwerkzeuge: Möbel aufstellen, alles einräumen, Raum leeren, Leckerli.
   Nur über das Admin-Menü (menu.js) erreichbar. Gibt jeweils einen kurzen Bericht zurück. */
(function(){
const EDG=()=>(ROOM.edges&&ROOM.edges.length)?ROOM.edges:[{x:ROOM.x0,z:0,nx:1,nz:0},{x:ROOM.x1,z:0,nx:-1,nz:0},{x:0,z:ROOM.z0,nx:0,nz:1},{x:0,z:ROOM.z1,nx:0,nz:-1}];
const inward=(x,z)=>{ let best=null; for(const e of EDG()){ const d=(x-e.x)*e.nx+(z-e.z)*e.nz; if(!best||d<best.d) best={d,e}; } return best; };
const faceFor=(nx,nz)=>Math.abs(nx)>Math.abs(nz)?(nx>0?'E':'W'):(nz>0?'S':'N');
const done=()=>{ try{ saveGame(); }catch(e){} };

// alle Möbel aus den Kisten aufstellen: größte zuerst, möglichst an die Wand
function moebel(){
  if(typeof KIT==='undefined'||!KIT.MOBEL) return 'Keine aufstellbaren Möbel';
  const keys=queue.filter(k=>k.startsWith('m_')).map(k=>k.split(':')).sort((a,b)=>{ const A=KIT.MOBEL[a[0]], B=KIT.MOBEL[b[0]]; return B.w*B.d-A.w*A.d; });
  let n=0; const fail=[];
  for(const [k,v] of keys){
    if(!KIT.MOBEL[k]) continue; let best=null;
    for(let x=ROOM.x0+0.25;x<=ROOM.x1-0.25;x+=0.25) for(let z=ROOM.z0+0.25;z<=ROOM.z1-0.25;z+=0.25){
      const w=inward(x,z); if(!w) continue; const f0=faceFor(w.e.nx,w.e.nz);
      for(const face of [f0,'S','E','W','N']){ if(KIT.canPlace(k,x,z,face)) continue; const sc=w.d+(face===f0?0:3); if(!best||sc<best.sc) best={x,z,face,sc}; break; }
    }
    if(!best){ fail.push(k); continue; }
    const i=queue.findIndex(q=>q.split(':')[0]===k); queue.splice(i,1); KIT.commit(k,+v||0,best.x,best.z,best.face); n++;
  }
  done(); return n+' Möbel aufgestellt'+(fail.length?', kein Platz für '+fail.length:'');
}
// alle Dinge aus den Kisten verräumen: erst Fächer/Schränke, dann offene Flächen, Stangen, Stapel
function einraeumen(){
  const S_=surfs.filter(s=>s.kind==='furn'&&!s.rail&&s.slots!==false&&s.furn.g.visible).sort((a,b)=>(a.cont?0:1)-(b.cont?0:1));
  const rails=surfs.filter(s=>s.rail);
  const put=(it,s,x,z,y)=>{ attach(it,{kind:'surf',surf:s},x,z,y); it.state='placed'; it.group.position.set(it.x,it.y,it.z); it.group.rotation.set(0,it.yaw,0); rescore(it,false); };
  const keys=queue.filter(k=>!k.startsWith('m_')), keep=queue.filter(k=>k.startsWith('m_')), left=[];
  queue=keep;
  const list=keys.map(k=>({k,it:createItem(k)})).sort((a,b)=>b.it.r-a.it.r);
  let n=0;
  for(const {k,it} of list){
    let ok=false;
    if(!it.def.wall&&HANG[it.type]) for(const s of rails){ setHang(it,true); const l=railSlots(it,s); if(l.length){ it.yaw=s.yaw||0; put(it,s,l[0].x,l[0].z,s.y); ok=true; break; } setHang(it,false); }
    if(!ok&&!it.def.wall) for(const s of S_){ const r=slotsFor(it,s); if(r.list.length){ const q=r.list[0]; it.yaw=(s.yaw||0)+(it.turn||0); put(it,s,q.x,q.z,s.y); ok=true; break; } }
    if(!ok&&!it.def.wall){ const st=stackOf(it.type);
      if(st) for(const o of items){ if(o===it||!isOn(o)||o.type!==it.type||o.above||depthOf(o)+1>=st.max) continue;
        attach(it,{kind:'item',item:o},o.x,o.z,o.y+(st.step||o.h)); it.state='placed'; it.yaw=o.yaw; it.group.position.set(it.x,it.y,it.z); it.group.rotation.set(0,it.yaw,0); rescore(it,false); ok=true; break; } }
    if(!ok&&it.def.wall) ok=wand(it);
    if(ok){ n++; continue; }
    // passt nicht (z. B. Wandbilder): zurück in die Kiste
    items.splice(items.indexOf(it),1); scene.remove(it.group); left.push(k);
  }
  queue.push(...left);
  kistenWeg(); done(); return n+' Dinge eingeräumt'+(left.length?', '+left.length+' bleiben in den Kisten (z. B. Wandbilder)':'');
}
// Wandbild: freien Platz an einer Wand suchen (wie wallPlacement, nur ohne Zeiger)
function wand(it){
  const e=dimsOf(it);
  for(const y0 of [1.6,1.1,2.2,0.6]) for(let i=0;i<walls.length;i++){
    const w=walls[i], nx=w.n.x, nz=w.n.y, alongZ=nx!==0, face=alongZ?-nx*ROOM.x1:-nz*ROOM.z1, len=alongZ?ROOM.z1:ROOM.x1;
    const y=clamp(y0,0.4,ROOM.h-e.h-0.1), surfW={id:'wand'+i,furn:null,tag:'wand',kind:'wall',i,wall:w,y,clear:99};
    for(let u=-len+e.hx+0.1;u<=len-e.hx-0.1;u+=0.3){
      const hit=(u0,u1,a,b)=>u+e.hx>u0+0.02&&u-e.hx<u1-0.02&&y+e.h>a+0.02&&y<b-0.02;
      if(w.blocks.some(b=>hit(b.u0,b.u1,b.y0,b.y1))) continue;
      if(items.some(q=>q!==it&&isOn(q)&&q.baseSurf&&q.baseSurf.kind==='wall'&&q.baseSurf.i===i&&(()=>{ const qe=dimsOf(q), qu=alongZ?q.z:q.x; return hit(qu-qe.hx,qu+qe.hx,q.y,q.y+qe.h); })())) continue;
      const x=alongZ?face+nx*0.01:u, z=alongZ?u:face+nz*0.01;
      it.yaw=Math.atan2(nx,nz); attach(it,{kind:'surf',surf:surfW},x,z,y); it.state='placed';
      it.group.position.set(it.x,it.y,it.z); it.group.rotation.set(0,it.yaw,0); rescore(it,false); return true;
    }
  }
  return false;
}
// alles wieder in die Kisten (Möbel bleiben stehen)
function leeren(){
  const rz=window.HSM_RUECKZUG&&HSM_RUECKZUG[levelIdx];
  const out=items.filter(i=>i.type!==rz&&!i.def.licht&&!i.def.lichtkiste&&(isOn(i)||i.state==='falling'));
  out.sort((a,b)=>depthOf(b)-depthOf(a));
  for(const it of out){ try{ detach(it); }catch(e){} items.splice(items.indexOf(it),1); scene.remove(it.group); if(!it.kat) queue.push(keyOf(it)); }
  tossed=[]; done(); loadLevel(levelIdx); // Kisten kommen wieder
  return out.length+' Dinge zurück in die Kisten';
}
// leere Kisten wegräumen (wie Wegwerfen, ohne Animation)
function kistenWeg(){ for(const b of boxes.slice()) if(!b.toss&&isEmpty(b)){ if(!tossed.includes(b.cat)) tossed.push(b.cat); removeBox(b); } }
// Kisten kurz aus dem Weg, damit Möbel den ganzen Boden nutzen können
function ohneKisten(fn){ const rs=boxes.map(b=>b.rect); for(const r of rs){ const i=blocked.indexOf(r); if(i>=0) blocked.splice(i,1); }
  try{ return fn(); } finally { for(const r of rs) if(!blocked.includes(r)) blocked.push(r); } }
function leckerli(){ treatsLeft=5; treatClock=0; return 'Leckerli wieder voll (5)'; }
window.HSM_ADMIN_TOOLS={moebel,einraeumen,leeren,leckerli,
  alles(){ const a=ohneKisten(moebel), b=einraeumen(); const m=queue.filter(k=>k.startsWith('m_')).length;
    return a+' · '+b+(queue.length?' · Rest in Kisten: '+queue.length+(m?' (davon '+m+' Möbel)':''):' · alles verräumt'); }};
})();
