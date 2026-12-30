## Trasformare un backup del browser in un file da importare

Con una copia di un vecchio profilo Chrome o Edge puoi trasferire i segnalibri senza aprire il profilo. Scegli un file `Bookmarks` o `Bookmarks.bak`, controlla l’anteprima e scarica `bookmarks.html`. La conversione avviene in locale.

### Quale file scegliere?

- Lavora su una copia. In una cartella di profilo Chromium come `Default` o `Profile 1`, cerca `Bookmarks` senza estensione. Se il browser è aperto, il percorso del profilo è visibile in `chrome://version` o `edge://version`.
- Se esiste, `Bookmarks.bak` può contenere una versione precedente. Apri i due file separatamente per confrontarli. Puoi recuperare solo i link ancora presenti nel file scelto.
- Puoi importare direttamente un’esportazione HTML. Per un elenco di URL o un foglio di calcolo, usa il [generatore HTML di segnalibri](../bookmarks-html-generator/).

### Importare il file HTML

Nel browser di destinazione apri la gestione dei segnalibri o dei preferiti. Scegli l’importazione da file HTML e seleziona il file scaricato. Importarlo due volte può creare duplicati.

Il file conserva la struttura delle cartelle e l’ordine dei link. Se un link compare in due cartelle, rimangono entrambe le copie. Sono inclusi solo i link HTTP e HTTPS. Voci non valide, comandi del browser, file locali e link con nome utente o password incorporati vengono ignorati. Conserva il file al sicuro perché titoli e URL possono contenere dati privati. Per esaminarlo in un foglio di calcolo, usa il [convertitore di segnalibri in CSV](../bookmarks-to-csv-converter/).
