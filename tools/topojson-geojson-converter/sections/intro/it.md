## Convertire TopoJSON in GeoJSON

Apri un file `.topojson` o `.json`. Esporta tutti gli oggetti con nome in una singola raccolta GeoJSON (`FeatureCollection`) oppure scegli un oggetto da scaricare separatamente. Il convertitore ricostruisce le coordinate degli elementi dagli archi condivisi e applica la trasformazione salvata nel file TopoJSON.

## Convertire GeoJSON in TopoJSON

Apri una raccolta di elementi GeoJSON (`FeatureCollection`), un elemento (`Feature`) o una geometria autonoma. Il convertitore crea una topologia TopoJSON con un oggetto con nome e riutilizza gli archi lungo i confini condivisi. Le coordinate mantengono la precisione del file di origine. Le proprietà e gli ID degli elementi restano associati alla geometria. I tracciati con valori di coordinata aggiuntivi, come la quota, condividono gli archi quando coincidono per intero, compresi quei valori.

## Quando usare ciascun formato

TopoJSON rappresenta le forme adiacenti con archi condivisi. È utile per le mappe di regioni adiacenti con confini comuni. In GeoJSON ogni elemento ha coordinate proprie, utilizzabili negli editor cartografici, nei programmi GIS e nelle mappe web. Prova l’esempio per vedere quartieri adiacenti e un oggetto separato dedicato alle stazioni.

## Visualizzare e scaricare il risultato

La mappa mostra un’anteprima degli elementi con coordinate geografiche. Il file scaricato contiene tutta la selezione, compresi gli elementi oltre quelli mostrati nell’anteprima. La conversione usa le coordinate del file e si svolge direttamente nel browser.
