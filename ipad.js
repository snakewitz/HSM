'use strict';
/* =========================================================
   iPad: Apple Pencil für die Dinge im Raum, Finger für alles andere
   - Stift: nehmen, tragen, ablegen; das getragene Ding schwebt über der Spitze
   - kurz antippen nimmt ein Ding in die Hand, Stift wieder aufsetzen setzt es neu an
   - Leiste beim Tragen: drehen, Variante/Farbe, zurücklegen
   - festes Möbel antippen: andere Farbe
   - ein Finger verschiebt, zwei Finger zoomen und drehen den Raum,
     lange auf den Boden drücken gibt ein Leckerli
   Wird direkt nach dem Grundspiel geladen, damit Finger vor allen anderen
   Zeiger-Abfragen abgefangen werden.
   ========================================================= */
(()=>{
const $=id=>document.getElementById(id);
const TABLET=navigator.maxTouchPoints>0&&!matchMedia('(hover:hover)').matches;
let lastType='mouse';
/* Eingaben zuerst ans Tutorial (menu.js setzt HSM_INPUTGATE): echte Klicks beenden die Vorführung */
for(const ev of ['pointerdown','pointermove','keydown','wheel','touchstart','contextmenu']) addEventListener(ev,e=>{ if(window.HSM_INPUTGATE) window.HSM_INPUTGATE(e); },{capture:true,passive:true});
window.HSM_PEN=TABLET;
addEventListener('pointerdown',e=>{ lastType=e.pointerType||'mouse'; window.HSM_PEN=lastType!=='mouse'; },true);
/* Tasten zuerst ans Hauptmenü (menu.js setzt HSM_KEYGATE) */
addEventListener('keydown',e=>{ if(window.HSM_KEYGATE&&window.HSM_KEYGATE(e)){ e.preventDefault(); e.stopImmediatePropagation(); } },true);

/* iOS gibt den Ton erst nach einer losgelassenen Berührung frei */
for(const ev of ['pointerup','touchend','click']) addEventListener(ev,()=>audioInit(),true);
/* kein Seiten-Zoom, kein Doppeltipp-Zoom, kein Lupen-Menü */
for(const ev of ['gesturestart','gesturechange','dblclick']) document.addEventListener(ev,e=>e.preventDefault(),{passive:false});
canvas.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
canvas.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});

/* ---------- Stift: das getragene Ding schwebt etwas über der Spitze ---------- */
const OFF=64; let penDown=null;
const _setNdc=setNdc;
setNdc=function(e){
  if(e.pointerType==='pen'&&e.type==='pointermove'&&penDown&&(dragging||petDrag||boxDrag)){
    const d=Math.hypot(e.clientX-penDown.x,e.clientY-penDown.y), off=OFF*clamp((d-10)/40,0,1);
    if(off>0) return _setNdc({clientX:e.clientX,clientY:Math.max(0,e.clientY-off)});
  }
  return _setNdc(e);
};
addEventListener('pointerdown',e=>{
  if(e.pointerType!=='pen'||e.target!==canvas) return;
  closeMenus(); sel=null;
  penDown={x:e.clientX,y:e.clientY,t:performance.now(),had:!!dragging};
  // Ding in der Hand: Stift aufsetzen nimmt es wieder auf, Loslassen legt es ab
  if(dragging&&dragging.sticky){
    e.stopImmediatePropagation(); _setNdc(e);
    Object.assign(dragging,{sticky:false,resumed:true,t0:performance.now(),px:e.clientX,py:e.clientY});
  }
},true);
addEventListener('pointerup',e=>{
  if(e.pointerType!=='pen') return;
  const pd=penDown; penDown=null;
  if(dragging&&dragging.resumed&&performance.now()-dragging.t0<300&&Math.hypot(e.clientX-dragging.px,e.clientY-dragging.py)<8){
    e.stopImmediatePropagation(); endDrag(); return;   // kurzer Tipp: genau dort ablegen
  }
  // frisch aus der Kiste gezogen: beim Abheben bleibt es in der Hand, damit die Leiste (drehen, Variante) erreichbar ist.
  // Während der Stift aufliegt, nimmt das iPad keine Finger an. Nochmal tippen legt ab.
  if(dragging&&dragging.item.fromBox&&!dragging.resumed&&!dragging.sticky&&!petDrag){
    e.stopImmediatePropagation(); dragging.sticky=true; return;
  }
  if(pd&&!pd.had&&e.target===canvas&&performance.now()-pd.t<450&&Math.hypot(e.clientX-pd.x,e.clientY-pd.y)<8){
    const x=e.clientX, y=e.clientY; setTimeout(()=>pickFixed(x,y),0);
  }
},true);
addEventListener('pointercancel',e=>{ if(e.pointerType==='pen'){ penDown=null; if(dragging) dragging.sticky=true; } },true);

