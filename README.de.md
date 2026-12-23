[English](README.md) · **Deutsch**

![Chroma – Purple Design System (PDS)](assets/brand/chroma-banner.png)

[![Chroma-Tests auf main](https://github.com/PurpleProgrammer/Chroma/actions/workflows/chroma.yml/badge.svg?branch=main)](https://github.com/PurpleProgrammer/Chroma/actions/workflows/chroma.yml) [![Release Candidate 1](https://img.shields.io/badge/Chroma-1.0.0--rc.1-7041a5)](CHANGELOG.de.md)

**Chroma gibt deinen Apps eine gemeinsame Designsprache.**  
Du bestimmst pro App, welche Themes zur Auswahl stehen. Hell, Dunkel und System bleiben unabhängig davon wählbar.

[Themes](#eine-ansicht-sechs-themes) · [Schnelleinstieg](#schnelleinstieg) · [Mit Claude arbeiten](#mit-claude-arbeiten) · [Web und Rust](#web-und-rust) · [Änderungen](#änderungen)

## Eine Ansicht, sechs Themes

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/themes-dark.de.png">
  <source media="(prefers-color-scheme: light)" srcset="assets/readme/themes-light.de.png">
  <img alt="Musikplayer Nachtzug in Chroma Bloom, Ember, Jade, Monochrome, Nebula und Parchment" src="assets/readme/themes-light.de.png" width="100%">
</picture>

[Hell vergrössern](assets/readme/themes-light.de.png) · [Dunkel vergrössern](assets/readme/themes-dark.de.png) · [Themes vergleichen](themes/README.de.md)

Wählst du nur Jade, entfällt der Theme-Wechsel in der App. Gibst du zusätzlich Ember frei, erscheinen genau diese beiden Themes zur Auswahl.

[Komponenten](components/README.de.md) · [Gestaltungsgrundlagen](foundations/README.de.md) · [Logo und Banner](assets/brand/README.de.md)

## Schnelleinstieg

Englisch ist die Standardsprache. Wähle oben auf jeder Seite **Deutsch**. Die Sprache der Startseite bestimmt die Sprache des Claude-Auftrags.

[Chroma als ZIP herunterladen](https://github.com/PurpleProgrammer/Chroma/archive/refs/heads/main.zip) und entpacken. Öffne `preferences/index.de.html` lokal im Browser.

1. Gib den App-Namen ein und wähle das Start-Theme.
2. Wähle den Stil der Bedienelemente. Ergänze bei Bedarf weitere Themes und eigene App-Farben.
3. Klicke auf **Vorschau als JSON herunterladen**. Die Datei enthält deine [Designauswahl](preferences/README.de.md) für dieses Projekt.

## Mit Claude arbeiten

Falls du das Paket bereits hast, öffne START.html und wähle **Deutsch**. Für den Bau aus dem Quellcode erstelle das Übergabepaket einmal im entpackten Chroma-Ordner. Dafür brauchst du Python 3.9+ und Node.js 22.

```sh
python3 handoff/build.py
```

1. Entpacke `Chroma_Claude_Handoff.zip` und öffne `START.de.html`.
2. Lade deine JSON-Datei, wähle eine neue oder bestehende App und beschreibe kurz dein Vorhaben.
3. Lade das Projekt-ZIP herunter und gib es Claude zusammen mit dem folgenden Auftrag. Bei einer bestehenden App braucht Claude auch Zugriff auf den Quellcode.

> Lies BRIEF.md, chroma-project.json und Chroma/CLAUDE.de.md. Folge dem vereinbarten Vorgehen und verwende nur die freigegebenen Themes. Prüfe die Umsetzung mit ACCEPTANCE.md und melde mir Änderungen, Tests und offene Punkte.

Standardmässig zeigt Claude dir zuerst die wichtigste Ansicht in Hell und Dunkel und wartet auf deine Freigabe. Wenn du diese Ansicht schon geprüft hast, wähle beim Erstellen des Auftrags «Entwurf bereits freigegeben».

[Anleitung zur Übergabe](handoff/README.de.md) · [Regeln für Claude](CLAUDE.de.md) · [Abnahme](handoff/acceptance.de.md)

## Web und Rust

Die [Design-Tokens](tokens/README.de.md) liefern die gemeinsamen Werte für beide Plattformen. Wähle den Adapter passend zur Oberfläche deiner App.

- [Web und Tauri](integrations/web/) für HTML-Oberflächen
- [Rust mit egui](integrations/egui/) für native Oberflächen

[Einbindung und Tests](integrations/README.de.md) · [Beispielprofil](tokens/example.json)

## Änderungen

### 1.0.0-rc.1

- Claude zeigt vor der Umsetzung eine Vorschau in beiden Modi.
- Jade hat überarbeitete Kontraste für Bedienelemente.
- GitHub Actions prüft die Übergabe an Claude sowie die Web- und Rust-Adapter.

[Changelog](CHANGELOG.de.md) · [Entwicklungsversion](VERSION) · [Testläufe](https://github.com/PurpleProgrammer/Chroma/actions/workflows/chroma.yml)

[Mitwirken](CONTRIBUTING.de.md)

## Lizenz

Chroma steht unter der [MIT-Lizenz](LICENSE). Logo und Banner sind ausgenommen. Für die Schriften gelten eigene Lizenzen. [Lizenz und Markenrichtlinien](LICENSING.de.md)
