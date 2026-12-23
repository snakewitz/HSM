'use strict';
/* =========================================================
   Hauptmenü: Weiterspielen, Kapitel, drei Spielstände, Tutorial
   Tutorial: eigenes kleines Level „Umzugstag“ (Flur mit Welpe),
   bringt Schritt für Schritt alle Steuerungen bei – für Maus und für Stift/Finger
   ========================================================= */
(()=>{
const $=id=>document.getElementById(id);
const {register,mobel,it,col,legs,hot,liveCanvas,polyShell,quiet}=KIT;
const RX=Math.PI/2, TUT=TUTORIAL;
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
LEVELS[TUT]={title:'Tutorial: Umzugstag',actor:'welpe',bg:'#4a4070,#2a2348,#161228',hint:'',items:[]};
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
   Tutorial-Ablauf: ein Zeiger (am iPad ein Stift) macht jeden Schritt
   kurz im Raum vor, dann probiert man es selbst
   - die Vorführung schickt echte Klicks/Tasten ans Spiel und setzt danach alles zurück
   - sie wiederholt sich, bis man selbst klickt oder tippt; ▶ zeigt sie nochmal
   ========================================================= */
let tut=null, ev={}, base={}, run=null;
const STEPS=[
  {t:'Kiste öffnen',chk:[[null,()=>ev.box]],demo:dBox},
  {t:'Auspacken',chk:[[null,()=>ev.place]],demo:dUnpack},
  {t:'Drehen',chk:[[null,()=>ev.turn]],demo:dTurn},
  {t:'Schrank öffnen',chk:[['auf',()=>ev.open],['reinschauen',()=>ev.look],['zu',()=>ev.look&&!HSM_NAH.focus]],demo:dCabinet},
  {t:'Möbel aufstellen',chk:[['Variante',()=>ev.variant],['aufgestellt',()=>KIT.placed.length>base.placed]],demo:dMobel},
  {t:'Neue Farbe',chk:[[null,()=>ev.tint]],demo:dTint},
  {t:'Umschauen',chk:[['zoomen',()=>ev.zoom],['drehen',()=>ev.rot],['schieben',()=>ev.pan]],demo:dCam},
  {t:'Welpe begrüßen',chk:[['streicheln',()=>ev.pet],['tragen',()=>ev.carry]],demo:dPet},
  {t:'Leckerli geben',chk:[[null,()=>ev.treat]],demo:dTreat},
  {t:'Rückgängig',chk:[[null,()=>ev.undo]],demo:dUndo},
  {t:'Alles einräumen',chk:[[null,()=>ev.fertig]],demo:null},
];
const card=document.createElement('div'); card.id='tut'; card.className='panel'; card.hidden=true; document.body.appendChild(card);
const snap=()=>({zoom:zoomT,az:azT,home:KIT.home.clone(),pets:S.pets,treats:S.treats,placed:KIT.placed.length,on:items.filter(i=>isOn(i)&&i.baseSurf).length,undo:window.HSM_UNDONE||0,
  tint:JSON.stringify((S.levels[TUT]&&S.levels[TUT].tint)||{}),drag:null});
function beginStep(i){
  stopDemo(); tut.i=i; tut.ok=false; tut.tried=false; ev={}; base=snap(); drawCard();
  setTimeout(()=>{ if(tut&&tut.i===i&&!tut.tried&&!tut.ok) startDemo(); },700);
}
function drawCard(){
  const s=STEPS[tut.i];
  card.innerHTML=''; card.hidden=false; card.classList.toggle('ok',tut.ok);
  const h=(cls,txt,tag,parent)=>{ const e=document.createElement(tag||'div'); e.className=cls; if(txt) e.textContent=txt; (parent||card).appendChild(e); return e; };
  const dots=h('dots'); STEPS.forEach((_,k)=>h(k<tut.i?'d done':k===tut.i?'d cur':'d','','span',dots));
  const row=h('row'); h('tt',s.t,'div',row);
  if(s.demo&&!tut.ok){ const b=h('again','▶','button',row); b.title='Nochmal zeigen'; b.onclick=e=>{ e.stopPropagation(); audioInit(); startDemo(); }; }
  if(s.chk.some(c=>c[0])){ const r=h('tc'); for(const [name,f] of s.chk) if(name) h(f()?'ok':'',(f()?'✓ ':'')+name,'span',r); }
  const skip=h('skip','Überspringen','button'); skip.onclick=()=>endTutorial(false);
  tut.key=s.chk.map(c=>!!c[1]()).join();
}
function finishCard(){
  stopDemo(); card.innerHTML=''; card.hidden=false; card.classList.add('ok');
  const e=(cls,txt,tag)=>{ const x=document.createElement(tag||'div'); x.className=cls; x.textContent=txt; card.appendChild(x); return x; };
  e('tt','🎉 Willkommen zuhause!');
  const go=e('go',"Los geht's",'button'); go.onclick=()=>endTutorial(true);
}
function startTutorial(){
  closeMenu(); stopDemo();
  const back=tut?tut.back:(levelIdx===TUT?0:levelIdx);
  tut={i:0,back,done:false};
  delete S.levels[TUT]; if(window.HSM_FERTIG) HSM_FERTIG.reset(TUT);
  document.body.classList.add('tut');
  loadLevel(TUT); beginStep(0);
}
function endTutorial(done){
  stopDemo(); ls.set(TDONE,'1');
  const back=tut?tut.back:0; tut=null; card.hidden=true; document.body.classList.remove('tut');
  if(levelIdx===TUT) loadLevel(back);
  delete S.levels[TUT]; persist();
}
function trackTutorial(){
  if(!tut||tut.done||levelIdx!==TUT||run) return;
  if(Math.abs(Math.log(zoomT/base.zoom))>0.09) ev.zoom=true;
  if(Math.abs(azT-base.az)>0.35) ev.rot=true;
  if(KIT.home.distanceTo(base.home)>0.8) ev.pan=true;
  if(HSM_NAH.focus) ev.look=true;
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
  } else if(!tut.ok){ const k=s.chk.map(c=>!!c[1]()).join(); if(k!==tut.key) drawCard(); }
}
const _openBox=openBox; openBox=function(b){ if(tut&&!run) ev.box=true; return _openBox(b); };
const _rotateSlot=rotateSlot; rotateSlot=function(d){ if(tut&&!run) ev.turn=true; return _rotateSlot(d); };
const _setOpen=setOpen; setOpen=function(c,v){ if(tut&&!run&&v) ev.open=true; return _setOpen(c,v); };
// das Tutorial verändert den eigentlichen Spielstand nicht: der zuletzt gespielte Raum bleibt gemerkt
const _saveGame=saveGame;
saveGame=function(){ _saveGame(); if(levelIdx===TUT&&loaded){ S.level=tut?tut.back:0; persist(); } };
const _loadLevel=loadLevel;
loadLevel=function(n){
  if(tut&&n!==TUT){ stopDemo(); ls.set(TDONE,'1'); tut=null; card.hidden=true; document.body.classList.remove('tut'); }
  if(n!==levelIdx) thumb();   // Bild für die Raumkarten
  _loadLevel(n);
};

/* ---------- Vorführ-Zeiger im Pixel-Stil ---------- */
function pix(rows,cols,s){
  let r=''; const w=Math.max(...rows.map(x=>x.length));
  rows.forEach((row,y)=>[...row].forEach((c,x)=>{ if(cols[c]) r+=`<rect x="${x}" y="${y}" width="1.04" height="1.04" fill="${cols[c]}"/>`; }));
  return `<svg width="${w*s}" height="${rows.length*s}" viewBox="0 0 ${w} ${rows.length}" shape-rendering="crispEdges">${r}</svg>`;
}
const INK='#2a1f3d', CREAM='#fff3d6', GOLD='#ffd86b';
const ARROW=pix(['X','XX','XWX','XWWX','XWWWX','XWWWWX','XWWWWWX','XWWWWWWX','XWWWWWWWX','XWWWWWWWWX','XWWWWWXXXXX','XWWXWWX','XWX.XWWX','XX..XWWX','X....XWWX','.....XWWX','......XX'],{X:INK,W:CREAM},2);
const PEN=pix([...Array(19)].map((_,y)=>[...Array(19)].map((_,x)=>{ const d=x-y, s=x+y;
  if(s>34||Math.abs(d)>2) return '.'; if(s<=3) return Math.abs(d)<=1?'G':'.'; if(Math.abs(d)===2||s>=33) return 'X'; return s<=7?'S':s>=28?'C':'W'; }).join('')),{X:INK,W:'#f7f4ef',S:'#b9b2c8',G:'#5a5468',C:'#d8d2e4'},2.4);
const MOUSE=w=>pix(['..XXXXXXX..','.XLLLXRRRX.','XLLLLXRRRRX','XLLLLWRRRRX','XLLLLWRRRRX','XXXXXXXXXXX','XBBBBBBBBBX','XBBBBBBBBBX','XBBBBBBBBBX','XBBBBBBBBBX','.XBBBBBBBX.','..XXXXXXX..'],
  {X:INK,B:CREAM,L:w==='L'?GOLD:CREAM,R:w==='R'?GOLD:CREAM,W:w==='W'?GOLD:'#9d8bd6'},2.6);
const layer=document.createElement('div'); layer.id='demo';
layer.innerHTML='<div class="ring"></div><div class="fg"></div><div class="fg"></div><div class="cur"></div><div class="badge"></div>';
document.body.appendChild(layer);
const curEl=layer.querySelector('.cur'), ringEl=layer.querySelector('.ring'), badgeEl=layer.querySelector('.badge'), fgs=[...layer.querySelectorAll('.fg')];
const cur={x:innerWidth*0.5,y:innerHeight*0.75};
function setCur(x,y){ cur.x=x; cur.y=y; curEl.style.transform=`translate(${x}px,${y}px)`; badgeEl.style.transform=`translate(${x+(run&&run.pen?34:22)}px,${y+(run&&run.pen?30:30)}px)`; }
function badge(html){ if(html==null){ badgeEl.classList.remove('show'); return; } badgeEl.innerHTML=html; badgeEl.classList.add('show'); }
function ripple(x,y){ ringEl.style.left=x+'px'; ringEl.style.top=y+'px'; ringEl.classList.remove('go'); void ringEl.offsetWidth; ringEl.classList.add('go'); }
function finger(i,x,y,on){ const f=fgs[i]; if(!on){ f.classList.remove('show','hold'); return; } f.style.transform=`translate(${x}px,${y}px)`; f.classList.add('show'); }

/* ---------- Vorführ-Ablauf ---------- */
const ABORT={}, OFF=64;
const frameP=()=>new Promise(res=>requestAnimationFrame(res));
function alive(r){ if(run!==r||r.dead) throw ABORT; }
async function wait(r,ms){ const t=performance.now()+ms; do{ await frameP(); alive(r); }while(performance.now()<t); }
async function until(r,cond,ms){ const t=performance.now()+ms; while(!cond()&&performance.now()<t){ await frameP(); alive(r); } }
const v3=new T.Vector3();
const scr=(x,y,z)=>{ v3.set(x,y,z).project(camera); return {x:(v3.x*0.5+0.5)*innerWidth,y:(-v3.y*0.5+0.5)*innerHeight}; };
const mid=el=>{ const b=el.getBoundingClientRect(); return {x:b.left+b.width/2,y:b.top+b.height/2}; };
function pe(r,type,o={}){
  const init={clientX:o.x??cur.x,clientY:o.y??cur.y,bubbles:true,cancelable:true,composed:true,isPrimary:true,
    pointerId:o.pt==='touch'?9:r.pen?7:1,pointerType:o.pt||(r.pen?'pen':'mouse'),button:type==='pointermove'?-1:0,buttons:type==='pointerup'?0:(o.buttons??r.btn)};
  (o.el||canvas).dispatchEvent(new PointerEvent(type,init));
}
// beim Tragen mit dem Stift schwebt das Ding über der Spitze: der Stift zielt darunter
const aim=(r,f)=>()=>{ const p=f(); return r.pen&&r.btn&&(dragging||petDrag)?{x:p.x,y:p.y+OFF}:p; };
async function go(r,to,ms){
  const sx=cur.x, sy=cur.y, t0=performance.now();
  for(;;){
    await frameP(); alive(r);
    const u=Math.min(1,(performance.now()-t0)/ms), e=u<0.5?2*u*u:1-Math.pow(-2*u+2,2)/2, p=typeof to==='function'?to():to;
    setCur(sx+(p.x-sx)*e,sy+(p.y-sy)*e); pe(r,'pointermove');
    if(u>=1) return;
  }
}
async function pdown(r){ r.btn=1; if(!r.pen) badge(MOUSE('L')); ripple(cur.x,cur.y); pe(r,'pointerdown',{buttons:1}); await wait(r,120); }
async function pup(r){ r.btn=0; pe(r,'pointerup'); await wait(r,160); if(!r.pen) badge(null); }
async function click(r){ await pdown(r); await wait(r,60); await pup(r); await wait(r,250); }
async function key(r,code,k,label,ms,mods={}){
  badge((mods.ctrl?'<kbd>Strg</kbd><b>+</b>':'')+(mods.shift?'<kbd>⇧</kbd><b>+</b>':'')+`<kbd>${label}</kbd>`); await wait(r,380);
  const kb=[...badgeEl.querySelectorAll('kbd')]; kb.forEach(x=>x.classList.add('down'));
  const init={code,key:k,shiftKey:!!mods.shift,ctrlKey:!!mods.ctrl,bubbles:true,cancelable:true};
  dispatchEvent(new KeyboardEvent('keydown',init)); r.keys.set(code,init);
  await wait(r,ms||160);
  dispatchEvent(new KeyboardEvent('keyup',init)); r.keys.delete(code);
  kb.forEach(x=>x.classList.remove('down')); await wait(r,300); badge(null);
}
// iPad: die andere Hand tippt mit dem Finger auf einen Knopf (Stift bleibt, wo er ist)
async function fingerTap(r,el){
  if(!el) return; const p=mid(el); el.classList.add('hl-demo'); finger(1,p.x,p.y,true); await wait(r,450);
  ripple(p.x,p.y); pe(r,'pointerdown',{el,x:p.x,y:p.y,pt:'touch',buttons:1}); pe(r,'pointerup',{el,x:p.x,y:p.y,pt:'touch'});
  await wait(r,380); finger(1,0,0,false); el.classList.remove('hl-demo'); await wait(r,200);
}
const handBtn=t=>[...document.querySelectorAll('#hand button')].find(b=>b.textContent===t);
async function tapEl(r,el){ if(!el) return; el.classList.add('hl-demo'); await go(r,()=>mid(el),700); ripple(cur.x,cur.y);
  pe(r,'pointerdown',{el,buttons:1}); pe(r,'pointerup',{el}); await wait(r,300); el.classList.remove('hl-demo'); }

/* ---------- was die Vorführung verändert, wird wieder zurückgesetzt ---------- */
function closeBox(b){
  if(!boxes.includes(b)||b.toss||!(b.open||b.anim)) return;
  b.open=false; b.anim=null; setFlaps(b,0); b.strip.visible=b.tabL.visible=b.tabR.visible=true; b.strip.scale.x=1; b.strip.position.x=0;
  b.torn.visible=false; b.torn.scale.setScalar(1); b.stuff.visible=false; b.g.position.x=b.x; b.g.scale.setScalar(BOX_S); puff(b.x,1.0,b.z,0.9); saveGame();
}
function unplaceItem(it){
  if(!items.includes(it)||!isOn(it)||it.above) return;
  rescore(it,false); detach(it); it.cat=it.cat||boxOf(keyOf(it)); puff(it.x,it.y+0.3,it.z,0.7); returnToBox(it); saveGame();
}
function camBack(c){ zoomT=c.zoom; azT=c.az; KIT.home.copy(c.home); TARGET.copy(c.home); }
function revert(r){
  for(const [code,init] of r.keys) dispatchEvent(new KeyboardEvent('keyup',init)); r.keys.clear();
  boxPress=null; press=null;
  if(petDrag) dropActor();
  if(dragging) cancelDrag();
  if(r.btn){ r.btn=0; pe(r,'pointerup'); }
  for(const f of r.undo.splice(0).reverse()){ try{ f(); }catch(e){} }
  badge(null); finger(0,0,0,false); finger(1,0,0,false); document.querySelectorAll('.hl-demo').forEach(e=>e.classList.remove('hl-demo'));
}
function startDemo(){
  stopDemo();
  if(!tut||tut.done||tut.ok||open||levelIdx!==TUT||!STEPS[tut.i].demo) return;
  const r=run={dead:false,keys:new Map(),undo:[],btn:0,pen:touchy(),i:tut.i};
  const shut=new Map(conts.map(c=>[c,c.target])); r.undo.push(()=>{ for(const [c,t] of shut) if(conts.includes(c)&&c.target!==t) _setOpen(c,!!t); });
  curEl.innerHTML=r.pen?PEN:ARROW; layer.classList.toggle('pen',r.pen);
  if(cur.x<0||cur.y<0||cur.x>innerWidth||cur.y>innerHeight) setCur(innerWidth*0.5,innerHeight*0.75); else setCur(cur.x,cur.y);
  layer.classList.add('on');
  (async()=>{
    try{
      for(;;){
        await STEPS[r.i].demo(r);
        await wait(r,900); revert(r); r.undo.push(()=>{ for(const [c,t] of shut) if(conts.includes(c)&&c.target!==t) _setOpen(c,!!t); }); base=snap(); await wait(r,1500);
      }
    }catch(e){ if(e!==ABORT) console.error(e); if(run===r) stopDemo(); }
  })();
}
function stopDemo(){
  const r=run; if(!r) return; r.dead=true; run=null;
  revert(r); layer.classList.remove('on');
  if(tut) base=Object.assign(snap(),{drag:null});
}
// echte Eingaben beenden die Vorführung sofort, bevor das Spiel sie sieht; Mausbewegungen stören sie nicht
let realPtr=null;
window.HSM_INPUTGATE=e=>{
  if(!e.isTrusted) return;
  if(e.clientX!=null&&e.type!=='keydown') realPtr={clientX:e.clientX,clientY:e.clientY,pointerType:e.pointerType,type:'pointerdown'};
  if(!tut) return;
  if(e.type==='pointermove'){ if(run) e.stopImmediatePropagation(); return; }
  tut.tried=true;
  if(run){ stopDemo(); if(realPtr) setNdc(realPtr); }   // das Spiel kennt wieder die echte Zeigerposition
};

/* ---------- die einzelnen Vorführungen ---------- */
const kiste=c=>boxes.find(b=>b.cat===c&&!b.toss);
const onBox=b=>()=>scr(b.x,1.05,b.z);
const KOMMODE=[[1.7,1.3,-3.25],[2.5,1.3,-3.3],[3.2,1.3,-3.2]], DOOR=[[-0.6,0,-3.1],[-0.4,0,-2.3],[0.4,0,-2.4]], WINDOW=[[-4.5,0,-2.6],[-4.5,0,-1.9]];
const BIG=['u_schirm','u_stiefel','u_korb'];
const spotsFor=it=>BIG.includes(it.type)?[...DOOR,...WINDOW]:[...KOMMODE,...DOOR];
async function openIfShut(r,b){
  if(b.open||b.anim) return;
  await go(r,onBox(b),900); await click(r); r.undo.push(()=>closeBox(b)); await until(r,()=>!b.anim,4000); await wait(r,300);
}
// Ding aus der Kiste ziehen und an einen sinnvollen Platz tragen (Taste/Knopf bleibt gedrückt)
async function grab(r,b){
  await go(r,onBox(b),800); await pdown(r);
  await go(r,()=>{ const p=onBox(b)(); return {x:p.x+30,y:p.y-40}; },300);
  await until(r,()=>dragging,800); return dragging&&dragging.item;
}
async function carry(r,spots){
  for(const [x,y,z] of spots){
    await go(r,aim(r,()=>scr(x,y,z)),900); await wait(r,250);
    if(hover&&hover.valid&&!overBox) return true;
  }
  return false;
}
// Stift: frisch aus der Kiste bleibt es nach dem Abheben in der Hand, ein Tipp legt es ab
async function release(r){ await pup(r); if(r.pen&&dragging&&dragging.sticky){ await wait(r,350); await click(r); } }
async function drop(r,it){
  await release(r);
  if(it&&items.includes(it)) r.undo.push(()=>unplaceItem(it));
}
async function dBox(r){
  const b=kiste('umzug'); if(!b) return;
  if(b.open){ await go(r,onBox(b),900); await wait(r,600); return; }
  await openIfShut(r,b); await wait(r,500);
}
async function dUnpack(r){
  const b=kiste('umzug'); if(!b) return; await openIfShut(r,b);
  const it=await grab(r,b); if(!it) return;
  await carry(r,spotsFor(it)); await drop(r,it); await wait(r,500);
}
async function dTurn(r){
  const b=kiste('umzug'); if(!b) return; await openIfShut(r,b);
  const it=await grab(r,b); if(!it) return;
  await carry(r,[...DOOR,...KOMMODE]);
  if(r.pen){ await wait(r,200); await fingerTap(r,handBtn('⟳')); await fingerTap(r,handBtn('⟳')); }
  else await key(r,'KeyR','r','R',1100);
  await wait(r,200); await drop(r,it); await wait(r,400);
}
// ein Bildschirmpunkt, an dem man ins Innere des offenen Schranks klickt (nicht auf eine Tür)
function insidePoint(c){
  const keep=ndc.clone(), sh=surfs.filter(q=>q.cont===c);
  try{
    for(const s of [sh[1],sh[0],sh[2]].filter(Boolean)) for(const v of [0.2,0.5,0.8]) for(const u of [0,-0.4,0.4,-0.7,0.7]){
      const w=toWorldS(s,u*s.hw,0), p=scr(w.x,s.y+v,w.z);
      ndc.set(p.x/innerWidth*2-1,-(p.y/innerHeight)*2+1);
      const o=pickAtPointer(); if(!(o&&(o.cont||o.item))&&HSM_NAH.inside()===c) return p;
    }
  } finally { ndc.copy(keep); }
  return null;
}
async function dCabinet(r){
  const c=conts.find(c=>c.f.id==='flurschrank'); if(!c) return;
  r.undo.push(()=>{ if(HSM_NAH.focus) HSM_NAH.leave(true); c.target=0; });
  // 1. Tür anklicken: geht nur auf
  await go(r,()=>scr(-4.05,1.7,0.6),1000); await click(r); await wait(r,900);
  // 2. ins Innere klicken: Nahansicht
  const pt=insidePoint(c); if(!pt) return;
  await go(r,pt,900); await click(r);
  await until(r,()=>HSM_NAH.focus,1500); await wait(r,1600);
  // 3. Tür nochmal anklicken: geht zu, Ansicht weg
  const door=()=>{ const b=new T.Box3().setFromObject(c.pivots[c.pivots.length-1].g.children[0]), m=b.getCenter(new T.Vector3()); return scr(m.x,m.y,m.z); };
  await go(r,door,900); await click(r); await wait(r,300);
  if(HSM_NAH.focus){ const back=[...document.querySelectorAll('#nah button')].find(b=>/Zurück/.test(b.textContent)); if(back) await tapEl(r,back); }
  await wait(r,900);
}
async function dMobel(r){
  const b=kiste('moebel'); if(!b) return; await openIfShut(r,b);
  const it=await grab(r,b); if(!it||!it.def.mobel) return;
  const want=it.type==='m_schuhbank'?{face:'E',at:[[-4.7,0,-2.4],[-0.4,0,-3.3]]}:{face:'S',at:[[0.1,0,-3.4],[-4.8,0,-2.4]]};
  await carry(r,want.at);
  if(r.pen){ await fingerTap(r,handBtn('🎨')); for(let k=0;k<8&&(k<1||dragging&&dragging.item.face!==want.face);k++) await fingerTap(r,handBtn('⟳')); }
  else { await key(r,'KeyF','f','F'); await key(r,'KeyR','r','R'); await key(r,'KeyR','R','R',160,{shift:true}); for(let k=0;k<8&&dragging&&dragging.item.face!==want.face;k++) await key(r,'KeyR','r','R',120); }
  await carry(r,want.at);
  const n=KIT.placed.length; await release(r);
  if(KIT.placed.length>n){ const rec=KIT.placed[KIT.placed.length-1]; r.undo.push(()=>KIT.unplace(rec)); }
  await wait(r,700);
}
async function dTint(r){
  if(r.pen){
    await go(r,()=>scr(3.62,0.7,-3.25),1000); await click(r); await wait(r,350);
    await fingerTap(r,handBtn('🎨')); await wait(r,500); await fingerTap(r,handBtn('✕'));
  } else {
    await go(r,()=>scr(2.4,0.7,-2.72),1000); await wait(r,300); await key(r,'KeyF','f','F'); await wait(r,500);
  }
}
async function dCam(r){
  const c={zoom:zoomT,az:azT,home:KIT.home.clone()}; r.undo.push(()=>camBack(c));
  const C=()=>({x:innerWidth*0.5,y:innerHeight*0.55});
  if(!r.pen){
    await go(r,C,800); badge(MOUSE('W')+'<b>▲</b>');
    for(let k=0;k<3;k++){ canvas.dispatchEvent(new WheelEvent('wheel',{deltaY:-100,clientX:cur.x,clientY:cur.y,bubbles:true,cancelable:true})); await wait(r,260); }
    await wait(r,500); badge(MOUSE('W')+'<b>▼</b>');
    for(let k=0;k<3;k++){ canvas.dispatchEvent(new WheelEvent('wheel',{deltaY:100,clientX:cur.x,clientY:cur.y,bubbles:true,cancelable:true})); await wait(r,260); }
    badge(null); await wait(r,400);
    // leeren Boden ziehen
    const free=freeFloor(); if(free){ await go(r,()=>scr(free.x,0,free.z),700); const s={x:cur.x,y:cur.y};
      await pdown(r); await go(r,{x:s.x+170,y:s.y-60},800); await pup(r); await wait(r,300);
      await pdown(r); await go(r,s,800); await pup(r); }
    await wait(r,300); await key(r,'KeyQ','q','Q',900); await key(r,'KeyE','e','E',900);
  } else {
    curEl.style.opacity=0;
    const p=C(); let d=60;
    const two=(a,dd)=>{ finger(0,p.x-Math.cos(a)*dd,p.y-Math.sin(a)*dd,true); finger(1,p.x+Math.cos(a)*dd,p.y+Math.sin(a)*dd,true); };
    two(0.4,d); await wait(r,450);
    const z0=zoomT; for(let t=0;t<=1;t+=0.04){ d=60+70*t; two(0.4,d); zoomT=clamp(z0*(1+0.5*t),0.75,3); await frameP(); alive(r); }
    await wait(r,300);
    for(let t=0;t<=1;t+=0.04){ d=130-70*t; two(0.4,d); zoomT=clamp(z0*(1.5-0.5*t),0.75,3); await frameP(); alive(r); }
    await wait(r,300);
    const a0=azT; for(let t=0;t<=1;t+=0.025){ two(0.4+t*0.9,d); azT=a0+t*0.9; az=azT; await frameP(); alive(r); }
    await wait(r,300); finger(0,0,0,false); finger(1,0,0,false); await wait(r,400);
    const H=KIT.home, h0=H.clone(); finger(0,p.x,p.y,true); await wait(r,350);
    for(let t=0;t<=1;t+=0.03){ finger(0,p.x+160*t,p.y-50*t,true); panTo(h0,160*t,-50*t); await frameP(); alive(r); }
    await wait(r,300); finger(0,0,0,false); await wait(r,300);
    curEl.style.opacity='';
  }
}
function panTo(h0,px,py){
  const H=KIT.home, k=VIEW_H/zoom/innerHeight, dx=px*k, dy=py*k/Math.sin(EL);
  H.x=clamp(h0.x-Math.sin(az)*dx-Math.cos(az)*dy,ROOM.x0,ROOM.x1); H.z=clamp(h0.z+Math.cos(az)*dx-Math.sin(az)*dy,ROOM.z0,ROOM.z1); TARGET.copy(H);
}
// freier Bodenpunkt in der Bildmitte (für Leckerli und Verschieben)
function freeFloor(near){
  const c=near||{x:KIT.home.x,z:KIT.home.z};
  for(const rad of [1.4,2.0,2.6,1.0,3.2]) for(let k=0;k<12;k++){ const a=k/12*TAU, x=c.x+Math.cos(a)*rad, z=c.z+Math.sin(a)*rad;
    if(x<ROOM.x0+0.6||x>ROOM.x1-0.6||z<ROOM.z0+0.6||z>ROOM.z1-0.6||isBlocked(x,z,0.4)) continue;
    if(items.some(i=>Math.hypot(i.x-x,i.z-z)<0.8)) continue;
    const p=scr(x,0,z); if(p.x<80||p.x>innerWidth-80||p.y<160||p.y>innerHeight-80) continue;
    ndc.set(p.x/innerWidth*2-1,-(p.y/innerHeight)*2+1); if(pickAtPointer()) continue;   // nichts davor, das man aus Versehen trifft
    return {x,z}; }
  return null;
}
async function dPet(r){
  const a=actors[0]; if(!a) return; const p0=S.pets; r.undo.push(()=>{ S.pets=p0; });
  const at=()=>scr(a.x,a.y+0.45,a.z);
  await go(r,at,1000); await click(r); await wait(r,1100);
  await go(r,at,400); await pdown(r); await wait(r,250);
  const s={x:cur.x,y:cur.y}; await go(r,{x:s.x+15,y:s.y-15},200);
  const f=freeFloor({x:a.x,z:a.z}); await go(r,aim(r,()=>f?scr(f.x,0,f.z):{x:s.x+150,y:s.y-40}),1100);
  await wait(r,300); await pup(r); await wait(r,600);
}
async function dTreat(r){
  const a=actors[0]; const f=freeFloor(a?{x:a.x,z:a.z}:null); if(!f) return;
  const t0=treatsLeft, s0=S.treats;
  await go(r,()=>scr(f.x,0,f.z),900);
  const p={x:cur.x,y:cur.y};
  if(r.pen){ curEl.style.opacity=0; finger(0,p.x,p.y,true); fgs[0].classList.add('hold'); await wait(r,600); }
  else { badge(MOUSE('R')); await wait(r,450); ripple(p.x,p.y); }
  canvas.dispatchEvent(new MouseEvent('contextmenu',{clientX:p.x,clientY:p.y,button:2,bubbles:true,cancelable:true}));
  r.undo.push(()=>{ if(treatsLeft<t0) treatsLeft=t0; S.treats=s0; });
  await wait(r,500); badge(null); finger(0,0,0,false); curEl.style.opacity=''; await wait(r,1800);
}
async function dUndo(r){
  const b=kiste('umzug'); if(!b) return; await openIfShut(r,b);
  const it=await grab(r,b); if(!it) return;
  await carry(r,spotsFor(it)); await drop(r,it); await wait(r,700);
  if(r.pen) await fingerTap(r,handBtn('↶')); else await key(r,'KeyZ','z','Z',160,{ctrl:true});
  await wait(r,900);
}

/* =========================================================
   Hauptmenü
   ========================================================= */
const menu=document.createElement('div'); menu.id='menu'; menu.hidden=true; document.body.appendChild(menu);
let open=false, view='main', confirmDel=0, wo='titel', kapI=0, optTab='ton', gehtRein=false;   // wo: 'titel' = Startseite mit der Szene aus titel.js, 'pause' = Zettel im Raum
const TI=()=>window.HSM_TITEL, {icon,klang}=HSM_PAPIER;
const css=document.createElement('style');
css.textContent=`
#tut{left:50%;top:calc(12px + env(safe-area-inset-top));transform:translateX(-50%);z-index:8;min-width:260px;max-width:calc(100vw - 32px);box-sizing:border-box;padding:9px 104px 11px;border-color:#ffd86b;text-align:center}
#tut .dots{display:flex;gap:5px;justify-content:center;margin:0 0 6px}
#tut .d{width:8px;height:8px;background:#4a3f70;box-shadow:inset 0 0 0 1px #8f7ccf} #tut .d.done{background:#8dffb0;box-shadow:none} #tut .d.cur{background:#ffd86b;box-shadow:none}
#tut .row{display:flex;align-items:center;justify-content:center;gap:10px}
#tut .tt{font-size:22px;font-weight:900;color:#ffd86b;line-height:1.15}
#tut .again{font-size:13px;padding:4px 9px;box-shadow:0 2px 0 #9d8bd6}
#tut .tc{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:6px;font-size:13px;font-weight:800;opacity:.85} #tut .tc .ok{color:#8dffb0;opacity:1}
#tut .skip{position:absolute;right:10px;top:50%;transform:translateY(-50%);font-size:10px;padding:3px 7px;box-shadow:0 2px 0 #9d8bd6;opacity:.7}
#tut .go{margin-top:10px;font-size:17px;padding:10px 20px;background:#ffd86b;box-shadow:0 4px 0 #c79a2a}
#tut.ok .tt::after{content:' ✓';color:#8dffb0}
#demo{position:fixed;inset:0;pointer-events:none;z-index:7;opacity:0;transition:opacity .35s}
#demo.on{opacity:1}
#demo .cur,#demo .badge,#demo .fg{position:absolute;left:0;top:0;will-change:transform}
#demo .cur{filter:drop-shadow(0 3px 0 rgba(20,15,36,.45));transition:opacity .2s}
#demo .ring{position:absolute;width:36px;height:36px;margin:-18px 0 0 -18px;border:3px solid #ffd86b;border-radius:50%;opacity:0;left:-99px;top:-99px}
#demo .ring.go{animation:dring .45s ease-out}
@keyframes dring{0%{transform:scale(.3);opacity:1}100%{transform:scale(1.6);opacity:0}}
#demo .badge{display:flex;gap:4px;align-items:center;opacity:0;transition:opacity .15s}
#demo .badge.show{opacity:1}
#demo .badge svg{filter:drop-shadow(0 2px 0 rgba(20,15,36,.4))}
#demo .badge b{font:900 15px/1 system-ui,sans-serif;color:#fff3d6;text-shadow:0 2px 0 #1b1432}
#demo kbd{font:900 16px/1 ui-monospace,Menlo,Consolas,monospace;color:#2a1f3d;background:#fff3d6;border:2px solid #2a1f3d;border-bottom-width:6px;border-radius:3px;padding:5px 8px 3px;min-width:12px;text-align:center;box-shadow:0 2px 0 rgba(20,15,36,.35);transition:transform .06s}
#demo kbd.down{border-bottom-width:2px;transform:translateY(4px);background:#ffd86b}
#demo .fg{width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,243,214,.35);border:3px solid rgba(255,243,214,.95);box-shadow:0 2px 0 rgba(20,15,36,.35);opacity:0;transition:opacity .2s}
#demo .fg.show{opacity:1}
#demo .fg.hold{animation:dhold .6s linear}
@keyframes dhold{from{box-shadow:0 0 0 0 rgba(255,216,107,.95)}to{box-shadow:0 0 0 18px rgba(255,216,107,0)}}
.hl-demo{outline:3px solid #ffd86b!important;outline-offset:2px}
body.menu #demo{display:none}
body.tut .toast{margin-top:92px}
`;
document.head.appendChild(css);

const doneRooms=s=>alleRaeume().filter(n=>s&&s.stickers&&s.stickers['done'+n]).length;
function slotData(n){
  if(n===+SLOT) return S;
  try{ return JSON.parse(ls.get('hsm-save-'+n)); }catch(e){ return null; }
}
const hasProgress=s=>!!s&&(Object.entries(s.levels||{}).some(([k,l])=>+k!==TUT&&l&&((l.items&&l.items.some(e=>!(ITEMDEF[e.t]&&ITEMDEF[e.t].rueckzug)))||(l.mobel&&l.mobel.length)||(l.licht&&l.licht.length)))||Object.keys(s.stickers||{}).length>0);
const bilder=()=>{ try{ return JSON.parse(ls.get('hsm-bilder-'+SLOT))||{}; }catch(e){ return {}; } };   // letztes Bild je Raum für die Karten
function thumb(){
  if(!loaded||TI()&&TI().an) return;
  try{
    renderer.render(scene,camera);
    const W=260, H=Math.round(W*innerHeight/innerWidth), c=document.createElement('canvas'); c.width=W; c.height=H;
    const g=c.getContext('2d'), col_=LEVELS[levelIdx].bg.split(','); g.fillStyle=col_[1]; g.fillRect(0,0,W,H); g.fillStyle='rgba(8,7,20,'+nachtTief()+')'; g.fillRect(0,0,W,H); g.drawImage(canvas,0,0,W,H);
    const lv=levelIdx===TUT?(tut?tut.back:S.level):levelIdx;
    const img=c.toDataURL('image/jpeg',0.72);
    if(levelIdx!==TUT){ const a=bilder(); a[levelIdx]=img; ls.set('hsm-bilder-'+SLOT,JSON.stringify(a)); ls.set('hsm-info-'+SLOT,JSON.stringify({img,date:new Date().toLocaleDateString('de-DE'),level:lv})); }
  }catch(e){}
}
addEventListener('pagehide',thumb);
document.addEventListener('visibilitychange',()=>{ if(document.hidden) thumb(); });

function el(tag,cls,txt,parent){ const e=document.createElement(tag); if(cls) e.className=cls; if(txt!==undefined) e.textContent=txt; if(parent) parent.appendChild(e); return e; }
// Knopf mit Zeichen; klein = zweite Zeile. Klänge kommen aus papier.js
function btn(txt,fn,parent,cls,zeichen,klein){
  const b=el('button',cls||'knopf',undefined,parent); if(zeichen) b.innerHTML=icon(zeichen); const t=el('span','',txt,b); if(klein) el('small','',klein,t);
  b.onclick=e=>{ e.stopPropagation(); audioInit(); fn(b,t); }; return b;
}
const rund=(zeichen,titel,fn,parent)=>{ const b=btn('',fn,parent,'rund',zeichen); b.lastChild.remove(); b.title=titel; b.setAttribute('aria-label',titel); return b; };
const geh=v=>{ view=v; confirmDel=0; render(); };
const zurueck=()=>{ if(view==='admin') closeMenu(); else geh('main'); };
const aktLevel=()=>levelIdx===TUT?(tut?tut.back:S.level):levelIdx;
let shownView=null, adminMsg='', admin=false, sureReset=false, sureRestart=false, sureAlt=false;
function render(){
  const v=wo+view, neu=v!==shownView; shownView=v; if(view!=='main'&&neu) klang.blatt();
  if(view!=='optionen') sureRestart=false; if(view!=='admin') sureReset=false;
  menu.innerHTML=''; menu.className=wo; if(TI()&&TI().an) TI().kapitel(view==='kapitel'?kapI:null);
  render0(); const box=menu.querySelector('.blatt,.start'); if(box&&!neu) box.classList.add('ruhig');
}
function render0(){
  if(view==='kapitel') return wo==='titel'?renderChapters():renderRaeume();
  if(view==='raeume') return renderAuswahl();
  if(view==='slots') return renderSlots();
  if(view==='optionen') return renderOptions();
  if(view==='album') return renderAlbum();
  if(view==='admin') return admin?renderAdmin():renderPw();
  return wo==='titel'?renderStart():renderPause();
}
/* Blatt Papier mit Kopfzeile; im Titel links, in der Pause ebenso */
function blatt(titel,cls){
  const h=el('div',wo==='titel'?'links':'',undefined,menu), box=el('div','blatt band fang '+(wo==='pause'?'pauseblatt ':'')+(cls||''),undefined,h);
  const k=el('div','kopf',undefined,box); rund('zurueck','Zurück (Esc)',zurueck,k); el('h2','',titel,k); return el('div','rollt',undefined,box);
}
/* ---------- Startseite ---------- */
function logo(parent){
  const h=el('h1','logo fang',undefined,parent), L=[]; h.setAttribute('aria-label','Home Sweet Mess'); h.title='Aufräumen?';
  for(const [c,t] of [['z1','Home Sweet'],['z2','Mess']]){ const z=el('span',c+' band',undefined,h); for(const q of t){ const i=el('i','',q,z); i.setAttribute('aria-hidden','true'); L.push(i); } }
  const ruhe=()=>L.slice(10).forEach((i,k)=>{ i.style.setProperty('--r',[-5,4,-3,6][k]+'deg'); i.style.setProperty('--y',[1,-2,2,-1][k]+'px'); }); ruhe();
  let lauf=0;   // Klick: die Buchstaben purzeln durcheinander und räumen sich von selbst wieder auf
  h.addEventListener('click',()=>{ audioInit(); if(lauf) return; lauf=1; klang.band(); klang.plopp();
    L.forEach(i=>{ i.style.setProperty('--x',rnd(-46,46)+'px'); i.style.setProperty('--y',rnd(-22,64)+'px'); i.style.setProperty('--r',rnd(-150,150)+'deg'); });
    L.forEach((i,k)=>setTimeout(()=>{ i.style.setProperty('--x','0px'); i.style.setProperty('--y','0px'); i.style.setProperty('--r','0deg'); if(AC&&!muted&&i.textContent.trim()) tone('triangle',[392,440,494,587,659,784][k%6]*(k>9?2:1),null,0.16,0.07); if(k===L.length-1){ ruhe(); lauf=0; } },850+k*85)); });
}
function renderStart(){
  const box=el('div','start',undefined,menu); logo(box);
  const cur=aktLevel(), fresh=!hasProgress(S);
  btn(tut?'Weiter im Tutorial':'Spielen',play,box,'knopf haupt band fang','spielen',fresh?'Ein neues Zuhause wartet':'Zuletzt: '+roomTitle(cur)+' · Spielstand '+SLOT);
  btn('Kapitel',()=>{ kapI=kapVon(cur); geh('kapitel'); },box,'knopf fang','kapitel');
  btn('Spielstände',()=>geh('slots'),box,'knopf fang','staende');
  btn('Einstellungen',()=>geh('optionen'),box,'knopf fang','einstellungen');
  const r=el('div','knopfreihe',undefined,box);
  btn('Album',()=>geh('album'),r,'knopf klein fang','album'); btn('Tutorial',()=>insSpiel(0,startTutorial),r,'knopf klein fang','tutorial');
  [...box.children].forEach((e,i)=>e.style.setProperty('--i',i));
  el('div','fassung',$('ver').textContent,menu);
}
/* ---------- Pause: Zettel im Raum ---------- */
function renderPause(){
  const box=el('div','blatt band fang pauseblatt schmal',undefined,menu), l=el('div','liste',undefined,box);
  const z=(t,fn,i,taste,c)=>{ const b=btn(t,fn,l,'zettelknopf'+(c||''),i); if(taste&&!TABLET) el('kbd','',taste,b); return b; };
  z(tut?'Weiter im Tutorial':'Weiter',closeMenu,'spielen','Esc',' haupt');
  z('Räume',()=>geh('kapitel'),'kapitel'); z('Einstellungen',()=>geh('optionen'),'einstellungen'); z('Album',()=>geh('album'),'album');
  z('Foto machen',()=>{ closeMenu(); setTimeout(()=>$('bPhoto').click(),60); },'foto','O');
  z('Speichern',(b,t)=>{ saveNow(false); klang.stempel(); t.textContent='Gespeichert'; b.disabled=true; setTimeout(()=>{ if(b.isConnected){ t.textContent='Speichern'; b.disabled=false; } },1500); },'speichern','Strg S');
  el('hr','',undefined,l); z('Zum Hauptmenü',zumTitel,'haus');
}
function sec(box,t){ const s=el('div','sec',undefined,box); el('h3','',t,s); return s; }
function toggle(parent,label,on,fn,klein){ const b=btn(label,()=>{ klang.schalter(!on); fn(); },parent,'zeile tippt'+(on?' an':''),'',klein); el('i','schalter',undefined,b); b.setAttribute('role','switch'); b.setAttribute('aria-checked',on); return b; }
/* ---------- Einstellungen (gelten für das ganze Gerät) ---------- */
function renderOptions(){
  const s=blatt('Einstellungen'), box=s.parentNode, UI=window.HSM_UI, r0=el('div','reiterzeile'); box.insertBefore(r0,s);
  for(const [k,t,i] of [['ton','Ton','ton'],['bild','Bild','bild'],['steuerung','Steuerung','steuerung']]) btn(t,()=>{ optTab=k; sureRestart=false; render(); },r0,'reiter'+(optTab===k?' an':''),i);
  if(optTab==='ton'&&UI) for(const [k,lab,isOn,flip] of [['sfx','Klänge',()=>!muted,()=>setMuted(!muted)],['mus','Musik',()=>S.music,()=>$('bMusic').click()]]){
    const r=el('div','zeile'+(isOn()?' an':' stumm'),undefined,s); el('span','',lab,r);
    const inp=el('input','',undefined,r); inp.type='range'; inp.min=0; inp.max=100; inp.value=Math.round(UI.vol[k]*100); inp.setAttribute('aria-label',lab);
    const fill=()=>inp.style.setProperty('--v',inp.value+'%'); fill();
    inp.oninput=()=>{ audioInit(); UI.setVol(k,inp.value/100); fill(); }; inp.onchange=()=>klang.plopp();
    const t=el('button','schalter',undefined,r); t.style.cssText='border:0;padding:0;cursor:pointer'; t.setAttribute('aria-label',lab+' an oder aus');
    t.onclick=()=>{ audioInit(); flip(); klang.schalter(isOn()); r.className='zeile'+(isOn()?' an':' stumm'); };
  }
  if(optTab==='bild'){
    const d=document, voll=()=>!!(d.fullscreenElement||d.webkitFullscreenElement), E=d.documentElement;
    if(E.requestFullscreen||E.webkitRequestFullscreen) toggle(s,'Vollbild',voll(),()=>{ const p=voll()?(d.exitFullscreen||d.webkitExitFullscreen).call(d):(E.requestFullscreen||E.webkitRequestFullscreen).call(E); Promise.resolve(p).catch(()=>{}).then(()=>setTimeout(()=>{ if(open&&view==='optionen') render(); },80)); });
    toggle(s,'Pixel-Look',pixel,()=>{ $('bPix').click(); render(); });
    if(wo==='pause') toggle(s,'Licht aus',!!S.night,()=>{ $('bNight').click(); render(); });
    if(window.HSM_SCHIFF&&kapOffen(kapVon(11))) toggle(s,'Schiff schaukelt',SCHIFF.schaukeln.an,()=>{ SCHIFF.schaukeln.setzen(!SCHIFF.schaukeln.an); render(); });
    if(wo==='pause'){ const k=el('div','kasten',undefined,s); btn('Raum-Thema wechseln',()=>$('bStyle').click(),k,'knopf klein mitte');
      if(levelIdx!==TUT) btn(sureRestart?'Wirklich? Alles geht zurück in die Kisten':'Raum neu beginnen',()=>{ if(!sureRestart){ sureRestart=true; render(); return; } sureRestart=false; closeMenu(); $('bRestart').click(); },k,'knopf klein mitte'+(sureRestart?' sicher':''),'nochmal'); }
  }
  if(optTab==='steuerung'){
    toggle(s,'Stufenlos drehen',smoothTurn(),()=>{ try{ localStorage.setItem('hsm-glatt',smoothTurn()?'0':'1'); }catch(e){} render(); },window.HSM_PEN?(smoothTurn()?'Die Drehknöpfe drehen in kleinen Schritten.':'Die Drehknöpfe drehen in 8 Stufen.'):(smoothTurn()?'R gedrückt halten, mit Shift andersherum':'R dreht in 8 Stufen, mit Shift andersherum'));
    if(UI) toggle(s,'Steuerungshilfe im Spiel',UI.hilfe(),()=>{ UI.setHilfe(!UI.hilfe()); render(); });
    if(!window.HSM_PEN&&window.HSM_CAM){
      const r=el('div','zeile',undefined,s), t=el('span','','Kamerawinkel',r); el('small','','Rechte Maustaste halten und hoch oder runter ziehen kippt die Ansicht. Ein Rechtsklick springt zum Standard zurück.',t);
      const k=el('div','kasten',undefined,s), ok=fn=>(b,t_)=>{ fn(); klang.stempel(); const a=t_.textContent; t_.textContent='Gemerkt'; b.disabled=true; setTimeout(()=>{ if(b.isConnected){ t_.textContent=a; b.disabled=false; } },1300); };
      btn('Jetzigen Winkel merken',ok(()=>HSM_CAM.setDefault()),k,'knopf klein mitte'); btn('Zurücksetzen',ok(()=>HSM_CAM.reset()),k,'knopf klein mitte');
    }
  }
}
function renderAlbum(){ const s=blatt('Album','breit'); s.classList.add('album'); s.parentNode.style.width='min(860px,calc(100vw - 32px))'; drawAlbum(s); }
/* Admin (Taste L, Passwort; nur für diese Sitzung) */
function renderPw(){
  const box=blatt('Admin');
  const inp=el('input','pw',undefined,box); inp.type='password'; inp.placeholder='Passwort'; inp.autocomplete='off';
  const msg=el('p','hinweis','',box);
  const go=()=>{ if(inp.value==='1234-admin'){ admin=true; render(); } else { msg.textContent='Falsch.'; inp.value=''; inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); } };
  inp.addEventListener('keydown',e=>{ e.stopPropagation(); if(e.key==='Enter') go(); else if(e.key==='Escape'){ view='main'; render(); } });
  btn('OK',go,el('div','kasten',undefined,box),'knopf klein');
  setTimeout(()=>inp.focus(),30);
}
function renderAdmin(){
  const box=el('div','teile',undefined,blatt('Admin','admin'));
  const a=actors[0], UI=window.HSM_UI, T=window.HSM_TIERE||{};
  let s=sec(box,'Fortschritt');
  let r=s;
  for(let k=1;k<KAPITEL.length;k++) toggle(r,'Kapitel '+(k+1)+' frei',kapOffen(k),()=>{ kapOeffnen(k,!kapOffen(k)); render(); });
  toggle(r,'Kapitel 4 Vorschau',!!window.WILD,()=>{ if(window.WILD){ ls.del('hsm-vorschau-4'); if(levelIdx>15) loadLevel(0); } else ls.set('hsm-vorschau-4','1'); saveGame(); if(!window.WILD){ S.level=20; persist(); try{ sessionStorage.setItem('hsm-direkt','1'); }catch(e){} } loaded=false; location.reload(); });   // an: gleich ins Lager
  toggle(r,'Katalog komplett',!!S.katalog,()=>{ S.katalog=!S.katalog; persist(); if(window.HSM_KATALOG) HSM_KATALOG.knopf(); render(); });
  r=el('div','kasten',undefined,s); btn(sureReset?'Wirklich ALLES löschen?':'Alles zurücksetzen',()=>{ if(!sureReset){ sureReset=true; render(); return; } resetAll(); },r,'knopf klein'+(sureReset?' sicher':''));
  s=sec(box,'Raum');
  const AT=window.HSM_ADMIN_TOOLS;
  if(AT){ r=el('div','kasten',undefined,s);
    for(const [k,t] of [['moebel','Alle Möbel aufstellen'],['einraeumen','Alles einräumen'],['alles','Raum komplett füllen'],['leeren','Raum leeren'],['leckerli','Leckerli auffüllen']])
      btn(t,()=>{ let m; try{ m=AT[k](); }catch(e){ m='Fehler: '+e.message; } adminMsg=String(m==null?'':m); render(); },r,'knopf klein');
    if(adminMsg) el('p','hinweis',adminMsg,s); }
  s=sec(box,'Level laden');
  r=el('div','lv',undefined,s);
  for(const [i,n] of alleRaeume().entries()){ const b=btn(String(i+1),()=>{ closeMenu(); if(levelIdx!==n) loadLevel(n); },r,'knopf klein'+(n===levelIdx?' an':'')); b.title=roomTitle(n); }
  s=sec(box,'Tier'+(a?' · '+a.kind+' · '+a.state+' · '+Math.round(a.mood||0)+'%':''));
  if(!a){ el('p','hinweis','Kein Tier im Raum.',s); return; }
  if(UI) toggle(s,'Einfrieren',UI.frozen,()=>{ UI.frozen=!UI.frozen; render(); });
  r=el('div','kasten',undefined,s);
  const act=(t,fn)=>btn(t,()=>{ if(a.state==='held') return; a.grace=0; fn(); closeMenu(); },r,'knopf klein');
  const fail=t=>toast(t);
  if(a.kind==='vac'){
    act('🔌 Zur Ladestation',()=>{ if(!T.rest||!T.rest(a)) fail('Keine Ladestation im Raum'); });
    act(a.off?'▶ Einschalten':'⏸ Ausschalten',()=>{ a.off=!a.off; a.t=0; if(a.state==='dock'||a.state==='toDock') a.state='idle'; });
  } else {
    act('💤 Nickerchen',()=>{ if(!T.nap||!T.nap(a)) fail('Kein Rückzugsort im Raum'); });
    act('🛋 Ausruhen',()=>{ if(!T.rest||!T.rest(a)) fail('Kein Rückzugsort im Raum'); });
    act('😾 Unfug',()=>{ a.mood=8; a.adminWild=true; if(a.y>0.05&&!a.flyer){ a.y=0; const q=nearestFree(a.x,a.z,a.rad); a.x=q.x; a.z=q.z; }
      if(a.flyer){ a.state='idle'; a.t=0; if(!items.some(reachable)) fail('Nichts zum Umwerfen – erst etwas aufstellen'); }
      else if(!mischief(a)){ a.state='idle'; a.t=0; fail('Nichts zum Umwerfen – erst etwas aufstellen'); } });
    act('🥺 Betteln',()=>{ a.mood=Math.min(a.mood,45);
      a.wp=a.flyer?{x:rnd(-2,3),y:a.kind==='eule'?1.6:0.8,z:rnd(0,3)}:nearestFree(rnd(-2,3),rnd(0,3),a.rad); a.state='toBeg'; });
    act('🍪 Leckerli hinlegen',()=>{ const p=nearestFree(a.x+rnd(-1.5,1.5),a.z+rnd(-1.5,1.5),0.3); addTreat(p.x,p.z); });
  }
  r=el('div','kasten',undefined,s);
  btn('Aufmerksamkeit 0',()=>{ a.mood=0; a.grace=0; a.adminWild=true; render(); },r,'knopf klein');
  btn('Aufmerksamkeit 100',()=>{ a.mood=100; render(); },r,'knopf klein');
}
function toast(t){ const d=document.createElement('div'); d.className='panel toast'; d.textContent=t; document.body.appendChild(d); setTimeout(()=>d.remove(),1800); }
/* ---------- Räume ---------- */
const fortschritt=n=>{ if(S.stickers['done'+n]) return 100; const l=S.levels[n]; if(!l) return 0; const q=(l.queue||[]).length, i=(l.items||[]).filter(e=>!(ITEMDEF[e.t]&&ITEMDEF[e.t].rueckzug)).length+(l.mobel||[]).length; return i+q?Math.min(99,Math.round(i/(i+q)*100)):0; };
function raumBild(n){ const f=((window.HSM_FERTIG&&HSM_FERTIG.fotos)||{})[n]; return f&&f.img||fortschritt(n)&&bilder()[n]||null; }
function raumKarten(parent,k){
  const r=el('div','raumreihe fang',undefined,parent);
  KAPITEL[k].raeume.forEach((n,i)=>{ const da=n===aktLevel()&&(wo==='pause'||hasProgress(S)), b=el('button','raumkarte'+(da?' hier':''),undefined,r), p=el('span','bild',undefined,b), img=raumBild(n), f=fortschritt(n); b.style.setProperty('--i',i);
    if(img) p.style.backgroundImage='url('+img+')'; else p.textContent=i+1;
    el('b','',roomTitle(n),b); const q=el('span','balken',undefined,b); el('i','',undefined,q).style.width=f+'%'; b.title=f===100?'Fertig eingeräumt':f?f+' % eingeräumt':'Noch leer';
    if(f===100) el('span','haken',undefined,b).innerHTML=icon('fertig'); if(da&&view==='raeume') el('span','zuletzt','Zuletzt gespielt',b);
    b.onclick=e=>{ e.stopPropagation(); audioInit(); n===levelIdx&&wo==='pause'?closeMenu():insSpiel(n); }; });
}
const wieAuf=k=>'Noch eingepackt. Räum erst alle Räume von „'+KAPITEL[k-1].name+'“ fertig ein.';
function blaettern(d){ const n=KAPITEL.length; kapI=(kapI+d+n)%n; klang.blatt(); render(); }
function renderChapters(){   // Startseite: Diorama in der Mitte, hier nur Schild, Räume und Pfeile
  const h=el('div','kapitelkopf fang',undefined,menu), sch=el('div','schild band',undefined,h); rund('zurueck','Zurück (Esc)',zurueck,sch); el('h2','','Kapitel',sch);
  for(const [c,d,t] of [['l',-1,'Voriges Kapitel'],['r',1,'Nächstes Kapitel']]){ const b=el('button','blaettern fang knopfton '+c,undefined,menu); b.innerHTML=icon('zurueck'); b.title=t; b.setAttribute('aria-label',t); b.onclick=e=>{ e.stopPropagation(); audioInit(); blaettern(d); }; }
  const box=el('div','kapitel',undefined,menu), c=KAPITEL[kapI], dn=c.raeume.filter(n=>S.stickers['done'+n]).length;
  const s=el('div','kapname band',undefined,box); el('h2','',c.name,s); el('small','','Kapitel '+(kapI+1)+' · '+(kapOffen(kapI)?dn+' von '+c.raeume.length+' Räumen fertig':'verschlossen'),s);
  if(kapOffen(kapI)) raumKarten(box,kapI); else { const z=el('div','nochzu',undefined,box); z.innerHTML=icon('schloss'); el('span','',wieAuf(kapI),z); }
  const p=el('div','punkte',undefined,box); KAPITEL.forEach((_,i)=>el('i',i===kapI?'an':'',undefined,p));
}
function renderAuswahl(){   // nach „Spielen“: Räume des zuletzt gespielten Kapitels, darunter dezent der Kapitelwechsel
  const box=el('div','staende auswahl fang',undefined,menu), sch=el('div','schild band',undefined,box), c=KAPITEL[kapI], dn=c.raeume.filter(n=>S.stickers['done'+n]).length;
  rund('zurueck','Zurück (Esc)',zurueck,sch); el('h2','','Wohin geht’s?',sch);
  if(kapOffen(kapI)) raumKarten(box,kapI); else { const z=el('div','nochzu',undefined,box); z.innerHTML=icon('schloss'); el('span','',wieAuf(kapI),z); }
  const w=el('div','kapwahl',undefined,box), pfeil=(cl,d,t)=>rund('zurueck',t,()=>blaettern(d),w).classList.add(cl);
  pfeil('l',-1,'Voriges Kapitel'); const m=el('div','',undefined,w); el('b','',c.name,m); el('small','',kapOffen(kapI)?dn+' von '+c.raeume.length+' fertig':'verschlossen',m); pfeil('r',1,'Nächstes Kapitel');
}
function renderRaeume(){   // Pause: alle Räume auf einem Blatt
  const s=blatt('Räume','breit');
  KAPITEL.forEach((c,k)=>{ el('h3','',c.name,s); if(kapOffen(k)) raumKarten(s,k); else { const p=el('p','hinweis',wieAuf(k),s); p.style.marginBottom='18px'; } });
}
/* ---------- Spielstände ---------- */
function renderSlots(){
  const box=el('div','staende fang',undefined,menu), sch=el('div','schild band',undefined,box); rund('zurueck','Zurück (Esc)',zurueck,sch); el('h2','','Spielstände',sch);
  const reihe=el('div','fotoreihe',undefined,box);
  for(let n=1;n<=3;n++){
    const s=slotData(n), act=n===+SLOT, has=hasProgress(s);
    let info=null; try{ info=JSON.parse(ls.get('hsm-info-'+n)); }catch(e){}
    const k=el('div','foto band',undefined,reihe); k.style.setProperty('--dreh',[-1.6,.8,-.7][n-1]+'deg'); const pic=el('div','bild',undefined,k);
    if(has&&info&&info.img) pic.style.backgroundImage='url('+info.img+')'; else pic.innerHTML=icon(has?'haus':'neu');
    if(act) el('span','haken',undefined,k).innerHTML=icon('fertig');
    el('b','','Spielstand '+n,k);
    if(has){ const lv=act?aktLevel():(LEVELS[s.level]&&s.level!==TUT?s.level:0); el('small','',roomTitle(lv)+' · '+doneRooms(s)+' von '+alleRaeume().length+' Räumen fertig'+(info&&info.date?' · '+info.date:''),k); }
    else el('small','','Leer. Hier beginnt ein neues Zuhause.',k);
    const a=el('div','tun',undefined,k), frag=confirmDel===n, alt=act&&sureAlt;
    if(!frag&&!alt) btn(act?(has?'Weiterspielen':'Spielen'):has?'Laden':'Neu beginnen',act?play:()=>switchSlot(n),a,'knopf'+(act?' haupt':''));
    if(act&&!frag&&ls.get('hsm-save-'+n+'-sicherung')){ const q=btn(sureAlt?'Wirklich zurückholen?':'',()=>{ if(!sureAlt){ sureAlt=true; render(); return; } sureAlt=false; altenStand(n); },a,'knopf'+(sureAlt?' sicher':' eng'),'nochmal'); q.title='Den Stand von vor dem letzten Update zurückholen'; q.setAttribute('aria-label',q.title); }
    if((has||act&&ls.get('hsm-save-'+n))&&!alt){ const q=btn(frag?'Wirklich löschen?':'',()=>{ if(confirmDel!==n){ confirmDel=n; render(); return; } deleteSlot(n); },a,'knopf'+(frag?' sicher':' eng'),'muell'); q.title='Spielstand löschen'; q.setAttribute('aria-label',q.title); }
    if(frag||alt) btn('Nein',()=>{ confirmDel=0; sureAlt=false; render(); },a,'knopf eng');
    a.querySelectorAll('.eng span:empty,.eng>span:empty').forEach(e=>e.remove());
  }
}
/* ---------- Wege zwischen Menü und Spiel ---------- */
const blende=el('div','',undefined,document.body); blende.id='blende';
const warte=ms=>new Promise(r=>setTimeout(r,ms)), bilder2=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
// Durch die Haustür (höchstens 2,3 s, auch auf langsamen Rechnern): Kamerafahrt der Titelszene, warme Blende, Raum. fn läuft statt des Ladens (Tutorial)
async function insSpiel(n,fn){
  if(gehtRein) return; gehtRein=true; menu.classList.add('weg'); if(!TI()||!TI().an) thumb();
  try{ if(TI()&&TI().an) await Promise.race([TI().eintreten(kapVon(n)),warte(2300)]); }catch(e){ console.error(e); }
  blende.classList.add('da'); await warte(130);
  try{ closeMenu(); if(fn) fn(); else if(levelIdx!==n) loadLevel(n); await bilder2(); } finally{ blende.classList.remove('da'); menu.classList.remove('weg'); gehtRein=false; }
}
async function zumTitel(){
  if(gehtRein) return; gehtRein=true; saveGame(); thumb(); blende.classList.add('da'); await warte(140);
  try{ wo='titel'; view='main'; if(TI()) TI().auf(); render(); await bilder2(); } finally{ blende.classList.remove('da'); gehtRein=false; }
}
// Stand von vor dem letzten Update zurückholen; der jetzige wird dabei zur Sicherung
function altenStand(n){
  const k='hsm-save-'+n, alt=ls.get(k+'-sicherung'); if(!alt) return; if(n===+SLOT) saveGame(); const jetzt=ls.get(k);
  loaded=false; ls.set(k,alt); if(jetzt) ls.set(k+'-sicherung',jetzt); try{ sessionStorage.setItem('hsm-direkt','1'); }catch(e){} location.reload();
}
// Spielen: neue Spieler ins Tutorial, sonst zur Raumauswahl des zuletzt gespielten Kapitels
function play(){ if(tut) insSpiel(aktLevel(),()=>{}); else if(!ls.get(TDONE)&&!hasProgress(S)) insSpiel(aktLevel(),startTutorial); else { kapI=kapVon(aktLevel()); geh('raeume'); } }
function switchSlot(n){
  saveGame(); thumb(); ls.set('hsm-slot',String(n)); try{ if(hasProgress(slotData(n))) sessionStorage.setItem('hsm-view','raeume'); else sessionStorage.setItem('hsm-direkt','1'); }catch(e){}
  loaded=false; location.reload();
}
function deleteSlot(n){
  confirmDel=0;
  for(const k of ['hsm-save-','hsm-fotos-','hsm-info-','hsm-ver-','hsm-bilder-','hsm-bande-fotos-']) ls.del(k+n); ls.del('hsm-save-'+n+'-sicherung');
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
  if(gehtRein) return; stopDemo(); if(dragging) cancelDrag(); if(petDrag) dropActor(); thumb();
  if(!open) wo='pause'; open=true; view=v||'main'; confirmDel=0; sureAlt=false; shownView=null; render(); menu.hidden=false; document.body.classList.add('menu'); if(view==='main') klang.blatt();
}
function closeMenu(){ open=false; menu.hidden=true; document.body.classList.remove('menu'); if(TI()&&TI().an) TI().zu(); if(typeof levelButtons==='function') levelButtons();
  if(tut&&!tut.tried&&!tut.ok&&!tut.done) setTimeout(()=>{ if(!open&&tut&&!tut.tried&&!run) startDemo(); },500); }
