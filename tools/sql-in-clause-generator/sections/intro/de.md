## Tabellenspalte in einen SQL-Filter umwandeln

Kopiere eine Spalte ohne Überschrift und füge einen Wert pro Zeile ein. Wähle **IN** für Treffer oder **NOT IN** zum Ausschließen. Kopiere das Fragment hinter den Spaltennamen deiner Abfrage. Der Generator arbeitet lokal ohne Datenbankverbindung.

Diese drei Produktcodes ergeben im Textmodus die gezeigte Abfrage.

```text
0012
O'Brien
ACME, West
```

```sql
SELECT * FROM products
WHERE code IN ('0012', 'O''Brien', 'ACME, West')
```

Der Apostroph wird im SQL-Literal verdoppelt. Das Komma bleibt Teil des letzten Codes. Bei einer kommagetrennten Zeile nutze zuerst den [Listenumwandler](/de/tools/comma-separated-list-converter/), um jeden Eintrag in eine eigene Zeile zu setzen.

## Wann sind Ganzzahlen sinnvoll?

Nutze **Text** für Postleitzahlen, Kontonummern mit führenden Nullen und Namen. Gib Rohwerte ohne SQL-Anführungszeichen ein. Der Ganzzahlmodus akzeptiert ganze Zahlen mit optionalem Vorzeichen und entfernt führende Nullen. Große IDs behalten alle Ziffern, doch die Datenbankspalte muss deren Wertebereich unterstützen.

Leerzeilen werden übersprungen. Deaktiviere das Entfernen äußerer Leerzeichen, wenn sie wichtig sind. Beim Entfernen von Duplikaten bleibt das erste Vorkommen nach der Formatierung erhalten. Setze bei längeren Listen jeden SQL-Wert in eine Zeile und nutze den [SQL-Formatierer](/de/tools/sql-formatter-and-linter/) für den Rest der Abfrage.

## Wie werden NULL und umgekehrte Schrägstriche behandelt?

Im Textmodus wird NULL zur Zeichenfolge `'NULL'`. Ein Datenbank-Nullwert erfordert `IS NULL`. Um Zeilen mit fehlenden Codes einzuschließen und bestimmte Werte auszuschließen, verwende etwa `code NOT IN ('A', 'B') OR code IS NULL`.

Nutze SQLite oder PostgreSQL mit aktiviertem `standard_conforming_strings`. Umgekehrte Schrägstriche bleiben wörtlich. Andere Einstellungen und Datenbanken können sie anders interpretieren. Binde Werte im Anwendungscode als Abfrageparameter. Für große Datenmengen erwäge eine Staging-Tabelle mit Join.
