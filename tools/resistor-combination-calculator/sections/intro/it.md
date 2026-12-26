## Come ottenere 250 Ω con resistori normalizzati

Supponi che un circuito richieda 250 Ω e di avere un kit E24. Inserisci `250`, seleziona Ω e scegli E24. Il resistore singolo più vicino è **240 Ω**, il 4% sotto il valore desiderato. Due componenti normalizzati possono fornire 250 Ω in entrambe le configurazioni.

- **In serie** — Collega 120 Ω e 130 Ω uno dopo l’altro. Le resistenze si sommano dando 250 Ω.
- **In parallelo** — Collega 300 Ω e 1,5 kΩ agli stessi due punti. Moltiplica le resistenze e dividi per la loro somma: `300 × 1500 ÷ (300 + 1500) = 250` Ω.

Il calcolatore trova la minima differenza assoluta per ogni configurazione. Puoi usare due componenti identici. In caso di parità privilegia la coppia con la minor differenza tra i valori. Per verificare correnti e cadute di tensione, usa il [laboratorio di circuiti in corrente continua](/it/tools/dc-circuit-lab/).

## Quale serie di resistori scegliere?

Scegli la serie corrispondente ai tuoi componenti. E6, E12, E24 ed E96 contengono rispettivamente 6, 12, 24 e 96 valori preferenziali per decade. Per esempio, E12 comprende 4,7 Ω, 47 Ω e 470 Ω. La ricerca usa valori nominali normalizzati da 1 Ω a 10 MΩ. Per identificare un componente, consulta il [codice colori](/it/tools/resistor-color-code-calculator/) o la [marcatura SMD](/it/tools/smd-resistor-code-calculator/).

## Che cosa significa l’errore percentuale?

Sottrai il valore desiderato dalla resistenza equivalente, dividi per il valore desiderato e moltiplica per 100. Un errore negativo indica un risultato troppo basso; uno positivo indica un risultato troppo alto.

Un errore dello 0% è esatto per i valori nominali indicati. La resistenza reale varia con la tolleranza di produzione e la temperatura. Prima di scegliere i componenti, verifica la tolleranza richiesta e la potenza dissipata in ciascun resistore.
