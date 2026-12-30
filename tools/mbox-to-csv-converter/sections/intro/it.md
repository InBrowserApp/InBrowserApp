## Esportare una casella di posta in un foglio di calcolo

Scegli un file MBOX per creare un indice consultabile della posta. L’anteprima mostra fino a dieci messaggi. Scarica il CSV per filtrare l’intera casella per mittente o trovare tutte le risposte con un determinato oggetto. Ogni messaggio occupa una riga nell’ordine del file, anche quando più messaggi appartengono alla stessa conversazione.

- **Gmail:** Estrai l’archivio Google Takeout e scegli un file `.mbox` nella cartella Mail.
- **Thunderbird:** Per una cartella MBOX, seleziona il file chiamato, per esempio, `Inbox`. Il corrispondente `Inbox.msf` è solo un indice.
- **Apple Mail:** Apri la cartella `.mbox` esportata e scegli il file chiamato `mbox`.

## Cosa contiene il CSV

I cinque nomi delle colonne restano uguali in tutte le lingue. `Date` conserva il testo dell’intestazione e il relativo fuso orario. `From` e `To` contengono nomi e indirizzi. `Subject` contiene l’oggetto decodificato e `Message-ID` può aiutare a identificare copie della stessa email. I valori mancanti rimangono vuoti. Per esempio, un messaggio inviato a due persone riporta entrambi i destinatari in una sola cella.

Importa il file come UTF-8 con la virgola come separatore. Scegli colonne di testo per conservare le date come sono scritte. Un apostrofo protegge il testo che potrebbe essere interpretato come formula del foglio di calcolo. Il CSV può comunque rivelare indirizzi e oggetti privati.

Confronta il totale con il numero di singoli messaggi nel programma di posta. Un separatore danneggiato può nascondere un messaggio. Il convertitore legge fino a 64 KiB di intestazioni per messaggio.

Il corpo dei messaggi e gli allegati sono esclusi. Per leggere l’intera email, usa il [visualizzatore MBOX](../mbox-viewer/). Per file EML, EMLX o MSG separati, usa il [convertitore da email a CSV](../email-to-csv-converter/).
