## Datumsspalte in YYYY-MM-DD umwandeln

Kopiere eine Datumsspalte ohne Überschrift aus der Tabelle. Füge sie hier ein, wähle die Eingabereihenfolge und `YYYY-MM-DD` für ISO-8601-Daten. Mit dem Tag zuerst wird beispielsweise `9/2/2024` zu `2024-02-09`. Leerzeilen bleiben erhalten, sodass du die Ergebnisse neben die Ursprungsspalte einfügen kannst.

Stelle die Zielzellen vor dem Einfügen auf Text, damit Formatierung und führende Nullen erhalten bleiben. Du kannst die Daten auch als TXT herunterladen. Die Umwandlung erfolgt im Browser.

## Bedeutet 03/04/2026 März oder April?

Bei `DD/MM/YYYY` ist es der 3. April. Bei `MM/DD/YYYY` ist es der 4. März. Der automatische Modus prüft jede Zeile einzeln und fordert bei zwei möglichen Lesarten zur Auswahl auf. Ein Schrägstrich allein verrät nicht, welche Konvention verwendet wurde.

Wähle bei acht Ziffern ohne Trennzeichen die Reihenfolge ausdrücklich. Beispielsweise ist `20240229` mit dem Jahr zuerst der 29. Februar 2024. Derselbe Tag ist 2023 ungültig. Die Jahre reichen im gregorianischen Kalender von `0001` bis `9999`. Das Werkzeug ändert das Schriftformat, ohne Daten zwischen Zeitzonen zu verschieben.

## Welche Daten kann ich einfügen?

Verwende numerische Daten ohne Uhrzeit. Für einen Wert wie `45292` nutze den [Excel-Datumskonverter](../excel-date-converter/). Für Sekunden oder Millisekunden seit 1970 nutze den [Unix-Zeitstempelkonverter](../unix-timestamp-converter/). Für einen neuen Datumsbereich verwende den [Datumslistengenerator](../date-list-generator/).
