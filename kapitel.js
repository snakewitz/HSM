'use strict';
/* =========================================================
   Kapitel-Tabelle: die einzige Stelle, an der steht, welche Räume zu welchem Kapitel gehören.
   Menü, Katalog, Pfeile, Zahlentasten, Zeitreise, Freischalten und Musik lesen hieraus.
   Plätze: 0–4 und 5–9 sind vergeben, 10 ist fest das Tutorial, neue Kapitel beginnen bei 11.
   Nummern nie ändern oder neu vergeben: Spielstände, Fotos und Sticker hängen daran.
   Wie ein neues Kapitel entsteht, steht in KAPITEL.md.
     name     Titel auf der Kapitelkarte        kurz     Beschriftung am Zeitreise-Knopf
     emoji    Bild, solange es kein Foto gibt   vorsatz  steht vor dem Raumnamen („Burg …“)
     raeume   Level-Nummern                     farben   Registerfarben im Katalog, je Raum eine
     jahr     Ziel der Zeitreise                gruss    Satz bei der Ankunft
     lied     (freiwillig) eigene Akkorde wie SONGS in fertig.js
   ========================================================= */
const KAPITEL=[
  {name:'Die 2000er',kurz:'2000er',emoji:'🏠',vorsatz:'',raeume:[0,1,2,3,4],jahr:2009,gruss:'Willkommen zurück in den 2000ern',
   farben:['#d98a9a','#d0564e','#8a6fc0','#4f9a94','#6f9c4c']},
  {name:'Die Ritterburg',kurz:'Burg',emoji:'🏰',vorsatz:'Burg ',raeume:[5,6,7,8,9],jahr:1347,gruss:'Willkommen auf der Burg',
   farben:['#8a4a86','#b8703a','#a83a44','#5f6a7c','#3f57a8']}
];
const kapVon=n=>Math.max(0,KAPITEL.findIndex(k=>k.raeume.includes(n)));          // Kapitel eines Raums (Tutorial zählt zum ersten)
const platzIn=n=>Math.max(0,KAPITEL[kapVon(n)].raeume.indexOf(n));               // Platz im Kapitel, ab 0
const alleRaeume=()=>[].concat(...KAPITEL.map(k=>k.raeume));                     // ohne Tutorial
const kapFertig=(k,s=S)=>KAPITEL[k].raeume.every(n=>s&&s.stickers&&s.stickers['done'+n]);
// Kapitel 2 steht seit jeher in S.travelled, spätere in S.reisen
const kapOffen=(k,s=S)=>k===0||(k===1?!!s.travelled:!!(s.reisen&&s.reisen[k]));
const kapOeffnen=(k,an=true)=>{ if(k===1) S.travelled=an; else if(k>1) (S.reisen=S.reisen||{})[k]=an; persist(); };
