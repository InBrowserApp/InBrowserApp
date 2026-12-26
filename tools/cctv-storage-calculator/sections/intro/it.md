## Quanto spazio serve alle telecamere?

Usa il bitrate medio del flusso effettivamente registrato dall’NVR o DVR, incluso l’audio se attivo. Risoluzione e frequenza dei fotogrammi da sole non prevedono il bitrate. Per telecamere con lo stesso orario e bitrate diversi, somma i valori e dividi per il numero di telecamere.

Inserisci i giorni di conservazione desiderati. Se hai già un registratore, inserisci lo spazio disponibile per i filmati dopo formattazione, RAID e riserve per sapere quanto dureranno prima della sovrascrittura dei filmati più vecchi.

## Esempio con quattro telecamere

Quattro telecamere a 4 Mbps ciascuna producono 16 Mbps complessivi. Dividi per otto per convertire bit in byte. A 2 MB al secondo per 86.400 secondi, un giorno usa **172,8 GB**. Le unità sono decimali: 1 TB equivale a 1.000 GB.

`GB/giorno = telecamere × Mbps × ore × 3.600 ÷ 8.000`

Per 30 giorni continui servono **5,184 TB** prima dell’overhead. Con 6 TB utilizzabili, 6.000 GB divisi per 172,8 GB al giorno danno circa **34,72 giorni**.

## Cosa cambia con la registrazione su movimento?

Se gli eventi coprono un quarto della giornata, inserisci 6 ore. Le stesse telecamere userebbero 1,296 TB in 30 giorni. Includi i secondi registrati prima e dopo ogni attivazione. Controlla più giorni intensi: movimento, rumore notturno e bitrate variabile possono aumentare lo spazio richiesto.

Usa il [visualizzatore informazioni multimediali](/it/tools/media-info-viewer/) per controllare il bitrate di un campione o il [calcolatore bitrate video](/it/tools/video-bitrate-calculator/) per stimare la dimensione di una clip.
