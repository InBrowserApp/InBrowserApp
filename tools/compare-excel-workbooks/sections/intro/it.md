## Come confrontare due cartelle di lavoro Excel

Scegli il file precedente in **Cartella di lavoro originale** e la versione più recente in **Cartella di lavoro aggiornata**. Il confronto inizia automaticamente. Controlla i fogli con lo stesso nome, compresi quelli nascosti, e confronta le celle con lo stesso indirizzo. Puoi usare file XLSX e XLSM senza caricarli online.

Filtra il rapporto per foglio o tipo di modifica. Seleziona **Scarica rapporto CSV completo** per esportare tutte le differenze, incluse quelle escluse dai filtri correnti. Il CSV separa le formule dai valori salvati e antepone un apostrofo al testo delle formule affinché i fogli di calcolo lo leggano come testo.

## Individuare una modifica alla formula anche se il totale è uguale

Prova l’esempio di budget. In `Budget!B4`, la formula originale è `=SUM(B2:B3)` e quella aggiornata è `=B2+B3`. Entrambe restituiscono `1500`, ma la formula è cambiata. Se una formula resta uguale ma cambia il suo risultato salvato, il rapporto segnala una modifica del valore. Una cella con entrambe le modifiche viene contata una sola volta, come modifica della formula.

I file Excel possono contenere un risultato salvato dall’ultimo calcolo. Questo strumento legge il risultato senza ricalcolare le formule. Se un risultato manca o non è aggiornato, ricalcola e salva le cartelle di lavoro in Excel prima di confrontarle di nuovo. Quando Excel memorizza una formula una sola volta per un intervallo di celle, il testo come `"Q1"` nella formula può essere scambiato per un riferimento di cella. Controlla in Excel le modifiche inattese a queste formule condivise.

## Cosa succede quando si spostano righe o fogli?

L’ordine dei fogli non conta. Un foglio rinominato appare come un foglio rimosso e uno aggiunto. Ciascuno viene elencato una sola volta. Lo strumento confronta le celle solo nei fogli presenti in entrambi i file. L’inserimento di una riga può modificare molti indirizzi. Per una tabella ordinata diversamente nei due file, usa [Confronta file Excel e CSV](../compare-excel-csv/) per abbinare i record per ID.

## Cosa comprende il confronto?

Il rapporto confronta i valori memorizzati e i relativi tipi, inclusi numeri e testo, oltre alle espressioni delle formule. Nell’anteprima le virgolette distinguono il testo dai numeri. Le date appaiono come i numeri seriali Excel sottostanti. Formattazione, grafici, commenti, macro, visibilità dei fogli e modifiche al layout sono esclusi dal confronto. I file protetti da password devono essere prima sbloccati. Apri una delle versioni nel [Visualizzatore XLSX](../xlsx-viewer/) per esaminarne il layout.
