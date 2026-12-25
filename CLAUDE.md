**English** · [Deutsch](CLAUDE.de.md)

# Chroma · Purple Design System

Use this guide when applying Chroma to an app. Paths are relative to the [Chroma repository](https://github.com/PurpleProgrammer/Chroma) or the extracted Chroma folder. When editing Chroma itself, preserve approved examples unless explicitly asked to change them.

## Project handoff

In a project ZIP, read `../BRIEF.md`, `../chroma-project.json` and `../ACCEPTANCE.md`. The parent project profile controls the selection. Treat `tokens/example.json` and `preferences/defaults.json` as examples only. Keep references separate from the target code and copy only required assets with their licenses.

## 1. Establish the scope

1. Read the target project's instructions. Identify the framework, components, theme manager, tests and primary workflow.
2. Find the assigned JSON export in the brief or project. The app name is optional. Ask for the correct file if several profiles exist without an explicit choice.
3. Preserve features, data, navigation, shortcuts, brand, icon, localization and architecture. Borrow relevant interaction patterns from MiiM. The rainbow flower belongs to Chroma documentation.

## 2. Validate the project

Use **Download preview as JSON** in the [configurator](preferences/index.html). See the [profile guide](preferences/README.md).

- Validate version 1, known IDs and field types. Require at least one unique entry in `allowedThemes`, no duplicates and a `theme` in that list.
- Require exactly those keys in `themeTokens`. Check both color modes, typography, radii and variant per theme plus shared spacing and motion.
- Require `showThemePicker` to equal `allowedThemes.length > 1`. Report inconsistent fields and request a corrected export. Never guess values or enable extra themes.

| Project selection | App behavior |
| --- | --- |
| Jade alone | Start in Jade and hide the picker. Keep Light, Dark and System. |
| Jade and Helios, starting in Jade | List Helios then Jade. Use Jade without a saved choice. |
| Saved theme removed | Use the new project default and retain other valid settings. |

Bundle only approved themes. The [catalog](themes/README.md), comparison and export tools belong in the configurator.

## Design decision

Follow the Workflow section of the brief. When approval is pending, prepare a separate preview of the main view in light and dark modes with realistic anonymous data. For existing apps include the original at the same scale with matching content. Leave the production UI unchanged until the decision. Proceed directly when explicitly authorized.

Identify the information users need first. Explain one app-specific choice using the [design principles](foundations/principles.md). Cover the logo and check that the task remains recognizable. Name an existing strength to retain. If a live preview is unavailable, explain why and label any alternative clearly.

## 3. Resolve appearance centrally

Separate immutable project settings, saved preferences and draft. Persist stable IDs per app. Validate saved choices against the allowlist at startup and after updates.

Use the project's [resolved tokens](tokens/README.md) when present. Read `themeTokens[id].roles[mode]`, the five groups in `themeTokens[id].components`, typography, minimum sizes, motion and contrast. For legacy v1 exports without resolved roles, map raw colors centrally.

1. Resolve the theme and load its tokens. Persist System as a preference and subscribe to OS appearance changes. Explicit Light or Dark stays fixed.
2. Map light or dark colors to framework roles. Use `bg` for canvas, `panelbg` for fields, `fg` and `muted` for text, `accent` with `ink` for primary actions, `sel` with `selText` or verified `fg` for selection and `alt` for secondary accents. Check hover, focus, errors and open menus.
3. Read `typography.heading`, `typography.ui`, `radius.control`, `radius.panel` and `spacing`. Ship required fonts with licenses from `assets/fonts/`. Preserve explicit font, shape and density choices across theme switches. Use [foundations](foundations/README.md) and [shared scales](foundations/tokens.json).
4. Preserve edits, selection, focus, scroll and running tasks. Apply commits the preview. Discard restores the active state. Defaults use the app's project values. Report storage errors and retain the last valid choice.

## 4. Apply style and components

Use [stable IDs](components/control-styles.json) and the active theme's variant. Letters are comparison labels.

| Style | Appearance |
| --- | --- |
| A · Clear · `clear` | Flat contours and distinct selection |
| B · Studio · `studio` | Recessed groups, calibrated scales and raised edges |
| C · Petal · `petal` | Asymmetric corners, offset color edge and centered primary label |
| D · Petal with `fan` | Explicit opt-in for `chroma-bloom` only. Resolve other themes to `standard`. |

Limit rainbow accents to their designated roles. Bloom C colors navigation icons. D adds colored labels and a petal thumb that samples the gradient beneath it. In light Jade keep the gold slider fill (#C2A15A). Draw a 1 px green inset (#0F3B2E) from `components.fields.slider.fillOutline.light` only on the filled segment. The web adapter supplies the shadow in `--ch-slider-outline`. Preserve dark Jade.

Use [interactive component references](components/README.md) for states. Graphics simplify the examples. For active pagination use `components.collections.pagination.currentFocus`, a 2 px inset in the current label color (onPrimary over primary), including hover.

Keep filename changes prominent in Renovo and chapter structure visible in Eolas. Give every extra card, gradient or symbol a specific job.

## 5. Integrate and verify

Read the [integration guide](integrations/README.md). Use the web module for static web and Tauri, or the Rust adapter for egui 0.31. Retain the host toolkit, map its roles and inspect custom drawing calls.

In Rust use [Project::load](preferences/rust/src/lib.rs), `choices()`, `resolve(saved_theme)` and `theme_tokens(theme)`. Validate nested color and typography values too. Appearance::load alone cannot enforce project permissions. Connect to host storage and rendering.

For optional `appColors`, map each label and usage to its function. Read `values[theme][scheme][state]` for the resolved light or dark scheme and normal or selected state. Use the base color only for authoring. Test actual backgrounds. Leave absent roles absent.

Complete ACCEPTANCE.md in the project ZIP or handoff/acceptance.md in the repository. Verify first launch, restart, invalid preferences, live system changes and switches during edits. Test narrow and wide screens, long labels, type scaling and relevant input devices. Communicate focus, selection and errors independently of color. Require 4.5:1 for regular text and 3:1 for large type, essential outlines and focus. Honor the stricter motion preference, pause looping animation and retain progress information.

Run the target builds and tests. Report changed files, themes, defaults, actual platforms, sizes, states, light and dark captures and pending checks. Separate simulated tests from visual checks, and technical readiness from design approval.

## License

Read the [licensing notes](LICENSING.md). Include the MIT notice when copying Chroma code and keep the licenses for shipped fonts. Keep the Chroma logo and banner out of the target app.
