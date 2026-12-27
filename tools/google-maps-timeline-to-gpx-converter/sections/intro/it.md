## Come convertire Cronologia di Google Maps in GPX

Usa l’esportazione di Cronologia sul telefono. Su Android cerca Cronologia in Posizione nelle Impostazioni.

**iPhone** · Google Maps → Impostazioni → Posizione e privacy / Contenuti personali

I nomi dei menu variano secondo la versione. Apri qui il file `Timeline.json` o `location-history.json`. Il convertitore lo legge localmente senza richiedere una mappa.

Lascia vuote le date per l’intero file oppure scegli una data iniziale o finale e applica l’intervallo. Entrambe le date sono inclusive e usano UTC. Controlla l’intervallo e scarica la traccia GPX 1.1. Puoi esaminarla nel [visualizzatore GPX](/it/tools/gpx-viewer/) o [convertirla in CSV](/it/tools/gpx-to-csv-converter/) per un foglio di calcolo.

## Quali posizioni e orari sono inclusi?

Il convertitore legge i campioni `timelinePath` da `semanticSegments` o da un elenco di voci di primo livello. Alcune esportazioni salvano un punto come `35.68°, 139.76°` con il proprio orario. Altre usano `geo:35.68,139.76` e uno scostamento in minuti dall’inizio del segmento.

Per esempio, un segmento che inizia a `2024-03-01T00:55:00+01:00` inizia alle 23:55 UTC del 29 febbraio. Un punto dieci minuti dopo cade il 1° marzo alle 00:05 UTC. Un filtro per il 1° marzo include solo il punto successivo.

## Perché ci sono interruzioni nella traccia?

Ogni percorso rimane separato. Anche un punto non valido o filtrato avvia un’interruzione. Visite, riepiloghi delle attività e vecchi dati Takeout `Records.json` sono esclusi. Il convertitore non indovina posizioni mancanti né ricostruisce strade tra i campioni.

Il file scaricato può rivelare casa o luogo di lavoro. Usa il [ritagliatore di tracce GPX](/it/tools/gpx-track-trimmer/) per rimuovere estremità sensibili prima di condividere.
