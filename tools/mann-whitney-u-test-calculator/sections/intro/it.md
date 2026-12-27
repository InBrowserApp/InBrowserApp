## Quando usare il test U di Mann–Whitney

Il test U di Mann–Whitney, detto anche test della somma dei ranghi di Wilcoxon, confronta due campioni indipendenti in base all’ordine delle osservazioni. Per esempio, confronta i giudizi di soddisfazione di due gruppi di clienti. Inserisci ogni risposta una volta, anche se i punteggi si ripetono. Usa la stessa scala per entrambi i gruppi.

L’ipotesi nulla è che i due gruppi provengano dalla stessa distribuzione. Il test rileva la tendenza di un gruppo ad avere valori maggiori. Interpretare una differenza come uno spostamento delle mediane richiede forme e dispersioni simili. Un valore p alto non dimostra che i gruppi siano equivalenti.

## Leggere U e la dimensione dell’effetto

Prova A = `5 7 8 9 10` e B = `1 2 3 4 6`. Delle 25 coppie con un’osservazione per gruppo, A è maggiore in 24. Il calcolatore restituisce **U(A) = 24**, **U(B) = 1**, un valore p a due code di circa **0.01587** e una correlazione rango-biseriale di **0.92**.

Ogni pari merito contribuisce mezzo punto a ciascun gruppo. Alcune tabelle riportano solo il valore U minore. Qui il segno di `2 × U(A) / (nA × nB) − 1` indica la direzione dell’effetto. Valori positivi indicano punteggi più alti in A. Scegli un’ipotesi a una coda prima di esaminare i risultati.

## Come si calcolano i valori p

Con un massimo di 40 osservazioni totali, il calcolatore riunisce i ranghi, assegna ranghi medi ai pari merito e conta tutte le possibili assegnazioni ai gruppi delle dimensioni originali. Il valore p a due code è il doppio della minore probabilità di coda inclusiva, limitato a 1. Altri software possono trattare i pari merito diversamente.

Per campioni più grandi usa un’approssimazione normale con correzione per i pari merito e correzione di continuità di 0,5. Occorre cautela se un gruppo è piccolo o molte osservazioni condividono un rango. Se tutte le osservazioni sono uguali, i ranghi non variano.

Per confrontare medie indipendenti, vedi il [test t per due campioni](../two-sample-t-test-calculator/). Per misure ripetute sulle stesse persone, considera il [test t appaiato](../paired-t-test-calculator/) se le differenze sono approssimativamente normali, oppure il test dei ranghi con segno di Wilcoxon se sono simmetriche.