menu.addEventListener('click',e=>{ if(e.target===menu&&wo==='pause'&&!gehtRein) closeMenu(); });   // neben den Zettel geklickt
window.HSM_MENU={open:openMenu,close:closeMenu,tutorial:startTutorial,step:i=>{ if(tut) beginStep(i); },get demo(){ return !!run; },get isOpen(){ return open; },get tut(){ return tut; }};

// ☰ im Spiel
{ const b=document.createElement('button'); b.id='bMenu'; b.innerHTML=icon('menue'); b.title='Menü'+(TABLET?'':' (Esc)');
  b.addEventListener('click',e=>{ e.stopPropagation(); audioInit(); openMenu(); }); $('tlhead').insertBefore(b,$('tlhead').firstChild); }
// 💾 von Hand speichern (Knopf neben ☰, im Hauptmenü und Strg+S)
function saveNow(show){
  saveGame(); const ok=persist(); thumb(); if(!show) return;
  document.querySelectorAll('.toast.saved').forEach(t=>t.remove());
  const t=document.createElement('div'); t.className='panel toast saved'; t.textContent=ok?'Gespeichert':'Der Speicher des Browsers ist voll'; document.body.appendChild(t);
  setTimeout(()=>t.remove(),1600); try{ klang.stempel(); }catch(e){}
}
{ const b=document.createElement('button'); b.id='bSave'; b.innerHTML=icon('speichern'); b.title='Speichern'+(TABLET?'':' (Strg+S)');
  b.addEventListener('click',e=>{ e.stopPropagation(); audioInit(); saveNow(true); }); $('tlhead').insertBefore(b,$('bMenu').nextSibling); }
