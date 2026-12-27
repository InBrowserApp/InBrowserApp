## Quanta acqua può trasportare un canale?

Scegli **Calcola portata** per stimare la portata a un tirante noto. Scegli **Calcola tirante** per stimare il tirante normale per una portata desiderata. Misura il tirante verticalmente dal fondo alla superficie dell’acqua. Cambiando unità si convertono le dimensioni e la portata.

- Per una canaletta rettangolare inserisci la larghezza interna e imposta la pendenza delle sponde a 0.
- Per un fosso trapezoidale con sponde che si estendono di 2 m in orizzontale per ogni metro di altezza, inserisci 2. Usa la larghezza del fondo piano, escluse le sponde.
- Per un canale simmetrico a V imposta la larghezza del fondo a 0 e inserisci una pendenza positiva delle sponde.

Inserisci la pendenza longitudinale del fondo in percentuale. Un dislivello di 1 m su 1.000 m equivale allo 0,1%. Usa il [calcolatore di pendenza](../slope-calculator/) se conosci il dislivello e la distanza orizzontale. Scegli il valore n di Manning in base al rivestimento effettivo e alle sue condizioni. Vegetazione e detriti aumentano la resistenza, quindi un valore n maggiore produce meno portata a parità di tirante.

## Esempio di canaletta rettangolare

Con un fondo largo 2 m, un tirante di 1 m e pareti verticali, l’area bagnata è 2 m². Il fondo e le due pareti bagnate danno un perimetro bagnato di 4 m. La superficie libera è esclusa. Il raggio idraulico è quindi 0,5 m. Con una pendenza del fondo dello 0,1% e n pari a 0,015, la velocità media è circa 1,328 m/s e la portata è 2,656 m³/s.

## Formula di Manning e tirante normale

Per larghezza del fondo b, tirante y e pendenza delle sponde z, l’area è `A = y(b + zy)` e il perimetro bagnato è `P = b + 2y√(1 + z²)`. Il raggio idraulico è `R = A/P`. Con la pendenza S espressa come decimale, le equazioni metriche sono `V = R^(2/3) × √S / n` e `Q = AV`. Le misure in piedi vengono convertite in metri per il calcolo. Il calcolatore modifica y finché la portata calcolata coincide con quella desiderata.

La stima assume che la pendenza della linea dell’energia coincida con quella del fondo. Rigurgiti, curve e variazioni di sezione possono alterare il livello dell’acqua. Considera separatamente il franco quando confronti il tirante con l’altezza delle sponde. Per una tubazione piena con velocità nota usa il [calcolatore di portata in tubazione](../pipe-flow-rate-calculator/).
