## Zahlen aus einer Zeichenkette extrahieren

Füge Text aus einer Tabelle, Produktliste oder Nachricht ein. **Ziffernfolgen** erfasst jede zusammenhängende Folge von Ziffern, auch mitten im Wort. Aus `A007 B12 A007` werden drei Zeilen mit `007`, `12` und `007`. Aktiviere **Duplikate entfernen**, um nur den ersten exakt gleichen Treffer zu behalten. Die Codes `007` und `7` bleiben verschieden.

## Vorzeichen und Nachkommastellen behalten

Wähle **Dezimalpunkt** für `-1,234.50` oder **Dezimalkomma** für `-1.234,50`. Das jeweils andere Zeichen kann Tausender in Dreiergruppen trennen. Leerzeichen trennen Zahlen. Mit Dezimalpunkt gilt `1,234` als eine Zahl. Für zwei Einträge schreibe `1, 234` oder wechsle zu den Ziffernfolgen.

Ein Vorzeichen direkt vor der Zahl bleibt erhalten, sofern davor kein Buchstabe und keine Ziffer steht. Aus `A-12` wird `12`, aus `3-5` werden `3` und `5`. Datumsangaben, Brüche und wissenschaftliche Schreibweise werden nicht ausgewertet. So ergibt `2e3` die Zahlen `2` und `3`. Für vollständige Rufnummern nutze [Telefonnummern extrahieren](../phone-number-extractor/).

## Spalte kopieren oder Textdatei herunterladen

Die Liste behält Ziffern, Trennzeichen und Reihenfolge bei. Formatiere die Zielspalte vor dem Einfügen als Text, damit führende Nullen und lange IDs erhalten bleiben. Für eine einzige Zeile nutze [Kommagetrennte Listen umwandeln](../comma-separated-list-converter/). Die Verarbeitung erfolgt im Browser.
