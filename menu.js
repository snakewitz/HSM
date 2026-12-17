'use strict';
/* =========================================================
   Hauptmenü: Weiterspielen, Kapitel, drei Spielstände, Tutorial
   Tutorial: eigenes kleines Level „Umzugstag“ (Flur mit Welpe),
   bringt Schritt für Schritt alle Steuerungen bei – für Maus und für Stift/Finger
   ========================================================= */
(()=>{
const $=id=>document.getElementById(id);
const {register,mobel,it,col,legs,hot,liveCanvas,polyShell,quiet}=KIT;
const RX=Math.PI/2, TUT=LEVELS.length;
const TABLET=navigator.maxTouchPoints>0&&!matchMedia('(hover:hover)').matches;
const touchy=()=>TABLET||!!window.HSM_PEN;
const ls={get:k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } },
          set:(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} },
          del:k=>{ try{ localStorage.removeItem(k); }catch(e){} }};
const TDONE='hsm-tutorial-1';
const roomTitle=n=>LEVELS[n].title.replace(/^.* · /,'');

/* =========================================================
   Tutorial-Raum: Flur am Umzugstag
   ========================================================= */
/* eigene Dinge */
it('u_schluessel','Schlüsselbund',0.26,0.14,g=>{ add(g,new T.TorusGeometry(0.1,0.022,6,14),0xd9a84a,0,0.03,0,{r:[RX,0,0],out:0.01}); bx(g,0.05,0.03,0.26,0xc8ccd4,0.08,0.03,0.13,{r:[0,0.5,0],out:0.01}); bx(g,0.05,0.03,0.22,0xd9a84a,-0.06,0.03,0.14,{r:[0,-0.4,0],out:0.01}); sp(g,0.07,0xe0425a,0,0.05,-0.16,{s:[1,0.6,1]}); },{flat:true});
col('u_schluessel',[0xe0425a],[[0x4db8a8],[0xf2c14e]]);
it('u_schirm','Regenschirm',0.22,1.3,g=>{ cy(g,0.02,0.02,1.2,0x5a5a66,0,0.65,0); cy(g,0.13,0.04,0.85,0x3a7ac0,0,0.62,0,{},8); cy(g,0.001,0.03,0.14,0x5a5a66,0,0.1,0,{r:[Math.PI,0,0]}); add(g,new T.TorusGeometry(0.08,0.025,6,12,Math.PI),0x8c5a32,0.08,1.25,0,{out:0.012}); });
col('u_schirm',[0x3a7ac0],[[0xe0425a],[0xf2c14e]]);
it('u_stiefel','Gummistiefel',0.42,0.7,g=>{ [-0.13,0.13].forEach(x=>{ bx(g,0.2,0.55,0.24,0x4f9a3f,x,0.34,-0.05); bx(g,0.22,0.14,0.42,0x4f9a3f,x,0.07,0.04); bx(g,0.22,0.05,0.26,0x3a7a2f,x,0.62,-0.05,{out:0.01}); }); });
col('u_stiefel',[0x4f9a3f,0x3a7a2f],[[0xf2c14e,0xd9a030],[0xe0425a,0xb8323c]]);
it('u_muetze','Bommelmütze',0.28,0.42,g=>{ add(g,new T.SphereGeometry(0.22,14,8,0,TAU,0,Math.PI/2),0xd8323c,0,0.08,0); cy(g,0.23,0.23,0.1,0xf4ece0,0,0.06,0,{},16); sp(g,0.09,0xf4ece0,0,0.32,0,{out:0.015}); });
col('u_muetze',[0xd8323c],[[0x3a7ac0],[0xf2c14e]]);
it('u_post','Briefstapel',0.32,0.16,g=>{ [0,1,2].forEach(i=>bx(g,0.5,0.035,0.34,i%2?0xf4ece0:0xe8dcc0,0.02*(i-1),0.02+i*0.04,0.015*i,{r:[0,(i-1)*0.12,0],out:0.01})); bx(g,0.1,0.012,0.12,0xe0425a,0.14,0.135,-0.07,{out:0}); },{flat:true});
col('u_post',[0xe0425a],[[0x3a7ac0],[0x4f9a3f]]);
it('u_windlicht','Windlicht',0.22,0.5,g=>{ cy(g,0.17,0.17,0.06,0x8c5a32,0,0.03,0,{},12); cy(g,0.15,0.15,0.36,0xdff4ff,0,0.24,0,{m:{transparent:true,opacity:0.45},out:0.012},12); cy(g,0.06,0.06,0.14,0xfff3d6,0,0.13,0,{out:0.01}); sp(g,0.035,0xffc860,0,0.24,0,{out:0,m:{emissive:0xffa840,emissiveIntensity:1}}); add(g,new T.TorusGeometry(0.1,0.015,5,12,Math.PI),0x8c5a32,0,0.44,0,{out:0}); },{fragile:true,shard:0xdff4ff});
col('u_windlicht',[0x8c5a32],[[0x2a2a3a],[0xd9a84a]]);
it('u_korb','Einkaufskorb',0.4,0.6,g=>{ cy(g,0.34,0.28,0.34,0xc8a060,0,0.17,0,{},10); [0.1,0.22].forEach(y=>add(g,new T.TorusGeometry(0.3-y*0.2,0.012,4,20),0x9a7440,0,y,0,{r:[RX,0,0],out:0})); add(g,new T.TorusGeometry(0.26,0.025,6,14,Math.PI),0x9a7440,0,0.34,0,{out:0.012}); sp(g,0.09,0xe0425a,0.1,0.34,0.05,{out:0.012}); sp(g,0.07,0xf2c14e,-0.1,0.33,-0.04,{s:[1.6,0.8,0.8],out:0.012}); });
col('u_korb',[0xc8a060,0x9a7440],[[0x8a9aba,0x5a6a8a],[0xd9778a,0xb05a6a]]);
it('u_sukkulente','Mini-Sukkulente',0.22,0.42,g=>{ cy(g,0.15,0.12,0.2,0xe8d8c8,0,0.1,0,{},10); cy(g,0.13,0.13,0.02,0x6a4a30,0,0.2,0,{out:0},10); for(let i=0;i<7;i++){ const q=i/7*TAU; sp(g,0.07,0x7ab88a,Math.cos(q)*0.07,0.27,Math.sin(q)*0.07,{s:[0.7,1.3,0.7],out:0.01}); } sp(g,0.06,0x9ad0a0,0,0.31,0,{out:0.01}); });
col('u_sukkulente',[0xe8d8c8],[[0xc0653a],[0x5a7aa8]]);
CATS.umzug={label:'Umzug',types:'u_schluessel,u_schirm,u_stiefel,u_muetze,u_post,u_windlicht,u_korb,u_sukkulente'};

