## Come aggiungere orari a una traccia GPX

Una traccia disegnata in un editor di mappe può contenere posizioni senza orari. Per visualizzare un viaggio in un’app di riproduzione, apri il GPX, imposta la partenza in UTC e inserisci una velocità media o una durata totale. Controlla l’arrivo stimato e scarica il nuovo file. Gli orari sono una simulazione e non possono recuperare un viaggio registrato.

Per esempio, una traccia di 6 km a 12 km/h richiede 30 minuti. Partendo alle 09:00 UTC, un punto a 2 km viene raggiunto alle 09:10 e l’arrivo è alle 09:30. Inserendo 30 minuti si ottengono gli stessi orari.

## Come vengono distribuiti gli orari?

Ogni punto riceve una quota del tempo trascorso proporzionale alla distanza percorsa fino a quel punto. La distanza segue l’arco di cerchio massimo tra punti consecutivi, ignorando la quota. Punti vicini ricevono intervalli più brevi. Posizioni duplicate possono condividere un orario, arrotondato al millisecondo.

Tracce e segmenti seguono l’ordine del file. Un nuovo segmento inizia quando termina il precedente, senza aggiungere distanza nell’interruzione. La stima non include soste o variazioni di velocità.

## Cosa cambia nel file?

Il download aggiunge o sostituisce l’orario di ogni punto traccia (`trkpt`). Conserva quote, estensioni, percorsi e waypoint. L’originale resta sul dispositivo. La copia contiene ancora dati di posizione. Per rimuovere sezioni private usa lo [strumento per ritagliare tracce GPX](../gpx-track-trimmer/).

Se la traccia ha già intervalli precisi ma l’orologio era errato, usa lo [strumento per spostare gli orari GPX](../gpx-time-shifter/) per conservarli.
