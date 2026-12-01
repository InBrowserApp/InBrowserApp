## Genera una dimensione fluida in CSS

Inserisci due larghezze del viewport e la dimensione desiderata per ciascuna. Ad esempio, imposta un titolo a `16px` per un viewport da `320px` e a `32px` per uno da `1280px`. Copia l’espressione `clamp()` generata in una proprietà che accetta lunghezze, come `font-size`, `padding` o `gap`.

## Come funziona l’espressione clamp()

CSS accetta un minimo, un valore preferito e un massimo. Il valore preferito combina una parte fissa e una parte in `vw` per interpolare tra i due estremi. Fuori dall’intervallo, la dimensione resta quella dell’estremo più vicino. Per ridurre la dimensione all’aumentare della larghezza del viewport, inserisci una dimensione finale più piccola. Il primo argomento CSS rimane il valore numericamente minore.

## Scegli tra px e rem

Usa `px` per esprimere entrambi i limiti in pixel. Scegli `rem` per rendere i limiti relativi alla dimensione del font dell’elemento radice del sito e inserisci quella usata nel progetto. Con un font alla radice di `16px`, `24px` equivalgono a `1.5rem`. Se cambia la dimensione del font alla radice della pagina, possono cambiare anche i valori effettivi e le larghezze del viewport a cui l’espressione in rem raggiunge i limiti.

## Verifica il risultato a diverse larghezze

Usa il cursore dell’anteprima o inserisci una larghezza per controllare la dimensione calcolata in pixel. Confronta i due estremi e una larghezza intermedia. L’anteprima applica la dimensione del font alla radice che hai scelto. Per il testo, prova l’espressione nella pagina con diverse larghezze e livelli di zoom.