/* eigene Möbel */
mobel('m_schuhbank','Schuhbank',2.2,0.9,1.0,(g,i)=>{
  [-1.02,1.02].forEach(x=>bx(g,0.14,0.85,0.85,0x8c5a32,x,0.43,0));
  bx(g,2.2,0.1,0.85,0x8c5a32,0,0.3,0); bx(g,2.2,0.1,0.85,0x8c5a32,0,0.82,0);
  if(i===2) for(let k=0;k<3;k++) bx(g,0.64,0.15,0.8,0x9ab0c8,-0.7+k*0.7,0.94,0,{out:0.02}); else bx(g,2.1,0.14,0.8,0x9ab0c8,0,0.94,0,{out:0.03});
  if(i===1) bx(g,2.2,0.6,0.1,0x8c5a32,0,1.3,-0.4);
},[[0.35,-0.95,0.95,-0.36,0.38,0.42,true],[1.01,-1.0,1.0,-0.3,0.38]],[0x8c5a32,0x9ab0c8],[[0xf4ece0,0xc8a0b0],[0x4a4458,0xd9a84a]]);
mobel('m_konsole','Flurkonsole',2.0,0.7,1.6,(g,i)=>{
  legs(g,2.0,0.7,1.45,0x6a4a38);
  bx(g,2.0,0.1,0.7,0xd9b07a,0,1.5,0); bx(g,1.8,0.06,0.55,0xd9b07a,0,0.35,0);
  if(i===1){ bx(g,1.8,0.22,0.6,0xb98650,0,1.33,0); sp(g,0.04,0xf2c14e,0,1.33,0.31,{out:0.01}); }
  if(i===2){ add(g,new T.TorusGeometry(0.45,0.05,6,18,Math.PI),0x6a4a38,0,1.56,-0.3); cy(g,0.4,0.4,0.02,0xcfeaff,0,1.56,-0.31,{r:[RX,0,0],out:0},20); }
},[[1.55,-0.9,0.9,-0.26,0.3],[0.38,-0.85,0.85,-0.25,0.25,1.0,true]],[0xd9b07a,0x6a4a38],[[0xf4ece0,0x8a9ad0],[0x5a3a28,0x3a2a20]]);

/* eigenes Tier: Welpe (verhält sich wie ein Hund, sieht aber anders aus) */
function makePuppy(){
  const g=new T.Group(), inner=new T.Group(); g.add(inner);
  const body=new T.Group(); body.position.y=0.38; inner.add(body);
  const fur=0xf2d2a0, dark=0xc8925a, light=0xfff0d8;
  sp(body,0.24,fur,0,0,0,{s:[0.9,0.85,1.35]}); sp(body,0.16,light,0,-0.08,0.12,{s:[0.9,0.7,1.3],out:0});
  const head=new T.Group(); head.position.set(0,0.2,0.36); body.add(head);
  sp(head,0.2,fur,0,0.02,0); sp(head,0.1,light,0,-0.05,0.15,{s:[1,0.75,0.9]}); sp(head,0.04,0x2a1f2a,0,0,0.24,{out:0.01});
  [-0.08,0.08].forEach(x=>{ sp(head,0.035,0x2a1f2a,x,0.07,0.16,{out:0.01}); sp(head,0.01,0xffffff,x+0.01,0.085,0.19,{out:0}); });
  [-1,1].forEach(k=>sp(head,0.1,dark,k*0.19,-0.03,-0.02,{s:[0.4,1.3,0.8],out:0.02}));
  sp(head,0.04,0xff8fa3,0,-0.12,0.17,{s:[1,0.5,1],out:0});
  add(body,new T.TorusGeometry(0.17,0.025,6,16),0x4db8a8,0,0.1,0.28,{out:0.015}); sp(body,0.035,0xffd86b,0,-0.05,0.4,{out:0.01});
  const tail=new T.Group(); tail.position.set(0,0.1,-0.3); tail.rotation.x=-0.7; body.add(tail); sp(tail,0.07,fur,0,0.1,0,{s:[0.8,1.6,0.8]});
  const legs_=[]; [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([sx,sz])=>{ const lg=new T.Group(); lg.position.set(sx*0.13,-0.14,sz*0.2); body.add(lg); cy(lg,0.06,0.055,0.2,fur,0,-0.08,0,{out:0.02}); sp(lg,0.07,light,0,-0.18,0.03,{s:[1,0.7,1.3],out:0.02}); legs_.push(lg); });
  return {g,inner,body,head,tail,legs:legs_};
}
const _spawnActor=spawnActor;
spawnActor=function(kind){
  if(kind!=='welpe'){ _spawnActor(kind); return; }
  _spawnActor('dog'); const a=actors[actors.length-1]; scene.remove(a.g);
  Object.assign(a,makePuppy(),{name:'Welpe',rad:0.3}); a.g.userData.actor=a; placeActor(a); scene.add(a.g);
};

