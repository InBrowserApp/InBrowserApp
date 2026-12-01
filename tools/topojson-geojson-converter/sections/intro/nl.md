## TopoJSON omzetten naar GeoJSON

Open een `.topojson`- of `.json`-bestand. Exporteer alle benoemde objecten als één GeoJSON-FeatureCollection of selecteer één object om het apart te downloaden. De converter zet gedeelde lijnen (arcs) om naar coördinaten per object en past de transformatie toe die in het TopoJSON-bestand is opgeslagen.

## GeoJSON omzetten naar TopoJSON

Open een GeoJSON-FeatureCollection, één Feature of een losse geometrie. De converter bouwt een TopoJSON-topologie met één benoemd object en hergebruikt lijnen langs gedeelde grenzen. De coördinaten behouden de precisie van de bron. Eigenschappen en object-ID’s blijven aan hun geometrie gekoppeld. Paden met extra coördinaatwaarden, zoals hoogte, gebruiken dezelfde lijnen wanneer hun volledige verloop overeenkomt.

## Wanneer kies je welk formaat?

TopoJSON groepeert verbonden geometrieën via gedeelde lijnen. Dat is handig voor kaarten met aangrenzende gebieden en gedeelde grenzen. GeoJSON geeft elk object eigen coördinaten en is bruikbaar in kaarteditors, GIS-programma’s en webkaarten. Probeer het voorbeeld met aangrenzende wijken en een apart object voor stations.

## Het resultaat bekijken en downloaden

De kaart toont een voorvertoning van objecten met geografische coördinaten. De download bevat de hele selectie, ook objecten buiten de voorvertoning. De conversie gebruikt de coördinaten uit je bestand en gebeurt lokaal in je browser.
