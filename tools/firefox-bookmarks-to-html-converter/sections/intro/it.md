## Dove trovare un backup dei segnalibri Firefox

Apri `about:support` in Firefox e individua la cartella del profilo. Apri `bookmarkbackups` e copia un file `.jsonlz4` datato prima della scomparsa dei segnalibri. Puoi anche usare un backup manuale `.json` della Libreria. Un file di ripristino della sessione contiene schede e non può essere usato qui.

## Importare HTML senza ripristinare l’intero backup

Scegli il backup, controlla l’anteprima e scarica il file HTML. In Firefox apri Gestisci segnalibri, quindi Importa e salva e Importa segnalibri da HTML. [Importare HTML](https://support.mozilla.org/en-US/kb/import-bookmarks-html-file) aggiunge segnalibri e può creare duplicati. [Ripristinare un backup](https://support.mozilla.org/en-US/kb/restore-bookmarks-from-backup-or-move-them) sostituisce i segnalibri esistenti.

## Cosa contiene l’HTML

L’anteprima mostra fino a 20 segnalibri. Il file HTML conserva anche i titoli e le date di aggiunta valide.

Il convertitore conserva link HTTP e HTTPS, ordine delle cartelle e duplicati. Esclude query interne e link con credenziali incorporate. Etichette, icone e separatori non vengono trasferiti. La conversione avviene in questo browser. Gli URL possono contenere informazioni private: conserva entrambi i file al sicuro.

Usa il [convertitore di segnalibri in CSV](../bookmarks-to-csv-converter/) per esaminare i link in un foglio di calcolo. Per i profili Chromium usa il [convertitore Chrome ed Edge](../chrome-bookmarks-to-html-converter/).
