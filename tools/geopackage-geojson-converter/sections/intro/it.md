## Convertire GeoPackage in GeoJSON

Apri un file `.gpkg` e scegli un layer vettoriale o una tabella degli attributi. Lo strumento mostra gli elementi spaziali sulla mappa e prepara i dati selezionati come raccolta di elementi GeoJSON (`FeatureCollection`). Trasforma le coordinate supportate in longitudine e latitudine WGS 84. Le tabelle degli attributi vengono esportate come elementi con geometria `null`.

## Convertire GeoJSON in GeoPackage

Apri un file `.geojson` o `.json` in WGS 84. Puoi usare una raccolta di elementi (`FeatureCollection`), un singolo elemento (`Feature`) o una geometria autonoma. Lo strumento crea un GeoPackage con un layer vettoriale, pronto da aprire in un GIS desktop. Il file include geometrie, proprietà e una definizione del sistema di riferimento WGS 84.

## Come vengono salvate coordinate e proprietà

La conversione conserva la quota quando la geometria include una coordinata Z. Nell’esportazione GeoJSON le coordinate sono espresse come longitudine, latitudine e, quando disponibile, quota. Gli oggetti e gli array nelle proprietà GeoJSON vengono salvati in GeoPackage come testo JSON. Se un campo GeoPackage contiene dati binari, GeoJSON li salva come testo Base64. I nomi delle proprietà riservati o in conflitto vengono adattati alle colonne del GeoPackage. Gli ID originali degli elementi GeoJSON vengono conservati in una colonna separata. L’anteprima può mostrare un campione di un layer molto grande. Il file scaricato include tutto il layer selezionato.

## Convertire i file senza caricarli online

La conversione in entrambe le direzioni avviene nel browser. Prova l’esempio per esplorare un GeoPackage con più layer oppure apri un tuo file e scarica il risultato.
