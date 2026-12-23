'use strict';
/* =========================================================
   Raumprüfung: misst, ob ein Raum so viel Liebe hat wie die Räume aus Kapitel 1 und 2.
   Aufruf aus dem Projektordner (braucht Node und Playwright):
     node werkzeuge/raumpruefung.js              alle Räume
     node werkzeuge/raumpruefung.js 11,12        nur diese Räume
     node werkzeuge/raumpruefung.js 11 --bilder ordner   dazu Bilder: leer, voll, Nacht
   ✗ = muss behoben werden, ! = weicht vom Zielbereich ab, bitte ansehen und begründen.
   Die Zielwerte stehen in ZIEL und erklären sich in KAPITEL.md.
   ========================================================= */
const http=require('http'), fs=require('fs'), path=require('path');
const {chromium}=require('playwright');
const WURZEL=path.join(__dirname,'..'), arg=process.argv.slice(2), bi=arg.indexOf('--bilder');
const ordner=bi>=0?path.resolve(arg[bi+1]||'bilder'):null, nur=arg[0]&&/^\d/.test(arg[0])?arg[0].split(',').map(Number):null;

const ZIEL={   // [von, bis] aus den zehn vorhandenen Räumen
  flaeche:[145,320], dinge:[76,145], arten:[44,65], moebel:[10,33], fest:[2,9], teileDing:[4.5,99], teileMoebel:[8.5,99],
  varianten:[33,100], boden:[17,60], flaechen:[33,100], klick:[3,99]
};
const NAME={flaeche:'Bodenfläche',dinge:'Gegenstände',arten:'Arten',moebel:'Möbel zum Aufstellen',fest:'feste Möbel',teileDing:'Bauteile je Gegenstand',teileMoebel:'Bauteile je Möbel',
  varianten:'Arten mit Varianten %',boden:'Boden zugestellt %',flaechen:'Ablageflächen belegt %',klick:'Dinge zum Anklicken'};

const MIME={'.html':'text/html','.js':'text/javascript','.mp3':'audio/mpeg','.png':'image/png'};
const server=http.createServer((q,r)=>{ const f=path.join(WURZEL,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));
  if(!f.startsWith(WURZEL)||!fs.existsSync(f)){ r.writeHead(404); return r.end(); } r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(r); });

