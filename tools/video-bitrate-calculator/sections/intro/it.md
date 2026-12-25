## Quale bitrate video rispetta un limite di dimensione?

Scegli **Bitrate video**, inserisci durata e dimensione desiderata e imposta il bitrate combinato di tutte le tracce audio. Copia il risultato in kbps nell’impostazione del bitrate medio del codificatore. Per un video senza audio inserisci 0 per l’audio.

Un video di 10 minuti dura 600 secondi. Un obiettivo di 150 MB permette 2000 kbps totali. Con 128 kbps audio restano **1872 kbps** per il video.

`150 × 8000 ÷ 600 − 128 = 1872 kbps`

Il calcolatore arrotonda il bitrate video disponibile per difetto a kbps interi. Un byte contiene otto bit. Le unità sono decimali: 1 MB equivale a 8000 kilobit, 1 GB a 1000 MB e 1 Mbps a 1000 kbps.

## Stimare la dimensione prima di registrare

Scegli **Dimensione file** e inserisci i bitrate medi video e audio. Per un’ora a 8 Mbps video e 128 kbps audio, la dimensione stimata è **3657,6 MB**.

`(8000 + 128) × 3600 ÷ 8000 = 3657.6 MB`

Per video a bitrate variabile usa valori medi. Il bitrate massimo o la sola risoluzione non prevedono la dimensione finale. Metadati del contenitore, sottotitoli e variazioni del codificatore possono superare il limite. Lascia margine e controlla il file finale.

Per esaminare una registrazione esistente usa [Visualizzatore di informazioni audio e video](/it/tools/media-info-viewer/). Per ridurre un file finito usa [Comprimi video](/it/tools/video-compressor/).
