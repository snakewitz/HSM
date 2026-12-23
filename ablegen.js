/* Ablegen: Dinge zählen mit ihrem echten Umriss (gedreht, auch schräg), nicht mit einem Kasten oder Kreis.
   Ordentliche Plätze (Raster, bündig am Rand oder am Nachbarn) gehen vor; ist dort alles voll,
   zählt jede echte Lücke. Passt es am Zeiger nicht, dreht sich das Ding oder nimmt die nächste Fläche des Möbels. */
(()=>{
const LUFT=0.012, FEIN=0.06, ORD=0.2;   // Abstand zum Nachbarn, Lückensuche, Vorrang ordentlicher Plätze

/* ---------- Umriss ---------- */
const huellen={};
function huelle(P){
  P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]); const kr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
  const halb=Q=>{ const h=[]; for(const p of Q){ while(h.length>1&&kr(h[h.length-2],h[h.length-1],p)<=1e-7) h.pop(); h.push(p); } h.pop(); return h; };
  return halb(P).concat(halb(P.slice().reverse()));
}
function umriss(it){
  const key=it.type+it.v+(it.stand==='hang'?'H':it.stand?'S':''); if(huellen[key]) return huellen[key];
  const g=new T.Group(), v=new T.Vector3(), P=new Map(); buildItem(g,it.type,it.v,it.stand); g.updateMatrixWorld(true);
  g.traverse(o=>{ if(!o.isMesh||o.material===OUT_MAT) return; const p=o.geometry.attributes.position;
    for(let i=0;i<p.count;i++){ v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld); const x=Math.round(v.x*50)/50, z=Math.round(v.z*50)/50; P.set(x+'|'+z,[x,z]); } });
  let H=P.size>2?huelle([...P.values()]):[]; if(H.length<3){ const d=dimsOf(it); H=[[-d.hx,-d.hz],[d.hx,-d.hz],[d.hx,d.hz],[-d.hx,d.hz]]; }
  return huellen[key]=H;
}
// Umriss in der Lage der Fläche, mit Kasten und Trennachsen
function form(it,w){
  const c=Math.cos(w), s=Math.sin(w), p=umriss(it).map(([x,z])=>[x*c+z*s,z*c-x*s]);
  const f={p,u0:1e9,u1:-1e9,v0:1e9,v1:-1e9,ax:[]};
  p.forEach(([u,v],i)=>{ f.u0=Math.min(f.u0,u); f.u1=Math.max(f.u1,u); f.v0=Math.min(f.v0,v); f.v1=Math.max(f.v1,v);
    const q=p[(i+1)%p.length], a=v-q[1], b=q[0]-u, l=Math.hypot(a,b); if(l>1e-6) f.ax.push([a/l,b/l]); });
  return f;
}
const spanne=(p,x,y)=>{ let a=1e9, b=-1e9; for(const q of p){ const d=q[0]*x+q[1]*y; if(d<a) a=d; if(d>b) b=d; } return [a,b]; };
// berühren sich zwei Umrisse (A bei du,dv gegenüber B)?
function trifft(A,B,du,dv,luft){
  if(du+A.u0>=B.u1+luft||du+A.u1<=B.u0-luft||dv+A.v0>=B.v1+luft||dv+A.v1<=B.v0-luft) return false;
  for(const ax of [A.ax,B.ax]) for(const [x,y] of ax){ const a=spanne(A.p,x,y), b=spanne(B.p,x,y), d=du*x+dv*y; if(a[0]+d>=b[1]+luft||a[1]+d<=b[0]-luft) return false; }
  return true;
}
const winkelAuf=(it,s)=>it.yaw!=null&&s.yaw!=null?it.yaw-s.yaw:it.turn;
const nachbarn=(it,s)=>items.filter(o=>o!==it&&isOn(o)&&o.sup&&o.sup.kind==='surf'&&o.sup.surf===s).map(o=>{ const l=toLocal(s,o.x,o.z); return {o,u:l.u,v:l.v,w:winkelAuf(o,s)}; });

