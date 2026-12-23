# Bedienelemente

## 4a · Bedienelemente

**Stand 4a** · A, B und C bleiben wählbar. C ist der Favorit. Fächer ist die optionale Untervariante von C für Chroma Bloom. Alle vier Varianten zeigen Buttons, Schalter, Checkboxen und Radiobuttons für dieselbe Aufgabe in MiiM. Die sechs Themes bleiben unverändert.

![Vereinfachte Gegenüberstellung mit Chroma Bloom im Dunkelmodus](vergleich.svg)

[bedienelemente.html](bedienelemente.html) im heruntergeladenen Repository öffnen. Schriftdateien und Logo liegen unter `assets/`. Die Startansicht zeigt alle vier Varianten in Chroma Bloom mit MP3 als ungespeicherter Auswahl. Andere Themes zeigen A, B und C. Unter «Stil» stehen Klar, Studio, Blütenblatt und der Vergleich aller drei bereit. Bei Chroma Bloom und Stil C enthält das zweite Menü Standard, Fächer und den direkten Vergleich. Das Beispiel arbeitet lokal und speichert keine Auswahl über das Neuladen hinaus.

| Entwurf | Merkmal | Worauf beim Vergleich achten? |
| --- | --- | --- |
| A · Klar | Flache Konturen | Lassen sich ausgewählte und inaktive Elemente schnell unterscheiden? |
| B · Studio | Schieberegler mit Griff, eingelassene Gruppen und Druckkante | Hilft die Tiefe bei der Bedienung oder lenkt sie ab? |
| C · Blütenblatt | Gemeinsame Auswahlleiste, runde Nebenaktion und zentrierter Text auf der Hauptaktion | Bleibt der Fokus neben der Farbkante gut erkennbar? |

## Ausprobieren

1. WLAN umschalten und Songtexte auswählen. Die Ansichten teilen sich den Zustand. Das Booklet bleibt als Beispiel deaktiviert.
2. MP3 oder FLAC wählen und «Vormerken» drücken. Es erfolgt kein Download.
3. Eine weitere Änderung vornehmen. «Verwerfen» stellt die letzte vorgemerkte Auswahl wieder her. «Zurücksetzen» setzt die Albumoptionen auf die Ausgangswerte.
4. Zwischen Themes und Modi wechseln. Die Auswahl bleibt bestehen. Mit Tab, Leertaste und Pfeiltasten die Tastaturbedienung prüfen.

Die Übersicht ist eine vereinfachte Zeichnung. Die HTML-Datei enthält die vollständigen Zustände und Schriftprofile. Die Farbwerte stammen aus dem freigegebenen Theme-Vergleich. Für die Prüfung wurden Auswahl, Rücknahme und Zurücksetzen mit simulierten Eingaben getestet. Die visuelle Prüfung im Browser steht aus.

## C · Blütenblatt – Variante Fächer

![Vereinfachte Darstellung von zwei Zuständen in Chroma Bloom](faecher.svg)

Der Schalter bewegt eine Blüte zwischen zwei Positionen. Der Fächer im Kopf öffnet sich mit dem WLAN-Schalter. Ausgewählte Checkboxen erhalten einen Blütenkranz und ein kontrastierendes Häkchen. D zeigt MP3 und FLAC als getrennte Felder. Die Hauptaktion hat eine versetzte Farbkante. In C liegen beide Formate auf einer Leiste und die Hauptaktion zeigt ausschliesslich den zentrierten Text.

Fächer ist ausschliesslich bei Chroma Bloom und nur nach bewusster Auswahl verfügbar. Bei reduzierter Bewegung wechseln die Zustände unmittelbar. Die Bedienelemente bleiben über Position, Häkchen und Beschriftung verständlich.

### Umsetzung für Claude

Die Regeln stehen in [control-styles.json](control-styles.json). Fächer als Variante von Blütenblatt speichern. Beim Verlassen von Chroma Bloom gilt für C wieder Standard. Die Vorschau merkt sich die explizite Wahl für Bloom bis zum Neuladen. Die Ansicht «Beide vergleichen» ist nur für die Vorschau bestimmt. Ein Wechsel verändert weder Formulardaten noch die übernommene Auswahl.

## 4b · Eingabefelder · freigegeben

