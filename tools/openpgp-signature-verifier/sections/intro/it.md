## Come verificare la firma PGP o GPG di un file

Scegli il file scaricato e poi la sua **Firma separata**. I nomi dei file di firma terminano comunemente in `.asc`, `.sig` o `.gpg`. In **Chiave pubblica** seleziona il file della chiave pubblica dell’autore oppure incollane il testo con armatura ASCII. Scegli **Verifica firma**. Il browser elabora localmente tutti e tre gli input.

## Trovare la firma corrispondente al file

Una firma separata è un file OpenPGP distinto, ad esempio `release.tar.gz.asc` accanto a `release.tar.gz`. Seleziona la stessa versione e piattaforma per entrambi i file. Il comando GnuPG corrispondente è `gpg --verify release.tar.gz.asc release.tar.gz`. Le firme in modalità testo normalizzano le terminazioni di riga durante la verifica. Usa il download originale così come fornito.

## Controllare il firmatario e l’impronta della chiave pubblica

Una firma valida corrisponde al file e a una chiave pubblica fornita. Confronta l’impronta della chiave pubblica con quella pubblicata tramite una fonte attendibile. Se non esiste una chiave pubblica corrispondente, procurati quella usata per firmare la versione. Se la verifica fallisce con la chiave prevista, controlla che il download e la firma separata corrispondano.
