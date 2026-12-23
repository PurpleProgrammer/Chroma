[English](acceptance.md) · **Deutsch**

# Abnahme für die Ziel-App

Dokumentiere pro zutreffendem Punkt das Ergebnis und die verwendete Testmethode. Kennzeichne offene Prüfungen und nenne den Grund.

## Visuelle Entscheidung vor der Umsetzung

- [ ] Kernaufgabe, wichtigste Information und Hauptaktion im Entwurf erkennbar. Den Test mit abgedecktem Logo aus `Chroma/foundations/principles.de.md` durchführen.
- [ ] Bei einem Redesign bisherige und vorgeschlagene Ansicht mit denselben Beispieldaten vergleichen. Festhalten, was besser, gleich oder schlechter wird.
- [ ] Entscheidung aus dem Auftrag oder der Rückmeldung dokumentieren. Ein erfolgreicher Build ersetzt keine gestalterische Freigabe.

## Technische Abnahme nach der Umsetzung

- [ ] Projektdatei gelesen und Start-Theme sowie erlaubte Kennungen mit der App verglichen.
- [ ] Bei einem Theme fehlt der Theme-Wechsler. Bei mehreren erscheinen ausschliesslich die freigegebenen Themes in alphabetischer Reihenfolge.
- [ ] Hell, Dunkel und System unabhängig von der Anzahl Themes geprüft. Systemwechsel funktioniert bei laufender App.
- [ ] Nach einem Neustart bleibt die gültige Wahl erhalten. Eine veraltete Theme-ID führt zum Start-Theme der App.
- [ ] Fächer erscheint nur bei explizit gewählter Bloom-Variante und Blütenblatt. Bei Jade Hell hat nur die goldene Füllung der Reglerspur eine grüne Innenkontur von 1 px. Minimum, Mittelwert und Maximum prüfen.
- [ ] Bei Tastaturfokus ist die aktive Seitenzahl in beiden Modi und auch bei Hover mit einem inneren Rahmen in Textfarbe erkennbar.
- [ ] Schrift, Form, Dichte, Auswahl und Eingaben bleiben bei Darstellungswechseln erhalten. App-Zustand und persönliche Wahl sind getrennt vom Projektexport.
- [ ] Kleine und grosse Fenster, lange Texte, vergrösserte Schrift, Fokus, Tastatur, Kontrast und reduzierte Bewegung geprüft. Relevante Eingabegeräte einbeziehen.
- [ ] Hauptablauf, Fehler-, Lade- und Leerzustände geprüft. Für bestehende Apps die Ergebnisse vor und nach der Änderung vergleichen.
- [ ] Nur benötigte Fonts, Lizenzen und Implementierungsdateien ausgeliefert. Keine Konfiguratorseiten, Demos, Beispielprofile oder nicht freigegebenen Themes im App-Paket.
- [ ] Builds und Tests der Ziel-App ausgeführt. Visuelle Prüfungen mit Plattform und Ansicht aufführen. Simulierte Tests separat nennen.

- [ ] Alle definierten App-Farben passen zu ihrer Funktion und bleiben in jedem freigegebenen Theme bei Hell, Dunkel, Systemwechsel und Auswahl lesbar. Ohne App-Farben bleibt das Verhalten erhalten.

- [ ] MIT-Hinweis und Lizenztexte der verwendeten Schriften mitgeliefert. Chroma-Logo und Banner aus der Ziel-App entfernt. Siehe `Chroma/LICENSING.de.md`.

## Zustände und Eingabe

- [ ] Für jedes freigegebene Theme in Hell und Dunkel die tatsächlichen Flächen prüfen. Normal, Hover, gedrückt, Fokus, Fokus mit Hover, ausgewählt, deaktiviert, Fehler, geöffnete Menüs und Dialoge einschliessen, soweit vorhanden.
- [ ] Bei Drag-and-drop über einer gefüllten Liste auch die Zeilen abseits des Zeigers prüfen. Nach Abbruch, Verlassen und Ablegen müssen die richtigen Farben wieder gelten.
- [ ] Normalen Text mit mindestens 4,5:1, grosse Schrift, relevante Konturen und Fokus mit mindestens 3:1 prüfen. Bei App-Farben den zum tatsächlichen Hintergrund passenden Wert verwenden. Das schwächste geprüfte Paar mit Zustand und Messwert nennen.
- [ ] Fenster schmal, breit und niedrig testen. Direkt unter und über den Umbruchpunkten das Seitenverhältnis von Logo und Icons prüfen. Die Trefferfläche darf grösser als die Grafik sein.
- [ ] Bei Touch die tatsächlichen Trefferflächen in Navigation, kompakten Listen, Auswahlfeldern und Dialogen mit `designTokens.input.touch.target` vergleichen (aktuell 48 logische Einheiten). Bei kleinen Fenstern Erreichbarkeit durch Scrollen prüfen.
- [ ] Tastaturreihenfolge und Rückkehr des Fokus nach Schliessen eines Dialogs prüfen. Mit grösserer Schrift müssen wichtige Inhalte und Aktionen erreichbar bleiben.

## Bildnachweise

Zeige die umgesetzte Hauptansicht je freigegebenem Theme in Hell und Dunkel mit identischen Inhalten, gleicher Fenstergrösse und gleichem Zustand. Verwende neutrale Testdaten ohne persönliche Informationen. Ergänze bei einem Redesign die bisherige Ansicht und bei einem Layoutwechsel ein schmales Beispiel. Benenne die Dateien eindeutig, etwa `jade-light-liste.png`. Gib Plattform, Fenstergrösse und Skalierung an.

Kennzeichne Bilder als Entwurf, Browser-Vorschau oder Aufnahme der laufenden App. Falls Aufnahmen fehlen, dokumentiere den Grund und die genauen Schritte für die offene Prüfung. Eine Simulation zählt als Simulation.

## Abschlussbericht

Fülle nach der Umsetzung diese Vorlage mit tatsächlichen Ergebnissen aus. Markiere jeden Prüfbereich als bestanden, fehlgeschlagen, offen oder nicht zutreffend. Begründe ausgelassene Prüfungen.

| Bereich | Ergebnis und Nachweis |
| --- | --- |
| Gestaltung | Entscheidung, Hauptansicht, erhaltene Besonderheit, begründete Abweichungen |
| Umsetzung | Geänderte Dateien, Startbefehl, Theme, Modus, Form, Dichte, Schriften und App-Farben |
| Automatisierte Tests | Befehle, Plattform, Ergebnisse und getrennt ausgewiesene Simulationen |
| Visuelle Prüfung | Bilddateien, Testgrössen, Eingabemethoden, Kontrastwerte und beobachtete Unterschiede |
| Offene Punkte | Auswirkung, Reproduktionsschritte und empfohlene Korrektur |

Schliesse mit zwei getrennten Aussagen zur technischen Einsatzbereitschaft und zur gestalterischen Entscheidung des Auftraggebers. Wenn die Entscheidung fehlt, bleibt sie offen.
