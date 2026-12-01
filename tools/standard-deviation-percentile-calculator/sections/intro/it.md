## Come calcolare deviazione standard e percentili

Incolla un elenco di osservazioni in **Insieme di dati**. Se copi una colonna da un foglio di calcolo, usa un valore per riga per conservare i separatori delle migliaia. Se i numeri non contengono separatori delle migliaia, separali con spazi o punti e virgola. Mantieni il segno meno per i valori negativi. Scegli **Campione** o **Popolazione** e inserisci un percentile compreso tra 0 e 100.

Per esempio, inserisci i cinque valori `2`, `4`, `6`, `8` e `10`. Media e mediana valgono entrambe `6`. La varianza campionaria è `10` e la deviazione standard campionaria è circa `3,1623`. Se selezioni **Popolazione**, la varianza è `8` e la deviazione standard è circa `2,8284`. Il 90º percentile è `9,2` in entrambi i casi.

## Deviazione standard del campione e della popolazione

La deviazione standard misura la dispersione intorno alla media nelle stesse unità dei dati originali. La varianza è il quadrato della deviazione standard. Per ottenere la varianza della popolazione, dividi la somma dei quadrati degli scarti dalla media per il numero di valori, `n`. Per stimare la varianza della popolazione a partire da un campione, dividi per `n − 1`. La deviazione standard è la radice quadrata della varianza. Con una sola osservazione, la deviazione standard della popolazione è zero. Per il campione servono almeno due osservazioni.

## Come si calcola il percentile

Il calcolatore ordina i valori e trova la posizione `(n − 1) × p/100` contando da zero, dove `p` è il percentile richiesto. Se la posizione è compresa tra due valori, usa l’interpolazione lineare. Nell’esempio il 90º percentile si trova in posizione `3,6`, al 60% della distanza tra `8` e `10`. Il risultato è `9,2`. Il minimo, la mediana e il massimo corrispondono ai percentili 0, 50 e 100. Altri metodi possono dare risultati diversi, soprattutto quando i dati sono pochi.
