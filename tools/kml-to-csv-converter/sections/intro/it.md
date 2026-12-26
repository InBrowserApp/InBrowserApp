## Come convertire le coordinate di Google Earth in CSV

Apri un file KML o KMZ e controlla le prime righe. Ogni coordinata occupa una riga. Se il file contiene più tipi, scegli Punto per esportare solo i segnaposto o Percorso per elencare i vertici di un itinerario. Scarica il CSV e aprilo in Excel o in un altro foglio di calcolo. Per un controllo visivo, usa il [visualizzatore KML e KMZ](../kml-viewer/).

KML indica prima la longitudine. Per esempio, `-122.4,37.8,12` diventa latitudine `37.8`, longitudine `-122.4` e altitudine `12` metri. Se manca, l’altitudine rimane vuota. Il valore viene copiato come registrato, senza adattarlo al terreno o alla modalità di altitudine.

## Perché un segnaposto appare più volte?

Un percorso con dieci vertici produce dieci righe. Il CSV conserva nome e percorso della cartella per ogni coordinata. Le colonne `placemark`, `part` e `vertex` iniziano da 1 per permettere di ricostruire l’ordine originale anche quando i nomi si ripetono. Per un poligono l’anello 0 indica il contorno esterno e gli anelli 1, 2 e successivi i fori. La coordinata di chiusura viene conservata se presente. Gli orari delle tracce sono associati alle coordinate in base alla posizione.

Il CSV UTF-8 usa virgole e nomi di colonna inglesi stabili. Il testo che potrebbe avviare una formula di un foglio di calcolo riceve un apostrofo iniziale. Le coordinate negative restano numeriche. Per visualizzare di nuovo le righe, apri il CSV nella [mappa delle coordinate](../csv-excel-coordinate-map/).

## Quali dati sono inclusi?

La conversione avviene nel browser. Per KMZ, il convertitore legge il documento KML principale, preferendo `doc.kml` nella radice dell’archivio. Non segue i collegamenti di rete. Stili, immagini, descrizioni e attributi personalizzati sono omessi. Per conservare le geometrie come elementi della mappa, prova [KML in GeoJSON](../kml-geojson-converter/).

Il documento KML principale può raggiungere 8 MiB e contenere fino a 100.000 coordinate. Nomi, percorsi delle cartelle e orari ripetuti sono limitati a 8 milioni di caratteri complessivi. Per mappe più grandi, esporta singole cartelle da Google Earth.
