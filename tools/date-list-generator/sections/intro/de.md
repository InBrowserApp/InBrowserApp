## Alle Daten zwischen zwei Daten auflisten

Wählen Sie Start- und Enddatum. Lassen Sie **Tage** und das Intervall **1** eingestellt, um jeden Kalendertag aufzulisten. Für einen zweiwöchentlichen Zeitplan ab dem Startdatum wählen Sie **Wochen** und geben **2** ein. Das Enddatum erscheint nur, wenn es zum Zeitplan passt. Für Wochentage oder Wochenenden wählen Sie die entsprechenden Tage aus.

Beispiel: Von Freitag `2026-05-01` bis Dienstag `2026-05-05` liefert **Montag bis Freitag** den 1., 4. und 5. Mai. Feiertage sind enthalten. Um Arbeitstage ohne bestimmte Feiertage zu zählen, nutzen Sie den [Arbeitstagerechner](../business-days-calculator/).

## Was passiert am 29., 30. oder 31.?

Monatliche Daten folgen dem ursprünglichen Tag im Monat. Eine Liste ab `2024-01-31` wird mit `2024-02-29`, `2024-03-31` und `2024-04-30` fortgesetzt. Auf den 30. April folgt der 30. Mai, obwohl der 30. April der letzte Tag des Monats ist. Für komplexere Kalenderregeln nutzen Sie den [RRULE-Tester](../rrule-tester/).

## Daten in Excel oder Google Sheets einfügen

Das Standardformat `YYYY-MM-DD` hält Jahr, Monat und Tag beim Sortieren als Text in der richtigen Reihenfolge. Ein Datum wie `03/04/2026` kann je nach Regionseinstellung den 4. März oder den 3. April bedeuten. Formatieren Sie die Zielspalte vor dem Einfügen als Text, um die genaue Darstellung zu erhalten.

Fügen Sie die Wochentagsspalte hinzu, um den Tagesnamen nach einem Tabulator auszugeben. Kopieren Sie die Liste oder laden Sie eine UTF-8-Textdatei mit einer Zeile pro Datum herunter. Listen können bis zu 10.000 Daten enthalten. Die Daten folgen den gregorianischen Schaltjahren und verschieben sich nicht durch die Sommerzeit.
