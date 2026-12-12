## Come unire file CSV con una sola intestazione

Scegli almeno due file CSV o TSV oppure trascinali insieme. La prima riga di ogni file fornisce i nomi delle colonne. L’anteprima mostra come vengono allineati i dati. Usa le frecce per cambiare l’ordine dei file, poi seleziona **Scarica CSV unito**. Le righe di ogni file mantengono l’ordine originale, inclusi i duplicati.

## E se le colonne sono in un ordine diverso?

Prova i report mensili. Gennaio contiene `Order ID,Item,Units`. Febbraio contiene `Item,Order ID,Region`. Il file combinato ha quattro colonne in questo ordine: `Order ID,Item,Units,Region`. I numeri degli ordini di febbraio finiscono sotto `Order ID`, anche se la colonna si è spostata. La regione di gennaio e le unità di febbraio restano vuote.

Le colonne appaiono nell’ordine in cui vengono incontrate per la prima volta. Gli spazi intorno a un’intestazione vengono ignorati, ma `SKU` e `sku` sono colonne distinte. Rinomina le intestazioni vuote o ripetute nell’[Editor CSV](../csv-editor/) prima dell’unione. Per risalire al report di origine di una riga, seleziona **Includi il nome del file di origine in ogni riga**. Viene aggiunta una colonna chiamata `source_file`, con un suffisso numerico se il nome è già in uso.

## Aggiungere righe o abbinare record per ID?

Aggiungi righe quando ogni file contiene un altro gruppo di record dello stesso tipo, come ordini di mesi diversi. Se un file contiene ordini e un altro i dati dei clienti, usa [Unisci file CSV per colonna](../join-csv-files/) per abbinarli tramite ID cliente. Per dividere il file combinato in parti più piccole da importare, usa il [Divisore CSV](../csv-splitter/).

## Quali formati CSV sono supportati?

Usa UTF-8 o UTF-16 con indicatore dell’ordine dei byte. Lo strumento rileva i separatori comuni, tra cui virgole, punti e virgola, tabulazioni e barre verticali. Se le virgole decimali confondono il rilevamento, inserisci `sep=;` su una riga a sé sopra l’intestazione per imporre il punto e virgola come separatore. Mantiene le interruzioni di riga tra virgolette all’interno di una cella e ignora le righe vuote. Il download è un file UTF-8 separato da virgole con indicatore dell’ordine dei byte. Valori come `00123` mantengono gli zeri nel CSV. Importa la colonna come testo per mantenere visibili gli zeri in un foglio di calcolo.

L’unione avviene nel browser. I valori delle celle vengono conservati, incluso il testo che un foglio di calcolo potrebbe eseguire come formula. Controlla i file provenienti da fonti sconosciute prima di aprire il risultato in un foglio di calcolo.
