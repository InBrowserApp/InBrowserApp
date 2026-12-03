## Controlla un disegno per il taglio laser prima di inviarlo

Apri un SVG o un DXF ASCII per esaminare i contorni vettoriali da tagliare. L’anteprima segnala le estremità libere e i segmenti rettilinei duplicati, mostra larghezza e altezza del disegno e stima la lunghezza totale di taglio. Prova la staffa di esempio per capire come si presentano i marcatori prima di controllare il tuo disegno.

## Interpreta i marcatori e la lunghezza di taglio

- **Estremità libere** segnala i punti terminali che non si raccordano ad altri segmenti. Verifica che i contorni da tagliare, compresi quelli di fori e asole, siano chiusi. Un tracciato di incisione può restare aperto per scelta.
- **Segmenti duplicati** segnala i segmenti rettilinei con gli stessi estremi in qualsiasi verso. Il software di taglio potrebbe fare più passate sullo stesso bordo. Controlla nell’editor le linee che si sovrappongono solo in parte.
- **Lunghezza di taglio stimata** somma i segmenti vettoriali disegnati, compresi i duplicati e i tracciati aperti. Le curve si misurano a partire dalla loro approssimazione. Gli spostamenti della macchina, i tratti d’ingresso e la compensazione della larghezza di taglio dipendono dalle impostazioni di taglio.

Testi, immagini raster, aree con riempimento e altri oggetti non supportati potrebbero essere omessi. Converti il testo in contorni se fa parte della geometria di taglio. Per ottenere un report relativo ai soli tagli, esporta i loro contorni separatamente dai livelli di incisione o di costruzione.

## Verifica la scala del disegno e le dimensioni della lastra

Larghezza e altezza si calcolano a partire dalla geometria. Una cornice o una linea isolata può far risultare le misure maggiori di quelle del pezzo da tagliare. Usa **Confronta con le dimensioni della lastra** se conosci lo spazio disponibile nell’orientamento del disegno.

Lo strumento legge le unità del DXF quando sono dichiarate. Se mancano, seleziona le unità usate nell’editor CAD. Le lunghezze SVG seguono le unità standard del formato, con un’equivalenza di 96 pixel per pollice. Prima di inviare il file, confronta un bordo di lunghezza nota con le misure visualizzate.

[Linee guida di SendCutSend per la preparazione dei file](https://sendcutsend.com/guidelines/)
