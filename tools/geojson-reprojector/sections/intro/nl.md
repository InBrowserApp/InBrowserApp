## GeoJSON-bestanden herprojecteren

Open een of meer .geojson- of .json-bestanden. Laat ‘Broncoördinatenstelsel’ leeg om het coördinatenreferentiestelsel uit elk bestand te gebruiken. Voor bestanden zonder stelsel geldt standaard WGS 84. Als je het broncoördinatenstelsel kent, kun je het voor alle bestanden tegelijk opgeven. Voer een doelcoördinatenstelsel in, kies ‘Bestanden herprojecteren’ en download een resultaat of het ZIP-bestand.

## Welke coördinatenstelsels kan ik gebruiken?

Kies een gangbare EPSG-code zoals EPSG:4326 (WGS 84), EPSG:3857 (Web Mercator) of de code voor een WGS 84-UTM-zone. Je kunt ook een ondersteunde PROJ-tekenreeks of WKT-definitie invoeren. De tool transformeert de eerste twee coördinaatwaarden en bewaart eventuele hoogte- en meetwaarden. Bij geografische coördinaten komt de lengtegraad vóór de breedtegraad. Bij geprojecteerde coördinaten komt de oostwaarde vóór de noordwaarde.

## Wanneer kies je WGS 84 als uitvoer?

Gebruik EPSG:4326 voor GeoJSON volgens RFC 7946 met lengte- en breedtegraden. Bij andere doelstelsels bevat het GeoJSON-bestand een CRS-aanduiding voor compatibele GIS-software. De bestanden, coördinatentransformaties en het ZIP-bestand blijven in je browser.
