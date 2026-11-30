## Come convertire CSV in Parquet

Trascina un file CSV in UTF-8 oppure seleziona **Scegli file CSV**. Il convertitore rileva i delimitatori più comuni, come virgole, punti e virgola, tabulazioni e barre verticali. Se necessario, correggi il delimitatore dal menu. Lascia attiva l’opzione dell’intestazione per usare la prima riga come nomi delle colonne. Disattivala se la prima riga contiene dati. Puoi provare la conversione con il file di esempio.

Controlla i tipi delle colonne e i valori di esempio, quindi seleziona **Scarica Parquet**. Otterrai un file Apache Parquet con compressione Snappy. Puoi interrogarlo con DuckDB oppure leggerlo in Python con pandas e PyArrow. Parquet organizza i dati per colonna, così i motori di analisi possono leggere solo le colonne richieste da una query.

## Tipi delle colonne e zeri iniziali

Il CSV memorizza i valori come testo. Il convertitore esamina tutte le righe di dati e suggerisce un tipo Parquet per ogni colonna. I tipi disponibili sono testo, intero con segno a 64 bit, numero a doppia precisione, booleano (`true` o `false`) e data di calendario in formato ISO (`YYYY-MM-DD`). I campi vuoti e le celle mancanti diventano `null`. Per ogni colonna puoi scegliere Testo oppure un altro tipo disponibile compatibile con i suoi valori.

Le sequenze di cifre con zeri iniziali vengono trattate come Testo per impostazione predefinita. Mantieni questo tipo per CAP, codici prodotto e identificatori cliente. Un valore come `00123` rimarrà `00123`. Il tipo Intero lo memorizza come `123`. La doppia precisione può arrotondare i valori decimali. Se ti serve conservare la rappresentazione originale, scegli Testo.

## Elaborazione locale e conversione da Parquet a CSV

Un worker in background legge e converte il file nel browser, senza inviarlo a un server. La dimensione massima del file dipende dalla memoria disponibile nel browser. Apri il Visualizzatore Parquet dal link per controllare lo schema di output, sfogliare le righe o esportare l’intero file Parquet in CSV.
