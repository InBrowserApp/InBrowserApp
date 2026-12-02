## Crea un diagramma temporale per segnali digitali

Scegli **Aggiungi segnale** per aggiungere una riga. Immetti un nome breve e digita la forma d’onda. Ogni carattere rappresenta un intervallo di tempo di uguale durata. Disponi i segnali su righe separate per confrontare le loro transizioni sullo stesso asse temporale.

Usa **Carica esempio** per vedere insieme i segnali di clock, di dati e di controllo dello scambio. Modifica un nome o una forma d’onda e osserva l’anteprima in tempo reale. Usa **Annulla modifica** per ripristinare i segnali precedenti dopo aver rimosso una riga o caricato l’esempio.

## Leggi e modifica gli stati della forma d’onda

- `0` indica il livello logico basso e `1` indica il livello logico alto.
- `x` indica uno stato sconosciuto. Nel diagramma appare come un’area ombreggiata.
- `z` indica l’alta impedenza. Nel diagramma appare come una linea tratteggiata.
- `.` prolunga lo stato precedente di un intervallo. Un punto all’inizio indica uno stato sconosciuto. Gli spazi possono separare parti della forma d’onda per renderla più leggibile.

Nell’esempio, `DATA` usa `x.0.1...z.`. Inizia in uno stato sconosciuto per due intervalli, resta a livello basso per due intervalli, passa a livello alto per quattro intervalli e termina in alta impedenza per due intervalli. Confronta questi cambiamenti con `CLK`, che alterna livello basso e alto a ogni intervallo. Modifica un carattere per vedere l’effetto dello spostamento di una transizione sul diagramma.

## Esporta il diagramma per documentare il progetto

Scegli **Scarica SVG** per salvare un diagramma vettoriale da inserire in un documento, una presentazione o una nota di progetto. Scegli **Scarica WaveJSON** per salvare i nomi dei segnali e le stringhe degli stati in formato JSON da usare in WaveDrom. Entrambe le esportazioni includono i segnali con una forma d’onda valida e non vuota e usano gli stessi intervalli dell’anteprima.
