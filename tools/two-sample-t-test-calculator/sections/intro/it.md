## Quando usare un test t per due campioni

Usa il test t di Welch per confrontare le medie di due gruppi indipendenti, anche se dimensioni o varianze differiscono. Per esempio, confronta i punteggi di due gruppi di studenti. Se gli stessi studenti hanno svolto entrambi i test, usa invece un test appaiato. Anche le osservazioni all’interno di ogni gruppo devono essere indipendenti. Con piccoli campioni cerca distribuzioni approssimativamente normali senza forti valori anomali.

Inserisci dimensione, media e **deviazione standard campionaria** di ogni gruppo (usando `n − 1`). Se hai i punteggi individuali, calcola questi riepiloghi separatamente con la [calcolatrice della deviazione standard](../standard-deviation-percentile-calculator/). Qui entrambe le deviazioni campionarie devono essere positive.

## Leggere valore p e intervallo di confidenza

Supponi che 30 studenti di A abbiano una media di 85 punti e deviazione standard 10. In B, 25 studenti hanno media 79 e deviazione standard 12. La differenza osservata è **6 punti**. L’intervallo di confidenza al 95% per la differenza delle medie delle popolazioni va da circa −0,07 a 12,07 punti.

L’errore standard è `SE = √(10²/30 + 12²/25)`. Dividendo 6 per questo errore si ottiene `t ≈ 1,99`. La formula di Welch dà circa 46,83 gradi di libertà. Se le medie delle popolazioni sono uguali e valgono le ipotesi del test, la probabilità di osservare una statistica t almeno così estrema in entrambe le direzioni è circa **5,25%**.

A un livello di significatività del 5%, il risultato non basta a rifiutare l’uguaglianza delle medie. L’intervallo include zero e ammette anche un vantaggio considerevole per A. Il test non stabilisce equivalenza. Per stimare una singola media della popolazione usa la [calcolatrice dell’intervallo di confidenza](../confidence-interval-calculator/).
