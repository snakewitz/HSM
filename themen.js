'use strict';
/* =========================================================
   Raum-Themen (🎨 / Taste C)
   Ein Thema färbt alles, was zum Raum gehört: Wände, Fenster- und
   Türrahmen, Boden, Leisten, Balken, Säulen, Vorhänge, Lampen und Deko.
   Möbel (feste wie aufgestellte), Gegenstände, Kisten und Tiere bleiben.
   Jeder Raum hat eigene Themen; Thema 0 ist der Originalzustand.

   Jede Farbe wird nach ihrer Art umgerechnet:
     n  hell/neutral (Wände, Stein, Putz)  [Farbton, Sättigung, Helligkeit×]
     w  Holz- und Brauntöne                 [Farbton, Sättigung×, Helligkeit×]
     a  kräftige Akzente                     [Farbton-Verschiebung, Sättigung×, Helligkeit×]
     f  Boden (wie oben, eigene Werte für n/w; fehlt er, gilt das Raum-Thema)
   Grün (Pflanzen, Laub) und Leuchtendes (Flammen, Lichter) bleiben, wie sie sind.
   ========================================================= */
(()=>{
const T_=(n,w,a,f)=>({n,w,a,f});
const THEMEN={
  // 0 Dachzimmer: rosa Wände, Honigholz
  0:[T_([0.72,0.22,1.0],[0.07,0.75,1.08],[0.12,1,1],{w:[0.08,0.55,1.15]}),        // Lavendel und helles Eschenholz
     T_([0.36,0.16,1.0],[0.09,0.9,0.95],[-0.1,0.9,1],{w:[0.09,0.7,1.05]}),         // Salbei
     T_([0.58,0.2,0.98],[0.05,0.6,0.75],[0.45,1,0.95],{w:[0.06,0.45,0.82]}),      // Abendblau mit Nussbaum
     T_([0.11,0.35,1.0],[0.06,1.1,0.9],[0.55,0.9,1],{w:[0.07,1,1]})],              // Vanille und Kirschholz
  // 1 Retro-Diner: Mint und Rot
  1:[T_([0.98,0.18,1.0],[0.07,1,1],[0.55,1,1],{n:[0.98,0.15,1]}),                  // Kaugummi-Rosa, blaue Akzente
     T_([0.14,0.3,1.0],[0.07,1,1],[0.5,0.9,0.95],{n:[0.14,0.25,1]}),               // Vanille-Gelb mit Türkis
     T_([0.6,0.25,0.95],[0.07,1,1],[0.15,1,1],{n:[0.6,0.2,0.92]}),                 // Nachtblau mit Senf
     T_([0.08,0.35,1.0],[0.07,1,1],[0.4,0.8,0.9],{n:[0.08,0.3,0.95]})],            // Orangen-Creme mit Petrol
  // 2 Wohnzimmer: Terrakotta-Tapete, Kirschholz
  2:[T_([0.33,0.2,1.0],[0.08,0.8,1.0],[0.45,0.9,1],{w:[0.08,0.6,1.15]}),          // Moosgrün
     T_([0.6,0.22,1.0],[0.06,0.6,0.8],[0.5,0.85,1],{w:[0.06,0.5,0.8]}),            // Rauchblau mit dunklem Holz
     T_([0.13,0.3,1.05],[0.09,0.8,1.1],[0.15,0.9,1],{w:[0.1,0.6,1.2]}),            // Senfgelb mit Birke
     T_([0.88,0.18,1.0],[0.05,0.9,0.9],[0.75,0.9,1],{w:[0.05,0.8,0.85]})],         // Altrosa mit Mahagoni
  // 3 Spa-Bad: Salbei, Teak
  3:[T_([0.55,0.18,1.0],[0.08,0.8,1.05],[0.5,0.9,1],{n:[0.55,0.1,1.03]}),         // Meeresblau
     T_([0.08,0.2,1.02],[0.07,0.9,0.85],[0.15,0.9,1],{n:[0.08,0.12,1]}),           // Sand und dunkles Teak
     T_([0.78,0.14,0.98],[0.07,0.6,1.1],[0.8,0.9,1],{n:[0.78,0.08,1]}),            // Lavendel-Nebel
     T_([0.0,0.0,1.03],[0.08,0.4,1.25],[0.0,0.5,1],{n:[0.0,0.0,0.97]})],           // Weißer Marmor, Bambus hell
  // 4 Baumhaus: Bretterholz
  4:[T_([0.08,0.2,1.0],[0.09,0.6,1.25],[0.4,0.9,1],{w:[0.1,0.5,1.3]}),            // Sommer: helles Kiefernholz
     T_([0.06,0.25,0.9],[0.04,0.9,0.8],[0.85,0.9,1],{w:[0.04,0.8,0.8]}),           // Herbst: rotes Holz
     T_([0.55,0.15,1.0],[0.55,0.25,1.05],[0.2,0.8,1],{w:[0.08,0.3,1.1]}),          // Blau gestrichen
     T_([0.0,0.0,1.1],[0.1,0.15,1.45],[0.6,0.6,1],{w:[0.09,0.2,1.4]})],            // Weiß gekalkt
  // 5 Turmgemach: lila Stein, Eichendielen
  5:[T_([0.08,0.12,1.05],[0.07,0.9,1.1],[0.55,0.9,1],{w:[0.07,0.8,1.15]}),        // Sandstein
     T_([0.58,0.12,0.95],[0.06,0.7,0.85],[0.3,0.9,1],{w:[0.06,0.6,0.85]}),         // Schiefer blau
     T_([0.36,0.1,1.0],[0.08,0.8,1.0],[0.15,0.9,1],{w:[0.08,0.7,1.05]}),           // Moosiger Stein
     T_([0.0,0.0,1.1],[0.05,0.9,0.8],[0.0,1.1,1],{w:[0.05,0.9,0.8]})],             // Kalkstein
  // 6 Gewölbeküche: Backstein
  6:[T_([0.1,0.15,1.05],[0.08,0.8,1.1],[0.1,1,1],{n:[0.1,0.12,1.05]}),            // Lehm hell
     T_([0.58,0.08,0.95],[0.07,0.6,0.85],[0.5,0.8,1],{n:[0.58,0.06,0.9]}),         // Grauer Granit
     T_([0.02,0.17,0.92],[0.05,1,0.9],[-0.05,1.1,1],{n:[0.03,0.14,0.92]}),          // Ziegelrot
     T_([0.13,0.2,1.12],[0.1,0.7,1.2],[0.55,0.8,1],{n:[0.13,0.15,1.1]})],          // Ocker
  // 7 Thronsaal: dunkler Stein
  7:[T_([0.08,0.14,1.25],[0.08,0.9,1.1],[0.1,1,1],{n:[0.08,0.12,1.2]}),           // Goldener Sandstein
     T_([0.0,0.0,1.45],[0.07,0.8,1.0],[0.6,0.9,1],{n:[0.0,0.0,1.35]}),             // Heller Marmor
     T_([0.36,0.12,1.1],[0.07,0.8,1.0],[0.3,0.9,1],{n:[0.36,0.1,1.05]}),           // Grüner Stein
     T_([0.95,0.15,1.1],[0.05,0.9,0.9],[0.8,1,1],{n:[0.95,0.12,1.05]})],           // Rosenquarz
  // 8 Schmiede: Ziegel und Steinplatten
  8:[T_([0.6,0.1,1.0],[0.07,0.6,0.85],[0.5,0.9,1],{n:[0.6,0.08,0.95]}),           // Basalt
     T_([0.12,0.22,1.1],[0.09,0.9,1.15],[0.1,1,1],{n:[0.12,0.18,1.1]}),            // Sandstein
     T_([0.02,0.18,0.95],[0.05,1,0.9],[0.0,1.1,1],{n:[0.03,0.15,0.95]}),          // Glut-Rot
     T_([0.0,0.0,1.15],[0.08,0.5,1.2],[0.55,0.7,1],{n:[0.0,0.0,1.1]})],            // Kalk
  // 9 Zauberturm: Nachtblau und Gold
  9:[T_([0.78,0.2,1.0],[0.06,0.8,0.9],[0.15,1,1],{n:[0.78,0.18,1.0]}),            // Amethyst
     T_([0.45,0.18,1.0],[0.08,0.7,1.0],[0.55,1,1],{n:[0.45,0.15,1.0]}),            // Smaragd
     T_([0.02,0.2,1.0],[0.05,0.9,0.85],[0.85,1,1],{n:[0.02,0.18,1.0]}),            // Rubin
     T_([0.6,0.05,1.35],[0.1,0.5,1.25],[0.5,0.7,1],{n:[0.6,0.05,1.3]})],           // Silbermond
  // 10 Umzugstag (Tutorial)
  10:[T_([0.55,0.15,1.0],[0.08,0.7,1.0],[0.5,1,1],{w:[0.09,0.6,1.1]}),
      T_([0.32,0.15,1.0],[0.07,0.9,0.95],[0.85,1,1],{w:[0.08,0.8,0.9]}),
      T_([0.95,0.15,1.0],[0.06,0.8,0.8],[0.15,1,1],{w:[0.06,0.6,0.8]}),
      T_([0.12,0.3,1.0],[0.1,0.6,1.2],[0.6,1,1],{w:[0.1,0.4,1.25]})]
};
for(const n in window.HSM_RAUM||{}) if(HSM_RAUM[n].themen) THEMEN[n]=HSM_RAUM[n].themen.map(q=>T_(...q));
/* Räume, deren Wände selbst bunt sind (Bücherwand im Zauberturm): Wandbild wie Deko umfärben */
const BUNTE_WAND=new Set([9]);
const clamp01=x=>x<0?0:x>1?1:x;
const fr=x=>((x%1)+1)%1;
function rgb2hsl(r,g,b){
  const mx=Math.max(r,g,b), mn=Math.min(r,g,b), l=(mx+mn)/2; let h=0,s=0;
  if(mx!==mn){ const d=mx-mn; s=l>0.5?d/(2-mx-mn):d/(mx+mn);
    h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4; h/=6; }
  return [h,s,l];
}
function hue2(p,q,t){ t=fr(t); return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p; }
function hsl2rgb(h,s,l){
  if(!s) return [l,l,l];
  const q=l<0.5?l*(1+s):l+s-l*s, p=2*l-q;
  return [hue2(p,q,h+1/3),hue2(p,q,h),hue2(p,q,h-1/3)];
}
/* eine Farbe (0..1) nach dem Thema umrechnen */
function shift(r,g,b,th,floor,wall){
  const [h,s,l]=rgb2hsl(r,g,b), n=(floor&&th.f&&th.f.n)||th.n, w=(floor&&th.f&&th.f.w)||th.w, a=th.a;
  // Wandflächen (Tapete, Putz, Stein, Ziegel) nehmen immer den Wandton des Themas an
  if(wall) return hsl2rgb(n[0],clamp01(s*0.5+n[1]*1.4*(1-Math.abs(l-0.5)*0.5)),clamp01(l*n[2]));
  if(s<0.2||l>0.86){ return hsl2rgb(n[0],clamp01(s*0.35+n[1]*1.5*(1-Math.abs(l-0.5)*0.5)),clamp01(l*n[2])); }
  if(h>=0.02&&h<=0.15) return hsl2rgb(fr(w[0]+(h-0.08)*0.5),clamp01(s*w[1]),clamp01(l*w[2]));
  if(h>0.2&&h<0.45) return [r,g,b];   // Pflanzen und Laub bleiben grün
  return hsl2rgb(fr(h+a[0]),clamp01(s*a[1]),clamp01(l*(a[2]||1)));
}

/* --- was zum Raum gehört, einsammeln (direkt nach dem Bauen) --- */
let parts=null;   // {mats:[{m,c0,floor}], texs:[{t,data,floor}]}
function collect(){
  const skip=new Set(); for(const g of [...furns.map(f=>f.g),...boxes.map(b=>b.g),...items.map(i=>i.group),...actors.map(a=>a.g)]) g.traverse(o=>skip.add(o));
  const furnMats=new Set(); for(const f of furns) f.g.traverse(o=>{ if(o.material) [].concat(o.material).forEach(m=>furnMats.add(m)); });
  const live=new Set(((KIT.amb&&KIT.amb.windows)||[]).map(w=>w.t));
  const R=typeof ROOM!=='undefined'&&ROOM?ROOM:null, area=R?(R.x1-R.x0)*(R.z1-R.z0):100;
  const wallMats=new Set(BUNTE_WAND.has(levelIdx)?[]:walls.map(w=>w.m)), seen=new Map(), mats=[], texs=new Map(), box=new T.Box3(), size=new T.Vector3();
  world.updateMatrixWorld(true);
  world.traverse(o=>{
    if(!o.isMesh||skip.has(o)||!o.material||o.userData.fest) return;
    box.setFromObject(o); box.getSize(size);
    const floor=!!o.userData.boden||size.y<0.08&&box.max.y<0.1&&size.x*size.z>area*0.4;
    const list=[].concat(o.material), out=list.map(m=>{
      if(!m.isMeshStandardMaterial&&!m.isMeshLambertMaterial&&!m.isMeshPhongMaterial) return m;
      if(m.emissive&&(m.emissive.r+m.emissive.g+m.emissive.b)>0.05&&(m.emissiveIntensity||0)>0.05) return m;   // Lichter, Flammen
      if(m.map&&live.has(m.map)) return m;
      let r=seen.get(m);
      if(!r){ const mm=furnMats.has(m)?m.clone():m, wall=wallMats.has(m)||!!o.userData.wand; r={m:mm,c0:mm.color.clone(),floor,wall}; seen.set(m,r); mats.push(r);
        if(wall) walls.forEach(w=>{ if(w.m===m) w.m=mm; });
        if(mm.map&&mm.map.image&&mm.map.image.getContext&&!texs.has(mm.map)){ const c=mm.map.image, g=c.getContext('2d'); try{ texs.set(mm.map,{t:mm.map,g,data:g.getImageData(0,0,c.width,c.height),floor,wall}); }catch(e){} } }
      if(floor) r.floor=true;
      return r.m;
    });
    o.material=Array.isArray(o.material)?out:out[0];
  });
  for(const r of mats) if(r.floor&&r.m.map&&texs.has(r.m.map)) texs.get(r.m.map).floor=true;
  parts={world,mats,texs:[...texs.values()]};
}
function themesOf(n){ return THEMEN[n]||THEMEN[10]; }
function apply(){
  if(!world) return;
  if(!parts||parts.world!==world) collect();
  const list=themesOf(levelIdx), k=style%(list.length+1), th=k?list[k-1]:null;
  for(const r of parts.mats){
    if(!th){ r.m.color.copy(r.c0); continue; }
    // Flächen mit Bild behalten ihre Grundfarbe, das Bild selbst wird umgefärbt
    if(r.m.map&&parts.texs.some(x=>x.t===r.m.map)){ r.m.color.copy(r.c0); continue; }
    const c=shift(r.c0.r,r.c0.g,r.c0.b,th,r.floor,r.wall); r.m.color.setRGB(c[0],c[1],c[2]);
  }
  for(const x of parts.texs){
    const src=x.data.data;
    if(!th){ x.g.putImageData(x.data,0,0); x.t.needsUpdate=true; continue; }
    const img=new ImageData(new Uint8ClampedArray(src),x.data.width,x.data.height), d=img.data, cache=new Map();
    for(let i=0;i<d.length;i+=4){
      const key=(d[i]<<16)|(d[i+1]<<8)|d[i+2]; let c=cache.get(key);
      if(!c){ const q=shift(d[i]/255,d[i+1]/255,d[i+2]/255,th,x.floor,x.wall); c=[q[0]*255,q[1]*255,q[2]*255]; cache.set(key,c); }
      d[i]=c[0]; d[i+1]=c[1]; d[i+2]=c[2];
    }
    x.g.putImageData(img,0,0); x.t.needsUpdate=true;
  }
}
applyStyle=apply;
/* 🎨: Original plus die Themen des Raums */
$('bStyle').onclick=()=>{ style=(style+1)%(themesOf(levelIdx).length+1); apply(); saveGame(); };
$('bStyle').title='Raum-Thema (C)';
window.HSM_THEMEN={THEMEN,shift,get parts(){ return parts; }};
})();
