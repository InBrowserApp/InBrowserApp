## Quando usare il test di Kruskal–Wallis

Questo test dei ranghi confronta gruppi indipendenti rispetto a una variabile ordinata, come i punteggi di soddisfazione dei clienti di tre negozi o i tempi di attesa in più cliniche. È adatto a valutazioni ordinali e misure asimmetriche. Ogni osservazione deve essere indipendente. Per misure ripetute sulle stesse persone in almeno tre condizioni, considera invece il test di Friedman.

Incolla un gruppo per colonna da un foglio di calcolo. Elimina le intestazioni e usa il separatore decimale della tua lingua. I gruppi possono avere dimensioni diverse. Lascia vuote le celle mancanti usando le tabulazioni, così i valori successivi restano nella colonna corretta. Gli spazi separano i valori ma non indicano una cella mancante. Il calcolatore richiede almeno due osservazioni per colonna e funziona nel browser.

## Esempio con valori a pari merito

Carica l’esempio per confrontare tre gruppi di cinque valutazioni. Il primo contiene 1, 2, 2, 3 e 4. Riuniti tutti i 15 valori, i due 2 occupano i ranghi 2 e 3 e ricevono quindi entrambi il rango 2,5. I ranghi medi dei tre gruppi sono 3,4, 8,1 e 12,5.

La statistica corretta per i pari merito è H ≈ 10,5051 con 2 gradi di libertà. Il valore p approssimato è 0,00523. Al livello di significatività del 5%, questo dato è un’evidenza contro l’ipotesi nulla che tutti i gruppi abbiano la stessa distribuzione. Un rango medio maggiore indica una tendenza verso valori più alti.

## Come interpretare H e il valore p

H misura quanto il rango medio di ogni gruppo si discosta dal rango medio complessivo, ponderando per la dimensione del gruppo. Il calcolatore corregge i pari merito e usa la coda superiore di una distribuzione chi quadrato con un grado di libertà in meno rispetto al numero di gruppi. Se tutti i valori sono uguali, non c’è variazione dei ranghi da verificare.

- L’approssimazione può essere inaffidabile se un gruppo ha meno di cinque osservazioni o ci sono molti pari merito. Per piccoli campioni considera un test di permutazione.
- Un valore p basso non identifica quali coppie differiscono. Per confronti successivi considera il test di Dunn con una correzione per confronti multipli, come il metodo di Holm.
- Una differenza nei ranghi può riflettere differenze di dispersione o forma. Interpretala come uno spostamento delle mediane solo se le distribuzioni hanno forma e dispersione simili. Un valore p alto non dimostra l’uguaglianza.

Per due gruppi indipendenti, il [test U di Mann–Whitney](../mann-whitney-u-test-calculator/) offre un confronto. Per confrontare le medie secondo le consuete ipotesi di normalità e uguaglianza delle varianze, usa l’[ANOVA a una via](../one-way-anova-calculator/).
