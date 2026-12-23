**English** · [Deutsch](README.de.md)

# Design foundations

[Shared values](tokens.json) define the scales. See [design principles](principles.md) for review questions. Run `python3 -m http.server 8000 --bind 127.0.0.1` at the project root and [preview the same file list](http://127.0.0.1:8000/foundations/preview.html) at different sizes.

## Layout and input

Use logical units, a four-unit grid and a main step of eight. Reduce outer margins first on narrow screens.

| Density | Gap | Padding | Margin | Control | Row |
| --- | ---: | ---: | ---: | ---: | ---: |
| Compact | 8 | 12 | 16 | 36 | 40 |
| Standard | 12 | 16 | 24 | 40 | 48 |
| Roomy | 16 | 24 | 32 | 48 | 56 |

| Input | Target | Row | Body | Icon | Focus ring / gap |
| --- | ---: | ---: | ---: | ---: | ---: |
| Pointer | 32 | 36 | 14 | 20 | 2 / 2 |
| Touch | 48 | 48 | 16 | 24 | 2 / 2 |
| TV | 64 | 96 | 22 | 32 | 3 / 4 |

Use the largest of density, input minimum and actual content requirements. Allow text to wrap. Expand hit areas independently of artwork.

## Type and shape

Choose per project. Profile E pairs Fraunces headings with DM Sans for navigation, labels and body. Profile A uses Inter for precise interfaces. Profile B uses IBM Plex Sans for technical or data-heavy views. Keep the hierarchy in both modes. Ship required fonts and their licenses. Use monospace for paths and code.

Use scalable type with size and line height pairs of 12/18 for captions, 14/20 for labels, 14/22 for UI text, 16/24 for reading, 20/28 for sections and 28/36 for titles.

| Shape | Control | Panel | Dialog |
| --- | ---: | ---: | ---: |
| Precise | 6 | 10 | 14 |
| Balanced | 8 | 12 | 18 |
| Soft | 14 | 18 | 24 |

Use a consistent shape profile across modes. Reserve circles for round artwork and switch thumbs. Draw icons on a 24-unit grid with 2-unit round strokes. A filename tool such as Renovo can use balanced shapes and 40-unit actions. MiiM suits soft shapes. Retain documented exceptions such as Hi-Fi radii 10/12/18. In Orbis prioritize the 96-unit TV row and visible focus.

## Surfaces, motion and accessibility

Assign every color role in both modes. Check text on actual surfaces, including primary actions, selection, hover and open menus. Require 4.5:1 for regular text, 3:1 for large text, focus and essential outlines, and aim for 7:1 for enhanced text. Pair color with a symbol or wording.

Keep base surfaces flat. Use elevation for floating content and dialogs. Follow visual order with Tab and provide predictable directional focus on TV. Add a second contrasting outline if needed.

Feedback, panels and dialogs take 120, 180 and 240 ms. Reduced motion permits up to 80 ms of color feedback and instant layout transitions. Off disables transitions. Honor the stricter system or app preference.

## Applying preferences

Read versioned JSON with typed structures such as Rust serde or generate values at build time. Resolve device profile, app defaults, theme and user overrides together. Explicit font, shape and density survive theme changes. Store mode separately and listen for system changes. Preserve edits, focus and navigation. See [appearance settings](../preferences/) and [integration](../integrations/).

Test long translated labels, 200% text, keyboard, touch, TV, reduced motion and both schemes. The preview uses neutral colors. Production values come from [theme definitions](../tokens/themes.json).
