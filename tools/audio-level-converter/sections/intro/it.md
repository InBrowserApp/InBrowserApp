## Come convertire dBu e dBV in volt

Confronta il livello di uscita di un’interfaccia audio con le specifiche di ingresso di un mixer o amplificatore. Inserisci il livello nell’unità originale. Per partire da una misura modifica invece la tensione RMS.

Entrambe le scale descrivono rapporti di tensione. Il convertitore usa i riferimenti arrotondati comuni **0,775 V RMS per 0 dBu** e **1 V RMS per 0 dBV**. Alcune specifiche usano il riferimento storico di circa 0,7746 V per dBu, quindi le ultime cifre possono differire.

- Da dBu: `V RMS = 0,775 × 10^(dBu / 20)`.
- Da dBV: `V RMS = 10^(dBV / 20)`.
- Dalla tensione: `livello = 20 × log₁₀(V RMS / riferimento)`. Zero volt non ha un livello finito in decibel.

## Qual è la differenza tra +4 dBu e −10 dBV?

Un livello linea nominale professionale di **+4 dBu** è circa **1,228 V RMS**. Un livello consumer comune di **−10 dBV** è circa **0,316 V RMS**. La differenza è circa **11,79 dB** perché le tensioni di riferimento sono diverse. Controlla separatamente il livello massimo di ingresso per valutare il clipping.

## Leggere una sinusoide sull’oscilloscopio

Per una sinusoide centrata sullo zero, la tensione di picco è la tensione RMS moltiplicata per `√2`. La tensione picco-picco è il doppio di quella di picco. Una sinusoide di **2 Vpp** ha un picco di **1 V** e circa **0,707 V RMS**. Musica e altre forme d’onda possono avere rapporti diversi.

Le letture digitali dBFS richiedono un valore di calibrazione dell’interfaccia per ottenere una tensione analogica. La pressione sonora in dB SPL dipende anche dal trasduttore. Per stimare la potenza su un carico resistivo usa il [calcolatore della legge di Ohm](/it/tools/ohms-law-calculator/) con tensione RMS e resistenza. Per sensibilità e livelli delle cuffie usa il [calcolatore potenza cuffie](/it/tools/headphone-power-calculator/).
