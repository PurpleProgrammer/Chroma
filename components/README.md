**English** · [Deutsch](README.de.md)

# Components

Open the HTML references in a downloaded copy with the adjacent assets folder intact. The SVGs summarize layouts. Use the live pages for fonts, input and focus behavior.

## Controls

[Compare controls](controls.html) in the same MiiM offline album task. Start with an unsaved MP3 choice in Chroma Bloom. The [style IDs](control-styles.json) stay stable across themes.

| Style | What to compare |
| --- | --- |
| A · Clear | Flat surfaces, light outlines and direct labels |
| B · Studio | Recessed switches and raised edges |
| C · Petal | Asymmetric corners, segmented audio quality control and centered primary label |
| D · Fan | Separate MP3 and FLAC fields, offset primary edge and a flower switch |

![Controls in dark Chroma Bloom](comparison.svg)

Toggle Wi-Fi and lyrics. The booklet stays disabled. Queue an MP3 or FLAC choice, change it and use Discard to return to the queued settings. Reset restores the demo. No download occurs. All visible styles share state across modes. Check Tab, Space and arrows.

### Fan

![Fan switch off and on](fan.svg)

Save Fan as an explicit variant of Petal for Chroma Bloom only. Resolve to Standard elsewhere. The control comparison remembers Bloom's choice until reload. The flower moves with the Wi-Fi switch and the header fan opens. Checked boxes combine a petal ring with a contrasting check. Keep labels, position and check marks readable with motion disabled. Switch instantly for reduced motion.

## Input fields

[Edit a playlist](fields.html) with seven field types. Shared edits update all styles. Password visibility is local to each example. Use test data only.

![Four input styles](fields.svg)

- Edit the name and multiline description. Search for “Zurich”, select a match and change the order.
- Keep dropdown option foreground, background and color scheme paired with the active field. Avoid inheriting toolbar hover colors.
- Crossfade accepts whole seconds from 0 to 12. Keep the last valid slider value during invalid input. Show an error beside the field.
- Reveal the password and switch themes to hide it again.

Bloom links each field group's label, border and focus through six accents. Use deeper accents in light mode. Compare the multicolor MiiM waveform and original Chroma flower under Logo D. The Fan thumb keeps the Petal silhouette. Sample the same six gradient stops at the thumb center throughout its travel.

[Light Jade comparison](jade-light.svg) shows the gold fill (#C2A15A) on the 6 px track. A 1 px inset green outline (#0F3B2E) belongs to the filled segment only. Keep the green thumb and preserve dark Jade.

## Navigation

[Explore the library](navigation.html). Wide layouts use a sidebar. At 530 px per example or narrower, or in Smartphone mode, four destinations move to the bottom.

![Petal and Fan navigation](navigation.svg)

- Open an album in Library. Navigate Tracks, Info and Similar with arrow keys, Home and End.
- Open a track. Use breadcrumbs for the album or library, Back for history and Previous or Next to browse neighboring items.
- Use the ellipsis or right-click for album actions, including favorites and the queue. Escape closes the menu and restores focus.
- Reset returns to the initial album and data while retaining the theme, mode and layout.

Petal uses colored navigation icons in Bloom. Fan adds colored labels. Preserve route, history, selected tab, input, focus and scroll across layout changes.

## Dialogs and feedback

[Simulate an offline download](feedback.html) or jump to a specific state. No files or network access are required.

![Download states and progress indicators](feedback.svg)

- Start empty. The confirmation dialog focuses Cancel. Escape cancels and returns focus. The information tip reveals storage requirements on hover, focus or tap.
- Loading starts at 32%. Pause, disconnect and retry to check that progress survives interruptions. Confirm mobile data use explicitly when Wi-Fi is unavailable.
- Keep success visible until the offline copy is removed or another state is selected. Allow toast dismissal and pause its timer on hover or focus.
- Pair each status with text and a distinct icon. In Fan, the petal follows the progress gradient. Keep the percentage visible with reduced motion and stop looping indicators.

## Lists, cards and tables

[Browse twelve albums](library.html), four per page. The views share filters, search, sorting, expanded album and page until reload.

![Petal list and Fan grid](library.svg)

Toggle thumbnails in List. Grid always shows covers. Open an album for tracks or toggle its heart independently. Show Offline and Stream as text.

Search album, artist, track, year or format. Combine Favorites and Offline. Try “Zurich”. Sort in any view or click a table heading twice to reverse the order. New searches, filters and sorting start at page one. Removing favorites keeps the current page when it still contains results.

Use a 2 px inset focus ring on the active page number in its current text color. Check onPrimary over primary and the changed text color on hover. Allow horizontal scrolling in narrow tables.
