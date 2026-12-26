## Esportare evidenziazioni e note Kindle in Markdown

Se il Kindle contiene un file `My Clippings.txt`, collegalo via USB e cerca nella cartella documents. Copia il file sul computer e aprilo qui. Il nome può variare in base alla lingua del dispositivo. Puoi anche iniziare incollando alcune voci complete.

Scegli un libro o mantieni selezionati tutti i libri. Copia il Markdown in una nota o salva il file `.md` in un vault Obsidian. Per controllare la resa, incolla il risultato nell’[anteprima Markdown](/it/tools/markdown-previewer/).

## Come vengono raggruppate le voci

Ogni blocco inizia con la riga del libro, seguita da una riga che inizia con un trattino e contiene di solito una posizione e una data. Dieci segni di uguale (`==========`) separano le voci. Per esempio, un ritaglio intitolato `Field Notes (A. Reed)` con il testo `Look for the tide line.` produce il titolo `## Field Notes (A. Reed)`, i metadati originali come elemento di elenco e la citazione `> Look for the tide line.`.

La riga completa del libro, incluso l’autore se presente, identifica il gruppo. I libri appaiono nell’ordine in cui vengono trovati per la prima volta. Per ogni libro sono mantenuti l’ordine del file, le voci ripetute e i segnalibri senza testo. I metadati restano nella lingua originale, quindi cambiare la lingua del dispositivo non richiede di tradurre date o posizioni.

## Perché un’evidenziazione può mancare

Controlla prima il file di origine. Potrebbe essere precedente alle ultime evidenziazioni o contenere un avviso sul limite di ritagli dell’editore. Il convertitore legge solo questo file locale e non può recuperare testo mancante o sincronizzare l’account Amazon. Un taccuino esportato in HTML o una tabella CSV usa un formato diverso.

Se a un blocco manca il titolo o la riga dei metadati, controlla i numeri dei blocchi indicati nel file originale. Conta i blocchi non vuoti a partire da 1. La punteggiatura Markdown viene sottoposta a escape quando necessario per evitare che il testo diventi formattazione. Controlla le note private prima di condividere un file o [convertirlo in PDF](/it/tools/markdown-to-pdf-converter/).
