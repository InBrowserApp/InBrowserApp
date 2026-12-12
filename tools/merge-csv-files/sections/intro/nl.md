## CSV-bestanden samenvoegen met één koprij

Kies twee of meer CSV- of TSV-bestanden of zet ze tegelijk neer. De eerste rij van elk bestand bevat de kolomnamen. Het voorbeeld laat zien hoe de gegevens worden uitgelijnd. Verplaats bestanden met de pijlen en kies **Samengevoegde CSV downloaden**. De rijen binnen elk bestand blijven in hun oorspronkelijke volgorde staan, inclusief duplicaten.

## Wat als de kolommen in een andere volgorde staan?

Probeer de maandrapporten. Januari bevat `Order ID,Item,Units` en februari `Item,Order ID,Region`. Het gecombineerde bestand heeft vier kolommen in deze volgorde: `Order ID,Item,Units,Region`. De bestelnummers van februari komen onder `Order ID`, ook al is die kolom verplaatst. De regio van januari en de aantallen van februari blijven leeg.

Kolommen verschijnen in de volgorde waarin ze voor het eerst voorkomen. Spaties rond een kop worden genegeerd, maar `SKU` en `sku` zijn aparte kolommen. Hernoem lege of dubbele koppen vóór het samenvoegen in de [CSV-editor](../csv-editor/). Kies **Bronbestandsnaam in elke rij opnemen** om een rij naar het rapport te herleiden. Er wordt een kolom `source_file` toegevoegd, met een numeriek achtervoegsel als die naam al bestaat.

## Rijen toevoegen of records koppelen op ID?

Voeg rijen toe als elk bestand een nieuwe reeks records van dezelfde soort bevat, zoals bestellingen uit verschillende maanden. Staan bestellingen in het ene bestand en klantgegevens in het andere, gebruik dan [CSV-bestanden koppelen op kolom](../join-csv-files/) om ze op klant-ID te koppelen. Gebruik de [CSV-splitser](../csv-splitter/) om het gecombineerde bestand in kleinere bestanden voor import te verdelen.

## Welke CSV-formaten werken?

Gebruik UTF-8 of UTF-16 met een bytevolgordemarkering. De tool herkent gangbare scheidingstekens, zoals komma's, puntkomma's, tabs en verticale strepen. Als decimale komma’s de herkenning verstoren, zet dan `sep=;` op een aparte regel boven de koprij om een puntkomma als scheidingsteken af te dwingen. Regeleinden tussen aanhalingstekens blijven binnen een cel behouden en lege regels worden overgeslagen. De download is een kommagescheiden UTF-8-bestand met een bytevolgordemarkering. Waarden zoals `00123` behouden hun nullen in de CSV. Importeer die kolom als tekst om de nullen zichtbaar te houden in een spreadsheet.

Het samenvoegen gebeurt in je browser. Celwaarden blijven behouden, inclusief tekst die een spreadsheet als formule kan uitvoeren. Controleer bestanden van onbekende bronnen voordat je het resultaat in een spreadsheet opent.
