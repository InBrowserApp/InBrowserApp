## Come aprire un file PMTiles

Scegli o trascina un file locale `.pmtiles` per aprire la mappa. Il visualizzatore mostra la mappa vicino al centro salvato nell’archivio o la inquadra in base alla sua estensione. Sposta la mappa e usa lo zoom per esplorare i tile. Seleziona **Inquadra l’area di copertura** per tornare alla zona nel file oppure prova l’esempio per vedere quali layer e attributi puoi esaminare.

## Cosa puoi vedere nell’anteprima

PMTiles v3 raccoglie i tile di una mappa in un unico file. Puoi visualizzare tile raster in formato PNG, JPEG, WebP e AVIF o esaminare tile vettoriali in formato Mapbox Vector Tiles (MVT) e MapLibre Vector Tiles (MLT). Per i dati vettoriali il visualizzatore applica uno stile semplice. Mostra o nascondi i layer per isolare gli elementi che ti interessano, poi seleziona un elemento per vederne gli attributi.

## Controllare un archivio prima di pubblicarlo

Verifica estensione, formato dei tile e intervallo dei livelli di zoom per controllare che l’area e i livelli di dettaglio siano quelli attesi. L’intervallo di zoom si riferisce all’intero archivio. Alcune zone possono risultare vuote o avere meno livelli se i relativi tile sono stati esclusi durante l’esportazione. L’archivio può contenere dati non compressi o compressi con gzip.

## Leggere i tile su richiesta

Il visualizzatore legge l’indice PMTiles e recupera dal file selezionato i tile che servono man mano che ti sposti sulla mappa. Può mostrarli senza caricare prima l’intero archivio in memoria. Il file rimane nel browser e l’anteprima usa i suoi tile senza scaricare una mappa di base esterna.
