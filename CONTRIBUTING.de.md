[English](CONTRIBUTING.md) · **Deutsch**

# An Chroma mitwirken

Beschreibe die Aufgabe, die betroffene Ansicht und die kleinste sinnvolle Änderung. Besprich neue Funktionen und Änderungen am Markenauftritt vor der Umsetzung. Verwende anonyme Beispieldaten.

1. Aktualisiere die englische Standardfassung und die deutsche Übersetzung gemeinsam. Zu `name.html` gehört `name.de.html`, zur Dokumentation jeweils `name.de.md`. Kennungen, Projektschlüssel und Nutzereingaben bleiben vom Sprachwechsel unberührt.
2. Bearbeite zuerst die Token-Quellen. Erzeuge beide Kataloge mit `node tokens/build.cjs`. Ergänze neue Offline-Referenzen in `handoff/references.txt`. Erhalte die Schriftlizenzen unverändert.
3. Führe im Projektstamm die folgenden Prüfungen mit Python ab 3.9, Node.js 22 und stabilem Rust aus.

```sh
python3 handoff/build.py
cargo test --manifest-path preferences/rust/Cargo.toml
cargo test --manifest-path integrations/egui/Cargo.toml
```

Zeige visuelle Änderungen in Hell und Dunkel in beiden Sprachen. Prüfe lange Texte, schmale Fenster, Tastaturfokus, reduzierte Bewegung und die betroffenen Themes. Führe manuelle und automatisierte Prüfungen getrennt auf. Dokumentiere sichtbare Änderungen in beiden Änderungsprotokollen.

Lasse lokale Exporte, Zugangsdaten, persönliche Pfade und erzeugte ZIP-Dateien aus Commits heraus. Melde sensible Funde vertraulich.
