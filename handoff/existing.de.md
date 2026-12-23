[English](existing.md) · **Deutsch**

# Bestehende App mit Chroma gestalten

Antworte auf Deutsch, sofern keine andere Sprache gewünscht ist. Lies den gesamten Auftrag einschliesslich «Vorgehen», die Projektanweisungen der Ziel-App, `Chroma/CLAUDE.de.md`, `chroma-project.json` und `ACCEPTANCE.md`. Die Projektdatei bestimmt die erlaubte Gestaltung. Andere JSON-Dateien dienen als Beispiele.

## Vergleich mit dem bisherigen Design · bei offener Designentscheidung

1. Ermittle die betroffenen Ansichten, die Theme-Verwaltung und den wichtigsten Arbeitsablauf. Halte fest, was die bisherige Oberfläche gut löst. Dokumentiere vorhandene Fehler getrennt.
2. Zeige dieselbe typische Ansicht im bisherigen Design und im Chroma-Entwurf. Halte Fenstergrösse, Sprache, Inhalt, Auswahl und Scrollposition gleich. Zeige Chroma in Hell und Dunkel. Fehlt ein Modus im Original, kennzeichne das.
3. Vergleiche Lesbarkeit, Auffindbarkeit der Hauptaktion und Wiedererkennung. Zeige mindestens einen möglichen Nachteil oder benenne, was noch ungeprüft ist. Das bisherige Design kann die bessere Wahl sein. Bei Ablehnung bleibt die App unverändert.

## Umsetzung nach Freigabe

Verwende das bestehende Framework und den passenden Adapter aus `Chroma/integrations/`. Erhalte Logo, Icon, vertraute Navigation, Statussignale, Tastenkürzel und Übersetzungen. Ändere nur die beauftragte Oberfläche. Schütze Fachlogik, Datenformate, Nutzerinhalte und vorhandene Einstellungen. Migriere nur eindeutig zuordenbare Designwerte. Ersetze keine vorhandene CLAUDE.md.

Prüfe den Kernablauf erneut und arbeite `ACCEPTANCE.md` durch. Liefere den dort beschriebenen Abschlussbericht. Führe keine Veröffentlichung oder Änderungen an anderen Repositories durch.
