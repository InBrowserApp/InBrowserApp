## Dividere un file CSV per numero di righe

Usa questo strumento se il programma di importazione accetta solo un certo numero di righe per file. Scegli o trascina un CSV, inserisci il limite in **Righe di dati per file**, poi seleziona **Dividi CSV**. Scarica ed estrai l’archivio ZIP prima di importare in ordine i file CSV numerati.

## Esempio con 2.500 righe di dati

Imposta il limite a 1.000 per dividere `orders.csv` in `orders-part-1.csv`, `orders-part-2.csv` e `orders-part-3.csv`. Le tre parti contengono rispettivamente 1.000, 1.000 e 500 righe di dati. Ogni file contiene anche l’intestazione originale e può essere importato singolarmente. Se il programma di importazione include l’intestazione nel conteggio, sottrai una riga dal suo limite prima di dividere il file.

## Intestazioni, celle su più righe e formati dei file

Il primo record viene usato come intestazione. Le righe vuote e gli a capo nei campi tra virgolette vengono gestiti secondo il formato CSV. Un indirizzo di consegna o una nota su più righe in una cella tra virgolette rimangono nella stessa riga di dati. I valori come `00123` restano invariati nel testo, anche se un foglio di calcolo li mostra come numeri.

Lo strumento mantiene il delimitatore e la codifica di origine dei file UTF-8 e dei file UTF-16 con indicatore dell’ordine dei byte (BOM). L’elaborazione del CSV e dello ZIP avviene nel browser. Usa l’[Editor CSV](../csv-editor/) per controllare le intestazioni delle colonne o ispezionare un file prima di dividerlo. Per unire tabelle abbinando le righe in base a una colonna, usa [Unisci file CSV per colonna](../join-csv-files/).
