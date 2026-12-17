## Come creare un box plot da un elenco di numeri

Incolla una colonna di un foglio di calcolo oppure digita i numeri separandoli con spazi, punti e virgola o interruzioni di riga. Usa la virgola per i decimali e ometti i separatori delle migliaia. Il grafico si aggiorna a ogni modifica. Scarica il file SVG per ridimensionare il grafico senza perdere nitidezza oppure copia le statistiche per una relazione.

Prova con `1 2 3 4 5 6 7 8 20`. Il minimo è 1, il primo quartile è 3, la mediana è 5, il terzo quartile è 7 e il massimo è 20. Questi cinque numeri riassumono la distribuzione.

## Come leggere la scatola, i baffi e i valori anomali

La scatola rappresenta il 50% centrale dei dati ordinati, da Q1 a Q3. La sua larghezza corrisponde allo scarto interquartile, `IQR = Q3 − Q1`. La mediana divide il campione ordinato in due metà. Se Q1 e Q3 coincidono, la scatola si riduce a una linea.

I baffi terminano in corrispondenza del valore osservato più piccolo e di quello più grande compresi tra i limiti `Q1 − 1.5 × IQR` e `Q3 + 1.5 × IQR`, estremi inclusi. Nell’esempio lo scarto interquartile è 4 e i limiti sono −3 e 13. I baffi arrivano a 1 e 8. Il valore 20 è anomalo e rimane il massimo del campione.

Se un valore anomalo si ripete, il grafico mostra un solo cerchio, ma ogni occorrenza viene conteggiata. Un valore anomalo può essere un dato valido. Verifica la fonte prima di escluderlo.

## Perché i quartili possono variare

Lo strumento ordina i dati e usa l’interpolazione lineare nella posizione `(n − 1) × p`, contando da zero. Il parametro `p` vale 0,25, 0,5 oppure 0,75. Per `1 2 3 4`, Q1 vale 1,75. Il metodo corrisponde alla funzione QUARTILE.INC di Excel. Calcolare le mediane della metà inferiore e di quella superiore può dare risultati diversi, soprattutto con campioni piccoli.
