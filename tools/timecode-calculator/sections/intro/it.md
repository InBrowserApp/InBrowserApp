## Come convertire i fotogrammi in timecode SMPTE

Seleziona la frequenza dei fotogrammi e la modalità di conteggio della sequenza di montaggio. In **Da fotogrammi a timecode**, inserisci un numero di fotogrammi e copia il risultato in un rapporto di ripresa, in un foglio di sincronizzazione dei sottotitoli o in un marcatore della timeline. Usa **Da timecode a fotogrammi** per individuare il fotogramma corrispondente a una posizione. Puoi incollare i quattro campi del timecode con i separatori o digitare le otto cifre di seguito.

Il calcolatore parte dal fotogramma 0 all’inizio della giornata del timecode. I risultati coprono un ciclo di 24 ore. Se la timeline inizia a `01:00:00:00`, converti sia l’inizio sia la posizione di destinazione con **Da timecode a fotogrammi**, poi sottrai il valore iniziale per ottenere la distanza dall’inizio della sequenza. A 25 fps, ad esempio, `01:00:10:00` si trova 250 fotogrammi dopo `01:00:00:00`.

## Timecode con e senza drop-frame a 29,97 fps

Il timecode SMPTE identifica ogni fotogramma con ore, minuti, secondi e fotogrammi. Il formato senza drop-frame (NDF) usa tutti i numeri e mette i due punti prima del campo dei fotogrammi (`HH:MM:SS:FF`). A 29,97 fps la numerazione si basa su 30 fotogrammi al secondo, quindi il timecode resta progressivamente indietro rispetto al tempo di riproduzione trascorso.

Il formato con drop-frame (DF) riduce questo scarto. A 29,97 fps salta i numeri `;00` e `;01` all’inizio di ogni minuto, tranne i minuti 00, 10, 20, 30, 40 e 50. A 59,94 fps salta da `;00` a `;03` negli stessi punti. Tutti i fotogrammi del video vengono conservati. Il punto e virgola prima del campo dei fotogrammi (`HH:MM:SS;FF`) identifica un risultato drop-frame. [La guida di Apple al timecode](https://developer.apple.com/library/archive/technotes/tn2310/_index.html) spiega questa regola di numerazione.

## Esempi di conversione

| Numero di fotogrammi | Frequenza e modalità | Timecode SMPTE |
| -------------------: | -------------------- | -------------- |
|                1.799 | 29,97 fps DF         | `00:00:59;29`  |
|                1.800 | 29,97 fps DF         | `00:01:00;02`  |
|                1.800 | 29,97 fps NDF        | `00:01:00:00`  |
|               17.982 | 29,97 fps DF         | `00:10:00;00`  |
|                1.500 | 25 fps               | `00:01:00:00`  |

Usa la stessa frequenza e modalità indicate in Premiere Pro, Final Cut Pro, DaVinci Resolve o nelle specifiche di consegna. A 23,976 fps il timecode conta 24 numeri di fotogramma per secondo nominale. Un riferimento temporale dei sottotitoli come `00:01:00.500` indica il tempo trascorso con i millisecondi. Controlla il formato richiesto prima di incollare il valore nell’editor dei sottotitoli.
