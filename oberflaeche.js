/* Oberfläche: schlichte Anzeige oben rechts, Lautstärke-Regler, Steuerungshilfe,
   Level-Pfeile mit Rutsch-Übergang, Tier einfrieren (Admin). Lädt nach menu.js. */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const ls={get:k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } },set:(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} }};

const css=document.createElement('style');
css.textContent=`
#more,#score{display:none!important}
#tr,#tr:hover,#tr.open,body.burg #tr:hover,body.burg #tr.open{background:none!important;border-color:transparent!important;pointer-events:none}
#tr #stat,body.burg #tr #stat{font-size:12px;font-weight:800;color:#fff;opacity:.5;letter-spacing:.5px;text-shadow:0 1px 3px rgba(20,15,36,.8)}
#help{display:none;position:fixed;right:calc(14px + env(safe-area-inset-right));bottom:calc(14px + env(safe-area-inset-bottom));z-index:3;margin:0;
  padding:10px 14px;border:0;border-radius:12px;background:rgba(30,22,52,.55);font-size:12px;line-height:1.55;color:#e4dbff;opacity:.75;pointer-events:none;max-width:240px}
body.hilfe #help{display:block}
body.menu #help,body.noui #help,body.slide #help{display:none!important}
/* Level-Pfeile: Form über --pw/--ph/--stroke anpassbar */
.lvarrow{position:fixed;top:50%;z-index:3;width:var(--pw,34px);height:var(--ph,72px);margin-top:calc(var(--ph,72px) / -2);padding:14px 10px;box-sizing:content-box;
  background:none!important;border:0;box-shadow:none!important;cursor:pointer;opacity:.35;color:#fff;
  filter:drop-shadow(0 1px 2px rgba(20,15,36,.55));transition:opacity .25s,transform .25s cubic-bezier(.3,1.4,.5,1)}
.lvarrow svg{display:block;width:100%;height:100%;overflow:visible}
.lvarrow polyline{fill:none;stroke:currentColor;stroke-width:var(--stroke,3.5px);stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.lvarrow.l{left:calc(6px + env(safe-area-inset-left))} .lvarrow.r{right:calc(6px + env(safe-area-inset-right))}
.lvarrow:hover{opacity:.8} .lvarrow.l:hover{transform:translateX(-4px)} .lvarrow.r:hover{transform:translateX(4px)}
.lvarrow:active{transform:none!important;opacity:1}
body.noarrows .lvarrow,body.menu .lvarrow,body.tut .lvarrow,body.noui .lvarrow{opacity:0;pointer-events:none}
body.slide .lvarrow{opacity:.15;pointer-events:none}
body.slide .mood,body.slide .pop,body.slide .toast,body.slide #nah,body.slide #hand,body.slide #tip{visibility:hidden!important}
#slidebg{position:fixed;inset:0;pointer-events:none}
#slideblock{position:fixed;inset:0;z-index:20}
`;
document.head.appendChild(css);

/* ---------- Anzeige oben rechts / Hilfe ---------- */
{ let alt=''; zeigeStand=function(d,t,l){ const k=d+'/'+t+'/'+l; if(k===alt) return; alt=k; const s=$('stat'); s.classList.toggle('voll',d===t&&t>0);
  s.innerHTML='<span>'+d+' / '+t+'</span><span class="strich"><i style="width:'+(t?Math.min(100,d/t*100):0)+'%"></i></span>'+(l<0?'':'<span class="leck" title="Leckerli (Rechtsklick auf den Boden)">'+HSM_PAPIER.icon('knochen')+l+'</span>'); }; }
document.body.appendChild($('help'));
const hilfe=()=>ls.get('hsm-hilfe')==='1';
document.body.classList.toggle('hilfe',hilfe());

/* ---------- Lautstärke: Klänge und Musik getrennt ---------- */
const vol={sfx:+(ls.get('hsm-vol-sfx')??1),mus:+(ls.get('hsm-vol-mus')??1)};
for(const k in vol) if(!(vol[k]>=0&&vol[k]<=1)) vol[k]=1;
let bus=null, musG=null;            // bus = alter Master (an/aus), master = Klänge, musG = Musik
const _ai=audioInit;
audioInit=function(){
  _ai();
  if(AC&&!bus){ bus=master; master=AC.createGain(); master.connect(bus); musG=AC.createGain(); musG.connect(bus); applyVol(); }
};
function applyVol(){ if(!bus) return; master.gain.value=vol.sfx; musG.gain.value=vol.mus; bus.gain.value=muted?0:0.4; }
setMuted=function(m){ muted=m; if(bus) bus.gain.value=m?0:0.4; else if(master) master.gain.value=m?0:0.4; $('bMute').textContent=m?'🔇':'🔊'; };
const _um=updateMusic;
updateMusic=function(){ if(!musG){ _um(); return; } const m=master; master=musG; try{ _um(); } finally{ master=m; } };
function setVol(k,v){ vol[k]=Math.max(0,Math.min(1,v)); ls.set('hsm-vol-'+k,String(vol[k])); applyVol(); }

