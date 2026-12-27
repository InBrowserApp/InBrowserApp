## Quanto distano i gruppi?

Il d di Cohen esprime la differenza tra due medie in deviazioni standard. Usalo per confrontare gruppi indipendenti misurati sulla stessa scala, ad esempio due classi allo stesso esame. Inserisci numerosità, media e deviazione standard campionaria di ciascun gruppo. Se uno studio riporta invece l’errore standard della media, moltiplicalo per la radice quadrata della numerosità per ricavare la deviazione standard di un campione casuale semplice.

Supponiamo che 20 studenti del gruppo A ottengano in media 85 punti e 20 del gruppo B 80 punti. Entrambe le deviazioni standard campionarie sono 10 punti. La differenza di cinque punti dà `d = (85 − 80) / 10 = 0.5` e il g di Hedges è circa 0,4901. Scambia i gruppi per invertire entrambi i segni senza cambiare l’entità dell’effetto. Un effetto positivo non è necessariamente desiderabile se punteggi più bassi sono migliori.

## Come si calcolano il d di Cohen e il g di Hedges

La deviazione standard combinata è la radice quadrata della media ponderata delle varianze campionarie. Il peso di ciascun gruppo è la sua numerosità meno uno. Il calcolatore divide la media di A meno quella di B per questa deviazione standard. Se entrambi i gruppi hanno variabilità nulla, non esiste una scala per la divisione.

Il d di Cohen tende a sovrastimare l’entità dell’effetto nella popolazione con campioni piccoli. Il g di Hedges moltiplica d per il fattore di correzione `J(ν) = Γ(ν/2) / (√(ν/2) × Γ((ν−1)/2))`, dove Γ è la funzione gamma e `ν = nA + nB − 2`. Al crescere dei campioni, le due stime convergono.

## Scegliere il confronto giusto

Una scala combinata è più facile da interpretare quando le popolazioni hanno variabilità simile. Valuta l’effetto rispetto alle differenze rilevanti nel tuo campo. La sola dimensione dell’effetto non dimostra la significatività statistica. Usa il [test t di Welch](../two-sample-t-test-calculator/) per un intervallo di confidenza e un test della differenza tra le medie.

Per le osservazioni grezze, calcola prima la [deviazione standard campionaria](../standard-deviation-percentile-calculator/) di ciascun gruppo. Per i punteggi prima e dopo delle stesse persone, usa un [test t per campioni appaiati](../paired-t-test-calculator/) per valutare i cambiamenti.
