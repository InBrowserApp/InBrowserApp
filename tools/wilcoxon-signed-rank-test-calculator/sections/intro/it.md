## Quando usare il test dei ranghi con segno di Wilcoxon

Confronta due misurazioni sulle stesse persone o sugli stessi oggetti, per esempio i punteggi prima e dopo un corso. Incolla due colonne senza intestazioni e mantieni ogni coppia sulla stessa riga. Ordinare una sola colonna rompe l’appaiamento. Per gruppi distinti usa il [test U di Mann–Whitney](../mann-whitney-u-test-calculator/), detto anche test della somma dei ranghi di Wilcoxon.

Il test usa i segni e le dimensioni relative dei cambiamenti. Presuppone coppie indipendenti e una distribuzione simmetrica delle differenze. Sotto l’ipotesi nulla, tale distribuzione è centrata su zero. Per stimare il **cambiamento medio** e il suo intervallo di confidenza, considera il [test t per dati appaiati](../paired-t-test-calculator/).

## Come leggere le somme dei ranghi

Nell’esempio, sottraendo il primo punteggio dal secondo si ottengono 4, 2, −1, 5, 3, 1, 2 e 0. Elimina lo zero e ordina le sette differenze assolute dalla più piccola alla più grande. I due cambiamenti di grandezza 1 condividono i ranghi 1 e 2, quindi ciascuno riceve il rango 1,5.

Il cambiamento negativo contribuisce 1,5 a W−. La somma dei ranghi positivi è W+ = 26,5. La somma minore è W = 1,5 e il valore p bilaterale esatto è 0,046875. Scambiando le colonne si scambiano W+ e W−, mentre W e il valore p restano invariati.

## Perché i valori p possono variare tra calcolatori

Per un massimo di 50 differenze diverse da zero, questo calcolatore conta tutte le assegnazioni dei segni equiprobabili sotto l’ipotesi nulla, mantenendo i ranghi a pari merito. Nell’esempio, 6 delle 128 assegnazioni danno una somma dei ranghi minore pari o inferiore a 1,5. Con pochissime coppie, anche cambiamenti tutti nella stessa direzione possono dare un valore p elevato.

Per campioni più grandi, il calcolatore usa un’approssimazione normale con varianza corretta per i pari merito e una correzione di continuità di 0,5 verso la media. Altri software possono mantenere gli zeri nell’assegnazione dei ranghi o omettere la correzione. Un valore p piccolo indica evidenza contro l’ipotesi nulla. Non misura la dimensione né l’importanza pratica del cambiamento.