/* ---------- Tier einfrieren (Admin) ---------- */
let frozen=false;
const freezeWrap=fn=>function(a,dt){
  if(!frozen||a!==actors[0]) return fn(a,dt);
  if(a.state==='held'){ const m=a.mood; fn(a,dt); a.mood=m; }  // Tragen geht, Leiste bleibt
};
updatePet=freezeWrap(updatePet); updateVac=freezeWrap(updateVac);

/* ---------- Level-Pfeile ---------- */
const svg=d=>'<svg viewBox="0 0 34 72" preserveAspectRatio="none"><polyline points="'+d+'"/></svg>';
const mk=(cls,pts,dir,title)=>{
  const b=document.createElement('button'); b.className='lvarrow '+cls; b.innerHTML=svg(pts); b.title=title;
  b.addEventListener('pointerdown',e=>e.stopPropagation());
  b.addEventListener('click',e=>{ e.stopPropagation(); audioInit(); step(dir); });
  document.body.appendChild(b); return b;
};
// Spitze zeigt nach außen, exakt symmetrisch (Winkel ≈ 115°)
mk('l','30,4 4,36 30,68',-1,'Vorheriger Raum');
mk('r','4,4 30,36 4,68',1,'Nächster Raum');

const menuOpen=()=>window.HSM_MENU&&HSM_MENU.isOpen;
const busy=()=>!!(dragging||petDrag||boxDrag||(window.HSM_NAH&&HSM_NAH.focus)||menuOpen()||(window.HSM_MENU&&(HSM_MENU.tut||HSM_MENU.demo)));
let sliding=false;
function canStep(){ return loaded&&!sliding&&!istTut()&&!busy()&&$('album').hidden; }
(function tick(){ requestAnimationFrame(tick); document.body.classList.toggle('noarrows',!sliding&&!canStep()); })();

const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function anim(ms,fn){ return new Promise(res=>{ const t0=performance.now(); (function f(){ const u=Math.min(1,(performance.now()-t0)/ms); fn(u); if(u<1) requestAnimationFrame(f); else res(); })(); }); }
async function step(dir){
  if(!canStep()) return;
  const R=KAPITEL[kapVon(levelIdx)].raeume, n=R[(R.indexOf(levelIdx)+dir+R.length)%R.length];
  sliding=true; document.body.classList.add('slide');
  const block=document.createElement('div'); block.id='slideblock'; document.body.appendChild(block);
  const bg=document.createElement('div'); bg.id='slidebg'; bg.style.background=document.body.style.background||getComputedStyle(document.body).background;
  bg.style.boxShadow='inset 0 0 0 100vmax rgba(8,7,20,'+nachtTief()+')'; document.body.insertBefore(bg,canvas);
  const W=innerWidth;
  try{
    await anim(330,u=>{ const e=u*u*u; canvas.style.transform='translateX('+(-dir*W*e)+'px)'; canvas.style.opacity=String(1-0.5*e); });
    loadLevel(n);
    canvas.style.transform='translateX('+(dir*W)+'px)';
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    await anim(420,u=>{ const e=1-Math.pow(1-u,3); canvas.style.transform='translateX('+(dir*W*(1-e))+'px)'; canvas.style.opacity=String(0.5+0.5*e); bg.style.opacity=String(1-ease(u)); });
  } finally {
    canvas.style.transform=''; canvas.style.opacity=''; bg.remove(); block.remove();
    sliding=false; document.body.classList.remove('slide');
  }
}
// Eingaben während des Rutschens sperren
const _kg=window.HSM_KEYGATE;
window.HSM_KEYGATE=e=>sliding||(_kg?_kg(e):false);