/* ---------- Teile des Möbels, die auf oder über der Fläche sitzen (Schornstein, Bildschirm, Aufsatz) ---------- */
const Z=0.1, _r=new T.Raycaster(), HOCH=new T.Vector3(0,1,0), _p=new T.Vector3(), _n=new T.Vector3();
function luftraum(s){
  if(s.luft!==undefined) return s.luft; s.luft=null;
  if(s.cont||s.rail||!s.furn||!s.furn.g||!s.o||s.frei) return null;
  const M=[], seite=new Map();
  s.furn.g.updateMatrixWorld(true);
  s.furn.g.traverse(o=>{ if(!o.isMesh||o.material===OUT_MAT||Array.isArray(o.material)||o.material.transparent||o.userData.weich) return;
    for(let q=o;q&&q!==s.furn.g;q=q.parent) if(q.userData.cont||q.userData.item||q.userData.tap||q.userData.act) return; M.push(o); if(!seite.has(o.material)) seite.set(o.material,o.material.side); });
  for(const m of seite.keys()) m.side=T.DoubleSide;
  const nu=Math.max(1,Math.round(s.hw*2/Z)), nv=Math.max(1,Math.round(s.hd*2/Z)), H=[]; _r.far=4; let zu=0;
  for(let i=0;i<nu;i++) for(let j=0;j<nv;j++){
    const u=-s.hw+(i+0.5)*2*s.hw/nu, v=-s.hd+(j+0.5)*2*s.hd/nv, w=toWorldS(s,u,v);
    _r.set(_p.set(w.x,s.y+0.07,w.z),HOCH); let d=99;
    // kommt der Strahl aus einem Körper heraus, steckt die Stelle darin (Schornstein); flache Polster und Zierrat zählen nicht
    for(const h of _r.intersectObjects(M,false)){ const G=h.object.geometry, massiv=/Box|Sphere|Cylinder/.test(G.type)&&!(G.parameters||{}).openEnded, innen=massiv&&_n.copy(h.face.normal).transformDirection(h.object.matrixWorld).y>0; if(innen&&h.distance<0.22) continue; d=innen?0:h.distance+0.07; break; } if(d<Math.min(s.clear,2.5)-0.05){ H.push([u,v,d]); zu++; }
  }
  for(const [m,q] of seite) m.side=q;
  return s.luft=zu&&zu<nu*nv*0.9?{H,hu:s.hw/nu,hv:s.hd/nv}:null;   // ganz überdacht: dann gilt weiter nur die angegebene Höhe
}
const ZELLE=(hu,hv)=>({p:[[-hu,-hv],[hu,-hv],[hu,hv],[-hu,hv]],u0:-hu,u1:hu,v0:-hv,v1:hv,ax:[[1,0],[0,1]]});

