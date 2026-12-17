'use strict';
/* =========================================================
   Gemeinsame Farben je Raum: Jedes Möbel (festes wie aufgestelltes)
   lässt sich in jede Farbe der Raumpalette umfärben (F).
   Zwischen den Räumen darf die Palette verschieden sein.
   ========================================================= */
(()=>{
const P=KIT.palette, CH2_=CH2, PFLANZEN=['m_palme','m_gummibaum','m_bambus'];
P(0,[['Lavendel',0x9a82d0],['Minze',0x6cc4a8],['Pfirsich',0xf0a080],['Himmelblau',0x6ca8e0]]);
P(1,[['Kirschrot',0xd8323c],['Türkis',0x3fb8b0],['Buttergelb',0xf2cf4e],['Rosa',0xf08ab0]]);
P(2,[['Pink',0xf07ab0],['Türkis',0x4db8a8],['Orange',0xf29a4a],['Violett',0x8a63c9],['Himmelblau',0x4db8f0]],PFLANZEN);
P(3,[['Aquamarin',0x6cc8c8],['Salbei',0x9ab88a],['Sand',0xd8b890],['Lavendel',0xb4a0d8]],PFLANZEN);
P(4,[['Moosgrün',0x6ab25a],['Sonnengelb',0xf2cf4e],['Himmelblau',0x5aa8e0],['Koralle',0xf07a6a]]);
P(CH2_,[['Königsblau',0x3a56a8],['Burgunder',0x8a1f3a],['Waldgrün',0x2f6a4a],['Gold',0xd9a84a]]);
P(CH2_+1,[['Terrakotta',0xc0653a],['Salbei',0x7a9a6a],['Kupfer',0xb87a4a],['Nachtblau',0x34507a]]);
P(CH2_+2,[['Rubinrot',0xa81f33],['Königsblau',0x2f4fa0],['Smaragd',0x2a7a56],['Violett',0x6a3a8a]]);
P(CH2_+3,[['Eisengrau',0x6a707c],['Glutrot',0xb84a2a],['Bronze',0xa87a3a],['Dunkelbraun',0x6a4a30]]);
P(CH2_+4,[['Mitternacht',0x3a3a8a],['Violett',0x7a4ab0],['Türkis',0x3a9a9a],['Sternengold',0xd9b44a]]);
})();
