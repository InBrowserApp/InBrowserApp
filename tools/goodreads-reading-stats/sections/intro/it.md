## Il tuo anno di letture

Nella [pagina di esportazione Goodreads](https://www.goodreads.com/review/import), scegli **Export Library**. Quando il download è pronto, salva `goodreads_library_export.csv` e aprilo qui. Usa il file originale per evitare che un foglio di calcolo modifichi le date. Le tue recensioni e note private rimangono nel browser.

Confronta il numero di libri tra gli anni, poi scegli un anno per vedere tutti i dodici mesi, inclusi quelli senza libri terminati. Copia il riepilogo per un diario di lettura o usa il [calcolatore del piano di lettura](/it/tools/reading-plan-calculator/) per programmare il prossimo libro.

## Quali libri vengono conteggiati?

Ogni riga con `read` in `Exclusive Shelf` conta una volta, anche se `Read Count` è maggiore. L’esportazione non fornisce una data distinta per ogni rilettura. Un libro con `Date Read` mancante o non valida conta nel totale e compare sotto **Senza data di completamento**. La data di aggiunta alla libreria può essere precedente di anni e non viene mai usata come sostituto.

Per esempio, se hai terminato due libri a gennaio e un terzo non ha data, il totale è tre. Gennaio ne mostra due. Controlla le date nell’[editor CSV](/it/tools/csv-editor/) se un anno sembra incompleto.

## Come vengono contati pagine, valutazioni e autori

Il totale delle pagine somma i numeri interi positivi di `Number of Pages`. Se i tre libri hanno 240, 310 e un numero sconosciuto di pagine, il totale è **550 pagine da due libri**. La media usa `My Rating` da 1 a 5. Le valutazioni 5, 4 e 0 danno **4,5 su 5**, perché zero significa non valutato.

La lista mostra fino a cinque nomi da `Author`, ordinati per libri letti. Le diverse grafie contano separatamente. Sono esclusi i coautori presenti solo in `Additional Authors`.
