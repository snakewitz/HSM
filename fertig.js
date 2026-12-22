'use strict';
/* =========================================================
   Fertig-Moment, Erinnerungsfotos, zufriedene Tiere,
   Rückgängig (Strg+Z) und ruhige Musik
   ========================================================= */
(()=>{
const $=id=>document.getElementById(id);

/* ---------- Ist der Raum fertig eingeräumt? ---------- */
const roomDone=()=>loaded&&total>0&&!queue.length&&items.length>0&&!dragging&&items.every(i=>i.state==='placed'&&i.baseSurf);

/* ---------- Erinnerungsfotos (eigener Speicher, damit der Spielstand klein bleibt) ---------- */
const FOTO_KEY='hsm-fotos-'+SLOT;
let fotos={}; try{ fotos=JSON.parse(localStorage.getItem(FOTO_KEY))||{}; }catch(e){}
const saveFotos=()=>{ try{ localStorage.setItem(FOTO_KEY,JSON.stringify(fotos)); }catch(e){} };
const roomName=n=>(istTut(n)?'':KAPITEL[kapVon(n)].vorsatz)+LEVELS[n].title.replace(/^\d+ · /,'');
function snapshot(fertig){
  showSlots([]); marker.visible=false; renderer.render(scene,camera);
  const W=520, H=Math.round(W*innerHeight/innerWidth), c=document.createElement('canvas'); c.width=W; c.height=H;
  const g=c.getContext('2d'), col=LEVELS[levelIdx].bg.split(',');
  const gr=g.createRadialGradient(W/2,H*0.4,0,W/2,H*0.4,W*0.75); gr.addColorStop(0,col[0]); gr.addColorStop(0.7,col[1]); gr.addColorStop(1,col[2]);
  g.fillStyle=gr; g.fillRect(0,0,W,H); g.drawImage(canvas,0,0,W,H);
  const alt=fotos[levelIdx]||{};
  fotos[levelIdx]={img:c.toDataURL('image/jpeg',0.82),date:new Date().toLocaleDateString('de-DE'),fertig:!!(fertig||alt.fertig)}; saveFotos();
}
// das Foto-Knopf-Bild landet zusätzlich im Album
const _takePhoto=takePhoto;
takePhoto=function(){ snapshot(); _takePhoto(); };
$('bPhoto').onclick=()=>takePhoto();
const _drawAlbum=drawAlbum;
drawAlbum=function(){
  _drawAlbum(); const a=$('album');
  const h=document.createElement('b'); h.textContent='Erinnerungsfotos'; h.style.cssText='display:block;margin-top:14px';
  a.insertBefore(h,a.firstChild); const grid=document.createElement('section'); grid.className='fotos'; a.insertBefore(grid,h.nextSibling);
  const done=LEVELS.map((_,n)=>n).filter(n=>fotos[n]);
  if(!done.length){ const p=document.createElement('p'); p.textContent='Noch keine – räum einen Raum fertig ein.'; p.style.opacity=0.7; grid.appendChild(p); }
  for(const n of done){ const f=document.createElement('figure'); const im=new Image(); im.src=fotos[n].img; im.alt=roomName(n); f.appendChild(im); const cap=document.createElement('figcaption'); cap.textContent=roomName(n)+' · '+fotos[n].date; f.appendChild(cap); grid.appendChild(f); }
};
$('bAlbum').title='Album: Fotos und Sticker';
const css=document.createElement('style');
css.textContent=`#album .fotos{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin:8px 0 4px;min-width:min(70vw,680px)}
  #album figure{margin:0;opacity:1} #album figure img{width:100%;border-radius:8px;display:block;box-shadow:0 2px 8px rgba(0,0,0,.35)}
  #album figcaption{font-size:12px;opacity:.85;line-height:1.5;margin-top:3px}
  #album>b{display:block;margin-top:12px}`;
document.head.appendChild(css);

/* ---------- Fertig-Moment ---------- */
let home0=null, moment=null, doneNow=false, calm=0;
const _loadLevel=loadLevel;
loadLevel=function(n){ moment=null; doneNow=false; _loadLevel(n); home0=HSM_NAH.HOME.clone(); };
const note=(txt,top,ms)=>{ const el=document.createElement('div'); el.className='panel toast'; el.style.top=top+'px'; el.textContent=txt; document.body.appendChild(el); setTimeout(()=>el.remove(),ms); };
function startMoment(){
  // leere Kisten falten sich nacheinander zusammen und fliegen weg, damit das Foto aufgeräumt ist
  moment={t:0,shot:false,az0:azT,toss:boxes.filter(b=>isEmpty(b)&&!b.toss),next:0.25};
  // sanftes Dur-Arpeggio, dann ein weicher Akkord
  [523.3,659.3,784,987.8,1174.7].forEach((f,i)=>tone('sine',f,null,1.6,0.07,i*0.13));
  [261.6,329.6,392,493.9].forEach(f=>tone('sine',f,null,3.2,0.035,0.75));
  note('✨ Fertig! Alles hat seinen Platz.',72,3600);
  for(const a of actors) if(a.kind!=='vac'){ a.mood=100; cheer(a,'❤️'); }
}
function updateMoment(dt){
  const m=moment; m.t+=dt;
  if(m.toss.length&&m.t>=m.next){ const b=m.toss.shift(); if(boxes.includes(b)&&isEmpty(b)){ if(!b.open) showOpen(b); tossBox(b); } m.next=m.t+0.2; }
  // Kamera kehrt zur Gesamtansicht zurück und schwenkt einmal sanft hin und her
  if(home0&&!HSM_NAH.focus){ const k=1-Math.exp(-dt*3); HSM_NAH.HOME.lerp(home0,k); TARGET.copy(HSM_NAH.HOME); zoomT+=(1-zoomT)*k; }
  azT=m.az0+Math.sin(Math.min(1,m.t/3.2)*Math.PI*2)*0.22;
  // das Foto entsteht, wenn die Kamera wieder in Ruhe ist und keine Kiste mehr fliegt
  if(m.t>3.6&&!m.toss.length&&!boxes.some(b=>b.toss)&&!m.shot){ m.shot=true; snapshot(true); note('📷 Erinnerungsfoto liegt im Album',124,2800); }
  if(m.shot){ azT=m.az0; moment=null; }
}
// Neustart: der Raum darf noch einmal seinen Fertig-Moment bekommen
{ const r=$('bRestart').onclick; $('bRestart').onclick=()=>{ if(fotos[levelIdx]){ fotos[levelIdx].fertig=false; saveFotos(); } r(); }; }
const _checkProgress=checkProgress;
checkProgress=function(dt){
  _checkProgress(dt);
  const d=roomDone();
  if(d&&!doneNow&&!(fotos[levelIdx]&&fotos[levelIdx].fertig)&&!moment&&!HSM_NAH.focus) startMoment();
  doneNow=d;
  if(moment) updateMoment(dt);
};

/* ---------- Zufriedene Tiere: im fertigen Raum kein Unfug mehr ---------- */
const MISCHIEF=new Set(['toBump','windup','dash','toJump','toSteal','nudge','toKnock']);
const _updatePet=updatePet;
updatePet=function(a,dt){
  if(a.adminWild&&a.mood>=55) a.adminWild=false; // Admin hat die Leiste gesenkt: bis sie wieder voll ist, gilt die Ruhe nicht
  if(doneNow&&a.state!=='held'&&!a.adminWild){
    a.mood=Math.max(a.mood,90); a.grace=Math.max(a.grace,1);
    if(MISCHIEF.has(a.state)){ a.state='idle'; a.t=1; }
    calm-=dt; if(calm<=0){ calm=rnd(10,16); if(a.state==='idle'||a.state==='wander') cheer(a,pick(['😌','💤','❤️','🎵'])); }
  }
  return _updatePet(a,dt);
};

/* ---------- Rückgängig (Strg+Z): nimmt das zuletzt abgelegte Ding zurück ---------- */
const undo=[];
const _endDrag=endDrag;
endDrag=function(){
  if(!dragging) return _endDrag();
  const it=dragging.item, from=it.fromBox?{box:true}:(it.prev?Object.assign({yaw:it.yaw,turn:it.turn},it.prev):null);
  _endDrag();
  if(!from) return;
  if(items.includes(it)&&isOn(it)&&it.sup){ if(from.box||from.sup!==it.sup||from.x!==it.x||from.z!==it.z) undo.push({it,from,to:{sup:it.sup,x:it.x,z:it.z}}); }
  else if(!items.includes(it)&&!from.box) undo.push({it,from,boxed:keyOf(it)});
  if(undo.length>25) undo.shift();
};
function undoLast(){
  while(undo.length){
    const u=undo.pop(), it=u.it;
    if(u.boxed){   // aus der Kiste wieder an den alten Platz
      const i=queue.indexOf(u.boxed); if(i<0) continue;
      queue.splice(i,1); const n=createItem(u.boxed); n.cat=u.boxed.split(':')[2]||boxOf(u.boxed); n.prev=u.from; n.state='held';
      n.group.position.set(u.from.x,u.from.y+1.2,u.from.z); returnToPrev(n); n.yaw=u.from.yaw; n.turn=u.from.turn; n.group.rotation.set(0,n.yaw,0);
    } else {
      if(!items.includes(it)||it.state!=='placed'||it.above||it.sup!==u.to.sup||it.x!==u.to.x||it.z!==u.to.z) continue;
      rescore(it,false); detach(it);
      if(u.from.box){ it.cat=it.cat||boxOf(keyOf(it)); returnToBox(it); }
      else { it.prev=u.from; it.state='held'; returnToPrev(it); it.yaw=u.from.yaw; it.turn=u.from.turn; it.group.rotation.set(0,it.yaw,0); }
    }
    sfx.pop(); saveGame(); window.HSM_UNDONE=(window.HSM_UNDONE||0)+1; return;
  }
  sfx.nope();
}
addEventListener('keydown',e=>{ if((e.ctrlKey||e.metaKey)&&e.code==='KeyZ'&&!e.repeat){ e.preventDefault(); if(!dragging) undoLast(); } });
{ const b=document.createElement('button'); b.id='bUndo'; b.textContent='↶'; b.title='Rückgängig (Strg+Z)'; b.onclick=()=>{ audioInit(); if(!dragging) undoLast(); };
  $('bNight').parentNode.insertBefore(b,$('bNight')); }
window.HSM_FERTIG={get fotos(){ return fotos; },reset(n){ if(fotos[n]){ fotos[n].fertig=false; saveFotos(); } }};
const _loadLevel2=loadLevel;
loadLevel=function(n){ undo.length=0; _loadLevel2(n); };

/* ---------- Ruhige Musik: weiche Flächen, wenige Töne, je Kapitel eigene Stimmung ---------- */
function pad(f,dur,vol,delay){
  const t=AC.currentTime+delay, g=AC.createGain(), lp=AC.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=1100;
  g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(vol,t+1.4); g.gain.setValueAtTime(vol,t+dur-1.6); g.gain.linearRampToValueAtTime(0.0001,t+dur);
  for(const [type,det] of [['sine',0],['triangle',4]]){ const o=AC.createOscillator(); o.type=type; o.frequency.value=f; o.detune.value=det; o.connect(lp); o.start(t); o.stop(t+dur+0.05); }
  lp.connect(g); g.connect(master);
}
const SONGS={
  // 2000er: warme Septakkorde (Cmaj7, Am7, Fmaj7, G6), Töne aus C-Pentatonik
  neu:{bar:6.4,chords:[[130.8,196,246.9,329.6],[110,164.8,261.6,329.6],[87.3,174.6,220,329.6],[98,146.8,246.9,329.6]],notes:[523.3,587.3,659.3,784,880,1046.5],pluck:'sine'},
  // Burg: dorisch auf D, offene Quinten wie ein Bordun, Laute zupft selten
  alt:{bar:7.2,chords:[[73.4,110,146.8,220],[65.4,98,130.8,196],[87.3,130.8,174.6,261.6],[73.4,110,146.8,174.6]],notes:[293.7,329.6,349.2,392,440,523.3],pluck:'triangle'}
};
let songAt=0, songN=0;
updateMusic=function(){
  if(!AC||muted||!S.music||AC.state!=='running') return;
  const now=AC.currentTime; if(now<songAt-0.3) return;
  const s=(!istTut()&&KAPITEL[kapVon(levelIdx)].lied)||(inBurg()?SONGS.alt:SONGS.neu), d=Math.max(0,songAt-now), c=s.chords[(songN++)%s.chords.length];
  pad(c[0],s.bar+1.2,0.05,d); c.slice(1).forEach(f=>pad(f,s.bar+1.2,0.022,d));
  let last=-1;
  for(let i=0;i<8;i++){ if(Math.random()>0.38) continue; let k; do k=Math.floor(Math.random()*s.notes.length); while(k===last&&s.notes.length>1); last=k;
    const f=s.notes[k]; tone(s.pluck,f,null,1.4,0.03,d+0.4+i*s.bar/8); tone('sine',f*2,null,0.6,0.006,d+0.4+i*s.bar/8); }
  songAt=now+d+s.bar;
};
})();
