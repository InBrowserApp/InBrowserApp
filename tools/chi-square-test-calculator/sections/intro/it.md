## Come verificare se due variabili sono associate

Usa una riga per ogni gruppo e una colonna per ogni risposta possibile. Inserisci le frequenze di osservazioni indipendenti. Ogni persona o elemento deve comparire in una sola cella. Escludi percentuali, intestazioni e totali. Puoi incollare le celle direttamente da un foglio di calcolo.

Supponiamo che due negozi intervistino ciascuno 60 clienti diversi sulla modalità di consegna preferita. Le colonne rappresentano, nell’ordine, ritiro, consegna standard e consegna espressa.

```text
30  20  10
10  20  30
```

## Come calcolare le frequenze attese e χ²

Se negozio e preferenza sono indipendenti, ogni frequenza attesa è uguale al totale della riga moltiplicato per il totale della colonna e diviso per la dimensione del campione. Qui ogni cella ha una frequenza attesa di 60 × 40 ÷ 120 = **20**. La tabella attesa segue lo stesso ordine dei dati inseriti.

Per ogni cella, dividi il quadrato della differenza tra frequenza osservata e attesa per la frequenza attesa. La prima cella contribuisce con (30 − 20)² ÷ 20 = 5. La somma dei sei contributi dà **χ² = 20**. I gradi di libertà sono (righe − 1) × (colonne − 1), cioè **2**.

## Che cosa significa il valore p?

Sotto l’ipotesi di indipendenza, la probabilità approssimata di ottenere una statistica almeno così grande è **0,0000454**. Questo indica un’associazione, ma non dimostra un rapporto di causa. La V di Cramér descrive l’intensità dell’associazione su una scala da 0 a 1. In questo esempio è circa **0,408**.

Il calcolatore usa il test di Pearson senza correzione di continuità di Yates, quindi i risultati per una tabella 2 × 2 possono differire da quelli di software che la applicano. Frequenze attese piccole rendono l’approssimazione meno affidabile. Per una tabella 2 × 2 con frequenze basse, considera il test esatto di Fisher. Per confrontare le medie di due gruppi anziché le frequenze, usa il [test t per due campioni](../two-sample-t-test-calculator/).
