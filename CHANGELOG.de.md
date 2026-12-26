[English](CHANGELOG.md) · **Deutsch**

# Chroma · Changelog

## 1.1.1 · 26. Dezember 2026

- Orbis Hell verwendet den Amethyst-Verlauf und eine lavendelfarbene Listenfläche. Die orangefarbene Aktion und Orbis Dunkel bleiben unverändert.
- Bei beiden JSON-Downloads steht nun, dass jedes gewählte Theme Hell und Dunkel enthält. Der Modus bestimmt die Startansicht. Das JSON-Format bleibt unverändert.

## 1.1.0 · 25. Dezember 2026

- Aurum, Bordeaux, Byzanz, Helios und Orbis ergänzen Chroma Bloom, Jade, Monochrome und Parchment.
- Ember und Nebula bleiben für bestehende Exporte verfügbar. Neue Konfigurationen verwenden die neun aktiven Themes.

## 1.0.0 · 23. Dezember 2026

Erste stabile Version. [Veröffentlichung und Offline-Paket](https://github.com/PurpleProgrammer/Chroma/releases/tag/v1.0.0)

- Englisch ist die Standardsprache. Dokumentation, interaktive Ansichten und Claude-Aufträge stehen auch auf Deutsch zur Verfügung.
- Die MIT-Lizenz gilt für Code und Designsystem. Logo und Banner sind ausgenommen. Die Schriften behalten ihre eigenen Lizenzen.
- Die Paketprüfung umfasst beide Sprachen, Lizenzhinweise, Sprachwechsel in Chrome und die erzeugten Projektaufträge.
- Bestehende v1-Profile bleiben kompatibel. Die Projektarchive verwenden in beiden Sprachen BRIEF.md und ACCEPTANCE.md.

### Design und Konfiguration

- Chroma Bloom, Ember, Jade, Monochrome, Nebula und Parchment stehen in Hell und Dunkel zur Verfügung. Der Systemmodus folgt dem Gerät.
- Klar, Studio und Blütenblatt bestimmen die Form der Bedienelemente. Fächer ergänzt Blütenblatt exklusiv bei Chroma Bloom.
- Der Konfigurator exportiert die freigegebenen Themes, das Start-Theme, Schriftprofile, Komponentenregeln und optionale App-Farben als JSON.
- Die Kontraste von Jade wurden für die Bedienung in Hell und Dunkel überarbeitet.

### Umsetzung und Qualität

- Das Offline-Paket erstellt Projektaufträge für neue und bestehende Apps. Claude zeigt standardmässig zuerst einen Entwurf in beiden Modi.
- Adapter für Web, Tauri und Rust mit egui verarbeiten das Projektprofil.
- GitHub Actions prüft Konfiguration, Web-Adapter, Claude-Paket und Rust-Integration.
- Die Startseite zeigt alle sechs Themes in derselben Musikansicht.

## Versionierung

[VERSION](VERSION) enthält die Chroma-Version im Format MAJOR.MINOR.PATCH mit optionalem Vorabzusatz. Projektformat v1 und Design-Tokens 1.0.0 haben eigene Versionsnummern.

- **MAJOR** steigt, wenn bestehende Integrationen oder Profile inkompatibel werden.
- **MINOR** steigt bei rückwärtskompatiblen Erweiterungen.
- **PATCH** steigt bei kompatiblen Fehlerkorrekturen.

Während der Entwicklung sammeln wir Änderungen unter «Unveröffentlicht». Ein Release Candidate erhält den Zusatz `-rc.1`, weitere Kandidaten eine fortlaufende Nummer. Bei der Freigabe erhalten die Änderungen eine eigene Überschrift mit Version und Datum. Der Git-Tag entspricht der freigegebenen Version mit vorangestelltem `v`.
