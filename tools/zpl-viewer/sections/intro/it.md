## Controlla le etichette di spedizione ZPL prima della stampa

ZPL (Zebra Programming Language) descrive testo, codici a barre e immagini che una stampante termica deve riprodurre. Apri un file `.zpl` o `.txt` esportato dal gestionale delle spedizioni o del magazzino, oppure incolla direttamente il codice. Con **Carica esempio** puoi provare un’etichetta di spedizione da 4 × 6 pollici. Il browser elabora i file e le etichette sul tuo dispositivo.

## Imposta il formato e la risoluzione della stampante

Inserisci la larghezza e l’altezza delle etichette del rotolo in pollici o millimetri, seleziona la risoluzione della stampante e scegli **Visualizza anteprima**. Ad esempio, un’etichetta da 4 × 6 pollici a 203 DPI misura 812 × 1.218 punti di stampa. Le coordinate ZPL sono espresse in punti: lo stesso codice può quindi occupare uno spazio diverso a 300 DPI.

Controlla che il testo e i codici a barre rientrino nell’area bianca dell’etichetta. Se il contenuto arriva al bordo, verifica il formato del supporto e la risoluzione, poi controlla comandi quali `^FO` (origine del campo), `^PW` (larghezza di stampa) e `^LL` (lunghezza dell’etichetta). Le etichette che usano font, immagini o formati memorizzati solo nella stampante possono apparire diverse nell’anteprima.

## Converti il file ZPL in un PDF nel formato dell’etichetta

Dopo aver controllato l’anteprima, scegli **Scarica PDF**. Il file ha una pagina per etichetta con le dimensioni fisiche che hai impostato. Per mantenerle quando stampi il PDF, scegli **Dimensioni effettive** o **100%** nella finestra di stampa. Se il file contiene più etichette, usa i controlli dell’anteprima per verificarle una alla volta prima di scaricare il PDF.
