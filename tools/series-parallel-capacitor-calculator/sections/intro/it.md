## Come calcolare la capacità equivalente

Inserisci il valore indicato su ogni condensatore e scegli la sua unità. Aggiungi una riga per ogni componente aggiuntivo. I due risultati si aggiornano insieme, così puoi confrontare i due collegamenti con gli stessi componenti. Se un condensatore ceramico riporta `104`, il [calcolatore dei codici dei condensatori](../capacitor-code-calculator/) lo interpreta come 100 nF.

Per esempio, 100 nF e 0,1 µF sono equivalenti perché 1 µF corrisponde a 1000 nF. Collegando questi due condensatori in serie si ottengono **50 nF**, mentre in parallelo si ottengono **200 nF**. Questo aiuta a scegliere i componenti per un [circuito di temporizzazione RC](../rc-time-constant-calculator/).

## Quale formula si applica?

Per il calcolo manuale usa la stessa unità per tutti i valori.

- **In serie**, i condensatori formano un unico percorso senza diramazioni tra loro. Somma i reciproci e calcola il reciproco della somma. Per due condensatori, `C = C1 × C2 / (C1 + C2)`. Il risultato è inferiore alla capacità più piccola.
- **In parallelo**, ogni condensatore è collegato agli stessi due nodi. Le capacità si sommano direttamente, quindi `C = C1 + C2 + …`. Il risultato è maggiore della capacità più grande.

In un circuito misto, sostituisci un gruppo collegato interamente in serie o in parallelo con la sua capacità equivalente. Ripeti quindi il procedimento per gli altri gruppi.

## Posso sommare le tensioni nominali?

Questo calcolatore usa capacità ideali. Non determina una tensione di esercizio sicura. In parallelo, ogni componente è sottoposto all’intera tensione applicata. In serie, la tensione può distribuirsi in modo diseguale a causa delle diverse capacità e correnti di dispersione. Consulta le schede tecniche dei componenti prima di costruire un circuito.