/* festes Möbel angetippt: Farbwahl anbieten */
let sel=null;
function pickFixed(x,y){
  if(dragging||petDrag||boxDrag||HSM_NAH.focus||!KIT.ROOMS[levelIdx]) return;
  _setNdc({clientX:x,clientY:y}); ray.setFromCamera(ndc,camera);
  if(pickAtPointer()) return;
  const f=KIT.fixedAt(); if(f) sel={f,x,y,lv:levelIdx};
}

/* ---------- Finger: Ansicht verschieben, zoomen, Raum drehen, Leckerli ---------- */
const fingers=new Map(); let gest=null;
function panBy(px,py){
  if(HSM_NAH.focus||(!px&&!py)) return;
  const H=KIT.home, k=VIEW_H/zoom/innerHeight, dx=px*k, dy=py*k/Math.sin(EL);
  H.x=clamp(H.x-Math.sin(az)*dx-Math.cos(az)*dy,ROOM.x0,ROOM.x1);
  H.z=clamp(H.z+Math.cos(az)*dx-Math.sin(az)*dy,ROOM.z0,ROOM.z1);
  TARGET.copy(H);
}
function twoFingers(){
  const [a,b]=[...fingers.values()];
  const d=Math.max(1,Math.hypot(b.x-a.x,b.y-a.y)), ang=Math.atan2(b.y-a.y,b.x-a.x), mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
  if(!gest){ gest={d,ang,mx,my,turn:0,zoom:0,rot:false,zm:false}; return; }
  let da=ang-gest.ang; if(da>Math.PI) da-=TAU; if(da<-Math.PI) da+=TAU;
  const r=d/gest.d; gest.turn+=da; gest.zoom+=Math.log(r);
  // kleine Schwellen, damit Zoomen nicht aus Versehen dreht und umgekehrt
  if(Math.abs(gest.turn)>0.17) gest.rot=true;
  if(Math.abs(gest.zoom)>0.06) gest.zm=true;
  if(!HSM_NAH.focus){
    if(gest.rot){ azT+=da; az=azT; }
    if(gest.zm) zoomT=zoom=clamp(zoomT*r,0.75,3);
    panBy(mx-gest.mx,my-gest.my);
  }
  Object.assign(gest,{d,ang,mx,my});
}
addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||e.target!==canvas) return;
  e.stopImmediatePropagation(); e.preventDefault();
  const f={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t0:performance.now(),moved:false,multi:false};
  fingers.set(e.pointerId,f); gest=null;
  if(fingers.size>1) for(const g of fingers.values()) g.multi=true;
  // lange auf eine Stelle drücken: Leckerli
  setTimeout(()=>{
    if(fingers.get(e.pointerId)!==f||f.moved||f.multi||dragging||petDrag||boxDrag) return;
    f.multi=true;
    canvas.dispatchEvent(new MouseEvent('contextmenu',{clientX:f.x,clientY:f.y,bubbles:true,cancelable:true}));
  },550);
},true);
addEventListener('pointermove',e=>{
  const f=fingers.get(e.pointerId); if(!f) return;
  e.stopImmediatePropagation();
  const px=f.x, py=f.y; f.x=e.clientX; f.y=e.clientY;
  if(!f.moved&&Math.hypot(f.x-f.x0,f.y-f.y0)>8) f.moved=true;
  if(fingers.size>=2) twoFingers();
  else if(f.moved) panBy(f.x-px,f.y-py);
},true);
function fingerUp(e){
  const f=fingers.get(e.pointerId); if(!f) return;
  e.stopImmediatePropagation(); fingers.delete(e.pointerId); gest=null;
  for(const g of fingers.values()) g.moved=true;
  if(e.type==='pointerup'&&!f.moved&&!f.multi&&performance.now()-f.t0<400){ closeMenus(); sel=null; }
}
addEventListener('pointerup',fingerUp,true);
addEventListener('pointercancel',fingerUp,true);
/* ein Finger, der von einem Knopf abgehoben wird, lässt getragene Dinge in Ruhe */
document.addEventListener('pointerup',e=>{ if(e.pointerType==='touch') e.stopPropagation(); });

/* ---------- Menü per Antippen statt per Mauszeiger ---------- */
function closeMenus(){ $('tr').classList.remove('open'); $('tl').classList.remove('open'); }
$('head').addEventListener('click',()=>{ if(lastType!=='mouse') $('tr').classList.toggle('open'); });
$('tlhead').addEventListener('click',()=>{ if(lastType!=='mouse') $('tl').classList.toggle('open'); });

