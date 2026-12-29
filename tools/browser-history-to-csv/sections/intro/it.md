## Come esportare la cronologia del browser in CSV

Usa una copia del tuo profilo del browser desktop. Trova prima la cartella del profilo, poi chiudi completamente quel browser prima di copiare il database. Altrimenti le visite recenti possono restare in un registro di scrittura anticipata separato. Riapri questo strumento e scegli la copia.

- **Chrome o Edge** — Trova il percorso del profilo in `chrome://version` o `edge://version`. Copia dalla cartella il file `History` senza estensione.
- **Firefox** — Apri `about:support` e trova la cartella del profilo. Copia `places.sqlite`. Vengono esportate solo le visite, non i segnalibri.

Per un JSON di Google Takeout usa [Cronologia Chrome in CSV](../chrome-history-to-csv-converter/). Per i segnalibri esportati in HTML usa [Segnalibri in CSV](../bookmarks-to-csv-converter/).

## Cosa rappresenta ogni riga?

Ogni visita registrata occupa una riga, dalle più recenti. Due visite alla stessa pagina producono due righe. Il titolo proviene dal record della pagina e potrebbe essere cambiato dalla visita. Una visita indica quando la pagina è stata aperta, non quanto tempo vi hai trascorso.

Il convertitore considera le diverse date iniziali usate da Chromium e Firefox. Per esempio, `visited_utc` può mostrare `2024-01-01T00:00:00.123456Z`. Importa la colonna come testo in Excel per conservare tutte e sei le cifre decimali. Raggruppa per `hostname` per contare le visite per host.

## Prima di condividere il CSV

Il database resta nel browser. Il CSV include indirizzi completi che possono contenere ricerche, link privati o dati dell’account. Controlla le colonne `url` e `title` nell’[editor CSV](../csv-editor/) prima di condividere. Il testo interpretabile come formula viene preceduto da un apostrofo.
