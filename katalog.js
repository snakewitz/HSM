/* =========================================================
   Katalog und Mülleimer (frei, sobald ein Kapitel geschafft ist)
   - Aufgeschlagenes Heft unten: Register je Raum (links und rechts je ein Kapitel aus kapitel.js), Rubriken, Suche
   - Alles daraus lässt sich in JEDEM Raum aufstellen, beliebig oft, ohne den Fortschritt zu ändern
     (it.kat an Dingen, rec.g an aufgestellten Möbeln, im Spielstand e.k bzw. mobel[].g)
   - Mülleimer beim Ziehen (oder Entf): löscht Dinge und aufgestellte Möbel, Strg+Z holt sie zurück.
     Gelöschte Dinge des Raums merkt sich `weg` (index.html), damit sie nicht wieder in den Kisten liegen
   Lädt als letztes Skript. Neue Level erscheinen von selbst.
   ========================================================= */
(function(){
const T=THREE, V3=T.Vector3, MAX=320;
const farb=n=>(KAPITEL[kapVon(n)].farben||[])[platzIn(n)]||'#8b7464';
const ruhe=matchMedia('(prefers-reduced-motion:reduce)');
const imTut=()=>istTut();
const geschafft=k=>!!S.katalog||(!!KAPITEL[k+1]&&kapOffen(k+1))||kapFertig(k);
const frei=()=>KAPITEL.map((_,k)=>k).filter(geschafft);
const raumName=n=>LEVELS[n].title.replace(/^.*?·\s*/,'');

/* ---------- Inhalt ---------- */
let LISTE=null;
function liste(){
  if(LISTE) return LISTE; LISTE=[]; const da=new Set();
  for(const n of alleRaeume()){ let nr=0;
    for(const t of LEVELS[n].items){ const d=ITEMDEF[t]; if(da.has(t)||!d||d.licht||d.lichtkiste||d.rueckzug) continue; da.add(t);
      const c=d.mobel?'moebel':d.wall?'wand':typeCat(t); LISTE.push({t,n,nr:++nr,c,name:d.name||t,s:norm(d.name||t)}); } }
  const reihe=c=>c==='moebel'?0:c==='wand'?1:c==='kram'?9:5;
  LISTE.sort((a,b)=>a.n-b.n||reihe(a.c)-reihe(b.c)||(a.c<b.c?-1:a.c>b.c?1:0)||a.nr-b.nr); const z={};
  for(const e of LISTE) e.nr=z[e.n]=(z[e.n]||0)+1;
  return LISTE;
}
const norm=s=>s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
const rubrik=c=>c==='wand'?'Wandschmuck':(CATS[c]||{label:'Krams'}).label;
const sicht=t=>(VARIANTS[t]||[{}]).map((v,i)=>i).filter(i=>!((VARIANTS[t]||[{}])[i]||{}).hide);

/* ---------- Bilder ---------- */
const bilder=new Map(), tupf={}; let R=null;
function bauen(t,v){ const g=new T.Group(); buildItem(g,t,v); return g; }
function wegwerfen(g){ g.traverse(o=>{ if(o.isMesh){ o.geometry.dispose(); if(o.material!==OUT_MAT&&!Array.isArray(o.material)) o.material.dispose(); } }); }
function bild(t,v){
  const k=t+':'+v; let c=bilder.get(k); if(c){ bilder.delete(k); bilder.set(k,c); return c; }
  if(!R){ let r; try{ r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}); }catch(e){ return null; } r.setPixelRatio(1); r.setSize(160,160,false); r.outputEncoding=renderer.outputEncoding;
    const sc=new T.Scene(), cam=new T.OrthographicCamera(-1,1,1,-1,0.1,80); cam.layers.enable(1); sc.add(new T.HemisphereLight(0xfffaf0,0xa898b8,0.85)); const s=new T.DirectionalLight(0xffffff,0.6); s.position.set(4,8,6); sc.add(s); R={r,sc,cam}; }
  const g=bauen(t,v), wand=ITEMDEF[t].wall; g.rotation.y=wand?0.3:0.55; R.sc.add(g); g.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(g), m=b.getCenter(new V3()), d=b.getSize(new V3()), cam=R.cam, w=Math.max(d.y*0.88+d.z*0.5,d.x,0.3)*0.54;
  Object.assign(cam,{left:-w,right:w,top:w,bottom:-w}); cam.updateProjectionMatrix(); cam.position.set(m.x,m.y+(wand?2:13),m.z+22); cam.lookAt(m); R.r.render(R.sc,cam);
  c=document.createElement('canvas'); c.width=c.height=160; c.getContext('2d').drawImage(R.r.domElement,0,0); R.sc.remove(g); wegwerfen(g);
  bilder.set(k,c); if(bilder.size>220) bilder.delete(bilder.keys().next().value); return c;
}
// Farbtupfer: die Farbe, in der sich die Varianten am deutlichsten unterscheiden
function tupfer(t){
  if(tupf[t]) return tupf[t]; const L=sicht(t); if(L.length<2) return tupf[t]=[];
  const F=L.slice(0,12).map(v=>{ const g=bauen(t,v), f=[]; g.traverse(o=>{ if(o.isMesh&&o.material!==OUT_MAT&&o.material.color) f.push(o.material.color.getHex()); }); wegwerfen(g); return f; });
  let i=0, best=0; const ab=(a,b)=>Math.abs((a>>16)-(b>>16))+Math.abs((a>>8&255)-(b>>8&255))+Math.abs((a&255)-(b&255));
  F[0].forEach((c,k)=>{ if(F.some(f=>f[k]===undefined)) return; let s=0; for(const a of F) for(const b of F) s+=ab(a[k],b[k]); if(s>best*1.15){ best=s; i=k; } });
  return tupf[t]=F.map((f,k)=>({v:L[k],f:'#'+(f[i]===undefined?f[0]||0:f[i]).toString(16).padStart(6,'0')}));
}

