## Come convertire coordinate da un foglio di calcolo a GPX

Apri un file CSV o TSV UTF-8 oppure copia celle da Excel o Google Sheets e incollale qui. Controlla il separatore, l’opzione dell’intestazione e le colonne selezionate. Ogni record non vuoto diventa un punto nello stesso ordine. L’anteprima mostra fino a cinque punti. Scarica il file GPX 1.1 completo per importarlo in un dispositivo GPS o in un’app di mappe compatibile.

Per esempio, usa l’intestazione `name,lat,lon,ele` seguita da `Start,48.8583,2.2945,35`. Si crea un punto chiamato Start a 48.8583° nord e 2.2945° est, a una quota di 35 metri.

## Waypoint, percorso o traccia?

- I **waypoint** sono luoghi indipendenti, come campeggi o punti di riferimento topografici.
- Un **percorso** fornisce a un’app di navigazione un elenco ordinato di tappe. L’app decide come raggiungerle.
- Una **traccia** memorizza un segmento di posizioni successive. Usala per un tragitto registrato. Il convertitore non aggiunge strade o punti intermedi.

## Quale formato di coordinate usare?

Usa gradi decimali WGS 84. Sud e ovest sono negativi. Con le virgole decimali, separa le colonne con tabulazioni o punti e virgola. La colonna facoltativa di data e ora accetta valori come `2026-05-01T09:30:00Z`, dove Z indica UTC. Includi uno scostamento se conosci il fuso orario locale. Le celle vuote di quota, nome e ora vengono omesse.

Controlla il primo errore segnalato prima di esportare. L’intestazione conta come riga 1. Per esaminare il file salvato, aprilo nel [visualizzatore GPX](/it/tools/gpx-viewer/). Per ricavare una tabella da una registrazione esistente, usa [GPX a CSV](/it/tools/gpx-to-csv-converter/).
