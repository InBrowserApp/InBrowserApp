## Come verificare un sudoku senza vedere la soluzione

Seleziona una casella e inserisci una cifra con il tastierino sullo schermo o con la tastiera. Usa i tasti freccia per spostarti e Backspace o Canc per cancellare. Scegli **Verifica griglia** per sapere se la soluzione è unica. Le cifre inserite restano invariate.

Se vuoi solo un suggerimento, seleziona una casella vuota e scegli **Svela una casella**. Se la casella è già occupata, il risolutore passa alla successiva casella vuota. Per vedere la soluzione completa, scegli **Risolvi sudoku**. In entrambi i casi puoi tornare alla griglia iniziale.

## Incollare un sudoku come testo

Usa una riga di 81 caratteri oppure nove righe di nove caratteri. Parti dall’angolo in alto a sinistra e leggi ogni riga da sinistra a destra. Indica ogni casella vuota con `0` o `.`. Gli spazi e gli a capo vengono ignorati. Per esempio, `53..7....` e `530070000` rappresentano la stessa prima riga.

Caricando la griglia sostituisci il sudoku attuale. Puoi copiare la soluzione completa in nove righe di cifre.

## Come interpretare i risultati

Nel sudoku classico ogni cifra da 1 a 9 deve comparire una sola volta in ciascuna riga, colonna e riquadro 3×3. Una ripetizione indica un conflitto diretto. Una griglia può anche essere impossibile da risolvere senza che ci siano ripetizioni evidenti. In caso di contraddizione, confronta le cifre con l’originale.

Se la soluzione è unica, per ogni casella vuota esiste un solo valore che consente di completare correttamente la griglia. Se ci sono più soluzioni, il risolutore lascia la griglia invariata. Verifica di aver copiato tutte le cifre iniziali.

La ricerca prova diverse combinazioni e si ferma alla seconda soluzione. Un limite evita che le griglie difficili blocchino la pagina. Se viene raggiunto, il risultato resta indeterminato. Il risolutore funziona nel browser e applica solo le regole classiche, senza vincoli sulle diagonali o sulle somme nelle gabbie del Killer Sudoku.
