## Convertire istruzioni INSERT in CSV

Incolla una o più istruzioni `INSERT INTO` o apri un file SQL UTF-8. La conversione avviene nel browser senza connessione a un database. L’anteprima si aggiorna durante la modifica. Copia o scarica il CSV completo per esaminare i dati iniziali in un foglio di calcolo.

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

L’elenco colonne fornisce l’intestazione. Senza di esso il CSV inizia con la prima riga di dati. Mantieni coerenti tabella, schema facoltativo, ordine delle colonne e virgolette degli identificatori. Separa le istruzioni con un punto e virgola.

## Quale SQL posso usare?

Usa `INSERT INTO … VALUES` semplice con numeri decimali, booleani, `NULL` e stringhe tra apici singoli. Raddoppia un apostrofo nella stringa. Virgole e interruzioni di riga nelle stringhe restano nello stesso campo. Le barre inverse nelle stringhe ordinarie sono letterali. Per le stringhe di escape PostgreSQL sono supportate solo barre inverse doppie e apostrofi con escape. Usa virgolette doppie o backtick per identificatori con spazi.

Lo strumento legge righe letterali. Non esegue query, valuta funzioni, applica valori predefiniti o ripristina dump. Rimuovi prima definizioni dello schema e altre istruzioni. Per un database SQLite reale apri il [visualizzatore SQLite](/it/tools/sqlite-viewer/). Per generare istruzioni da righe usa [CSV a SQL INSERT](/it/tools/csv-to-sql-insert-converter/).

## NULL, testo e formule nei fogli di calcolo

Per impostazione predefinita SQL `NULL` e stringa vuota producono entrambi un campo vuoto. L’opzione NULL scrive `NULL` per valori mancanti, che appare uguale alla stringa letterale `'NULL'`. CSV non memorizza i tipi del database.

La protezione aggiunge un apostrofo al testo che potrebbe attivare formule. Disattivala solo per dati attendibili se serve il testo originale. Importa gli identificatori come testo per mantenere zeri iniziali e numeri lunghi. L’[editor CSV](/it/tools/csv-editor/) aiuta a controllare i campi esportati.