function buildFlur(a){
  a.chirp=0; a.next=3; a.ring=0;
  const W=polyShell({pts:[[-5.2,-3.8],[5.2,-3.8],[5.2,3.8],[-5.2,3.8]],h:4.0,tile:2.4,slab:0x4a3f6a,wallBase:0xe8e0d0,trim:0x8c6a4a,skirt:0xb08a62,
    floor(g){ for(let r=0;r<8;r++) for(let c=0;c<4;c++){ g.fillStyle=['#c89a68','#bf8f5c','#d2a674','#b88a58'][(r+c*3)%4]; const x=c*16+(r%2?8:0); g.fillRect(x%64,r*8,16,8); if(x+16>64) g.fillRect(0,r*8,x+16-64,8); g.fillStyle='rgba(70,40,20,.35)'; g.fillRect(x%64,r*8,1,8); g.fillRect(0,r*8,64,1); } },
    wall(c){ c.fillStyle='#e6dccb'; c.fillRect(0,0,32,64); c.fillStyle='#dbcfba'; for(let y=6;y<64;y+=12) c.fillRect(0,y,32,1); }});
  const B=W[0];
  // Haustür mit Klingel
  bx(B.f,2.0,3.3,0.14,0x8c6a4a,-2.6,1.65,0.05); bx(B.f,1.7,3.05,0.12,0x4a7a9a,-2.6,1.53,0.12);
  bx(B.f,0.7,0.8,0.02,0xcfeaff,-2.6,2.4,0.19,{out:0}); sp(B.f,0.07,0xf2c14e,-2.05,1.45,0.22,{out:0.01});
  const bell=new T.Group(); bell.position.set(-1.25,1.7,0.08); B.f.add(bell); hot('klingel',bell);
  bx(bell,0.26,0.36,0.06,0xf4ece0,0,0,0); sp(bell,0.06,0xf2c14e,0,0,0.05,{out:0.01}); a.bell=bell;
  B.block(-3.7,-1.0,0,3.4);
  // Fenster zur Straße: Wolken ziehen, Baum wiegt sich, ab und zu fliegt ein Vogel vorbei
  const view=liveCanvas(96,96,(g,w,h,s)=>{
    g.fillStyle='#9fd0f0'; g.fillRect(0,0,w,h); g.fillStyle='#ffffff'; const cx=(s*4)%(w+40)-20; g.fillRect(cx,14,22,7); g.fillRect(cx+5,10,12,5); g.fillRect((cx+60)%(w+40)-20,26,16,5);
    g.fillStyle='#7ab86a'; g.fillRect(0,h*0.72,w,h*0.28); g.fillStyle='#e8a07a'; g.fillRect(8,42,30,30); g.fillStyle='#c0653a'; g.fillRect(4,36,38,8); g.fillStyle='#ffe8a0'; g.fillRect(14,52,7,7); g.fillRect(27,52,7,7);
    g.fillStyle='#6a4a30'; g.fillRect(70,46,5,26); g.fillStyle='#4f9a3f'; const d=Math.sin(s*1.2)*2; g.beginPath(); g.arc(72+d,42,13,0,TAU); g.fill();
    if(a.chirp>0){ const u=1-a.chirp, bx_=u*w, by=30-Math.sin(u*9)*4; g.fillStyle='#3a3a4a'; g.fillRect(bx_,by,4,2); g.fillRect(bx_+1,by-2+(Math.floor(s*8)%2)*3,2,2); }
  });
  const L=W[3], u=2.45; bx(L.f,2.2,2.0,0.12,0xf4ece0,u,2.3,0.04,{cast:false,out:0.03});
  const pane=new T.Mesh(new T.PlaneGeometry(1.9,1.7),new T.MeshBasicMaterial({map:view.t})); pane.position.set(u,2.3,0.11); L.f.add(pane); hot('fenster',pane);
  bx(L.f,0.08,1.7,0.05,0xf4ece0,u,2.3,0.13,{out:0,cast:false}); bx(L.f,2.4,0.1,0.3,0xf4ece0,u,1.28,0.15,{out:0.02}); L.block(u-1.2,u+1.2,1.2,3.4);
  // feste Möbel: Flurschrank und Kommode
  cabinet(unit('flurschrank','Flurschrank',-4.6,0.4,'E',2.4,1.0),{y1:3.0,color:0xb08a62,inner:0x8c6a4a,door:0xd8c0a0,shelves:[0.14,1.1,2.0],tag:'flur',top:'ablage'});
  drawers(unit('kommode','Kommode',2.4,-3.25,'S',2.4,1.0),{h:1.3,color:0xb08a62,front:0xd8c0a0,rows:2,cols:2,top:'ablage'});
  // Fußmatte vor der Tür
  buildRug({x0:-3.5,x1:-1.7,z0:-3.0,z1:-1.9},(g,w,h)=>{ g.fillStyle='#8a6a4a'; g.fillRect(0,0,w,h); g.fillStyle='#a8845a'; for(let x=2;x<w;x+=4) g.fillRect(x,2,2,h-4); },0x6a4a30);
  buildBox(1.4,1.6);
}
LEVELS.push({title:'Tutorial: Umzugstag',actor:'welpe',bg:'#4a4070,#2a2348,#161228',hint:'',items:[]});
register(TUT,{build:buildFlur,
  items:'u_schluessel,u_schirm,u_stiefel,u_muetze,u_post,u_windlicht,u_korb,u_sukkulente,m_schuhbank,m_konsole',
  hint:'Dein erster Tag in der neuen Wohnung. Klingel und Fenster kann man anklicken.', actor:'welpe', bg:'#4a4070,#2a2348,#161228',
  glows(add_){ for(const i of items) if(i.type==='u_windlicht'&&isOn(i)) add_(i.x,i.y+0.5,i.z,0xffb060,0.5); },
  update(dt,a){
    a.chirp=Math.max(0,a.chirp-dt*0.35); a.ring=Math.max(0,a.ring-dt*2); a.bell.scale.setScalar(1+a.ring*0.15);
    a.next-=dt; if(a.next<=0){ a.next=rnd(5,11); if(!quiet()){ a.chirp=1; [2093,2349,2637].forEach((f,i)=>tone('sine',f,f*1.06,0.09,0.012,i*0.11)); } }
  },
  tap(k,a){
    if(k==='klingel'){ a.ring=1; tone('sine',659,null,0.9,0.16); tone('sine',523,null,1.2,0.16,0.45); for(const p of actors) if(p.kind!=='vac') cheer(p,'❗'); }
    else if(k==='fenster'){ a.chirp=1; [2093,2637,2349,2794].forEach((f,i)=>tone('sine',f,f*1.08,0.1,0.05,i*0.12)); }
  }});
