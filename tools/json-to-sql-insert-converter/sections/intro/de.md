## API-Antwort in SQL-Zeilen umwandeln

Füge ein JSON-Objekt oder Array von Objekten ein oder öffne eine UTF-8-Datei. Wähle die Datenbank, die die Anweisungen ausführt, und gib eine vorhandene Tabelle ohne umgebende Anführungszeichen ein. Gib das Schema bei Bedarf getrennt ein. Prüfe die Vorschau vor dem Kopieren oder Herunterladen. Der Konverter läuft lokal und verbindet sich nicht mit der Datenbank.

Für SQLite und die Tabelle `users` ergibt diese Eingabe

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

folgendes Ergebnis

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## JSON-Werte und SQL

Jeder unterschiedliche Schlüssel auf oberster Ebene wird zu einem zitierten Spaltennamen. Ein fehlender Schlüssel und JSON `null` ergeben beide SQL `NULL`, sodass ein fehlendes Feld keinen Spaltenstandard auslöst. Leere Zeichenketten bleiben leer. SQLite behandelt ASCII-Spaltennamen, die sich nur in der Groß-/Kleinschreibung unterscheiden, als identisch.

Zahlen werden wie geschrieben ausgegeben. Datenbank und Spaltentyp bestimmen die gespeicherte Genauigkeit. Behalte Kennungen wie `"0012"` als Zeichenketten in Textspalten. Boolesche Werte werden in PostgreSQL zu `TRUE` oder `FALSE`, in SQLite zu `1` oder `0`.

Verschachtelte Objekte und Arrays bleiben als JSON-Text zusammen. Um verschachtelte Eigenschaften in Spalten aufzuteilen, nutze zuerst den [JSON-Flattener](../json-flattener/). Für Tabellendaten nutze den [CSV-zu-SQL-Konverter](../csv-to-sql-insert-converter/).

Die Ausgabe verwendet Stapel mit bis zu 500 Zeilen. Prüfe Spaltentypen, Einschränkungen und Berechtigungen vor der Ausführung. Wiederholtes Einfügen kann Daten duplizieren oder eine Eindeutigkeitsbedingung verletzen.
