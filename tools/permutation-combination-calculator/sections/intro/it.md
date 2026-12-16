## Quando conta l’ordine?

Inserisci il numero di elementi distinti **n** e quanti vuoi selezionare **r**. Entrambi i risultati si aggiornano mentre digiti. Per scegliere quale usare, chiediti se scambiare due elementi selezionati cambia il risultato.

- **Combinazioni (nCr).** Scegli 3 persone su 10 per una squadra. Le stesse tre persone formano una sola squadra in qualsiasi ordine. Esistono **120** squadre possibili.
- **Disposizioni (nPr).** Assegna oro, argento e bronzo a 3 delle stesse 10 persone. Scambiare oro e argento cambia il risultato. Esistono **720** podi possibili.

Senza ripetizione, ci sono 10 scelte per il primo posto, 9 per il secondo e 8 per il terzo: `10 × 9 × 8 = 720`. Ogni squadra appare in `3! = 6` ordini, quindi dividendo per 6 si ottiene 120. In generale, `nPr = n! / (n − r)!` e `nCr = nPr / r!`. Il punto esclamativo indica un fattoriale, con `0! = 1`.

## E se un elemento può essere scelto più volte?

Attiva **Consenti ripetizione** per riutilizzare gli elementi. Un codice a tre cifre con cifre da 0 a 9 ha `10³ = 1000` possibilità, incluso 000. Per le scelte ordinate la formula è `n^r`. Per le scelte non ordinate, come tre palline tra dieci gusti di gelato, usa `C(n + r − 1, r)`. Si ottengono `C(12, 3) = 220` combinazioni di gusti.

Selezionare zero elementi dà una possibilità: la selezione vuota. Tutti i risultati sono numeri interi esatti. Copia uno dei risultati per conservarne tutte le cifre. Per calcolare la probabilità di un numero specifico di successi in prove indipendenti, usa l’opzione binomiale nel [calcolatore delle distribuzioni di probabilità](/it/tools/probability-distribution-calculator/).