KIT.palette(TUT,[['Salbei',0x8fb08a],['Senf',0xd9b040],['Taubenblau',0x6a8ab0],['Rosé',0xe0a0a8]]);
// im Tutorial gibt es genau zwei Kisten: Umzug und Möbel
const _makeBoxes=makeBoxes;
makeBoxes=function(list){
  if(levelIdx!==TUT) return _makeBoxes(list);
  boxes.length=0; for(const cat of ['umzug','moebel']){ const s=boxSpot(); addBox(s.x,s.z,cat); }
};
// keine Sticker im Tutorial
const _award=award;
award=function(id){ if(levelIdx===TUT) return; _award(id); };

/* =========================================================
   Tutorial-Ablauf
   ========================================================= */
let tut=null, ev={}, base={};
const STEPS=[
  {t:'Öffne die Kiste',pc:'Klick auf die Umzugskiste.',tab:'Tippe mit dem Stift auf die Umzugskiste.',chk:[[null,()=>ev.box]]},
  {t:'Pack etwas aus',pc:'Zieh ein Ding aus der Kiste und lass es los – auf dem Boden, im Schrank oder auf der Kommode. Oder: einmal klicken nimmt es in die Hand, nochmal klicken legt es ab.',
   tab:'Zieh ein Ding mit dem Stift heraus und heb den Stift ab. Oder: kurz antippen nimmt es in die Hand, nochmal tippen legt es ab.',chk:[[null,()=>ev.place]]},
  {t:'Dreh etwas',pc:'Heb ein Ding auf und halte R gedrückt. Über einem Fach dreht R in Stufen.',tab:'Heb ein Ding auf und tippe unten links auf ⟲ oder ⟳.',chk:[[null,()=>ev.turn]]},
  {t:'Schau in den Flurschrank',pc:'Klick auf den Flurschrank oder die Kommode: sie kommen nah heran und gehen auf. Unten bringt dich „✕ Zurück“ (oder Esc) wieder raus.',
   tab:'Tippe mit dem Stift auf den Flurschrank oder die Kommode: sie kommen nah heran und gehen auf. Unten bringt dich „✕ Zurück“ wieder raus.',chk:[['öffnen',()=>ev.open],['zurück',()=>ev.open&&!HSM_NAH.focus]]},
  {t:'Stell ein Möbel auf',pc:'Öffne die Möbel-Kiste und hol ein Möbel heraus. Beim Tragen dreht R, F wechselt Form und Farbe. Dann abstellen.',
   tab:'Öffne die Möbel-Kiste und hol ein Möbel heraus. Beim Tragen: ⟲ ⟳ drehen, 🎨 wechselt Form und Farbe. Dann abstellen.',chk:[['Form/Farbe gewechselt',()=>ev.variant],['aufgestellt',()=>KIT.placed.length>base.placed]]},
  {t:'Gib einem Möbel eine neue Farbe',pc:'Zeig mit der Maus auf den Flurschrank oder die Kommode und drück F.',tab:'Tippe mit dem Stift auf den Flurschrank oder die Kommode, dann auf 🎨.',chk:[[null,()=>ev.tint]]},
  {t:'Schau dich um',pc:'Mausrad zoomt, leeren Boden ziehen verschiebt die Ansicht, Q oder E gedrückt halten dreht den Raum.',
   tab:'Zwei Finger spreizen zoomt, zwei Finger drehen den Raum, ein Finger verschiebt die Ansicht.',chk:[['zoomen',()=>ev.zoom],['drehen',()=>ev.rot],['verschieben',()=>ev.pan]]},
  {t:'Begrüß den Welpen',pc:'Klick auf den Welpen, um ihn zu streicheln. Halt ihn gedrückt und zieh, um ihn zu tragen.',
   tab:'Tippe den Welpen an, um ihn zu streicheln. Halte den Stift auf ihm und zieh, um ihn zu tragen.',chk:[['streicheln',()=>ev.pet],['tragen',()=>ev.carry]]},
  {t:'Gib ihm ein Leckerli',pc:'Rechtsklick auf den Boden legt ein Leckerli hin.',tab:'Drück mit einem Finger lange auf den Boden.',chk:[[null,()=>ev.treat]]},
  {t:'Mach etwas rückgängig',pc:'Leg ein Ding ab und drück dann Strg+Z – es geht zurück.',tab:'Leg ein Ding ab und tippe dann unten links auf ↶ – es geht zurück.',chk:[[null,()=>ev.undo]]},
  {t:'Räum alles ein',pc:'Pack den Rest aus und räum alles ein. Am Ende fliegen die leeren Kisten von allein weg.',tab:'Pack den Rest aus und räum alles ein. Am Ende fliegen die leeren Kisten von allein weg.',chk:[[null,()=>ev.fertig]]},
];
const card=document.createElement('div'); card.id='tut'; card.className='panel'; card.hidden=true; document.body.appendChild(card);
function beginStep(i){
  tut.i=i; tut.ok=false; ev={};
  base={zoom:zoomT,az:azT,home:KIT.home.clone(),pets:S.pets,treats:S.treats,placed:KIT.placed.length,on:items.filter(i=>isOn(i)&&i.baseSurf).length,undo:window.HSM_UNDONE||0,
        tint:JSON.stringify((S.levels[TUT]&&S.levels[TUT].tint)||{}),drag:null,dragTurn:0,dragV:0};
  drawCard();
}
function drawCard(){
  const s=STEPS[tut.i];
  card.innerHTML=''; card.hidden=false; card.classList.toggle('ok',tut.ok);
  const h=(cls,txt,tag)=>{ const e=document.createElement(tag||'div'); e.className=cls; e.textContent=txt; card.appendChild(e); return e; };
  h('tk','Tutorial · Schritt '+(tut.i+1)+' von '+STEPS.length);
  h('tt',s.t); h('tx',touchy()?s.tab:s.pc);
  if(s.chk.some(c=>c[0])){ const row=h('tc',''); for(const [name,f] of s.chk) if(name){ const e=document.createElement('span'); e.textContent=(f()?'✅ ':'⬜ ')+name; e.className=f()?'ok':''; row.appendChild(e); } }
  const skip=h('skip','Tutorial überspringen','button'); skip.onclick=()=>endTutorial(false);
  tut.key=s.chk.map(c=>!!c[1]()).join()+touchy();
}
function finishCard(){
  card.innerHTML=''; card.hidden=false; card.classList.add('ok');
  const e=(cls,txt,tag)=>{ const x=document.createElement(tag||'div'); x.className=cls; x.textContent=txt; card.appendChild(x); return x; };
  e('tk','Tutorial geschafft'); e('tt','🎉 Willkommen zuhause!');
  e('tx','Du kennst jetzt alles. Im Menü (☰'+(touchy()?'':' oder Esc')+') findest du Kapitel, Spielstände und dieses Tutorial.');
  const go=e('go',"Los geht's",'button'); go.onclick=()=>endTutorial(true);
}
function startTutorial(){
  closeMenu();
  const back=tut?tut.back:(levelIdx===TUT?0:levelIdx);
  tut={i:0,back,done:false};
  delete S.levels[TUT]; if(window.HSM_FERTIG) HSM_FERTIG.reset(TUT);
  document.body.classList.add('tut');
  loadLevel(TUT); beginStep(0);
}
function endTutorial(done){
  ls.set(TDONE,'1');
  const back=tut?tut.back:0; tut=null; card.hidden=true; document.body.classList.remove('tut');
  if(levelIdx===TUT) loadLevel(back);
  delete S.levels[TUT]; persist();
}
function trackTutorial(){
  if(!tut||tut.done||levelIdx!==TUT) return;
  if(Math.abs(Math.log(zoomT/base.zoom))>0.09) ev.zoom=true;
  if(Math.abs(azT-base.az)>0.35) ev.rot=true;
  if(KIT.home.distanceTo(base.home)>0.8) ev.pan=true;
  if(S.pets>base.pets) ev.pet=true;
  if(petDrag) ev.carry=true;
  if(S.treats>base.treats) ev.treat=true;
  if((window.HSM_UNDONE||0)>base.undo) ev.undo=true;
  if(JSON.stringify((S.levels[TUT]&&S.levels[TUT].tint)||{})!==base.tint) ev.tint=true;
  if(items.filter(i=>isOn(i)&&i.baseSurf).length>base.on) ev.place=true;
  const f=window.HSM_FERTIG&&HSM_FERTIG.fotos[TUT]; if(f&&f.fertig) ev.fertig=true;
  if(dragging){
    const d=dragging.item;
    if(base.drag!==d){ base.drag=d; base.dragTurn=d.turn; base.dragV=d.v; base.dragFace=d.face; }
    if(Math.abs(d.turn-base.dragTurn)>0.3||d.face!==base.dragFace) ev.turn=true;
    if(d.def.mobel&&d.v!==base.dragV) ev.variant=true;
  } else base.drag=null;
  const s=STEPS[tut.i], ok=s.chk.every(c=>c[1]());
  if(ok&&!tut.ok){
    tut.ok=true; drawCard(); [784,988,1175].forEach((f,i)=>tone('sine',f,null,0.5,0.06,i*0.09));
    const i=tut.i; setTimeout(()=>{ if(!tut||tut.i!==i) return; if(i+1<STEPS.length) beginStep(i+1); else { tut.done=true; finishCard(); } },i+1<STEPS.length?1100:2600);
  } else if(!tut.ok){ const k=s.chk.map(c=>!!c[1]()).join()+touchy(); if(k!==tut.key) drawCard(); }
}
const _openBox=openBox; openBox=function(b){ if(tut) ev.box=true; return _openBox(b); };
const _rotateSlot=rotateSlot; rotateSlot=function(d){ if(tut&&(dragging||true)) ev.turn=true; return _rotateSlot(d); };
const _setOpen=setOpen; setOpen=function(c,v){ if(tut&&v) ev.open=true; return _setOpen(c,v); };
// das Tutorial verändert den eigentlichen Spielstand nicht: der zuletzt gespielte Raum bleibt gemerkt
const _saveGame=saveGame;
saveGame=function(){ _saveGame(); if(levelIdx===TUT&&loaded){ S.level=tut?tut.back:0; persist(); } };
const _loadLevel=loadLevel;
loadLevel=function(n){
  if(tut&&n!==TUT){ ls.set(TDONE,'1'); tut=null; card.hidden=true; document.body.classList.remove('tut'); }
  _loadLevel(n);
};

