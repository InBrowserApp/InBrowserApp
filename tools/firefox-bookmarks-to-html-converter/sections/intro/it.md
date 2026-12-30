## Trovare una copia dei segnalibri Firefox

Se hai ancora il profilo Firefox, apri `about:support` e la cartella del profilo. In `bookmarkbackups` cerca un file come `bookmarks-2026-04-15_120_example.jsonlz4` e copialo prima di iniziare. Funziona anche una copia manuale `.json`. Un file di sessione come `recovery.jsonlz4` contiene schede e non è utilizzabile qui.

## Convertire e importare

Scegli o trascina la copia, controlla il numero e l’anteprima e scarica l’HTML. L’anteprima mostra fino a 20 link; sono inclusi tutti i link supportati, i duplicati e la gerarchia delle cartelle.

In Firefox apri **Gestisci segnalibri → Importa e salva → Importa segnalibri da HTML**. L’[importazione HTML](https://support.mozilla.org/it/kb/import-bookmarks-html-file) aggiunge i segnalibri; [Ripristina](https://support.mozilla.org/it/kb/restore-bookmarks-from-backup-or-move-them) sostituisce la raccolta attuale. Importare due volte può creare duplicati. Puoi importare l’HTML anche in Chrome o Edge.

## Contenuto e privacy

Restano l’ordine delle cartelle, i titoli, gli indirizzi HTTP e HTTPS e le date di creazione valide. Sono saltati separatori, ricerche interne, altri schemi URL e link con credenziali incorporate; etichette, parole chiave e icone sono omesse. L’elaborazione è locale. Mantieni privati entrambi i file: gli indirizzi possono contenere dati personali o token di accesso.

Per un foglio di calcolo usa [Segnalibri in CSV](../bookmarks-to-csv-converter/) con l’HTML scaricato. Per un file di profilo Chromium `Bookmarks` o `Bookmarks.bak`, usa [Segnalibri Chrome in HTML](../chrome-bookmarks-to-html-converter/).
