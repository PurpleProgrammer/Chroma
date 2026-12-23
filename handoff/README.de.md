[English](README.md) · **Deutsch**

# Übergabe an Claude

Das wiederverwendbare Paket enthält drei Werkzeuge in je zwei Sprachen. Entpacke das ZIP vollständig und öffne **START.de.html** im Browser. Wähle die Sprache vor der Bearbeitung. Jede Sprachfassung hat eine eigene Seite. Nach einer Eingabe öffnet der Sprachwechsel einen neuen Tab. Der Entwurf bleibt im ursprünglichen Tab erhalten. Ein GitHub-Zugang ist für die Übergabe nicht erforderlich.

1. **Design wählen.** Öffne den Konfigurator über START.de.html oder direkt über Configurator.de.html. Wähle den App-Namen, das Start-Theme und bei Bedarf weitere Themes. Lade die Vorschau als JSON herunter. Wenn du bereits einen aktuellen JSON-Export hast, verwende ihn direkt.
2. **Auswahl prüfen.** Optional kannst du den Export in Preview.de.html an einer Dateiliste ausprobieren. Diese Demo verändert keine Dateien.
3. **Auftrag erstellen.** Lade die JSON-Datei in START.de.html, wähle die Projektart und ergänze deine Anforderungen. Standardmässig zeigt Claude zuerst die wichtigste Ansicht in Hell und Dunkel. Erst nach deiner Entscheidung beginnt die vollständige Umsetzung. Wähle «Entwurf bereits freigegeben» für eine direkte Umsetzung, wenn du die Zielansicht bereits beurteilt hast. Die Option wird beim Wechsel der Datei oder Projektart zurückgesetzt. Unter «Auftrag vorab lesen» siehst du den Auftrag vor dem Download. Das ZIP entsteht im Browser. Eine Internetverbindung wird dafür nicht benötigt.
4. **Übergeben.** Gib Claude das neu erzeugte Projekt-ZIP. Bei einer bestehenden App braucht Claude ausserdem Zugang zum Quellcode der Ziel-App. Falls dein Werkzeug keine ZIP-Dateien liest, entpacke das Projekt-ZIP in einen eigenen Ordner neben dem App-Projekt und verweise darauf.

## Kopiervorlage

> Lies BRIEF.md, chroma-project.json und Chroma/CLAUDE.de.md aus dem Übergabepaket. Folge dem Abschnitt «Vorgehen» in BRIEF.md. Verwende ausschliesslich die für diese App freigegebenen Themes. Prüfe die Umsetzung mit ACCEPTANCE.md und melde mir Änderungen, Tests und offene Punkte.

## Was Claude erhält

- BRIEF.md mit der gewählten Vorlage und deinen Angaben
- chroma-project.json mit der vollständigen Auswahl aus dem Konfigurator
- ACCEPTANCE.md mit den Prüfungen für die Ziel-App
- Chroma/ mit Anleitung, Komponenten, Schriften, Lizenzen, Design-Tokens, Web- und Rust-Adaptern sowie Tests

Die Referenz enthält alle sechs Themes, damit dieselben Beispiele und Tests offline nutzbar bleiben. Nur chroma-project.json bestimmt, was in die Ziel-App darf. Chroma/tokens/example.json ist ein Testprofil. Lege die Übergabe getrennt von der Ziel-App ab, um bestehende Projektdateien und Anweisungen zu schützen.

Der Paketbau benötigt Python 3.9+ und Node.js 22. Die Übergabeseite selbst läuft im Browser ohne Installation. Für Builds der Ziel-App gelten deren eigene Abhängigkeiten.

Im Stammverzeichnis des Chroma-Repos ausführen.

```sh
python3 handoff/build.py
```

Der Build prüft die Token-Synchronisierung, erzeugt beide Sprachfassungen der drei Werkzeuge, testet die Übergabe und schreibt Chroma_Claude_Handoff.zip. Die Vorlagendatei start.de.html im Quellordner ist erst nach dem Build mit den Referenzen befüllt.

Im Konfigurator kannst du «App-Farben» öffnen und das Renovo-Beispiel laden. Die Übergabe enthält alle definierten Rollen in der Projektdatei. Die Test-App zeigt die Textrolle `changedText` in der Dateiliste. Prüfe weitere Rollen direkt im Konfigurator.

## Lizenz

Chroma steht unter der [MIT-Lizenz](../LICENSE). Logo und Banner sind ausgenommen. Für die Schriften gelten eigene Lizenzen. [Lizenz und Markenrichtlinien](../LICENSING.de.md)