// Bilder entstehen nach und nach, damit beim Blättern nichts stockt
const spaeter=[], spaeterVor=[]; let laeuft=false;   // spaeterVor: nächste Doppelseite im Voraus
function reihen(f){ spaeter.push(f); if(!laeuft){ laeuft=true; requestAnimationFrame(arbeiten); } }
function arbeiten(){ const t=performance.now(); while(spaeter.length&&performance.now()-t<9) try{ spaeter.shift()(); }catch(e){} if(!spaeter.length&&spaeterVor.length&&performance.now()-t<4) try{ const e=spaeterVor.shift(); bild(e.t,wahlV[e.t]===undefined?sicht(e.t)[0]||0:wahlV[e.t]); }catch(e){} if(spaeter.length||spaeterVor.length) requestAnimationFrame(arbeiten); else laeuft=false; }

/* ---------- Aussehen ---------- */
const css=document.createElement('style');
css.textContent=`
#kat{--pap:#f7eedb;--pap2:#efe2c6;--tin:#3b2b2a;--zart:#8b7464;--reg:#d98a9a;position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));width:min(1220px,calc(100vw - 16px));transform:translateX(-50%);z-index:4;font-family:"Nunito","Segoe UI",system-ui,sans-serif;color:var(--tin);user-select:none;-webkit-user-select:none;transition:transform .34s cubic-bezier(.3,1.2,.5,1),opacity .2s}
#kat[hidden]{display:none!important} #kat.zu{transform:translate(-50%,115%);opacity:0;pointer-events:none}
#kat button{all:unset;box-sizing:border-box;cursor:pointer;font:inherit;color:inherit} #kat button:focus-visible,#katsuch:focus-visible{outline:2px solid var(--tin);outline-offset:1px}
#kat .rub{display:flex;gap:4px;margin:0 128px;padding:0 14px;height:30px;align-items:flex-end;overflow:hidden}
#kat .rub button{height:24px;padding:0 10px;line-height:24px;font-size:12px;font-weight:800;white-space:nowrap;background:var(--pap2);border-radius:7px 7px 0 0;box-shadow:inset 0 -5px 5px -5px rgba(60,30,20,.45);transition:height .14s;flex:none}
#kat .rub button:hover{height:27px} #kat .rub button.an{height:30px;line-height:29px;background:var(--pap);box-shadow:inset 0 3px 0 var(--reg)}
#kat .mitte{display:flex}
#kat .regl,#kat .regr{width:128px;flex:none;display:flex;flex-direction:column;gap:5px;padding:12px 0} #kat .regl{align-items:flex-end}
#kat .regl button,#kat .regr button{width:116px;height:42px;padding:0 9px;display:flex;align-items:center;font-size:12.5px;font-weight:800;line-height:1.05;color:#fff;background:var(--f);text-shadow:0 1px 1px rgba(40,10,20,.45);transition:width .15s}
#kat .regl button{border-radius:9px 0 0 9px;box-shadow:inset -8px 0 8px -7px rgba(30,10,20,.6)} #kat .regr button{border-radius:0 9px 9px 0;box-shadow:inset 8px 0 8px -7px rgba(30,10,20,.6)}
#kat .regl button:hover,#kat .regr button:hover{width:122px} #kat .regl button.an,#kat .regr button.an{width:128px;box-shadow:none} #kat .regl button.hier::after,#kat .regr button.hier::after{content:"";width:7px;height:7px;border-radius:50%;background:#fff;margin-left:auto;flex:none}
#kat .regl button.mehr{height:26px;font-size:11px}
#kat .regl button.schloss,#kat .regr button.schloss{background:#6d6470;opacity:.65;cursor:default;width:96px}
#kat .heft{position:relative;flex:1;min-width:0;height:276px;display:flex;perspective:1900px;border-radius:7px;box-shadow:0 0 0 3px var(--reg),0 7px 0 3px rgba(20,12,30,.55),0 16px 34px rgba(10,5,25,.5)}
#kat .seite{position:relative;width:50%;height:100%;box-sizing:border-box;padding:40px 14px 22px;background:linear-gradient(90deg,var(--pap) 0 84%,#e2d2b2 97%,#cbb793);border-radius:6px 0 0 6px;overflow:hidden}
#kat .seite.r{background:linear-gradient(270deg,var(--pap) 0 84%,#e2d2b2 97%,#cbb793);border-radius:0 6px 6px 0}
#kat .gitter{display:grid;grid-template-columns:repeat(var(--sp),1fr);grid-template-rows:repeat(2,103px);gap:4px 6px}
#kat .kart{position:relative;cursor:grab!important;border-radius:9px;text-align:center;touch-action:none;min-width:0;display:flex!important;flex-direction:column;align-items:center;transition:background .12s}
#kat .kart canvas{position:static;width:70px;height:70px;pointer-events:none;transition:transform .17s cubic-bezier(.3,1.7,.5,1);filter:drop-shadow(0 3px 2px rgba(70,40,30,.28))}
#kat .kart:hover{background:rgba(255,255,255,.62)} #kat .kart:hover canvas{transform:translateY(-3px) scale(1.1)} #kat .kart:active{cursor:grabbing!important}
#kat .kart b{font-size:11.5px;font-weight:800;line-height:1.08;max-width:100%;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}
#kat .kart i{position:absolute;left:4px;top:2px;font:italic 10px Georgia,serif;color:var(--zart)}
#kat .tupf{position:absolute;right:1px;top:3px;display:flex;flex-direction:column}
#kat .tupf span{width:17px;height:14px;display:grid;place-items:center;cursor:pointer} #kat .tupf span::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--c);box-shadow:0 0 0 1px rgba(60,30,20,.35)} #kat .tupf span.an::before{box-shadow:0 0 0 1.5px var(--pap),0 0 0 3px var(--tin)} #kat .tupf span:hover::before{transform:scale(1.35)}
#kat .kopfl{position:absolute;left:16px;top:8px;right:calc(50% + 16px);z-index:2;font:italic 700 20px Georgia,serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis} #kat .kopfl small{font:600 11.5px "Nunito","Segoe UI",sans-serif;color:var(--zart);margin-left:9px}
#kat .kopfr{position:absolute;right:10px;top:7px;left:calc(50% + 18px);z-index:2;display:flex;gap:7px;justify-content:flex-end;align-items:center}
#katsuch{flex:1;max-width:260px;min-width:60px;height:27px;box-sizing:border-box;border:0;border-bottom:2px solid var(--zart);background:rgba(255,255,255,.5);padding:0 9px;border-radius:6px 6px 0 0;font:700 13px "Nunito","Segoe UI",sans-serif;color:var(--tin);user-select:text;-webkit-user-select:text} #katsuch::placeholder{color:var(--zart)}
#kat .kopfr .x{width:27px;height:27px;text-align:center;line-height:27px;font-weight:800;border-radius:7px;background:var(--pap2)} #kat .kopfr .x:hover{background:#e0cda8}
#kat .fuss{position:absolute;bottom:3px;z-index:2;font:italic 12px Georgia,serif;color:var(--zart);height:20px;line-height:20px;padding:0 10px!important;border-radius:6px} #kat .fuss:hover{background:var(--pap2);color:var(--tin)} #kat .fuss.l{left:8px} #kat .fuss.r{right:8px} #kat .fuss[disabled]{opacity:.35;pointer-events:none}
#kat .leer{grid-column:1/-1;grid-row:1/-1;align-self:center;text-align:center;font:italic 15px Georgia,serif;color:var(--zart)}
#kat .blatt{position:absolute;top:0;width:50%;height:100%;z-index:1;transform-style:preserve-3d} #kat .blatt .seite{position:absolute;inset:0;width:100%;backface-visibility:hidden;-webkit-backface-visibility:hidden} #kat .blatt .hint{transform:rotateY(180deg)}
#tonne{position:fixed;right:calc(20px + env(safe-area-inset-right));bottom:calc(18px + env(safe-area-inset-bottom));width:86px;height:98px;z-index:5;pointer-events:none;transition:transform .26s cubic-bezier(.3,1.5,.5,1),opacity .18s} #tonne.zu{transform:translateY(130%);opacity:0}
#tonne::before{content:"";position:absolute;left:14px;top:32px;width:58px;height:62px;box-sizing:border-box;border:4px solid #241a3a;border-radius:3px 3px 9px 9px;background:repeating-linear-gradient(90deg,#8f86b4 0 8px,#756b9c 8px 13px)}
#tonne::after{content:"";position:absolute;left:7px;top:19px;width:72px;height:15px;box-sizing:border-box;border:4px solid #241a3a;border-radius:7px;background:#a9a0cf;transform-origin:92% 90%;transition:transform .16s cubic-bezier(.3,1.7,.5,1)}
body.burg #tonne::before{background:repeating-linear-gradient(90deg,#a87444 0 9px,#8a5a32 9px 13px);border-color:#2c1a0e} body.burg #tonne::after{background:#c08a54;border-color:#2c1a0e}
#tonne.auf{transform:scale(1.14)} #tonne.auf::after{transform:rotate(32deg) translateY(-7px)} #tonne.happ{animation:happ .3s} @keyframes happ{35%{transform:scale(1.2,.84)}70%{transform:scale(.95,1.1)}}
#tlhead{white-space:nowrap}
#bKat{font-size:15px;padding:3px 9px;margin-right:4px;align-self:center} #bKat.neu{animation:katneu 1.1s ease-in-out 5} @keyframes katneu{50%{transform:scale(1.22) rotate(-8deg)}}
body.menu #kat,body.slide #kat,body.noui #kat,body.tut #kat,body.tut #tonne,body.menu #tonne{display:none!important} body.katauf #tip,body.katauf #help{visibility:hidden} body.katauf #hand{display:none}
@media (max-width:1000px){#kat .rub{margin:0 52px;padding:0 6px}#kat .regl,#kat .regr{width:52px}#kat .regl button,#kat .regr button{width:46px;font-size:0;justify-content:center}#kat .regl button::before,#kat .regr button::before{content:attr(data-k);font-size:14px}#kat .regl button:hover,#kat .regr button:hover,#kat .regl button.schloss,#kat .regr button.schloss{width:46px}#kat .regl button.an,#kat .regr button.an{width:52px}#kat .regl button.hier::after,#kat .regr button.hier::after{margin-left:4px}}
@media (prefers-reduced-motion:reduce){#kat,#tonne,#kat .kart canvas{transition:none}#bKat.neu{animation:none}}`;
document.head.appendChild(css);

