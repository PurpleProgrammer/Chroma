[English](README.md) · **Deutsch**

![Chroma – Purple Design System (PDS)](assets/brand/chroma-banner.png)

[![Chroma-Tests auf main](https://github.com/PurpleProgrammer/Chroma/actions/workflows/chroma.yml/badge.svg?branch=main)](https://github.com/PurpleProgrammer/Chroma/actions/workflows/chroma.yml) [![Chroma 1.1.1](https://img.shields.io/badge/Chroma-1.1.1-7041a5)](https://github.com/PurpleProgrammer/Chroma/releases/tag/v1.1.1)

**Chroma gibt deinen Apps eine gemeinsame Designsprache.**  
Du bestimmst pro App, welche Themes zur Auswahl stehen. Hell, Dunkel und System bleiben unabhängig davon wählbar.

[Themes](#eine-ansicht-neun-themes) · [Schnelleinstieg](#schnelleinstieg) · [Mit Claude arbeiten](#mit-claude-arbeiten) · [Web und Rust](#web-und-rust) · [Änderungen](#änderungen)

## Eine Ansicht, neun Themes

[Theme-Archiv](archive/themes/README.de.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/themes-dark.de.png">
  <source media="(prefers-color-scheme: light)" srcset="assets/readme/themes-light.de.png">
  <img alt="Musikplayer Nachtzug in Aurum, Bordeaux, Byzanz, Chroma Bloom, Helios, Jade, Monochrome, Orbis und Parchment" src="assets/readme/themes-light.de.png" width="100%">
</picture>

[Hell vergrössern](assets/readme/themes-light.de.png) · [Dunkel vergrössern](assets/readme/themes-dark.de.png) · [Themes vergleichen](themes/README.de.md)

Wählst du nur Jade, entfällt der Theme-Wechsel in der App. Gibst du zusätzlich Helios frei, erscheinen genau diese beiden Themes zur Auswahl.

[Komponenten](components/README.de.md) · [Gestaltungsgrundlagen](foundations/README.de.md) · [Logo und Banner](assets/brand/README.de.md)

## Schnelleinstieg

Englisch ist die Standardsprache. Wähle oben auf jeder Seite **Deutsch**. Die Sprache der Startseite bestimmt die Sprache des Claude-Auftrags.

[Offline-Paket für Chroma 1.1.1 herunterladen](https://github.com/PurpleProgrammer/Chroma/releases/download/v1.1.1/Chroma_1.1.1_Claude_Handoff.zip)

1. Entpacke das gesamte ZIP und öffne `START.de.html`.
2. Wähle **Design konfigurieren**. Gib den App-Namen ein und lege das Start-Theme sowie den Stil der Bedienelemente fest.
3. Ergänze bei Bedarf weitere Themes und eigene App-Farben. Mit **Vorschau als JSON herunterladen** speicherst du deine [Designauswahl](preferences/README.de.md).

## Mit Claude arbeiten

1. Kehre zur Startseite des Offline-Pakets zurück.
2. Lade deine JSON-Datei, wähle eine neue oder bestehende App und beschreibe kurz dein Vorhaben.
3. Lade das Projekt-ZIP herunter und gib es Claude zusammen mit dem folgenden Auftrag. Bei einer bestehenden App braucht Claude auch Zugriff auf den Quellcode.

> Lies BRIEF.md, chroma-project.json und Chroma/CLAUDE.de.md. Folge dem vereinbarten Vorgehen und verwende nur die freigegebenen Themes. Prüfe die Umsetzung mit ACCEPTANCE.md und melde mir Änderungen, Tests und offene Punkte.

Standardmässig zeigt Claude dir zuerst die wichtigste Ansicht in Hell und Dunkel und wartet auf deine Freigabe. Wenn du diese Ansicht schon geprüft hast, wähle beim Erstellen des Auftrags «Entwurf bereits freigegeben».

[Anleitung zur Übergabe](handoff/README.de.md) · [Regeln für Claude](CLAUDE.de.md) · [Abnahme](handoff/acceptance.de.md)

**Selbst bauen** — [Quellcode herunterladen](https://github.com/PurpleProgrammer/Chroma/archive/refs/tags/v1.1.1.zip), entpacken und im Projektstamm mit Python ab 3.9 und Node.js 22 `python3 handoff/build.py` ausführen.

## Web und Rust

Die [Design-Tokens](tokens/README.de.md) liefern die gemeinsamen Werte für beide Plattformen. Wähle den Adapter passend zur Oberfläche deiner App.

- [Web und Tauri](integrations/web/) für HTML-Oberflächen
- [Rust mit egui](integrations/egui/) für native Oberflächen

[Einbindung und Tests](integrations/README.de.md) · [Beispielprofil](tokens/example.json)

## Änderungen

### 1.1.1 · 26. Dezember 2026

- Orbis Hell verwendet den Amethyst-Verlauf und eine lavendelfarbene Listenfläche. Die orangefarbene Aktion und Orbis Dunkel bleiben unverändert.
- Bei beiden JSON-Downloads steht nun, dass jedes gewählte Theme Hell und Dunkel enthält. Der Modus bestimmt die Startansicht. Das JSON-Format bleibt unverändert.

### 1.1.0 · 25. Dezember 2026

- Aurum, Bordeaux, Byzanz, Helios und Orbis ergänzen Chroma Bloom, Jade, Monochrome und Parchment.
- Ember und Nebula bleiben für bestehende Exporte verfügbar. Neue Konfigurationen verwenden die neun aktiven Themes.

### 1.0.0 · 23. Dezember 2026

- Claude zeigt vor der Umsetzung eine Vorschau in beiden Modi.
- Jade hat überarbeitete Kontraste für Bedienelemente.
- GitHub Actions prüft die Übergabe an Claude sowie die Web- und Rust-Adapter.

[Changelog](CHANGELOG.de.md) · [Version](VERSION) · [Testläufe](https://github.com/PurpleProgrammer/Chroma/actions/workflows/chroma.yml)

[Mitwirken](CONTRIBUTING.de.md)

## Lizenz

Chroma steht unter der [MIT-Lizenz](LICENSE). Logo und Banner sind ausgenommen. Für die Schriften gelten eigene Lizenzen. [Lizenz und Markenrichtlinien](LICENSING.de.md)