Die [interaktive Vorschau](eingabefelder.html) zeigt sieben Feldtypen beim Bearbeiten einer MiiM-Playlist. Die Eingaben gelten für alle sichtbaren Varianten. Das Passwort lässt sich in jeder Ansicht einzeln einblenden. Bitte nur Testdaten verwenden.

![Vereinfachter Vergleich der vier Varianten in Chroma Bloom](eingabefelder.svg)

- Namen und mehrzeilige Beschreibung bearbeiten.
- Unter «Titel suchen» mit «zurich» nach Zürich suchen, einen Treffer auswählen und die Reihenfolge im Auswahlmenü ändern.
- Die Überblendung per Regler oder Zahlenfeld auf 0 bis 12 Sekunden einstellen. Bei einer ungültigen Zahl bleibt der Regler auf dem letzten gültigen Wert.
- Das Freigabepasswort einblenden und das Theme wechseln. Der Wechsel verdeckt das Passwort wieder.

D bleibt eine optionale Variante von C für Chroma Bloom. Alle Varianten behalten ihre Feldtypen. Für das Auswahlmenü und seine Optionen gelten immer die Text- und Feldfarben des aktiven Themes. Der helle Hover-Hintergrund der Werkzeugleiste bleibt auf diese Leiste beschränkt.

### Chroma Bloom · Farbentwurf für 4b

Sechs Farben verbinden Beschriftung, Kontur und Fokus der jeweiligen Feldgruppe. Im hellen Modus sind die Akzente dunkler. Die MiiM-Wellenform trägt alle sechs Farben. In D lässt sich in der Vorschau unter «Logo D» auch die originale Chroma-Blüte auswählen. Die Auswahl dient dem Vergleich. Die übrigen Themes und die zentralen Farbwerte bleiben unverändert.

Der Schieberegler in D verwendet dieselbe Blattform wie C. Blatt und Farbverlauf teilen sich sechs Farbstopps. Die Mitte des Blatts bestimmt den Farbwert über die gesamte nutzbare Strecke, auch bei Tastatur- und Zahleneingabe.

### Jade Hell · Variante B · freigegeben

