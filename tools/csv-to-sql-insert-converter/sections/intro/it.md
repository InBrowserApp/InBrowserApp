## Convertire righe CSV in istruzioni SQL INSERT

Incolla i dati o apri un file CSV o TSV locale con codifica UTF-8. Scegli SQLite o PostgreSQL, indica la tabella di destinazione e seleziona **Genera SQL**. Il convertitore accetta virgole, punti e virgola o tabulazioni. Scegli tu il separatore se il rilevamento automatico ne seleziona un altro. Visualizza l’anteprima delle istruzioni `INSERT` generate, copiale o scarica un file `.sql`. La conversione avviene nel browser.

## Adattare i dati a una tabella esistente

Inserisci il nome della tabella come appare nel database. Puoi indicare anche lo schema a cui appartiene, per esempio `public` in PostgreSQL. Se la prima riga del CSV contiene i nomi delle colonne, quei nomi determinano dove viene inserito ciascun campo. Se il file non ha intestazioni, disattiva l’opzione e disponi i campi nell’ordine delle colonne della tabella di destinazione. Tutti i record di dati devono avere lo stesso numero di campi.

## Conservare i valori di testo e gestire i campi vuoti

Il convertitore inserisce ciascun campo tra apici ed esegue l’escape dei caratteri necessari, anche per valori come `0012`, nomi come `O'Connor` e testo con interruzioni di riga. I tipi delle colonne di destinazione determinano come il database memorizza questi valori. In una colonna di testo, `0012` mantiene gli zeri iniziali. Per impostazione predefinita, i campi vuoti diventano stringhe vuote. Attiva **Inserisci NULL nei campi vuoti** per inserire invece il valore SQL `NULL`.
