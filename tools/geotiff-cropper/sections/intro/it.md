## Ritagliare un GeoTIFF per estensione geografica

Apri un GeoTIFF (`.tif` o `.tiff`) e trascina sull’anteprima del raster per tracciare un rettangolo. Se conosci già l’area che ti serve, inserisci le coordinate ovest, sud, est e nord. Controlla l’estensione del risultato e le dimensioni in pixel, poi scarica il GeoTIFF ritagliato. Prova l’esempio per esercitarti con un piccolo raster di elevazione.

## Inserire le coordinate nel sistema del raster

Usa il sistema di riferimento delle coordinate mostrato sopra l’estensione. In un sistema geografico come EPSG:4326, X indica la longitudine e Y la latitudine, in gradi. In un raster proiettato in UTM, X e Y sono le coordinate est e nord, in metri. Lo strumento limita il ritaglio all’estensione del raster e comprende tutti i pixel interi che si sovrappongono al rettangolo. L’estensione del risultato indica i limiti effettivi di quei pixel.

## Conservare i dati raster originali

Il file ritagliato mantiene il sistema di coordinate, la risoluzione spaziale, le bande e il valore NoData di origine. La compressione è senza perdita e puoi aprire il risultato in QGIS o in un altro GIS. Lo strumento funziona con GeoTIFF orientati con il nord in alto e con un sistema di coordinate incorporato. I file vengono elaborati nel browser.
