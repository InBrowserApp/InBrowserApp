## Come comprimere un file in .gz

Scegli un file o trascinalo nel riquadro tratteggiato. La compressione inizia automaticamente. Confronta le dimensioni e scarica il risultato. Ad esempio, `access.log` diventa `access.log.gz`. Il file originale rimane intatto.

Gzip è senza perdita di dati. La decompressione ripristina ogni byte, comprese le terminazioni di riga e la codifica originale del testo. Il nome del file scaricato mantiene l’estensione originale, ma questo strumento non incorpora il nome del file di origine nell’intestazione gzip. Per aprire un file `.gz`, usa il [visualizzatore di archivi](/it/tools/archive-viewer/) o esegui `gunzip access.log.gz` in un terminale.

## Quando gzip fa risparmiare spazio?

Log, esportazioni CSV, JSON e risorse web contengono spesso testo ripetuto. Gzip usa DEFLATE per codificare in modo efficiente le sequenze ripetute. Se un CSV da 10 MB viene compresso a 2 MB, risparmi 8 MB, cioè l’80%. Un file molto piccolo può aumentare di dimensioni perché gzip aggiunge un’intestazione e una parte finale. Immagini JPEG, video e archivi ZIP sono già compressi e spesso si riducono molto poco.

I file vengono elaborati localmente. Il browser ha bisogno di spazio per il risultato compresso, quindi file molto grandi possono superare le risorse disponibili sul dispositivo.

## Gzip, ZIP o TAR.GZ?

Usa gzip quando un servizio richiede un singolo file `.gz`. Per condividere più file con i loro nomi e cartelle, usa il [creatore ZIP](/it/tools/zip-creator/). Per ottenere un file `.tar.gz`, raccogli prima i file in un archivio TAR, poi comprimi qui il file `.tar`. Rinominare un file ZIP in `.gz` non lo converte.
