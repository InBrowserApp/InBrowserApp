## Quanti millisecondi dura un campione audio?

A 48 kHz un campione dura circa 0,020833 ms. A 44,1 kHz dura circa 0,022676 ms. Usa la frequenza del progetto in hertz, per esempio `48000`. In stereo conta i frame di campioni. I campioni sinistro e destro nello stesso istante contano come un frame.

Per convertire campioni in millisecondi moltiplica il numero per 1.000 e dividi per la frequenza. Se un plug-in segnala un ritardo di 480 campioni a 48 kHz, il ritardo è `480 × 1000 / 48000 = 10 ms`. Prima di spostare una clip verifica se il software compensa già il ritardo.

## Convertire millisecondi in campioni

Moltiplica il tempo in millisecondi per la frequenza e dividi per 1.000. Per una modifica di 5 ms a 44,1 kHz il risultato è `5 × 44100 / 1000 = 220.5` campioni. Un editor che sposta clip per campioni interi richiede un valore arrotondato. Il convertitore arrotonda il caso a metà per eccesso a 221 campioni, circa 5,011338 ms.

Per un delay basato sul tempo usa prima il [calcolatore BPM in millisecondi](/it/tools/bpm-to-ms-calculator/) e inserisci qui la durata.

## Quanta latenza aggiunge un buffer audio?

Un buffer di 256 campioni a 48 kHz contiene circa 5,333 ms di audio. Dimezzare il buffer dimezza il tempo e lascia al computer meno tempo per elaborare ogni blocco. Se senti clic o interruzioni prova un buffer più grande.

La tabella mostra un buffer. Registrazione e monitoraggio possono coinvolgere buffer di ingresso e uscita, convertitori, driver e plug-in. Per la latenza effettiva di andata e ritorno misura una registrazione loopback. Per lo spazio necessario usa il [calcolatore dimensione file audio](/it/tools/audio-file-size-calculator/).
