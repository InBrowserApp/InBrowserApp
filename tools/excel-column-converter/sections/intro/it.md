## Convertire lettere e numeri di colonna Excel

Inserisci una lettera di colonna come `AA`, un numero come `27` o un riferimento di cella come `$AA$12`. Tutti e tre identificano la stessa colonna. Incolla più voci per convertirle nell’ordine dato. Copia il risultato desiderato per incollare un valore per riga in un foglio di calcolo.

Ad esempio, `Z AA 52 $BC$7` produce le lettere **Z, AA, AZ, BC** e i numeri di colonna **26, 27, 52, 55**. Il convertitore mantiene i duplicati e ignora la riga nel calcolo della colonna. Usa riferimenti singoli senza nomi di fogli o intervalli.

## Perché AA viene dopo Z?

Excel assegna alle lettere da A a Z i valori da 1 a 26. Ogni posizione a sinistra vale 26 volte tanto. Ad esempio, `BC = 2 × 26 + 3 = 55`. Per riconvertire un numero, sottrai uno prima di calcolare il resto modulo 26. Così il resto zero rappresenta A.

I fogli Excel moderni vanno da **A a XFD** (da 1 a 16384) e hanno fino a 1048576 righe. In Excel, `=RIF.COLONNA(BC7)` restituisce 55.

## Numeri di colonna e indici da zero

Excel conta la prima colonna come 1. Molti linguaggi di programmazione contano il primo elemento di un array come 0, quindi BC corrisponde all’indice 54 in una riga che inizia da A. Per una selezione che inizia più avanti, sottrai invece il numero della sua prima colonna.

Usa il [visualizzatore Excel](/tools/xlsx-viewer/) per controllare una cartella di lavoro o l’[editor CSV](/tools/csv-editor/) per esaminare l’ordine dei campi in un file di dati.
