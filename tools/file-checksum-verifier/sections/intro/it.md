## Come verificare il checksum di un file

Scegli il programma di installazione, l’immagine ISO, l’archivio o il backup da controllare. Copia il checksum dalla pagina di rilascio o dal file dei checksum, incollalo in **Checksum pubblicato** e seleziona **Verifica checksum**. Lo strumento riconosce l’algoritmo e confronta il checksum con i byte del file. Legge il file sul dispositivo senza caricarlo.

## Quali formati posso incollare?

Sono accettati valori esadecimali MD5, SHA-1, SHA-256, SHA-384 e SHA-512, in maiuscolo o minuscolo. Puoi anche incollare una riga come `SHA256 (release.zip) = …` oppure il digest e il nome del file prodotti da `sha256sum`. Per un elenco come `SHA256SUMS`, lo strumento cerca la voce corrispondente al nome del file selezionato. Se hai rinominato il download, incolla solo la sua riga originale.

## Verificare una cartella con SHA256SUMS

Seleziona **Più file** e scegli la cartella contenente i download. Apri il file UTF-8 dei checksum dell’editore o incolla l’elenco, poi seleziona **Verifica file**. Puoi anche selezionare singoli file se l’elenco contiene solo nomi di file. L’elaborazione avviene nel browser.

Ad esempio, se l’elenco contiene `images/disk.iso` e `docs/guide.pdf`, scegli la cartella che contiene sia `images` sia `docs`. I percorsi distinguono maiuscole e minuscole e usano barre oblique. Il prefisso `./` è facoltativo. I file con lo stesso nome in cartelle diverse vengono verificati separatamente. Le righe vuote e i commenti che iniziano con `#` vengono ignorati.

Il rapporto elenca un risultato per ogni percorso e algoritmo. Una voce mancante indica che nessun file selezionato corrisponde al percorso. Un file illeggibile non è stato verificato. I file fuori dall’elenco vengono conteggiati e ignorati, incluso il file dei checksum stesso se selezionato. Usa **Mostra solo problemi** per esaminare le differenze o **Scarica rapporto CSV** per ottenere tutti i checksum elencati e i valori calcolati.

## Cosa significa se i checksum corrispondono?

La corrispondenza conferma che il file produce lo stesso digest del riferimento inserito. Per verificare un download, ottieni il riferimento dall’editore e preferisci SHA-256 o un algoritmo più robusto, se disponibile. MD5 e SHA-1 sono utili per confrontare file meno recenti con valori esistenti. Se l’editore firma i checksum, verifica la firma per accertare l’origine del riferimento. La [guida Ubuntu alla verifica dei download](https://ubuntu.com/tutorials/how-to-verify-ubuntu) spiega come funzionano insieme i due controlli.

## Perché i checksum non corrispondono?

Controlla che il riferimento riguardi la stessa versione, lo stesso sistema operativo e la stessa architettura. Confronta il file come scaricato, prima di estrarlo o modificarlo. Se il riferimento è corretto, scarica nuovamente il file dall’editore e ripeti la verifica. Se la differenza persiste, i byte scaricati sono ancora diversi dal riferimento.
