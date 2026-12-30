## X-Posts nach CSV exportieren

Fordere in den Kontoeinstellungen von X (ehemals Twitter) eine Kopie deiner Daten an. Entpacke das ZIP auf deinem Gerät und öffne den Ordner `data`, sobald der Download bereitsteht. Wähle `tweets.js` oder die ältere `tweet.js`. Falls Dateien wie `tweets-part1.js` vorhanden sind, wähle sie zusammen.

Prüfe bis zu zehn Posts in der Vorschau und lade die vollständige CSV herunter. Nur ausgewählte Post-Dateien werden gelesen. Der Konverter benötigt weder Passwort noch Direktnachrichten oder Medienordner. Er liest das JSON in der Archivzuweisung, ohne JavaScript auszuführen.

## Was enthält jede Zeile?

Jeder lesbare Post wird eine Zeile. Die ersten Spalten zeigen UTC-Zeit, archivierten Text, Likes und Reposts. Zwei Dateien mit 80 und 20 gültigen Posts ergeben beispielsweise **100 Zeilen** plus Kopfzeile. Zeilen folgen der Dateiauswahl und dann der Archivreihenfolge. Wiederholte Posts bleiben erhalten.

Die CSV enthält, falls vorhanden, auch Post-ID und Link, Sprache, Antwortdetails, Hashtags und erweiterte Weblinks. Zählwerte entsprechen dem Exportdatum. Kurzlinks im Text bleiben wie archiviert. Mediendateien und separate Langpost-Dateien fehlen. Einträge ohne brauchbare ID oder Textfeld werden als ausgelassen gezählt.

## Lange IDs in Excel erhalten

Importiere die UTF-8-Datei als kommagetrennte Daten. Setze Post- und Antwort-ID-Spalten vor dem Laden auf **Text**. Direktes Öffnen kann lange Zahlen runden. Felder, die eine Tabellenformel starten könnten, erhalten möglicherweise ein schützendes Apostroph.

Nutze den [CSV Editor](../csv-editor/) zum Filtern oder den [CSV Column Redactor](../csv-column-redactor/), um vertrauliche Spalten vor dem Teilen zu entfernen. Prüfe auch den Posttext auf persönliche Angaben.
