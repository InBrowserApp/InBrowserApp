## Zwei Spalten Zeile für Zeile kombinieren

Fügen Sie in jede Spalte eine Liste in derselben Reihenfolge ein. Die ersten Zeilen werden miteinander verbunden, ebenso die zweiten und so weiter. So lassen sich Namen und E-Mail-Adressen, Vor- und Nachnamen oder Produktcodes und Bezeichnungen ohne Tabellenformel zusammenführen.

Fügen Sie zum Beispiel diese Produktcodes und Bezeichnungen in getrennte Spalten ein. Wählen Sie **Benutzerdefiniert** und geben Sie `-` mit je einem Leerzeichen vor und nach dem Bindestrich ein.

| Erste Spalte | Zweite Spalte | Kombinierter Text |
| ------------ | ------------- | ----------------- |
| A01          | Blue          | A01 - Blue        |
| A02          |               | A02 -             |
| A03          | Red           | A03 - Red         |

Durch die Leerzeile bleibt `Red` mit `A03` gepaart. Auch das zweite Ergebnis endet mit dem Trennzeichen samt abschließendem Leerzeichen.

## Was passiert bei unterschiedlich langen Listen?

Die längere Liste bestimmt die Anzahl der Ausgabezeilen. Fehlende Einträge bleiben leer und das Trennzeichen steht in jeder Zeile. Ein einzelner Zeilenumbruch am Ende einer Spalte schließt die letzte Zeile ab. Jeder weitere Umbruch fügt eine Leerzeile hinzu. Leerzeichen und doppelte Einträge bleiben erhalten.

Wählen Sie **Tabulator** zum Einfügen in zwei Tabellenspalten, **Leerzeichen** für Namen oder **Keines**, um Codeteile direkt zu verbinden. Mit **Spalten tauschen** kehren Sie die Reihenfolge um. Kopieren Sie das Ergebnis oder laden Sie eine UTF-8-Textdatei herunter. Die Werte sind Klartext; prüfen Sie nicht vertrauenswürdige Daten, bevor Sie sie in eine Tabellenkalkulation einfügen, die Formeln auswertet.

## Wenn die Zeilen unterschiedlich sortiert sind

Sind die Listen unterschiedlich sortiert, können Sie [CSV-Dateien anhand einer passenden Spalte verbinden](../join-csv-files/), etwa anhand einer Produkt-ID. Um jeden Eintrag mit jeder möglichen Option zu kombinieren, nutzen Sie den [Generator für Listenkombinationen](../list-combination-generator/). Um ganze Dokumente hintereinander anzuhängen, können Sie [Textdateien zusammenführen](../merge-text-files/).
