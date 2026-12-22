'use strict';
/* =========================================================
   Kleines Osterei: Hält man die Schildkröte zu lange in der Hand,
   wird sie sauer. 3 s passiert nichts (sie lässt sich normal bewegen),
   dann starrt sie einem in die Augen und kommt immer näher, bis nur
   noch ihr Gesicht zu sehen ist. Nach dem Loslassen sitzt sie wieder
   genau da, wo man sie weggenommen hat.
   ========================================================= */
(()=>{
const RUHE=3, STARREN=1.6, NAEHER=4.2;   // Sekunden: nichts, Blick, Herankommen
const BLICK=new THREE.Vector3(0,0.062,0.15);   // Mitte des Gesichts im Kopf
let alt=null, seit=0, schlag=0, starr=null;
const boese=a=>a.kind==='turtle'&&!a.species;

/* ---------- Schleier: Ränder werden dunkel, die Anzeige verschwindet darin ---------- */
const st=document.createElement('style');
st.textContent=`#starr{position:fixed;inset:0;z-index:9000;pointer-events:none;opacity:0;background:radial-gradient(ellipse 62% 74% at 50% 50%,rgba(6,4,12,0) 0%,rgba(6,4,12,.35) 52%,rgba(6,4,12,.97) 100%)}
#starr::after{content:'';position:absolute;inset:0;background:#05030a;opacity:0}
#starr.zu::after{opacity:1}
#starr.weg{opacity:0!important;transition:opacity .7s .12s}`;
document.head.appendChild(st);
const schleier=document.createElement('div'); schleier.id='starr'; document.body.appendChild(schleier);

/* ---------- Böses Gesicht ---------- */
function gesicht(a){
  if(a.miene) return a.miene;
  const g=new THREE.Group(), haut=0x7fa862, T_=THREE; a.head.add(g);
  const teil=(geo,c,x,y,z,o)=>{ const m=new T_.Mesh(geo,new T_.MeshStandardMaterial(Object.assign({color:c,roughness:0.8},o||{}))); m.position.set(x,y,z); g.add(m); return m; };
  g.userData.augen=[]; g.userData.lider=[];
  for(const s of [-1,1]){
    const auge=new T_.Group(); auge.position.set(s*0.066,0.088,0.182); g.add(auge);
    const ball=new T_.Mesh(new T_.SphereGeometry(0.036,24,18),new T_.MeshStandardMaterial({color:0xe6b83a,emissive:0x5a2a00,emissiveIntensity:0.55,roughness:0.35})); auge.add(ball);
    const pup=new T_.Mesh(new T_.SphereGeometry(0.0165,18,14),new T_.MeshBasicMaterial({color:0x0a0508})); pup.scale.set(0.72,1.1,0.32); pup.position.set(-s*0.003,-0.009,0.0322); auge.add(pup);
    const glanz=new T_.Mesh(new T_.SphereGeometry(0.0034,8,8),new T_.MeshBasicMaterial({color:0xffffff})); glanz.position.set(0.006,-0.013,0.0372); auge.add(glanz);
    const lid=new T_.Mesh(new T_.SphereGeometry(0.0425,40,20,0,Math.PI*2,0,Math.PI/2),new T_.MeshStandardMaterial({color:haut,roughness:0.9})); lid.rotation.set(0.2,0,-s*0.42); auge.add(lid);   // halb zu und nach innen gezogen
    const braue=teil(new T_.BoxGeometry(0.078,0.016,0.03),0x4a6a34,s*0.064,0.134,0.196); braue.rotation.z=s*0.5;
    teil(new T_.SphereGeometry(0.007,8,8),0x4a6a34,s*0.018,0.045,0.221);
    g.userData.augen.push(auge); g.userData.lider.push(lid);
  }
  // Mundwinkel nach unten, auf der Kopfkugel entlang
  const pkt=[]; for(let i=-8;i<=8;i++){ const x=i*0.0085, y=0.004-9*x*x; pkt.push(new T_.Vector3(x,y,0.08+Math.sqrt(Math.max(0,0.1405**2-x*x-(y-0.04)**2)))); }
  teil(new T_.TubeGeometry(new T_.CatmullRomCurve3(pkt),24,0.0048,8),0x35502a,0,0,0);
  g.visible=false; return a.miene=g;
}
const gut=a=>a.head.children.filter(k=>k!==a.miene&&k.isMesh&&k.position.z>0.17);   // freundliche Augen und Bäckchen

/* ---------- Hochheben und Halten ---------- */
const _lift=liftActor;
liftActor=function(a){ if(boese(a)){ alt={a,x:a.x,y:a.y,z:a.z,h:a.heading}; seit=0; starr=null; } return _lift(a); };

const weich=k=>k<=0?0:k>=1?1:k*k*(3-2*k), q0=new THREE.Quaternion(), q1=new THREE.Quaternion(), M=new THREE.Matrix4(), vr=new THREE.Vector3(), vu=new THREE.Vector3(), vb=new THREE.Vector3(), p=new THREE.Vector3(), v=new THREE.Vector3();
const _held=updateHeld;
updateHeld=function(a,dt){
  if(!boese(a)||!alt||alt.a!==a) return _held(a,dt);
  seit+=Math.min(dt,0.1); if(seit<RUHE) return _held(a,dt);
  const g=a.g;
  if(!starr){   // ab jetzt hält sie still
    starr={q:g.quaternion.clone(),neig:a.inner.rotation.x,blinz:0.9};
    const m=gesicht(a); m.visible=true; for(const k of gut(a)) k.visible=false;
    schleier.className=''; if(a.tag) a.tag.style.visibility='hidden'; schlag=0;
  }
  const t=seit-RUHE, dreh=weich(t/0.55), nah=Math.min(1,Math.max(0,(t-STARREN)/NAEHER)), zug=nah*nah*(1.6-0.6*nah), gross=1+1.6*weich(t/0.9);   // schon beim Starren etwas größer: so sieht man die Augen
  // Blick genau in die Kamera
  camera.matrixWorld.extractBasis(vr,vu,vb); M.makeBasis(vr,vu,vb); q1.setFromRotationMatrix(M);
  g.quaternion.copy(q0.copy(starr.q)).slerp(q1,dreh); a.inner.rotation.x=starr.neig*(1-dreh);
  a.legs.forEach(l=>{ l.rotation.x*=1-Math.min(1,dt*6); });
  // Größe: vom Tier in der Hand bis das Gesicht den Bildschirm füllt (die Kamera kennt keine Tiefe, näher heißt größer)
  const vh=camera.top-camera.bottom, ende=Math.min(vh*0.9,(camera.right-camera.left)*0.7)/0.15, s=gross*Math.pow(ende/gross,zug), R=0.15*ende;
  p.set(a.x,a.y,a.z).sub(camera.position); const rx=p.dot(vr), ry=p.dot(vu);
  const mitte=weich(nah*1.5), beben=nah>=1?0.0016:0.0006*dreh, bx=Math.sin(time*31)*beben*vh, by=Math.sin(time*37+1)*beben*vh, d=-(R+8);
  g.position.set(0,0,0); g.scale.setScalar(1); g.updateMatrixWorld(true);
  const r0=a.head.localToWorld(v.copy(BLICK)), gx=r0.dot(vr), gy=r0.dot(vu), gz=r0.dot(vb);   // das Gesicht wächst an Ort und Stelle und rückt dann in die Mitte
  const ex=(rx+gx)*(1-mitte)+bx, ey=(ry+gy)*(1-mitte)+by;
  g.scale.setScalar(s);
  g.position.copy(camera.position).addScaledVector(vr,ex-gx*s).addScaledVector(vu,ey-gy*s).addScaledVector(vb,d-gz*s); starr.pos=g.position.clone(); starr.dreh=g.quaternion.clone();
  // Lider: einmal langsam blinzeln, danach nur noch starren
  const bl=Math.max(0,1-Math.abs(t-starr.blinz)/0.16); a.miene.userData.lider.forEach(l=>{ l.rotation.x=0.2+bl*1.2-0.08*nah; });
  schleier.style.opacity=(0.45*dreh+0.55*weich(nah*1.2)).toFixed(3);
  // leiser Herzschlag, der schneller wird
  schlag-=dt; if(schlag<=0){ schlag=1.15-0.6*nah; const l=0.10+0.12*nah; tone('sine',62,40,0.16,l); tone('sine',54,36,0.2,l*0.75,0.2); }
};

// die Tier-Bewegung setzt sie am Ende jedes Bildes an ihren Platz zurück: danach wieder in den Blick rücken
const _pet=updatePet;
updatePet=function(a,dt){ _pet(a,dt); if(starr&&starr.pos&&alt&&alt.a===a&&a.state==='held'){ a.g.position.copy(starr.pos); a.g.quaternion.copy(starr.dreh); a.g.updateMatrixWorld(true); } };

/* ---------- Loslassen ---------- */
function ruhig(a){   // wieder ganz die liebe Schildkröte
  if(a.miene) a.miene.visible=false; for(const k of gut(a)) k.visible=true;
  a.g.scale.setScalar(1); a.g.rotation.set(0,a.heading,0); a.inner.rotation.x=0; if(a.tag) a.tag.style.visibility='';
}
const _drop=dropActor;
dropActor=function(){
  const a=petDrag; if(!a||!starr||!alt||alt.a!==a){ alt=null; starr=null; return _drop(); }
  const o=alt; petDrag=null; alt=null; starr=null;
  a.x=o.x; a.y=o.y; a.z=o.z; a.heading=o.h; a.tgt=null; a.walkT=0; a._path=null; a.goRest=null; a.state='idle'; a.t=a.y>0.05?rnd(6,10):rnd(3,5);
  ruhig(a); placeActor(a);
  schleier.className='zu'; void schleier.offsetWidth; schleier.className='zu weg';   // einmal schwarz, dann ist sie wieder zurück
};
const _load=loadLevel;
loadLevel=function(n){ if(starr&&alt) ruhig(alt.a); alt=null; starr=null; schleier.className=''; schleier.style.opacity=0; return _load(n); };
window.HSM_STARR={get an(){ return !!starr; },get zeit(){ return seit; }};
})();
