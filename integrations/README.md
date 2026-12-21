# Schritt 6c · Chroma in einer App einsetzen

Die Adapter verwenden das Projektformat v1 mit Design-Tokens 1.0.0 aus [Schritt 6b](../tokens/README.md). Die Beispiele betreffen nur Chroma. Änderungen an Renovo und NuAmp erfolgen separat im jeweiligen Projekt.

| Ziel | Einstieg | Aufgabe der App |
| --- | --- | --- |
| Web, Tauri 2 mit HTML, CSS und JavaScript | [Modul](web/chroma.mjs), [Basisstile](web/chroma.css), [Renovo-Zuordnung](web/renovo.css) | Export laden, Bedienelemente anbinden, Auswahl speichern |
| Rust mit eframe/egui 0.31 | [Adapter](egui/src/lib.rs), [Cargo.toml](egui/Cargo.toml) | Schriftdateien registrieren, Systemmodus melden, Standard-Widgets und eigene Zeichnungen verbinden |

## Gemeinsamer Ablauf

1. Verwende die exportierte Projektdatei als unveränderliche Vorgabe. Bündle nur die darin genannten Themes und die benötigten Schriften samt Lizenz. Das [Beispielprofil](../tokens/example.json) gehört zur Testseite.
2. Prüfe den Export, bevor die App ihn übernimmt. Die Adapter prüfen die für sie relevanten Felder. Fehler bei weiteren verwendeten Feldern der Komponentenregeln muss die jeweilige App behandeln.
3. Speichere pro App nur die persönliche Wahl von Theme und Modus. Zeige den Theme-Wechsel nur für mehrere erlaubte Themes. Hell, Dunkel und System gelten unabhängig davon. Bleibt eine alte ID nach einem Update übrig, verwende das Start-Theme.
4. Bei Änderungen den vorhandenen UI-Zustand behalten. Eine neue Auswahl erst nach erfolgreicher Speicherung als übernommen kennzeichnen. Benutzerdefinierte Komponenten lesen die aufgelösten Regeln aus demselben Profil. Die Adapter liefern Grundstile und Werte. Die Anwendung implementiert ihre konkreten Ansichten.

## Web und Tauri

