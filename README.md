![Chroma – Purple Design System (PDS)](assets/brand/chroma-banner.png)

[![Chroma-Tests auf main](https://github.com/PurpleProgrammer/Chroma/actions/workflows/chroma.yml/badge.svg?branch=main)](https://github.com/PurpleProgrammer/Chroma/actions/workflows/chroma.yml) [![Version 1.0 in Vorbereitung](https://img.shields.io/badge/Version_1.0-in_Vorbereitung-7041a5)](CHANGELOG.md)

**Chroma gibt deinen Apps eine gemeinsame Designsprache.**  
Du bestimmst pro App, welche Themes zur Auswahl stehen. Hell, Dunkel und System bleiben unabhängig davon wählbar.

[Themes](#eine-ansicht-sechs-themes) · [Schnelleinstieg](#schnelleinstieg) · [Mit Claude arbeiten](#mit-claude-arbeiten) · [Web und Rust](#web-und-rust) · [Änderungen](#änderungen)

## Eine Ansicht, sechs Themes

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/themes-dunkel.png">
  <source media="(prefers-color-scheme: light)" srcset="assets/readme/themes-hell.png">
  <img alt="Musikplayer Nachtzug in Chroma Bloom, Ember, Jade, Monochrome, Nebula und Parchment" src="assets/readme/themes-hell.png" width="100%">
</picture>

[Hell vergrössern](assets/readme/themes-hell.png) · [Dunkel vergrössern](assets/readme/themes-dunkel.png) · [Themes vergleichen](themes/)

Wählst du nur Jade, entfällt der Theme-Wechsel in der App. Gibst du zusätzlich Ember frei, erscheinen genau diese beiden Themes zur Auswahl.

[Komponenten](components/) · [Gestaltungsgrundlagen](foundations/) · [Logo und Banner](assets/brand/)

## Schnelleinstieg

[Chroma als ZIP herunterladen](https://github.com/PurpleProgrammer/Chroma/archive/refs/heads/main.zip) und entpacken. Öffne `preferences/index.html` lokal im Browser.

1. Gib den App-Namen ein und wähle das Start-Theme.
2. Wähle den Stil der Bedienelemente. Ergänze bei Bedarf weitere Themes und eigene App-Farben.
3. Klicke auf **Vorschau als JSON herunterladen**. Die Datei enthält deine [Designauswahl](preferences/) für dieses Projekt.

## Mit Claude arbeiten

Erstelle das Übergabepaket einmal im entpackten Chroma-Ordner. Dafür brauchst du Python 3 und Node.js.

```sh
python3 handoff/build.py
```

1. Entpacke `Chroma_Claude_Handoff.zip` und öffne `START.html`.
2. Lade deine JSON-Datei, wähle eine neue oder bestehende App und beschreibe kurz dein Vorhaben.
3. Lade das Projekt-ZIP herunter und gib es Claude zusammen mit dem folgenden Auftrag. Bei einer bestehenden App braucht Claude auch Zugriff auf den Quellcode.

> Lies AUFTRAG.md, chroma-project.json und Chroma/CLAUDE.md. Folge dem vereinbarten Vorgehen und verwende nur die freigegebenen Themes. Prüfe die Umsetzung mit ABNAHME.md und melde mir Änderungen, Tests und offene Punkte.

Standardmässig zeigt Claude dir zuerst die wichtigste Ansicht in Hell und Dunkel und wartet auf deine Freigabe. Wenn du diese Ansicht schon geprüft hast, wähle beim Erstellen des Auftrags «Entwurf bereits freigegeben».

[Anleitung zur Übergabe](handoff/) · [Regeln für Claude](CLAUDE.md) · [Abnahme](handoff/acceptance.md)

## Web und Rust

Die [Design-Tokens](tokens/) liefern die gemeinsamen Werte für beide Plattformen. Wähle den Adapter passend zur Oberfläche deiner App.

- [Web und Tauri](integrations/web/) für HTML-Oberflächen
- [Rust mit egui](integrations/egui/) für native Oberflächen

[Einbindung und Tests](integrations/) · [Beispielprofil](tokens/example.json)

## Änderungen

### 1.0 · In Vorbereitung

- Claude zeigt vor der Umsetzung eine Vorschau in beiden Modi.
- Jade hat überarbeitete Kontraste für Bedienelemente.
- GitHub Actions prüft die Übergabe an Claude sowie die Web- und Rust-Adapter.

[Changelog](CHANGELOG.md) · [Entwicklungsversion](VERSION) · [Testläufe](https://github.com/PurpleProgrammer/Chroma/actions/workflows/chroma.yml)
