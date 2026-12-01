## Convertire i contorni SVG in DXF

Apri o trascina un file vettoriale `.svg`, oppure prova l’esempio della piastra di montaggio. Controlla l’anteprima e le dimensioni dei contorni, scegli millimetri o pollici e seleziona **Scarica DXF**. Il DXF in formato ASCII contiene polilinee modificabili da aprire in un programma CAD per preparare disegni destinati al taglio laser o alla fresatura CNC.

## Come viene mantenuta la scala dell’SVG?

Il convertitore usa le dimensioni della pagina SVG e l’attributo `viewBox` per posizionare la geometria. Le misure in pixel vengono convertite al rapporto di 96 pixel per pollice. Per esempio, un contorno largo 96 pixel viene esportato con una larghezza di 25,4 mm o 1 pollice. Cambiare unità modifica le coordinate e l’unità impostata nel DXF, mantenendo le dimensioni fisiche. Controlla le dimensioni nel tuo programma CAD o di taglio prima di iniziare la lavorazione.

## Quali elementi vengono convertiti?

Tracciati, rettangoli, cerchi, ellissi, linee e poligoni diventano polilinee. Il convertitore applica gli attributi SVG `transform` dei gruppi. I contorni chiusi rimangono tali. Le curve sono approssimate con brevi segmenti rettilinei, così puoi aprire il file nelle applicazioni che lavorano con polilinee. L’anteprima mostra la geometria senza i colori, i riempimenti o lo spessore dei tratti dell’SVG.

Prima di aprire l’SVG, converti il testo e i simboli collegati in tracciati nell’editor vettoriale. Le immagini raster, i contenuti ritagliati o mascherati, gli SVG annidati e le forme posizionate tramite CSS vengono ignorati. Per includere la geometria che usa il CSS, esportala come tracciati dal tuo editor. Usa il [Visualizzatore DXF](../dxf-viewer/) per esaminare il disegno esportato o prova il [Convertitore da DXF a SVG](../dxf-to-svg-converter/) per la conversione inversa.
