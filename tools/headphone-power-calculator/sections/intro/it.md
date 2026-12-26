## Quanta potenza serve alle cuffie?

Trova sensibilità e impedenza nominale delle cuffie cablate. Scegli l’unità della scheda tecnica. **dB/mW** indica il livello di pressione sonora (SPL) a 1 milliwatt. **dB/V** a 1 volt RMS. Il selettore determina l’interpretazione del valore inserito e il risultato mostra la sensibilità equivalente nell’altra unità. Se la scheda riporta solo dB, chiedi al produttore se la misura è stata effettuata a 1 mW o a 1 V.

Inserisci il livello obiettivo e un margine per i picchi brevi. Per esempio, 80 dB SPL con 20 dB di margine richiedono un’uscita capace di 100 dB SPL. È un esempio di dimensionamento. L’esposizione prolungata a livelli elevati può danneggiare l’udito.

## Dalla sensibilità a milliwatt e volt

Con 100 dB/mW e 32 Ω, per raggiungere 100 dB SPL servono **1 mW per canale**, circa 0,179 V RMS e 5,59 mA RMS. La sensibilità equivalente è 114,95 dB/V. Alla stessa impedenza, cuffie da 100 dB/V richiedono 1 V RMS o 31,25 mW per lo stesso livello.

Sia R l’impedenza in ohm e L il livello obiettivo più il margine. Per sensibilità S in dB/mW, calcola la potenza P in milliwatt. Per dB/V sottrai prima `10 × log₁₀(1000 / R)` per ottenere S.

`P = 10^((L − S) / 10)`

`V = √(P × R / 1000)`

`I (mA) = 1000 × V / R`

## Confrontare un DAC o amplificatore per cuffie

Confronta il risultato con la potenza per canale dell’amplificatore alla stessa impedenza. Un dato a 32 Ω non indica da solo la tensione a 300 Ω. Tensione e corrente sono valori RMS al livello scelto. I picchi istantanei possono essere maggiori.

La stima tratta le cuffie come carico resistivo. Impedenza e sensibilità variano con frequenza, adattamento e metodo di misura. Il risultato non misura l’esposizione reale né prevede la posizione del volume. Usa il [calcolatore della legge di Ohm](/it/tools/ohms-law-calculator/) per i valori elettrici o il [calcolatore di decibel](/it/tools/decibel-calculator/) per combinare livelli indipendenti.
