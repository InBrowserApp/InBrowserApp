## Controlla un EPUB prima di condividerlo o pubblicarlo

Scegli un file `.epub` o trascinalo nell’area di selezione per controllarne la struttura e il contenuto nel browser. Il validatore supporta EPUB 2 ed EPUB 3 e controlla il contenitore ZIP, i metadati del pacchetto, l’ordine di lettura, la navigazione e i riferimenti a risorse come le immagini. Puoi verificare anche un manoscritto inedito senza caricare l’ebook.

## Come leggere il rapporto di convalida

Esamina prima gli errori fatali e gli altri errori, poi passa agli avvisi. Ogni segnalazione include un codice e una descrizione e, quando è possibile individuarli, il file, la riga e la colonna. I dettagli della diagnosi sono in inglese. Per esempio, se una segnalazione indica un riferimento a un’immagine in `chapter.xhtml`, apri il capitolo e controlla il percorso dell’immagine.

Scarica il rapporto JSON completo per condividerlo con la redazione o per tenere traccia dei controlli. Dopo aver fatto le correzioni nell’editor per ebook, usa **Controlla un altro EPUB** per verificare la copia aggiornata.

## Prepara un EPUB per la distribuzione

Un rapporto senza segnalazioni è un buon primo riscontro. Questo strumento usa EPUBCheck-TS, un’implementazione che funziona nel browser. Per un controllo formale della conformità, usa la [versione ufficiale di EPUBCheck del W3C](https://www.w3.org/publishing/epubcheck/) e consulta i requisiti del tuo distributore. La convalida riguarda il formato EPUB. Apri il libro nel [Lettore EPUB](/it/tools/epub-reader/) per controllare l’impaginazione e l’ordine di lettura. Verifica l’accessibilità a parte.
