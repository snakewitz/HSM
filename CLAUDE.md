# Home Sweet Mess – Projektnotizen für Claude

Gemütliches isometrisches Einräum-Spiel im Pixel-Look (Three.js r128, reines HTML/JS, kein Build).
Live: https://snakewitz.github.io/HSM/ (GitHub Pages, gebaut aus `main`).

**Antworten immer auf Deutsch.**

## Zusammenarbeit
- Vor größeren Gestaltungsschritten viele konkrete Auswahlfragen mit Vorschlägen stellen, auch zu kleinen Details.
- Getestete Spieländerungen dürfen ohne Rückfrage committet und gepusht werden (Vorgabe des Besitzers).
- Erst testen, dann pushen. Live ist eine Änderung erst, wenn sie in `main` liegt. Kann eine Sitzung nur einen eigenen Zweig pushen, einen Pull Request öffnen und Bescheid sagen.
- Commit-Autor: `snakewitz <snakewitz@users.noreply.github.com>`.
- Versionen heißen „Beta NN“ (früher v0.NN, Beta 68 = v0.68). Bei jedem Push die Anzeige in `index.html` (`id="ver"`, Format `Beta 69 · TT.MM.JJJJ`) um 1 erhöhen, Datum aktualisieren und die neue Nummer nennen. Bei geänderten Skripten auch `?v=` hochsetzen (gleiche Zahl).

## Vorgaben zum Spieldesign
- Kapitel in verschiedenen Zeitaltern: Kapitel 1 sind fünf Räume der 2000er, Kapitel 2 eine Ritterburg, Kapitel 3 ein Piratenschiff (fünf Räume eines einzigen Schiffs), Kapitel 4 eine Bande im Wilden Westen, Kapitel 5 die Neonstadt Halogen (2091).
- Jeder Raum ist individuell: eigene Grundriss-Form, eigener Möbelstil, eigene Stauraum-Arten, ein Prachtstück, eigenes Tier. Zwischen Räumen wiederholt sich nichts (Gegenstände, Möbel, Deko).
- Gilt für alle Räume, auch künftige: ein paar Möbel stehen schon, den Rest stellt man selbst auf (R dreht, F wechselt die Variante).
- Wenn alles verräumt ist, bleibt kaum Platz übrig.
- Keine Tipps und keine Wertung, wohin etwas gehört. Logisch angeordnete Räume, feste Einrastpunkte, nichts glitcht durcheinander, nichts flackert.
- Tiere wollen vor allem Aufmerksamkeit und lassen sich hochheben; Unfug nur bei Vernachlässigung.
- Stimmung: Blick nach draußen, Bewegung, eigene Raumklänge, Dinge zum Anklicken.
- Große Räume beim Start ganz sichtbar; Mausrad zoomt, leeren Boden ziehen verschiebt, Q/E drehen. Rechte Maustaste halten und hoch/runter ziehen kippt die Ansicht (Rechtsklick = Standardwinkel, Einstellungen: Standard überschreiben/Reset, `HSM_CAM` in kit.js). Im Tutorial bleibt der Winkel fest.
- Schlichte Oberfläche. Bisher nur für den PC.

## Voraussetzungen für jedes neue Level
**Neue Kapitel und Räume immer nach dem Bauplan in `KAPITEL.md` bauen** (Steckbrief, Maße, Eintragstellen, Abnahme) und mit `node werkzeuge/raumpruefung.js` prüfen.
- Eigene Items und eigene Möbel (nichts aus anderen Räumen wiederholen).
- Einheitliche Farben: Palette des Raums in `farben.js` eintragen (`KIT.palette`), jedes Möbel kann jede Palettenfarbe annehmen. Paletten dürfen sich zwischen Räumen unterscheiden.
- Raumgröße und Grundrissform variabel und individuell.
- Alles bisher Gewünschte: R dreht in 8 Schritten, F wechselt Variante und Farbe (bleibt auch nach Fehlplatzierung), weiche beruhigende Klänge, passende Item-Anzahl.
- Eine eigene Tür in `tueren.js` (logisch platziert, nicht hinter Möbeln oder Fenstern, in allen Anordnungen frei).
- Eigene Lichter in `lichtmodelle.js` und eine eigene Lichter-Kiste in `lichter.js` (`KNAME`, `KC`, `KLICHT`).
- Eigene Raum-Themen in `themen.js`. Fenster sitzen ganz in der Wand (nicht im Dach), nichts verdeckt sie.
- Beispiele des Besitzers aus einem Level gelten immer für alle Level; per Skript über alle Level prüfen. Ausnahme: Das Tutorial (Level 10) bleibt bei neuen Updates unverändert.

