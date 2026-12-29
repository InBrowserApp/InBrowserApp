## Come esportare la cronologia di ascolto Spotify in Excel

Richiedi i tuoi dati dalle impostazioni sulla privacy dell’account Spotify. I dati dell’account includono la cronologia di ascolto recente. Per le riproduzioni più vecchie, richiedi la cronologia di ascolto estesa. Apri qui lo ZIP scaricato oppure seleziona insieme i file JSON della cronologia. Cerca nomi come `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json` e `Streaming_History_Audio_2023-2024_0.json`.

Scarica il CSV e aprilo in Excel o Google Sheets. Se tutto appare in una colonna, importalo come UTF-8 con la virgola come delimitatore. Ogni riproduzione ha una riga, comprese le ripetizioni e quelle di zero millisecondi. Usa un’esportazione alla volta per evitare di contare due volte download sovrapposti.

## Che cosa significa una riga?

La data e l’ora indicano quando è finito l’ascolto in UTC, con precisione al minuto nell’esportazione standard. La durata indica il tempo effettivo di ascolto, indipendentemente dalla lunghezza del brano. Ad esempio, `90000` millisecondi equivalgono a 90 secondi. Per confrontare gli artisti, filtra la colonna `type` per `track` così da escludere i podcast. In una tabella pivot raggruppa per `artist_or_show`, somma i valori di `ms_played` e dividi per `3600000` per ottenere le ore.

## Campi vuoti e privacy

Se un dato manca o ha un formato non valido, la cella resta vuota. I record senza un’ora di fine valida o un numero intero non negativo di millisecondi vengono ignorati. Il CSV omette i campi relativi ad account, indirizzo IP, dispositivo e posizione. Rivela comunque abitudini di ascolto, quindi controllalo prima di condividerlo. Un apostrofo protegge il testo che un foglio di calcolo potrebbe interpretare come formula.

Per classifiche e totali mensili, usa [Statistiche di ascolto Spotify](../spotify-listening-stats/). Per salvare una cartella di lavoro Excel, usa [Convertitore da CSV / TSV a XLSX](../csv-to-xlsx-converter/).
