[English](CLAUDE.md) · **Deutsch**

# Chroma · Purple Design System

Diese Anleitung gilt für die Umsetzung von Chroma in einer App. Die Pfade beziehen sich auf das [Chroma-Repository](https://github.com/PurpleProgrammer/Chroma). Bei Änderungen an Chroma selbst bleiben die freigegebenen Beispiele erhalten, sofern der Auftrag sie nicht ausdrücklich betrifft.

## Übergabe als ZIP

Wenn diese Datei unter `Chroma/CLAUDE.de.md` in einem Übergabepaket liegt, lies im übergeordneten Ordner `BRIEF.md`, `chroma-project.json` und `ACCEPTANCE.md`. Die Projektdatei im übergeordneten Ordner bestimmt die Auswahl. `tokens/example.json` und `preferences/defaults.json` sind nur Beispiele. Alle relativen Referenzpfade dieser Anleitung funktionieren ab dem Ordner Chroma. Halte das Referenzpaket vom Quellcode der App getrennt und übernimm nur die jeweils benötigten Dateien mit ihren Lizenzen.

## 1. Auftrag und Projekt klären

1. Lies die Anweisungen der Ziel-App. Prüfe Framework, bestehende Komponenten, Theme-Verwaltung und Tests. Benenne den wichtigsten Arbeitsablauf der betroffenen Ansicht.
2. Suche den JSON-Projektexport im Auftrag oder im Zielprojekt. Verwende bei mehreren Dateien die ausdrücklich zugeordnete. `app` ist optional. Fehlt eine eindeutige Zuordnung, frage gezielt nach der Datei, bevor du Designentscheidungen festschreibst.
3. Behalte bei einem Redesign Funktionen, Daten, Navigation, Tastenkürzel, Markenname und App-Icon bei. Nutze die vorhandene Architektur. Übernimm aus den MiiM-Beispielen nur die benötigten Bedienmuster. Die Regenbogenblüte gehört zur Chroma-Dokumentation.

## 2. Projektexport prüfen

Die [Designauswahl](preferences/index.de.html) erzeugt mit «Vorschau als JSON herunterladen» die Konfiguration der Ziel-App. [Profil und Exportformat](preferences/README.de.md) erklären die Felder. `preferences/defaults.json` ist nur ein Beispiel für ein lokales Profil.

- Prüfe `version: 1`, die bekannten Kennungen und Feldtypen. `allowedThemes` muss mindestens eine eindeutige Kennung enthalten, ohne Duplikate. `theme` ist das Start-Theme und muss darin vorkommen.
- Die Schlüssel von `themeTokens` müssen genau dieser Auswahl entsprechen. Prüfe pro Theme beide Farbmodi, Typografie, Radien und Variante sowie die gemeinsamen Werte für `spacing` und `motion`.
- `showThemePicker` muss genau dann wahr sein, wenn mehr als ein Theme erlaubt ist. Melde bei widersprüchlichen Projektdaten das konkrete Feld und bitte um einen korrigierten Export. Erfinde keine fehlenden Werte und schalte keine zusätzlichen Themes frei.

| Projektauswahl | Verhalten der App |
| --- | --- |
| Nur Jade | Starte mit Jade. Blende die Theme-Auswahl aus. Hell, Dunkel und System bleiben davon unabhängig. |
| Jade und Helios, Start mit Jade | Zeige Helios und Jade alphabetisch. Starte ohne gespeicherte Wahl mit Jade. |
| Früher gespeichertes Theme entfällt | Verwende das Start-Theme der neuen Konfiguration. Behalte weiterhin gültige persönliche Einstellungen. |

Implementiere und bündle nur freigegebene Themes. Die neun [Theme-Definitionen](themes/README.de.md) bilden den Katalog des Konfigurators. In der App genügt die zur Aufgabe passende Darstellungsauswahl. Exportfunktion und Vergleichsansicht bleiben im Konfigurator.

## Vor der Umsetzung · Designentscheidung

Beachte das Vorgehen in `BRIEF.md` oder im direkten Auftrag. Wenn die Gestaltung der Zielansicht noch offen ist, erstelle zuerst eine separate Vorschau der wichtigsten Ansicht in Hell und Dunkel, mit realistischen, anonymen Beispieldaten. Bei bestehenden Apps zeige die Ausgangslage im gleichen Massstab und mit demselben Inhalt. Lass die produktive Oberfläche bis zur Entscheidung unverändert. Bei bereits erteilter Freigabe oder ausdrücklich gewünschter Direktumsetzung entfällt die erneute Rückfrage.

Zeige, welche Information sofort sichtbar sein muss, und begründe eine app-spezifische Entscheidung anhand der [Gestaltungsprinzipien](foundations/principles.de.md). Prüfe insbesondere, ob die Aufgabe ohne Logo erkennbar bleibt. Benenne eine Stärke des bisherigen Designs, die erhalten bleiben soll. Wenn die Vorschau technisch nicht möglich ist, nenne die Einschränkung und zeige den Entwurf in einer verfügbaren Form mit klarer Kennzeichnung.

## 3. Darstellung zentral auflösen

Halte unveränderliche Projektvorgaben, gespeicherte Nutzerwahl und einen allfälligen Vorschauentwurf getrennt. Speichere stabile Kennungen pro App, keine Listenpositionen. Prüfe eine gespeicherte Wahl auch beim Start und nach Updates gegen `allowedThemes`.

Bei Exporten mit `designTokens` gelten die [aufgelösten Regeln](tokens/README.de.md) im Projekt. Nutze `themeTokens[id].roles[mode]` für Farben und `themeTokens[id].components` für die fünf Komponentengruppen. Lies Typografie, Mindestgrössen, Bewegung und Kontrast aus der exportierten Auswahl und den gemeinsamen Skalen. Bei älteren v1-Dateien ohne diese Felder gelten die folgenden Zuordnungen.

1. Bestimme das gültige Theme. Verwende seine Werte aus `themeTokens[id]`. Speichere bei `mode = system` die Systemwahl und reagiere auf Änderungen der Betriebssystemdarstellung. Bei explizitem Hell oder Dunkel bleibt der Modus konstant.
2. Ordne `colors.light` oder `colors.dark` zentral den Farbrollen des Frameworks zu. Nutze `bg` für die Grundfläche, `panelbg` für Felder, `fg` und `muted` für Text, `accent` mit `ink` für Hauptaktionen und `sel` mit `selText` oder geprüftem `fg` für Auswahl. `alt` ist ein zweiter Akzent. Prüfe die Lesbarkeit auch bei Hover, Fokus, Fehler und geöffneten Menüs.
3. Nutze die aufgelösten Werte aus `typography.heading`, `typography.ui`, `radius.control`, `radius.panel` und `spacing`. Binde die benötigten Schriften mit den zugehörigen Lizenzen aus `assets/fonts/` ein. Erhalte explizite Schrift-, Form- und Dichtevorgaben beim Theme-Wechsel. Beachte die [Grundlagen](foundations/README.de.md) und [gemeinsamen Werte](foundations/tokens.json) für skalierbare Einheiten, Mindestgrössen und Bewegung.
4. Aktualisiere die Oberfläche ohne Verlust von Eingaben, Auswahl, Fokus, Scrollposition oder laufenden Aufgaben. Bei einer Vorschau speichert erst «Übernehmen» die Wahl. «Verwerfen» stellt den aktiven Zustand wieder her. «Standard» verwendet die Vorgaben dieser App. Melde Speicherfehler und erhalte die bisherige gültige Wahl.

## 4. Stil und Komponenten anwenden

Verwende die [Stilkennungen](components/control-styles.json) und die Variante des aktuell aktiven Themes. Die Buchstaben dienen nur dem Vergleich.

| Stil | Merkmale |
| --- | --- |
| A · `clear` | Flache Konturen, klare Markierung der Auswahl |
| B · `studio` | Eingelassene Gruppen, präzise Skalen und sichtbare Druckkanten |
| C · `petal` | Asymmetrische Ecken, versetzte Farbkante, zentrierter Text der Hauptaktion |
| D · `petal` mit `fan` | Nur bei `chroma-bloom` und expliziter Freigabe für dieses Theme. Bei anderen Themes gilt `standard`. |

Vermeide eine globale Regenbogenfärbung. Bei Bloom C tragen die Navigationssymbole Farbe. Bei D kommen farbige Beschriftungen und ein Blattgriff hinzu, dessen Farbe der Position auf dem Verlauf folgt. Bei Jade Hell bleibt die Füllung der Reglerspur goldfarben (#C2A15A). Zeichne die Kontur aus `components.fields.slider.fillOutline.light` innen auf der Füllung in 1 px Jadegrün (primary, #0F3B2E). Die ungefüllte Spur bleibt frei. Der Webadapter liefert dafür `--ch-slider-outline` als box-shadow. Jade Dunkel behält seine eigene Palette.

Wähle je nach Aufgabe die passende [Komponentenreferenz](components/README.de.md). Die HTML-Dateien zeigen interaktive Zustände, die Grafiken sind vereinfachte Übersichten.

- [Bedienelemente](components/controls.de.html) für Aktionen, Schalter und Auswahl.
- [Eingabefelder](components/fields.de.html) für Suche, Validierung, Dropdowns und Regler.
- [Navigation](components/navigation.de.html) für Seitenleiste, mobile Leiste, Tabs und Kontextmenüs.
- [Rückmeldungen](components/feedback.de.html) für Dialoge, Fortschritt, Fehler und leere Ansichten.
- [Medienbibliothek](components/library.de.html) für Listen, Karten, Tabellen und Filter.

Richte die Gestaltung an der [Kernaufgabe der App](foundations/principles.de.md) aus. Bei Renovo müssen Änderungen am Dateinamen sofort sichtbar sein, bei Eolas die Kapitelstruktur. Verwende zusätzliche Karten, Verläufe und dekorative Symbole nur mit einer konkreten Funktion.

## 5. Integration und Abnahme

Bei Rust liest [Project::load](preferences/rust/src/lib.rs) den Projektexport. Nutze `choices()` für die erlaubten Themes, `resolve(saved_theme)` für die gültige Auswahl und `theme_tokens(theme)` für die Werte. Prüfe zusätzlich die Inhalte der Farb- und Typografieobjekte. `Appearance::load` allein prüft keine Projektfreigaben. Binde das Ergebnis an das vorhandene UI-Toolkit und den Speicher der Ziel-App an.

Prüfe vor der Übergabe die betroffenen Ansichten mit repräsentativen Testdaten. Verwende im Projekt-ZIP `ACCEPTANCE.md`, bei direktem Repository-Zugriff `handoff/acceptance.de.md`. Dokumentiere die Hauptansicht in Hell und Dunkel. Nenne die tatsächlich geprüften Zustände, Geräte, Fenstergrössen, Testergebnisse und offenen Punkte im Abschlussbericht. Bewerte die technische Umsetzung und die gestalterische Freigabe getrennt.

- Erststart, Neustart, ungültige gespeicherte Wahl, Hell, Dunkel und laufender Systemwechsel. Bei mehreren Themes auch den Wechsel mit offenen Eingaben testen.
- Schmale und breite Fenster, lange Texte, Schriftvergrösserung, Tastatur und die Eingabegeräte der App prüfen. Fokus, Auswahl und Fehler müssen ohne Farbe erkennbar sein.
- Kontrast von mindestens 4,5:1 für normalen Text und 3:1 für grosse Schrift, relevante Konturen und Fokus prüfen. Bei reduzierter Bewegung die strengere Vorgabe von System und App anwenden. Wiederholte Ladeanimationen aussetzen und Fortschritt weiterhin anzeigen.
- Führe die relevanten Builds und Tests der Ziel-App aus. Berichte knapp über umgesetzte Themes, Startwerte, geänderte Dateien, geprüfte Zustände und offene Prüfungen. Unterscheide Logiktests von einer visuellen Prüfung.

Für die aktive Seitenzahl gilt `components.collections.pagination.currentFocus`. Verwende einen 2 px breiten Fokusrahmen nach innen in der aktuellen Beschriftungsfarbe (onPrimary auf primary). Prüfe auch den gleichzeitigen Hover-Zustand.

## 6. Adapter für Zielprojekte

Für Exporte mit Design-Tokens zuerst die [Framework-Integration](integrations/README.de.md) prüfen. Verwende für statische Web- und Tauri-Oberflächen das Modul in integrations/web und für egui 0.31 den Rust-Adapter in integrations/egui. Prüfe bei selbst gezeichneten Oberflächen auch die direkten Zeichenaufrufe. Behalte das vorhandene Toolkit bei und übertrage die Farbrollen auf dessen Komponenten. Liefere keine Beispieldaten oder ungewählten Themes mit der Ziel-App aus.

## App-Farben

Lies das optionale Feld `appColors` im Projekt. Ordne jede Rolle gemäss `label` und `usage` der jeweiligen Funktion zu. Nutze `values[theme][scheme][state]` mit dem aktiven Theme, dem aufgelösten Modus light oder dark und normal oder selected. Die Grundfarbe dient der Konfiguration. Verwende die exportierten Zustandswerte und prüfe den Kontrast auf den tatsächlichen Flächen. Bei fehlendem Feld keine Beispielrollen ergänzen. Siehe [App-Farben](preferences/README.de.md).

## Lizenz

Lies die [Lizenzhinweise](LICENSING.de.md). Gib die MIT-Lizenz bei Übernahme von Chroma-Code mit. Behalte die Lizenztexte der verwendeten Schriften bei. Übernimm weder das Chroma-Logo noch das Banner in die Ziel-App.
