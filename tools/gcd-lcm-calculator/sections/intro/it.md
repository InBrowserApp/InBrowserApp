## Come calcolare MCD e mcm di più numeri

Inserisci due o più numeri interi oppure incolla una colonna copiata da un foglio di calcolo. Puoi separare i valori con uno spazio, una virgola o un ritorno a capo. Per inserire milleduecento, scrivi quindi `1200`. Entrambi i risultati si aggiornano mentre scrivi. Apri **Passaggi del calcolo** per vedere come cambia ciascun risultato quando aggiungi un numero.

Prova con `12, 18, 24`. Il massimo comune divisore (MCD) è **6** e il minimo comune multiplo (mcm) è **72**.

## Quando si usa il MCD e quando il mcm?

**Formare gruppi uguali.** Con 12 matite, 18 adesivi e 24 cartoline puoi preparare al massimo 6 sacchetti identici senza che avanzi nulla. Ogni sacchetto contiene 2 matite, 3 adesivi e 4 cartoline. Il MCD è il numero più grande che divide tutte e tre le quantità senza lasciare resto.

**Trovare la prossima partenza simultanea.** Tre autobus partono insieme e ripartono rispettivamente ogni 12, 18 e 24 minuti. Passano 72 minuti prima che ripartano tutti insieme. Il mcm di più interi positivi è il più piccolo multiplo positivo che hanno in comune. Serve anche a trovare il minimo comune denominatore di frazioni come `1/12`, `1/18` e `1/24`. La [Calcolatrice per frazioni](/it/tools/fraction-calculator/) somma due frazioni alla volta. Somma le prime due, poi aggiungi la terza al risultato. Puoi anche semplificare la somma.

## Come si svolge il calcolo

L’algoritmo di Euclide usa i resti di divisioni successive per trovare il MCD. Con 18 e 12 si ottiene `18 = 1 × 12 + 6` e poi `12 = 2 × 6 + 0`. L’ultimo resto diverso da zero è 6. Per trovare il mcm, dividi uno dei due numeri per 6 e moltiplica il quoziente per l’altro. Ottieni così `12 ÷ 6 × 18 = 36`.

Quando aggiungi un numero, prosegui i due calcoli separatamente. Il MCD di 6 e 24 resta 6. Per trovare il mcm di **36** e **24**, usa il MCD di questi due numeri, che è 12. Il risultato è `36 ÷ 12 × 24 = 72`.

## Come si trattano i numeri negativi e lo zero?

Il calcolo usa i valori assoluti, quindi per `-12, 18` il MCD è 6 e il mcm è 36. Se uno dei numeri è zero, il mcm è zero. Il MCD di 0 e 18 è 18. Se tutti i numeri sono zero, per convenzione la calcolatrice restituisce 0 per entrambi i risultati. Il calcolo con i numeri interi conserva tutte le cifre anche quando copi risultati molto grandi.
