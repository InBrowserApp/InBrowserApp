## Come esportare la cronologia Chrome in CSV

In Google Takeout seleziona Chrome e includi la cronologia. Scarica ed estrai l’archivio, poi scegli il JSON della cronologia nella cartella Chrome. Spesso si chiama `History.json`. Il convertitore cerca l’array `Browser History`, quindi il nome può variare. Non legge ZIP, database del profilo Chrome o esportazioni di Le mie attività di Google.

Controlla l’anteprima e scarica il CSV. Ogni visita occupa una riga nell’ordine originale; le visite ripetute restano separate. In Excel o un altro foglio di calcolo raggruppa per `hostname` per contare le visite oppure ordina per `visited_utc` per ricostruire una cronologia. Le visite non misurano il tempo trascorso su una pagina.

## Cosa significano le colonne?

- `visited_utc` converte `time_usec` dai microsecondi trascorsi dall’epoca Unix. Per esempio, `1704067200123456` diventa `2024-01-01T00:00:00.123456Z`. Importa entrambe le colonne come testo per conservare tutte le cifre in Excel.
- `hostname` conserva i sottodomini. Per `https://docs.example.org/guide` è `docs.example.org`. Gli indirizzi senza host riconoscibile lasciano la cella vuota e non contano tra i nomi unici.
- `title` e `url` identificano la pagina. `page_transition` descrive come Chrome ha registrato la visita, per esempio `LINK` o `TYPED`. Titoli e transizioni mancanti restano vuoti.

## La cronologia di navigazione è privata?

L’elaborazione è locale. Il convertitore non carica pagine né icone e omette gli ID client. Il CSV UTF-8 usa virgole e antepone un apostrofo al testo che potrebbe sembrare una formula. Controlla URL completi e titoli prima di condividere: possono contenere ricerche, link privati o dati dell’account.

Per i preferiti salvati usa [Segnalibri in CSV](/it/tools/bookmarks-to-csv-converter/). Per filtrare le righe prima della condivisione, apri il risultato nell’[editor CSV](/it/tools/csv-editor/).
