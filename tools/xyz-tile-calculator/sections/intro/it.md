## Trovare una tile XYZ da latitudine e longitudine

Inserisci coordinate decimali nell’ordine latitudine, longitudine e scegli il livello di zoom. Per controllare una voce della cache offline, passa alla scheda tile XYZ e incolla un percorso come `18/232798/103246.png`. Il calcolatore usa Web Mercator e non richiede immagini della mappa.

Per esempio, `35.6590699, 139.7006793` a Tokyo con zoom 18 corrisponde a `18/232798/103246`. Il percorso TMS della stessa area è `18/232798/158897`. Usa il [visualizzatore MBTiles](/it/tools/mbtiles-viewer/) o il [visualizzatore PMTiles](/it/tools/pmtiles-viewer/) per esaminare un archivio.

## Perché le righe XYZ e TMS sono diverse?

Allo zoom `z` il mondo ha `2^z` colonne e altrettante righe. Le colonne crescono verso est. Le righe XYZ partono dal bordo nord e crescono verso sud. La griglia TMS globale Web Mercator conta da sud, quindi `TMS y = 2^z − 1 − XYZ y`.

Una quadkey codifica il percorso tra quattro quadranti per livello. La sua lunghezza è uguale allo zoom. Conserva gli zeri iniziali. A zoom zero l’unica tile è `0/0/0` e la quadkey è vuota.

## Come leggere i limiti

Il centro è il punto medio nello spazio proiettato convertito in latitudine e longitudine. Il riquadro indica gradi WGS84 nell’ordine ovest, sud, est, nord. Per i metri proiettati usa il [trasformatore di coordinate](/it/tools/epsg-coordinate-transformer/).

Su un bordo interno viene scelta la tile a est o a sud. La longitudine −180° usa la prima colonna e +180° l’ultima. Le latitudini oltre circa ±85,051129° sono limitate al quadrato Web Mercator. Consulta le [formule delle tile OpenStreetMap](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames).
