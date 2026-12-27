## Controllare un CSV prima di importarlo

Incolla celle da un foglio di calcolo o apri un file CSV o TSV UTF-8. Conferma il separatore e disattiva l’opzione di intestazione se la prima riga contiene dati. Il profilo comprende tutte le righe di dati accettate, fino a 256 KiB, 100 colonne e 50.000 celle incluse le intestazioni. Le righe vuote vengono ignorate. Una riga con separatori ma senza valori viene comunque conteggiata.

## Valori distinti e valori presenti una volta

Una colonna contiene `A7`, `B8`, `A7` e una cella vuota. Le celle vuote sono **1 su 4 (25%)**. Ci sono **2 valori distinti**, perché A7 conta una volta in quel totale. Solo **1 valore compare una volta**: B8. Espandi la colonna per vedere i cinque valori non vuoti più frequenti; a parità di frequenza vale l’ordine di prima apparizione.

I valori sono confrontati come testo esatto. `01` e `1` sono diversi, come le lettere maiuscole e minuscole. Gli spazi vengono conservati, quindi una cella con soli spazi non è vuota. Anche `NULL` e `N/A` sono conteggiati come testo.

## Questa colonna può essere una chiave?

Prima di [unire file CSV](/it/tools/join-csv-files/), verifica se il numero di valori distinti è uguale al numero di righe di dati. In tal caso ogni riga ha un valore non vuoto diverso nella colonna. ID ripetuti possono essere validi in una cronologia ordini. Esaminali nell’[editor CSV](/it/tools/csv-editor/) prima di [rimuovere i duplicati](/it/tools/csv-duplicate-remover/).

Copia o scarica il riepilogo per condividere i conteggi senza valori di esempio. Il report include i nomi delle colonne: controlla che non contengano informazioni sensibili prima di condividerlo.