/* =========================================================
   Hauptmenü
   ========================================================= */
const menu=document.createElement('div'); menu.id='menu'; menu.hidden=true; document.body.appendChild(menu);
let open=false, view='main', confirmDel=0;
const css=document.createElement('style');
css.textContent=`
#menu{position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;overflow:auto;
  background:radial-gradient(ellipse at 50% 45%,rgba(28,22,48,.15) 0%,rgba(20,15,36,.72) 75%);backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);
  padding:calc(16px + env(safe-area-inset-top)) 16px calc(16px + env(safe-area-inset-bottom));box-sizing:border-box;touch-action:manipulation}
#menu[hidden]{display:none}
#menu .mbox{display:flex;flex-direction:column;align-items:stretch;gap:12px;width:min(360px,88vw);margin:auto}
#menu .wide{width:min(940px,94vw)}
#menu h1{font:900 46px/1.02 "Nunito","Segoe UI",system-ui,sans-serif;text-align:center;margin:0 0 2px;color:#fff3d6;letter-spacing:.5px;
  text-shadow:0 3px 0 #b49cf0,0 6px 0 #6a54a8,0 9px 0 #1b1432,0 0 30px rgba(255,216,107,.35)}
#menu h2{font-size:24px;margin:0;color:#fff3d6;text-shadow:0 2px 0 #1b1432}
#menu .sub{text-align:center;margin:4px 0 10px;color:#e4dbff;font-size:14px;font-weight:700;text-shadow:0 1px 3px #1b1432}
#menu button{font-size:18px;padding:13px 18px;border-radius:14px;box-shadow:0 4px 0 #9d8bd6}
#menu button:disabled{opacity:.45;cursor:default}
#menu button.big{background:#ffd86b;box-shadow:0 4px 0 #c79a2a;font-size:22px;padding:15px 18px}
#menu .row{display:flex;gap:10px} #menu .row button{flex:1;font-size:15px;padding:10px}
#menu .ver{text-align:center;font-size:11px;opacity:.55;margin-top:2px}
#menu .top{display:flex;align-items:center;gap:14px;margin-bottom:6px} #menu .top button{font-size:15px;padding:9px 14px}
#menu .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px}
#menu .card{background:rgba(30,22,52,.93);border:2px solid #8f7ccf;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px;position:relative}
#menu .card.on{border-color:#ffd86b}
#menu .pic{height:120px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:52px;background-size:cover;background-position:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
#menu .card b{font-size:17px} #menu .card small{font-size:13px;color:#d5c9f5;line-height:1.45}
#menu .rooms{display:grid;grid-template-columns:1fr;gap:6px}
#menu .rooms button{font-size:14px;padding:8px 10px;text-align:left;display:flex;justify-content:space-between}
#menu .rooms button.cur{background:#ffd86b;box-shadow:0 3px 0 #c79a2a}
#menu .lock{position:absolute;inset:0;border-radius:14px;background:rgba(20,15,36,.72);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;gap:6px;font-weight:800}
#menu .lock span{font-size:44px}
#menu .acts{display:flex;gap:8px;margin-top:auto} #menu .acts button{flex:1;font-size:15px;padding:10px}
#menu .acts button.del{flex:0 0 auto;background:#ffd0d8;box-shadow:0 3px 0 #c07a8a}
#menu .acts button.del.sure{flex:1;background:#e0425a;color:#fff;box-shadow:0 3px 0 #8a1f33}
#menu .test{align-self:center;font-size:13px;padding:7px 12px;opacity:.85}
#menu .reset{margin-top:4px;font-size:12px;padding:6px 11px;opacity:.7} #menu .reset.sure{opacity:1;background:#e0425a;color:#fff;box-shadow:0 3px 0 #8a1f33}
body.menu #tl,body.menu #tr,body.menu #hand,body.menu #tip,body.menu .mood,body.menu #nah,body.menu #tut,body.menu .toast,body.menu #album{display:none!important}
#bMenu{font-size:15px;padding:3px 9px;margin-right:4px;align-self:center}
#tut{left:50%;top:calc(12px + env(safe-area-inset-top));transform:translateX(-50%);z-index:8;width:min(540px,calc(100vw - 32px));box-sizing:border-box;padding:11px 16px 13px;line-height:1.4;border-color:#ffd86b}
#tut .tk{font-size:11px;font-weight:800;opacity:.7;letter-spacing:.5px;text-transform:uppercase;padding-right:150px}
#tut .tt{font-size:20px;font-weight:900;color:#ffd86b;margin:2px 0 3px}
#tut .tx{font-size:14px;color:#f1e8ff}
#tut .tc{display:flex;flex-wrap:wrap;gap:14px;margin-top:7px;font-size:13px;font-weight:800;opacity:.9} #tut .tc .ok{color:#8dffb0}
#tut .skip{position:absolute;right:10px;top:9px;font-size:11px;padding:4px 9px;box-shadow:0 2px 0 #9d8bd6;opacity:.8}
#tut .go{margin-top:10px;font-size:17px;padding:10px 20px;background:#ffd86b;box-shadow:0 4px 0 #c79a2a}
#tut.ok .tt::after{content:' ✓';color:#8dffb0}
body.tut .toast{margin-top:132px}
@media (max-width:700px){ #menu h1{font-size:34px} }
`;
document.head.appendChild(css);