[Vergleich in Blütenblatt](jade-hell.svg). In Jade Hell übernimmt nur der gefüllte Teil der Reglerspur das bestehende Gold (#C2A15A). Die 6 px hohe Füllung erhält innen eine 1 px breite Kontur in Jadegrün (#0F3B2E). Der Griff bleibt dunkelgrün. Jade Dunkel und alle übrigen Farben bleiben unverändert.

## 4c · Navigation · freigegeben

[Interaktive Musikbibliothek](navigation.html) · Nach dem Herunterladen des Repos lokal im Browser öffnen. Alle Ansichten verwenden denselben Navigationsverlauf und dieselben Beispieldaten.

![Chroma Bloom mit Blütenblatt und Fächer im direkten Vergleich sowie vier Tab-Stilen](navigation.svg)

- Auf breiten Flächen steht die Hauptnavigation links. Bis 530 px Breite pro Beispiel oder bei der Auswahl «Smartphone» stehen die vier Ziele unten.
- In «Sammlung» ein Album auswählen. Die Tabs «Titel», «Info» und «Ähnlich» lassen sich auch mit den Pfeiltasten sowie Home und End bedienen.
- Einen Titel öffnen. Der Pfad führt zum Album oder zur Sammlung. Der Zurück-Pfeil öffnet die zuletzt besuchte Seite. «Vorher» und «Weiter» wechseln zwischen Titeln oder Alben.
- Im Album oder in der Titelansicht über «…» oder Rechtsklick das Kontextmenü öffnen. Ein Album zu Favoriten oder Warteliste hinzufügen oder daraus entfernen. Escape schliesst das Menü.
- «Zurücksetzen» stellt die Beispieldaten und den ersten Albumaufruf wieder her. Theme, Modus und Ansicht bleiben erhalten.

A markiert den aktiven Tab mit einer Linie. B nutzt eine vertiefte Schalterleiste. C nutzt die Blattform mit versetzter Farbkante. D ergänzt den aktiven Tab um einen kleinen Fächer. D bleibt eine optionale Variante von C für Chroma Bloom. Bei reduzierter Bewegung erscheint der Fächer unmittelbar. Die Wahl «Alle vergleichen» ist eine Vorschaufunktion.

In Chroma Bloom verwendet C die vier Symbolfarben von D in der Seitenleiste und der unteren Navigation. Bei D trägt auch die Beschriftung jedes Ziels dessen Farbe. Albumtitel, Tabs, Songtitel, Menü und Blättern nutzen die Bloom-Palette. Die Zeilen behalten neutrale Zusatzangaben. Die aktive Auswahl bleibt durch Form und Schriftstärke erkennbar.

## 4d · Dialoge und Rückmeldungen · freigegeben

[Download von «Nachtfahrt» ausprobieren](rueckmeldungen.html). Die Simulation verwendet keine Netzwerkverbindung. Alle sichtbaren Varianten teilen sich Fortschritt und Zustand. Beim Wechsel von Theme oder Stil bleibt der Download erhalten.

![Bestätigung, laufender Download und die vier Ladeanzeigen bei 60 Prozent](rueckmeldungen.svg)

- «Leer» zeigt den Offline-Bereich ohne gespeicherte Musik. «Album herunterladen» öffnet einen modalen Bestätigungsdialog mit Fokus auf Abbrechen. Escape schliesst den Dialog. «Bestätigung» zeigt denselben Inhalt direkt in allen Karten zum Vergleich.
- «Laden» startet bei 32 Prozent. «Pause» hält den Fortschritt an. «Netz trennen» zeigt einen Fehler und «Erneut versuchen» setzt beim letzten Wert fort.
- «Warnung» simuliert fehlendes WLAN. Die Entscheidung zum Laden über Mobilfunk ist explizit.
- «Erfolg» bleibt sichtbar, bis die Offline-Kopie entfernt oder ein anderer Zustand ausgewählt wird. «Toast» zeigt eine zusätzliche Kurzmeldung. Beim Überfahren oder Fokussieren bleibt diese stehen. Die Infotaste zeigt den Speicherbedarf per Maus, Tastatur oder Berührung.

A nutzt einen Ring, B eine Pegelanzeige und C eine pulsierende Blüte. D bleibt eine optionale Untervariante von C für Chroma Bloom. Das Blatt auf der Fortschrittsleiste übernimmt dort den Farbton an seiner Position. Bei reduzierter Bewegung entfallen die wiederholten Animationen. Balken und Prozentwert bleiben sichtbar.

## 4e · Listen, Karten und Tabellen · freigegeben

Bei Tastaturfokus erhält die aktive Seitenzahl einen inneren 2-px-Rahmen in der aktuellen Textfarbe. Auf der Primärfläche gilt dafür `onPrimary`. Bei Hover folgt der Rahmen der geänderten Beschriftungsfarbe.

[Interaktive Medienbibliothek](medienbibliothek.html) mit zwölf Beispielalben und vier Alben pro Seite. Alle sichtbaren Varianten teilen sich Ansicht, Suche, Filter, Sortierung, Seite und aufgeklapptes Album. Die Grafik stellt zwei Ansichten nebeneinander.

![Blütenblatt als Liste und Fächer als Kachelansicht](medienbibliothek.svg)

- Mit dem Bildsymbol rechts neben der Suche lässt sich die Liste mit oder ohne Cover anzeigen. Die Kacheln behalten ihre Cover.
- Ein Klick auf ein Album öffnet die Titelliste. Das Herz ändert den Favoritenstatus unabhängig davon. Offline und Stream sind als Text und farbige Markierung erkennbar.
- Die Suche berücksichtigt Album, Interpret, Titel, Jahr und Format. «Zurich» findet «Am Zürichsee». Die Filter «Favoriten» und «Offline» schränken die Treffer gemeinsam ein. Bei Wahl beider Dateiformate sind MP3 und FLAC zugelassen.
- Die Sortierung ist in allen Ansichten verfügbar. In der Tabelle sortiert auch der jeweilige Spaltenkopf. Ein zweiter Klick kehrt die Reihenfolge um. Auf schmalen Bildschirmen scrollt die Tabelle horizontal.
- Neue Suchbegriffe, Filter und Sortierungen beginnen auf Seite 1. Beim Entfernen von Favoriten bleibt die Seite erhalten, solange sie Treffer enthält. «Zurücksetzen» stellt die Beispieldaten wieder her.

D bleibt eine optionale Variante von C für Chroma Bloom. Die Animation des Fächers entfällt bei reduzierter Bewegung. Alle Änderungen bleiben lokal und gelten bis zum Neuladen.
