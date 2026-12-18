'use strict';
/* =========================================================
   Echte Tierklänge (Aufnahmen, Quellen in klaenge/QUELLEN.txt).
   Jedes Tier hat eigene Aufnahmen: Streicheln = Ruf, Hochheben = leiser Laut
   (Hund grummelt, Katze schnurrt, Narr klingelt …).
   Fehlt eine Datei oder ist sie noch nicht geladen, bleibt der alte Klang.
   ========================================================= */
(()=>{
const FILES={
  bell:['hund_bell1','hund_bell2','hund_bell3','hund_bell4','hund_bell5'], grummeln:['hund_grummeln'],
  miau:['katze_miau1','katze_miau2','katze_miau3','katze_miau4','katze_miau5','katze_miau6','katze_miau7','katze_miau8'], schnurr:['katze_schnurr'],
  hase:['hase_1','hase_2','hase_5','hase_8'], hasehoch:['hase_hoch'],
  kroete:['kroete_1','kroete_2','kroete_3'], kroetehoch:['kroete_hoch'],
  sauger:['sauger'],
  gans:['gans_1','gans_2'],
  narr:['narr_lachen'], glocke:['narr_glocke'],
  eule:['eule_1','eule_2'],
  // Kapitel 2 kommt später neu: hermelin, drache, feuer
};
const raw={}, buf={}; let decoding=false;
for(const k in FILES) for(const n of FILES[k]) fetch('klaenge/'+n+'.mp3?v=4').then(r=>r.ok?r.arrayBuffer():null).then(b=>{ if(b) raw[n]=b; }).catch(()=>{});
function decode(){   // erst wenn es den Audio-Kontext gibt (nach dem ersten Klick)
  if(decoding||!AC) return; decoding=true;
  for(const n in raw){ const b=raw[n]; delete raw[n]; AC.decodeAudioData(b.slice(0),d=>{ buf[n]=d; },()=>{}); }
  decoding=false;
}
const lastN={};
function play(kind,vol,rate,loop){
  if(typeof muted!=='undefined'&&muted) return false; if(!AC) return false; decode();
  const list=(FILES[kind]||[]).filter(n=>buf[n]); if(!list.length) return false;
  let n=list[Math.floor(Math.random()*list.length)]; if(list.length>1&&n===lastN[kind]) n=list[(list.indexOf(n)+1)%list.length]; lastN[kind]=n;
  const s=AC.createBufferSource(), g=AC.createGain(); s.buffer=buf[n];
  s.playbackRate.value=(rate||1)*(0.94+Math.random()*0.12);   // jeder Laut etwas anders
  g.gain.value=vol; s.connect(g); g.connect(master); if(loop) s.loop=true; s.start(); return loop?{s,g}:true;
}
// der Welpe im Tutorial klingt heller
const pitch=()=>levelIdx===10?1.22:1;
// Ruf je Tier: [Name in sfx, Aufnahme, Lautstärke, Tonhöhe]
const CALL=[['meow','miau',0.5,1],['rabbit','hase',0.5,1],['turtle','kroete',0.55,1],['hermelin','hermelin',0.5,1],
            ['gans','gans',0.45,1],['narr','narr',0.5,1],['eule','eule',0.5,1],['drache','drache',0.5,0.85]];
for(const [k,f,v,r] of CALL){ const old=sfx[k]; if(typeof old!=='function') continue; sfx[k]=function(){ if(!play(f,v,r)) old.apply(this,arguments); }; }
const oldBark=sfx.bark;
const myBark=sfx.bark=function(){ if(!play('bell',0.55,pitch())) oldBark(); };
// Grummeln vor Unfug: nur der Hund (die Gans spielt den Hund und ruft dann ihren eigenen Laut)
sfx.growl=function(){ if(sfx.bark!==myBark){ sfx.bark(); return; } if(!play('grummeln',0.45,pitch())) oldBark(); };
// beim Hochheben: leiser, eigener Laut statt des Rufs
const LIFT={dog:['grummeln',0.35,1.05],cat:['schnurr',0.5,1],rabbit:['hasehoch',0.5,1],turtle:['-'],narr:['glocke',0.4,1],drache:['feuer',0.35,1]};
const _lift=liftActor;
liftActor=function(a){
  if(a&&a.kind==='vac'){ _lift(a); vacSnd(); return; }
  if(!a||a.species){ _lift(a); return; }
  // Tiere rufen beim Hochheben über sfx.meow/sfx.bark (Hase und Schildkröte zusätzlich über ihren eigenen Namen): dort der Hochheb-Laut
  const L=LIFT[a.kind], key=a.kind==='dog'?'bark':'meow', keep=sfx[key], own=(a.kind==='dog'||a.kind==='cat')?keep:(sfx[a.kind]||keep);
  const fn=()=>(L&&(L[0]==='-'||play(L[0],L[1],(a.kind==='dog'?pitch():1)*L[2])))||own();
  const k2=(a.kind!=='dog'&&a.kind!=='cat'&&sfx[a.kind])?a.kind:null, keep2=k2&&sfx[k2];
  sfx[key]=fn; if(k2) sfx[k2]=fn;
  try{ _lift(a); } finally{ sfx[key]=keep; if(k2) sfx[k2]=keep2; }
};
// Saugroboter: kein Dauerbrummen mehr; beim Anstoßen und Hochheben ein kurzer Saugerlaut in wechselnder Tonhöhe
let vacT=0;
function vacSnd(){ if(time-vacT<0.7) return; vacT=time; play('sauger',0.02,0.75+Math.random()*0.6); }
const _vacHum=vacHum; vacHum=function(){ _vacHum(false); };
const _updateVac=updateVac;
updateVac=function(a,dt){ const h=a.heading; _updateVac(a,dt); if(a.state!=='held'&&!a.off&&Math.abs(a.heading-h)>1.5) vacSnd(); };
// Schildkröte: Klavier-Akkord, solange man sie in der Hand hält; beim Absetzen hört er auf
let akk=null;
(function loop(){ requestAnimationFrame(loop);
  const held=typeof petDrag!=='undefined'&&petDrag&&petDrag.kind==='turtle'&&!petDrag.species;
  if(held&&!akk&&AC){ akk=play('kroetehoch',0.0001,1,true)||null; if(akk&&akk.s){ akk.s.playbackRate.value=1; akk.g.gain.setTargetAtTime(0.4,AC.currentTime,0.05); } else akk=null; }
  if(!held&&akk){ const k=akk; akk=null; k.g.gain.setTargetAtTime(0,AC.currentTime,0.06); setTimeout(()=>{ try{ k.s.stop(); }catch(e){} },400); }
})();
addEventListener('pointerdown',()=>setTimeout(decode,50),true);
window.HSM_TIERKLANG={play,buf,FILES};
})();
