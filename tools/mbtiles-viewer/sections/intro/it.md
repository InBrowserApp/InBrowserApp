## Come aprire un file MBTiles

Scegli o trascina un file `.mbtiles`. Il visualizzatore apre l’archivio SQLite nel browser e mostra la mappa vicino al centro salvato o inquadra l’area coperta dai tile. Sposta o ingrandisci la mappa per esplorare i tile, oppure usa **Inquadra l’area di copertura** per tornare ai dati. Prova l’esempio per vedere i layer vettoriali prima di aprire il tuo file.

## Immagini raster e tile vettoriali

Gli archivi raster contengono immagini pronte da visualizzare, per esempio tile PNG, JPEG, WebP o AVIF. Gli archivi vettoriali contengono tile in formato Mapbox Vector Tiles (MVT, spesso indicato come PBF). Il visualizzatore applica uno stile semplice per l’anteprima, quindi i colori e le etichette possono differire dalla mappa originale. Mostra o nascondi i layer vettoriali per isolare gli elementi e seleziona una forma per leggerne gli attributi.

## Controllare i livelli di zoom e la copertura

I dettagli dell’archivio indicano il formato dei tile, i livelli di zoom disponibili e l’estensione geografica. Un’area vuota può indicare che l’archivio non contiene tile in quella zona. Inquadra di nuovo l’area di copertura e usa uno dei livelli di zoom disponibili per trovare le zone con i dati. L’estensione e i livelli di zoom si riferiscono all’intero archivio, quindi le singole aree possono avere meno livelli.

## Aprire una mappa senza caricarla online

Il file MBTiles rimane nel browser. Il visualizzatore legge il database SQLite in background. Per i file molto grandi, il limite dipende dalla memoria disponibile nel browser. L’anteprima usa i tile dell’archivio senza scaricare una mappa di base esterna.