/* ---------- Heft ---------- */
const el=document.createElement('div'); el.id='kat'; el.className='zu'; el.hidden=true;
el.innerHTML='<div class="rub"></div><div class="mitte"><div class="regl"></div><div class="heft"><div class="kopfl"></div><div class="kopfr"><input id="katsuch" type="text" placeholder="Suchen …" autocomplete="off" spellcheck="false" aria-label="Katalog durchsuchen"><button class="x" title="Schließen (K)" aria-label="Katalog schließen">✕</button></div><button class="fuss l" title="Zurückblättern"></button><button class="fuss r" title="Weiterblättern"></button></div><div class="regr"></div></div>';
document.body.appendChild(el);
const q=s=>el.querySelector(s), heft=q('.heft'), such=q('#katsuch');
let offen=false, reg=-1, rub='', seite=0, sp=4, treffer=[], dreht=null;
const wahlV={};
let paar=0; let zuletzt=[]; try{ zuletzt=JSON.parse(localStorage.getItem('hsm-kat-zuletzt'))||[]; }catch(e){}
const proSeite=()=>sp*2, seiten=()=>Math.max(1,Math.ceil(treffer.length/(proSeite()*2)));
const erlaubt=()=>liste().filter(e=>geschafft(kapVon(e.n)));
function filtern(){
  const s=norm(such.value.trim()); let L=erlaubt();
  if(s){ const w=s.split(/\s+/); L=L.filter(e=>w.every(x=>e.s.includes(x)||norm(rubrik(e.c)).startsWith(x))); L.sort((a,b)=>(b.s.startsWith(s)?1:0)-(a.s.startsWith(s)?1:0)); }
  else if(rub==='zuletzt') L=zuletzt.map(t=>L.find(e=>e.t===t)).filter(Boolean);
  else L=L.filter(e=>e.n===reg);
  treffer=rub&&rub!=='zuletzt'?L.filter(e=>e.c===rub):L; return L;
}
function karte(e){
  const b=document.createElement('button'); b.className='kart'; b.dataset.t=e.t; b.title=e.name+(ITEMDEF[e.t].mobel?' (Möbel)':ITEMDEF[e.t].wall?' (für die Wand)':'')+' – ziehen oder anklicken';
  const V=sicht(e.t), v0=wahlV[e.t]===undefined?V[0]||0:wahlV[e.t], c=document.createElement('canvas'); c.width=c.height=160;
  const mal=v=>{ const i=bild(e.t,v), g=c.getContext('2d'); g.clearRect(0,0,160,160); if(i) g.drawImage(i,0,0); }; if(bilder.has(e.t+':'+v0)) mal(v0); else reihen(()=>{ if(c.isConnected) mal(v0); });
  const nr=document.createElement('i'); nr.textContent=(platzIn(e.n)+1)+'.'+String(e.nr).padStart(2,'0'); const n=document.createElement('b'); n.textContent=e.name; b.append(c,nr,n);
  const punkte=()=>{ const tu=tupfer(e.t); if(!tu.length) return; const d=document.createElement('div'); d.className='tupf';
    tu.slice(0,5).forEach(x=>{ const s=document.createElement('span'); s.style.setProperty('--c',x.f); if(x.v===v0) s.className='an'; s.title='Diese Farbe'; s.addEventListener('pointerdown',ev=>{ ev.stopPropagation(); ev.preventDefault(); wahlV[e.t]=x.v; mal(x.v); d.querySelectorAll('span').forEach(y=>y.classList.toggle('an',y===s)); audioInit(); tone('triangle',900,1050,0.05,0.07); }); d.appendChild(s); }); b.appendChild(d); }; if(tupf[e.t]) punkte(); else reihen(()=>{ if(b.isConnected) punkte(); });
  b.addEventListener('pointerdown',ev=>nehmen(e,ev)); b.addEventListener('keydown',ev=>{ if(ev.key==='Enter'&&!ev.repeat){ ev.stopPropagation(); inDieHand(e); } }); return b;
}
function seiteBauen(nr,rechts){
  const s=document.createElement('div'); s.className='seite'+(rechts?' r':''); const g=document.createElement('div'); g.className='gitter'; g.style.setProperty('--sp',sp); s.appendChild(g);
  const a=(nr*2+(rechts?1:0))*proSeite(); for(const e of treffer.slice(a,a+proSeite())) g.appendChild(karte(e));
  if(!treffer.length&&!rechts){ const l=document.createElement('div'); l.className='leer'; l.textContent=such.value?'Dazu steht nichts im Katalog.':'Hier ist noch nichts.'; g.appendChild(l); }
  return s;
}
function register(box,k){
  box.innerHTML=''; if(!KAPITEL[k]) return; const da=geschafft(k);
  for(const [i,n] of KAPITEL[k].raeume.entries()){ const b=document.createElement('button'); b.style.setProperty('--f',farb(n)); b.dataset.k=da?i+1:'🔒';
    if(!da){ b.className='schloss'; b.textContent='🔒'; b.title='Erst '+KAPITEL[k].name+' fertig einräumen'; b.onclick=()=>sfx.nope(); }
    else { b.textContent=raumName(n); b.title=raumName(n)+(n===levelIdx?' (hier bist du)':''); b.className=(n===reg&&!such.value&&rub!=='zuletzt'?'an':'')+(n===levelIdx?' hier':''); b.onclick=()=>{ const vor=n>reg; reg=n; if(rub==='zuletzt') rub=''; such.value=''; seite=0; zeigen(vor?1:-1); }; }
    box.appendChild(b); }
}
function zeigen(richt){
  if(dreht) dreht(); spaeter.length=0; spaeterVor.length=0;
  const basis=filtern(); if(rub&&rub!=='zuletzt'&&!treffer.length&&basis.length){ rub=''; filtern(); }
  seite=clamp(seite,0,seiten()-1); el.style.setProperty('--reg',such.value||rub==='zuletzt'?'#8b7464':farb(reg));
  // links und rechts je ein Kapitel; ab dem dritten blättert ein Knopf zum nächsten Paar
  register(q('.regl'),paar*2); register(q('.regr'),paar*2+1);
  if(KAPITEL.length>2){ const b=document.createElement('button'), P=Math.ceil(KAPITEL.length/2); b.className='mehr'; b.dataset.k='⏳'; b.style.setProperty('--f','#6b5a7a'); b.textContent='⏳ Andere Zeit'; b.title='Andere Kapitel zeigen'; b.onclick=()=>{ paar=(paar+1)%P; audioInit(); sfx.pop(); zeigen(0); }; q('.regl').appendChild(b); }
  const R_=q('.rub'), C=[...new Set((rub==='zuletzt'?[]:basis).map(e=>e.c))]; R_.innerHTML='';
  const kn=(t,k)=>{ const b=document.createElement('button'); b.textContent=t; if(k===rub) b.className='an'; b.onclick=()=>{ rub=k; if(k==='zuletzt') such.value=''; seite=0; zeigen(1); }; R_.appendChild(b); };
  kn('Alles',''); for(const c of C) kn(rubrik(c),c); if(zuletzt.length) kn('Zuletzt','zuletzt');
  const kopf=q('.kopfl'); kopf.textContent=such.value?'Gefunden':rub==='zuletzt'?'Zuletzt benutzt':raumName(reg); const sm=document.createElement('small'); sm.textContent=treffer.length+(treffer.length===1?' Stück':' Stücke'); kopf.appendChild(sm);
  const N=seiten(), l=q('.fuss.l'), r=q('.fuss.r'); l.textContent=seite?'◀ Seite '+(seite*2+1):'Seite '+(seite*2+1); r.textContent=seite<N-1?'Seite '+(seite*2+2)+' ▶':'Seite '+(seite*2+2); l.disabled=!seite; r.disabled=seite>=N-1;
  const alt=[...heft.querySelectorAll(':scope>.seite')], neuL=seiteBauen(seite,false), neuR=seiteBauen(seite,true), rein=(a,b)=>{ heft.prepend(a,b); };
  const P=proSeite()*2; for(const e of treffer.slice((seite+1)*P,(seite+2)*P)) spaeterVor.push(e);
  if(richt){ noise(0.16,0.2,'bandpass',2300,0,0.05); noise(0.09,0.13,'bandpass',1100,0.12); }
  if(!richt||ruhe.matches||alt.length<2){ alt.forEach(a=>a.remove()); rein(neuL,neuR); return; }
  // Blatt wenden: vorn die alte, hinten die neue Seite
  const b=document.createElement('div'); b.className='blatt'; const v=richt>0, vorn=v?alt[1]:alt[0], hint=v?seiteBauen(seite,false):seiteBauen(seite,true);
  b.style.cssText=v?'left:50%;transform-origin:0 50%':'left:0;transform-origin:100% 50%';
  if(v) rein(alt[0],neuR); else rein(neuL,alt[1]); const hintDiv=hint; hintDiv.classList.add('hint'); b.append(vorn,hintDiv); heft.appendChild(b);
  const an=b.animate([{transform:'rotateY(0)'},{transform:'rotateY('+(v?-180:180)+'deg)'}],{duration:330,easing:'cubic-bezier(.45,.05,.4,1)'});
  dreht=()=>{ dreht=null; an.onfinish=null; an.cancel(); b.remove(); heft.querySelectorAll(':scope>.seite').forEach(a=>a.remove()); rein(neuL,neuR); }; an.onfinish=()=>dreht&&dreht();
}
function blaettern(d){ const z=clamp(seite+d,0,seiten()-1); if(z===seite) return; seite=z; zeigen(d); }
function masse(){ const w=(heft.clientWidth||900)/2-28, n=clamp(Math.floor((w+6)/96),2,6); if(n!==sp){ seite=Math.floor(seite*sp/n); sp=n; return true; } return false; }
function auf(){
  if(imTut()||!frei().length||HSM_NAH.focus){ sfx.nope(); return; }
  if(window.HSM_LICHT) HSM_LICHT.wahlZu(); offen=true; if(reg<0||!geschafft(kapVon(reg))) reg=geschafft(kapVon(levelIdx))?levelIdx:KAPITEL[frei()[0]].raeume[0]; paar=kapVon(reg)>>1;
  el.hidden=false; masse(); zeigen(0); void el.offsetWidth; el.classList.remove('zu'); document.body.classList.add('katauf'); knopf();
  noise(0.2,0.18,'bandpass',1500,0,0.08); [392,523,659].forEach((f,i)=>tone('sine',f,null,0.4,0.05,0.05+i*0.05));
}
function zu(ton){ if(!offen) return; offen=false; such.blur(); el.classList.add('zu'); document.body.classList.remove('katauf'); setTimeout(()=>{ if(!offen) el.hidden=true; },340); if(ton){ noise(0.1,0.24,'lowpass',420,0); tone('sine',150,95,0.12,0.16); } }
q('.x').onclick=()=>zu(true); q('.fuss.l').onclick=()=>blaettern(-1); q('.fuss.r').onclick=()=>blaettern(1);
such.addEventListener('input',()=>{ seite=0; if(rub) rub=''; zeigen(0); });
such.addEventListener('keydown',e=>{ if(e.key==='Enter'&&treffer[0]){ e.preventDefault(); inDieHand(treffer[0]); } });
let rad=0; heft.addEventListener('wheel',e=>{ e.preventDefault(); const t=performance.now(); if(t-rad<170) return; rad=t; blaettern(e.deltaY>0||e.deltaX>0?1:-1); },{passive:false});
addEventListener('resize',()=>{ if(offen&&masse()) zeigen(0); });

