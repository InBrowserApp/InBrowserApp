## Text aus CSV-Zeilen erzeugen

Füge einen Tabellenbereich ein oder öffne eine UTF-8-CSV- oder TSV-Datei. Die erste Zeile enthält die Spaltennamen. Schreibe deine Nachricht und wähle eine Spalte, um ihren Platzhalter am Cursor einzufügen. Jede Zeile füllt dieselbe Vorlage einmal in ursprünglicher Reihenfolge.

Beginne zum Beispiel mit dieser Tabelle.

```csv
Name,Order
Mina,0042
Alex,0075
```

Mit `Hallo {{Name}}, deine Bestellung {{Order}} ist bereit.` lautet die erste Nachricht **Hallo Mina, deine Bestellung 0042 ist bereit.** Die nächste verwendet Alex und 0075. Wähle eine Leerzeile zwischen Mitteilungen oder einen einfachen Zeilenumbruch für eine Produktliste. Kopiere die Ergebnisse oder lade eine TXT-Datei herunter.

## So funktionieren Platzhalter

Bei Spaltennamen zählt die Groß- und Kleinschreibung. Leerzeichen am Rand werden entfernt; innerhalb sind sie erlaubt, wie in `{{First name}}`. Kopfzeilen müssen eindeutig und ohne geschweifte Klammern oder Zeilenumbrüche sein. Leere Zellen fügen nichts ein. Werte bleiben Text: Führende Nullen bleiben erhalten und ein Wert mit einem weiteren Platzhalter wird nicht erneut erweitert.

Setze CSV-Zellen mit Kommas oder Zeilenumbrüchen in Anführungszeichen. Leerzeilen zwischen Datensätzen werden übersprungen. Prüfe bei falschen Spalten das Trennzeichen oder korrigiere die Daten im [CSV-Editor](/de/tools/csv-editor/).

## Seriendruck als Klartext

Nutze dies für Erinnerungen, Katalogbeschreibungen oder Referenzlisten. Die Verarbeitung bleibt im Browser. Das Tool sendet keine Nachrichten und führt keinen Vorlagencode aus. Prüfe die Ausgabe vor dem Teilen. Für ein separates formatiertes Dokument pro Zeile nutze den [Word-Vorlagenfüller](/de/tools/word-template-filler/).
