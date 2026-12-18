/* Oberfläche: schlichte Anzeige oben rechts, Lautstärke-Regler, Steuerungshilfe,
   Level-Pfeile mit Rutsch-Übergang, Tier einfrieren (Admin). Lädt nach menu.js. */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const ls={get:k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } },set:(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} }};
const TUT=LEVELS.length;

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
function canStep(){ return loaded&&!sliding&&levelIdx!==TUT&&levelIdx>=0&&levelIdx<TUT&&!busy()&&$('album').hidden; }
(function tick(){ requestAnimationFrame(tick); document.body.classList.toggle('noarrows',!sliding&&!canStep()); })();

const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function anim(ms,fn){ return new Promise(res=>{ const t0=performance.now(); (function f(){ const u=Math.min(1,(performance.now()-t0)/ms); fn(u); if(u<1) requestAnimationFrame(f); else res(); })(); }); }
async function step(dir){
  if(!canStep()) return;
  const base=levelIdx<5?0:5, n=base+((levelIdx-base+dir+5)%5);
  sliding=true; document.body.classList.add('slide');
  const block=document.createElement('div'); block.id='slideblock'; document.body.appendChild(block);
  const bg=document.createElement('div'); bg.id='slidebg'; bg.style.background=document.body.style.background||getComputedStyle(document.body).background;
  document.body.insertBefore(bg,canvas);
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

window.HSM_UI={vol,setVol,hilfe,setHilfe(on){ ls.set('hsm-hilfe',on?'1':'0'); document.body.classList.toggle('hilfe',on); },
  get frozen(){ return frozen; },set frozen(v){ frozen=!!v; },step,get sliding(){ return sliding; }};
})();
