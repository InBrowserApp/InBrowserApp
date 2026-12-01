## Scegliere un segnale per il test audio

- **Tono sinusoidale** riproduce un suono a frequenza costante. Inizia da 440 Hz per un tono facile da sentire oppure prova 1.000 Hz per confrontare come due uscite riproducono la stessa frequenza.
- **Sweep di frequenza** attraversa un intervallo di frequenze su scala logaritmica, impiegando lo stesso tempo per ogni ottava. Prova da 20 a 200 Hz per rilevare vibrazioni o cambiamenti improvvisi in un altoparlante o subwoofer. Scambia le frequenze iniziale e finale per ottenere uno sweep discendente.
- **Rumore bianco** contiene energia su molte frequenze. Usalo per controllare rapidamente che l’audio arrivi a un canale o esaminalo con l’[Analizzatore di spettro audio](../audio-spectrum-analyzer/).

Imposta la **Durata** da 1 a 30 secondi. Sia il tono sia lo sweep accettano frequenze da 20 a 20.000 Hz. Seleziona **Riproduci segnale** per ascoltarlo nel browser. Parti da un volume basso sul dispositivo e alzalo gradualmente.

## Controllare il canale sinistro e quello destro

Scegli **Solo sinistro** e riproduci un tono sinusoidale. Dovresti sentirlo dall’altoparlante o dal padiglione sinistro. Ripeti con **Solo destro** per controllare l’altro lato. Se senti il segnale da entrambi i lati durante un test su un solo canale, controlla l’impostazione audio mono del sistema o l’elaborazione dell’uscita audio. L’opzione **Entrambi i canali** invia lo stesso segnale ai due canali.

## Salvare un WAV per un altro dispositivo

Seleziona **Scarica WAV** per salvare un file stereo a 48 kHz in PCM a 16 bit. Il file usa lo stesso segnale e le stesse impostazioni dell’anteprima, compreso il canale silenzioso nei test su un solo lato. Una breve dissolvenza all’inizio e alla fine del file aiuta a evitare i clic.

**Livello del segnale** imposta l’ampiezza digitale dell’anteprima e del WAV. Il volume percepito dipende anche dal browser, dal volume di sistema, dall’amplificatore e dagli altoparlanti o dalle cuffie.
