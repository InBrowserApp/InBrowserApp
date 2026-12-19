## Come confrontare due tassi di conversione

Usa una riga di dati per gruppo. Per un test di registrazione, inserisci i visitatori unici assegnati a ogni versione e quanti si sono registrati. Usa lo stesso periodo di osservazione e la stessa definizione di conversione in entrambi i gruppi. Un visitatore che si registra due volte conta una sola volta.

Nell’esempio convertono 100 visitatori su 1000 per A e 120 su 1000 per B. I tassi sono 10% e 12%.

- La **differenza assoluta** è B meno A. L’aumento è di 2 punti percentuali.
- La **variazione relativa** divide la differenza per A. L’aumento è del 20%. Quando A è zero il rapporto non è definito, ma la differenza in punti resta valida.

## La differenza è statisticamente significativa?

Il test z bilaterale valuta se i tassi differiscono in entrambe le direzioni. Nell’ipotesi di probabilità di conversione uguali, somma i visitatori convertiti dei due gruppi e dividi per il totale dei visitatori per ottenere r. Per gruppi di dimensione nA e nB, l’errore standard è `√(r × (1 − r) × (1/nA + 1/nB))`. Dividi la differenza delle proporzioni per questo errore per ottenere z.

Il valore p è la probabilità, sotto tale ipotesi, di una statistica almeno altrettanto estrema in una delle due direzioni. Nell’esempio è circa 0,153, sopra la soglia di 0,05. I dati non stabiliscono una differenza. Questo non dimostra che le versioni siano equivalenti. Una variazione statisticamente significativa può anche essere troppo piccola per giustificare il rilascio.

## Quando usare il test

Usa gruppi indipendenti assegnati casualmente e un unico confronto pianificato in anticipo. Controllare ripetutamente e fermarsi appena p scende sotto 0,05 aumenta i falsi positivi. Anche più varianti o metriche richiedono correzioni.

Il calcolatore non esegue il test z se un gruppo ha meno di 10 conversioni o 10 mancate conversioni, osservate o attese nell’ipotesi di tassi uguali. Per ottenere i conteggi attesi, moltiplica la dimensione di ogni gruppo rispettivamente per il tasso combinato r e per 1−r. Per conteggi ridotti considera il test esatto di Fisher. Per approfondire le probabilità nelle code della normale, usa il [calcolatore delle distribuzioni di probabilità](/it/tools/probability-distribution-calculator/).
