## Come inserire un sistema di equazioni lineari

Scegli 2 × 2 per due equazioni nelle incognite x e y oppure 3 × 3 per tre equazioni nelle incognite x, y e z. Porta i termini con le incognite a sinistra e i termini noti a destra. Inserisci i coefficienti nello stesso ordine in ogni riga. Per `x − 2y = 5`, digita `1`, `-2` e `5`. Se manca un’incognita, inserisci 0. Usa frazioni come `1/3` per evitare arrotondamenti.

Una biglietteria ha venduto sette biglietti per un totale di 18 euro. Un biglietto per bambini costa 2 euro e uno per adulti 3 euro. Se x indica il numero di biglietti per bambini e y quello dei biglietti per adulti, le equazioni sono `x + y = 7` e `2x + 3y = 18`. Sono stati venduti tre biglietti per bambini e quattro per adulti. Sostituisci i valori per verificare il numero di biglietti, `3 + 4 = 7`, e l’incasso, `2 × 3 + 3 × 4 = 18`.

## Il metodo di Gauss-Jordan passo per passo

La matrice completa ha una riga per ogni equazione. L’ultima colonna contiene i termini noti. Con il metodo di Gauss-Jordan puoi scambiare due righe, dividere una riga per un numero diverso da zero o sommare a una riga un multiplo di un’altra. Ogni operazione lascia invariate le soluzioni del sistema.

Nell’esempio dei biglietti, `R2 ← R2 − 2 × R1` significa sottrarre alla seconda riga il doppio della prima. Si ottiene `y = 4`. Sottraendo questo valore da 7 si ricava `x = 3`.

## Quante soluzioni ha il sistema?

- **Soluzione unica**. Il sistema è determinato e ogni incognita ha un valore preciso.
- **Nessuna soluzione**. Il sistema è impossibile perché una riga dà una contraddizione come `0 = 3`.
- **Infinite soluzioni**. Il sistema è indeterminato. C’è almeno un’incognita libera e non ci sono contraddizioni. Nel sistema formato da `x + y = 7` e `2x + 2y = 14` puoi assegnare a y un qualsiasi valore reale t. Allora `x = 7 − t`.
