## Dividere un file CSV per dimensione o numero di righe

Scegli **Dimensione file** quando un modulo di caricamento limita la dimensione di ogni CSV. Scegli **Numero di righe** quando il programma di importazione limita il numero di record. Seleziona **Dividi CSV**, scarica lo ZIP ed estrai i file numerati prima di importarli in ordine.

## Come dividere un CSV in file di massimo 5 MB

Imposta **Dimensione massima per CSV** su `5` e seleziona **MB**. Ogni file estratto può contenere fino a 5.000.000 di byte. Per un limite di 500 KB, seleziona **KB** e inserisci `500`. Un KB equivale a 1.000 byte. Il limite si applica a ogni CSV prima della compressione, quindi lo ZIP può essere più grande o più piccolo.

Ogni parte include l’intestazione. Lo strumento conta i byte effettivamente codificati, incluse le virgolette, le terminazioni di riga, l’eventuale indicatore dell’ordine dei byte e la direttiva del separatore, se presente. Quando il record successivo supererebbe il limite, avvia un nuovo file. Una nota lunga può far sì che una parte contenga meno righe di un’altra. Se un record e la sua intestazione non entrano in una parte vuota, il messaggio indica la riga di dati e i byte necessari. Aumenta il limite o modifica la riga prima di riprovare.

## Esempio con 2.500 righe di dati

Imposta il limite a 1.000 per dividere `orders.csv` in `orders-part-1.csv`, `orders-part-2.csv` e `orders-part-3.csv`. Le tre parti contengono rispettivamente 1.000, 1.000 e 500 righe di dati. Ogni file contiene anche l’intestazione originale e può essere importato singolarmente. Se il programma di importazione include l’intestazione nel conteggio, sottrai una riga dal suo limite prima di dividere il file.

## Intestazioni, celle su più righe e formati dei file

Il primo record viene usato come intestazione. Le righe vuote e gli a capo nei campi tra virgolette vengono gestiti secondo il formato CSV. Un indirizzo di consegna o una nota su più righe in una cella tra virgolette rimangono nella stessa riga di dati. I valori come `00123` restano invariati nel testo, anche se un foglio di calcolo li mostra come numeri.

Lo strumento mantiene il delimitatore e la codifica di origine dei file UTF-8 e dei file UTF-16 con indicatore dell’ordine dei byte (BOM). L’elaborazione del CSV e dello ZIP avviene nel browser. Usa l’[Editor CSV](../csv-editor/) per controllare le intestazioni delle colonne o modificare un record lungo. Per riunire le parti, usa [Unire file CSV](../merge-csv-files/) mantenendo i file in ordine numerico.
