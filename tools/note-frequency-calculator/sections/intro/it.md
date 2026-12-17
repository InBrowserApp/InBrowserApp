## Trova la frequenza di una nota

Inserisci il nome di una nota, una frequenza in hertz o un numero di nota MIDI. Gli altri due campi si aggiornano mentre scrivi. Usa le lettere da A a G seguite dal numero di ottava. Per un tasto nero del pianoforte puoi inserire un diesis o un bemolle. Ad esempio, `F#4` e `Gb4` hanno la stessa altezza nel temperamento equabile.

Le lettere `C`, `D`, `E`, `F`, `G`, `A` e `B` corrispondono a do, re, mi, fa, sol, la e si.

Con A4 impostato a 440 Hz, il do centrale è `C4`, nota MIDI 60, a circa 261.626 Hz. Alcuni software musicali chiamano il do centrale C3 o C5. Usa il numero MIDI 60 per confrontare lo stesso tasto tra programmi.

## Che cosa significa la differenza in cent?

Inserisci 445 Hz con A4 a 440 Hz. La nota più vicina è A4 e la frequenza inserita è circa 19.56 cent più alta. Un valore negativo indica che è più bassa della nota. Un semitono contiene 100 cent.

Imposta il riferimento A4 tra 400 e 480 Hz per adattarlo allo strumento o alla sessione. L’ultimo valore modificato rimane fisso mentre gli altri si aggiornano. Per misurare un suono con un microfono, usa l’[accordatore cromatico](/it/tools/chromatic-tuner/).

## Come convertire i numeri MIDI in hertz

Nel temperamento equabile a dodici suoni, salire di 12 semitoni raddoppia la frequenza. Per il numero MIDI n, la frequenza in hertz è `A4 × 2^((n − 69) / 12)`, dove A4 è la frequenza di riferimento. MIDI 69 è A4 e MIDI 81 è A5.

Per una frequenza f, il calcolo inverso è `69 + 12 × log₂(f / A4)`. Il numero intero più vicino indica la nota. La frazione di semitono restante moltiplicata per 100 dà la differenza con segno in cent. Il calcolatore accetta altezze il cui numero MIDI più vicino sia compreso tra 0 e 127, da C−1 a G9.
