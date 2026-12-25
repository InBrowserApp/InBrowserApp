## Calcolare un intervallo di confidenza per una media

Per misure indipendenti con deviazione standard della popolazione ignota, inserisci dimensione del campione, media e deviazione standard **campionaria** (calcolata con `n − 1`). Se hai i valori individuali, usa prima la [calcolatrice della deviazione standard](../standard-deviation-percentile-calculator/).

Supponi che 25 consegne abbiano richiesto in media 40 minuti con deviazione standard campionaria di 5 minuti. L’errore standard è `5 / √25 = 1` minuto. Con confidenza al 95% e 24 gradi di libertà, il valore critico t è circa 2,064. Sommando e sottraendo il margine di errore si ottiene **da 37,94 a 42,06 minuti** per la media della popolazione. Le singole consegne possono richiedere molto più tempo. Per piccoli campioni il metodo t assume una popolazione approssimativamente normale. Forte asimmetria o valori anomali possono distorcere il risultato.

## Stimare una proporzione dai conteggi

Se 60 intervistati su 100 hanno risposto sì, inserisci 100 e 60. La proporzione osservata è 60% e l’intervallo score di Wilson al 95% è circa **da 50,20% a 69,06%**. Usa osservazioni indipendenti con due possibili esiti e una probabilità di successo comune.

I limiti di Wilson restano tra 0% e 100% anche con conteggi piccoli. Con zero successi in 10 prove, il limite superiore al 95% è ancora circa 27,75%. Un semplice intervallo simmetrico basato sulla proporzione osservata avrebbe qui ampiezza zero.

## Cosa significa confidenza al 95%?

Su molti campioni casuali comparabili, circa il 95% degli intervalli così calcolati conterrebbe il vero valore della popolazione secondo le ipotesi del modello. La copertura effettiva può variare, soprattutto per conteggi discreti. La percentuale descrive il procedimento. Non indica quale frazione delle osservazioni cada nell’intervallo.

Aumentare la confidenza amplia l’intervallo a parità di dati. Campioni più grandi generalmente lo restringono, ma non correggono il bias di selezione. Per pianificare un’indagine con un margine di errore desiderato usa la [calcolatrice della dimensione del campione](../survey-sample-size-calculator/).
