[English](README.md) · **Deutsch**

# Chroma · Design-Grundlagen

[tokens.json](tokens.json) enthält die gemeinsamen Werte. [preview.de.html](preview.de.html) zeigt die Auswirkungen auf eine Dateiliste. Für die lokale Vorschau im Projektordner `python -m http.server 8000 --bind 127.0.0.1` starten und [Vorschau öffnen](http://127.0.0.1:8000/foundations/preview.de.html).

## Was eine App übernimmt

| Vorbild | Übernahme in Chroma |
| --- | --- |
| Eolas | Kleine Radien und optionale Serifentitel, Bedienung in Sans |
| Renovo | 8/12 für Felder und Gruppen, 40 für Aktionen, Monospace für Pfade |
| MiiM | Weiche Konturen mit 14/18/24 für Felder, Karten und Dialoge |
| Orbis | 96 als Mindesthöhe einer TV-Zeile und gut sichtbarer Fokus |
| NuAmp | Dichte Werkzeugleisten, gut unterscheidbare Ziffern und Symbole |

Die Profile sind Vorschläge für neue Oberflächen. Bestehende Werte wie MiiMs Hi-Fi-Radien 10/12/18 dürfen als benannte App-Ausnahme erhalten bleiben. Die Regenbogenblüte gehört zur Dokumentation. Jede App behält ihre Marke.

## Layout und Bedienung

Einheiten sind logische Grössen. Web verwendet CSS-Pixel und skalierbare Schrift in rem, Android dp und sp, Desktop die logischen Einheiten des Toolkits. In Rust die Werte einmal in die Koordinaten des Renderers übertragen. Bei bereits skalierten logischen Punkten entfällt ein weiterer DPI-Faktor.

Abstände folgen einem 4er-Raster mit 8 als Hauptschritt. Die Dichte regelt Zwischenraum, Innenabstand und Aussenrand. Auf schmalen Ansichten den Rand bis auf 12 reduzieren, Werkzeugleisten umbrechen und sekundäre Informationen unter den Titel setzen. Lesereihenfolge und erreichbare Aktionen erhalten.

| Dichte | Abstand | Innen | Rand | Aktion | Zeile |
| --- | ---: | ---: | ---: | ---: | ---: |
| Kompakt | 8 | 12 | 16 | 36 | 40 |
| Standard | 12 | 16 | 24 | 40 | 48 |
| Grosszügig | 16 | 24 | 32 | 48 | 56 |

Bedienhöhe = Maximum aus Aktion, Eingabeziel und tatsächlichem Platzbedarf. Zeilenhöhe = Maximum aus Dichtezeile, Eingabezeile, Bedienhöhe und Inhalt. Dieselbe Zielgrösse gilt für die Breite. Touch mindestens 48, TV mindestens 64 mit Zeilen ab 96. Auf Hybridgeräten bei möglicher Touchbedienung die grössere Zielfläche beibehalten. Keine überlappenden Trefferflächen.

## Schrift und Form

Das bevorzugte Profil E kombiniert Fraunces für Titel und Abschnittsüberschriften mit DM Sans für Fliesstext, Navigation und Bedienelemente. Pfade, Zeitcodes und technische Werte erhalten Monospace. Zahlen in Spalten mit gleich breiten Ziffern setzen. Schriften mit der App ausliefern. Die [lokalen Originaldateien und Lizenzen](../assets/fonts/) entsprechen dem Schriftvergleich. Bei fehlendem Gewicht 600 verwendet die Vorschau den verfügbaren fetten Schnitt 700.

Die Skala reicht von 12/18 für Zusatzinfos über 14/22 für Bedienoberflächen und 16/24 für Lesetext bis 20/28 und 28/36 für Überschriften. Erste Zahl = Schriftgrösse, zweite = Zeilenhöhe. Alle Rollen samt Zeilenhöhe mit dem Faktor input.body / 14 und der persönlichen Schriftvergrösserung skalieren. Für Texteingaben mindestens 16 bei Touch. Bei 200 % Textgrösse bleiben Aktionen und Inhalt erreichbar.

| Form | Feld | Gruppe | Dialog |
| --- | ---: | ---: | ---: |
| Präzise | 6 | 10 | 14 |
| Ausgewogen | 8 | 12 | 18 |
| Weich | 14 | 18 | 24 |

Ein Profil je Theme, identisch in Hell und Dunkel. Kreise bleiben für runde Motive und Schaltergriffe reserviert. Icons im 24er-Raster mit Strich 2, runden Enden und Verbindungen zeichnen. Symbolgrösse je Eingabeart anpassen. Reine Symbolaktionen benötigen einen zugänglichen Namen, bei Bedarf auch einen Hinweis bei Fokus.

## Flächen, Bewegung und Zugänglichkeit

- Arbeitsfläche und Gruppen durch Tonwert oder Linie trennen. Schwebende Menüs und Dialoge dürfen Schatten verwenden. In elevation bezeichnet y die vertikale Verschiebung, blur den Weichzeichner und alpha die Deckkraft von Schwarz. Ohne Schatten oder Transparenz müssen Grenzen sichtbar bleiben.
- Alle colorRoles pro Modus belegen. Text auf jeder verwendeten Fläche prüfen, einschliesslich onPrimary auf primary, hover und pressed sowie onSelection auf selection. Projektziele für normalen Text 4,5 zu 1, für grosse Titel ab 24 oder fett ab 19 sowie erforderliche Konturen und Fokus 3 zu 1, bei erhöhtem Kontrast für normalen Text 7 zu 1. Fehler, Auswahl und Erfolg mit Text oder Symbol kennzeichnen. Eigene Akzentfarben nur nach erneuter Prüfung anwenden.
- Fokus aussen mit Ring und Abstand 2/2, am TV 3/4. Bei Bedarf zweite kontrastierende Kontur. Tab-Reihenfolge folgt dem Layout. Am TV Richtungstasten, Bestätigen und Zurück unterstützen. Beim Schliessen eines Dialogs Fokus zurückgeben. Fokus bleibt unabhängig von Auswahl erkennbar.
- Rückmeldung, Flächenwechsel und Dialoge dauern 120/180/240 ms. Reduziert erlaubt nur kurze Farbwechsel bis 80 ms. Aus setzt alle Zeiten auf null. Die strengere Vorgabe aus System und App hat Vorrang. Fokus und Eingabe reagieren unmittelbar.

## Umsetzung für Claude und Rust

1. JSON als versionierte Quelle verwenden. In Rust etwa mit typisierten Strukturen und serde einlesen oder beim Build generieren. Unbekannte Profilnamen auf defaults zurückführen. Unvollständige Werte beim Build melden.
2. Geräteprofil bestimmen. App-Vorgaben und Theme laden, dann persönliche Dichte, Modus und Bedienhilfen anwenden. Mindestgrössen zuletzt prüfen. Farben, Form und Titelstil dürfen sich mit dem Theme ändern. Dichte, Eingabeart und Schriftvergrösserung bleiben unabhängig.
3. Theme und Modus getrennt speichern. Bei Systemmodus auf Änderungen reagieren. Beim Wechsel alle Werte gemeinsam aktualisieren und Fokus, Scrollposition, Eingaben und Auswahl bewahren.
4. Vor Freigabe mit langen deutschen Beschriftungen, 200 % Schrift, Tastatur, Touch, TV, reduzierter Bewegung und beiden Helligkeitsmodi testen. Die Vorschau nutzt eine neutrale Beispielpalette. Die verbindlichen Farbwerte stehen in den [Theme-Definitionen](../tokens/themes.json).

## Persönliche Darstellung

Themes dürfen eigene Formen und Schriftvorgaben mitbringen. Nutzer können Schriftprofil, Form und Dichte unabhängig wählen. Jede Option bietet „Vom Theme übernehmen“. Nur explizite Abweichungen speichern und beim Themewechsel behalten. Beim Zurücksetzen einer einzelnen Option bleibt die übrige Auswahl erhalten. Priorität von niedrig nach hoch ist Systemstandard, App-Vorgabe, Theme, persönliche Auswahl, Anforderungen an die Bedienbarkeit.

### Schriftwahl pro Projekt

| Profil | ID | Titel und Abschnitt | Bedienung und Text |
| --- | --- | --- | --- |
| E · bevorzugt | `editorial` | Fraunces | DM Sans |
| A | `inter` | Inter | Inter |
| B | `plex` | IBM Plex Sans | IBM Plex Sans |

Wenn ein Projekt keine eigene Wahl trifft, gilt E. Für eine neue App die drei Profile mit ihren realen Inhalten vergleichen. Eine bestehende App behält ihre bewusste Schriftwahl. Die Chroma-Wortmarke bleibt unverändert.

Für Claude und Rust gilt der Schlüssel `fontProfile` aus `tokens.json`. Zuerst die Profil-ID nach obiger Priorität bestimmen. Bei `theme` die nächsttiefere Ebene verwenden. Unbekannte IDs auf `defaults.fontProfile` zurückführen. In `fontProfiles` bezeichnet `heading` die Schrift für `title` und `section`, `ui` alle übrigen Rollen ausser `code`. Für Titel die Fallback-Liste aus `fonts[profile.fallback]` anhängen, für Bedienung `fonts.sans`, für Code ausschliesslich `fonts.mono` verwenden.

[Gestaltungsprinzipien und Prüffragen für Claude](principles.de.md)
