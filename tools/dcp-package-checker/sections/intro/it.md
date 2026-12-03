## Controllare una cartella DCP prima della consegna o dell’ingest

Seleziona **Scegli cartella DCP** e indica la cartella che contiene `ASSETMAP` o `ASSETMAP.xml`. Lo strumento usa l’AssetMap per associare gli identificativi delle risorse ai relativi percorsi, legge le distinte dei file (PKL) e le playlist di composizione (CPL) e segnala file mancanti o dimensioni che non corrispondono. La lettura dei file XML e delle dimensioni avviene sul tuo dispositivo.

Apri una composizione dall’elenco per consultare il titolo del programma, la durata, il numero di rulli e le lingue audio dichiarate nella CPL. La durata si calcola dalla frequenza di montaggio (edit rate) e dalla durata riproducibile di ciascun rullo. Se la playlist non indica le lingue audio, lo strumento segnala che non sono state dichiarate.

## Come consultare un singolo file CPL XML

Seleziona **Apri CPL XML** se hai ricevuto solo la playlist di composizione o se ti basta controllare le informazioni sul programma. Apri l’intera cartella DCP per seguire i riferimenti alle risorse e confrontare le dimensioni dei file. Sono supportati i manifest SMPTE e Interop.

## Perché un DCP supplementare può segnalare risorse mancanti?

Un file versione (VF) può rimandare a risorse video, audio o sottotitoli della versione originale (OV). Se hai ricevuto un VF, verifica quale OV richiede e assicurati di avere entrambi per l’ingest. Se il pacchetto deve essere autonomo, comunica al mittente il percorso mancante o l’identificativo della risorsa, così potrà inviarti il file corrispondente.

Il controllo della cartella riguarda i riferimenti nei manifest, la presenza dei file e le dimensioni dichiarate. Per verificare gli hash, le KDM e la compatibilità di riproduzione serve uno strumento di verifica DCP completo o una prova di ingest.
