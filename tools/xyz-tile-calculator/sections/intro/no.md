## Finn en XYZ-flis fra breddegrad og lengdegrad

Skriv inn desimalkoordinater med breddegrad først og lengdegrad deretter, og velg et zoomnivå. For å kontrollere en oppføring i et frakoblet hurtiglager, bytt til fanen XYZ-flis og lim inn en bane som `18/232798/103246.png`. Kalkulatoren bruker Web Mercator og ber aldri om kartbilder.

For eksempel ligger `35.6590699, 139.7006793` i Tokyo på zoomnivå 18 i `18/232798/103246`. TMS-banen for samme område er `18/232798/158897`. Bruk [MBTiles-visningen](/no/tools/mbtiles-viewer/) eller [PMTiles-visningen](/no/tools/pmtiles-viewer/) for å undersøke et arkiv.

## Hvorfor er XYZ- og TMS-radene forskjellige?

På zoomnivå `z` har verden `2^z` kolonner og like mange rader. Kolonnene øker østover. XYZ-radene starter ved nordkanten og øker sørover. Det globale Web Mercator TMS-rutenettet teller fra sør, så `TMS y = 2^z − 1 − XYZ y`.

En quadkey koder banen gjennom fire kvadranter per nivå. Lengden er lik zoomnivået. Behold innledende nuller. På zoomnivå null er den eneste flisen `0/0/0`, og quadkey er tom.

## Slik leser du grensene

Midtpunktet er midten i projisert rom, konvertert til breddegrad og lengdegrad. Avgrensningsboksen oppgir WGS84-grader i rekkefølgen vest, sør, øst, nord. For projiserte meter bruker du [koordinattransformatoren](/no/tools/epsg-coordinate-transformer/).

På en indre kant velges flisen mot øst eller sør. Lengdegrad −180° bruker den første kolonnen og +180° den siste. Breddegrader utenfor omtrent ±85.051129° avgrenses til Web Mercator-kvadratet. Se [OpenStreetMaps flisformler](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames).