/* ---------- Etwas herausnehmen ---------- */
let ausHeft=null; const maus={x:innerWidth/2,y:innerHeight/2};
const anzahl=()=>items.reduce((n,i)=>n+(i.kat?1:0),0)+KIT.placed.reduce((n,r)=>n+(r.g?1:0),0);
function hol(t,v){
  if(dragging||petDrag) return null; if(anzahl()>=MAX){ sfx.nope(); toast('Mehr passt wirklich nicht in diesen Raum.'); return null; }
  const it=createItem(t+':'+v); it.kat=1; it.fromBox=true; it.yaw=0; it.group.rotation.y=0; it.group.position.set(TARGET.x,1.5,TARGET.z); startDrag(it);
  zuletzt=[t,...zuletzt.filter(x=>x!==t)].slice(0,40); try{ localStorage.setItem('hsm-kat-zuletzt',JSON.stringify(zuletzt)); }catch(e){}
  return it;
}
const toast=t=>{ const d=document.createElement('div'); d.className='panel toast'; d.textContent=t; document.body.appendChild(d); setTimeout(()=>d.remove(),2600); };
function nehmen(e,ev){
  if(ev.button!==0) return; ev.preventDefault(); audioInit(); try{ ev.target.releasePointerCapture(ev.pointerId); }catch(_){ }
  setNdc(ev); if(!hol(e.t,wahlV[e.t]===undefined?sicht(e.t)[0]||0:wahlV[e.t])) return; such.blur(); ausHeft={y:el.getBoundingClientRect().top}; el.classList.add('zu'); noise(0.07,0.14,'bandpass',2600,0);
}
function inDieHand(e){ setNdc({clientX:maus.x,clientY:Math.min(maus.y,innerHeight*0.45)}); if(!hol(e.t,wahlV[e.t]===undefined?sicht(e.t)[0]||0:wahlV[e.t])) return; such.blur(); dragging.sticky=true; ausHeft={y:1e9}; el.classList.add('zu'); }
addEventListener('pointermove',e=>{ maus.x=e.clientX; maus.y=e.clientY; if(ausHeft&&dragging&&e.target!==canvas) setNdc(e); },true);
addEventListener('pointerdown',e=>{ maus.x=e.clientX; maus.y=e.clientY; if(e.target===canvas&&document.activeElement===such) such.blur(); },true);
addEventListener('pointerup',e=>{
  maus.x=e.clientX; maus.y=e.clientY; if(!ausHeft||!dragging) return;
  if(!dragging.sticky&&!ueberTonne()&&(e.clientY>ausHeft.y||performance.now()-dragging.t0<300)){ dragging.sticky=true; e.stopImmediatePropagation(); }
},true);
// F wechselt die Variante auch bei Dingen in der Hand
function variante(it){
  const L=sicht(it.type); if(L.length<2) return; it.v=L[(L.indexOf(it.v)+1)%L.length]; const g=it.group, x=variantOf(it.type,it.v);
  for(let i=g.children.length-1;i>=0;i--) g.remove(g.children[i]); buildItem(g,it.type,it.v,it.stand||undefined); if(!it.hung){ it.r=x.r||it.def.r; it.h=x.h||it.def.h; }
  wahlV[it.type]=it.v; sfx.pop(); puff(g.position.x,g.position.y+it.h*0.5,g.position.z,0.5);
}