/* ---------- Plätze ---------- */
const achse=(a,b)=>{ if(a>b) return [(a+b)/2]; const o=[]; for(let u=a;u<b-0.04;u+=GRID) o.push(u); o.push(b); return o; };
const merk=new Map();
function plaetze(it,s,turn){
  const h=dimsOf(it).h; if(h>s.clear+0.02) return {reason:'Zu hoch',list:[],fein:[]};
  const N=nachbarn(it,s), key=[surfs.indexOf(s),s.id,s.o.x,s.o.z,s.y,it.type,it.v,it.stand,turn.toFixed(3)].join()+'#'+N.map(q=>[q.o.type,q.o.v,q.o.stand,q.u.toFixed(3),q.v.toFixed(3),q.w.toFixed(2)].join()).join(';');
  const alt=merk.get(key); if(alt) return alt; if(merk.size>60) merk.clear();
  const A=form(it,turn), L=luftraum(s), aus=(r,list,fein)=>{ const e={reason:r,list,fein,A,N,L}; merk.set(key,e); return e; };
  if(A.u1-A.u0>s.hw*2+0.2) return aus('Zu breit',[],[]);
  for(const q of N) q.f=form(q.o,q.w);
  const ua=-s.hw-A.u0, ub=s.hw-A.u1, va=-s.hd-A.v0, vb=s.hd-A.v1;
  const us=achse(ua,ub), vs=va>vb?[va]:achse(va,vb);   // zu tief: nach vorn rücken statt durch die Rückwand
  const uL=Math.min(...us)-1e-4, uR=Math.max(...us)+1e-4, vL=vs[0]-1e-4, vR=vs[vs.length-1]+1e-4;
  const sperr=L&&L.H.filter(q=>q[2]<h+0.02), Zf=sperr&&sperr.length&&ZELLE(L.hu,L.hv);
  const frei=(u,v)=>{ if(u<uL||u>uR||v<vL||v>vR) return false; for(const q of N) if(trifft(A,q.f,u-q.u,v-q.v,LUFT-0.004)) return false;
    if(Zf) for(const q of sperr) if(trifft(A,Zf,u-q[0],v-q[1],-0.03)) return false; return true; };
  const list=[], gibt=new Set(), dazu=(u,v)=>{ const k=Math.round(u*200)+'|'+Math.round(v*200); if(gibt.has(k)) return; gibt.add(k); if(frei(u,v)){ const w=toWorldS(s,u,v); list.push({x:w.x,z:w.z,u,v}); } };
  for(const u of us) for(const v of vs) dazu(u,v);
  for(const q of N){ const f=q.f;   // bündig daneben, in einer Linie mit dem Nachbarn oder dem Rand
    for(const u of [q.u+f.u0-A.u1-LUFT,q.u+f.u1-A.u0+LUFT]) for(const v of [q.v,q.v+f.v0-A.v0,q.v+f.v1-A.v1,vs[0],vs[vs.length-1]]) dazu(u,v);
    for(const v of [q.v+f.v0-A.v1-LUFT,q.v+f.v1-A.v0+LUFT]) for(const u of [q.u,q.u+f.u0-A.u0,q.u+f.u1-A.u1,us[0],us[us.length-1]]) dazu(u,v);
  }
  const fein=[];
  if(N.length||Zf){ const nu=Math.max(1,Math.ceil((uR-uL)/FEIN)), nv=Math.max(1,Math.ceil((vR-vL)/FEIN));
    for(let i=0;i<=nu;i++) for(let j=0;j<=nv;j++){ const u=uL+1e-4+(uR-uL-2e-4)*i/nu, v=vL+1e-4+(vR-vL-2e-4)*j/nv; if(frei(u,v)) fein.push([u,v]); }
    // Lücken, die kein ordentlicher Platz abdeckt, bekommen auch einen Punkt
    for(const [u,v] of fein) if(!list.some(p=>Math.abs(p.u-u)<ORD&&Math.abs(p.v-v)<ORD)){ const w=toWorldS(s,u,v); list.push({x:w.x,z:w.z,u,v}); } }
  const e=aus(list.length?'':'Kein Platz',list,fein); e.frei=frei; return e;
}
slotsFor=(it,s)=>plaetze(it,s,it.turn);
// bester Platz am Zeiger: ordentlich, wenn einer in der Nähe ist, sonst die Lücke selbst, an den Nachbarn herangeschoben
function amZeiger(e,s,x,z){
  const l=toLocal(s,x,z), u=clamp(l.u,-s.hw,s.hw), v=clamp(l.v,-s.hd,s.hd); let b=null, bd=1e9;
  for(const p of e.list){ const d=Math.hypot(p.u-u,p.v-v); if(d<bd){ bd=d; b=p; } }
  let f=null; bd-=ORD; for(const q of e.fein){ const d=Math.hypot(q[0]-u,q[1]-v); if(d<bd){ bd=d; f=q; } }
  if(f){ let [a,c]=f;
    for(const [i,k] of [[1,0],[-1,0],[0,1],[0,-1]]){ let n=0; while(n<8&&e.frei(a+i*0.01*(n+1),c+k*0.01*(n+1))) n++; if(n<8){ a+=i*0.01*n; c+=k*0.01*n; } }
    const w=toWorldS(s,a,c); b={x:w.x,z:w.z,u:a,v:c}; }
  return b;
}
const VIERTEL=Math.PI/2;
function aufFlaeche(it,s,b){
  let e=plaetze(it,s,it.turn), turn=null;
  if(!e.list.length&&e.reason!=='Zu hoch'&&!istTut()) for(const d of [VIERTEL,VIERTEL/2,-VIERTEL/2]){ const n=plaetze(it,s,it.turn+d); if(n.list.length){ e=n; turn=it.turn+d; break; } }
  if(!e.list.length) return {valid:false,reason:e.reason,x:b.px,y:s.y,z:b.pz,sup:null,surf:s,slot:true,list:[],t:b.t};
  const p=amZeiger(e,s,b.px,b.pz);
  return {valid:true,reason:'',x:p.x,y:s.y,z:p.z,sup:{kind:'surf',surf:s},surf:s,slot:true,list:e.list,t:b.t,dreh:turn};
}
const _eval=evalPlacement;
evalPlacement=function(it,b){ const s=b.cand.kind==='surf'&&b.cand.surf; return s&&s.slots&&s.o&&!s.rail&&!it.def.wall?aufFlaeche(it,s,b):_eval(it,b); };

