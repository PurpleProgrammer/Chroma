**English** · [Deutsch](CHANGELOG.de.md)

# Chroma changelog

## 1.1.1 · 26 December 2026

- Orbis Light now uses the Amethyst gradient and a lavender panel. The orange action and Orbis Dark stay unchanged.
- Both JSON download buttons now explain that every selected theme includes Light and Dark. The mode sets the initial appearance. The JSON format is unchanged.

## 1.1.0 · 25 December 2026

- Aurum, Bordeaux, Byzanz, Helios and Orbis join Chroma Bloom, Jade, Monochrome and Parchment.
- Ember and Nebula remain supported in existing exports. New configurations use the nine active themes.

## 1.0.0 · 23 December 2026

First stable release. [Release notes and offline kit](https://github.com/PurpleProgrammer/Chroma/releases/tag/v1.0.0)

- English is the default. Documentation, interactive views and Claude briefs are also available in German.
- The MIT license covers the code and design system. Logo and banner are excluded and fonts retain their own licenses.
- Packaging checks both languages, licensing notices, language switching in Chrome and generated project briefs.

### Design and configuration

- Six themes support Light, Dark and live System appearance.
- Clear, Studio and Petal define control shapes. Fan is exclusive to Chroma Bloom with Petal.
- The configurator exports approved themes, initial theme, fonts, component rules and optional app colors as JSON.
- Jade has improved control contrast. The gallery compares all six themes in the same music view.

### Integration and quality

- The offline kit creates Claude briefs for new and existing apps. Light and dark previews precede implementation by default.
- Web, Tauri and Rust with egui consume the project profile.
- GitHub Actions checks the configurator, web adapter, Claude handoff and Rust integration.

### English defaults and migration

- Documentation, configuration, demos, feedback, examples and generated briefs now use English. Existing v1 profiles keep their IDs and user-provided text.
- Extract the entire new kit in a separate folder. START.html now links to Configurator.html and Preview.html. Generated projects use BRIEF.md and ACCEPTANCE.md. Update scripts that previously depended on German filenames.
- Use the [component index](components/), [theme gallery](themes/) and [principles](foundations/principles.md) for renamed references.

## Version policy

[VERSION](VERSION) tracks Chroma as MAJOR.MINOR.PATCH with optional prerelease suffixes. Profile v1 and design tokens 1.0.0 are versioned separately.

- Increment MAJOR for incompatible changes to profiles or integrations.
- Increment MINOR for compatible additions.
- Increment PATCH for compatible fixes.

Collect changes under Unreleased. Number candidates starting at `-rc.1`. On approval, record the version and release date and prefix its Git tag with `v`.
