## Come scegliere una resistenza per un LED

Inserisci la tensione di alimentazione CC, la tensione diretta di un LED alla corrente prevista, tale corrente in milliampere e il numero di LED identici in serie. Usa la scheda tecnica del LED. La tensione diretta varia con componente, corrente e temperatura, anche tra LED dello stesso colore.

Con alimentazione **5 V**, un LED da **2 V** e corrente desiderata **12 mA**, la resistenza ha una caduta di 3 V. La resistenza calcolata è 250 Ω. Il primo valore E24 uguale o superiore è **270 Ω**. Alle tensioni indicate si ottengono circa 11,11 mA e la resistenza dissipa 33,33 mW.

## Formula della resistenza in serie e valori E24

Sottrai la tensione totale dei LED dalla tensione di alimentazione. Dividi la tensione rimanente per la corrente desiderata in ampere usando la [legge di Ohm](/it/tools/ohms-law-calculator/). Con corrente in milliampere la formula in ohm è `R = 1000 × (Vs − N × Vf) / I`. Se l’alimentazione non copre le cadute dei LED lasciando tensione per la resistenza, riduci il numero di LED in serie.

E24 è una serie di 24 valori preferenziali di resistenza per decade. Arrotondare verso l’alto mantiene la corrente stimata pari o inferiore a quella desiderata in condizioni nominali. Usa la [calcolatrice del codice colori delle resistenze](/it/tools/resistor-color-code-calculator/) per controllare le bande.

## Quale potenza nominale serve?

La potenza della resistenza in watt è `P = V² / R`, dove V è la tensione ai suoi capi. Controlla la tensione massima di alimentazione, la tensione diretta minima del LED e la resistenza minima considerando la tolleranza. Considera il calore e la curva di derating del produttore. Non usare la corrente massima assoluta del LED come obiettivo.

Usa una resistenza separata per ogni ramo in parallelo. Questa calcolatrice copre circuiti indicatori CC a bassa tensione. I LED di potenza richiedono generalmente un driver a corrente costante.
