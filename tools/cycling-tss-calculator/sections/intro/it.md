## Come calcolare il TSS nel ciclismo

Inserisci la tua potenza di soglia funzionale (FTP) alla data dell’uscita e la potenza normalizzata (NP) indicata dal ciclocomputer o dall’app. Usa il tempo durante il quale il timer dell’attività era attivo, escluse le pause. Puoi inserire 90 minuti oppure 1 ora e 30 minuti. I campi di tempo vuoti valgono zero.

Per importare un’uscita, apri un’attività FIT con una sessione di ciclismo. Il calcolatore legge i campi registrati `normalized_power` e `total_timer_time`. L’FTP va inserito separatamente. Alcuni dispositivi registrano campioni di potenza senza salvare la NP. Il calcolatore non la ricostruisce dai campioni né la sostituisce con la potenza media.

## Training Stress Score e Intensity Factor

L’Intensity Factor (IF) è la potenza normalizzata divisa per l’FTP. Moltiplica la durata in ore per il quadrato dell’IF e poi per 100 per ottenere il Training Stress Score (TSS) basato sulla potenza.

Per un’uscita di 90 minuti con 200 W di NP e 250 W di FTP, l’IF è `200 ÷ 250 = 0,8`. L’uscita vale `1,5 × 0,8² × 100 = 96` TSS, cioè 64 punti all’ora. Un’ora all’FTP dà 100 TSS. Sforzi brevi e intensi possono avere un IF superiore a 1. Il calcolo usa il rapporto non arrotondato.

## Perché il punteggio può differire da quello dell’app?

La potenza normalizzata attribuisce più peso agli sforzi intensi rispetto a una media semplice. La differenza può essere elevata su percorsi collinari o durante gli intervalli. Controlla l’FTP alla data dell’uscita, la gestione delle pause e se l’app ricalcola la NP. I punteggi basati sulla frequenza cardiaca o sulla corsa usano altri metodi. Due uscite con lo stesso TSS possono avere andamenti di intensità molto diversi.

Consulta la [formula di TrainingPeaks](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/). Usa il [calcolatore delle zone di potenza](/it/tools/cycling-power-zone-calculator/) per ricavare le zone di allenamento dall’FTP oppure [esporta i campioni FIT in CSV](/it/tools/fit-to-csv-converter/) per esaminare i watt registrati.
