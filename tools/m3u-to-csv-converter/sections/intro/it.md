## Trasformare una playlist in foglio di calcolo

Apri un file M3U o M3U8 UTF-8 per controllare le prime dieci voci. Scarica il CSV per ordinare i brani per durata, controllare percorsi duplicati o confrontare gruppi di canali in Excel o LibreOffice. Ogni riga non vuota che non inizia con `#` fornisce una posizione. Ordine e ripetizioni sono conservati.

Per esempio, se `#EXTINF:183,Evening walk` è seguito da `Music/walk.flac`, la riga contiene il titolo Evening walk, quel percorso relativo e una durata di 183 secondi. Un percorso senza metadati lascia titolo e durata vuoti. Usa il [convertitore percorsi M3U](/it/tools/m3u-path-converter/) per aggiornare le cartelle dopo uno spostamento.

## Quali campi IPTV sono inclusi?

Il CSV usa sette colonne. A `title`, `location`, `group` e `duration_seconds` seguono `tvg-id`, `tvg-name` e `tvg-logo`. I titoli possono contenere virgole. Una durata negativa come `-1` indica lunghezza sconosciuta e lascia vuota la durata. Gli URL dei loghi sono esportati come testo.

Il convertitore legge `group-title` su una voce e supporta `#EXTGRP` per una serie di canali. Una direttiva di gruppo vuota o un titolo esplicito termina il gruppo precedente. Opzioni del lettore e altri commenti sono omessi. Un manifesto HLS con direttive `#EXT-X-` descrive un flusso e non può essere convertito qui. Un canale di una playlist ordinaria può comunque puntare a un URL HLS.

## Aprire il CSV in Excel

Importa il CSV come UTF-8 con delimitatore virgola. Imposta le colonne ID e posizione come testo per mantenere gli zeri iniziali ed evitare conversioni automatiche. Le celle simili a formule sono protette con un apostrofo. Controlla percorsi privati e token di accesso prima di condividere. I file restano nel browser e gli indirizzi multimediali non vengono contattati.

Usa l’[editor CSV](/it/tools/csv-editor/) per rimuovere colonne sensibili o il [convertitore CSV in XLSX](/it/tools/csv-to-xlsx-converter/) per creare una cartella di lavoro.
