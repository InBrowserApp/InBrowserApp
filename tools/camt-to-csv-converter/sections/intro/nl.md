## Hoe open ik een CAMT.053-rekeningafschrift in Excel?

Kies het **CAMT.053 XML**-afschrift van je bank of probeer het voorbeeld. Controleer rekening, datums en bedragen in de voorvertoning en download de CSV. Importeer die in Excel als UTF-8 met een komma als scheidingsteken. Stel rekening- en referentiekolommen in als **Tekst** om voorloopnullen te behouden. Gebruikt je spreadsheet een decimale komma, kies dan bij het importeren van bedragen een landinstelling die een decimale punt leest.

## Welke transacties staan in de CSV?

Elke bankpost (`Ntry`) wordt één rij. Een bijschrijving van EUR 1250.00 verschijnt als **1250.00** en een afschrijving van EUR 48.75 als **-48.75**. Valuta heeft een eigen kolom. Filter op rekening, valuta en poststatus voordat je bedragen optelt. Begin- en eindsaldo zijn uitgesloten.

Een batchbetaling kan meerdere transactiedetails onder één post bevatten. De converter neemt het banktotaal één keer over en combineert beschikbare namen en betalingsgegevens in dezelfde rij. De boekingsdatum geeft aan wanneer de bank de post boekte. De valutadatum wordt gebruikt voor renteberekening.

## Welke bestanden kan ik gebruiken?

Gebruik een ongecomprimeerd ISO 20022-rekeningafschrift in UTF-8 met een `BkToCstmrStmt`-bericht. CAMT.052-rapporten, CAMT.054-meldingen en betalingsopdrachten zijn andere berichten. De CSV is een samenvatting. Bewaar de XML voor reconciliatie en bankspecifieke details.

Probeer voor andere bankexports [OFX naar Excel](../ofx-to-excel/) of [QIF naar CSV](../qif-to-csv-converter/).
