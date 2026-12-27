## Come si calcola il coefficiente di Gini da un elenco?

Inserisci una volta ogni osservazione non negativa, compresi gli zeri. Se il foglio di calcolo conta già le ripetizioni, scegli «Valori e frequenze». La riga `10;2` indica due osservazioni di valore 10 ciascuna. Una frequenza pari a 0 non aggiunge osservazioni. Nella prima colonna inserisci il valore individuale, non la somma del gruppo.

I cinque valori 0, 10, 10, 20 e 60 danno un totale di 100. Sulla scala da 0 a 1, il **coefficiente di Gini è 0,52**. Sulla scala da 0 a 100, l’indice di Gini è 52. Moltiplicando tutti i valori per lo stesso fattore positivo, entrambi i risultati restano invariati.

## Come si leggono la curva di Lorenz e le quote per decile?

L’asse orizzontale mostra la quota cumulata delle osservazioni ordinate per valore crescente. L’asse verticale ne indica la quota sul totale. Nell’esempio, il 40% inferiore rappresenta il 10% del totale e il 20% superiore ne detiene il 60%. Più la curva si allontana dalla diagonale verso il basso, maggiore è la concentrazione.

I decili delimitano dieci gruppi con lo stesso numero di osservazioni. Con cinque osservazioni, il punto di metà cade all’interno della terza. La metà inferiore rappresenta quindi il **15%** del totale, includendo metà del terzo valore. Il CSV parte dall’origine e contiene le coordinate della curva per ogni valore distinto.

## Perché il coefficiente di Gini è inferiore a 1 se una persona possiede tutto?

Il calcolatore usa la formula per l’intera popolazione. Sottrae da 1 il doppio dell’area sotto la curva di Lorenz. Per n osservazioni di uguale peso il massimo è `(n − 1) / n`. Con cinque osservazioni, quattro zeri e un valore positivo danno 0,8. Non si applicano correzioni per piccoli campioni.

Valori positivi identici danno 0. Se tutti i valori sono zero, le quote non sono definite. Il calcolo esclude i valori negativi. Aggiungere una costante a tutti i valori per eliminare quelli negativi cambia il risultato. Per confrontare i redditi, mantieni lo stesso periodo, la stessa popolazione e la stessa definizione di reddito.