/* ---------- Mülleimer ---------- */
const tonne=document.createElement('div'); tonne.id='tonne'; tonne.className='zu'; document.body.appendChild(tonne);
const loeschbar=it=>!!it&&!imTut()&&!it.def.rueckzug&&!it.def.lichtkiste&&(!!it.kat||!!it.def.licht||frei().length>0);
const ueberTonne=()=>!!dragging&&!petDrag&&loeschbar(dragging.item)&&maus.x>innerWidth-128&&maus.y>innerHeight-138;
const truemmer=[], wuerfel=new T.BoxGeometry(1,1,1);
function zerbroeseln(g,h){
  const f=[]; g.traverse(o=>{ if(o.isMesh&&o.material!==OUT_MAT&&o.material.color) f.push(o.material.color.getHex()); }); if(!f.length) f.push(0xffffff);
  const b=new T.Box3().setFromObject(g), d=b.getSize(new V3()), n=clamp(Math.round(16+d.length()*9),18,46), mats={};
  for(let i=0;i<n;i++){ const c=pick(f), m=new T.Mesh(wuerfel,mats[c]=mats[c]||new T.MeshStandardMaterial({color:c,roughness:0.8})), s=rnd(0.07,0.12)+d.length()*0.025; m.scale.setScalar(s); m.castShadow=true;
    m.position.set(rnd(b.min.x,b.max.x),rnd(b.min.y,b.max.y),rnd(b.min.z,b.max.z)); scene.add(m); const a=rnd(0,Math.PI*2), k=rnd(0.8,3); truemmer.push({m,s,v:new V3(Math.cos(a)*k,rnd(1.8,4.6),Math.sin(a)*k),w:rnd(-9,9),t:rnd(0.75,1.25)}); }
}
function truemmerWeiter(dt){
  for(let i=truemmer.length-1;i>=0;i--){ const p=truemmer[i], m=p.m; p.t-=dt; p.v.y-=13*dt; m.position.addScaledVector(p.v,dt); m.rotation.x+=p.w*dt; m.rotation.y+=p.w*0.7*dt;
    if(m.position.y<p.s/2+0.02&&p.v.y<0){ m.position.y=p.s/2+0.02; p.v.y*=-0.42; p.v.x*=0.6; p.v.z*=0.6; p.w*=0.5; }
    if(p.t<0.3) m.scale.setScalar(Math.max(0.001,p.s*p.t/0.3)); if(p.t<=0){ scene.remove(m); truemmer.splice(i,1); } }
}
function knirsch(gross){ const k=gross?1.35:1; noise(0.1*k,0.4,'lowpass',900/k,0); [0,0.05,0.09,0.15,0.2].forEach((d,i)=>{ noise(0.035,0.24-i*0.035,'bandpass',rnd(900,2600)/k,d); }); [420,310,230,170].forEach((f,i)=>tone('triangle',f/k,f*0.8/k,0.09,0.15-i*0.02,i*0.05)); tone('sine',120/k,55,0.22,0.24,0.02); }
const rueck=[];   // gelöschte Dinge und dazwischen abgelegte ('p'), damit Strg+Z in der richtigen Reihenfolge zurückgeht
function loeschen(){
  const it=dragging&&dragging.item; if(!it) return; if(!loeschbar(it)){ sfx.nope(); if(it.def.rueckzug) popupAt(it.group.position.clone(),'Das gehört deinem Tier','info'); return; }
  const g=it.group, mit=it.ride?it.ride.list.map(x=>x.it):[], n=!it.kat&&!it.def.licht;
  if(!it.def.licht) rueck.push({t:it.type,v:it.v,kat:it.kat,cat:it.cat,box:it.fromBox&&!it.home,prev:it.prev&&Object.assign({},it.prev),yaw:it.yaw,turn:it.turn,home:it.home&&{x:it.home.x,z:it.home.z,face:it.home.face},mobel:!!it.def.mobel});
  dragging=null; hover=null; marker.visible=false; wallMark.visible=false; overBox=null; it.ride=null; it.load=null; it.stackH=0;
  g.visible=true; g.updateMatrixWorld(true); zerbroeseln(g); knirsch(it.def.mobel); puff(g.position.x,g.position.y+0.4,g.position.z,it.def.mobel?1.5:0.9);
  if(it.def.licht){ returnToBox(it); } else { const i=items.indexOf(it); if(i>=0) items.splice(i,1); scene.remove(g); }
  if(n){ weg[it.type]=(weg[it.type]||0)+1; total=Math.max(0,total-1); }
  for(const r of mit){ r.prev=null; r.state='held'; dropOnFloorNear(r,r.group.position.x,r.group.position.z); }   // was darauf lag, purzelt auf den Boden
  tonne.classList.remove('happ'); void tonne.offsetWidth; tonne.classList.add('happ'); saveGame();
}
function wiederholen(){   // zuletzt Gelöschtes zurückholen
  const u=rueck.pop(), n=!u.kat; if(n){ if(weg[u.t]>1) weg[u.t]--; else delete weg[u.t]; total++; }
  const kiste=()=>{ if(!n) return; queue.push(u.t+':'+u.v+(u.cat?':'+u.cat:'')); if(!boxes.length){ const p=boxSpot(); addBox(p.x,p.z,u.mobel?'moebel':'kram'); } };
  if(u.mobel){ if(u.home&&!KIT.canPlace(u.t,u.home.x,u.home.z,u.home.face)){ const r=KIT.commit(u.t,u.v,u.home.x,u.home.z,u.home.face); if(u.kat) r.g=1; } else kiste(); }
  else if(u.box||!u.prev) kiste();
  else { const it=createItem(u.t+':'+u.v), p=u.prev, s=p.sup; if(u.kat) it.kat=1; it.cat=u.cat; it.state='held'; it.prev=p; it.group.position.set(p.x,p.y+1.2,p.z);
    if(!s||(s.kind==='surf'?s.surf.furn&&!surfs.includes(s.surf):!items.includes(s.item))) it.prev=null;
    returnToPrev(it); if(it.prev){ it.yaw=u.yaw; it.turn=u.turn; it.group.rotation.set(0,it.yaw,0); } puff(p.x,p.y+0.4,p.z,0.8); }
  [330,440,587].forEach((f,i)=>tone('triangle',f,null,0.12,0.1,i*0.05)); saveGame();
}
const alsNaechstes=()=>{ if(!rueck.length) return false; if(rueck[rueck.length-1]==='p'){ rueck.pop(); return false; } wiederholen(); return true; };
addEventListener('keydown',e=>{
  if(document.body.classList.contains('menu')) return;
  if((e.ctrlKey||e.metaKey)&&e.code==='KeyZ'&&!e.repeat&&!dragging&&alsNaechstes()){ e.preventDefault(); e.stopImmediatePropagation(); return; }
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  if((e.key==='Delete'||e.key==='Backspace')&&dragging&&!petDrag){ e.preventDefault(); e.stopImmediatePropagation(); if(!e.repeat) loeschen(); return; }
  if(e.code==='KeyF'&&dragging&&dragging.item.kat&&!dragging.item.def.mobel&&dragging.item.type!=='buch'){ e.stopImmediatePropagation(); if(!e.repeat) variante(dragging.item); return; }
  if(e.code==='KeyK'&&!e.repeat&&!dragging&&!petDrag&&!imTut()&&frei().length){ e.preventDefault(); if(offen) zu(true); else auf(); }
},true);
{ const b=$('bUndo'), f=b&&b.onclick; if(f) b.onclick=()=>{ audioInit(); if(!dragging&&alsNaechstes()) return; f(); }; }

