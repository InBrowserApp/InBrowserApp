## Unire file di calendario ICS

Aggiungi uno o più file `.ics` da Google Calendar, Calendario Apple, Outlook o un’altra app di calendario. Controlla il numero di voci in ciascun file, poi scarica un unico file ICS con i calendari uniti. Se l’app ha esportato un archivio ZIP, estrailo prima di selezionare i file di calendario al suo interno. Prova l’esempio per vedere come la versione più recente di un evento sostituisce quella presente in un’esportazione precedente.

## Come vengono gestiti duplicati e aggiornamenti

Lo strumento riconosce gli eventi in base al loro identificatore univoco (UID) e, per un evento ricorrente, all’identificatore dell’occorrenza modificata. Viene conservata la copia con il numero di revisione più alto. A parità di revisione, viene scelta la copia con la data e l’ora di modifica più recenti. Se mancano, si usano la data e l’ora registrate nel file. Se il confronto dà lo stesso risultato, resta la prima copia nell’ordine dei file. Eventi con lo stesso titolo possono restare separati e ogni occorrenza modificata resta distinta dalla serie a cui appartiene.

## Conservare le date e gli orari originali

Il nuovo calendario conserva le date degli eventi che durano tutto il giorno, le regole di ricorrenza, le occorrenze modificate, i promemoria e le definizioni dei fusi orari incorporate e utilizzate dalle voci salvate. Se due voci da conservare usano definizioni in conflitto per lo stesso fuso orario, rimuovi uno dei file coinvolti prima di scaricare il risultato. In questo modo gli eventi mantengono il loro orario locale originale.

## Importare il calendario unificato

Usa **Impostazioni → Importazione ed esportazione** in Google Calendar oppure **File → Importa** in Calendario Apple. Per controllare prima il calendario unificato, aprilo nel [Visualizzatore di file ICS](../ics-calendar-viewer/). Lo strumento crea un nuovo file sul tuo dispositivo e lascia intatti i file di origine.