/* läuft im Spiel */
async function messen(n){
  const warte=ms=>new Promise(r=>setTimeout(r,ms)), rund=(x,k=0)=>+x.toFixed(k), F=[], W=[], M={};
  const D=KIT.ROOMS[n], lv=LEVELS[n], anders=alleRaeume().find(q=>q!==n);
  const its=lv.items, ding=its.filter(k=>!KIT.MOBEL[k]), mob=its.filter(k=>KIT.MOBEL[k]);
  const muss=(ok,t)=>{ if(!ok) F.push(t); };
  // --- Vollständigkeit: hat der Raum alles, was die anderen haben? ---
  muss(D.build&&D.update&&D.tap,'register() braucht build, update und tap'); if(!D.light) W.push('kein eigenes Raumlicht (light)');
  muss((D.layouts||[]).length>=2,'mindestens 2 Anordnungen der festen Möbel (layouts)');
  muss((D.palette||[]).length>=4,'Farbpalette mit mindestens 4 Farben (farben.js)');
  muss(((HSM_THEMEN.THEMEN[n])||[]).length>=4,'4 Raum-Themen (themen.js)');
  muss(HSM_TUEREN.DOORS[n],'Tür (tueren.js)');
  muss(HSM_LICHTMODELLE.filter(m=>m.lv===n).length>=7,'7 eigene Lichter (lichtmodelle.js)');
  muss(ITEMDEF['lk_'+n],'eigene Lichter-Kiste (HSM_LICHTKISTE)');
  const rz=HSM_RUECKZUG[n]; muss(rz&&ITEMDEF[rz]&&HSM_RUECKZUG_SPOT[rz],'Rückzugsort mit Liegeplatz (rueckzug.js)');
  muss(STICKERS.some(s=>s[0]==='done'+n),'Sticker done'+n); muss(lv.hint,'Hinweistext'); muss(lv.actor,'Tier');
  // --- Nichts wiederholt sich ---
  const andere=alleRaeume().filter(q=>q!==n), eigen=new Set(its);
  for(const q of andere){ const dop=[...new Set(LEVELS[q].items)].filter(k=>eigen.has(k)); if(dop.length) F.push('kommt auch in '+LEVELS[q].title+' vor: '+dop.join(', '));
    if(LEVELS[q].actor===lv.actor) F.push('gleiches Tier wie '+LEVELS[q].title); if(HSM_RUECKZUG[q]===rz) F.push('gleicher Rückzugsort wie '+LEVELS[q].title);
    const nq=new Set(LEVELS[q].items.map(k=>ITEMDEF[k].name)), dn=[...new Set(its.map(k=>ITEMDEF[k].name))].filter(x=>nq.has(x)); if(dn.length&&!dop.length) W.push('gleicher Name in '+LEVELS[q].title+': '+dn.join(', ')); }
  // --- Detailgrad ---
  const teile=k=>{ const g=new THREE.Group(); buildItem(g,k,0); let c=0; g.traverse(o=>{ if(o.isMesh&&o.material!==OUT_MAT) c++; }); return c; };
  const T1=[...new Set(ding)].map(k=>[teile(k),k]), T2=[...new Set(mob)].map(k=>[teile(k),k]), schnitt=a=>a.reduce((s,q)=>s+q[0],0)/Math.max(1,a.length);
  M.teileDing=rund(schnitt(T1),1); M.teileMoebel=rund(schnitt(T2),1); M.dinge=ding.length; M.arten=T1.length; M.moebel=mob.length;
  M.varianten=rund(100*T1.filter(([,k])=>(VARIANTS[k]||[]).filter(v=>!v.hide).length>1).length/Math.max(1,T1.length));
  const karg=T1.filter(q=>q[0]<2).map(q=>ITEMDEF[q[1]].name); if(karg.length) W.push('nur ein Bauteil: '+karg.join(', '));
  // --- Jede Anordnung: aufstellen, einräumen, neu laden ---
  const stand=()=>JSON.stringify([items.filter(i=>!i.def.rueckzug&&i.state==='placed').map(i=>[i.type,rund(i.x,2),rund(i.y,2),rund(i.z,2)]).sort(),KIT.placed.map(r=>[r.k,rund(r.x,2),rund(r.z,2)]).sort()]);
  M.boden=[]; M.flaechen=[]; const L=(D.layouts||[1]).length;
  for(let l=0;l<L;l++){
    const wo='Anordnung '+(l+1)+': '; loadLevel(anders); delete S.levels[n]; (S.layoutNext=S.layoutNext||{})[n]=l; loadLevel(n); await warte(30);
    if(l===0){
      const E=ROOM.edges||[], P=ROOM.poly||[]; let A=0; if(P.length) P.forEach((q,i)=>{ const w=P[(i+1)%P.length]; A+=q[0]*w[1]-w[0]*q[1]; }); else A=2*(ROOM.x1-ROOM.x0)*(ROOM.z1-ROOM.z0);
      M.flaeche=rund(Math.abs(A/2)); M.ecken=P.length||'eigen'; M.fest=furns.filter(f=>!f.mobel).length;
      const t=new Set(); world.traverse(o=>{ if(o.userData.tap) t.add(o.userData.tap); }); M.klick=t.size; M.klickListe=[...t].join(' ');
    }
    const fest=new Set(furns); HSM_ADMIN_TOOLS.alles();
    const rest=queue.filter(k=>k.startsWith('m_')), rd=queue.filter(k=>!k.startsWith('m_'));
    if(rest.length) F.push(wo+'kein Platz für Möbel '+rest.join(', ')); if(rd.length) F.push(wo+'kein Platz für '+rd.length+' Dinge: '+[...new Set(rd.map(k=>k.split(':')[0]))].join(', '));
    // Boden: Anteil der Rasterpunkte unter Möbeln
    let b=0,g=0; for(let x=ROOM.x0+0.12;x<ROOM.x1;x+=0.25) for(let z=ROOM.z0+0.12;z<ROOM.z1;z+=0.25){ if(ROOM.edges&&!KIT.inPoly(x,z,0)) continue; g++; if(furns.some(f=>f.rect&&!f.hang&&f.g.visible&&rectDist(f.rect,x,z)<1e-6)) b++; }
    M.boden.push(rund(100*b/g));
    let af=0,ab=0; for(const s of surfs){ if(s.kind!=='furn'||s.rail||s.hw===undefined) continue; af+=4*s.hw*s.hd; for(const i of items) if(isOn(i)&&i.baseSurf===s&&!i.parent){ const e=dimsOf(i); ab+=4*(e.hx||i.r)*(e.hz||i.r); } }
    M.flaechen.push(rund(100*ab/af));
    // Speichern: alles muss danach am selben Platz stehen
    saveGame(); const vor=stand(); loadLevel(anders); loadLevel(n); await warte(30); if(stand()!==vor) F.push(wo+'nach dem Neuladen steht nicht alles am selben Platz');
    if(KIT.placed.some(r=>!furns.includes(r.furn))) F.push(wo+'Möbel ohne Bauwerk');
  }
  return {titel:KAPITEL[kapVon(n)].vorsatz+lv.title.replace(/^\d+ · /,''),M,F,W};
}