/* ---------- Passt es unter dem Zeiger nicht: die nächste passende Fläche desselben Möbels ---------- */
const offen=s=>s.kind==='furn'&&s.slots&&s.o&&!s.rail&&!(s.cont&&s.cont.target===0)&&s.furn&&s.furn.g.visible;
const istBoden=s=>s&&(s.kind==='floor'||s.kind==='rug');
// Raum direkt über einer Fläche: dort steht das Ding, also gilt der Zeiger dort auch für sie
function ueberFlaeche(it,s){
  const off=s.cont&&s.cont.type==='drawer'?s.cont.off:{x:0,z:0}, o=ray.ray.origin, d=ray.ray.direction, h=Math.min(s.clear,dimsOf(it).h+0.25), l=toLocal(s,o.x-off.x,o.z-off.z), du=d.x*s.t.x+d.z*s.t.z, dv=d.x*s.n.x+d.z*s.n.z;
  let a=0, b=1e9; for(const [p,q,lo,hi] of [[l.u,du,-s.hw-0.12,s.hw+0.12],[l.v,dv,-s.hd-0.12,s.hd+0.12],[o.y,d.y,s.y-0.12,s.y+h]]){
    if(Math.abs(q)<1e-6){ if(p<lo||p>hi) return null; continue; } let x=(lo-p)/q, y=(hi-p)/q; if(x>y) [x,y]=[y,x]; a=Math.max(a,x); b=Math.min(b,y); if(a>b) return null; }
  const t=(a+b)/2; return {t:a,nah:o.y+d.y*t<s.y+0.12+0.8*dimsOf(it).h,px:o.x+d.x*t-off.x,pz:o.z+d.z*t-off.z};
}
const _find=findPlacement;
findPlacement=function(it){
  const h=_find(it); if(istTut()||it.def.wall||it.def.mobel||it.def.decke||it.def.rueckzug||it.hung||(h&&h.kiste)) return h;
  if(h&&h.valid&&!istBoden(h.surf)) return h;
  const F=window.HSM_NAH&&HSM_NAH.focus&&HSM_NAH.focus.c, passt=s=>offen(s)&&(!F||s.cont===F);
  const versuch=(s,px,pz,t)=>{ const r=evalPlacement(it,{t,px,pz,y:s.y,cand:{kind:'surf',surf:s}}); return r.valid&&!(it.stackH&&it.stackH>s.clear+0.02)?r:null; };
  let best=null;
  // 1. knapp über einem Regal, Bord oder Schrank gezielt (sonst landete es auf dem Boden dahinter oder nirgends)
  const seen=seenFurnHit(), wand=ray.intersectObjects(walls.filter(w=>w&&w.g&&w.g.visible).map(w=>w.g),true)[0], weit=wand&&(!h||wand.distance<h.t);
  for(const s of surfs){ if(!passt(s)) continue; const q=ueberFlaeche(it,s); if(!q||(seen&&seen.f!==s.furn&&seen.h.distance<q.t)) continue;
    if(h&&h.valid&&!weit&&(s.y-hoeheAn(s.o.x,s.o.z)<1.3||!q.nah)) continue;   // der Boden hinter niedrigen Möbeln bleibt erreichbar
    if(!best||q.t<best.t){ const r=versuch(s,q.px,q.pz,q.t); if(r) best=r; } }
  if(best) return best;
  if(h&&h.valid) return h;
  // 2. dieselbe Möbelgruppe: nächste Fläche mit Platz
  const f=seen?seen.f:h&&h.surf&&h.surf.furn; if(!f) return h;
  const y=seen?seen.h.point.y:h.y, x=seen?seen.h.point.x:h.x, z=seen?seen.h.point.z:h.z;
  const L=surfs.filter(s=>s.furn===f&&passt(s)).map(s=>{ const l=toLocal(s,x,z); return {s,d:Math.abs(s.y-y)+Math.max(0,Math.abs(l.u)-s.hw)+Math.max(0,Math.abs(l.v)-s.hd)}; }).sort((a,b)=>a.d-b.d);
  for(const q of L){ const r=versuch(q.s,x,z,h?h.t:0); if(r) return r; }
  return h;
};
// Hat sich das Ding für eine Lücke gedreht, dreht es sich danach wieder zurück
const _hover=updateHover;
updateHover=function(dt){
  const it=dragging&&dragging.item;
  if(it&&it.wunsch!=null){ if(Math.abs(it.turn-it.wunsch[1])<1e-6){ it.yaw+=it.wunsch[0]-it.turn; it.turn=it.wunsch[0]; } it.wunsch=null; }
  _hover(dt);
  if(it&&hover&&hover.dreh!=null&&hover.valid&&!overBox){ it.wunsch=[it.turn,hover.dreh]; it.yaw+=hover.dreh-it.turn; it.turn=hover.dreh; }
};
const _rot=rotateSlot; rotateSlot=function(d){ const it=dragging&&dragging.item; if(it&&it.wunsch){ it.yaw+=it.wunsch[0]-it.turn; it.turn=it.wunsch[0]; it.wunsch=null; } return _rot(d); };

