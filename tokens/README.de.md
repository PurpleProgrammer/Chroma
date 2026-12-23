[English](README.md) · **Deutsch**

# Design-Tokens und Komponentenregeln

Der [Konfigurator](../preferences/index.de.html) erzeugt mit «Vorschau als JSON herunterladen» eine Projektdatei. Gib sie zusammen mit dem Zugang zu Chroma an Claude. [Das Beispiel](example.json) zeigt Bloom mit Fächer und Jade als ausdrücklich ausgewählte Alternative. Diese Kombination ist nur ein Testfall.

## Welche Quelle gilt?

| Datei | Inhalt |
| --- | --- |
| [Grundwerte](../foundations/tokens.json) | Einheiten, Abstände, Schriftrollen, Formen, Dichte, Eingabeprofile, Bewegung und Kontrast |
| [Themes](themes.json) | Sechs stabile IDs, Farben je Modus, Titel- und UI-Schrift, Radien und Ausnahmen |
| [Stilwahl](../components/control-styles.json) | Stile, Varianten und zulässige Kombinationen |
| [Komponenten](components.json) | Gemeinsame Regeln für alle Komponenten, Abweichungen pro Stil und Fächer |
| [App-Standard der Demo](../preferences/defaults.json) | Startwerte des Konfigurators |

Die HTML-Referenzen unter components dokumentieren die freigegebenen Ansichten. Die SVG-Grafiken sind vereinfachte Vergleiche. Bei Änderungen zuerst die Quellen bearbeiten und den Konfigurator neu erzeugen. Die fünf bestehenden HTML-Referenzen sind eigenständige Momentaufnahmen.

## Export lesen

Das Projektformat bleibt bei `version: 1`. `designTokens.version` versioniert die ergänzenden Regeln unabhängig. Die bisherigen Felder bleiben verfügbar. Für ältere Exporte ohne diese Ergänzung den aktuellen Konfigurator erneut verwenden, wenn vollständig aufgelöste Werte benötigt werden.

1. Ermittle die erlaubte Theme-ID und den effektiven Modus gemäss [Projektauswahl](../preferences/README.de.md). Verwende ausschliesslich den Eintrag aus `themeTokens[id]`.
2. Nutze `roles[mode]` für die bereits zugeordneten Farben. Hexadezimale Werte haben das Format #RRGGBB oder #RRGGBBAA. `border` kann transparent sein. Für interaktive Konturen gilt `controlBorder`. Die unveränderten Rohfarben stehen unter `colors[mode]`.
3. Verwende `typography`, `radius` und das gemeinsame `spacing` für die getroffene Auswahl. `designTokens` liefert die übrigen Skalen. Geometrie in logischen Einheiten, Text skalierbar und Zeiten in Millisekunden anwenden. Mindestgrössen pro Eingabegerät haben Vorrang vor der Dichte. Die strengere Bewegungspräferenz gilt.
4. Lies `components` des aktiven Themes. Die fünf Gruppen heissen `controls`, `fields`, `navigation`, `feedback` und `collections`. Farbrollen wie `primary` verweisen auf den gleichnamigen Wert unter `roles[mode]`. Eckradien beginnen links oben und folgen dem Uhrzeigersinn. Paare für Grössen sind Breite und Höhe, Versätze sind x und y.
5. Der Export führt gemeinsame Werte, Stil und optional Fächer rekursiv zusammen. Einzelwerte und Arrays werden ersetzt. Eine Auswahl mit nur einem Theme enthält keine Definitionen der anderen Themes. Fächer wird ausschliesslich bei ausdrücklicher Wahl für Bloom mit Blütenblatt ausgegeben.

### Beispiele für die Umsetzung

- Bei Jade Hell kommt `roles.light.sliderFill` vom Goldton. Bei Jade Dunkel bleibt die bisherige Akzentfarbe. Der Griff in Jade Hell bleibt dunkelgrün.
- In Bloom folgt `components.fields.accents[mode]` der Reihenfolge Name, Suche, Reihenfolge, Überblendung, Beschreibung, Passwort der Eingabefeld-Vorschau. `spectrum` gilt für die übrigen Bloom-Akzente. Bei Blütenblatt enthalten die Navigationsfarben die vier Symbole in ihrer Anzeigereihenfolge.
- Für Fächer bezeichnet `fill: spectrum` den Verlauf in `components.gradient`. Den Anteil zwischen Minimum und Maximum auf 0 bis 1 begrenzen und die beiden benachbarten Stopps in sRGB linear interpolieren. Die Griffmitte ist der Bezugspunkt. Bei Fortschrittsbalken gilt derselbe Verlauf.
- Ausserhalb von Bloom können Erfolg, Warnung und Fehler dieselbe Akzentfarbe haben. Erhalte ein unterscheidbares Symbol und klaren Text. Nutze für eigene Aufgaben ein inhaltlich passendes Fehlersymbol.

## Reproduzieren und prüfen

Im Projektstamm mit Node.js und ohne weitere Pakete ausführen.

```sh
node tokens/build.cjs --offline Configurator.html
node tokens/build.cjs --check
node preferences/test.cjs
node preferences/test.cjs Configurator.de.html
```

Der erste Befehl synchronisiert den eingebetteten Katalog und erzeugt beide Sprachfassungen mit Schriften, Lizenzen und Logo. Ohne --offline werden beide Kataloge unter preferences synchronisiert. --check meldet Abweichungen. Die Tests verwenden ein simuliertes DOM. Sie prüfen Logik und Farbpaare, keine Darstellung im Browser.
