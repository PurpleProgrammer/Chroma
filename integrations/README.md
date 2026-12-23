**English** · [Deutsch](README.de.md)

# Integrating Chroma

Both adapters consume project format v1 with [design tokens 1.0.0](../tokens/README.md).

| Target | Start here | Host responsibilities |
| --- | --- | --- |
| Web or Tauri 2 | [Module](web/chroma.mjs), [styles](web/chroma.css), [Renovo mapping](web/renovo.css) | Load the export, wire controls and persist settings |
| Rust with eframe/egui 0.31 | [Adapter](egui/src/lib.rs), [manifest](egui/Cargo.toml) | Register fonts, supply system appearance, connect widgets and custom painting |

Keep the export immutable. Bundle only approved themes and necessary fonts with licenses. Reserve the [sample](../tokens/example.json) for testing. Adapters check the fields they consume. Validate any additional component rules before use.

Persist personal theme and mode per app. Hide the picker for one theme. Always allow Light, Dark and System. Fall back to the project default for obsolete IDs. Preserve running UI state and confirm changes only after successful storage. Custom components read the same resolved rules.

## Web and Tauri

No npm dependencies are required. Run `python3 -m http.server 8000 --bind 127.0.0.1` at the repository root and open the [demo](http://127.0.0.1:8000/integrations/web/demo.html). For an offline file with embedded fonts run `node integrations/web/build.cjs Preview.html`. The file list is simulated.

Include chroma.mjs and chroma.css. In Tauri supply JSON from bundled assets or the existing Rust configuration service. This example expects a loaded project, optional saved choice and two select elements.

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

Hide the theme label with its field. Mode options are `system`, `light` and `dark`. Save `app.current.theme` and `app.current.mode`. The resolved appearance is `scheme`. Use `onChange` for canvas rendering. Call `app.dispose()` before unmounting or replacing a scope to remove listeners and restore variables.

CSS variables use the prefix `--ch-`. For example, onPrimary becomes `--ch-on-primary`. Pair primary with onPrimary and selection with onSelection. Use `app.current.components` for components beyond the demo.

For a Renovo-style integration, load renovo.css after ui/style.css and chroma.css to map existing `--rv-*` variables. Retain monospace and changed-character highlighting in both modes. Reuse portable settings storage and keep CLI and rename logic independent.

## Rust and egui

Keep integrations/egui, preferences/rust and preferences/defaults.json in their relative locations. Adjust the local crate path in Cargo.toml and use egui 0.31.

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

Load once with `Adapter::load(json)?`. Call `choices()` and `show_picker()`. Supply saved preferences, `system_dark`, `reduced_motion` and `touch` in Options. Resolve again on change and apply before painting. Share one adapter across windows. Respect logical points and existing DPI scaling.

`Skin::apply` sets base colors, radii, spacing, minimum height and feedback duration. Register font data for `heading` and `ui_font` and apply text roles. Pause custom animations for reduced motion. Read asymmetric corners, Fan and gradients from `skin.components`.

For a custom NuAmp palette in rust/src/draw.rs, map these fields on appearance changes.

| Existing fields | Chroma roles |
| --- | --- |
| lcd_top, lcd_bot, lcd_text | panel, canvas, text |
| accent, list_cur | primary |
| list_top, list_bot, list_text | raised, panel, text |
| list_sel and its label | selection, onSelection |

Derive accent_lt and accent_dk from the new accent. Inspect direct color constants and secondary windows. Use `skin.colors["primary"]` and other roles when painting. Store mode by ID and migrate palettes only with explicit mappings. Preserve audio, window docking and shortcuts.

## Tests

Run from the repository root.

```sh
node tokens/build.cjs --check
node preferences/test.cjs
node integrations/web/test.mjs
cargo test --manifest-path preferences/rust/Cargo.toml
cargo test --manifest-path integrations/egui/Cargo.toml
```

Node tests simulate the DOM. Check actual fonts, retained focus and live switching in every target window. Follow the [acceptance checklist](../handoff/acceptance.md).