const doneRooms=s=>[0,1,2,3,4,5,6,7,8,9].filter(n=>s&&s.stickers&&s.stickers['done'+n]).length;
const chapterOf=n=>n>=CH2&&n<CH2+5?2:1;
function slotData(n){
  if(n===+SLOT) return S;
  try{ return JSON.parse(ls.get('hsm-save-'+n)); }catch(e){ return null; }
}
const hasProgress=s=>!!s&&(Object.entries(s.levels||{}).some(([k,l])=>+k!==TUT&&l&&((l.items&&l.items.length)||(l.mobel&&l.mobel.length)))||Object.keys(s.stickers||{}).length>0);
function thumb(){
  if(!loaded) return;
  try{
    renderer.render(scene,camera);
    const W=260, H=Math.round(W*innerHeight/innerWidth), c=document.createElement('canvas'); c.width=W; c.height=H;
    const g=c.getContext('2d'), col_=LEVELS[levelIdx].bg.split(','); g.fillStyle=col_[1]; g.fillRect(0,0,W,H); g.drawImage(canvas,0,0,W,H);
    const lv=levelIdx===TUT?(tut?tut.back:S.level):levelIdx;
    if(levelIdx!==TUT) ls.set('hsm-info-'+SLOT,JSON.stringify({img:c.toDataURL('image/jpeg',0.72),date:new Date().toLocaleDateString('de-DE'),level:lv}));
  }catch(e){}
}
addEventListener('pagehide',thumb);
document.addEventListener('visibilitychange',()=>{ if(document.hidden) thumb(); });

