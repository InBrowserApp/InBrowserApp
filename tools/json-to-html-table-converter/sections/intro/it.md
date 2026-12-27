## Convertire un array JSON in una tabella HTML

Incolla un array di oggetti o apri un file JSON in UTF-8. Ogni oggetto diventa una riga e ogni campo un’intestazione di colonna. Se una risposta API racchiude l’elenco in un campo come `data`, usa il [formattatore JSON](../json-formatter/) per trovare e copiare solo l’array.

Ad esempio, `[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` produce due righe e tre colonne. Il punteggio di Maya resta `0`. Il punteggio mancante di Leo lascia una cella vuota. Un `null` esplicito appare come testo. Gli ID numerici lunghi mantengono tutte le cifre.

## Come i campi annidati diventano colonne

Con l’espansione attiva, `{"contact":{"city":"Oslo"}}` crea una colonna chiamata `contact.city`. Un punto letterale nel nome di un campo viene preceduto da una barra inversa per distinguere i due percorsi. Disattiva l’espansione per mantenere ogni oggetto annidato come JSON compatto. Gli array restano sempre in una sola cella.

## Copiare la tabella o scaricare una pagina

Controlla l’anteprima, poi copia il frammento `<table>` nel codice sorgente HTML di un rapporto o di un articolo del blog. Le intestazioni di colonna usano `<th scope="col">` affinché gli screen reader possano associarle alle celle di dati. Il convertitore scrive `A&B` come `A&amp;B`, tratta i tag come testo e trasforma le interruzioni di riga in `<br>`. Il CSS del sito ne controlla l’aspetto.

Scarica il file HTML autonomo per aprirlo direttamente nel browser. Per un README usa [JSON in tabella Markdown](../json-to-markdown-table-converter/). Per le celle di un foglio di calcolo usa [CSV in tabella HTML](../csv-to-html-table-converter/).

La conversione avviene in locale. I limiti sono 64 KiB di dati UTF-8 in ingresso, 50 colonne e 2.000 celle di dati, comprese quelle vuote.
