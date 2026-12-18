'use strict';
/* =========================================================
   Echte Tierklänge (Aufnahmen, Quellen in klaenge/QUELLEN.txt).
   Zuerst nur der Hund: richtiges Bellen und ein leises Grummeln.
   Fällt auf die alten Klänge zurück, solange die Dateien nicht geladen sind.
   ========================================================= */
(()=>{
const FILES={bell:['hund_bell1','hund_bell2','hund_bell3'],grummeln:['hund_grummeln']};
const raw={}, buf={}; let decoding=false;
for(const k in FILES) for(const n of FILES[k]) fetch('klaenge/'+n+'.mp3?v=1').then(r=>r.ok?r.arrayBuffer():null).then(b=>{ if(b) raw[n]=b; }).catch(()=>{});
function decode(){   // erst wenn es den Audio-Kontext gibt (nach dem ersten Klick)
  if(decoding||!AC) return; decoding=true;
  for(const n in raw){ const b=raw[n]; delete raw[n]; AC.decodeAudioData(b.slice(0),d=>{ buf[n]=d; },()=>{}); }
  decoding=false;
}
let lastN=null;
function play(kind,vol,rate){
  if(typeof muted!=='undefined'&&muted) return false; if(!AC) return false; decode();
  const list=FILES[kind].filter(n=>buf[n]); if(!list.length) return false;
  let n=list[Math.floor(Math.random()*list.length)]; if(list.length>1&&n===lastN) n=list[(list.indexOf(n)+1)%list.length]; lastN=n;
  const s=AC.createBufferSource(), g=AC.createGain(); s.buffer=buf[n];
  s.playbackRate.value=(rate||1)*(0.94+Math.random()*0.12);   // jedes Bellen etwas anders
  g.gain.value=vol; s.connect(g); g.connect(master); s.start(); return true;
}
// der Welpe im Tutorial klingt heller
const pitch=()=>levelIdx===10?1.22:1;
const oldBark=sfx.bark;
sfx.bark=function(){ if(!play('bell',0.55,pitch())) oldBark(); };
sfx.growl=function(){ if(!play('grummeln',0.45,pitch())) oldBark(); };
// beim Hochheben grummelt der Hund leise statt zu bellen
const _lift=liftActor;
liftActor=function(a){
  if(a.kind!=='dog'){ _lift(a); return; }
  const b=sfx.bark; sfx.bark=()=>play('grummeln',0.35,pitch()*1.05)||b(); try{ _lift(a); } finally{ sfx.bark=b; }
};
addEventListener('pointerdown',()=>setTimeout(decode,50),true);
window.HSM_TIERKLANG={play,buf};
})();
