# Bauplan für neue Kapitel

So entstehen Räume, die sich anfühlen wie Kapitel 1 und 2. Alle Zahlen sind an den zehn vorhandenen Räumen gemessen (Beta 81). Nachmessen: `node werkzeuge/raumpruefung.js`.

**Reihenfolge der Quellen:** neue Wünsche des Besitzers, dann `CLAUDE.md`, dann dieser Plan. Das Tutorial (Level 10) bleibt unverändert.

## 1. Was einen Raum gut macht

1. **Eine Idee, die man in einem Satz sagen kann.** „Rosa Dachzimmer unterm Sternenhimmel“, „Schmiede unter freiem Himmel mit Drache“. Form, Farben, Klang, Tier und Dinge folgen alle aus diesem Satz.
2. **Eine eigene Silhouette.** Kein Raum hat den Umriss eines anderen, auch im Schattenriss erkennbar: Giebel, Winkel, Achteck, Säulenhalle, runder Turm, offener Hof.
3. **Ein Prachtstück**, das schon steht und etwas kann: Rutsche mit Ball, Jukebox, Badewanne, Thron, Esse, Sternenmodell.
4. **Etwas lebt immer:** Blick nach draußen mit Bewegung, Schwebeteilchen, schwingende Dinge, leise Raumklänge in unregelmäßigen Abständen.
5. **Aufräumen fühlt sich gut an:** Alles rastet ein, klingt nach seinem Material, lässt sich stapeln, hängen, drehen, umfärben. Volle Kisten werden zu einem vollen, schönen Raum.
6. **Der Spieler gestaltet.** Einiges steht, das meiste stellt man selbst auf. Keine Tipps, keine Wertung, wohin etwas gehört.
7. **Nichts wiederholt sich**, weder Gegenstände noch Möbel, Tier, Tür, Lichter, Stauraum-Art oder Klang.

| Raum | Form | Prachtstück | Tier | Stimmung |
|---|---|---|---|---|
| Dachzimmer | Rechteck mit zwei Giebeln, niedrig | Palettenbett mit Lichterkette | Dackel | Sternschnuppen, Windspiel |
| Retro-Diner | breites Rechteck | Theke und Jukebox | Katze | Neon, Brutzeln |
| Wohnzimmer | Winkel mit Seitenflügel | Schrankwand mit Fernseher | Saugroboter | Tippen, tickende Uhr |
| Spa-Bad | Achteck | Badewanne | Schildkröte | Dampf, Tropfen, Klangschale |
| Baumhaus | Fünfeck um einen Stamm | Hochbett mit Rutsche | Hase | fallende Blätter, Vögel |
| Turmgemach | rund (12 Ecken), hoch | Himmelbett | Hermelin | Kamin, Sterne |
| Gewölbeküche | Rechteck, gedrungen | Feuerstelle mit Spanferkel | Gans | Glut, Kessel |
| Thronsaal | Halle mit Säulen, 8 hoch | Thron mit Teppichrolle | Narr | Gewitter, Lichtstrahlen |
| Schmiede | Hof mit niedrigen Mauern | Esse und Amboss | Drache | Funken, Wind |
| Zauberturm | rund (16 Ecken) | Sternenmodell, Bücherwand mit Geheimfach | Eule | fliegende Bücher |

## 2. Maße

| | Bereich | Mitte | Hinweis |
|---|---|---|---|
| Bodenfläche | 150–192, große Räume um 315 | 176 | höchstens ein großer Raum je Kapitel |
| Wandhöhe | 3,4–8 | 5 | wechselt spürbar von Raum zu Raum |
| Gegenstände | 76–142 | 104 | die kleinen Arten mehrfach (`*3`, `*5`) |
| Arten | 44–65 | 52 | |
| Möbel zum Aufstellen | 10–33 | 12 | davon 4–6 mit Stauraum, sonst Sitze, Tische, Deko |
| feste Möbel | 2–9 | 3 | in 2–3 durchdachten Anordnungen |
| Bauteile je Gegenstand | 6–11 | 8 | unter 2 nur bei bewusst schlichten Dingen |
| Bauteile je Möbel | 9–14 | 10 | |
| Arten mit Farb-/Formvarianten | 33–94 % | 55 % | Kapitel 1 liegt bei 50–94 %, das ist das Ziel |
| Ablageflächen belegt, wenn alles verräumt ist | 44–71 % | 57 % | darüber fühlt es sich voll an |
| Boden zugestellt | 25–41 % | 28 % | Wege für das Tier bleiben frei |
| Dinge zum Anklicken | 3–10 | 4 | zusätzlich zu Lampen und Gegenständen |
| Lichter / Themen / Farben | 7 / 4 / mind. 4 | | |

**Messlatte ist das Wohnzimmer:** So voll und so vielfältig soll sich ein Raum anfühlen.

