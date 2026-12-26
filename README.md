**English** · [Deutsch](README.de.md)

![Chroma – Purple Design System (PDS)](assets/brand/chroma-banner.png)

[![Chroma tests on main](https://github.com/PurpleProgrammer/Chroma/actions/workflows/chroma.yml/badge.svg?branch=main)](https://github.com/PurpleProgrammer/Chroma/actions/workflows/chroma.yml) [![Chroma 1.1.1](https://img.shields.io/badge/Chroma-1.1.1-7041a5)](https://github.com/PurpleProgrammer/Chroma/releases/tag/v1.1.1)

**Chroma gives your apps a shared design language.**  
Choose which themes each app offers. Light, Dark and System are always available, even with a single theme.

[Themes](#one-view-nine-themes) · [Quick start](#quick-start) · [Working with Claude](#working-with-claude) · [Web and Rust](#web-and-rust) · [Changes](#changes)

## One view, nine themes

[Theme archive](archive/themes/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/themes-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="assets/readme/themes-light.png">
  <img alt="Night Train in Aurum, Bordeaux, Byzanz, Chroma Bloom, Helios, Jade, Monochrome, Orbis and Parchment" src="assets/readme/themes-light.png" width="100%">
</picture>

[Light preview](assets/readme/themes-light.png) · [Dark preview](assets/readme/themes-dark.png) · [Compare themes](themes/)

Choose Jade alone and the app hides the theme picker. Add Helios and the picker offers exactly two themes, Helios and Jade.

[Components](components/) · [Foundations](foundations/) · [Logo and banner](assets/brand/)

## Quick start

English is the default. Select **Deutsch** on any page for German. The language of the handoff page determines the language of your Claude brief.

[Download the Chroma 1.1.1 offline kit](https://github.com/PurpleProgrammer/Chroma/releases/download/v1.1.1/Chroma_1.1.1_Claude_Handoff.zip)

1. Extract the entire ZIP and open `START.html`.
2. Select **Configure design**. Enter your app name, choose the initial theme and pick a control style.
3. Add optional themes and app colors. Select **Download preview as JSON** to save your [design settings](preferences/).

## Working with Claude

1. Return to the start page of the offline kit.
2. Load your JSON, choose a new or existing app and describe the task.
3. Download the project ZIP and give it to Claude with the prompt below. For an existing app, provide source access too.

> Read BRIEF.md, chroma-project.json and Chroma/CLAUDE.md. Follow the Workflow section of BRIEF.md. Use only approved themes. Check the result against ACCEPTANCE.md and report changes, tests and open questions.

By default, Claude shows the main view in light and dark modes and waits for a decision. If you have reviewed the design, choose **Design already approved** when creating the brief.

[Handoff guide](handoff/) · [Claude instructions](CLAUDE.md) · [Acceptance checklist](handoff/acceptance.md)

**Build from source** — [Download the source](https://github.com/PurpleProgrammer/Chroma/archive/refs/tags/v1.1.1.zip), extract it and run `python3 handoff/build.py` at the repository root with Python 3.9+ and Node.js 22.

## Web and Rust

Both platforms use the same [design tokens](tokens/). Choose the adapter that matches your app.

- [Web and Tauri](integrations/web/) for HTML interfaces
- [Rust with egui](integrations/egui/) for native interfaces

[Integration and tests](integrations/) · [Sample profile](tokens/example.json)

## Changes

### 1.1.1 · 26 December 2026

- Orbis Light now uses the Amethyst gradient and a lavender panel. The orange action and Orbis Dark stay unchanged.
- Both JSON download buttons now explain that every selected theme includes Light and Dark. The mode sets the initial appearance. The JSON format is unchanged.

### 1.1.0 · 25 December 2026

- Aurum, Bordeaux, Byzanz, Helios and Orbis join Chroma Bloom, Jade, Monochrome and Parchment.
- Ember and Nebula remain supported in existing exports. New configurations use the nine active themes.

### 1.0.0 · 23 December 2026

- English is the default for the documentation, interactive previews and Claude handoff.
- Claude previews both modes before implementation unless the design is already approved.
- Light Jade keeps its gold slider fill with a higher-contrast edge.
- GitHub Actions checks the configurator, handoff and web and Rust adapters.

[Changelog](CHANGELOG.md) · [Version](VERSION) · [Test runs](https://github.com/PurpleProgrammer/Chroma/actions/workflows/chroma.yml)

[Contributing](CONTRIBUTING.md)

## License

Chroma uses the [MIT License](LICENSE). The logo and banner are excluded. Fonts retain their own licenses. [Licensing and brand guidelines](LICENSING.md)
