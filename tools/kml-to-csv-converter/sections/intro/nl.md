## Google Earth-coördinaten naar CSV converteren

Open een KML- of KMZ-bestand en controleer de eerste rijen. Elke coördinaat krijgt een eigen rij. Bevat het bestand meerdere typen, kies dan Punt om alleen plaatsmarkeringen te exporteren of Pad om de hoekpunten van een route te tonen. Download de CSV en open deze in Excel of een ander spreadsheetprogramma. Gebruik de [KML- en KMZ-viewer](../kml-viewer/) voor een visuele controle.

KML vermeldt de lengtegraad eerst. Zo wordt `-122.4,37.8,12` breedtegraad `37.8`, lengtegraad `-122.4` en hoogte `12` meter. Een ontbrekende hoogte blijft leeg. De waarde wordt overgenomen zoals vastgelegd, zonder aanpassing aan het terrein of de hoogtemodus.

## Waarom verschijnt een plaatsmarkering meerdere keren?

Een pad met tien hoekpunten levert tien rijen op. De CSV bewaart bij elke coördinaat de naam en het mappad. De kolommen `placemark`, `part` en `vertex` beginnen bij 1, zodat je de oorspronkelijke volgorde kunt herstellen, ook als namen worden herhaald. Bij een polygoon is ring 0 de buitenkant en zijn ringen 1, 2 enzovoort de gaten. De afsluitende coördinaat blijft behouden als die aanwezig is. Tracktijden worden op basis van hun positie aan coördinaten gekoppeld.

De UTF-8-CSV gebruikt komma’s en vaste Engelse kolomnamen. Tekst die een spreadsheetformule kan starten krijgt een apostrof vooraan. Negatieve coördinaten blijven numeriek. Open de CSV in de [coördinatenkaart](../csv-excel-coordinate-map/) om de rijen opnieuw op de kaart te zetten.

## Welke gegevens zijn inbegrepen?

De conversie vindt plaats in je browser. Bij KMZ leest de converter het hoofd-KML-document, bij voorkeur `doc.kml` in de hoofdmap van het archief. Netwerklinks worden niet gevolgd. Stijlen, afbeeldingen, beschrijvingen en aangepaste attributen worden weggelaten. Probeer [KML naar GeoJSON](../kml-geojson-converter/) om geometrie als kaartobjecten te behouden.

Het hoofd-KML-document mag maximaal 8 MiB groot zijn en 100.000 coördinaten bevatten. Herhaalde namen, mappaden en tijden zijn samen beperkt tot 8 miljoen tekens. Exporteer voor grotere kaarten afzonderlijke mappen uit Google Earth.
