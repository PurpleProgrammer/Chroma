**English** · [Deutsch](README.de.md)

# Design tokens and component rules

Use **Download preview as JSON** in the [configurator](../preferences/index.html). Give Claude the export and access to Chroma. The [sample](example.json) demonstrates Bloom with Fan plus Jade as an explicit alternative.

## Sources

| File | Contents |
| --- | --- |
| [Foundations](../foundations/tokens.json) | Units, spacing, type, shapes, density, input, motion and contrast |
| [Themes](themes.json) | Nine stable IDs, colors by mode, fonts, radii and exceptions |
| [Styles](../components/control-styles.json) | Allowed styles and variants |
| [Components](components.json) | Shared rules and overrides by style and Fan |
| [Demo defaults](../preferences/defaults.json) | Initial configurator settings |

Edit sources first, then rebuild the embedded catalog. The five HTML component references are independent snapshots. SVG comparisons are simplified.

## Reading a project

Project format v1 and `designTokens.version` evolve separately. Re-export older profiles to include resolved rules.

1. Resolve an [allowed theme and mode](../preferences/README.md) and read its `themeTokens[id]`.
2. Use `roles[mode]` for #RRGGBB or #RRGGBBAA colors. Decorative border may be transparent. Use controlBorder for interactive outlines. Raw values remain in `colors[mode]`.
3. Apply typography, radius, shared spacing and the remaining designTokens scales. Use logical dimensions, scalable type and milliseconds. Input minimums override density. Follow the stricter motion preference.
4. Read controls, fields, navigation, feedback and collections under components. Resolve color references through roles. Corners run clockwise from top left. Size pairs are width and height. Offsets are x and y.
5. The exporter merges shared rules, style and optional Fan recursively, replacing scalars and arrays. It includes only selected themes. Fan requires explicit Bloom and Petal opt-in.

## Examples

- Jade uses gold for light sliderFill and a dark green thumb. Preserve the dark accent.
- Bloom field accents follow name, search, order, crossfade, description and password. Use spectrum for remaining accents. Petal navigation colors follow icon order.
- For spectrum fills, clamp the normalized fraction to 0–1 and interpolate adjacent gradient stops linearly in sRGB. Sample the thumb center. Use the same gradient for progress.
- Success, warning and error may share a color outside Bloom. Use distinct icons and clear text.

## Build and verify

Run Node.js from the repository root without additional packages.

```sh
node tokens/build.cjs
node tokens/build.cjs --offline Configurator.html
node tokens/build.cjs --check
node preferences/test.cjs
node preferences/test.cjs Configurator.html
```
