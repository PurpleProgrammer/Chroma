**English** · [Deutsch](README.de.md)

# Appearance and personalization

Open [the configurator](index.html) locally. If needed, run `python3 -m http.server 8000 --bind 127.0.0.1` in the project root and open [localhost](http://127.0.0.1:8000/preferences/). MiiM is a demo. It leaves installed apps untouched.

![Appearance choices](preview.svg)

## Try it

1. Select a theme. All nine previews follow the selected mode. System follows the device and defaults to light without a dark preference.
2. Choose Clear, Studio or Petal. Fan is exclusive to Chroma Bloom with Petal. Switching away resets the variant to Standard. Re-enable Fan explicitly when returning.
3. Set font, shape and density independently. Change tabs, mark favorites or toggle Wi-Fi. Demo state survives appearance changes until reload.
4. **Previous design** shows active settings. **Go to preview** returns to the draft. Discard restores the active choice. Load defaults changes the draft only.
5. Apply stores the appearance under `chroma.miim.preview.appearance.v1`. Reload the same address to restore it. Preview still works with blocked storage. Local file persistence varies by browser and path.
6. Under **For your app**, optionally name the app. Leave comparison mode and select **Download preview as JSON**. Applying first is optional. The name and additional themes are export-only and clear on reload.

## Project selection

The catalog is alphabetical. Select the initial theme first and open **Additional themes for this app** if needed. Changing the initial theme, discarding or resetting clears extra selections.

Implement only IDs in `allowedThemes`. Start with `theme`. Show the picker only when `showThemePicker` is true and multiple themes are present. Mode is independent. Each selected theme supplies both schemes, effective fonts, radii and variant in `themeTokens`. Include required fonts. Read shared spacing and motion and consult the [components](../components/).

Fall back to the app default for an obsolete stored choice. Report invalid project files as configuration errors. Separate project restrictions from mutable runtime preferences.

## Profile v1

[Demo defaults](defaults.json) apply to MiiM. Give each app its own defaults and storage.

| Field | Values |
| --- | --- |
| version | 1 |
| theme | Stable [theme ID](../themes/) |
| mode | system, light, dark |
| style | clear, studio, petal |
| variant | standard, fan |
| fontProfile | theme, editorial, inter, plex |
| shape | theme, precise, balanced, soft |
| density | compact, standard, roomy |

Use [shared scales](../foundations/tokens.json) and [resolved tokens](../tokens/README.md). Retain explicit overrides when switching. Validate on load. Preserve the last good choice on write failure. Respect reduced motion and minimum hit areas.

## Rust and tests

The [Rust module](rust/src/lib.rs) separates appearance from project authorization. Normalize drafts, resolve System with `dark(system_dark)` and persist only on Apply. Use Project to validate allowed choices. Run `node preferences/test.cjs` and `cargo test --manifest-path preferences/rust/Cargo.toml` from the root. See [integration examples](../integrations/README.md).

## App colors

Choose **Add color** or **Load Renovo example**. The latter replaces the draft. Export before reloading to keep these roles.

Automatic adjustment retains sufficient contrast or mixes black or white in 255 steps. Text against rows and backgrounds against text need 4.5:1. Icons and borders against rows need 3:1. Normal uses panel and text. Selected uses selection and onSelection. Verify other surfaces separately.

Manual adjustment exposes four values per theme. Changing base or usage clears overrides. Invalid or duplicate identifiers and inadequate contrast block export.

Optional `appColors` maps each ID to label, usage, base, adjustment and values. For example, read `appColors.changedText.values.monochrome.dark.selected`. With no roles the field is omitted.

Web and Tauri expose `state.appColors.changedText.normal`, `--ch-app-changed-text-normal` and `--ch-app-changed-text-selected`. Capitals become hyphenated lowercase. In egui, `skin.app_colors.get("changedText")` returns the optional normal and selected pair.

When loading preferences, leave malformed files untouched. Use app defaults for unknown versions and reset only invalid individual fields in a known profile. Never enable Fan through a fallback. Derive font and shape from the selected theme only for the theme setting.
