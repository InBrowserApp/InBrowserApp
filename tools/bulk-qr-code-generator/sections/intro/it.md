## Come generare codici QR da un elenco o da un foglio di calcolo

Incolla un link, un numero di biglietto o un codice di inventario per riga. Per dare un nome ai file, copia insieme due colonne da Excel o Fogli Google. Inserisci nella prima colonna il nome del file e nella seconda il contenuto da leggere con la scansione. Escludi la riga delle intestazioni. La tabulazione tra le due celle separa il nome dal valore.

Ad esempio, se la prima riga contiene `Desk 7` e `https://example.org/7`, il primo file PNG si chiamerà `001-Desk 7.png`. La scansione restituisce solo l’URL. Se incolli una sola colonna di valori, ottieni file numerati come `001.png`. La numerazione distingue anche i file con lo stesso nome. Il generatore ignora le righe vuote e sostituisce i caratteri non sicuri nei nomi dei file.

## Meglio PNG o SVG?

Le immagini PNG misurano 768 × 768 pixel e sono adatte a documenti e presentazioni. Scegli SVG per ridimensionare i codici in fase di stampa mantenendo i bordi nitidi. Conserva il margine bianco intorno a ogni codice. Per preparare un foglio da stampare con le didascalie, usa [Etichette con codici a barre e QR in serie](/it/tools/bulk-barcode-label-generator/).

## Controlla i codici prima di condividerli

I codici QR generati sono statici. Il browser codifica direttamente il testo inserito senza aprire i link né creare reindirizzamenti. Per cambiare l’indirizzo codificato devi generare una nuova immagine. Chiunque abbia l’immagine può leggere il contenuto del codice.

Per limitare l’uso della memoria puoi elaborare fino a 500 righe alla volta. Inserisci ogni valore su una sola riga, senza tabulazioni al suo interno. Con il livello M di correzione degli errori, il limite è di 2.331 byte per codice. In UTF-8 ogni carattere non ASCII può occupare più byte. I valori più brevi producono codici meno densi. Prima di stampare tutti i codici, usa il [Lettore di codici QR](/it/tools/qr-code-reader/) per provarne alcuni nelle dimensioni definitive.
