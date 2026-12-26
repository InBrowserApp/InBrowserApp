## Quando usare un test t per dati appaiati

Usa un test t per dati appaiati per confrontare due punteggi dello stesso studente, letture di due strumenti sugli stessi oggetti o misurazioni di coppie formate intenzionalmente. Ogni riga deve riferirsi alla stessa coppia. Ordinare le colonne separatamente distrugge questa relazione. Per gruppi indipendenti usa il [test t per due campioni indipendenti](../two-sample-t-test-calculator/).

Incolla due colonne numeriche senza intestazione. Ogni riga contiene prima il valore iniziale e poi quello finale. Se manca una misurazione, controlla i dati originali. Non spostare mai verso l’alto i valori rimanenti per colmare una lacuna. Il test usa solo coppie complete.

## Esempio con punteggi prima e dopo

Nell’esempio, il primo punteggio passa da 68 a 72, con una differenza di +4. Le otto differenze sono 4, 2, −1, 5, 3, 1, 2 e 0. L’aumento medio è di 2 punti, con un intervallo di confidenza al 95% da circa 0,33 a 3,67 punti.

Il test dà `t = 2,828` con 7 gradi di libertà e un valore p bilaterale di circa 0,0255. Invertendo le colonne cambiano i segni della differenza media e della statistica t. L’intervallo diventa circa da −3,67 a −0,33 e il valore p rimane invariato.

## Formula e interpretazione

Per ogni riga, sottrai la prima misurazione dalla seconda. Sia `n` il numero di coppie, `d` la media delle differenze e `s` la loro deviazione standard campionaria. L’errore standard è `s / √n`. Dividi la differenza media per tale errore standard per ottenere `t`. L’intervallo al 95% si estende su entrambi i lati della media di un valore critico di t moltiplicato per l’errore standard, con `n − 1` gradi di libertà.

Il test presuppone coppie indipendenti. Con piccoli campioni, verifica che le **differenze** siano approssimativamente distribuite normalmente e senza valori anomali marcati. Se tutte le differenze sono identiche, l’errore standard è zero e il test non può essere calcolato.

Sotto queste ipotesi e con una differenza media nella popolazione pari a zero, il valore p è la probabilità di ottenere una statistica t almeno altrettanto distante da zero in una delle due direzioni. Usa la variazione stimata e il suo [intervallo di confidenza](../confidence-interval-calculator/) per valutare l’entità e l’incertezza dell’effetto. Un valore p piccolo da solo non dimostra un nesso causale.
