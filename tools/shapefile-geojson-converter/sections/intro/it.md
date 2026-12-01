## Convertire uno Shapefile in GeoJSON

Apri uno Shapefile ZIP oppure seleziona insieme i file associati. Il file `.shp` contiene la geometria, il file `.dbf` gli attributi. Includi il file `.prj` per riproiettare le coordinate in WGS 84. Se il set di dati fornisce un file `.cpg` per la codifica degli attributi testuali, includi anche quello. Senza un file di proiezione, le coordinate che rientrano negli intervalli di longitudine e latitudine vengono interpretate come WGS 84. Se il file contiene più layer, scegline uno, controlla l’anteprima e scarica il relativo GeoJSON.

## Convertire GeoJSON in uno Shapefile ZIP

Apri un GeoJSON con coordinate WGS 84 nell’ordine longitudine, latitudine. Scarica lo ZIP ed estrai tutti i file nella stessa cartella prima di aprire il file `.shp` in un GIS. Ogni layer comprende la geometria, un indice, una tabella degli attributi DBF, un file di proiezione WGS 84 e un file per la codifica UTF-8. Se il GeoJSON contiene più tipi di geometria, punti, linee e poligoni vengono salvati in layer separati. Gli elementi GeoJSON senza geometria vengono ignorati.

## Cosa cambia durante la conversione?

Ogni layer dello Shapefile usa un solo tipo di geometria. DBF limita i nomi dei campi a 10 byte. I nomi più lunghi possono essere abbreviati. I valori complessi degli attributi GeoJSON possono cambiare rappresentazione o essere omessi. L’esportazione Shapefile usa geometrie bidimensionali. Conserva il file di origine se ti servono i nomi dei campi originali, i valori annidati o le quote. La conversione avviene interamente nel browser.
