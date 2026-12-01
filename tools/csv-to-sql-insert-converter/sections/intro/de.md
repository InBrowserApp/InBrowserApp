## CSV-Datensätze in SQL-INSERT-Anweisungen umwandeln

Füge deine Daten ein oder öffne eine lokale CSV- oder TSV-Datei in UTF-8. Wähle SQLite oder PostgreSQL, gib die Zieltabelle ein und klicke auf **SQL generieren**. Das Tool erkennt Kommas, Semikolons und Tabulatoren als Trennzeichen. Wähle das Trennzeichen selbst, falls es falsch erkannt wird. Prüfe und kopiere die erzeugten `INSERT`-Anweisungen oder lade sie als `.sql`-Datei herunter. Die Umwandlung läuft in deinem Browser.

## Die Daten an eine vorhandene Tabelle anpassen

Gib den Tabellennamen so ein, wie er in der Datenbank steht. Im optionalen Schemafeld kannst du das Schema der Tabelle angeben, etwa `public` in PostgreSQL. Enthält der erste CSV-Datensatz Spaltennamen, legen diese fest, in welche Spalte jedes Feld geschrieben wird. Hat die Datei keine Spaltenüberschriften, schalte die Option aus und ordne die Felder wie die Spalten der Zieltabelle an. Alle Datensätze sollten gleich viele Felder haben.

## Textwerte bewahren und leere Felder behandeln

Das Tool schreibt jedes Feld als SQL-Textliteral, auch Werte wie `0012`, Namen wie `O'Connor` und Texte mit Zeilenumbrüchen. Die Datentypen der Zielspalten bestimmen, wie die Datenbank diese Werte speichert. In einer Textspalte behält `0012` seine führenden Nullen. Leere Felder werden standardmäßig als leere Zeichenketten ausgegeben. Aktiviere **Leere Felder als NULL schreiben**, um stattdessen SQL-`NULL` einzufügen.
