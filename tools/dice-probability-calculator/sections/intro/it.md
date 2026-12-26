## Qual è la probabilità di ottenere 7 con due dadi?

Scegli il numero di dadi, il numero di facce di ciascun dado e una somma obiettivo. La notazione `2d6` indica due dadi a sei facce. Ogni dado è equo, i lanci sono indipendenti e le facce sono numerate da 1 al numero di facce.

Due dadi a sei facce hanno **36 risultati ordinati equiprobabili**. Sei danno una somma di 7: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2) e (6, 1). Sono **6 su 36**, ovvero circa **16,67%**. La somma 12 ha un solo risultato: (6, 6).

## Esattamente, almeno o al massimo?

- **Esattamente 7** conta solo i lanci con somma 7.
- **Almeno 7** include da 7 a 12. È utile quando un gioco richiede un lancio minimo per riuscire.
- **Al massimo 7** include da 2 a 7. Usalo per un lancio che deve rimanere pari o inferiore a un limite.

Entrambi gli intervalli includono 7 e hanno ciascuno 21 risultati favorevoli su 36. Sommando le due probabilità, 7 viene contato due volte.

## Come viene calcolata la distribuzione

Il calcolatore parte da un modo per ottenere ciascuna faccia. Per ogni dado aggiuntivo combina ogni somma precedente con ogni faccia possibile e somma i conteggi delle somme uguali. Le barre confrontano la frequenza di ogni somma con quella della somma più frequente. I conteggi sono esatti e le percentuali visualizzate sono arrotondate.

Per esempio, con `4d6` ci sono 10 modi per ottenere 22 su 1.296 risultati possibili, circa lo 0,77%. Per un lancio casuale, prova il [lanciatore di dadi](/it/tools/dice-roller/). Per contare quante volte compare una faccia specifica in lanci ripetuti, usa il modello binomiale nel [calcolatore di distribuzione di probabilità](/it/tools/probability-distribution-calculator/).
