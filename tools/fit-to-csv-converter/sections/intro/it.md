## Esportare campioni di allenamento da FIT

Apri un’attività o percorso `.fit` da un orologio Garmin, ciclocomputer o app di allenamento. Controlla l’anteprima e scarica un CSV UTF-8 per Excel o un altro foglio di calcolo. L’elaborazione rimane nel browser. Le coordinate GPS sono disattivate per impostazione predefinita. Anche senza di esse, timestamp e dati dei sensori possono essere personali.

## Come leggere il CSV

Ogni record FIT diventa una riga nell’ordine originale. Gli intervalli di registrazione possono variare. Usa i timestamp UTC per rappresentare l’allenamento nel tempo. I timestamp relativi non diventano date di calendario. Se il file contiene più file FIT uniti, il numero di file identifica ogni parte.

Le colonne appaiono solo quando i dati sono disponibili. Le celle vuote indicano una misura mancante. Per esempio, una sessione di ciclismo indoor può avere `power_w` e `heart_rate_bpm` senza traccia GPS. Una lettura di 0 W rimane zero. La velocità è in metri al secondo, distanza e altitudine in metri. Velocità e altitudine avanzate prevalgono sui campi standard.

## Cosa esclude l’esportazione

Il CSV usa nomi di colonne inglesi stabili e punti decimali. Copre i campi di record comuni e omette riepiloghi dei giri, eventi e campi personalizzati degli sviluppatori. La cadenza è in cicli al minuto come registrata e può differire dai passi al minuto di un’app di corsa. Per esaminare il percorso o scaricare GPX, apri il [visualizzatore FIT](../fit-viewer/). Per una traccia GPX usa [GPX in CSV](../gpx-to-csv-converter/).