addEventListener('keydown',e=>{ if((e.ctrlKey||e.metaKey)&&e.code==='KeyS'){ e.preventDefault(); e.stopImmediatePropagation(); if(!open) saveNow(true); } },true);
// Esc öffnet und schließt das Menü (wenn gerade nichts getragen wird)
window.HSM_KEYGATE=e=>{
  if(open&&e.target&&e.target.tagName==='INPUT'&&e.key!=='Escape') return false;
  if(e.code==='KeyL'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!tut&&!run&&!dragging&&!petDrag){ if(open&&view==='admin'){ if(document.activeElement&&document.activeElement.tagName==='INPUT') return false; closeMenu(); } else if(!open) openMenu('admin'); else geh('admin'); return true; }
  if(gehtRein) return true;
  if(open){
    if(wo==='titel'&&TI()&&TI().an&&TI().taste(e)) return true;
    if(e.key==='Escape'){ if(view!=='main') zurueck(); else if(wo==='pause') closeMenu(); }
    else if((view==='kapitel'||view==='raeume')&&wo==='titel'&&(e.key==='ArrowLeft'||e.key==='ArrowRight')) blaettern(e.key==='ArrowLeft'?-1:1);
    else if(e.key==='Enter'||e.key===' '){ const a=document.activeElement, z=a&&a!==document.body&&menu.contains(a)?a:menu.querySelector('.raumkarte.hier')||menu.querySelector('.haupt'); if(z&&!e.repeat){ klang.plopp(); z.click(); } }
    else if(/^(Arrow(Up|Down|Left|Right)|Tab)$/.test(e.key)){ const L=[...menu.querySelectorAll('button:not(:disabled)')], i=L.indexOf(document.activeElement), d=/Up|Left/.test(e.key)||e.key==='Tab'&&e.shiftKey?-1:1; const z=L[i<0?(d>0?Math.max(0,L.findIndex(b=>b.matches('.haupt,.raumkarte'))):L.length-1):(i+d+L.length)%L.length]; if(z){ z.focus(); klang.rascheln(); } }
    return true; }
  if(e.key==='Escape'&&!dragging&&!petDrag&&!boxDrag&&!HSM_NAH.focus&&$('album').hidden){ openMenu(); return true; }
  return false;
};
(function loop(){ requestAnimationFrame(loop); trackTutorial(); })();

/* ---------- Start ---------- */
if(S.level===TUT||!LEVELS[S.level]) S.level=0;
delete S.levels[TUT];
let direkt=null, startView=null;
try{ direkt=sessionStorage.getItem('hsm-direkt'); sessionStorage.removeItem('hsm-direkt'); startView=sessionStorage.getItem('hsm-view'); sessionStorage.removeItem('hsm-view'); }catch(e){}
if(direkt){ setTimeout(()=>{ if(!ls.get(TDONE)&&!hasProgress(S)) startTutorial(); },300); }
else { open=true; wo='titel'; view=startView||'main'; kapI=kapVon(S.level); menu.hidden=false; document.body.classList.add('menu'); blende.classList.add('da');
  addEventListener('load',()=>setTimeout(()=>{ try{ if(open&&TI()) TI().auf(); }catch(e){ console.error(e); } if(open) render(); bilder2().then(()=>blende.classList.remove('da')); },0)); }
})();
