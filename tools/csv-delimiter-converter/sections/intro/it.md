## Come cambiare il separatore di un CSV senza dividere le celle

Incolla una tabella o apri un file CSV, TSV o di testo. Controlla il separatore di ingresso e il numero di colonne. Se il file usa la virgola decimale o contiene diversi segni di punteggiatura, scegli manualmente il separatore di ingresso. Il rilevamento automatico può sbagliare, soprattutto se i dati occupano una sola riga o colonna. Per i file TSV il convertitore usa la tabulazione, a meno che il file indichi un altro separatore o tu ne scelga uno diverso.

Scegli il separatore di uscita richiesto dal programma di destinazione. In modalità automatica, il convertitore trasforma i CSV separati da virgole in TSV. Se i dati di partenza sono separati da tabulazioni, punti e virgola o barre verticali, usa le virgole. Copia il testo convertito o scarica il file. Il browser elabora i dati in locale.

## Come passare dal punto e virgola alla virgola in un file esportato da Excel

Alcune impostazioni internazionali prevedono la virgola come separatore decimale e il punto e virgola come separatore tra le colonne. Ad esempio, la riga `001;"Lee, Sam";12,50` diventa `001,"Lee, Sam","12,50"` in un CSV separato da virgole. Il nome e il prezzo restano ciascuno nella propria cella. Sostituire a mano tutte le virgole o tutti i punti e virgola può alterare i valori.

Il convertitore conserva la prima riga, i campi vuoti, le righe vuote e le interruzioni di riga nelle celle racchiuse tra virgolette. Se un campo racchiuso tra virgolette contiene virgolette doppie, le raddoppia. Può anche racchiudere tra virgolette le celle che contengono altri separatori comuni o spazi iniziali o finali. Durante la conversione, numeri, date e formule restano in formato testo.

## Cosa controllare prima dell’importazione

I file scaricati usano la codifica UTF-8. Una direttiva di Excel come `sep=;` all’inizio del file imposta il separatore di ingresso e viene omessa dal risultato. Per i file di ingresso usa UTF-8 oppure UTF-16 con indicatore dell’ordine dei byte (BOM). Anche quando il separatore di uscita è la tabulazione, il convertitore usa le virgolette secondo le regole del formato CSV. Verifica che il programma di importazione supporti i campi tra virgolette.

Quando aprono file di testo, i programmi per fogli di calcolo possono eliminare gli zeri iniziali o eseguire le formule. Importa gli identificativi come testo e controlla i valori di provenienza incerta prima di aprirli in un foglio di calcolo. Usa l’[Editor CSV](/it/tools/csv-editor/) per modificare singole celle, il [Convertitore da CSV / TSV a XLSX](/it/tools/csv-to-xlsx-converter/) per creare una cartella di lavoro di Excel o il [Convertitore di elenchi separati da virgole](/it/tools/comma-separated-list-converter/) per convertire un unico elenco.