## Aufbau
Die Skripte überschreiben nacheinander globale Funktionen; die Reihenfolge in `index.html` ist wichtig.

| Datei | Inhalt |
|---|---|
| `index.html` | Grundspiel: Darstellung, Eingabe, Tiere, Speichern, Klänge |
| `kapitel.js` | Tabelle `KAPITEL`: welche Räume zu welchem Kapitel gehören, Name, Jahr, Registerfarben, Freischalten (`kapVon`, `kapOffen`, `alleRaeume`). Einzige Stelle dafür, nirgends sonst Level-Nummern abzählen; Tutorial erkennt man mit `istTut()` |
| `mittelalter.js` | Kapitel 2: Burg-Aktionen, Geheimfach, fliegende Bücher |
| `raeume.js` | Gegenstände, Sets, Schrankansichten: erster Klick öffnet nur, Klick ins Innere gibt die Ansicht (Schubladen und niedrige Schränke von oben, hohe von vorn), Klick auf Tür/Front schließt. Mit passendem Item in der Hand 0,4 s über Schrank/Schublade: geht auf und fokussiert, nach dem Ablegen zurück und zu |
| `kit.js` | Baukasten für Räume: Vieleck-Wände, aufstellbare Möbel (wandern mit allem darauf/darin), WASD/Pfeile, Stimmung, Anklickdinge |
| `ablegen.js` | Ablegen auf Möbelflächen (`HSM_ABLEGEN`): echter Umriss, Lückensuche, Ausweichen; siehe „Ablegen und Drehen“. Lädt nach `kit.js` |
| `musterraeume.js` | Wohnzimmer und Thronsaal |
| `raeume2000.js` | Dachzimmer, Retro-Diner, Spa-Bad, Baumhaus |
| `raeumeburg.js` | Turmzimmer, Gewölbeküche, Schmiede, Zauberturm |
| `vielfalt.js` | zusätzliche Gegenstände für alle Räume (je Raum eigene) |
| `nachschub.js` | Nachschub je Raum: weitere eigene Gegenstände und Möbel, damit Stauraum fast voll wird (Puffer 1–2 Plätze je Stauraum-Möbel); alte Spielstände bekommen fehlende Dinge in die Kisten |
| `mehr1.js` | Weitere eigene Gegenstände für Dachzimmer, Diner, Spa-Bad, Baumhaus (`HSM_MEHR1`), damit alle Flächen voll werden |
| `mehr2.js` | Dasselbe für die Burg (Level 5–9), im Thronsaal auch Tische und Stühle (`HSM_MEHR2`) |
| `schiff.js` | Kapitel 3, gemeinsame Bausteine (`SCHIFF`): Rumpf, Fenster mit Meer, Laternen, Schaukeln (`pendel`, abschaltbar), Spuk bei „Licht aus“, Kartenteile, Zeichen/Segel/Flagge, `SCHIFF.raum(n,{…})`. Neue Räume tragen Tür, Themen, Palette, Lichter, Kiste, Rückzugsort und Tier gesammelt in `HSM_RAUM[n]` ein; `tueren.js`, `themen.js`, `farben.js`, `lichtmodelle.js`, `lichter.js`, `rueckzug.js` lesen es von dort |
| `schiff1.js` … `schiff5.js` | Laderaum, Kombüse, Mannschaftsdeck, Kapitänskajüte, Oberdeck (Level 11–15), je Raum eine Datei; Kürzel `la_ ko_ ma_ ka_ od_` |
| `schiff5b.js` | Kapitänsdinge und -möbel fürs Achterdeck (`od_k…`, `m_od_k…`), lädt vor `schiff5.js` |
| `western.js` | Kapitel 4 „Die Abendrot-Bande“ (1880), gemeinsame Bausteine (`WILD`): Zustand der Bande in `S.bande` (`WILD.stand`), lebendige Stoffbilder (`tuch`), schaltbare Teile (`wenn`, `lack`, `neuMalen`), Landschaften, `WILD.raum(n,{…})`. Draußen gibt es keinen Sockel: `land(a,art,hinten)` legt ein durchgehendes Gelände (`hoehe`, `wieseTex`), die Erde des Lagers franst darin aus (`erdeTex`), hinter Felswänden steigt ein `hang` an; Landschaft trägt `userData.fest` (Themen lassen sie in Ruhe). |
| `western5a.js`, `western5.js` | Bandenlager (Level 20, Kürzel `lg_`): Gegenstände; Zelte, Möbel, Pferd (wird gestriegelt statt hochgehoben), Raum. |
| `western1.js` … `western4.js` | Kapitel 4, je Raum eine Datei: Berghütte (16, `bh_`), Gepäckwagen im fahrenden Zug (17, `gw_`), Bar (18, `sb_`), Herrenhaus im Sumpf (19, `hh_`). `skizze(g,{L,K,tinte,zeichen})` in `HSM_RAUM[n]` zeichnet das Blatt im Skizzenbuch |
| `domino.js` | Domino gegen Louis (`HSM_SPIEL.auf()/zu()`), geöffnet über den Spieltisch der Bar; Spielstand in `S.bande.domino`, Stile in `papier.css` („#domino“) |
| `bande.js` | Kapitel 4, Oberfläche (`HSM_BANDE`): Zettel „Lager gestalten“ (Zelt-Knopf/V), Skizzenbuch („Tagebuch“, Knopf/T in allen Räumen des Kapitels) mit Karte, Fängen und Sepiafotos (`hsm-bande-fotos-N`). Lädt nach `schiffsansicht.js` |
| `neon.js` | Kapitel 5 „Die Nachtfalter“ (2091), gemeinsame Bausteine (`NEON`): `stadt(a,{…})` Megacity rundum mit je einem Zeichenaufruf (hoch oben `tief:-26` oder Straßenhöhe `tief:0`; Türme zur Kamera hin sinken weg), `regen`, Leuchtröhren `roehre`, Leuchtschrift `schild`, `holo`, Bildschirme `schirm`/`live`, farbige Nachbilder `nachbild`, `funken`, `NEON.raum(n,{…})`. Alles Neon läuft über `a.neon`/`a.holos` und dimmt bei „Licht aus“ von selbst; `an` (0/1) schaltet es. Louis’ Dominostein (`NEON.domino`) liegt in jedem Raum des Kapitels |
| `neon1.js` … `neon5.js` | Kapitel 5, je Raum eine Datei: Wohnkapsel (21, `wk_`), Flickstube (22, `fs_`), Nudelbar (23, `nb_`), Werkhalle (24, `wh_`), Dachgarten (25, `dg_`; Hauptschalter: Stadt dunkel, Sterne erscheinen) |
| `falter.js` | Kapitel 5: Spielautomat „Letzte Lieferung“ (`HSM_ARCADE.auf()/zu()`, Rekord `S.arcade`), geöffnet über den Automaten der Nudelbar, und der Nachtfunk (`HSM_FUNK`, Knopf/T): Gruppenchat, je Raum drei Stufen (betreten, halb, fertig), Stand in `S.funk`. Stile in `papier.css` |
| `tueren.js` | Je Raum eine Tür, logisch gesetzt und in allen Möbel-Anordnungen frei: Zimmertür (Dachzimmer, Wohnzimmer, Spa-Bad), Sondertür (Diner-Schwingtür, Baumhaus-Falltür), Burg-Rundbogentür. Anklicken öffnet kurz (Blick dahinter, eigener Klang), das Tier schaut nach; davor bleibt Boden frei. Neue Level brauchen einen Eintrag in `DOORS` |
| `burgleben.js` | Lebendige Burg: Banner, Wappen, Fackeln, Fenstervögel zum Anklicken (Level 5, 6, 8, 9) |
| `tierklaenge.js` | Echte Tierklänge aus Aufnahmen (`klaenge/`, Quellen in `klaenge/QUELLEN.txt`). Kapitel 1: Hund (Bellen, Grummeln beim Hochheben und vor Unfug, Welpe heller), Katze (Miau, Schnurren beim Hochheben), Saugroboter (kein Dauerbrummen; Saugerlaut in wechselnder Tonhöhe beim Anstoßen und Hochheben), Schildkröte (Stöhnen; Klavier-Akkord nur solange sie in der Hand ist), Hase (Laute; eigener Laut beim Hochheben). Kapitel 2 (Gans, Narr, Eule; Hermelin, Drache offen) wird später neu gemacht, Kapitel 3 klingt noch synthetisch. Fehlt eine Datei, bleibt der Synth-Klang |
| `rueckzug.js` | Rückzugsort je Level (`HSM_RUECKZUG`, Liegeplatz `HSM_RUECKZUG_SPOT`): Hundekörbchen, Kratzbaum, Ladestation, Steinhöhle, Heuhäuschen, Samtkörbchen, Strohnest, Kissenhaufen, Goldhort, Sitzstange (Tutorial ohne). Neue Level brauchen einen Eintrag |
| `tiere.js` | Tierverhalten: Wegfinden (A*), Tragen ohne durch Möbel zu rutschen, Absetzen auf freien Möbelflächen, Rückzugsort (verschiebbar, niedrige auch auf Möbel, hohe nur Boden) mit Ausruhen (Leiste sinkt halb so schnell) und seltenem Nickerchen (alle 3–5 min, ~20 s, füllt auf); Saugroboter fährt zur Ladestation |
| `farben.js` | Farbpaletten je Raum: `[Name, Hauptfarbe, Akzent, Detail]`. Alle Möbel eines Raums können jede Hauptfarbe annehmen; Holz, Metall und Griffe behalten ihre eigene Farbe. Teile bekommen ihre Rolle automatisch, Ausnahmen in `ROLLEN` |
| `themen.js` | Raum-Themen (🎨/C): färbt Wände, Rahmen, Boden, Leisten, Balken, Deko je Raum um (4 Themen + Original je Level, `THEMEN`); Möbel, Items, Kisten, Tiere bleiben. Neue Level brauchen einen Eintrag |
| `fertig.js` | Fertig-Moment mit Erinnerungsfoto im Album, zufriedene Tiere im fertigen Raum, Rückgängig (Strg+Z), ruhige Musik |
| `papier.css` / `papier.js` | Papier-Stil der **ganzen** Oberfläche: Zettel, Pappe, Klebeband, Tinte, ein Rot. Farben und Schriften nur dort (`:root`), Zeichen als SVG über `HSM_PAPIER.icon`, leise Papierklänge `HSM_PAPIER.klang`. Neue Anzeigen nehmen `.papier`/`.panel`, `.knopf` (`haupt`, `klein`, `sicher`, `band`), keine Emojis auf Knöpfen. `papier.css` lädt im body und gewinnt gegen die Stile der Skripte. Schriften in `schrift/` (OFL) |
| `titel.js` | 3D-Szene hinter dem Hauptmenü (`HSM_TITEL`): Umzugstag am Haus nach PC-Uhr und Jahreszeit, Dinge zum Anklicken, Kapitel-Dioramen, Fahrt durch die Haustür, Minispiel „Kartons stapeln“ (`hsm-stapel-rekord`). Neue Kapitel bekommen dort ein Diorama und einen Platz in der Szene |
| `menu.js` | Hauptmenü beim Start (`wo='titel'`; „Spielen“ zeigt die Räume des zuletzt gespielten Kapitels, dort dezent das Kapitel wechseln, Enter spielt weiter; „Kapitel“ die Dioramen, die der Besitzer ausdrücklich behalten will) und Pausenzettel mit Esc/☰ im Raum (`wo='pause'`): Räume, Einstellungen (Ton, Bild, Steuerung; `hsm-glatt`), Album, drei Spielstände, Speichern (Strg+S). `insSpiel(n)` geht durch die Tür in den Raum, `zumTitel()` zurück. Raumbilder je Spielstand in `hsm-bilder-N`. Tutorial-Level „Umzugstag“ mit Welpe: Ein Pixel-Zeiger (iPad: Stift + Finger) macht jeden Schritt mit echten, danach zurückgesetzten Eingaben vor; echte Eingaben beenden die Vorführung (`HSM_INPUTGATE` in ipad.js) |
| `oberflaeche.js` | Schlichte Oberfläche: oben rechts nur Fortschritt (alte Knöpfe versteckt im DOM, Tasten gehen weiter), Steuerungshilfe als Overlay, Lautstärke-Regler, Level-Pfeile links/rechts (Umlauf im Kapitel, nicht im Tutorial) mit Rutsch-Übergang (`HSM_UI`) |
| `adminwerkzeug.js` | Admin-Testwerkzeuge (`HSM_ADMIN_TOOLS`): Möbel aufstellen, alles einräumen, Raum füllen/leeren, Leckerli |
| `lichtmodelle.js` | Je Raum 7 eigene Lichter (Tisch, Boden, Wand, hängend) als Bauplan `L(Raum, Schlüssel, Name, Halterung, Eigenschaften, draw)`; neue Level brauchen einen eigenen Satz |
| `lichter.js` | Lichter-Kiste je Raum (unbegrenzt, zählt nicht zum Fortschritt), Mini-Leiste am Licht (an/aus, Helligkeit, Farbe, Bewegung, Reichweite, Kegel, Nacht-Automatik, Höhe), Stimmungen für alle, Hängelichter, Schein/Muster auf Boden und Wand. Gespeichert in `S.levels[n].licht`/`.lk`, nicht in `items`. Lädt nach `oberflaeche.js` |
| `katalog.js` | Katalog (📖/K, sobald ein Kapitel geschafft ist): Heft mit Registern je Raum, Rubriken, Suche; alles in jedem Raum frei aufstellbar, zählt nicht zum Fortschritt (`it.kat`, `rec.g`; gespeichert als `items[].k`, `mobel[].g`). Mülleimer beim Ziehen/Entf löscht Dinge und Möbel (`weg` merkt gelöschte Originale), Strg+Z holt zurück. Neue Level erscheinen von selbst (`kapitel.js`). Lädt nach `lichter.js` |
| `schiffsansicht.js` | Das ganze Schiff (⛵/V in Kapitel 3, `HSM_SCHIFF`): schwarze Galeone, wächst mit jedem fertigen Raum (Segel, Lichter), Bordwand aufschneidbar, innen die echten eingerichteten Räume (verschmolzen und gemerkt, bis sich der Spielstand ändert). Werft für Name, Flagge, Segel; Ausfahrt als Finale nach Raum 5. Gespeichert in `S.schiff` (`name, zeichen, tuch, farbe, muster, fetzen, karte, schatz, fahrt`). Teile über Deck, die dort eigene Segel verdecken würden, tragen `userData.takelage` |
| `schildkroete.js` | Osterei im Spa-Bad: Schildkröte nach 3 s Halten sauer, starrt 1,6 s in die Kamera und kommt näher, bis nur ihr Gesicht zu sehen ist; nach dem Loslassen sitzt sie wieder an ihrer alten Stelle. Lädt als letztes Skript |
| `ipad.js` | iPad: Apple Pencil greift, Finger schieben/zoomen/drehen, Leiste unten links |
| `fotos.js` | verschlüsselte Fotos |

Level-Reihenfolge: 0–4 Dachzimmer, Retro-Diner, Wohnzimmer, Spa-Bad, Baumhaus; 5–9 Turmgemach, Gewölbeküche, Thronsaal, Schmiede, Zauberturm; 10 Tutorial (nur übers Menü, zählt nicht als Fortschritt, keine Sticker); 11–15 Laderaum, Kombüse, Mannschaftsdeck, Kapitänskajüte, Oberdeck. 16–20 Berghütte, Gepäckwagen, Bar, Herrenhaus, Bandenlager. 21–25 Wohnkapsel, Flickstube, Nudelbar, Werkhalle, Dachgarten. Neue Kapitel ab Level 26.
Tiere: Hund, Katze, Saugroboter, Schildkröte, Hase; in der Burg Hermelin (5), Gans (6), Narr (7), Drache (8), Eule (9); auf dem Schiff Krabbe (11), Krake im Eimer (12), Äffchen (13), Papagei (14), Pelikan (15); in Kapitel 4 Fuchs (16), Waschbär (17), Hahn (18), Alligator (19), Pferd (20); in Kapitel 5 Chamäleon (21), Spinnen-Drohne (22), Roter Panda (23), Magnet-Igel (24), Krähe (25). Erinnerungsfotos liegen in `localStorage` unter `hsm-fotos-N` (N = Spielstand).

## Ablegen und Drehen
Alle Möbelflächen haben Einrastplätze im Raster 0,25 (Lage der Fläche: `o`, `t`, `n`, `hw`, `hd`, `yaw`; `toLocal`/`toWorldS`). Gleiche Items (jede Variante) bekommen bündige Plätze daneben, flache/niedrige stapeln sich (`stackOf`). R dreht alles in 8 Stufen, außer stufenlos ist an. Nichts geht kaputt; Tiere werfen nur herunter.

`ablegen.js` rechnet mit dem echten Umriss jedes Dings (`umriss`, gedreht auch schräg), nicht mit Kasten oder Kreis. Reihenfolge: ordentliche Plätze (Raster, bündig am Rand oder Nachbarn), sonst jede echte Lücke, sonst dreht sich das Ding von selbst (`it.wunsch` merkt die gewünschte Drehung), sonst die nächste passende Fläche desselben Möbels. Zielt man knapp über ein Regal, gilt das Regal. `luftraum(s)` erkennt selbst, was vom Möbel auf oder über einer offenen Fläche sitzt (Schornstein, Bildschirm), dort landet nichts. Wird eine Fläche umgebaut, `surf(…).neu=1` setzen: Dinge alter Stände, die nun im Möbel stecken, rücken beim Laden auf den nächsten freien Platz; sonst verschiebt das Laden nichts.

Möbel (`mobelHover` in kit.js) suchen den nächsten freien Platz im Umkreis von 1,05, richten sich an schrägen Wänden aus und liegen bündig an; die Markierung zeigt genau den Ablageort. Wanddinge (`stoert`, `wallPlacement`): Es zählt jedes Bauteil einzeln, darum bleibt die Wand über, neben und hinter niedrigen Möbeln frei; ab Höhe 2,3 sperrt alles bis 0,6 vor der Wand. Im Dachzimmer reicht die Wand bis in den Giebel (`w.giebel`).
Dezenter heller Umriss beim Hovern zeigt, was ein Klick aufnimmt (`oberflaeche.js`, `saum`).

„Licht aus“ (`S.night`) dunkelt auch den Hintergrund ab (`nachtTief`). Was von selbst leuchtet und keine Lichtquelle ist (`MeshBasicMaterial`), braucht `nachtDunkel(material, Faktor)`.

## Erhöhte Decks (Oberdeck)
`KIT.stufen([{y,a,b}…], Treppen)` teilt den Boden entlang x in Zonen mit eigener Höhe (`ROOM.stufen`); darunter gibt es keinen zweiten Boden. Bodenhöhe immer über `hoeheAn(x,z)`, Bodenfläche über `bodenAn(x,z)`, Zeiger auf den Boden über `bodenStrahl(o,d,dy)` holen, nie mit y=0 rechnen. Sperren mit `frei:true` sind begehbar, aber nichts darf darauf stehen (Treppen, vor der Tür). Boden-Netze oben brauchen `userData.boden`. Der Umriss `PTS` in `schiff5.js` muss zu `ORT[15].p` und zur obersten `LINIE` in `schiffsansicht.js` passen.
Wird ein Grundriss so umgebaut, dass alte Stände nicht mehr passen, `bau` im Raum hochzählen: Der Raum fängt dann frisch an. Nur nach Rücksprache.

## Kleidung aufhängen
Kleidung mit einem Eintrag in `HANG` (kit.js, vielfalt.js) hängt sich an Stangen (`rail()` bzw. `MOBEL[key].rails`). Neue Kleidung braucht einen `HANG`-Eintrag, neue Kleiderständer eine Stange.

## Testen
`node werkzeuge/raumpruefung.js [Level]` füllt jeden Raum in jeder Anordnung, prüft Platz, Speichern, Doppelungen und misst Fülle und Details (rund 1 min für alle).
Mit einem lokalen Webserver ausliefern und im Browser alle 26 Level laden (Konsole auf Fehler prüfen). Spielstände liegen in `localStorage` unter `hsm-save-1` bis `-3` (Vorschau `hsm-info-N`), der aktive in `hsm-slot`; `hsm-tutorial-1` merkt das erledigte Tutorial. Beim Start öffnet das Hauptmenü.
Vor jedem Push mit Änderungen an Möbeln oder Speichern prüfen: voller Raum → Seite neu laden → alles steht noch am selben Platz, auch mit einem Stand der vorigen Version. `flaecheZu` (index.html) findet Flächen notfalls über die Lage wieder. Nach einem Versionswechsel liegt der alte Stand in `hsm-save-N-sicherung` (zurückholen unter Spielstände).
`loadLevel` speichert zuerst den aktuellen Raum: Für einen frischen Raum vorher in einen anderen wechseln.

## Niemals ins Repository (es ist öffentlich)
Unverschlüsselte Fotos, das Foto-Passwort, der geheime Link sowie lokale Dateien aus der Fehlersuche.

## Admin-Menü
Taste L, Passwort `1234-admin` (nur Schutz vor versehentlichem Öffnen, der Code ist öffentlich), gilt bis zum Neuladen. Enthält Kapitel einzeln freischalten, Katalog komplett, Alles zurücksetzen, Level direkt laden, Raum-Werkzeuge und Tier-Steuerung (einfrieren, Nickerchen, Unfug, Betteln, Aufmerksamkeit 0/100). Test- und Admin-Funktionen gehören nur dorthin.

## Offen
Spielstände vielleicht später online.
