## Quando usare il test esatto di Fisher

Usa questo test per confrontare due gruppi indipendenti quando ogni osservazione ha uno di due esiti. Funziona con frequenze piccole, comprese le celle con zero, per cui l’[approssimazione chi quadrato](../chi-square-test-calculator/) può essere inaffidabile. Conta ogni osservazione una sola volta. Risposte appaiate delle stesse persone prima e dopo un cambiamento richiedono un metodo per dati appaiati, come il test di McNemar.

## Come inserire una tabella di contingenza 2×2

Supponiamo che 1 cliente su 10 nel gruppo A abbia rinnovato un abbonamento, contro 11 su 14 nel gruppo B. Inserisci i rinnovi sotto **Sì** e i mancati rinnovi sotto **No**. Incolla queste due righe in una cella o carica l’esempio.

```text
1   9
11  3
```

L’odds ratio campionario è `(1 × 3) / (9 × 11)`, circa **0,0303**. Confronta le odds, non le percentuali di rinnovo. Un numeratore nullo dà 0 e un denominatore nullo dà ∞. Non viene aggiunta alcuna correzione. Un software che riporta una stima condizionata dell’odds ratio può dare un valore diverso.

## Come interpretare i valori p

Fissati i totali di righe e colonne, sotto l’ipotesi di indipendenza il numero di rinnovi in A segue una distribuzione ipergeometrica. Il valore p bilaterale somma le probabilità di tutte le tabelle altrettanto probabili o meno probabili di quella osservata. Qui **p ≈ 0,00275946**. Questo indica un’associazione, ma non la causa della differenza.

Usa un test unilaterale solo se hai scelto la direzione prima di vedere i dati. Per odds minori in A, conta le tabelle con al massimo un rinnovo in A; per odds maggiori, quelle con almeno uno. Entrambe le code includono la tabella osservata. Per esperimenti più grandi volti a misurare l’aumento delle conversioni, prova il [calcolatore per test A/B](../ab-test-significance-calculator/).
