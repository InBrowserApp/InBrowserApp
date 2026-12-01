## GeoPackage omzetten naar GeoJSON

Open een `.gpkg`-bestand en kies een vectorlaag of attribuuttabel. De tool toont ruimtelijke objecten op een kaart en zet de geselecteerde gegevens om naar een GeoJSON-FeatureCollection. Coördinaten uit ondersteunde stelsels worden omgezet naar lengte- en breedtegraden in WGS 84. Attribuuttabellen worden geëxporteerd als objecten met geometriewaarde `null`.

## GeoJSON omzetten naar GeoPackage

Open een `.geojson`- of `.json`-bestand met WGS 84-coördinaten. Je kunt een FeatureCollection, één Feature of een losse geometrie gebruiken. De tool maakt een GeoPackage met één vectorlaag die je in een GIS-programma kunt openen. Het bestand bevat geometrieën, eigenschappen en de definitie van het WGS 84-coördinatenstelsel.

## Hoe coördinaten en eigenschappen worden opgeslagen

Hoogtewaarden blijven behouden als de geometrie een Z-coördinaat heeft. Bij de GeoJSON-export bestaan coördinaten uit lengtegraad, breedtegraad en, indien beschikbaar, hoogte. Objecten en arrays in GeoJSON-eigenschappen worden in het GeoPackage als JSON-tekst opgeslagen. Bevat een GeoPackage-veld binaire gegevens, dan slaat GeoJSON die op als Base64-tekst. Eigenschapsnamen die botsen of gereserveerd zijn, worden aangepast voor de GeoPackage-kolommen. De oorspronkelijke GeoJSON-object-ID’s worden in een aparte kolom bewaard. De kaart kan een deel van een grote laag tonen. De download bevat de volledige geselecteerde laag.

## Bestanden omzetten zonder upload

De conversie werkt in beide richtingen in je browser. Probeer het voorbeeld met meerdere GeoPackage-lagen of open je eigen bestand en download het resultaat.
