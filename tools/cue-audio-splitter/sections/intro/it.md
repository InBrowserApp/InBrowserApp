## Come dividere un album FLAC o WAV con un file CUE

1. Scegli o trascina il file audio dell’intero album e il relativo file `.cue`. Puoi aggiungerli insieme o uno alla volta.
2. Controlla i titoli, i tempi di inizio e le durate nell’elenco delle tracce. Se i tempi sembrano errati, sostituisci il file CUE con quello fornito con l’album.
3. Seleziona **Dividi in tracce**. Scarica le singole tracce o usa **Scarica tutto in ZIP** per salvarle insieme.

Gli album FLAC producono tracce FLAC e gli album WAV PCM producono tracce WAV. Lo strumento supporta l’audio a 16 e 24 bit e conserva i campioni, la frequenza di campionamento e i canali. Il nome di ogni file include il numero e il titolo della traccia. I tag riportano titolo, artista, album e numero di traccia, quando disponibili. I file vengono elaborati sul tuo dispositivo.

## Come il file CUE delimita le tracce

Un file CUE è un file di testo che elenca le tracce di un’unica registrazione. Ogni `INDEX 01` indica l’inizio di una traccia in minuti, secondi e frame del CD. Ad esempio, `03:12:37` corrisponde a 3 minuti, 12 secondi e 37/75 di secondo. Lo strumento usa questi riferimenti per individuare il campione audio esatto su cui dividere le tracce.

L’audio compreso tra `INDEX 00`, che indica l’inizio dell’intervallo prima della traccia, e il successivo `INDEX 01` rimane nella traccia precedente. Anche l’audio prima dell’inizio del primo brano confluisce nella traccia 1, così si conserva tutta la registrazione. Se il file CUE elenca più file, usane uno che corrisponda al singolo file dell’album da dividere.

## Perché alcuni titoli appaiono illeggibili?

I file CUE più vecchi possono usare una codifica di testo regionale. Se compare il selettore **Codifica del file CUE**, scegli la codifica che mostra correttamente i titoli prima di dividere l’album. Puoi anche salvare il file CUE in UTF-8 con un editor di testo e riaprirlo.