/* ---------- Dezenter Umriss: zeigt, was ein Klick aufnehmen würde ---------- */
// feiner heller Saum außen um die dunkle Kontur; eigene Netze, damit Farben und Materialien der Dinge unberührt bleiben
const saum=new THREE.Group(), saumMat=new THREE.MeshBasicMaterial({color:0xfff0c4,side:THREE.BackSide,transparent:true,opacity:0,depthWrite:false,stencilWrite:true,stencilRef:1,stencilFunc:THREE.NotEqualStencilFunc,stencilZPass:THREE.ReplaceStencilOp});
// Schablone: das Ding selbst wird ausgespart, der Saum liegt nur außen herum und nirgends doppelt
const formMat=new THREE.MeshBasicMaterial({side:THREE.DoubleSide,transparent:true,colorWrite:false,depthWrite:false,depthTest:false,stencilWrite:true,stencilRef:1,stencilZPass:THREE.ReplaceStencilOp});
saum.matrixAutoUpdate=false; scene.add(saum);
let ziel=null, kraft=0; const SAUM=0.1, vm=new THREE.Vector3(), ms=new THREE.Matrix4();
function saumBauen(gruppen){
  saum.clear();
  for(const g of gruppen) g.traverse(o=>{
    if(!o.isMesh||o.material!==OUT_MAT) return; const q=o.geometry; if(!q.boundingBox) q.computeBoundingBox(); const b=q.boundingBox, sk=o.getWorldScale(vm.clone()), m=new THREE.Mesh(q,saumMat);
    const c=b.getCenter(new THREE.Vector3()), d=b.getSize(new THREE.Vector3()), f=k=>1+SAUM/Math.max(0.06,d[k]*Math.abs(sk[k])), s=[f('x'),f('y'),f('z')];
    m.userData.von=o; m.userData.m=new THREE.Matrix4().set(s[0],0,0,c.x*(1-s[0]),0,s[1],0,c.y*(1-s[1]),0,0,s[2],c.z*(1-s[2]),0,0,0,1);
    m.matrixAutoUpdate=false; m.layers.set(1); m.raycast=()=>{}; m.renderOrder=999; saum.add(m);
    const k=new THREE.Mesh(q,formMat); k.userData.von=o; k.matrixAutoUpdate=false; k.layers.set(1); k.raycast=()=>{}; k.renderOrder=998; saum.add(k); });
}
function saumWaehlen(){   // nur was sich wirklich aufnehmen lässt
  if(istTut()||dragging||petDrag||window.HSM_PEN||document.body.classList.contains('menu')||canvas.matches(':hover')===false) return null;
  const o=pickAtPointer(); if(!o) return null;
  if(o.item&&o.item.state==='placed'){ const l=[]; for(let q=o.item;q;q=q.above) l.push(q.group); return l; }
  return o.mobel&&!HSM_NAH.focus&&o.mobel.furn?[o.mobel.furn.g]:null;
}
// innerhalb eines Bildes wird das Ziel unter dem Zeiger nur einmal gesucht
let merke=null, imBild=false; const _pick=pickAtPointer;
pickAtPointer=function(){ if(!imBild) return _pick(); if(!merke) merke={o:_pick()}; return merke.o; };
const _updateHover=updateHover;
updateHover=function(dt){
  if(!dragging&&dt){ imBild=true; merke=null; } let z=null; try{ _updateHover(dt); z=saumWaehlen(); } finally { imBild=false; merke=null; }
  const neu=z&&z.map(g=>g.uuid+(g.children[0]?g.children[0].uuid:'')).join();
  if(neu!==ziel){ ziel=neu; kraft=0; if(z) saumBauen(z); else saum.clear(); }
  if(!z) return; kraft=Math.min(1,kraft+(dt||0)*7); saumMat.opacity=0.62*kraft;
  for(const m of saum.children){ const o=m.userData.von; m.visible=o.visible&&(!o.parent||o.parent.visible); if(!m.visible) continue; o.updateWorldMatrix(true,false); if(m.userData.m) m.matrix.multiplyMatrices(o.matrixWorld,m.userData.m); else m.matrix.copy(o.matrixWorld); m.matrixWorldNeedsUpdate=true; }
};

window.HSM_UI={vol,setVol,hilfe,setHilfe(on){ ls.set('hsm-hilfe',on?'1':'0'); document.body.classList.toggle('hilfe',on); },
  get frozen(){ return frozen; },set frozen(v){ frozen=!!v; },step,get sliding(){ return sliding; }};
})();