function el(tag,cls,txt,parent){ const e=document.createElement(tag); if(cls) e.className=cls; if(txt!==undefined) e.textContent=txt; if(parent) parent.appendChild(e); return e; }
function btn(txt,fn,parent,cls){ const b=el('button',cls||'',txt,parent); b.onclick=e=>{ e.stopPropagation(); audioInit(); sfx.pop(); fn(b); }; return b; }
function render(){
  menu.innerHTML='';
  if(view==='kapitel') return renderChapters();
  if(view==='slots') return renderSlots();
  const box=el('div','mbox',undefined,menu);
  el('h1','','Home Sweet Mess',box);
  const cur=levelIdx===TUT?(tut?tut.back:S.level):levelIdx;
  el('p','sub','Spielstand '+SLOT+' · Kapitel '+chapterOf(cur)+' · '+roomTitle(cur),box);
  const fresh=!hasProgress(S);
  btn(tut?'▶ Weiter im Tutorial':fresh?'▶ Spielen':'▶ Weiterspielen',play,box,'big');
  btn('📖 Kapitel',()=>{ view='kapitel'; render(); },box);
  btn('💾 Spielstände',()=>{ view='slots'; confirmDel=0; render(); },box);
  btn('🎓 Tutorial',startTutorial,box);
  const row=el('div','row',undefined,box);
  const ton=btn(muted?'🔇 Ton aus':'🔊 Ton an',()=>{ setMuted(!muted); ton.textContent=muted?'🔇 Ton aus':'🔊 Ton an'; },row);
  const mus=btn(S.music?'🎵 Musik an':'🎵 Musik aus',()=>{ $('bMusic').click(); mus.textContent=S.music?'🎵 Musik an':'🎵 Musik aus'; },row);
  // TEST: alles löschen, als hätte man die Seite noch nie geöffnet
  const rs=btn('🧹 Alles zurücksetzen (Test)',()=>{
    if(!rs.classList.contains('sure')){ rs.classList.add('sure'); rs.textContent='Wirklich alles löschen? Nochmal klicken'; return; }
    resetAll();
  },box,'test reset');
  el('div','ver',$('ver').textContent,box);
}
function head(box,title){ const t=el('div','top',undefined,box); btn('← Zurück',()=>{ view='main'; render(); },t); el('h2','',title,t); }
function renderChapters(){
  const box=el('div','mbox wide',undefined,menu); head(box,'Kapitel');
  const cards=el('div','cards',undefined,box);
  const chap=[{n:1,name:'Die 2000er',from:0,emoji:'🏠',open:true},{n:2,name:'Die Ritterburg',from:CH2,emoji:'🏰',open:!!S.travelled}];
  const fotos=(window.HSM_FERTIG&&HSM_FERTIG.fotos)||{};
  for(const c of chap){
    const k=el('div','card'+(chapterOf(levelIdx)===c.n&&levelIdx!==TUT?' on':''),undefined,cards);
    const pic=el('div','pic',c.emoji,k), bg=LEVELS[c.from].bg.split(',');
    const shot=[0,1,2,3,4].map(i=>fotos[c.from+i]).find(f=>f&&f.img);
    if(shot){ pic.textContent=''; pic.style.backgroundImage='url('+shot.img+')'; } else pic.style.background='radial-gradient(circle,'+bg[0]+','+bg[2]+')';
    el('b','','Kapitel '+c.n+' · '+c.name,k);
    const dn=[0,1,2,3,4].filter(i=>S.stickers['done'+(c.from+i)]).length;
    el('small','',dn+' von 5 Räumen fertig eingeräumt',k);
    const rooms=el('div','rooms',undefined,k);
    for(let i=0;i<5;i++){ const n=c.from+i;
      const b=btn('',()=>{ closeMenu(); if(levelIdx!==n) loadLevel(n); },rooms,n===levelIdx?'cur':'');
      el('span','',(i+1)+' · '+roomTitle(n),b); el('span','',S.stickers['done'+n]?'✓':'',b); b.disabled=!c.open; }
    if(!c.open){ const l=el('div','lock',undefined,k); el('span','','🔒',l); el('div','','Räum erst alle Räume der 2000er fertig ein.',l); }
  }
  if(!S.travelled) btn('🔓 Kapitel 2 freischalten (Test)',()=>{ S.travelled=true; persist(); render(); },box,'test');
}
function renderSlots(){
  const box=el('div','mbox wide',undefined,menu); head(box,'Spielstände');
  const cards=el('div','cards',undefined,box);
  for(let n=1;n<=3;n++){
    const s=slotData(n), act=n===+SLOT, has=hasProgress(s);
    let info=null; try{ info=JSON.parse(ls.get('hsm-info-'+n)); }catch(e){}
    const k=el('div','card'+(act?' on':''),undefined,cards);
    const pic=el('div','pic',has?'🏠':'✨',k);
    if(info&&info.img&&has){ pic.textContent=''; pic.style.backgroundImage='url('+info.img+')'; } else pic.style.background='radial-gradient(circle,#4a3a78,#1c1630)';
    el('b','','Spielstand '+n+(act?' · aktiv':''),k);
    if(has){ const lv=act?(levelIdx===TUT?(tut?tut.back:S.level):levelIdx):(LEVELS[s.level]&&s.level!==TUT?s.level:0);
      el('small','','Kapitel '+chapterOf(lv)+' · '+roomTitle(lv)+'\n',k);
      el('small','',doneRooms(s)+' von 10 Räumen fertig'+(info&&info.date?' · zuletzt '+info.date:''),k); }
    else el('small','','Leer – hier beginnt ein neues Zuhause.',k);
    const acts=el('div','acts',undefined,k);
    if(act) btn('▶ Weiterspielen',play,acts);
    else btn(has?'Laden':'Neu beginnen',()=>switchSlot(n),acts);
    if(has||act&&ls.get('hsm-save-'+n)){ const d=btn(confirmDel===n?'Wirklich löschen?':'🗑',()=>{ if(confirmDel!==n){ confirmDel=n; render(); return; } deleteSlot(n); },acts,'del'+(confirmDel===n?' sure':'')); d.title='Spielstand löschen'; }
  }
}
function play(){ closeMenu(); if(!tut&&!ls.get(TDONE)&&!hasProgress(S)) startTutorial(); }
function switchSlot(n){
  saveGame(); thumb(); ls.set('hsm-slot',String(n)); try{ sessionStorage.setItem('hsm-direkt','1'); }catch(e){}
  loaded=false; location.reload();
}
function deleteSlot(n){
  confirmDel=0;
  for(const k of ['hsm-save-','hsm-fotos-','hsm-info-']) ls.del(k+n);
  if(n===+SLOT){ loaded=false; window.persist=()=>{}; try{ sessionStorage.setItem('hsm-view','slots'); }catch(e){} location.reload(); return; }
  render();
}
function resetAll(){
  loaded=false; window.persist=()=>{};
  try{ for(const k of Object.keys(localStorage)) if(k.startsWith('hsm-')) localStorage.removeItem(k); }catch(e){}
  try{ sessionStorage.clear(); }catch(e){}
  location.reload();
}
function openMenu(v){
  if(dragging) cancelDrag(); if(petDrag) dropActor(); thumb();
  open=true; view=v||'main'; confirmDel=0; render(); menu.hidden=false; document.body.classList.add('menu');
}
function closeMenu(){ open=false; menu.hidden=true; document.body.classList.remove('menu'); }
window.HSM_MENU={open:openMenu,close:closeMenu,tutorial:startTutorial,get isOpen(){ return open; },get tut(){ return tut; }};

