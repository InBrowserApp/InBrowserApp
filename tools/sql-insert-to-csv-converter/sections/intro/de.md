## INSERT-Anweisungen in CSV umwandeln

Füge eine oder mehrere `INSERT INTO`-Anweisungen ein oder öffne eine UTF-8-SQL-Datei. Die Umwandlung läuft im Browser ohne Datenbankverbindung. Die Vorschau aktualisiert sich beim Bearbeiten. Kopiere oder lade die vollständige CSV herunter, um Startdaten in einer Tabelle zu prüfen.

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

Die Spaltenliste liefert die Überschrift. Ohne sie beginnt die CSV mit der ersten Datenzeile. Halte Tabellenname, optionales Schema, Spaltenreihenfolge und Anführungszeichen für Bezeichner in allen Anweisungen einheitlich. Trenne Anweisungen mit einem Semikolon.

## Welches SQL kann ich verwenden?

Verwende einfaches `INSERT INTO … VALUES` mit Dezimalzahlen, booleschen Werten, `NULL` und einfach zitierten Zeichenfolgen. Verdopple Apostrophe innerhalb einer Zeichenfolge. Kommas und Zeilenumbrüche darin bleiben im selben Feld. Umgekehrte Schrägstriche in gewöhnlichen Zeichenfolgen bleiben wörtlich. Bei PostgreSQL-Escape-Zeichenfolgen werden nur verdoppelte umgekehrte Schrägstriche und maskierte Apostrophe unterstützt. Verwende doppelte Anführungszeichen oder Backticks für Bezeichner mit Leerzeichen.

Dieses Werkzeug liest literale Zeilen. Es führt keine Abfragen aus, wertet keine Funktionen aus, setzt keine Standardwerte und stellt keinen Datenbank-Dump wieder her. Entferne zunächst Schemadefinitionen und andere Anweisungen. Öffne eine echte SQLite-Datenbank im [SQLite-Betrachter](/de/tools/sqlite-viewer/). Für Anweisungen aus Tabellenzeilen nutze [CSV zu SQL INSERT](/de/tools/csv-to-sql-insert-converter/).

## NULL, Text und Tabellenformeln

Standardmäßig ergeben SQL `NULL` und eine leere Zeichenfolge jeweils ein leeres Feld. Die NULL-Option schreibt `NULL` für fehlende Werte, was dann wie die wörtliche Zeichenfolge `'NULL'` aussieht. CSV speichert keine Datenbanktypen.

Der Formelschutz stellt Text, der Tabellenformeln auslösen könnte, einen Apostroph voran. Deaktiviere ihn nur bei vertrauenswürdiger Eingabe, wenn du den Originaltext brauchst. Importiere Bezeichner als Text, um führende Nullen und lange Zahlen zu erhalten. Der [CSV-Editor](/de/tools/csv-editor/) hilft beim Prüfen der exportierten Felder.