/* ---------- Drehen am Platz: rückt bei Bedarf ein kleines Stück ---------- */
turnPlaced=function(it,t){
  const s=it.baseSurf, old=it.turn;
  if(!s.o||!s.slots||it.sup.kind!=='surf'){ it.yaw+=t-old; it.turn=t; return true; }
  const l=toLocal(s,it.x,it.z), e=plaetze(it,s,t); let u=l.u, v=l.v;
  if(!e.frei) return false;
  if(!e.frei(u,v)){ let b=null, bd=0.42; for(const p of e.list.map(p=>[p.u,p.v]).concat(e.fein)){ const d=Math.hypot(p[0]-u,p[1]-v); if(d<bd){ bd=d; b=p; } } if(!b) return false; [u,v]=b; }
  const w=toWorldS(s,u,v); it.x=w.x; it.z=w.z; it.turn=t; it.yaw=(s.yaw||0)+t;
  for(let q=it.above;q;q=q.above){ q.yaw+=t-old; q.x=it.x; q.z=it.z; }
  return true;
};

/* ---------- Nach dem Laden: Was in einem Möbelteil steckt (umgebautes Möbel), rückt auf den nächsten freien Platz ---------- */
function geradeRuecken(){
  for(const it of items){ const s=isOn(it)&&it.sup&&it.sup.kind==='surf'&&it.sup.surf; if(!s||!s.neu||!s.slots) continue;
    const l=toLocal(s,it.x,it.z), e=plaetze(it,s,winkelAuf(it,s)); if(!e.frei||e.frei(l.u,l.v)||!e.list.length) continue;
    const p=amZeiger(e,s,it.x,it.z); for(let q=it;q;q=q.above){ q.x=p.x; q.z=p.z; q.group.position.x=p.x; q.group.position.z=p.z; } }
}
const _restore=restoreItems; restoreItems=function(d){ _restore(d); try{ geradeRuecken(); }catch(e){ console.warn(e); } };
window.HSM_ABLEGEN={umriss,form,trifft,winkelAuf,luftraum,plaetze,geradeRuecken};
})();
