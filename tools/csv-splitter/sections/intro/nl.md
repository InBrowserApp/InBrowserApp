## Zo splits je een CSV-bestand op aantal rijen

Splits je CSV-bestand als je importprogramma een limiet heeft voor het aantal rijen per bestand. Kies een CSV-bestand of sleep het naar de tool, voer de limiet in bij **Gegevensrijen per bestand** en klik op **CSV splitsen**. Download het ZIP-bestand en pak het uit. Importeer daarna de genummerde CSV-bestanden op volgorde.

## Voorbeeld met 2.500 gegevensrijen

Stel de limiet in op 1.000 om `orders.csv` te splitsen in `orders-part-1.csv`, `orders-part-2.csv` en `orders-part-3.csv`. De delen bevatten 1.000, 1.000 en 500 gegevensrijen. Elk deel bevat ook de oorspronkelijke koprij, zodat je de bestanden afzonderlijk kunt importeren. Telt je importprogramma de koprij mee? Trek dan één rij van de limiet af voordat je het bestand splitst.

## Koprijen, meerregelige cellen en bestandsformaten

Het eerste CSV-record is de koprij. De CSV-lezer houdt rekening met lege regels en met regeleinden in velden tussen aanhalingstekens. Een bezorgadres of notitie van meerdere regels in zo’n veld blijft in dezelfde gegevensrij. Waarden zoals `00123` blijven ongewijzigd als tekst, ook als een spreadsheetprogramma ze later als getallen weergeeft.

Het oorspronkelijke scheidingsteken en de tekencodering blijven behouden voor UTF-8-bestanden en voor UTF-16-bestanden met een byte-order mark (BOM). Je browser verwerkt de CSV en maakt het ZIP-bestand. Gebruik de [CSV-editor](../csv-editor/) om kolomkoppen of de inhoud te controleren voordat je het bestand splitst. Gebruik [CSV-bestanden koppelen op kolom](../join-csv-files/) om tabellen te combineren op basis van overeenkomende waarden in een kolom.
