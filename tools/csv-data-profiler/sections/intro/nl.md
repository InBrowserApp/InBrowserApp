## Een CSV controleren vóór import

Plak cellen uit een spreadsheet of open een CSV- of TSV-bestand in UTF-8. Bevestig het scheidingsteken en schakel de koprij uit als de eerste rij gegevens bevat. Het profiel omvat alle geaccepteerde gegevensrijen, tot 256 KiB, 100 kolommen en 50.000 cellen inclusief koppen. Lege regels worden overgeslagen. Een rij met scheidingstekens maar zonder waarden telt wel mee.

## Verschillende waarden en waarden die eenmaal voorkomen

Een kolom bevat `A7`, `B8`, `A7` en één lege cel. Het aantal lege cellen is **1 van 4 (25%)**. Er zijn **2 verschillende waarden**, omdat A7 eenmaal meetelt in dat totaal. Slechts **1 waarde komt eenmaal voor**: B8. Klap de kolom uit voor de vijf meest voorkomende niet-lege waarden; bij gelijke aantallen geldt de volgorde van eerste voorkomen.

Waarden worden als exacte tekst vergeleken. `01` en `1` verschillen, net als hoofdletters en kleine letters. Spaties blijven behouden, dus een cel met alleen spaties is niet leeg. Ook `NULL` en `N/A` tellen als tekst.

## Kan deze kolom een sleutel zijn?

Controleer vóór het [samenvoegen van CSV-bestanden](/nl/tools/join-csv-files/) of het aantal verschillende waarden gelijk is aan het aantal gegevensrijen. Dan heeft elke rij een andere niet-lege waarde in die kolom. Herhaalde ID’s kunnen geldig zijn in een bestelgeschiedenis. Bekijk ze in de [CSV-editor](/nl/tools/csv-editor/) voordat je [duplicaten verwijdert](/nl/tools/csv-duplicate-remover/).

Kopieer of download het overzicht om aantallen zonder voorbeeldwaarden te delen. Het rapport bevat kolomnamen; controleer die op gevoelige informatie voordat je het deelt.
