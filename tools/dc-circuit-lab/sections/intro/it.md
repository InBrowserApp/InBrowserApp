## Calcola corrente, caduta di tensione e potenza in un circuito in corrente continua

Scegli **In serie**, **In parallelo** o **Serie-parallelo**. Imposta la tensione della sorgente e i valori di `R1`, `R2` e `R3`. Per ogni resistore puoi scegliere l’unità `Ω`, `kΩ` o `MΩ`. Lo schema e le misure si aggiornano a ogni modifica. I valori restano gli stessi quando cambi il collegamento, così puoi confrontare circuiti diversi con gli stessi componenti.

I risultati indicano la resistenza equivalente vista dalla sorgente, la corrente totale e la potenza totale dissipata dai resistori. La tabella mostra caduta di tensione, corrente e potenza di ciascun resistore. Il circuito usa un generatore ideale di tensione continua e resistori di valore fisso.

## Prova un circuito serie-parallelo

L’esempio iniziale collega `R1 = 100 Ω` in serie con la coppia in parallelo formata da `R2 = 200 Ω` e `R3 = 300 Ω`. La coppia in parallelo ha una resistenza equivalente di `120 Ω`, per una resistenza totale di `220 Ω`. Con una sorgente da `9 V`, la corrente totale è di circa `40.91 mA`. Ai capi di `R1` cadono circa `4.09 V`, così la tensione ai capi di entrambi i rami in parallelo è di `4.91 V`. Passa a **In serie** lasciando gli stessi componenti. La resistenza totale sale a `600 Ω` e la corrente scende a `15 mA`.

## Che effetto ha il collegamento sui risultati?

- **In serie**, le resistenze si sommano e la stessa corrente scorre in ogni resistore. Più grande è la resistenza, maggiore è la caduta di tensione.
- **In parallelo**, tutti i resistori hanno la stessa tensione ai capi. La somma delle correnti nei rami dà la corrente totale. La resistenza equivalente è il reciproco della somma dei reciproci delle resistenze.
- In un circuito **serie-parallelo**, trova prima la resistenza equivalente della coppia in parallelo e poi aggiungi la resistenza del resistore in serie.

Usa la legge di Ohm, `V = I × R`, per verificare la tensione e la corrente di ciascun componente. La potenza è `P = V × I`. Una tensione negativa della sorgente inverte i segni di corrente e caduta di tensione rispetto ai riferimenti nello schema. La potenza dissipata dai resistori resta positiva.
