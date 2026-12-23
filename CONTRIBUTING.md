**English** · [Deutsch](CONTRIBUTING.de.md)

# Contributing to Chroma

Describe the task, the affected view and the smallest change that solves it. Discuss new features or brand changes before implementation. Keep sample data anonymous.

1. Update the English default and its German companion together. Pair `name.html` with `name.de.html` and documentation with `name.de.md`. Keep IDs, project keys and user input language-independent.
2. Edit token sources before rebuilding both catalogs with `node tokens/build.cjs`. List new offline references in `handoff/references.txt`. Keep font license files intact.
3. Run the following checks from the repository root with Python 3.9+, Node.js 22 and stable Rust.

```sh
python3 handoff/build.py
cargo test --manifest-path preferences/rust/Cargo.toml
cargo test --manifest-path integrations/egui/Cargo.toml
```

For visual changes include light and dark examples in both languages. Check long text, narrow windows, keyboard focus, motion preferences and the affected theme choices. Distinguish manual checks from automated tests. Document user-visible changes in both changelogs.

Keep local exports, credentials, personal paths and generated archives out of commits. Report sensitive findings privately.
