## Quale modalità del 555 usare?

Scegli **Astabile** per un segnale ripetitivo, come un LED lampeggiante o un generatore di toni. Scegli **Monostabile** per un impulso dopo un segnale di innesco. Inserisci le resistenze e la capacità di temporizzazione, quindi scegli le unità. Il grafico mostra l’uscita ideale sul piedino 3. Il duty cycle è la percentuale di ogni periodo in cui l’uscita rimane alta.

## Frequenza e duty cycle astabili

Nell’oscillatore NE555 classico, RA collega l’alimentazione positiva al piedino di scarica 7. RB collega il piedino 7 ai piedini 2 e 6, uniti tra loro. Il condensatore collega questa giunzione a massa. Si carica attraverso entrambe le resistenze da un terzo a due terzi della tensione di alimentazione e si scarica attraverso RB.

Con resistenza in ohm e capacità in farad, i tempi sono in secondi. Il tempo alto è `ln(2) × (RA + RB) × C` e il tempo basso è `ln(2) × RB × C`. La loro somma è il periodo. La frequenza è il reciproco del periodo; il tempo alto diviso per il periodo dà il duty cycle.

Con **10 kΩ, 47 kΩ e 10 µF**, l’uscita rimane alta per circa 395,1 ms e bassa per 325,8 ms. Si ottengono **1,387 Hz** e un duty cycle del **54,81%**. Con resistenze positive questo circuito supera sempre il 50%, perché la carica richiede più tempo della scarica.

## Durata dell’impulso monostabile

Una resistenza collega l’alimentazione ai piedini 6 e 7 e il condensatore collega questa giunzione a massa. Un breve impulso basso sul piedino 2 avvia la temporizzazione. Il condensatore si carica da zero a due terzi della tensione di alimentazione. L’impulso in uscita dura `ln(3) × R × C`, spesso arrotondato a `1.1 × R × C`. Con 10 kΩ e 10 µF sono circa **109,86 ms**.

Le stime assumono soglie ideali e il circuito standard senza diodi di instradamento. Tolleranze dei componenti, perdite del condensatore e ritardi di commutazione influiscono sui tempi reali. Consulta il datasheet del dispositivo. Usa il [calcolatore della costante di tempo RC](../rc-time-constant-calculator/) per esplorare la tensione del condensatore o il [calcolatore della resistenza per LED](../led-resistor-calculator/) per scegliere una resistenza limitatrice di corrente.
