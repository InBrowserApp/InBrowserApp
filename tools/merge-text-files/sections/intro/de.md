## Textdateien der Reihe nach zusammenführen

Wähle zwei oder mehr Dateien oder lege sie gemeinsam ab. Füge bei Bedarf weitere hinzu und verschiebe einzelne Dateien nach oben oder unten. Sortiere nach Namen, um `part2.txt` vor `part10.txt` zu setzen. Prüfe die Vorschau und lade eine UTF-8-Datei herunter. Die Originale bleiben unverändert.

## Welches Trennzeichen wählen?

- **Zeilenumbruch** beginnt die nächste Datei in einer neuen Zeile. Endet der vorherige Text bereits mit einem Umbruch, wird keiner hinzugefügt. Das eignet sich für Tagesprotokolle oder Listen.
- **Leerzeile** lässt mindestens eine leere Zeile zwischen Abschnitten. Nutze sie für Notizen oder Markdown-Kapitel.
- **Kein Trennzeichen** verbindet Text direkt. Aus Dateien mit `sun` und `rise` wird beispielsweise `sunrise`.

Aktiviere Dateinamenüberschriften, um die Quelle jedes Abschnitts zu erkennen. Vorhandene Zeilenumbrüche bleiben erhalten. Neue Umbrüche verwenden LF. Mit Überschriften beginnt jede auch ohne Trennzeichen in einer eigenen Zeile.

## Textkodierung und Dateigrenzen

Füge bis zu 100 Dateien mit insgesamt 20 MiB hinzu. Verwende UTF-8 oder UTF-16 mit Byte-Reihenfolgemarkierung (BOM). Das Tool entfernt die anfängliche BOM jeder Datei und schreibt UTF-8 ohne BOM. Für ältere Kodierungen nutze zuerst den [Textkodierungskonverter](/de/tools/text-encoding-converter/).

Dieses Tool kombiniert Klartext. Um beim Anhängen von Tabellen nur eine Kopfzeile zu behalten, nutze [CSV-Dateien zusammenführen](/de/tools/merge-csv-files/). Für nummerierte Binärteile verwende den [Dateiteiler und -verbinder](/de/tools/file-splitter-joiner/).
