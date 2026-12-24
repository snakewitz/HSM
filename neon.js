'use strict';
/* =========================================================
   Kapitel 5 „Die Nachtfalter“ (2091): gemeinsame Bausteine
   Halogen, eine Stadt, die nie dunkel wird. Fünf Freunde, die man nur an ihren Sachen erkennt:
   Mika (Kurier), Nox (Netz und Sterne), Bolle (Chromarme, Strickzeug), Zwirn (Klinik), Lou (Werkstatt, Urenkelkind von Louis).
     NEON.stadt(a,{…})      Megacity rundum, hoch oben (tief:-26) oder auf Straßenhöhe (tief:0)
     NEON.regen(a,{…})      feiner Regen draußen
     NEON.roehre(a,g,pts,c) Leuchtröhre mit Schein · NEON.schild(a,g,text,{…}) Leuchtschrift
     NEON.holo(a,g,w,h,mal) Hologramm · NEON.schirm(g,key,w,h,mal,…) Bildschirm · NEON.live(a,…) bewegter Bildschirm
     NEON.nachbild(obj)     farbige Nachbilder · NEON.funken(a,pos,c,n) Funken · NEON.glitch(a,obj) kurzes Bildzittern
     NEON.raum(n,{…})       wie WILD.raum: alles zu einem Raum an einer Stelle
   ========================================================= */
