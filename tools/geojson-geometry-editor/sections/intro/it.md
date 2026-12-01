## Come modificare GeoJSON sulla mappa

Apri un file GeoJSON o JSON e seleziona un elemento. Per spostare un vertice, trascina la maniglia sulla mappa o inserisci longitudine e latitudine. Seleziona una parte o un anello per modificare una geometria multiparte o un foro di un poligono. Inserisci un vertice tra due vertici vicini oppure rimuovine uno se la geometria conserva abbastanza vertici per restare valida. Puoi annullare e ripristinare le modifiche già applicate.

## Come disegnare un punto, una linea o un poligono

Inizia con una mappa vuota oppure aggiungi un elemento al file aperto. Scegli la geometria e fai clic sulla mappa per posizionarne i vertici. Una linea richiede almeno due vertici e un poligono almeno tre. Termina il disegno per salvare la geometria. L’anello del poligono si chiude automaticamente.

## Quali dati conserva l’esportazione GeoJSON

Scegli Scarica GeoJSON per salvare una raccolta di elementi (`FeatureCollection`). Gli ID e le proprietà esistenti restano associati alle rispettive geometrie. Quando sposti un vertice, i valori aggiuntivi delle coordinate, come la quota, vengono conservati. Le coordinate WGS 84 sono nell’ordine longitudine e latitudine. Apri il risultato in un GIS o in un’app di cartografia. Il file, la mappa e le modifiche rimangono nel browser.
