## Een Shapefile omzetten naar GeoJSON

Open een Shapefile-ZIP of selecteer de bijbehorende bestanden samen. Het `.shp`-bestand bevat de geometrie en het `.dbf`-bestand de attributen. Voeg het `.prj`-bestand toe zodat de converter de coördinaten naar WGS 84 kan omzetten. Selecteer ook het `.cpg`-bestand als de gegevensset er een bevat voor de tekencodering van de attributen. Zonder projectiebestand worden coördinaten binnen het bereik van lengte- en breedtegraden beschouwd als WGS 84. Bevat de invoer meerdere lagen, kies er dan één, bekijk de geometrie en download de bijbehorende GeoJSON.

## GeoJSON omzetten naar een Shapefile-ZIP

Open GeoJSON met WGS 84-coördinaten in de volgorde lengtegraad, breedtegraad. Download de ZIP en pak de bestanden uit in dezelfde map voordat je het `.shp`-bestand in een GIS opent. Elke laag bevat geometrie, een index, een DBF-attributentabel, een WGS 84-projectiebestand en een bestand voor UTF-8-codering. Als de invoer verschillende typen geometrie bevat, worden punten, lijnen en polygonen in aparte lagen opgeslagen. GeoJSON-objecten zonder geometrie worden overgeslagen.

## Wat verandert er bij de conversie?

Elke Shapefile-laag gebruikt één type geometrie. In DBF mogen veldnamen maximaal 10 bytes lang zijn. Lange namen kunnen worden ingekort. Complexe waarden van GeoJSON-attributen kunnen anders worden opgeslagen of worden weggelaten. De Shapefile-export gebruikt tweedimensionale geometrie. Bewaar het bronbestand als je de oorspronkelijke veldnamen, geneste waarden of hoogtegegevens nodig hebt. De volledige conversie vindt plaats in je browser.
