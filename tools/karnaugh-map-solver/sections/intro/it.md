## Crea una tabella di verità e una mappa di Karnaugh

Scegli due, tre o quattro variabili. Seleziona un’uscita nella tabella di verità o nella mappa di Karnaugh per scorrere i valori `0`, `1` e `X`. Ogni modifica si riflette in entrambe le viste. I numeri piccoli nella mappa corrispondono agli indici delle righe della tabella di verità. Nella mappa a quattro variabili, per esempio, la casella `5` corrisponde a `A B C D = 0 1 0 1`.

Scegli **Somma di prodotti** (SOP) o **Prodotto di somme** (POS) per vedere un’espressione booleana minima. Seleziona un gruppo per evidenziarne le caselle. Usa **Copia espressione** per copiare il risultato negli appunti. Con **Azzera** imposti a `0` tutte le uscite della tabella corrente. Quando cambi il numero di variabili, ciascuna tabella conserva i propri valori. Usa **Annulla modifica** per recuperare la tabella precedente dopo aver modificato un valore, azzerato la tabella o caricato un esempio.

## Prova un gruppo che si estende oltre i bordi della mappa

Nell’esempio iniziale a quattro variabili, le caselle a `1` sono `0, 2, 5, 7, 8, 10, 13, 15`. Le intestazioni di righe e colonne seguono l’ordine del codice Gray `00, 01, 11, 10`, quindi le caselle adiacenti differiscono per un solo bit di ingresso. I bordi sinistro e destro sono adiacenti, così come quello superiore e quello inferiore.

I quattro angoli hanno in comune `B = 0` e `D = 0`, da cui si ricava il termine `B'D'`. Le caselle `5, 7, 13, 15` hanno in comune `B = 1` e `D = 1`, da cui si ricava `BD`. L’espressione semplificata è `B'D' + BD` ed è vera quando `B` e `D` coincidono.

## Che cosa indicano SOP, POS e le caselle indifferenti?

La **somma di prodotti (SOP)** raggruppa le caselle a `1`. Ogni gruppo dà un termine AND e i termini sono combinati con OR. Il **prodotto di somme (POS)** raggruppa le caselle a `0`. Ogni gruppo dà un termine OR e i termini sono combinati con AND. L’apostrofo indica la negazione, quindi `B'` significa NOT B.

Imposta un’uscita a `X` quando entrambi i valori sono accettabili per la combinazione di ingressi. Un gruppo può includere queste caselle se consentono di ridurre il numero di termini o di occorrenze delle variabili. Lo strumento minimizza prima il numero di termini e poi il numero di occorrenze delle variabili. Espressioni diverse possono raggiungere lo stesso minimo.
