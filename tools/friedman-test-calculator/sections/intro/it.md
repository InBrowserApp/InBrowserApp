## Quando usare il test di Friedman

Usa il test di Friedman quando le stesse persone valutano tre o più progetti o quando gli stessi elementi vengono misurati in più condizioni. Il risultato può essere una valutazione ordinata o una misura numerica. Le righe devono essere indipendenti tra loro. Sotto l’ipotesi nulla, le etichette delle condizioni sono intercambiabili all’interno di ogni riga.

Incolla un intervallo rettangolare da un foglio di calcolo. Mantieni le condizioni nello stesso ordine per ogni soggetto. Rimuovi intestazioni e colonne degli ID, usa il separatore decimale locale e verifica le misure mancanti nella fonte. Lo zero conta come misura. Il calcolatore funziona localmente e richiede righe complete.

## Esempio con valutazioni a pari merito

Carica l’esempio per confrontare tre progetti valutati da 12 persone. La prima ha assegnato i punteggi 2, 4 e 4. Il punteggio più basso riceve il rango 1. I punteggi a pari merito condividono i ranghi 2 e 3, quindi ricevono entrambi 2,5. Dopo aver assegnato i ranghi separatamente per ogni riga, i ranghi medi sono 1,125, 2,083 e 2,792.

La statistica corretta per i pari merito è Q ≈ 17,522 con 2 gradi di libertà. Il valore p approssimato è 0,000157 e W di Kendall è circa 0,730. Il terzo progetto tende a ricevere valutazioni più alte. Il solo test globale non indica quali coppie differiscono.

## Interpretare i risultati

- Q misura quanto le somme dei ranghi si discostano dall’uguaglianza. Il valore p approssimato deriva dalla coda superiore di una distribuzione chi-quadrato con un grado di libertà in meno rispetto al numero di condizioni.
- W di Kendall divide Q per il prodotto del numero di righe e dei gradi di libertà. Varia da 0, per somme dei ranghi uguali, a 1, per accordo completo nell’ordinamento. Se tutti i valori sono uguali in ogni riga, non c’è un ordinamento da verificare.
- Con poche righe, poche condizioni o molti pari merito, verifica l’approssimazione con un test di permutazione che mescoli le etichette all’interno delle righe. L’avviso segue le [indicazioni di SciPy sulla dimensione del campione](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html).

Per due condizioni appaiate, considera il [test dei ranghi con segno di Wilcoxon](../wilcoxon-signed-rank-test-calculator/). Per più confronti successivi, correggi per i test multipli con un metodo come quello di Holm. Per gruppi indipendenti, usa il [test di Kruskal–Wallis](../kruskal-wallis-test-calculator/).
