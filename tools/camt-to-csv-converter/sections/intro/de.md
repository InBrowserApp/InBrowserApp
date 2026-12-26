## Wie öffne ich einen CAMT.053-Kontoauszug in Excel?

Wählen Sie die **CAMT.053-XML-Datei** Ihrer Bank oder laden Sie den Beispielauszug. Prüfen Sie in der Vorschau Konto, Datum und Beträge. Laden Sie die CSV-Datei herunter und importieren Sie sie in Excel mit UTF-8 und Komma als Trennzeichen. Wählen Sie für Kontonummern und Referenzen das Format **Text**, damit führende Nullen erhalten bleiben. Für Beträge mit Dezimalpunkt eignet sich beim Import beispielsweise das Gebietsschema Englisch (USA).

## Welche Buchungen stehen in der CSV-Datei?

Jeder Buchungseintrag (`Ntry`) erhält eine Zeile. Eine Gutschrift über 1250,00 EUR erscheint als **1250.00**, eine Belastung über 48,75 EUR als **-48.75**. Die Währung steht in einer eigenen Spalte. Filtern Sie vor dem Summieren nach Konto, Währung und Buchungsstatus. Anfangs- und Endsalden zählen nicht als Buchungen.

Eine Sammelbuchung kann mehrere Einzelzahlungen enthalten. Der Gesamtbetrag erscheint nur einmal. Die verfügbaren Namen und Verwendungszwecke stehen zusammen in derselben Zeile. Der Buchungstag gibt an, wann die Bank den Umsatz erfasst hat. Die Wertstellung ist für die Zinsberechnung maßgeblich.

## Welche Dateien eignen sich?

Verwenden Sie einen unkomprimierten ISO-20022-Kontoauszug in UTF-8 mit der Nachricht `BkToCstmrStmt`. CAMT.052-Berichte, CAMT.054-Benachrichtigungen und Zahlungsaufträge sind andere Nachrichtentypen. Die CSV-Datei fasst die wichtigsten Felder zusammen. Bewahren Sie die XML-Datei für den Kontenabgleich und bankspezifische Angaben auf.

Für weitere Bankformate gibt es [OFX in Excel](../ofx-to-excel/) und [QIF in CSV](../qif-to-csv-converter/).
