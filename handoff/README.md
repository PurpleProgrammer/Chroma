**English** · [Deutsch](README.de.md)

# Claude handoff

Extract the entire kit and open **START.html** in a browser. Choose English or Deutsch before editing. Each language opens its own page. After an edit, the language link opens a new tab so your draft stays in the original tab. The three tools work offline without a GitHub account.

1. **Configure design** opens Configurator.html. Choose an app name, initial theme and optional alternatives. Download the preview as JSON or reuse an existing current project export.
2. **Test JSON in the sample app** opens Preview.html. Check the profile on a simulated file list. Your files stay untouched.
3. Load the JSON in START.html. Choose the project type and add requirements. Claude normally previews the key view in light and dark modes before implementation. Use **Design already approved** only after reviewing the design. Changing the file or project type clears approval. Inspect **Preview brief** before creating the ZIP locally.
4. Give Claude the generated project ZIP and source access for an existing app. If ZIP import is unavailable, extract it beside the target repository and point Claude to that folder. Keep both projects separate.

## Suggested prompt

> Read BRIEF.md, chroma-project.json and Chroma/CLAUDE.md. Follow the Workflow section of BRIEF.md. Use only approved themes, verify the implementation against ACCEPTANCE.md and report changes, tests and open questions.

## Project contents

- BRIEF.md contains your selected template and requirements.
- chroma-project.json defines the app's allowed choices.
- ACCEPTANCE.md lists checks and the final report format.
- Chroma/ includes documentation, components, licensed fonts, tokens, adapters and tests.

The reference catalog includes all nine themes for offline examples and tests. Only chroma-project.json defines the target app. Chroma/tokens/example.json is test data.

Under App colors, load the Renovo example to try a custom role. The preview shows changedText in the file list. Verify other roles in the configurator.

## Rebuild from source

Run `python3 handoff/build.py` at the Chroma repository root with Python 3.9+ and Node.js 22. The build checks token synchronization, creates the offline pages, tests both project types and writes Chroma_Claude_Handoff.zip. Open the built START.html. The source template requires embedded references added during the build.

## License

Chroma uses the [MIT License](../LICENSE). The logo and banner are excluded. Fonts retain their own licenses. [Licensing and brand guidelines](../LICENSING.md)