(async()=>{
  await new Promise(r=>server.listen(0,r)); const url='http://localhost:'+server.address().port+'/index.html';
  const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined}), seite=async()=>{ const p=await b.newPage({viewport:{width:1280,height:800}}), e=[]; p.on('pageerror',x=>e.push(x.message)); p.on('console',m=>{ if(m.type()==='error'&&!/404|ERR_/.test(m.text())) e.push(m.text()); });
    await p.addInitScript(()=>{ try{ localStorage.setItem('hsm-vorschau-4','1'); }catch(e){} }); await p.goto(url); await p.waitForFunction(()=>typeof loaded!=='undefined'&&loaded&&window.HSM_MENU,{timeout:30000}); await p.evaluate(()=>HSM_MENU.close()); return {p,e}; };
  const s0=await seite(), alle=nur||await s0.p.evaluate(()=>alleRaeume()); await s0.p.close(); if(ordner) fs.mkdirSync(ordner,{recursive:true});
  const out={}, offen=alle.slice(); let schlecht=0;
  await Promise.all(Array.from({length:Math.min(4,alle.length)},async()=>{ while(offen.length){ const n=offen.shift(), {p,e}=await seite();
    try{ out[n]=await p.evaluate(messen,n); if(e.length) out[n].F.push('Fehler in der Konsole: '+[...new Set(e)].slice(0,3).join(' | '));
      if(ordner) for(const [art,vor] of [['voll',()=>{}],['nacht',()=>{ S.night=true; applyNight(); }],['leer',()=>{ S.night=false; const n=levelIdx, a=alleRaeume().find(q=>q!==n); loadLevel(a); delete S.levels[n]; loadLevel(n); }]]){ await p.evaluate(vor); await p.waitForTimeout(900); await p.screenshot({path:path.join(ordner,n+'_'+art+'.png')}); }
    }catch(x){ out[n]={titel:'Raum '+n,M:{},F:['Prüfung abgebrochen: '+x.message.split('\n')[0]],W:[]}; } await p.close(); } }));
  for(const n of alle){ const {titel,M,F,W}=out[n];
    for(const k in ZIEL){ if(M[k]===undefined) continue; const w=[].concat(M[k]), [a,z]=ZIEL[k]; if(w.some(x=>x<a||x>z)) W.push(NAME[k]+' '+w.join('/')+', üblich sind '+a+(z===99||z===100?' oder mehr':' bis '+z)); }
    schlecht+=F.length; console.log('\n'+(F.length?'✗':W.length?'!':'✓')+' '+n+' '+titel+'  ·  '+Object.keys(NAME).filter(k=>M[k]!==undefined).map(k=>NAME[k]+' '+[].concat(M[k]).join('/')).join(' · '));
    F.forEach(t=>console.log('   ✗ '+t)); W.forEach(t=>console.log('   ! '+t)); }
  console.log('\n'+(schlecht?schlecht+' Punkte müssen behoben werden':'Alles Nötige ist da')); await b.close(); server.close(); process.exit(schlecht?1:0);
})();
