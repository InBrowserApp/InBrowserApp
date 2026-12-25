## Quanto spazio occupa un’ora di audio?

Un’ora di PCM stereo a 48 kHz e 24 bit occupa **1036,8 MB** di dati audio. Con un bitrate totale di 128 kbps, un’ora di MP3 occupa circa **57,6 MB**. Per pianificare una sessione, seleziona **Tempo di registrazione** e inserisci lo spazio libero sul registratore o sulla scheda di memoria.

## Come calcolare la dimensione di un file WAV

Per il PCM non compresso, moltiplica i campioni al secondo per i bit memorizzati per campione e per il numero di canali. Moltiplica per la durata in secondi e dividi per otto per convertire i bit in byte.

`48000 × 24 × 2 × 3600 ÷ 8 = 1036800000` byte

Conta tutti i canali registrati. Quattro microfoni mono e un mix stereo separato fanno sei canali. Se il registratore memorizza 24 bit validi in un contenitore a 32 bit, scegli 32. Se hai già un file di esempio, controlla la codifica con il [visualizzatore di informazioni multimediali](/it/tools/media-info-viewer/).

## Per quanto tempo posso registrare?

Dividi i byte disponibili per i byte al secondo. Un GB decimale equivale a 1000 MB, mentre un GiB equivale a 1024 MiB. Un MiB contiene 1048576 byte. A 128 kbps, 1 GB permette circa **17 ore e 21 minuti** di registrazione, esclusi i dati aggiuntivi. Controlla i limiti di dimensione dei file e di sessione del registratore e lascia spazio per i metadati.

Per MP3, AAC o Opus, usa il bitrate totale di tutti i canali. Con bitrate variabile, la media dipende dall’audio. Anche FLAC varia in base al contenuto. Usa la media di una registrazione simile per stimarne la dimensione.