/* ---------- Einklinken ---------- */
const _updateHover=updateHover;
updateHover=function(dt){
  _updateHover(dt); truemmerWeiter(dt||0);
  const it=dragging&&!petDrag&&dragging.item, da=loeschbar(it), drauf=da&&ueberTonne(), tip=$('tip');
  tonne.classList.toggle('zu',!da); if(drauf!==tonne.classList.contains('auf')){ tonne.classList.toggle('auf',!!drauf); if(drauf) tone('triangle',380,620,0.08,0.12); }
  if(drauf){ hover=null; overBox=null; marker.visible=false; wallMark.visible=false; if(tip){ tip.hidden=false; tip.textContent='Loslassen: '+it.def.name+' löschen'; } }
  else if(it&&it.kat&&tip&&!it.def.mobel&&!window.HSM_PEN) tip.textContent='✋ '+it.def.name+(it.def.wall?'':' · R drehen')+(sicht(it.type).length>1?' · F andere Farbe':'')+' · Umschalt: gleich noch eins';
  if(ausHeft&&!dragging){ ausHeft=null; if(offen){ filtern(); el.hidden=false; el.classList.remove('zu'); } }
  if(offen&&(HSM_NAH.focus||document.body.classList.contains('lichtwahl'))) zu();
};
const _endDrag=endDrag;
endDrag=function(){
  if(!dragging) return _endDrag(); if(ueberTonne()){ loeschen(); return; }
  const it=dragging.item, neu=it.kat&&it.fromBox, t=it.type, n=KIT.placed.length; _endDrag();
  const da=it.def.mobel?KIT.placed.length>n:items.includes(it)&&isOn(it); if(da&&!it.def.mobel){ rueck.push('p'); if(rueck.length>40) rueck.shift(); }
  if(neu&&da&&(held.has('ShiftLeft')||held.has('ShiftRight'))){ const w=hol(t,it.v); if(w){ w.yaw=it.yaw; w.turn=it.turn; if(it.face) w.face=it.face; dragging.sticky=true; ausHeft={y:1e9}; } }
};
const _returnToBox=returnToBox;
returnToBox=function(it,msg){   // Katalog-Dinge verschwinden einfach wieder im Heft
  if(!it.kat) return _returnToBox(it,msg);
  const i=items.indexOf(it); if(i>=0) items.splice(i,1); scene.remove(it.group); puff(it.group.position.x,it.group.position.y+it.h*0.5,it.group.position.z,0.6); tone('sine',620,420,0.12,0.08);
};
const zahl=()=>items.reduce((n,i)=>n+(i.kat&&isOn(i)&&i.baseSurf?1:0),0);
const _extraDone=extraDone; extraDone=()=>_extraDone()-zahl()-KIT.placed.reduce((n,r)=>n+(r.g?1:0),0);
const _itemValue=itemValue; itemValue=it=>it.kat?0:_itemValue(it);
const _loadLevel=loadLevel;
loadLevel=function(n){ zu(); ausHeft=null; rueck.length=0; for(const p of truemmer) scene.remove(p.m); truemmer.length=0; _loadLevel(n); knopf();
  // Gesamtzahl geradeziehen (alte Fehler beim Schließen der Seite hatten sie verfälscht)
  if(loaded&&!imTut()){ if(n===9) ueberzaehlig(); const soll=queue.length+items.filter(i=>!i.kat&&!i.def.licht&&!i.def.lichtkiste).length+KIT.placed.filter(r=>!r.g).length; if(soll!==total){ total=soll; saveGame(); } }
};
function ueberzaehlig(){   // Zauberturm: früher kamen bei jedem Neuladen sechs fliegende Bücher dazu
  const B=items.filter(i=>i.type==='zauberbuch'&&!i.kat), q=queue.filter(k=>k.split(':')[0]==='zauberbuch').length, soll=6+LEVELS[9].items.filter(t=>t==='zauberbuch').length-(weg.zauberbuch||0); let zuviel=B.length+q-soll;
  for(const it of B.filter(i=>i.state==='flying')) if(zuviel-->0){ items.splice(items.indexOf(it),1); scene.remove(it.group); }
  for(let i=queue.length-1;i>=0&&zuviel>0;i--) if(queue[i].split(':')[0]==='zauberbuch'){ queue.splice(i,1); zuviel--; }
}
// Raum rückt über das Heft, solange es offen ist
let hoch=0, hz=0; const _setCam=setCam;
setCam=function(){
  const z=offen&&!document.body.classList.contains('menu')?Math.min(150,innerHeight*0.17):0; const j=performance.now(); hoch+=(z-hoch)*(1-Math.exp(-Math.min(0.12,(j-hz)/1000)*9)); hz=j; if(Math.abs(z-hoch)<0.5) hoch=z;
  if(hoch) camera.setViewOffset(innerWidth,innerHeight,0,hoch,innerWidth,innerHeight); else if(camera.view&&camera.view.enabled) camera.clearViewOffset();
  _setCam();
};
const _gate=window.HSM_KEYGATE;
window.HSM_KEYGATE=e=>{ if(e.key==='Escape'&&offen&&!dragging&&!document.body.classList.contains('menu')){ if(such.value){ such.value=''; seite=0; zeigen(0); } else zu(true); return true; } return _gate?_gate(e):false; };

