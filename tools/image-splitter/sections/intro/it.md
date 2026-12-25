## Come dividere una foto in più immagini

Scegli un’immagine statica in PNG, JPEG o WebP, trascinala sulla pagina oppure incolla uno screenshot. Imposta il numero di righe e colonne. L’anteprima si aggiorna subito. Puoi usare fino a 10 righe e 10 colonne.

- **Panoramica o carosello.** Con una riga e tre colonne, una foto di 3.240 × 1.080 px diventa una serie di tre quadrati di 1.080 px di lato.
- **Screenshot lungo.** Usa una colonna e due righe per separare la metà superiore da quella inferiore.
- **Griglia di foto.** Imposta tre righe e tre colonne per ottenere nove immagini.

Seleziona una parte per visualizzarne le dimensioni esatte in pixel e scaricarla in PNG. L’archivio ZIP contiene tutte le parti, numerate da sinistra a destra per ogni riga a partire da quella in alto. Numeri e linee compaiono solo nell’anteprima.

## Cosa succede se le dimensioni non sono divisibili per il numero di righe o colonne?

L’immagine mantiene la risoluzione originale. Ogni taglio cade tra due pixel, quindi due parti adiacenti possono differire di un pixel. Dividendo una foto larga 1.000 px in tre colonne, ottieni larghezze di 333, 334 e 333 px. Nessun pixel lungo i bordi viene perso o duplicato.

Per ottenere parti delle stesse dimensioni, usa prima lo strumento [Ritaglio immagini](/tools/image-cropper/). Scegli una larghezza divisibile per il numero di colonne e un’altezza divisibile per il numero di righe. Per estrarre elementi grafici di un gioco separati da spazi o margini, usa [Crea e dividi sprite sheet](/tools/sprite-sheet-tool/).

## Qualità dei file e privacy

L’immagine rimane nel browser. Il formato PNG conserva la trasparenza ed evita un’ulteriore compressione JPEG. I file possono essere più grandi del JPEG originale. L’immagine di partenza non può superare 50 MiB e 40 megapixel. Le parti molto grandi potrebbero superare le dimensioni massime dell’area di disegno supportate dal browser. Per creare un’unica immagine da più file, usa [Unisci immagini](/tools/image-combiner/).
