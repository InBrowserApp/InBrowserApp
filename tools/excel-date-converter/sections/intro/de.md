## Warum wurde mein Excel-Datum zu einer Zahl?

Excel speichert Datumswerte als Anzahl von Tagen. Beim CSV-Export oder wenn eine Zelle als Zahl formatiert ist, wird dieser Wert sichtbar. Fügen Sie hier eine Spalte ein, um Zahlen in Datumswerte und Datumswerte in Seriennummern umzuwandeln. Kopieren Sie das Ergebnis zurück in Ihre Tabelle. Leerzeilen bleiben erhalten und Ihre Daten bleiben im Browser.

Im **1900**-System entspricht `40729` dem Datum `2011-07-05`. Der Nachkommateil gibt die Uhrzeit an: `40729,5` entspricht `2011-07-05 12:00:00`. Umgekehrt ergibt `2011-07-05 06:00` den Wert `40729,25`. Zeiten werden auf die nächste Sekunde gerundet; eine Zeitzonenumrechnung findet nicht statt.

## Welches Datumssystem soll ich wählen?

Die meisten Arbeitsmappen verwenden **1900**: `1` entspricht `1900-01-01`. Manche ältere Mac-Arbeitsmappen verwenden **1904**: `0` entspricht `1904-01-01`. Für dasselbe Datum unterscheiden sich die Seriennummern um **1.462 Tage**. So ist `2011-07-05` im 1904-System gleich `39267`. Liegen Datumswerte etwa vier Jahre daneben, prüfen Sie zuerst die Einstellung der Arbeitsmappe.

Aus Kompatibilität mit früheren Tabellenprogrammen zählt Excel einen fiktiven Schalttag im Jahr 1900. Die Seriennummer `59` entspricht dem 28. Februar, `61` dem 1. März. Dieser Konverter meldet Tag `60`, statt ein falsches Datum auszugeben.

## Wie füge ich Datumswerte wieder in Excel ein?

Verwenden Sie die Reihenfolge Jahr-Monat-Tag, um Mehrdeutigkeiten zu vermeiden. Geben Sie Zahlen ohne Tausendertrennzeichen ein; als Dezimalzeichen funktionieren Punkt und Komma. Formatieren Sie die Zielzellen als **Datum** oder **Uhrzeit**, damit Seriennummern entsprechend angezeigt werden. Um die umgewandelten Datumszeichenfolgen unverändert zu übernehmen, formatieren Sie die Zielzellen vor dem Einfügen als **Text**.

Für Sekunden seit 1970 verwenden Sie den [Unix-Zeitstempel-Konverter](/tools/unix-timestamp-converter/). Die ursprüngliche Zellformatierung können Sie im [Excel-Betrachter](/tools/xlsx-viewer/) prüfen.
