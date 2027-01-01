## Come calcolare un L-pad per un tweeter

Se a parità di condizioni di misura la sensibilità del tweeter supera quella del woofer di 3 dB, parti da un’attenuazione di 3 dB. Inserisci l’impedenza del singolo altoparlante e l’attenuazione desiderata come valore positivo. Il calcolatore determina le due resistenze che, in un modello puramente resistivo, mantengono l’impedenza d’ingresso uguale a quella dell’altoparlante.

Collega il circuito L-pad all’uscita della sezione passa-alto del [crossover del diffusore](../speaker-crossover-calculator/). I due cerchi a sinistra indicano i morsetti d’ingresso. Collega R1 in serie all’altoparlante e R2 direttamente ai suoi morsetti. Nello schema Z indica l’altoparlante. Il circuito L-pad non sostituisce il filtro passa-alto.

## Esempio con un altoparlante da 8 Ω

Per un’attenuazione di 6 dB servono circa 3,99 Ω in serie e 8,04 Ω in parallelo. Con 10 W in ingresso alla rete, R1 dissipa circa 4,99 W, R2 circa 2,50 W e l’altoparlante riceve circa 2,51 W.

Per verificare i componenti che hai a disposizione, scegli «Verifica le resistenze» e inserisci i valori effettivi. Con R1 da 4 Ω e R2 da 8 Ω, lo stesso altoparlante riceve metà della tensione d’ingresso. L’attenuazione è di circa 6,02 dB e l’impedenza d’ingresso è di 8 Ω.

## Formule e potenze nominali

Per un’attenuazione A in decibel e un altoparlante di impedenza Z, il rapporto tra le tensioni è `k = 10^(−A/20)`. Le resistenze ideali sono `R1 = Z(1 − k)` e `R2 = Zk/(1 − k)`. Per altri valori, il parallelo di R2 e Z costituisce il ramo inferiore di un [partitore di tensione](../voltage-divider-calculator/). Somma R1 all’impedenza equivalente di questo ramo per ottenere l’impedenza d’ingresso.

L’impedenza reale dell’altoparlante varia con la frequenza. Verifica il carico visto dal crossover e dall’amplificatore, misura la risposta e tieni conto delle tolleranze dei componenti. Usa resistori di potenza con raffreddamento adeguato e potenza nominale superiore alla dissipazione calcolata. Segui le indicazioni del produttore sulla riduzione della potenza ammissibile in funzione della temperatura.
