## Come creare una tabella pivot da CSV

Incolla celle da Excel o Google Sheets, inclusa la riga di intestazione, oppure apri un file CSV o TSV UTF-8. Assegna un nome distinto a ogni colonna. Se le colonne non sono corrette, seleziona esplicitamente il separatore. Per usare una cartella di lavoro, [esporta prima un foglio come CSV](/it/tools/spreadsheet-data-export/).

Per un rapporto vendite, scegli **Regione** per le righe e **Articolo** per le colonne. Seleziona **Somma** e usa **Quantità** come valore. Se la regione Nord ha due ordini di tè da 2 e 5 unità e uno di caffè da 3, la riga mostra 7 per il tè, 3 per il caffè e 10 in totale. Scegli **Conta righe** per contare i tre ordini. Lascia le colonne non impostate per un risultato per regione.

## Come funzionano totali e celle vuote

Ogni totale usa i record originali. Ad esempio, un gruppo con valori 2 e 4 e uno con solo 12 hanno una media complessiva di **6**, calcolata come `(2 + 4 + 12) / 3`. La media delle due medie di gruppo darebbe erroneamente 7,5.

Il conteggio delle righe include record con valori vuoti. Somma, media, minimo e massimo saltano i valori vuoti. Un risultato vuoto indica che nessun record ha contribuito. Uno zero è un risultato calcolato. Le etichette di gruppo vuote formano un gruppo a sé. Maiuscole e minuscole sono distinte e i gruppi appaiono nell’ordine di prima comparsa.

## Copia o scarica il riepilogo

Scegli il punto o la virgola decimale usati dai numeri. Rimuovi prima separatori delle migliaia, simboli di valuta e unità. Le medie sono arrotondate a 12 cifre significative. Copia la tabella come testo separato da tabulazioni per un foglio di calcolo o scarica un CSV UTF-8. L’esportazione contiene valori senza formule. Alle etichette che potrebbero avviare formule viene anteposto un apostrofo.

I dati restano in questo browser. Il limite di input è 256 KiB, 100 colonne e 50.000 celle. Se ci sono troppi gruppi, prova un campo meno dettagliato o filtra i dati nell’[editor CSV](/it/tools/csv-editor/).
