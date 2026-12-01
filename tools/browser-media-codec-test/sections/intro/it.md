## Verificare riproduzione e registrazione nel browser

Apri **Video** o **Audio** per confrontare i formati multimediali più comuni. Ogni riga mostra il tipo MIME esatto usato per le verifiche. **Riproduzione** chiede al lettore multimediale HTML del browser se può riprodurre quella combinazione. **Registrazione** chiede a MediaRecorder se supporta la stessa combinazione come formato di uscita. Il test interroga il browser di questo dispositivo senza caricare un video, aprire un file o richiedere accesso alla videocamera o al microfono.

Per esempio, un browser può riprodurre audio MP3 e registrare in WebM con Opus. Se stai scegliendo un formato di registrazione per il web, confronta la colonna **Registrazione** nei browser da supportare. Se un file non si apre, comincia da **Riproduzione**.

## Verificare un contenitore e un codec specifici

Un contenitore come MP4 o WebM può includere tracce video e audio diverse. Il parametro facoltativo `codecs` descrive le tracce con più precisione dell’estensione del file. Per verificare un WebM con video VP9 e audio Opus, inserisci `video/webm; codecs="vp9,opus"` in **Verifica un tipo MIME** e seleziona **Verifica**. Per identificare le tracce di un file esistente, usa il [Visualizzatore di informazioni audio e video](../media-info-viewer/).

## Interpretare i risultati

- **Probabile** indica che il browser prevede di poter riprodurre il tipo indicato. **Incerto** indica che servono più informazioni, spesso sulle tracce o sul profilo del codec.
- **Supportato** nella colonna **Registrazione** significa che MediaRecorder dichiara di poter produrre il formato indicato. **Non disponibile** significa che il browser non rende disponibile la verifica per la registrazione.
- **Non supportato** significa che il browser dichiara di non supportare il tipo MIME richiesto in quella colonna. Se inserisci un tipo personalizzato, controlla che sia scritto correttamente e verifica l’elenco dei codec.

La risposta del browser vale per il tipo visualizzato. La verifica della registrazione può riconoscere un codec senza controllare tutti i dettagli del profilo o del livello. Il profilo esatto del codec, la risoluzione, la profondità di bit, il sistema operativo e l’hardware disponibile possono influire su un file o una registrazione reale. Se un file di tipo supportato dà problemi, esaminane le tracce e prova a riprodurlo sul browser e sul dispositivo di destinazione.