## 3. Regeln fürs Platzieren

Das meiste kann der Baukasten schon. Ein neuer Raum bekommt es geschenkt, wenn er diese Bausteine benutzt und nichts daneben baut.

- **Wände** nur mit `KIT.polyShell({pts,h,…})`, Ecken nach außen gewölbt. Damit funktionieren schräge Wände, Anlegen und freie Wandflächen von selbst. Giebel: `walls[i].giebel=u=>Höhe`.
- **Fenster** ganz in der Wand, nie im Dach; danach `w.block(u0,u1,y0,y1)`, damit dort nichts hängt. Vor Fenstern steht kein hohes festes Möbel, in keiner Anordnung.
- **Möbel** mit `mobel()` (offen) oder `kasten()` (Türen, Schubladen über `cabinet`/`drawers`/`bookcase`). Vorn ist +z, Maße w/d/h müssen dem Modell entsprechen, sonst schwebt oder klemmt es.
- **Ablageflächen** mit `surf` bzw. der Liste `[y,x0,x1,z0,z1,Platz darüber]`. Raster 0,25. Der Platz darüber muss echt sein, sonst stecken Dinge im nächsten Brett.
- **Kleidung** hängt nur mit einem `HANG`-Eintrag, und nur an `rail()`/`rails`.
- **Flache und gleiche Dinge** stapeln: `flat:true` oder ein Eintrag in `STACK`. Beim Radius `r` und bei der Höhe `h` ehrlich messen.
- **Wandschmuck** mit `wall:true`; 3–9 Stück je Raum, dazu genug freie Wand.
- **Tür:** in allen Anordnungen frei, nicht neben dem Fenster, vor ihr bleibt Boden frei.
- **Kisten:** `buildBox(x,z)` mitten im Raum mit Luft ringsum, nicht vor dem Prachtstück.
- **Nichts flackert:** Flächen nie genau aufeinander legen, mindestens 0,01 Abstand; dünne Aufleger mit `out:0`.

## 4. Farben, Licht, Klang

- **Palette** (`farben.js`): mindestens vier Farben `[Name, Haupt, Akzent, Detail]`. F wechselt nur die Hauptfarbe, Griffe, Holz und Polster behalten eine eigene. Liegt die Automatik daneben, Ausnahme in `ROLLEN`.
- **Themen** (`themen.js`): vier Stimmungen, die Wände, Boden und Leisten ändern, nicht die Möbel.
- **Kontrast:** Wände ruhig und hell genug, Boden etwas kräftiger, Dinge am kräftigsten. Schwarze Kontur bleibt überall gleich dick (`out` um 0,05, klein 0,012–0,03).
- **Nacht:** Hintergrund wird automatisch dunkel. Bilder an Gegenständen dunkeln von selbst mit ab. Alles andere mit `MeshBasicMaterial`, das keine Lampe ist (Deko am Raum, Schwebeteilchen), braucht `nachtDunkel(material, Farbe)`.
- **Lichter:** sieben Bauarten je Raum, gemischt aus Tisch, Boden, Wand und hängend, mindestens zwei mit Muster, Strahl oder Bewegung.
- **Klang:** leise, weich, unregelmäßig (`a.next=rnd(…)`), nie ein Dauergeräusch. Immer `if(!quiet())`. Material der neuen Dinge in `HSM_MAT` eintragen, damit Holz, Glas und Stoff richtig klingen.

## 5. Ablauf

1. **Steckbrief** (Abschnitt 6) mit dem Besitzer füllen: viele konkrete Auswahlfragen mit Vorschlägen. Erst danach bauen.
2. **Ein Raum zuerst**, komplett bis zur Abnahme. Bilder zeigen, Rückmeldung einholen, dann die übrigen vier. Was der Besitzer an einem Raum anmerkt, gilt für alle.
3. Je Raum: Form und Fenster → Prachtstück und feste Möbel in 2–3 Anordnungen → Möbel zum Aufstellen → Gegenstände → Tier → Tür, Lichter, Themen → Klänge und Anklickdinge → messen und auffüllen.
4. Auffüllen heißt: messen, wo Flächen leer bleiben, und dafür passende Dinge erfinden. Nicht einfach die Anzahl erhöhen.
5. Das Kapitel erscheint erst, wenn alle Räume abgenommen sind. Bis dahin bleibt der Eintrag in `kapitel.js` draußen.

## 6. Steckbrief zum Ausfüllen

**Kapitel:** Zeitalter/Ort · Jahr · Name · gemeinsame Stimmung · Übergang aus dem vorigen Kapitel · Oberfläche (Schrift, Farben der Knöpfe) · Musik · verbindendes Extra (wie die Banner und Fackeln der Burg)

