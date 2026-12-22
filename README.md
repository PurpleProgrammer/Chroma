![Chroma – Purple Design System (PDS)](assets/brand/chroma-banner.png)

Chroma ist das plattformübergreifende Designsystem von PurpleProgrammer. Es verbindet gemeinsame Bedienmuster mit wechselbaren Themes für jede App.

[Logo und Banner · Chromatic Bloom](assets/brand/)

## Design-Grundlagen · Entwurf 0.2

[Gestaltungsregeln](foundations/) · [Werte für Claude und Apps](foundations/tokens.json) · [Vorschau](foundations/preview.html)

Die Vorschau zeigt dieselbe Dateiliste mit drei Schriftprofilen, verschiedenen Formen, Abständen und Eingabearten. Hinweise zum Öffnen stehen in den Gestaltungsregeln.

## Chroma 1.0 · Freigegebene Theme-Auswahl

[Sechs Themes in Hell und Dunkel](themes/) · [Interaktive Albumansicht](themes/vergleich.html)

![Chroma Bloom, Jade, Parchment, Ember, Monochrome und Nebula](themes/paletten.svg)

## Schritt 4a · Bedienelemente · freigegeben

[Klar, Studio und Blütenblatt](components/) · [Interaktive Vorschau](components/bedienelemente.html)

## Schritt 4b · Eingabefelder · freigegeben

[Interaktive Playlist-Vorschau](components/eingabefelder.html) · [Vier Varianten im Vergleich](components/eingabefelder.svg)

## Schritt 4c · Navigation · freigegeben

[Interaktive Musikbibliothek](components/navigation.html) · [Blütenblatt, Fächer und vier Tab-Stile](components/navigation.svg)

## Schritt 4d · Dialoge und Rückmeldungen · freigegeben

[Interaktiver Album-Download](components/rueckmeldungen.html) · [Vier Ladeanzeigen im Vergleich](components/rueckmeldungen.svg)

## Schritt 4e · Listen, Karten und Tabellen · freigegeben

[Interaktive Medienbibliothek](components/medienbibliothek.html) · [Liste und Kacheln im Vergleich](components/medienbibliothek.svg)

## Schritt 5 · Designwechsel und Personalisierung · freigegeben

[Interaktive Designauswahl](preferences/index.html) · [Einstellungen für Claude und Rust](preferences/) · [Vergleichsgrafik](preferences/preview.svg)

Der Konfigurator zeigt die sechs Themes alphabetisch. Der JSON-Export enthält standardmässig nur das gewählte Start-Theme. Eine App bietet den Theme-Wechsel nur an, wenn für sie weitere Themes ausdrücklich ausgewählt wurden.

## Schritt 6a · Implementierungsanleitung für Claude · freigegeben

Gib Claude Zugriff auf das Chroma-Repository und den JSON-Projektexport aus der [Designauswahl](preferences/). Für eine bestehende App kannst du diesen Auftrag verwenden.

> Gestalte die bestehende App mit Chroma. Lies zuerst die [CLAUDE.md](CLAUDE.md) im Chroma-Repository und verwende den beigefügten JSON-Projektexport. Erhalte die Funktionen und die Marke der App. Implementiere nur die freigegebenen Themes und prüfe die Darstellung in Hell und Dunkel.

## Schritt 6b · Design-Tokens und Komponentenregeln · freigegeben

[Aufbau und Verwendung](tokens/) · [Theme-Werte](tokens/themes.json) · [Komponenten](tokens/components.json) · [Beispiel-Export](tokens/example.json)

Die [Designauswahl](preferences/) exportiert jetzt auch die aufgelösten Farbrollen und Komponentenregeln der ausgewählten Themes.

## Schritt 6c · Framework-Integration · freigegeben

[Einbindung und Tests](integrations/) · [Web und Tauri](integrations/web/) · [Rust und egui](integrations/egui/)

## Schritt 6d · Übergabepaket für Claude · Entwurf

[Anleitung und Paketbau](handoff/) · [Neue App](handoff/new.md) · [Bestehende App](handoff/existing.md) · [Abnahme](handoff/acceptance.md)

Mit `python3 handoff/build.py` das wiederverwendbare ZIP erstellen. Nach dem Entpacken START.html öffnen und mit einem Projektexport ein eigenes ZIP für die Ziel-App erzeugen.

## Schritt 6e · App-Farben · freigegeben

[Konfigurator](preferences/index.html) · [Anleitung und JSON-Format](preferences/README.md) · [Claude-Übergabe](handoff/)

Wähle «App-Farben» und dann «Renovo-Beispiel laden» für den Praxistest. Neue Projekte starten ohne zusätzliche Farben.