Das Modul läuft ohne npm-Abhängigkeiten. Die [Testseite](web/demo.html) lässt sich vom Stamm des Chroma-Repos aus mit `python -m http.server 8000 --bind 127.0.0.1` unter [localhost](http://127.0.0.1:8000/integrations/web/demo.html) öffnen. Für eine eigenständige Testdatei mit eingebetteten Schriften nutze `node integrations/web/build.cjs Chroma_6c.html`. Die Demo liest nur eine ausgewählte JSON-Datei und simuliert eine Dateivorschau.

Für eine App die beiden Dateien chroma.mjs und chroma.css einbinden. Im Tauri-Frontend die Datei aus dem lokalen App-Paket oder durch den bestehenden Rust-Konfigurationsdienst bereitstellen. Das folgende Beispiel setzt einen bereits geladenen Export, ein optionales lokales Profil und die beiden Auswahlfelder voraus.

```js
import { mount } from './chroma.mjs'

export function bindDesign(project, saved, picker, mode) {
  const app = mount(document.documentElement, project, { choice: saved })
  picker.replaceChildren(...app.choices.map(t => new Option(t.name, t.id)))
  picker.hidden = !app.showThemePicker
  picker.value = app.current.theme
  mode.value = app.current.mode
  picker.onchange = () => app.select({ theme: picker.value })
  mode.onchange = () => app.select({ mode: mode.value })
  return app
}
```

Das Label des Theme-Felds zusammen mit dem Feld ausblenden. Die Werte des Modusfelds sind `system`, `light` und `dark`. Für die Speicherung `app.current.theme` und `app.current.mode` lesen. `scheme` ist die effektive Darstellung. Über `onChange` können Canvas-Elemente auf Wechsel reagieren. Beim Entfernen oder Ersetzen der Einbindung `app.dispose()` ausführen. Der Adapter entfernt seine Listener und stellt die vorherigen Variablen wieder her.

CSS-Variablen beginnen mit `--ch-`. Aus `onPrimary` wird `--ch-on-primary`. Nutze die Paare `primary/onPrimary` und `selection/onSelection` zusammen. Die CSS-Klassen sind bewusst lokal einsetzbar. Die Demo zeigt eine kleine Auswahl. Für weitere Komponenten gilt `app.current.components`.

**Renovo** nutzt Tauri 2 und ein statisches Frontend. Die optionale Datei renovo.css nach ui/style.css und chroma.css laden. Sie ordnet die vorhandenen `--rv-*`-Variablen zu. Das Hervorheben der geänderten Zeichen und die Monospace-Schrift separat beibehalten und in beiden Modi prüfen. Die bestehende Einstellungsablage inklusive portablem Betrieb weiterverwenden. CLI und Umbenennungslogik bleiben unabhängig.

## Rust und egui

Im Projekt die Ordner integrations/egui und preferences/rust sowie preferences/defaults.json in derselben relativen Struktur bereitstellen. In Cargo.toml den Pfad zur lokalen Crate anpassen und in der Anwendung egui 0.31 verwenden.

```toml
[dependencies]
chroma-egui = { path = "Chroma/integrations/egui" }
```

```rust
use chroma_egui::{Adapter, Options, Skin};

fn apply_design(ctx: &egui::Context, app: &Adapter, opts: Options)
    -> Result<Skin, &'static str>
{
    let skin = app.resolve(opts)?;
    skin.apply(ctx);
    Ok(skin)
}
```

Lade den Export einmal mit `Adapter::load(json)?`. Nutze `choices()` und `show_picker()` für die Einstellungen. Setze in `Options` die gespeicherten Werte, `system_dark`, `reduced_motion` und `touch`. Bei einer Änderung neu auflösen und vor dem Zeichnen anwenden. Einen zentralen Adapter für alle Fenster verwenden. Die Werte liegen in logischen Punkten vor. Das vorhandene DPI-Scaling berücksichtigen.

`Skin::apply` setzt Grundfarben, Radien, Abstand, Mindesthöhe und Feedbackdauer. Die Schriftbezeichnungen stehen unter `heading` und `ui_font`. Die App registriert die Fontdaten und berücksichtigt die jeweiligen Textrollen. Bei reduzierter Bewegung auch eigene Animationen anhalten. Für asymmetrische Blätter, Fächer und Verläufe stehen die Regeln unter `skin.components` zur Verfügung.

**NuAmp** zeichnet eigene Oberflächen. In rust/src/draw.rs am Übergang zur bestehenden Palette die folgenden Rollen pro Darstellungswechsel anwenden.

| Bestehende Felder | Chroma-Rollen |
| --- | --- |
| lcd_top, lcd_bot, lcd_text | panel, canvas, text |
| accent, list_cur | primary |
| list_top, list_bot, list_text | raised, panel, text |
| list_sel und dazugehöriger Text | selection, onSelection |

Die Helligkeitsstufen des bestehenden Materials für accent_lt und accent_dk aus der neuen Akzentfarbe ableiten. Auch direkte Farbkonstanten und Nebenfenster prüfen. Die eigens gezeichneten Bedienelemente verwenden `skin.colors["primary"]` und die weiteren Rollen direkt. Den Modus als Kennung speichern und eine vorhandene NuAmp-Palette nur bei expliziter Zuordnung migrieren. Audio, Fensterkopplung und Tastenkürzel bleiben erhalten.

## Prüfungen

Vom Chroma-Stamm aus ausführen.

```sh
node tokens/build.cjs --check
node preferences/test.cjs
node integrations/web/test.mjs
cargo test --manifest-path preferences/rust/Cargo.toml
cargo test --manifest-path integrations/egui/Cargo.toml
```

Die Node-Tests verwenden ein simuliertes DOM. Zusätzlich im Zielsystem prüfen, ob die Schrift verfügbar ist, der Tastaturfokus erhalten bleibt und ein Wechsel zwischen Hell und Dunkel alle Fenster erfasst. Die Einzel-App-Abnahme gehört zu Schritt 6e.