**Je Raum:** ein Satz · Form und Höhe · Prachtstück und was es kann · Blick nach draußen · Möbelstil und besondere Stauraum-Art · 10+ typische Dinge · Tier, wie es sich bewegt und was es anstellt · Rückzugsort · Tür · 3+ Dinge zum Anklicken · Klang · vier Farben · kleines Osterei (freiwillig)

## 7. Wo was eingetragen wird

Neue Kapitel nutzen die Level-Nummern **ab 16** (11–15 ist das Piratenschiff). Nummern nie ändern oder neu vergeben, daran hängen Spielstände, Fotos und Sticker. Menü, Katalog, Pfeile, Zahlentasten, Freischalten und Zeitreise lesen `kapitel.js` und brauchen nichts Weiteres.

| Datei | Eintrag |
|---|---|
| `kapitel.js` | Kapitel in `KAPITEL`: Name, Räume, Jahr, Begrüßung, Registerfarben, freiwillig `lied` |
| neue Datei `raeume….js` | `LEVELS[11]={title:'1 · …',actor,bg:'hell,mittel,dunkel',hint,items:[]}`, Gegenstände `KIT.it/col`, Möbel `KIT.mobel/kasten`, `KIT.register(11,{build,items,hint,bg,layouts,light,glows,update,tap})`, `STICKERS.push(['done11',Emoji,Name,Text])`, `CATS…types`, `STACK`, `HANG`, `HSM_MAT` |
| `index.html` | `<script>` der neuen Datei **nach `mehr2.js` und vor `tueren.js`** |
| `tueren.js` | `DOORS[11]`, Blick dahinter in `VIEW`, Klang in `SND` |
| `rueckzug.js` | Rückzugsort mit `rz(…)`, `HSM_RUECKZUG`, Liegeplatz |
| Tier | Modell und `spawnActor` nach dem Muster in `raeume2000.js`, Ruhepose in `tiere.js`, Aufnahmen in `tierklaenge.js` |
| `farben.js` / `themen.js` | Palette `P(11,…)` / `THEMEN[11]` |
| `lichtmodelle.js` | sieben Mal `L(11,…)` |
| Lichter-Kiste | `(window.HSM_LICHTKISTE=window.HSM_LICHTKISTE||{})[11]={name,farben,licht,rund,zier}` in der neuen Raum-Datei |
| CSS | `body[data-kapitel="3"]` für eine eigene Oberfläche des Kapitels |

**Kürzer, seit Kapitel 3:** Alles zu einem Raum in *einer* Datei sammeln: `HSM_RAUM[n]={tuer,rueckzug,rollen,themen,lichter(L,helfer),…}`, die Dateien oben holen es sich von dort. Tier mit `HSM_TIERART(name,{base,snd,name,rad,drain,call,make,ruhe,nach})`. Vorbild: `SCHIFF.raum()` in `schiff.js` und `schiff1.js` … `schiff5.js`. So lassen sich mehrere Räume gleichzeitig bauen.

`LEVELS[n]=…` schreiben, nie `LEVELS.push`: Platz 10 gehört dem Tutorial.

## 8. Abnahme

- [ ] `titel.js`: Diorama des Kapitels und sein Platz in der Titelszene (sonst erscheint nur ein Karton)
- [ ] `node werkzeuge/raumpruefung.js 11 --bilder <ordner außerhalb des Projekts>`: kein ✗, jedes ! angesehen und begründet
- [ ] Bilder leer, voll und bei Nacht neben dem Wohnzimmer verglichen: wirkt gleich voll, gleich detailliert, nichts sticht nachts heraus
- [ ] mit echter Maus: Kiste ausräumen, Schublade und Schrank, Stapel, Kleiderstange, Bild aufhängen, Möbel an jede Wand schieben, R, F, Strg+Z
- [ ] jede Anordnung: Tür, Fenster und Weg des Tiers frei
- [ ] Tier: laufen, hochheben, absetzen, Unfug, Ausruhen, Nickerchen
- [ ] alle Anklickdinge, Tür, Themen, Palette, alle sieben Lichter
- [ ] alle anderen Räume und das Tutorial unverändert, keine Fehler in der Konsole
- [ ] Spielstand der vorigen Version laden: alles steht noch am selben Platz
- [ ] Der Besitzer hat Bilder gesehen und zugestimmt

**Podeste und Decks:** Erhöhte Bereiche mit eigenem Boden legt `KIT.stufen` an (siehe „Erhöhte Decks“ in `CLAUDE.md`, Vorbild `schiff5.js`).

## Räume im Freien
Vorgabe des Besitzers: kein Plateau, kein Sockel, keine Kante. Der Platzierbereich bleibt erkennbar, geht aber weich in die Umgebung über (Vorbild: Bandenlager, `land` in `western.js`).
