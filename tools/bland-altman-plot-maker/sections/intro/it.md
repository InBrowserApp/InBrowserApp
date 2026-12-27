## Come si legge un grafico di Bland–Altman?

Misura la stessa grandezza con due metodi usando la stessa unità. Incolla una coppia per riga, inserendo prima il valore del metodo A. Le coppie devono essere indipendenti tra loro. L’asse orizzontale mostra la media di ciascuna coppia, quello verticale la differenza con il suo segno. Un valore positivo di `A − B` indica che A dà una misura maggiore.

La prima coppia dell’esempio contiene 21 e 20. Il punto ha una media di 20,5 e una differenza di 1. Passando a `B − A`, la differenza diventa −1 e la media resta invariata. Il CSV conserva i numeri delle righe originali per risalire alle misure di ogni punto.

## Come si calcolano i limiti di concordanza al 95%?

Il bias è la media delle differenze. Calcola la loro deviazione standard campionaria (DS) usando `n − 1` al denominatore della varianza. Per ottenere il limite inferiore sottrai al bias 1,96 volte questa deviazione standard. Per il limite superiore aggiungi al bias la stessa quantità.

Nelle dieci coppie dell’esempio il bias è 1 e la deviazione standard è 2. I limiti sono −2,92 e 4,92. L’ultima coppia ha una differenza di 6, oltre il limite superiore. Controlla le misure originali e le modalità di rilevazione prima di decidere se escludere una coppia.

## I due metodi sono intercambiabili?

Anche misure molto correlate possono differire di una quantità costante. Prima di esaminare il grafico stabilisci quali differenze sono accettabili per il tuo scopo. Confronta entrambi i limiti con questa tolleranza. Un bias piccolo può nascondere grandi differenze tra singole misure.

Se le differenze hanno una distribuzione approssimativamente normale e la loro media e dispersione restano stabili lungo l’intero campo di misura, i limiti stimano l’intervallo in cui dovrebbe cadere circa il 95% delle differenze individuali. L’intervallo di confidenza del bias descrive invece l’incertezza sulla media stimata. Con campioni piccoli le stime possono essere imprecise. Una tendenza o una nuvola di punti che si allarga a ventaglio richiede un approfondimento. Le misure ripetute sullo stesso oggetto richiedono un’analisi che tenga conto della loro dipendenza.
