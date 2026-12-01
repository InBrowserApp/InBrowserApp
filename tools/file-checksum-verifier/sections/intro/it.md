## Come verificare il checksum di un file

Scegli il programma di installazione, l’immagine ISO, l’archivio o il backup da controllare. Copia il checksum dalla pagina di rilascio o dal file dei checksum, incollalo in **Checksum pubblicato** e seleziona **Verifica checksum**. Lo strumento riconosce l’algoritmo e confronta il checksum con i byte del file. Legge il file sul dispositivo senza caricarlo.

## Quali formati posso incollare?

Sono accettati valori esadecimali MD5, SHA-1, SHA-256, SHA-384 e SHA-512, in maiuscolo o minuscolo. Puoi anche incollare una riga come `SHA256 (release.zip) = …` oppure il digest e il nome del file prodotti da `sha256sum`. Per un elenco come `SHA256SUMS`, lo strumento cerca la voce corrispondente al nome del file selezionato. Se hai rinominato il download, incolla solo la sua riga originale.

## Cosa significa se i checksum corrispondono?

La corrispondenza conferma che il file produce lo stesso digest del riferimento inserito. Per verificare un download, ottieni il riferimento dall’editore e preferisci SHA-256 o un algoritmo più robusto, se disponibile. MD5 e SHA-1 sono utili per confrontare file meno recenti con valori esistenti. Se l’editore firma i checksum, verifica la firma per accertare l’origine del riferimento. La [guida Ubuntu alla verifica dei download](https://ubuntu.com/tutorials/how-to-verify-ubuntu) spiega come funzionano insieme i due controlli.

## Perché i checksum non corrispondono?

Controlla che il riferimento riguardi la stessa versione, lo stesso sistema operativo e la stessa architettura. Confronta il file come scaricato, prima di estrarlo o modificarlo. Se il riferimento è corretto, scarica nuovamente il file dall’editore e ripeti la verifica. Se la differenza persiste, i byte scaricati sono ancora diversi dal riferimento.
