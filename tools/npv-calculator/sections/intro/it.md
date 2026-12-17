## Come calcolare il valore attuale netto

Inserisci quanto paghi oggi come investimento iniziale con segno positivo. Se non hai costi iniziali, inserisci zero. Incolla i flussi di cassa netti in ordine cronologico, uno per riga. Ogni incasso o pagamento avviene alla fine di un periodo e tutti i periodi hanno la stessa durata. Scrivi i costi con il segno meno e mantieni una riga con `0` per ogni periodo senza flussi di cassa. Usa sempre la stessa valuta.

Il tasso di sconto deve riferirsi allo stesso periodo dei flussi. Usa un tasso annuo per i flussi annuali o un tasso mensile per quelli mensili. Per esempio, se ogni riga rappresenta un anno, inserisci `10` per applicare il 10% annuo.

## Formula ed esempio di calcolo del VAN

Dividi ogni flusso di cassa futuro per `(1 + r)^t`, dove `r` è il tasso di sconto in forma decimale e `t` è il numero del periodo. Somma i valori attuali e sottrai l’investimento iniziale. Al periodo 0 non si applica alcuno sconto. Il calcolatore mostra gli importi arrotondati a due decimali e usa i valori non arrotondati per il totale.

Supponiamo che un macchinario costi oggi 10.000 e generi 3.000, 4.200 e 6.800 nei tre anni successivi. Con un tasso del 10% questi flussi valgono oggi 11.307,29. Sottraendo il prezzo di acquisto si ottiene un VAN di **1.307,29**. Nella versione inglese di Excel la formula equivalente è `=NPV(10%,3000,4200,6800)-10000`. In italiano la funzione si chiama VAN. Sottrai il costo iniziale al di fuori della funzione.

## Come interpretare il risultato

Un VAN positivo indica che, al tasso scelto, il valore attuale dei flussi previsti supera il costo iniziale. Un VAN negativo indica che i flussi attualizzati non bastano a coprirlo. Prova un tasso più alto o incassi previsti più bassi per capire quanto il risultato dipenda dalle tue ipotesi.

Per pagamenti a intervalli irregolari usa la funzione VAN.X di Excel (XNPV in inglese). Per stimare la crescita di un capitale con versamenti regolari, usa il [calcolatore dell’interesse composto](/it/tools/compound-interest-calculator/).
