## Confrontare la media di un campione con un valore obiettivo

Un test t a un campione verifica se la media di una popolazione differisce da un valore specificato quando la deviazione standard della popolazione è sconosciuta. Incolla le osservazioni oppure inserisci dimensione, media e deviazione standard del campione. Usa la deviazione standard calcolata con `n − 1` al denominatore della varianza. Tutti i calcoli avvengono nel browser.

Un gruppo di consegna vuole verificare un obiettivo di 30 minuti. Otto tempi di consegna in minuti sono `29 30 31 32 32 33 34 35`. La media è 32 e la deviazione standard campionaria è 2. La differenza è di **2 minuti**. Con 7 gradi di libertà, la statistica t è circa 2,828 e il valore p bilaterale circa 0,0255. L’intervallo di confidenza bilaterale al 95% per la media della popolazione va circa da 30,33 a 33,67 minuti.

## Una o due code?

Scegli l’alternativa prima di esaminare i dati. Usa il test a due code se conta una differenza in entrambe le direzioni. Se la domanda iniziale è se la media supera 30 minuti, il valore p della coda superiore è circa 0,0127. Per una media inferiore a 30 è circa 0,9873. Cambiare alternativa modifica il valore p. L’intervallo mostrato è sempre bilaterale.

L’errore standard è `s / √n`. Dividi la media campionaria meno il valore obiettivo per questo errore standard per ottenere t. Sotto l’ipotesi nulla e le assunzioni del test, il valore p misura la frequenza di una statistica almeno altrettanto estrema nella direzione scelta. Un valore p elevato non dimostra l’uguaglianza.

## Quando usare un altro test

Le osservazioni devono essere indipendenti. Con campioni piccoli, controlla asimmetria marcata e valori anomali e usa il test solo se la popolazione è approssimativamente normale. Per due gruppi indipendenti usa il [test t di Welch](../two-sample-t-test-calculator/). Per due misurazioni sulle stesse unità usa il [test t appaiato](../paired-t-test-calculator/). Per stimare una media senza testare un valore obiettivo usa il [calcolatore dell’intervallo di confidenza](../confidence-interval-calculator/).
