## Correggere i percorsi dopo lo spostamento

Una playlist M3U elenca le posizioni dei file. Copiando playlist e contenuti su un altro dispositivo, potrebbe puntare a un’unità o cartella che non esiste più. Apri qui la playlist, scegli il separatore usato dal nuovo lettore e controlla i percorsi modificati prima di salvare il file `.m3u8` in UTF-8. Conserva l’originale finché non hai provato la nuova copia.

Ad esempio, una playlist Windows contiene `D:\Audio\Field\Rain.flac`. Imposta `D:\Audio` come cartella originale, `/mnt/audio` come nuova cartella e `/` come separatore. La nuova voce è `/mnt/audio/Field/Rain.flac`. Una voce sotto `D:\AudioBooks` rimane invariata perché il nome della cartella deve corrispondere interamente.

## Rendere portabile una playlist M3U

Per salvare la playlist nella cartella principale della raccolta, inserisci solo la cartella originale. Con le barre oblique l’esempio diventa `./Field/Rain.flac`. Salva la playlist accanto alla cartella `Field`. Puoi quindi spostare l’intero albero di cartelle insieme, se il lettore risolve i percorsi relativi a partire dalla posizione della playlist.

Se entrambi i campi delle cartelle sono vuoti, il convertitore cambia i separatori in tutti i percorsi locali. Cambiare le barre da solo non associa una lettera di unità Windows a un punto di montaggio Linux. Il confronto delle cartelle distingue maiuscole e minuscole e considera entrambi i tipi di barra come separatori. Non risolve `..` né verifica l’esistenza dei file.

## Cosa rimane nel file?

Il convertitore conserva commenti, informazioni sui brani `#EXTINF`, righe vuote, duplicati e ordine delle voci. Gli URL, inclusi gli indirizzi `file://`, rimangono invariati. I manifesti di streaming HLS sono esclusi. Nessun brano viene copiato, riprodotto o recuperato.

Se un vecchio file M3U usa un set di caratteri precedente, salvalo prima in UTF-8 con il [convertitore di codifica del testo](/it/tools/text-encoding-converter/). Per controllare la nuova struttura, confronta il risultato con i percorsi relativi del [generatore di elenchi di file](/it/tools/file-list-generator/).
