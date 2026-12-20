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

### Jade Hell · Farbentwurf für 4b

[Vorher und nachher in Blütenblatt](jade-hell.svg). Nur Jade im hellen Modus erhält einen gelben Verlauf im Kopfbereich, goldgelbe Feldkanten in C und einen gelben Reglerbalken. Das Zahlenfeld und fokussierte Eingabefelder sind hellgelb hinterlegt. Die dunkelgrüne Schrift bleibt erhalten. Jade Dunkel bleibt unverändert.