window.NEON=(()=>{
const RX=Math.PI/2, {quiet}=KIT, {packe,dreh,reif,platte,druck,leucht,mix,zufall}=WILD, _nix=()=>{};
const F={gelb:0xf4e02c,pink:0xff3d8b,cyan:0x2fe0e6,gruen:0x8cf03c,violett:0x8a5cf0,orange:0xff8a2a,rot:0xf0384a,nacht:0x231f3a,stahl:0x6a7088,chrom:0xc4cede,dunkel:0x3a3850,beton:0x8a8898,weiss:0xf0f0f6,gummi:0x2a2834,kabel:0x33304a,kupfer:0xc87a4a,licht:0xffd8a0};
KAPITEL.push({name:'Die Nachtfalter',kurz:'Neonstadt',emoji:'🌃',vorsatz:'',raeume:[],jahr:2091,gruss:'Willkommen in Halogen',farben:['#e0457f','#2fa8b0','#d8b020','#7a5cd0','#4f9a3a'],
  lied:{bar:7.2,pluck:'triangle',chords:[[110,164.8,220,261.6],[87.3,130.8,174.6,261.6],[130.8,196,261.6,329.6],[98,146.8,196,293.7]],notes:[440,523.3,587.3,659.3,784,880]}});
const KAP=KAPITEL.length-1;

/* ---------- Leuchten: alles Neon läuft über a.neon und dimmt bei „Licht aus“ von selbst ---------- */
const hell=(m,c,o)=>Object.assign({m,c:new T.Color(c),fl:0,an:1,p:Math.random()*9},o);
const scheinTex=(()=>{ let t=null; return ()=>{ if(t) return t; const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'), q=g.createRadialGradient(32,32,2,32,32,32); q.addColorStop(0,'rgba(255,255,255,1)'); q.addColorStop(0.35,'rgba(255,255,255,.38)'); q.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=q; g.fillRect(0,0,64,64); return t=new T.CanvasTexture(c); }; })();
/* Röhre entlang der Punkte; o:{r Dicke, rund:Kurve, zu:geschlossen, fl:0..1 Flackern, name}. Liefert {g,an} – an:0 schaltet aus */
function roehre(a,g,pts,c,o){ o=o||{}; const P=pts.map(p=>new T.Vector3(...p)), r=o.r||0.03, q=new T.Group(); g.add(q);
  const K=o.rund?new T.CatmullRomCurve3(P,!!o.zu):(()=>{ const k=new T.CurvePath(); for(let i=1;i<P.length;i++) k.add(new T.LineCurve3(P[i-1],P[i])); if(o.zu) k.add(new T.LineCurve3(P[P.length-1],P[0])); return k; })(), n=o.rund?Math.max(12,pts.length*6):0;
  const kern=new T.MeshBasicMaterial({color:c}), hof=new T.MeshBasicMaterial({color:c,transparent:true,opacity:0.22,depthWrite:false,blending:T.AdditiveBlending});
  const teil=(cv,seg,R,m)=>{ const x=new T.Mesh(new T.TubeGeometry(cv,seg,R,7,!!(o.rund&&o.zu)),m); q.add(x); return x; };
  if(o.rund){ teil(K,n,r,kern); teil(K,n,r*2.7,hof).raycast=_nix; } else for(const l of K.curves){ teil(l,1,r,kern); teil(l,1,r*2.7,hof).raycast=_nix; [l.v1,l.v2].forEach(v=>{ const s=new T.Mesh(new T.SphereGeometry(r,7,5),kern); s.position.copy(v); q.add(s); }); }
  if(o.name) q.traverse(m=>m.name=o.name);
  const e=hell(kern,c,{hof,g:q,fl:o.fl||0,weiss:0.35}); a.neon.push(e); return e; }
/* weicher Lichtfleck, z. B. hinter einem Schild */
function schein(a,g,x,y,z,w,h,c,k,rot){ const m=new T.MeshBasicMaterial({map:scheinTex(),color:c,transparent:true,opacity:k||0.4,depthWrite:false,blending:T.AdditiveBlending}), q=new T.Mesh(new T.PlaneGeometry(w,h),m); q.position.set(x,y,z); if(rot) q.rotation.set(...rot); q.raycast=_nix; q.renderOrder=3; g.add(q); const e=hell(m,c,{op:k||0.4,g:q}); a.neon.push(e); return e; }
/* Leuchtschrift auf durchsichtigem Grund; o:{h Höhe,x,y,z,ry,c,fl,rahmen,name,schrift}. Rückgabe {g,an,neu(text,c)} */
function schild(a,g,text,o){ o=o||{}; const c=document.createElement('canvas'), x=c.getContext('2d'), hh=96, FO=(o.schrift||'900')+' 56px "Arial Black",Arial,sans-serif'; x.font=FO; const b=Math.ceil(x.measureText(text).width)+56; c.width=b; c.height=hh; const t=new T.CanvasTexture(c); t.minFilter=T.LinearFilter;
  const mal=(s,f)=>{ x.clearRect(0,0,b,hh); x.font=FO; x.textAlign='center'; x.textBaseline='middle'; x.lineJoin='round'; x.shadowColor=f; x.shadowBlur=18; x.strokeStyle=f; x.lineWidth=9; x.strokeText(s,b/2,hh/2+3); x.shadowBlur=8; x.strokeText(s,b/2,hh/2+3); x.shadowBlur=0; x.fillStyle='#fffdf4'; x.fillText(s,b/2,hh/2+3); if(o.rahmen){ x.shadowBlur=12; x.lineWidth=5; x.strokeRect(11,11,b-22,hh-22); x.shadowBlur=0; } t.needsUpdate=true; };
  const f='#'+new T.Color(o.c||F.pink).getHexString(); mal(text,f); const h=o.h||0.6, m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,side:T.DoubleSide}), q=new T.Mesh(new T.PlaneGeometry(h*b/hh,h),m); q.position.set(o.x||0,o.y||0,o.z||0); if(o.ry) q.rotation.y=o.ry; if(o.name) q.name=o.name; q.renderOrder=2; g.add(q);
  const e=hell(m,0xffffff,{g:q,fl:o.fl||0,neu:(s,fc)=>mal(s,fc?'#'+new T.Color(fc).getHexString():f),breite:h*b/hh}); a.neon.push(e); return e; }
/* Hologramm: mal(ctx,w,h) zeichnet ein Bild auf schwarzem Grund, Schwarz ist durchsichtig */
const bilder={}, HV='varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', HF='precision mediump float;varying vec2 u;uniform sampler2D b;uniform float t,k,z;uniform vec3 c;void main(){vec2 q=u;float s=step(.985-z*.3,fract(sin(floor(t*9.)+floor(u.y*14.)*7.3)*437.5));q.x+=s*.05*(1.+z*2.);vec3 p=texture2D(b,q).rgb;float l=.72+.28*sin(u.y*190.+t*5.);float r=smoothstep(0.,.06,u.x)*smoothstep(1.,.94,u.x);gl_FragColor=vec4(p*c*l*1.25,1.)*k*r;gl_FragColor.a=0.;}';
function bild(key,w,h,mal,n){ if(key&&bilder[key]) return bilder[key]; const c=document.createElement('canvas'); c.width=n||96; c.height=Math.max(16,Math.round(c.width*h/w)); mal(c.getContext('2d'),c.width,c.height); const t=new T.CanvasTexture(c); t.magFilter=T.NearestFilter; if(key) bilder[key]=t; return t; }
function holo(a,g,w,h,mal,o){ o=o||{}; const t=o.key?bild(o.key,w,h,mal,o.n):bild(null,w,h,mal,o.n), m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,uniforms:{b:{value:t},t:{value:0},k:{value:1},z:{value:0},c:{value:new T.Color(o.c||0xffffff)}},vertexShader:HV,fragmentShader:HF}), q=new T.Mesh(new T.PlaneGeometry(w,h),m);
  q.position.set(o.x||0,o.y||0,o.z||0); if(o.r) q.rotation.set(...o.r); if(o.name) q.name=o.name; q.renderOrder=6; q.userData.fest=true; g.add(q); const e={g:q,m,an:o.an===undefined?1:o.an,k:0,staerke:o.k||0.85,tex:t,dreh:!!o.dreh,zitter:0}; a.holos.push(e); return e; }
/* Bildschirm mit festem Bild (für Gegenstände und Möbel) */
function schirm(g,key,w,h,mal,x,y,z,r,o){ o=o||{}; const m=nachtDunkel(new T.MeshBasicMaterial({map:bild(key,w,h,mal,o.n||64)}),o.nacht||0x707088), q=new T.Mesh(new T.PlaneGeometry(w,h),m); q.position.set(x,y,z); if(r) q.rotation.set(...r); g.add(q); return q; }
/* bewegter Bildschirm am Raum: mal(ctx,w,h,t) wird o.takt-mal je Sekunde gemalt */
function live(a,g,w,h,mal,x,y,z,r,o){ o=o||{}; const c=document.createElement('canvas'); c.width=o.n||96; c.height=Math.round(c.width*h/w); const t=new T.CanvasTexture(c); t.magFilter=T.NearestFilter; const m=nachtDunkel(new T.MeshBasicMaterial({map:t}),o.nacht||0x8080a0), q=new T.Mesh(new T.PlaneGeometry(w,h),m); q.position.set(x,y,z); if(r) q.rotation.set(...r); if(o.name) q.name=o.name; g.add(q); const e={g:q,c,x:c.getContext('2d'),t,mal,takt:1/(o.takt||6),n:0}; mal(e.x,c.width,c.height,0); a.live.push(e); return e; }
/* Nachbilder: friert die Umrisse eines Dings in bunten Farben ein, sie verblassen in einer halben Sekunde */
let geister=[]; const GF=[F.cyan,F.pink,F.gelb,F.gruen]; let gN=0;
function nachbild(obj,o){ o=o||{}; const m=new T.MeshBasicMaterial({color:o.c||GF[gN++%4],transparent:true,opacity:0.42,depthWrite:false}), q=new T.Group(); obj.updateWorldMatrix(true,true); obj.traverse(x=>{ if(!x.isMesh||x.material===OUT_MAT||!x.visible) return; const y=new T.Mesh(x.geometry,m); y.matrixAutoUpdate=false; y.matrix.copy(x.matrixWorld); y.raycast=_nix; q.add(y); }); q.userData.fest=true; world.add(q); geister.push({q,m,t:0,d:o.d||0.5}); }
function funken(a,p,c,n,o){ o=o||{}; for(let i=0;i<(n||10);i++){ const m=new T.Mesh(FG,new T.MeshBasicMaterial({color:i%3?c:0xffffff,transparent:true})); m.position.set(p.x,p.y,p.z); m.raycast=_nix; world.add(m); const w=rnd(0,TAU), v=rnd(0.6,2.2)*(o.v||1); a.funk.push({m,x:Math.cos(w)*v,z:Math.sin(w)*v,y:rnd(0.8,3)*(o.v||1),t:0,d:rnd(0.35,0.8)}); } }
const FG=new T.BoxGeometry(0.045,0.045,0.045);
const glitch=(a,e)=>{ e.zitter=1; };

/* ---------- Die Stadt: Türme, Straßen, Verkehr; je ein Zeichenaufruf ---------- */
const NOISE='float h1(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}';
/* Ansicht: Türme zur Kamera hin sinken weg, damit nichts vor dem Raum steht */
const TV=NOISE+`attribute vec4 d;varying vec3 l;varying vec3 nn;varying vec4 s;varying float wy,sy,wr;uniform vec2 cam;uniform float tief,vorn;
void main(){vec3 c=d.xyz;vec4 M=vec4(0.);float B=length(instanceMatrix[0].xyz),H=length(instanceMatrix[1].xyz),D=length(instanceMatrix[2].xyz);vec3 o=instanceMatrix[3].xyz;
 float k=smoothstep(-5.,5.,dot(o.xz,cam));float top=mix(o.y+H,min(o.y+H,vorn-3.*h1(o.xz)),k);H=max(.05,top-o.y);
 vec3 p=vec3(position.x,position.y*H,position.z);vec4 w=vec4((instanceMatrix*vec4(position.x,0.,position.z,1.)).xyz,1.);w.y=o.y+position.y*H;
 l=vec3(position.x*B,position.y*H,position.z*D);nn=normal;s=d;wy=w.y;sy=H;wr=length(w.xz);gl_Position=projectionMatrix*viewMatrix*w;}`;
const TF='precision highp float;'+NOISE+`varying vec3 l;varying vec3 nn;varying vec4 s;varying float wy,sy,wr;uniform float t,n,tief,fern;uniform vec3 dunst,c1,c2,c3;
vec3 bunt(float q){return q<.42?vec3(1.,.86,.42):q<.66?vec3(.25,.92,.95):q<.85?vec3(1.,.32,.6):vec3(.62,.98,.35);}
void main(){vec3 g=mix(c1,c2,s.x);float a;vec3 e=vec3(0.);
 if(nn.y>.5){g=mix(g,c3,.25);a=h1(floor(l.xz*1.6)+s.y*9.);g*=a>.8?1.22:a<.14?.72:1.;}
 else{bool z=abs(nn.z)>.5;g*=z?1.:.62;vec2 q=vec2((z?l.x:l.z)+40.,sy-l.y);vec2 f=vec2(q.x/.62,q.y/.8),i=floor(f);f=fract(f);
  float r=h1(i+floor(s.y*90.)+(z?0.:31.));bool w=f.x>.2&&f.x<.82&&f.y>.28&&f.y<.78&&q.y>.7;
  if(s.w>.66){w=f.y>.3&&f.y<.62&&q.y>.7;r=h1(vec2(floor(i.x/3.),i.y)+s.y*70.);}
  if(w){float an=step(.62,r);float fl=step(.985,h1(vec2(i.x+i.y*7.,floor(t*.7))));an=abs(an-fl);e=bunt(h1(vec2(floor(i.x/2.),i.y)*3.1+s.y))*an*mix(.84,.42,n);g=mix(g*.6,e,an);}
  if(q.y<.13&&s.z>.5){e=bunt(fract(s.z*7.))*mix(1.05,.5,n);g=e;}
  if(s.z>.8&&abs(fract(q.x/7.+s.y)-.5)<.012){g=bunt(fract(s.z*13.))*mix(1.,.45,n);}}
 vec3 D=dunst*mix(1.,.2,n);g*=mix(vec3(1.),vec3(.26,.27,.42),n*(1.-clamp(length(e),0.,1.)));
 float hz=clamp(max(smoothstep(10.,40.,wr)*.62,tief<-1.?smoothstep(-6.,tief,wy)*.92:0.),0.,1.);g=mix(g,D,hz);
 float al=(1.-smoothstep(fern-9.,fern,wr))*(tief<-1.?smoothstep(tief-1.,tief+5.,wy):1.);if(al<.02)discard;gl_FragColor=vec4(g,al);}`;
const BF='precision highp float;'+NOISE+`varying vec2 p;uniform float t,n,fern,nah;uniform vec3 dunst,c1,c2;float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=floor(p*9.)/9.;vec3 g;float r=length(p);
 if(nah>.5){float a=ns(q*.35),b=ns(q*1.7);g=mix(c1,c2,.35+.3*a);g*=h1(q*3.)>.9?1.14:h1(q*5.)<.08?.86:1.;float w=smoothstep(.62,.7,ns(q*.62+7.));vec3 s=ns(vec2(q.x*.5+3.,q.y*.06+t*.02))>.55?vec3(1.,.3,.62):vec3(.2,.85,.95);if(ns(q*.2+20.)>.6)s=vec3(1.,.86,.3);float z=step(.55,ns(vec2(q.x*4.,q.y*.7-t*.5)));g=mix(g,g*.62+s*(.14+.2*z),w*.7);}
 else{vec2 f=abs(fract(p/7.)-.5);float st=1.-smoothstep(.0,.09,min(f.x,f.y));float z=h1(floor(p*1.7)+floor(t*2.));g=dunst*.7+vec3(1.,.72,.35)*st*(.35+.3*z);}
 g*=mix(vec3(1.),vec3(.24,.25,.42),n);g=mix(g,dunst*mix(1.,.2,n),smoothstep(12.,fern,r)*.7);gl_FragColor=vec4(g,1.-smoothstep(fern-14.,fern-2.,r));}`;
const VV=`attribute vec4 d;attribute vec3 e;varying vec2 u;varying float ro,al;uniform float t,vorn,weit;uniform vec2 cam;void main(){float q=fract(d.w+t*d.z)*2.-1.;q*=weit;float dir=sign(d.z);vec3 p=position;p.x*=e.x*dir;p.yz*=e.y;vec3 w=e.z<.5?vec3(q+p.x,d.y+p.y,d.x+p.z):vec3(d.x+p.z,d.y+p.y,q+p.x);
 w.y+=sin(t*.7+d.w*40.)*.12;u=vec2(position.x+.5,position.y+.5);float s=dot(w.xz,cam);al=(1.-smoothstep(weit*.72,weit*.96,abs(q)))*(d.y>vorn?1.-smoothstep(-3.,1.,s):1.);ro=d.w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const VF='precision mediump float;varying vec2 u;varying float ro,al;uniform float n;void main(){vec3 c=ro<.3?vec3(.95,.8,.2):ro<.55?vec3(.3,.34,.5):ro<.8?vec3(.85,.25,.45):vec3(.2,.6,.66);if(u.y>.62)c=vec3(.13,.14,.24);if(u.y<.2)c*=.55;c*=mix(1.,.3,n);if(u.x>.9)c=vec3(1.,.97,.8);if(u.x<.09)c=vec3(1.,.2,.25);if(al<.05)discard;gl_FragColor=vec4(c,al);}';
/* o:{tief:-26 | 0, innen:Abstand der ersten Türme vom Raumrand, dichte, hoch:[min,max] der Oberkante, dunst, farben:[c1,c2,c3], vorn:höchste Oberkante vor dem Raum, werbung:[…], verkehr:Anzahl, frei(x,z)→true: hier kein Turm} */
function stadt(a,o){ o=Object.assign({tief:-26,innen:3.5,dichte:1,hoch:null,dunst:0xb05a9a,farben:[0x3c3a66,0x54508a,0x7a74a8],vorn:null,verkehr:34,fern:46,saat:91},o); const nah=o.tief>-1, G=a.stadt=new T.Group(); world.add(G); const R=zufall(o.saat), rand=(x,z)=>{ let m=-99; for(const e of ROOM.edges) m=Math.max(m,-((x-e.x)*e.nx+(z-e.z)*e.nz)); return m; };
  const hoch=o.hoch||(nah?[5,13]:[-7,7]), vorn=o.vorn===null?(nah?0.02:-5):o.vorn, C=k=>new T.Color(k), U=a.uni={t:{value:0},n:{value:S.night?1:0},cam:{value:new T.Vector2(1,0)},tief:{value:o.tief},vorn:{value:vorn},fern:{value:o.fern},nah:{value:nah?1:0},weit:{value:o.fern-2},dunst:{value:C(o.dunst)},c1:{value:C(o.farben[0])},c2:{value:C(o.farben[1])},c3:{value:C(o.farben[2])}};
  const L=[], F_=7; for(let i=-7;i<=7;i++) for(let j=-7;j<=7;j++){ const x0=i*F_+3.5, z0=j*F_+3.5; if(Math.hypot(x0,z0)>o.fern) continue; const teile=R()<0.45?1:R()<0.6?2:4; for(let k=0;k<teile;k++){ const b=teile===1?4.6+R()*0.8:teile===2?(k?2.2:2.4):2.1+R()*0.3, x=x0+(teile===1?0:teile===2?(k?1.4:-1.3):(k%2?1.35:-1.35)), z=z0+(teile===4?(k>1?1.35:-1.35):0), D=teile===2?4.8:b, rr=rand(x,z)-Math.hypot(b,D)/2; const w=R(), u=R(), v=R(), y=R(); if(rr<o.innen||R()>0.97*o.dichte||(o.frei&&o.frei(x,z,Math.hypot(b,D)/2))) continue; const f=Math.min(1,Math.max(0,(Math.hypot(x,z)-10)/26)); let ob=hoch[0]+(hoch[1]-hoch[0])*(0.25*u+0.75*f*u+0.15*f); L.push([x,z,b,D,ob,w,u,v,y]); if(R()<0.35&&!nah) L.push([x+(R()-0.5)*b*0.4,z+(R()-0.5)*D*0.4,b*0.4,D*0.4,ob+0.7+R()*1.6,w,v,0.2,y]); } }
  const bg=new T.BoxGeometry(1,1,1); bg.translate(0,0.5,0); const I=new T.InstancedMesh(bg,new T.ShaderMaterial({transparent:true,uniforms:U,vertexShader:TV,fragmentShader:TF}),L.length), M=new T.Matrix4(), q=new Float32Array(L.length*4);
  L.sort((p,s)=>s[4]-p[4]); L.forEach(([x,z,b,D,ob,w,u,v,y],i)=>{ M.makeScale(b,Math.max(0.5,ob-o.tief),D); M.setPosition(x,o.tief,z); I.setMatrixAt(i,M); q.set([w,u,v,y],i*4); }); bg.setAttribute('d',new T.InstancedBufferAttribute(q,4)); I.frustumCulled=false; I.raycast=_nix; I.renderOrder=-6; G.add(I); a.tuerme=L;
  const bo=new T.Mesh(new T.PlaneGeometry(o.fern*2,o.fern*2),new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:3,polygonOffsetUnits:16000,uniforms:U,vertexShader:'varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:BF})); bo.rotation.x=-RX; bo.position.y=nah?-0.06:o.tief+1; bo.renderOrder=-8; bo.raycast=_nix; G.add(bo);
  if(o.verkehr){ const vg=new T.BoxGeometry(1,1,1), n=o.verkehr, d=new Float32Array(n*4), e=new Float32Array(n*3), V=new T.InstancedMesh(vg,new T.ShaderMaterial({transparent:true,uniforms:U,vertexShader:VV,fragmentShader:VF}),n); let mx=0; for(const p of ROOM.poly) mx=Math.max(mx,Math.abs(p[0]),Math.abs(p[1])); for(let i=0;i<n;i++){ const b=Math.ceil((mx+2)/7), s=(R()<0.5?-1:1)*(b+Math.floor(R()*4))*7, y=nah?5+Math.floor(R()*3)*2.2:-13+Math.floor(R()*7)*2.4; d.set([s+(R()-0.5)*0.9,y,(R()<0.5?-1:1)*(0.012+R()*0.022),R()],i*4); e.set([1.3+R()*0.8,0.5+R()*0.12,R()<0.5?0:1],i*3); M.identity(); V.setMatrixAt(i,M); } vg.setAttribute('d',new T.InstancedBufferAttribute(d,4)); vg.setAttribute('e',new T.InstancedBufferAttribute(e,3)); V.frustumCulled=false; V.raycast=_nix; V.renderOrder=-4; G.add(V); }
  // Eigener Turm unter dem Raum: der Baukörper läuft nach unten in den Dunst, kein schwebender Sockel
  if(!nah&&o.turm!==0) eigenerTurm(a,G,o,U);
  a.tafeln=(o.werbung||[]).map((w,i)=>{ const p=new T.Group(); p.position.set(w.x,w.y,w.z); p.rotation.y=w.ry||0; G.add(p); const W=w.w||3, H=w.h||4; add(p,new T.BoxGeometry(W+0.25,H+0.25,0.2),0x2a2840,0,0,-0.14,{out:0,cast:false}); [-1,1].forEach(s=>add(p,new T.BoxGeometry(0.12,H+1.6,0.12),0x2a2840,s*W*0.36,-0.9,-0.2,{out:0,cast:false})); const h=holo(a,p,W,H,w.mal||WERBUNG[w.bild||Object.keys(WERBUNG)[i%6]],{key:'stadtwerbung_'+(w.bild||i),n:80,k:0.95}); return {p,h,x:w.x,z:w.z}; });
  G.traverse(m=>m.userData.fest=true); return G; }
function eigenerTurm(a,G,o,U){ const P=ROOM.poly, pos=[], nor=[], d=[], ix=[]; let u=0; const out=P.map(p=>p.slice()); const n=out.length; let fl=0; for(let i=0;i<n;i++){ const p=out[i], q=out[(i+1)%n]; fl+=p[0]*q[1]-q[0]*p[1]; } for(let i=0;i<n;i++){ const p=out[i], q=out[(i+1)%n], L=Math.hypot(q[0]-p[0],q[1]-p[1]), b=pos.length/3, s=fl>0?1:-1, nx=(q[1]-p[1])/L*s, nz=-(q[0]-p[0])/L*s; for(const [e,y] of [[0,0],[1,0],[1,1],[0,1]]){ const k=e?q:p; pos.push(k[0]+nx*0.04,y?-0.6:o.tief,k[1]+nz*0.04); nor.push(Math.abs(nx)>Math.abs(nz)?0:nx,0,Math.abs(nx)>Math.abs(nz)?1:nz); d.push(u+(e?L:0),0.413,0.9,0.3); } ix.push(b,b+1,b+2,b,b+2,b+3); u+=L; }
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setAttribute('normal',new T.Float32BufferAttribute(nor,3)); g.setAttribute('d',new T.Float32BufferAttribute(d,4)); g.setIndex(ix);
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,side:T.DoubleSide,uniforms:U,vertexShader:'attribute vec4 d;varying vec3 l,nn;varying vec4 s;varying float wy,sy,wr;void main(){l=vec3(d.x,position.y+30.,d.x);nn=vec3(normal.x,0.,normal.z);if(abs(nn.z)<.51&&abs(nn.x)<.51)nn.z=1.;s=vec4(.35,d.yzw);wy=position.y;sy=30.;wr=length(position.xz)*.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:TF})); m.raycast=_nix; m.renderOrder=-5; m.frustumCulled=false; G.add(m); }
/* Werbetafeln: erfundene Marken, kurze deutsche Texte, Schwarz ist durchsichtig */
const wt=(g,s,x,y,p,c)=>{ g.fillStyle=c; g.font='900 '+p+'px Arial,sans-serif'; g.textAlign='center'; g.fillText(s,x,y); };
const WERBUNG={
  nudel(g,w,h){ g.fillStyle='#30102c'; g.fillRect(0,0,w,h); g.fillStyle='#ffd23c'; for(let i=0;i<7;i++){ g.beginPath(); g.arc(w*0.24+i*w*0.087,h*0.42,w*0.07,Math.PI,0); g.lineWidth=3; g.strokeStyle='#ffd23c'; g.stroke(); } g.fillStyle='#ff3d8b'; g.beginPath(); g.arc(w/2,h*0.42,w*0.36,0,Math.PI); g.fill(); g.fillStyle='#2fe0e6'; g.fillRect(w*0.62,h*0.1,3,h*0.32); g.fillRect(w*0.72,h*0.1,3,h*0.32); wt(g,'HEISS',w/2,h*0.8,20,'#fff'); wt(g,'bis 5 Uhr',w/2,h*0.93,12,'#ffd23c'); },
  falter(g,w,h){ g.fillStyle='#0c1a30'; g.fillRect(0,0,w,h); const m=falterPfad(w/2,h*0.4,w*0.4); g.fillStyle='#2fe0e6'; g.fill(m); g.strokeStyle='#fff'; g.lineWidth=2; g.stroke(m); wt(g,'WACH?',w/2,h*0.86,20,'#f4e02c'); },
  limo(g,w,h){ g.fillStyle='#123018'; g.fillRect(0,0,w,h); g.fillStyle='#8cf03c'; g.fillRect(w*0.32,h*0.12,w*0.36,h*0.5); g.fillStyle='#e8ffd0'; g.fillRect(w*0.32,h*0.12,w*0.36,4); g.fillRect(w*0.38,h*0.16,4,h*0.42); wt(g,'ZISCH',w/2,h*0.42,13,'#123018'); wt(g,'GLÜH',w/2,h*0.78,18,'#8cf03c'); wt(g,'LIMO',w/2,h*0.93,18,'#fff'); },
  schlaf(g,w,h){ g.fillStyle='#1c1240'; g.fillRect(0,0,w,h); g.fillStyle='#f4e02c'; g.beginPath(); g.arc(w*0.46,h*0.34,w*0.24,0,TAU); g.fill(); g.fillStyle='#1c1240'; g.beginPath(); g.arc(w*0.57,h*0.29,w*0.21,0,TAU); g.fill(); wt(g,'SCHLAF',w/2,h*0.74,17,'#fff'); wt(g,'auf Raten',w/2,h*0.88,12,'#ff3d8b'); },
  auge(g,w,h){ g.fillStyle='#2c0c20'; g.fillRect(0,0,w,h); g.fillStyle='#fff'; g.beginPath(); g.ellipse(w/2,h*0.38,w*0.38,h*0.15,0,0,TAU); g.fill(); g.fillStyle='#ff3d8b'; g.beginPath(); g.arc(w/2,h*0.38,h*0.13,0,TAU); g.fill(); g.fillStyle='#1a0a18'; g.beginPath(); g.arc(w/2,h*0.38,h*0.06,0,TAU); g.fill(); wt(g,'NEUE',w/2,h*0.76,16,'#fff'); wt(g,'AUGEN',w/2,h*0.92,18,'#ff3d8b'); },
  miete(g,w,h){ g.fillStyle='#302408'; g.fillRect(0,0,w,h); g.fillStyle='#f4e02c'; for(let i=0;i<4;i++) for(let j=0;j<4;j++) if((i*3+j*5)%7) g.fillRect(w*0.2+i*w*0.16,h*0.1+j*h*0.12,w*0.12,h*0.09); wt(g,'9 m²',w/2,h*0.76,20,'#fff'); wt(g,'mit Aussicht',w/2,h*0.9,11,'#f4e02c'); }
};
/* Zeichen der Freunde: ein Nachtfalter, Mitte x|y, halbe Breite r */
function falterPfad(x,y,r){ const p=new Path2D(); for(const s of [-1,1]){ p.moveTo(x,y-r*0.12); p.bezierCurveTo(x+s*r*0.3,y-r*0.75,x+s*r*0.95,y-r*0.8,x+s*r,y-r*0.45); p.bezierCurveTo(x+s*r*0.95,y-r*0.05,x+s*r*0.6,y+r*0.12,x+s*r*0.4,y+r*0.12); p.bezierCurveTo(x+s*r*0.75,y+r*0.3,x+s*r*0.5,y+r*0.75,x+s*r*0.28,y+r*0.62); p.bezierCurveTo(x+s*r*0.12,y+r*0.5,x,y+r*0.2,x,y+r*0.1); p.closePath(); } p.ellipse(x,y+r*0.05,r*0.08,r*0.42,0,0,TAU); return p; }
/* derselbe Falter als flache Form (Aufkleber, Anhänger, Schablone), halbe Breite 1 */
function falterForm(){ const s=new T.Shape(); const L=[[0,-0.35],[0.05,-0.1],[0.28,-0.62],[0.62,-0.6],[0.62,-0.25],[0.4,-0.1],[0.8,-0.02],[1,0.42],[0.72,0.72],[0.3,0.55],[0.05,0.16],[0,0.4]]; L.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y)); for(let i=L.length-2;i>0;i--) s.lineTo(-L[i][0],L[i][1]); s.closePath(); return s; }

/* Regen: o:{n, hoch, breite, innen:true lässt den Raum trocken, k} */
function regen(a,o){ o=Object.assign({n:420,hoch:16,breite:44,innen:true,k:0.4},o); const p=[], q=[], R=zufall(5); let i=0; while(i<o.n){ const x=(R()-0.5)*o.breite, z=(R()-0.5)*o.breite; if(o.innen&&ROOM.edges.every(e=>(x-e.x)*e.nx+(z-e.z)*e.nz>-0.7)){ if(R()<0.02) i++; continue; } i++; const f=R(), v=0.7+R()*0.5; for(const e of [0,1]){ p.push(x,0,z); q.push(f,v,e); } }
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(p,3)); g.setAttribute('q',new T.Float32BufferAttribute(q,3)); const m=a.regen=new T.LineSegments(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},n:{value:0},k:{value:o.k},cam:{value:new T.Vector2(1,0)},rein:{value:o.innen?1:0},H:{value:o.hoch},b:{value:o.boden||0}},vertexShader:'attribute vec3 q;uniform float t,H,b,rein;uniform vec2 cam;varying float a;void main(){float y=1.-fract(q.x+t*q.y);a=q.z*(1.-rein*smoothstep(-4.,-1.,dot(position.xz,cam)));gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x+y*.8,b+y*H+q.z*.55,position.z,1.);}',fragmentShader:'precision mediump float;uniform float n,k;varying float a;void main(){gl_FragColor=vec4(mix(vec3(.8,.92,1.),vec3(.35,.42,.6),n),k*a);}'})); m.raycast=_nix; m.frustumCulled=false; m.userData.fest=true; world.add(m); return m; }

/* Louis’ Dominostein, das Erbstück: in jedem Raum einmal versteckt */
const domino=(g,x,y,z,r)=>{ const p=new T.Group(); p.position.set(x,y,z); if(r) p.rotation.set(...r); g.add(p); bx(p,0.13,0.035,0.26,0xf2e6cc,0,0.018,0,{out:0.008}); bx(p,0.13,0.037,0.01,0x6a4a3a,0,0.019,0,{out:0}); [[-0.03,-0.09],[0.03,-0.04],[0,-0.065],[-0.03,0.04],[0.03,0.1],[0.03,0.04],[-0.03,0.1]].forEach(q=>cy(p,0.011,0.011,0.004,0x4a2f2a,q[0],0.037,q[1],{out:0,cast:false},7)); return p; };

/* ---------- Raum anmelden ---------- */
function takt(a,dt){
  a.nk+=((S.night?1:0)-a.nk)*Math.min(1,dt*2.2); const n=a.nk, k0=1-n*0.52;
  if(a.uni){ a.uni.t.value+=dt; a.uni.n.value=n; a.uni.cam.value.set(Math.cos(az),Math.sin(az)); }
  if(a.regen){ a.regen.material.uniforms.t.value+=dt; a.regen.material.uniforms.n.value=n; a.regen.material.uniforms.cam.value.set(Math.cos(az),Math.sin(az)); }
  for(const e of a.neon){ e.zitter=Math.max(0,(e.zitter||0)-dt*1.6); let k=e.an; if(e.fl){ const z=Math.sin(a.t*1.3+e.p)*Math.sin(a.t*0.71+e.p*3); if(z>1-e.fl*0.5) k*=Math.sin(a.t*38+e.p)>0?1:0.35; } if(e.zitter>0) k*=Math.random()<e.zitter*0.7?0.25:1; e.v=(e.v===undefined?k:e.v+(k-e.v)*Math.min(1,dt*16)); const q=(0.16+0.84*e.v)*k0; if(e.op!==undefined){ e.m.opacity=e.op*e.v*k0; continue; } e.m.color.copy(e.c); if(e.weiss) e.m.color.lerp(WEISS,e.weiss*e.v); e.m.color.multiplyScalar(q); if(e.hof){ e.hof.opacity=0.24*e.v*k0; } }
  for(const e of a.holos){ e.zitter=Math.max(0,e.zitter-dt*1.4); e.k+=(e.an-e.k)*Math.min(1,dt*6); const u=e.m.uniforms; u.t.value=a.t; u.z.value=e.zitter; u.k.value=e.k*e.staerke*(1-n*0.55); e.g.visible=e.k>0.02; if(e.dreh) e.g.rotation.y=Math.atan2(camera.position.x-TARGET.x,camera.position.z-TARGET.z)-elternDreh(e.g); }
  if(a.tafeln) for(const q of a.tafeln) q.h.staerke=0.95-n*0.5, q.p.visible=q.x*Math.cos(az)+q.z*Math.sin(az)<-1;
  for(const e of a.live){ e.n-=dt; if(e.n<=0){ e.n=e.takt; e.mal(e.x,e.c.width,e.c.height,a.t); e.t.needsUpdate=true; } }
  for(let i=a.funk.length-1;i>=0;i--){ const f=a.funk[i]; f.t+=dt; f.y-=dt*7; f.m.position.x+=f.x*dt; f.m.position.z+=f.z*dt; f.m.position.y=Math.max(0.03,f.m.position.y+f.y*dt); f.m.material.opacity=1-f.t/f.d; if(f.t>f.d){ world.remove(f.m); a.funk.splice(i,1); } }
  for(let i=geister.length-1;i>=0;i--){ const q=geister[i]; q.t+=dt; q.m.opacity=0.42*(1-q.t/q.d); if(q.t>q.d){ world.remove(q.q); geister.splice(i,1); } }
}
const WEISS=new T.Color(0xffffff), elternDreh=o=>{ let w=0; for(let p=o.parent;p&&p!==world;p=p.parent) w+=p.rotation.y; return w; };
function raum(n,d){
  const b=d.build, u=d.update, t=d.tap, gl=d.glows, li=d.light;
  LEVELS[n]={title:d.titel,actor:d.actor,bg:d.bg,hint:d.hint||'',items:[]}; d.palette_=d.palette; delete d.palette;
  d.build=a=>{ geister=[]; Object.assign(a,{n,next:2,nk:S.night?1:0,neon:[],holos:[],live:[],funk:[]}); b(a); };
  d.light=night=>{ if(li) li(night); else if(!night){ hemi.intensity=0.72; hemi.color.set(0xe6dcff); sun.intensity=0.68; sun.color.set(0xffe2b0); } else { hemi.intensity=0.42; hemi.color.set(0x8a86d8); sun.intensity=0.2; sun.color.set(0x9ab4ff); } };
  d.update=(dt,a)=>{ takt(a,dt); if(u) u(dt,a); };
  if(gl) d.glows=gl; d.tap=(k,a)=>{ if(t) t(k,a); };
  KIT.register(n,d); HSM_RAUM[n]=d; KAPITEL[KAP].raeume.push(n); KAPITEL[KAP].raeume.sort((x,y)=>x-y);
  if(d.lichterkiste) (window.HSM_LICHTKISTE=window.HSM_LICHTKISTE||{})[n]=d.lichterkiste;
  if(d.sticker) STICKERS.push(['done'+n,...d.sticker]);
}
return {F,KAP,WERBUNG,stadt,regen,roehre,schein,schild,holo,schirm,live,bild,nachbild,funken,glitch,falterPfad,falterForm,domino,raum,packe,dreh,reif,platte,druck,leucht,mix,zufall,inKiste:WILD.inKiste,sparen:WILD.sparen};
})();
