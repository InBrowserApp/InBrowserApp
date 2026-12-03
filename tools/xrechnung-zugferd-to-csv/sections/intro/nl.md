## XRechnung- en ZUGFeRD-facturen naar één CSV converteren

Selecteer of sleep alle factuurbestanden tegelijk. In de voorvertoning staat één rij per factuur die kon worden gelezen. Kies **CSV downloaden** om alle verwerkte facturen op te slaan, ook als je in de voorvertoning alleen de eerste rijen ziet. Open het CSV-bestand in UTF-8 in Excel, LibreOffice Calc of Google Spreadsheets. Als Excel alles in één kolom zet, importeer je het bestand als UTF-8 met een komma als scheidingsteken. Importeer de kolom met factuurnummers als tekst om voorloopnullen te behouden.

## Welke bestanden kun je gebruiken?

XRechnung gebruikt XML in UBL- of CII-formaat. Gebruik voor ZUGFeRD 2.x en Factur-X een pdf met de factuur-XML als bijlage, of het uitgepakte XML-bestand. Heb je een gewone of gescande pdf, vraag de afzender dan om de gestructureerde factuur. Bij overgeslagen bestanden zie je de bestandsnaam en de reden. Facturen die wel konden worden gelezen, kun je gewoon downloaden.

## Bedragen en creditnota’s in de export bekijken

In het CSV-bestand staan de naam van het bronbestand, het factuurnummer, de factuurdatum, de leverancier, het documenttype, de valuta, het totaal excl. btw, de btw, het totaal incl. btw en het openstaande bedrag. Elk bedrag komt uit het bijbehorende factuurveld. Ontbrekende bedragen blijven leeg. Het openstaande bedrag kan door vooruitbetalingen of afronding afwijken van het totaal incl. btw. De export behoudt de valuta en de tekens van de vermelde bedragen, ook bij creditnota’s. Filter op valuta voordat je bedragen optelt en gebruik het documenttype om creditnota’s af te stemmen met je boekhouding.

De bestanden worden in je browser verwerkt. Bewaar de oorspronkelijke facturen voor je administratie. Gebruik de [E-factuurviewer](/nl/tools/e-invoice-viewer/) om de regels en betalingsgegevens van een afzonderlijke factuur te bekijken.
