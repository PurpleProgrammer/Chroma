**English** · [Deutsch](acceptance.de.md)

# Target app acceptance

Record each applicable result and method. Explain any checks left open.

## Design decision before implementation

- [ ] Identify the task, key information and primary action. Run the covered-logo test from `Chroma/foundations/principles.md`.
- [ ] For redesigns, compare both views with identical data. Record improvements, unchanged behavior and regressions.
- [ ] Record approval from the brief or feedback separately from build success.

## Technical checks after implementation

- [ ] Compare the initial theme and allowed IDs with the project profile.
- [ ] A single theme hides the picker. Multiple themes expose only approved options in alphabetical order.
- [ ] Test Light, Dark and System even with a single theme. Change system appearance while running.
- [ ] Restart and verify persistence. An obsolete ID falls back to the app default.
- [ ] Fan requires explicit opt-in, Chroma Bloom and Petal. In light Jade only the gold filled slider segment gets a 1 px green inner border. Check minimum, midpoint and maximum.
- [ ] The active page number has an inner text-colored keyboard focus outline in both modes, including hover.
- [ ] Appearance changes preserve font, shape, density, selection and edits. Persist personal preferences and app state separately from the project export.
- [ ] Exercise small and large windows, long labels, enlarged text, focus, keyboard, contrast and reduced motion with relevant devices.
- [ ] Check the primary workflow, error, loading and empty states. Compare before and after for existing apps.
- [ ] Ship only required fonts, licenses and implementation files. Exclude demos, configurator, example profiles and unapproved themes.
- [ ] Run target app builds and tests. Identify platforms and views tested visually. List simulations separately.
- [ ] Check every app color for its actual role across all allowed themes, modes, live system changes and selection states. Check behavior without overrides.

- [ ] Include the MIT notice and license files for shipped fonts. Verify the target app excludes the Chroma logo and banner. See `Chroma/LICENSING.md`.

## Input and states

- [ ] For each theme in both modes inspect actual surfaces in normal, hover, pressed, focused, focused and hovered, selected, disabled and error states, including open menus and dialogs.
- [ ] Drag-and-drop over a populated list. Check rows away from the pointer. Verify colors after cancellation, exit and drop.
- [ ] Measure at least 4.5:1 for normal text and 3:1 for large text, essential outlines and focus. Resolve app colors against the actual background. Report the weakest measured pair, state and ratio.
- [ ] Test narrow, wide and short windows. Check logo and icon proportions on both sides of breakpoints. Hit targets may exceed image bounds.
- [ ] Measure navigation, compact rows, pickers and dialog targets against `designTokens.input.touch.target` (48 logical units). Check scrolling on small screens.
- [ ] Check tab order and focus return on dialog dismissal. Essential content and actions must remain reachable at larger type sizes.

## Visual evidence

Capture the implemented main view in every approved theme in light and dark, holding content, viewport and state constant. Use neutral data without personal information. Include the original for redesigns and a narrow example for layout changes. Use descriptive filenames such as `jade-light-list.png`. Record platform, viewport and scale.

Label each image as a draft, browser preview or running app capture. Explain missing captures and provide exact remaining steps. Identify simulations explicitly.

## Final report

Mark each area passed, failed, pending or not applicable. Explain omissions.

| Area | Evidence |
| --- | --- |
| Design | Decision, main view, preserved traits and justified deviations |
| Implementation | Files changed, launch command, theme, mode, shape, density, fonts and app colors |
| Automated tests | Commands, platforms, outcomes and separate simulations |
| Visual checks | Images, sizes, input methods, contrast ratios and observed differences |
| Open items | Impact, reproduction steps and recommended fix |

Conclude separately on technical readiness and the owner's design decision. Leave missing approval open.