/* ---------- Leiste beim Tragen ---------- */
const bar=document.createElement('div'); bar.id='hand'; bar.hidden=true; document.body.appendChild(bar);
const css=document.createElement('style');
css.textContent=`#hand{position:fixed;left:calc(14px + env(safe-area-inset-left));bottom:calc(14px + env(safe-area-inset-bottom));display:flex;gap:8px;align-items:center;padding:6px;border-radius:14px;background:rgba(30,22,52,.6);z-index:7;touch-action:manipulation}
  #hand[hidden]{display:none}
  #hand button{min-width:50px;height:50px;font-size:22px;padding:0 10px;border-radius:11px}
  body.burg #tr.open{background:#f1dfb4;border-color:#7a4a22;color:#3a2410}
  body.burg #tr.open #stat,body.burg #tr.open #help{color:#5a3a18}
  body.burg #tr.open #help{border-color:#7a4a22}
  body.burg #tr.open #score{color:#9a3a22;text-shadow:none}
  body.burg #tr.open #head{text-shadow:none}
  #hand span{font-size:13px;font-weight:800;color:#fff3d6;padding:0 4px 0 6px;max-width:34vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`;
document.head.appendChild(css);
for(const ev of ['pointerdown','pointerup']) bar.addEventListener(ev,e=>e.stopPropagation());
function handTurn(dir){
  if(!dragging) return; const it=dragging.item;
  // stufenlos (Menü): jeder Tipp dreht ein kleines Stück (15°)
  if(smoothTurn()){ const d=dir*Math.PI/12; if(it.def.mobel) it.face=KIT.yawOf(it.face||'S')+d; else { it.yaw+=d; it.turn+=d; } sfx.pop(); return; }
  rotateSlot(dir);
}
function pressF(){
  dispatchEvent(new KeyboardEvent('keydown',{key:'f',code:'KeyF'}));
  dispatchEvent(new KeyboardEvent('keyup',{key:'f',code:'KeyF'}));
}
function button(text,title,fn){
  const b=document.createElement('button'); b.textContent=text; b.title=title;
  b.addEventListener('pointerdown',e=>{ e.preventDefault(); audioInit(); fn(); });
  bar.appendChild(b);
}
function label(text){ const s=document.createElement('span'); s.textContent=text; bar.appendChild(s); }
let shown='';
function render(mode){
  shown=mode; bar.innerHTML=''; bar.hidden=!mode; if(!mode) return;
  if(mode==='idle'){ button('↶','Rückgängig',()=>{ const b=$('bUndo'); if(b) b.onclick(); }); return; }
  if(mode==='fixed'){
    label(sel.f.name||'Möbel');
    button('🎨','Andere Farbe',()=>{ if(sel&&KIT.ROOMS[levelIdx]) KIT.recolorFixed(sel.f); });
    button('✕','Schließen',()=>{ sel=null; });
    return;
  }
  button('⟲','Nach links drehen',()=>handTurn(-1));
  button('⟳','Nach rechts drehen',()=>handTurn(1));
  if(mode==='m'||mode==='f') button('🎨','Andere Variante und Farbe',pressF);
  if(mode==='b') button('📖','Aufstellen oder hinlegen',pressF);
  button('↩','Zurücklegen',()=>{ if(dragging){ cancelDrag(); sfx.pop(); } });
}
function ui(){
  requestAnimationFrame(ui);
  if(sel&&(sel.lv!==levelIdx||HSM_NAH.focus)) sel=null;
  let mode='';
  if(lastType!=='mouse'){
    if(dragging&&!petDrag) mode=dragging.item.def.mobel?'m':dragging.item.type==='buch'?'b':dragging.item.def.licht||dragging.item.kat?'f':'i';
    else if(sel) mode='fixed';
    else if(!petDrag) mode='idle';
  }
  if(mode!==shown) render(mode);
  // Hinweise ohne Tastenkürzel
  if(TABLET){ const h=$('hint'); if(/R dreht/.test(h.textContent)) h.textContent=h.textContent.replace(/ Möbel kommen aus der Möbel-Kiste.*$/,' Möbel kommen aus der Möbel-Kiste.'); }
}
requestAnimationFrame(ui);

/* ---------- Hilfe für Stift und Finger ---------- */
if(TABLET){
  $('help').innerHTML='✏️ Stift: Dinge nehmen, ziehen, loslassen<br>✏️ Kurz antippen: Ding in die Hand, nochmal tippen legt ab<br>Leiste unten links: drehen, 🎨 Variante, ↩ zurücklegen<br>✏️ Möbel mit allem darauf/darin verschieben<br>✏️ Festes Möbel antippen: andere Farbe<br>✏️ Schrank/Schublade antippen: öffnen<br>✏️ Ins Innere tippen: Ansicht, Tür/Front tippen: zu<br>✏️ Tier antippen: streicheln, ziehen: tragen<br>☝️ Ein Finger: Ansicht verschieben<br>✌️ Zwei Finger: zoomen und Raum drehen<br>☝️ Lange auf den Boden drücken: Leckerli';
  for(const [id,t] of [['bL','Raum drehen'],['bR','Raum drehen'],['bPix','Pixel-Look'],['bMute','Ton an/aus'],['bNight','Tag / Nacht'],['bStyle','Raum-Thema'],['bPhoto','Foto speichern'],['bUI','Anzeige ausblenden']]) if($(id)) $(id).title=t;
}
})();
