## Come calcolare il profitto delle opzioni alla scadenza

Scegli una call o una put e indica se l’hai acquistata o venduta per aprire una posizione. Inserisci prezzo di esercizio, premio per azione e un possibile prezzo dell’azione alla scadenza nella stessa valuta. Verifica la dimensione del contratto con il broker. Un’opzione standard su azioni statunitensi copre di solito 100 azioni. Usa questo calcolatore solo se il numero di azioni consegnate corrisponde ai moltiplicatori del prezzo di esercizio e del premio. Sono esclusi i contratti rettificati non standard.

Per esempio, acquisti una call con prezzo di esercizio 100 e premio di 4 per azione. Con 100 azioni per contratto paghi **400**. Se l’azione chiude a 110, la call vale 10 per azione. Detratto il premio, il profitto è **600**. A 102 la call ha ancora valore, ma perdi **200**. Il prezzo di pareggio è **104**.

## Formule di risultato per call e put

Siano `S` il prezzo dell’azione alla scadenza, `K` il prezzo di esercizio e `P` il premio per azione. Moltiplica il risultato per azione per il numero di contratti e per le azioni per contratto.

- **Call acquistata**: profitto per azione `max(S − K, 0) − P`. Pareggio: `K + P`.
- **Put acquistata**: profitto per azione `max(K − S, 0) − P`. Pareggio: `K − P`. Se il premio supera il prezzo di esercizio, nessun prezzo non negativo dell’azione consente il pareggio.
- **Posizioni vendute**: invertono il segno del profitto dell’acquirente. Il venditore riceve il premio e assume l’obbligo di consegnare o acquistare azioni in caso di assegnazione.

## Che cosa limita il guadagno o la perdita?

L’acquirente può perdere l’intero premio. Un’azione può scendere a zero, limitando il guadagno dell’acquirente di una put e la perdita del venditore. Un’azione non ha un prezzo massimo fisso, quindi la perdita potenziale del venditore di una call scoperta è illimitata. Il grafico mostra un intervallo finito di prezzi.

Il calcolo presuppone una sola posizione in opzioni mantenuta fino alla scadenza. Esclude finanziamento, costi di negoziazione, imposte e azioni compensative. Prima della scadenza, anche il tempo residuo e la volatilità influenzano il prezzo dell’opzione. Per una posizione separata in azioni, usa il [calcolatore di profitto delle azioni](../stock-profit-calculator/). Per rapportare un guadagno all’importo investito, prova il [calcolatore ROI](../roi-calculator/).
