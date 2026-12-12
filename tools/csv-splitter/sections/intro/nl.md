## Een CSV-bestand splitsen op grootte of aantal rijen

Kies **Bestandsgrootte** als een uploadformulier de grootte van elke CSV beperkt. Kies **Aantal rijen** als het importprogramma het aantal records beperkt. Kies **CSV splitsen**, download de ZIP en pak de genummerde bestanden uit voordat je ze op volgorde importeert.

## Een CSV splitsen in bestanden van maximaal 5 MB

Stel **Maximale grootte per CSV** in op `5` en kies **MB**. Elk uitgepakt bestand kan maximaal 5.000.000 bytes bevatten. Kies **KB** en voer `500` in voor een limiet van 500 KB. Eén KB is 1.000 bytes. De limiet geldt per CSV vóór compressie, dus de ZIP zelf kan groter of kleiner zijn.

Elk deel bevat de koprij. De splitter telt de werkelijk gecodeerde bytes, inclusief aanhalingstekens, regeleinden, een eventuele bytevolgordemarkering en een eventuele scheidingstekeninstructie. Als het volgende record de limiet zou overschrijden, begint een nieuw bestand. Een lange notitie kan ervoor zorgen dat een deel minder rijen bevat dan een ander. Passen een record en de koprij niet in een leeg deel, dan vermeldt de melding de gegevensrij en het benodigde aantal bytes. Verhoog de limiet of bewerk de rij voordat je opnieuw probeert.

## Voorbeeld met 2.500 gegevensrijen

Stel de limiet in op 1.000 om `orders.csv` te splitsen in `orders-part-1.csv`, `orders-part-2.csv` en `orders-part-3.csv`. De delen bevatten 1.000, 1.000 en 500 gegevensrijen. Elk deel bevat ook de oorspronkelijke koprij, zodat je de bestanden afzonderlijk kunt importeren. Telt je importprogramma de koprij mee? Trek dan één rij van de limiet af voordat je het bestand splitst.

## Koprijen, meerregelige cellen en bestandsformaten

Het eerste CSV-record is de koprij. De CSV-lezer houdt rekening met lege regels en met regeleinden in velden tussen aanhalingstekens. Een bezorgadres of notitie van meerdere regels in zo’n veld blijft in dezelfde gegevensrij. Waarden zoals `00123` blijven ongewijzigd als tekst, ook als een spreadsheetprogramma ze later als getallen weergeeft.

Het oorspronkelijke scheidingsteken en de tekencodering blijven behouden voor UTF-8-bestanden en voor UTF-16-bestanden met een byte-order mark (BOM). Je browser verwerkt de CSV en maakt het ZIP-bestand. Gebruik de [CSV-editor](../csv-editor/) om kolomkoppen te controleren of een lang record te bewerken. Gebruik [CSV-bestanden samenvoegen](../merge-csv-files/) om de delen weer samen te voegen en houd de bestanden in numerieke volgorde.
