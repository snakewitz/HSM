'use strict';
/* =========================================================
   Papier-Stil: gemeinsame Bausteine der Oberfläche (Aussehen in papier.css).
   HSM_PAPIER.icon(name)  Tuschezeichnung als SVG-Text (ein Strichstil für alle Menüs und Anzeigen)
   HSM_PAPIER.klang.*     leise Papier- und Pappklänge
   Jeder Knopf raschelt beim Drüberfahren; Knöpfe mit der Klasse .knopf ploppen beim Drücken.
   Lädt vor menu.js.
   ========================================================= */
window.HSM_PAPIER=(()=>{
const Z={   // Pfade im Feld 24×24, Strich in Tinte; „f:“ = gefüllt
  spielen:'f:M8 5.2c0-.9 1-1.4 1.7-.9l9 6.7c.6.5.6 1.4 0 1.9l-9 6.7c-.7.5-1.7 0-1.7-.9z',
  raeume:'M3.5 11.5 12 4.5l8.5 7M6 10v9.5h12V10M10 19.5v-5.5h4v5.5',
  kapitel:'M4 7.5 12 4l8 3.5-8 3.5zM4 12l8 3.5 8-3.5M4 16.5 12 20l8-3.5',
  einstellungen:'M4 7h9M17 7h3M4 12h3M11 12h9M4 17h7M15 17h5M15 5v4M9 10v4M13 15v4',
  staende:'M6 4h10l3 3v13H5V4zM8.5 4v5h6V4M8.5 20v-6h7v6',
  speichern:'M6 4h10l3 3v13H5V4zM8.5 4v5h6V4M8.5 20v-6h7v6',
  album:'M5 4.5h12.5a1.5 1.5 0 0 1 1.5 1.5v13.500H6.500A1.500 1.500 0 0 1 5 18zM8.500 4.500v15M12 9.500l1 2 2.200.3-1.600 1.500.4 2.200-2-1',
  foto:'M4 8h4l1.500-2.500h5L16 8h4v11H4zM12 10.200a3.200 3.200 0 1 0 0 6.400 3.200 3.200 0 1 0 0-6.400',
  tutorial:'M12 5 2.500 9.500 12 14l9.500-4.500zM6.500 11.500V16c3 2.500 8 2.500 11 0v-4.500M21.500 9.500V15',
  zurueck:'M10 6 4 12l6 6M4.500 12H20',
  menue:'M4.500 7h15M4.500 12h15M4.500 17h15',
  haus:'M3.500 11.500 12 4.500l8.500 7M6 10v9.500h12V10M10 19.500v-5.500h4v5.500',
  katalog:'M12 6.500C9.500 4.800 6.500 4.600 3.500 5.200v13c3-.6 6-.4 8.500 1.300 2.500-1.700 5.500-1.900 8.500-1.300v-13c-3-.6-6-.4-8.500 1.300zM12 6.500v13',
  schiff:'M3.500 15.500h17l-2.500 4.500H6zM11 15.500V3.500c4 1.500 6.500 5 7 9H11M9 12.500H5.500C6 10 7 8 9 6.500',
  muell:'M4.500 7h15M9.500 7V4.500h5V7M6.500 7l1 12.500h9l1-12.500M10.200 10.500v5.500M13.800 10.500v5.500',
  schloss:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3M12 14.500v2.200',
  fertig:'M5 12.500 10 17.500 19.500 6.500',
  neu:'M12 5v14M5 12h14',
  nochmal:'M5 12a7 7 0 1 0 2.300-5.200M5 4.500v4h4',
  ton:'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9c1.600 1.700 1.600 4.300 0 6M18 6.500c3 3 3 8 0 11',
  musik:'M9 17.500V6l10-2v11.500M9 17.500a2.500 2.500 0 1 1-2.500-2.500A2.500 2.500 0 0 1 9 17.500M19 15.500a2.500 2.500 0 1 1-2.500-2.500 2.500 2.500 0 0 1 2.500 2.500',
  bild:'M4 5h16v11H4zM9 20h6M12 16v4',
  steuerung:'M12 3.500a5 5 0 0 1 5 5v7a5 5 0 0 1-10 0v-7a5 5 0 0 1 5-5zM12 7v3.500',
  mond:'M19 14.500A8 8 0 1 1 10 4.800a6.500 6.500 0 0 0 9 9.700z',
  zu:'M6 6l12 12M18 6 6 18',
  knochen:'f:M7.500 10.100C8.300 7.700 6.600 6.300 5 6.700 3.600 7.100 3.300 8.400 3.700 9.400 2.300 9.800 1.800 11.200 2.200 12.300c.4 1.300 1.800 1.800 2.900 1.500-.2 1.200.5 2.500 1.800 2.700 1.700.3 2.900-1.100 2.300-2.900l5.600-.2c-.4 1.800.9 3 2.500 2.700 1.300-.2 2-1.500 1.700-2.600 1.200.2 2.400-.5 2.700-1.700.3-1.300-.5-2.500-1.700-2.700.6-1.100.2-2.500-1-3-1.700-.6-3.400.6-3 2.800z'
};
const icon=n=>{ const p=Z[n]||'', f=p.startsWith('f:'); return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path '+(f?'fill="currentColor" stroke="none"':'')+' d="'+(f?p.slice(2):p)+'"/></svg>'; };
const wieviel=(a,b)=>a+Math.random()*(b-a), darf=()=>typeof AC!=='undefined'&&AC&&!muted;
const klang={
  rascheln(){ if(!darf()) return; const f=wieviel(2100,3200); noise(0.045,0.035,'bandpass',f); noise(0.06,0.028,'bandpass',f*1.25,0.035); },
  plopp(){ if(!darf()) return; tone('sine',wieviel(205,235),92,0.09,0.26); noise(0.035,0.12,'lowpass',850); noise(0.05,0.03,'bandpass',2600,0.02); },
  blatt(){ if(!darf()) return; noise(0.16,0.07,'bandpass',1500,0,0.05); noise(0.09,0.05,'bandpass',2700,0.1); },          // Zettel gleitet herein
  band(){ if(!darf()) return; for(let i=0;i<5;i++) noise(0.03,0.07,'bandpass',1500+i*330,i*0.022); },                       // Klebeband
  schalter(an){ if(!darf()) return; tone('triangle',an?520:390,an?620:330,0.06,0.14); noise(0.02,0.08,'lowpass',1200); },
  stempel(){ if(!darf()) return; tone('sine',150,70,0.12,0.34); noise(0.05,0.16,'lowpass',600); tone('triangle',784,null,0.22,0.07,0.09); tone('triangle',1046,null,0.3,0.06,0.17); }
};
const HOVER='.knopf,.zettelknopf,#tlhead button,#nah button,#hand button,#schiff button,#tut button,#album button,.reiter,.raumkarte';
let letzt=null, wann=0;
document.addEventListener('pointerover',e=>{ if(e.pointerType==='touch'||!e.target.closest) return; const b=e.target.closest(HOVER); if(b===letzt) return; letzt=b; if(!b||b.disabled) return; const t=performance.now(); if(t-wann<55) return; wann=t; klang.rascheln(); },true);
document.addEventListener('pointerdown',e=>{ if(e.button||!e.target.closest) return; const b=e.target.closest('.knopf,.zettelknopf,#tlhead button,.reiter,.raumkarte'); if(!b||b.disabled) return; audioInit(); if(!b.classList.contains('stumm')) klang.plopp(); },true);
return {icon,klang};
})();
