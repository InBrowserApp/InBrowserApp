## Come decodificare un percorso

Scegli **Decodifica** e incolla la polilinea codificata grezza di una risposta di routing. Copia le coordinate ottenute o controlla la forma sulla mappa offline. Ogni riga inizia con la latitudine, seguita dalla longitudine. GeoJSON usa l’ordine inverso. Se hai già un percorso GeoJSON, aprilo nel [visualizzatore GeoJSON](../geojson-viewer/).

Per esempio, l’[esempio di Google Maps](https://developers.google.com/maps/documentation/utilities/polylinealgorithm?hl=it) con cinque cifre decimali produce tre punti:

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

Per l’operazione inversa, scegli **Codifica** e inserisci una coppia per riga. Separa i valori con una virgola oppure usa un punto e virgola con le virgole decimali, come in `38,5; -120,2`. Le righe vuote vengono ignorate. L’ordine dei punti conta.

## Quale precisione scegliere?

Usa **5** per il formato standard di polilinea codificata di Google e **6** per `polyline6` di servizi come OSRM. La stringa non memorizza questa impostazione. Una precisione errata può produrre coordinate valide dieci volte troppo piccole o troppo grandi. Controlla un punto noto prima di usare il risultato.

La codifica arrotonda le coordinate alla precisione scelta e memorizza le variazioni tra i punti. La decodifica non può recuperare le cifre perse con l’arrotondamento. La mappa collega i punti senza cercare strade né inviare coordinate a un server cartografico.

## Perché una polilinea non viene decodificata?

In una stringa JSON una barra inversa appare come `\\`. Analizza prima il JSON e incolla il valore effettivo con una sola barra inversa per ogni coppia di escape. Non includere virgolette né un valore codificato per URL. Lo strumento gestisce polilinee bidimensionali in formato Google, non HERE Flexible Polyline.

Per una traccia GPX, aggiungi le intestazioni di latitudine e longitudine e usa il [convertitore da CSV a GPX](../csv-to-gpx-converter/).
