'use strict';
/* =========================================================
   Kapitel 4: Domino gegen Louis (HSM_SPIEL.auf()), am Spieltisch in der Bar
   Doppelsechs, je sieben Steine, Rest zum Ziehen. Man sieht nur Louis’ Steine von hinten und seine Sprüche.
   Stand in S.bande.domino = [gewonnen, verloren]. Aussehen in papier.css (#domino).
   ========================================================= */
window.HSM_SPIEL=(()=>{
if(!window.WILD) return undefined;
const EL=(t,c,x,p)=>{ const e=document.createElement(t); if(c) e.className=c; if(x!==undefined) e.textContent=x; if(p) p.appendChild(e); return e; };
const AUG=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]], quiet=KIT.quiet, pick_=a=>a[Math.floor(Math.random()*a.length)];
const klack=k=>{ if(quiet()) return; noise(0.05,0.2*(k||1),'bandpass',1500); tone('sine',420,260,0.07,0.09*(k||1)); };
const SPRUCH={start:['Ich lass dich gewinnen. Vielleicht.','Wer verliert, macht den Abwasch.','Ich hab die Regeln fast gelesen.'],leg:['Na, da schaust du.','Schnell gelegt ist halb gewonnen.','Das war Absicht.','Moment, ich hatte noch eine Idee …','Und zack.','Du guckst so.'],zieh:['Die nehm ich nur zum Spaß.','Sammeln ist auch eine Strategie.','Noch einer. Egal.'],pass:['Ich passe. Aus Höflichkeit.'],du:['Hm. Glück.','Den hätte ich auch gelegt.','Pfff.','Ich war kurz woanders.'],sieg:['Doppelt oder nichts?','Das zählt nicht, die Sonne hat geblendet.','Abwasch? Morgen. Bestimmt.'],nieder:['Ha! Der Abwasch wartet.','Wie leicht das war. Fast traurig.'],gleich:['Unentschieden. Also hab ich gewonnen.']};
const box=EL('div'); box.id='domino'; box.hidden=true; document.body.appendChild(box); ['pointerdown','wheel','contextmenu'].forEach(k=>box.addEventListener(k,e=>e.stopPropagation()));
let offen=false, G=null, uhr=[], wahl=null;
const spaeter=(f,ms)=>{ uhr.push(setTimeout(()=>{ if(offen) f(); },ms)); }, konto=()=>{ const s=WILD.stand(); return s.domino=s.domino||[0,0]; };
const enden=()=>G.kette.length?[G.kette[0].a,G.kette[G.kette.length-1].b]:null, passt=q=>{ const e=enden(); if(!e) return [1]; const r=[]; if(q.a===e[0]||q.b===e[0]) r.push(0); if((q.a===e[1]||q.b===e[1])&&e[0]!==e[1]||!r.length&&(q.a===e[1]||q.b===e[1])) r.push(1); return r; };
function neu(){
  uhr.forEach(clearTimeout); uhr=[]; const A=[]; for(let a=0;a<7;a++) for(let b=a;b<7;b++) A.push({id:a+'-'+b,a,b}); for(let i=A.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [A[i],A[j]]=[A[j],A[i]]; }
  G={ich:A.splice(0,7),er:A.splice(0,7),rest:A,kette:[],dran:'ich',pass:0,aus:false,wort:pick_(SPRUCH.start)}; wahl=null;
  const t=EL('div','tuchfeld'); box.textContent=''; const p=EL('div','spielzettel papier',undefined,box), k=EL('div','dkopf',undefined,p); EL('h3','','Domino gegen Louis',k); EL('span','dstand','',k); const x=EL('button','zu',undefined,k); x.innerHTML=HSM_PAPIER.icon('zu'); x.title='Schließen (Esc)'; x.onclick=zu;
  const o=EL('div','dlouis',undefined,p); EL('div','drueck',undefined,o); EL('p','hand spruch','',o); p.appendChild(t); EL('div','kette',undefined,t); const u=EL('div','dunten',undefined,p); EL('div','dhand',undefined,u); EL('div','dknopf',undefined,u); malen(); [0,1,2].forEach(i=>spaeter(()=>klack(0.6),i*70));
}
function stein(q,zu_){ const s=EL('span','stein'+(zu_?' rueck':'')); if(!zu_) for(const n of [q.a,q.b]){ const h=EL('i','',undefined,s); for(let i=0;i<9;i++) EL('b',AUG[n].includes(i)?'an':'',undefined,h); } return s; }
/* Kette als Schlange: rechts, am Rand einen Stein hinunter, zurück */
function legen(){
  const K=box.querySelector('.kette'), W=20, L=[]; let x=0, r=1, y=0; G.kette.forEach((q,i)=>{ const d=q.a===q.b; if(x+(d?1:2)>W-1){ L.push({q,x:r>0?x:W-x-1,y:y+0.5,hoch:true}); r=-r; y+=2.56; x=W-x-1; /* Verbindungsstein */ } else { L.push({q,x:r>0?x:W-x-(d?1:2),y:d?y-0.5:y,hoch:d,dreh:r<0}); x+=(d?1:2)+0.06; } });
  const h=y+2, u=22, da=new Map([...K.children].filter(e=>e.dataset.id).map(e=>[e.dataset.id,e])); K.querySelectorAll('.ende').forEach(e=>e.remove());
  for(const l of L){ let e=da.get(l.q.id); if(!e){ e=stein(l.q); e.dataset.id=l.q.id; e.classList.add('frisch'); K.appendChild(e); } while(e.children[0]&&e.dataset.a!==undefined&&+e.dataset.a!==l.q.a){ e.appendChild(e.children[0]); e.dataset.a=l.q.a; } e.dataset.a=l.q.a; e.classList.toggle('hoch',l.hoch); e.classList.toggle('dreh',!!l.dreh&&!l.hoch); e.style.left=((l.x-W/2)*u)+'px'; e.style.top=((l.y-h/2+0.5)*u)+'px'; }
  if(wahl) [L[0],L[L.length-1]].forEach((l,i)=>{ const e=EL('button','ende','',K); e.title='Hier anlegen'; e.style.left=((l.x-W/2+(l.hoch?0.5:1))*u)+'px'; e.style.top=((l.y-h/2+(l.hoch?1.5:1))*u)+'px'; e.onclick=()=>setzen('ich',wahl,i); });
}
function malen(){
  const k=konto(), H=box.querySelector('.dhand'), R=box.querySelector('.drueck'), B=box.querySelector('.dknopf'); box.querySelector('.dstand').textContent='Du '+k[0]+' : '+k[1]+' Louis'; box.querySelector('.spruch').textContent='„'+G.wort+'“'; R.textContent=''; G.er.forEach(q=>R.appendChild(G.aus?stein(q):stein(q,true))); legen();
  H.textContent=''; const meins=G.dran==='ich'&&!G.aus; let kann=false; G.ich.forEach(q=>{ const b=EL('button','dstein',undefined,H), p=passt(q), ok=meins&&p.length; kann=kann||!!ok; b.appendChild(stein(q)); b.disabled=!ok; b.classList.toggle('gewaehlt',wahl===q); b.setAttribute('aria-label',q.a+' und '+q.b); b.onclick=()=>{ if(p.length>1){ wahl=wahl===q?null:q; klack(0.4); malen(); } else setzen('ich',q,p[0]); }; });
  B.textContent=''; if(G.aus){ const b=EL('button','knopf haupt','Nochmal',B); b.onclick=neu; } else if(meins&&!kann){ const b=EL('button','knopf haupt',G.rest.length?'Stein ziehen ('+G.rest.length+')':'Passen',B); b.onclick=()=>{ if(G.rest.length){ G.ich.push(G.rest.pop()); klack(0.5); malen(); } else { G.pass++; weiter('er'); } }; } else EL('p','leise',meins?(wahl?'An welches Ende?':'Du bist dran.'):'Louis überlegt. Kurz.',B);
}
function setzen(wer,q,ende){
  const h=G[wer], e=enden(); h.splice(h.indexOf(q),1); const s={id:q.id,a:q.a,b:q.b}; if(e){ if(ende===0&&s.b!==e[0]||ende===1&&s.a!==e[1]) [s.a,s.b]=[s.b,s.a]; } if(ende===0&&e) G.kette.unshift(s); else G.kette.push(s); wahl=null; G.pass=0; klack();
  if(!h.length) return schluss(wer); weiter(wer==='ich'?'er':'ich');
}
function weiter(w){ G.dran=w; if(G.pass>1) return schluss(); if(w==='er'){ if(Math.random()<0.3) G.wort=pick_(SPRUCH.du); malen(); spaeter(louis,650+Math.random()*700); } else malen(); }
function louis(){
  if(G.aus||G.dran!=='er') return; const L=G.er.filter(q=>passt(q).length); if(!L.length){ if(G.rest.length){ G.er.push(G.rest.pop()); G.wort=pick_(SPRUCH.zieh); klack(0.5); malen(); spaeter(louis,600); } else { G.pass++; G.wort=SPRUCH.pass[0]; weiter('ich'); } return; }
  const q=Math.random()<0.6?L.sort((a,b)=>b.a+b.b-a.a-a.b)[0]:pick_(L); if(Math.random()<0.55) G.wort=pick_(SPRUCH.leg); setzen('er',q,pick_(passt(q)));
}
function schluss(wer){ const z=h=>h.reduce((s,q)=>s+q.a+q.b,0); if(!wer){ const a=z(G.ich), b=z(G.er); wer=a<b?'ich':b<a?'er':''; } G.aus=true; const k=konto(); if(wer==='ich') k[0]++; if(wer==='er') k[1]++; persist(); G.wort=pick_(SPRUCH[wer==='ich'?'sieg':wer==='er'?'nieder':'gleich']); malen(); box.querySelector('h3').textContent=wer==='ich'?'Du hast gewonnen':wer==='er'?'Louis hat gewonnen':'Unentschieden'; if(!quiet()) (wer==='ich'?[392,494,587,784]:[392,349,294]).forEach((f,i)=>tone('triangle',f,f,0.4,0.05,i*0.13)); }
function auf(){ if(offen) return; offen=true; box.hidden=false; neu(); }
function zu(){ if(!offen) return; offen=false; box.hidden=true; uhr.forEach(clearTimeout); uhr=[]; if(window.HSM_PAPIER&&HSM_PAPIER.klang.blatt) HSM_PAPIER.klang.blatt(); }
{ const l=loadLevel; loadLevel=function(n){ zu(); l(n); }; const _g=window.HSM_KEYGATE; window.HSM_KEYGATE=e=>{ if(offen&&!document.body.classList.contains('menu')){ if(e.key==='Escape') zu(); return true; } return _g?_g(e):false; }; }
return {auf,zu,get offen(){ return offen; },get G(){ return G; }};
})();
