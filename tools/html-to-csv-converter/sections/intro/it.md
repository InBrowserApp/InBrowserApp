## Estrai una tabella da una pagina web

Copia la tabella nel browser e incollala nella casella del codice sorgente. Se gli appunti contengono HTML, il convertitore usa quel markup. Se vedi solo testo semplice, copia l’elemento `<table>` dal codice della pagina o apri un file HTML UTF-8 salvato. Un indirizzo web da solo non carica la pagina.

Se ci sono più tabelle, scegline una. L’anteprima mostra fino a 10 righe. Copia o scarica per ottenere l’intera tabella selezionata, comprese le intestazioni. Il download include un contrassegno di ordine dei byte UTF-8 per aiutare i fogli di calcolo a riconoscere il testo in altre lingue.

## Come le celle diventano campi CSV

Ogni `<tr>` diventa una riga. Una cella contenente `Tè, verde` seguita da una quantità di `2` diventa `"Tè, verde","2"`. Le virgolette doppie all’interno di un valore vengono raddoppiate. Le interruzioni di riga da `<br>` restano nel campo tra virgolette. Usa l’[editor CSV](/it/tools/csv-editor/) per controllare o modificare singoli valori.

Una cella unita conserva il testo nella posizione in alto a sinistra. Le altre posizioni coperte da `rowspan` o `colspan` sono vuote. Le righe più corte vengono completate con campi vuoti. Le tabelle annidate sono elencate separatamente e il loro testo è escluso dalla tabella principale.

## Cosa viene esportato?

Il convertitore legge la struttura HTML localmente. Non esegue script, non recupera immagini e non applica CSS. Ignora gli elementi con l’attributo `hidden`. I link contribuiscono con il loro testo. Colori, formule e controlli interattivi non vengono riprodotti.

Ai valori che sembrano formule per fogli di calcolo viene anteposto un apostrofo. Controlla i dati non attendibili prima di aprirli e importa gli identificativi come testo per conservare gli zeri iniziali. Per la conversione inversa usa [CSV in tabella HTML](/it/tools/csv-to-html-table-converter/).