// ☰ im Spiel
{ const b=document.createElement('button'); b.id='bMenu'; b.textContent='☰'; b.title='Hauptmenü'+(TABLET?'':' (Esc)');
  b.addEventListener('click',e=>{ e.stopPropagation(); audioInit(); openMenu(); }); $('tlhead').insertBefore(b,$('tlhead').firstChild); }
// Esc öffnet und schließt das Menü (wenn gerade nichts getragen wird)
window.HSM_KEYGATE=e=>{
  if(open){ if(e.key==='Escape'){ if(view!=='main'){ view='main'; render(); } else closeMenu(); } return true; }
  if(e.key==='Escape'&&!dragging&&!petDrag&&!boxDrag&&!HSM_NAH.focus&&$('album').hidden){ openMenu(); return true; }
  return false;
};
// lebendiger Raum: im Menü dreht sich die Ansicht ganz langsam
let lastT=performance.now();
function loop(now){
  requestAnimationFrame(loop); const dt=Math.min(0.05,(now-lastT)/1000); lastT=now;
  if(open) azT+=dt*0.07;
  trackTutorial();
}
requestAnimationFrame(loop);

/* ---------- Start ---------- */
if(S.level===TUT||!LEVELS[S.level]) S.level=0;
delete S.levels[TUT];
let direkt=null, startView=null;
try{ direkt=sessionStorage.getItem('hsm-direkt'); sessionStorage.removeItem('hsm-direkt'); startView=sessionStorage.getItem('hsm-view'); sessionStorage.removeItem('hsm-view'); }catch(e){}
if(direkt){ setTimeout(()=>{ if(!ls.get(TDONE)&&!hasProgress(S)) startTutorial(); },300); }
else { open=true; view=startView||'main'; menu.hidden=false; document.body.classList.add('menu'); setTimeout(render,0); }
})();
