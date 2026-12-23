[English](CHANGELOG.md) · **Deutsch**

# Chroma · Changelog

## Unveröffentlicht

- MIT-Lizenz ergänzt. Logo und Banner bleiben ausgenommen. Beide Sprachfassungen der Offline-Pakete enthalten die Lizenzhinweise.

- Die Dokumentation, alle interaktiven Ansichten und das Claude-Paket sind auf Englisch und Deutsch verfügbar. Englisch bleibt die Standardsprache.
- Der Paketbau prüft beide Sprachen, die Verweise und die erzeugten Projektaufträge.

## 1.0.0-rc.1

Erster Veröffentlichungskandidat. Die stabile Version 1.0.0 steht noch aus. Der Entwicklungsstand steht in [VERSION](VERSION).

Englische Dateinamen gelten auch auf Deutsch. Entpacke den vollständigen Ordner separat. Die erzeugten Projektarchive enthalten BRIEF.md und ACCEPTANCE.md.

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
