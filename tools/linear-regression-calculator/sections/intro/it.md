## Adattare una retta a coppie di dati

Incolla due colonne di un foglio di calcolo in **Dati X e Y**, con X per prima e Y per seconda. Usa una coppia per riga. Puoi separare i valori con una tabulazione, uno spazio o un punto e virgola. Ometti le intestazioni. X è la variabile esplicativa e Y è la variabile di risposta.

L’esempio usa le coppie `(1, 3)`, `(2, 5)`, `(3, 7)` e `(4, 8)`. La retta dei minimi quadrati è `ŷ = 1,7x + 1,5`. Il coefficiente angolare di `1,7` indica che il valore stimato di Y aumenta di 1,7 unità per ogni unità di X. L’intercetta sull’asse Y di `1,5` è il valore stimato per `X = 0`.

## Leggere il risultato e il grafico a dispersione

Il metodo dei minimi quadrati ordinari sceglie la retta che minimizza la somma dei quadrati dei residui verticali. Un residuo è il valore osservato di Y meno il valore stimato. Il grafico a dispersione mostra le osservazioni e la retta stimata nell’intervallo osservato di X. Confrontali per capire quanto i punti seguono la retta.

R² è la quota della variabilità osservata di Y spiegata dalla retta stimata con intercetta. Nell’esempio R² è circa `0,98`. Se tutti i valori di Y sono uguali, la retta stimata è orizzontale e R² non è definito. Se tutti i valori di X sono uguali, non esiste una retta di regressione univoca di questa forma.

## Prevedere un valore di Y

Inserisci un **Valore di X** per valutare la retta stimata. Con `X = 4`, l’esempio dà un valore previsto di Y pari a `8,3`. Il valore osservato è `8`, quindi il residuo è `−0,3`. Una previsione fuori dall’intervallo osservato di X è un’estrapolazione e può essere meno affidabile.
