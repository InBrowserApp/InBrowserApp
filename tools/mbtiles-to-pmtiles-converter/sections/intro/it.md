## Convertire un archivio MBTiles in PMTiles v3

Apri un file `.mbtiles` e scarica l’archivio `.pmtiles` risultante. Prima di scaricarlo, controlla il formato e il numero dei tile, l’intervallo di zoom e la dimensione del file di output. Prova la mappa del porto inclusa come esempio per vedere come funziona la conversione. L’archivio viene elaborato sul tuo dispositivo.

## Conservare i tile della mappa

Il convertitore cambia il modo in cui i tile vengono raggruppati e mantiene il contenuto e la copertura della mappa. Supporta tile vettoriali MVT e tile raster PNG, JPEG, WebP o AVIF. Conserva l’attribuzione, le informazioni sui layer vettoriali e gli altri metadati della mappa. Usa un archivio di al massimo 128 MiB con non più di 100.000 tile in un unico formato e livelli di zoom compresi tra 0 e 26.

## Usare il file PMTiles sul web

PMTiles raccoglie l’indice dei tile e i dati della mappa in un unico file. Strumenti cartografici come MapLibre possono richiedere solo i byte dei tile visibili a un server che supporta le richieste HTTP per intervalli di byte. Apri il risultato nel Visualizzatore PMTiles per controllare l’archivio prima di pubblicarlo.
