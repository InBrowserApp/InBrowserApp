## Come leggere la matrice di confusione

La classe positiva è quella da rilevare, ad esempio lo spam. La posta ordinaria è negativa. Le righe mostrano le classi reali e le colonne le previsioni. Inserisci i **conteggi** per una sola soglia e usa 0 per gli esiti assenti.

Su 200 messaggi il filtro ha consegnato correttamente 90 email ordinarie (TN) e rilevato 80 spam (TP). Ha bloccato per errore 10 email ordinarie (FP) e lasciato passare 20 spam (FN).

Se le previsioni sono sulle righe, trasponi la tabella. Con la classe negativa per prima, la riga superiore è `TN, FP` e quella inferiore `FN, TP`. Controlla l’ordine delle classi prima di copiare da scikit-learn.

## Precisione, richiamo e punteggio F1

- La **precisione** indica quanti messaggi segnalati erano spam. `TP / (TP + FP)` dà 80 su 90, cioè **88,89%**.
- Il **richiamo** (sensibilità) indica quanto spam è stato rilevato. `TP / (TP + FN)` dà 80 su 100, cioè **80%**.
- **F1** è la media armonica di precisione e richiamo quando entrambi sono positivi. La formula `2 × TP / (2 × TP + FP + FN)` dà **84,21%**.

Privilegia la precisione se rischi di bloccare email importanti, il richiamo se vuoi evitare che lo spam passi. Per confrontare più soglie usa una matrice per ciascuna.

## Quando l’accuratezza inganna

L’accuratezza è la frazione di classificazioni corrette `(TP + TN) / total`. Se lo spam è solo l’1%, consegnare tutto dà il 99% di accuratezza senza rilevare alcuno spam.

La specificità è `TN / (TN + FP)` e il tasso di falsi positivi è `FP / (TN + FP)`. L’accuratezza bilanciata fa la media di specificità e richiamo, dando lo stesso peso alle classi. Esplora l’effetto della frequenza di base sulla precisione con il [calcolatore del teorema di Bayes](../bayes-theorem-calculator/).

Un trattino indica denominatore zero. Senza previsioni positive la precisione è indefinita. Se ci sono positivi reali, richiamo e F1 valgono allora zero. L’accuratezza bilanciata richiede almeno un caso reale per classe.