/* ---------- Knopf und Nachricht ---------- */
const kb=document.createElement('button'); kb.id='bKat'; kb.innerHTML=HSM_PAPIER.icon('katalog'); kb.title='Katalog (K)'; kb.addEventListener('click',e=>{ e.stopPropagation(); audioInit(); kb.classList.remove('neu'); if(offen) zu(true); else auf(); }); $('tlhead').insertBefore(kb,$('bSave').nextSibling);
function knopf(){
  const f=frei(); kb.style.display=f.length&&!imTut()?'':'none'; const war=S.katGesehen||0;
  if(f.length>war&&!imTut()&&loaded){ S.katGesehen=f.length; persist(); LISTE=null; kb.classList.add('neu'); setTimeout(()=>{ toast(f.length>1?'Neue Seiten im Katalog: '+KAPITEL[f[f.length-1]].name:'Der Katalog ist da (Taste K)'); try{ sfx.chime(); }catch(e){} },1200); }
}
setInterval(()=>{ if(loaded&&!document.body.classList.contains('menu')) knopf(); },2500);
window.HSM_KATALOG={auf,zu,knopf,liste,hol,loeschen,frei,bild,tupfer,zeigen,get offen(){ return offen; },get weg(){ return weg; },get treffer(){ return treffer; },suche(s){ such.value=s; seite=0; zeigen(0); },raum(n){ reg=n; rub=''; such.value=''; seite=0; zeigen(0); }};
})();
