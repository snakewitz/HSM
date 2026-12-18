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
  miau:['katze_miau1','katze_miau2','katze_miau3'], schnurr:['katze_schnurr'],
  gans:['gans_1','gans_2'],
  narr:['narr_lachen'], glocke:['narr_glocke'],
  eule:['eule_1','eule_2'],
  // noch ohne Aufnahme (bis dahin Synth-Klang), vorgesehene Dateien:
  // hase:['hase_quiek'], hasklopf:['hase_klopf'], kroete:['schildkroete_zisch'], sauger:['sauger_brumm'], piep:['sauger_piep'],
  // hermelin:['hermelin_1','hermelin_2'], drache:['drache_1','drache_2'], feuer:['drache_feuer']
};
const raw={}, buf={}; let decoding=false;
for(const k in FILES) for(const n of FILES[k]) fetch('klaenge/'+n+'.mp3?v=3').then(r=>r.ok?r.arrayBuffer():null).then(b=>{ if(b) raw[n]=b; }).catch(()=>{});
function decode(){   // erst wenn es den Audio-Kontext gibt (nach dem ersten Klick)
  if(decoding||!AC) return; decoding=true;
  for(const n in raw){ const b=raw[n]; delete raw[n]; AC.decodeAudioData(b.slice(0),d=>{ buf[n]=d; },()=>{}); }
  decoding=false;
}
const lastN={};
function play(kind,vol,rate){
  if(typeof muted!=='undefined'&&muted) return false; if(!AC) return false; decode();
  const list=(FILES[kind]||[]).filter(n=>buf[n]); if(!list.length) return false;
  let n=list[Math.floor(Math.random()*list.length)]; if(list.length>1&&n===lastN[kind]) n=list[(list.indexOf(n)+1)%list.length]; lastN[kind]=n;
  const s=AC.createBufferSource(), g=AC.createGain(); s.buffer=buf[n];
  s.playbackRate.value=(rate||1)*(0.94+Math.random()*0.12);   // jeder Laut etwas anders
  g.gain.value=vol; s.connect(g); g.connect(master); s.start(); return true;
}
// der Welpe im Tutorial klingt heller
const pitch=()=>levelIdx===10?1.22:1;
// Ruf je Tier: [Name in sfx, Aufnahme, Lautstärke, Tonhöhe]
const CALL=[['meow','miau',0.5,1],['rabbit','hase',0.5,1],['turtle','kroete',0.45,1],['hermelin','hermelin',0.5,1],
            ['gans','gans',0.45,1],['narr','narr',0.5,1],['eule','eule',0.5,1],['drache','drache',0.5,0.85]];
for(const [k,f,v,r] of CALL){ const old=sfx[k]; if(typeof old!=='function') continue; sfx[k]=function(){ if(!play(f,v,r)) old.apply(this,arguments); }; }
const oldBark=sfx.bark;
const myBark=sfx.bark=function(){ if(!play('bell',0.55,pitch())) oldBark(); };
// Grummeln vor Unfug: nur der Hund (die Gans spielt den Hund und ruft dann ihren eigenen Laut)
sfx.growl=function(){ if(sfx.bark!==myBark){ sfx.bark(); return; } if(!play('grummeln',0.45,pitch())) oldBark(); };
// beim Hochheben: leiser, eigener Laut statt des Rufs
const LIFT={dog:['grummeln',0.35,1.05],cat:['schnurr',0.45,1],rabbit:['hasklopf',0.5,1],narr:['glocke',0.4,1],drache:['feuer',0.35,1]};
const _lift=liftActor;
liftActor=function(a){
  if(!a||a.species||a.kind==='vac'){ _lift(a); return; }
  // Burgtiere rufen beim Hochheben über sfx.meow: dort ihr eigener Laut statt Miau
  const L=LIFT[a.kind], key=a.kind==='dog'?'bark':'meow', keep=sfx[key], own=(a.kind==='dog'||a.kind==='cat')?keep:(sfx[a.kind]||keep);
  sfx[key]=()=>(L&&play(L[0],L[1],(a.kind==='dog'?pitch():1)*L[2]))||own();
  try{ _lift(a); } finally{ sfx[key]=keep; }
};
// Saugroboter: Piepen beim Ausschalten, Anlaufbrummen beim Einschalten
const _pet=petActor;
petActor=function(a){ const was=a&&a.kind==='vac'?a.off:null; _pet(a); if(was!==null&&a.off!==was) play(a.off?'piep':'sauger',a.off?0.35:0.3,1); };
addEventListener('pointerdown',()=>setTimeout(decode,50),true);
window.HSM_TIERKLANG={play,buf,FILES};
})();
