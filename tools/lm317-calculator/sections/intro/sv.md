## Vilka motstånd bestämmer utspänningen från LM317?

LM317 håller spänningen mellan OUT och ADJ på ungefär 1,25 V. Anslut R1 mellan OUT och ADJ och R2 mellan ADJ och jord. Genom R1 går `1,25 / R1` ampere. Den lilla strömmen från ADJ går också genom R2. Ju högre resistans R2 har, desto mer märks det extra spänningsfallet.

- Använd `Vout = 1,25 + R2 × (1,25 / R1 + Iadj)` för att kontrollera ett motståndspar.
- Använd `R2 = (Vout − 1,25) / (1,25 / R1 + Iadj)` för att välja R2 utifrån önskad utspänning.

Använd ohm och ampere i formlerna. I kalkylatorn anger du mikroampere, så 50 µA motsvarar 0,00005 A. För en utspänning på 1,25 V är R2 noll och ADJ ansluts direkt till jord.

## Hur nära 5 V kan du komma?

Med R1 på 240 Ω och en typisk ström från ADJ på 50 µA behöver du för 5 V ett R2-värde på ungefär **713,15 Ω**. Närmaste värde i E24-serien är 680 Ω, vilket ger **4,82567 V**. Om två värden ligger lika nära väljer kalkylatorn den lägre resistansen. Vill du komma närmare målet kan du använda [kalkylatorn för motståndskombinationer](../resistor-combination-calculator/) och kontrollera motståndsparet här.

Med R2 på 720 Ω ger den förenklade formeln 5 V om du anger 0 µA. Vid 50 µA ger samma motstånd **5,036 V**. Det här är nominella värden. Referensspänningen, strömmen från ADJ och motståndens toleranser påverkar den uppmätta utspänningen.

## Varför kan den uppmätta utspänningen avvika?

Enligt [databladet för LM317 från TI](https://www.ti.com/lit/ds/symlink/lm317.pdf) kan kravet på minsta belastningsström vara upp till 10 mA vid en skillnad på 40 V mellan in- och utspänning. När R1 är 240 Ω går det bara cirka 5,21 mA genom R1. Utan tillräcklig extra belastning kan utspänningen bli högre än beräknat.

För att regulatorn ska kunna hålla spänningen kan inspänningen behöva ligga upp till 3 V över utspänningen. Kontrollera tillåten spänningsskillnad mellan ingång och utgång, belastningsström och effektgränser för komponenten. Effekten som avges som värme är ungefär lika med spänningsfallet gånger belastningsströmmen. Uppskatta övergångstemperaturen med [kalkylatorn för kylflänsar](../heat-sink-calculator/).
