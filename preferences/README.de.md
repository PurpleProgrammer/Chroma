[English](README.md) · **Deutsch**

# Designwechsel und Personalisierung

[Designauswahl](index.de.html) im lokal heruntergeladenen Projekt öffnen. Bei Bedarf im Projektstamm `python -m http.server 8000 --bind 127.0.0.1` ausführen und die [lokale Vorschau](http://127.0.0.1:8000/preferences/index.de.html) aufrufen. Die MiiM-Ansicht ist eine Demo. Die Einstellungen der installierten Apps bleiben unberührt.

![Vereinfachte Ansicht der Designauswahl](preview.de.svg)

## Ausprobieren

1. Ein Theme wählen. Die neun Miniaturen folgen dem ausgewählten Modus. «System» reagiert auch auf Änderungen während der Laufzeit. Ohne dunkle Systempräferenz wird Hell angezeigt.
2. Klar, Studio oder Blütenblatt wählen. Fächer ist nur bei Chroma Bloom und Blütenblatt verfügbar. Ein Wechsel zu einem anderen Theme oder Stil setzt Fächer auf Standard. Bei der Rückkehr lässt sich Fächer erneut einschalten.
3. Schrift, Form und Dichte unabhängig einstellen. Zwischen den Album-Tabs wechseln, Herzen markieren oder den WLAN-Schalter bedienen. Diese Beispieldaten bleiben beim Wechsel erhalten und werden beim Neuladen zurückgesetzt.
4. «Bisheriges Design» zeigt die aktive Einstellung, «Zur Vorschau» wieder den Entwurf. «Verwerfen» stellt die aktive Auswahl wieder her. «Standard laden» ändert nur den Entwurf.
5. «Übernehmen» speichert das Profil im Browser unter `chroma.miim.preview.appearance.v1`. Nach Neuladen derselben Adresse erscheint das übernommene Profil. Bei blockiertem Speicher bleibt die Vorschau verfügbar. Bei lokal geöffneten Dateien hängt die Speicherung vom Browser und vom Dateipfad ab.
6. Unter «Für deine App» optional einen Namen angeben und mit «Vorschau als JSON herunterladen» den aktuellen Entwurf direkt exportieren. «Übernehmen» ist dafür nicht erforderlich. Der Vergleichsmodus muss zuerst beendet werden. App-Name und zusätzliche Themes gelten nur für den Export und werden beim Neuladen gelöscht.

## App-Auswahl

Der Konfigurator zeigt alle neun Themes alphabetisch. Die App erhält standardmässig nur das gewählte Design. Soll sie eine Auswahl anbieten, zuerst das Start-Theme wählen und danach «Weitere Themes für diese App» öffnen. Das Ändern des Start-Themes, Verwerfen und Zurücksetzen löschen die zusätzliche Auswahl. Die internen Theme-Kennungen bleiben stabil.

Der Export enthält das v1-Profil und zusätzliche Projektfelder. Für Claude und die App gilt Folgendes.

- Nur die Kennungen aus `allowedThemes` implementieren. `theme` ist das Start-Theme. Bei nur einem Eintrag die Theme-Auswahl ausblenden. Bei mehreren Einträgen nur diese anbieten. `showThemePicker` gibt diesen Zustand an. Die Hell-Dunkel-Einstellung ist unabhängig davon.
- `themeTokens` enthält nur die gewählten Themes mit Hell- und Dunkelfarben, effektivem Schriftprofil, Radien und passender Variante. Fächer ist exklusiv für Bloom. Schriftdateien aus dem Projekt einbinden. `spacing` und `motion` liefern Abstände und Übergänge. Die [Komponenten](../components/README.de.md) dienen als Umsetzungsreferenz.
- Bei einer alten, nicht mehr verfügbaren Auswahl zum Start-Theme der App zurückkehren. Eine fehlerhafte Projektdatei als Konfigurationsfehler behandeln. Das Projektprofil getrennt von persönlichen Laufzeiteinstellungen halten.

## Integration für Claude

[defaults.json](defaults.json) beschreibt den vorgeschlagenen Startwert der MiiM-Demo. Jede App kann ihren eigenen Standard und ihren eigenen Speicherort festlegen. Keine Auswahl aus einem anderen Projekt ungefragt übernehmen.

| Feld | Werte und Verhalten |
| --- | --- |
| version | 1 |
| theme | aurum, bordeaux, byzanz, chroma-bloom, helios, jade, monochrome, orbis, parchment |
| mode | system, light, dark. Die Auswahl speichern und den effektiven Modus zur Laufzeit bestimmen. |
| style | clear, studio, petal |
| variant | standard oder fan. fan erfordert chroma-bloom und petal. |
| fontProfile | theme, editorial, inter, plex |
| shape | theme, precise, balanced, soft |
| density | compact, standard, roomy |

Die [Grundlagen](../foundations/tokens.json), [Theme-Kennungen](../themes/README.de.md) und [Stilregeln](../components/control-styles.json) sind die Referenz. Das v1-Profil beschreibt die Auswahl und enthält keine kopierten Farbwerte. Schrift und Form nur bei `theme` aus dem Theme ableiten. Bewegungseinstellungen des Systems respektieren. Den Entwurf vom aktiven Profil trennen und erst nach erfolgreichem Speichern übernehmen. Fehlerhafte Dateien beim Laden unangetastet lassen. Bei unbekannter Version die App-Standards verwenden. Bei einzelnen fehlerhaften Feldern nur diese zurücksetzen. Niemals durch einen Rückfall auf Standardwerte Fächer aktivieren.

## Rust und Tests

Das [Rust-Beispiel](rust/src/lib.rs) verwendet serde und serde_json. Es ist unabhängig vom UI-Toolkit. Das Verzeichnis preferences inklusive defaults.json zusammen übernehmen.

- Den App-Export mit `Project::load(&json)` lesen. `choices()` liefert die zulässigen Themes und `resolve(saved_theme)` prüft den persönlichen Wunsch.
- Ein eigenständiges lokales Profil mit `Appearance::load(&json)` einlesen und eine Kopie für die Vorschau anlegen.
- Nach jeder Auswahl `normalize()` auf dem Entwurf ausführen. `dark(system_dark)` löst den Modus auf.
- Bei Übernahme `export()` ausführen, das Ergebnis im Konfigurationsbereich der App speichern und bei Erfolg den Entwurf aktivieren. Dateispeicherung und Anbindung an das UI übernimmt die jeweilige App.
- Die Logik der HTML-Demo lässt sich mit `node preferences/test.cjs` im Projektstamm testen. Der Test simuliert DOM, Systemmodus und Browserspeicher. Die Rust-Tests laufen mit `cargo test --manifest-path preferences/rust/Cargo.toml`.

## Design-Tokens im Export

Neue App-Exporte enthalten zusätzlich [Design-Tokens und Komponentenregeln](../tokens/README.de.md). Die Referenz unter `themeTokens[id].components` gilt jeweils für das aktive Theme. Das lokale Profil bleibt unverändert.

## App-Farben

Öffne «App-Farben» und wähle «Farbe hinzufügen». Für einen Probelauf lädt «Renovo-Beispiel laden» Monochrome in Dunkel mit dem Stil Klar und der Textrolle `changedText`. Die Dateivorschau ist ein Beispiel für alle Projekte. Das Laden ersetzt den aktuellen Entwurf. App-Farben sind nur bis zum Neuladen verfügbar. Sichere sie über den JSON-Export.

Die Automatik behält die Grundfarbe, wenn der Kontrast reicht. Sonst mischt sie in 255 Stufen Schwarz oder Weiss bei. Text wird gegen die Zeile geprüft, Hintergrund gegen die Schrift (je 4,5:1). Rahmen und Symbole benötigen 3:1 gegenüber der Zeile. Normal verwendet `panel` und `text`, Auswahl verwendet `selection` und `onSelection`. Andere Flächen und Interaktionszustände separat prüfen.

Manuell lassen sich die vier Werte je freigegebenem Theme ändern. Eine andere Grundfarbe oder Verwendung löscht die individuellen Korrekturen. Falsche oder doppelte technische Namen und zu geringer Kontrast sperren den Export.

Das optionale Feld `appColors` ordnet jedem technischen Namen `label`, `usage`, `base`, `adjustment` und `values` zu. Beispielpfad für den Wert einer ausgewählten Zeile ist `appColors.changedText.values.monochrome.dark.selected`. Ohne App-Farben fehlt das Feld. Projektversion 1 bleibt gültig.

Web und Tauri liefern `state.appColors.changedText.normal` und die CSS-Variablen `--ch-app-changed-text-normal` und `--ch-app-changed-text-selected`. Grossbuchstaben werden mit einem Bindestrich in Kleinbuchstaben umgewandelt. In egui liefert `skin.app_colors.get("changedText")` das optionale Paar in der Reihenfolge normal, ausgewählt.
