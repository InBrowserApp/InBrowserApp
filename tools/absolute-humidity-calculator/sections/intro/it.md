## Quanto vapore acqueo c’è nell’aria?

A **20 °C (68 °F) e 50% di umidità relativa**, ogni metro cubo d’aria contiene circa **8,62 g** di vapore acqueo. A 30 °C e alla stessa umidità relativa ne contiene circa **15,14 g**. La sola percentuale non indica quanta umidità è presente.

Inserisci temperatura e umidità relativa misurate nello stesso luogo e momento. L’umidità assoluta è la massa di vapore acqueo per volume d’aria, in g/m³. L’umidità relativa confronta la pressione effettiva del vapore con quella di saturazione a quella temperatura.

## Come stimare la variazione per una stanza

Per una stanza rettangolare, moltiplica lunghezza, larghezza e altezza del soffitto. Una stanza di 5 × 4 × 2,5 m ha un volume di **50 m³**. A 20 °C e 50% di umidità relativa, la sua aria contiene circa **431,20 g** di vapore acqueo. Per raggiungere il 30% alla stessa temperatura, circa **172,48 g** devono lasciare l’aria.

Il calcolatore usa densità non arrotondate prima di moltiplicarle per il volume. Presuppone condizioni uniformi in uno spazio chiuso. Ricambio d’aria, occupanti e umidità trattenuta da mobili o pareti influiscono sulle stanze reali. È una variazione una tantum, non una capacità oraria di umidificatore o deumidificatore. Usa il [calcolatore dei ricambi d’aria orari](../air-changes-per-hour-calculator/) per controllare la ventilazione.

## Formula dell’umidità assoluta

Per la temperatura T in °C, l’approssimazione di Magnus fornisce la pressione di saturazione sull’acqua liquida in pascal. Sotto lo zero, la saturazione sul ghiaccio è diversa.

- `es = 610.94 × exp(17.625 × T / (243.04 + T))`
- `e = es × RH / 100`, dove RH è l’umidità relativa in percentuale.
- `AH = 1000 × e / (461.5 × (T + 273.15))` in g/m³, usando la legge dei gas ideali per il vapore acqueo.

Per la temperatura alla quale può iniziare la condensazione usa il [calcolatore del punto di rugiada](../dew-point-calculator/). Per i grammi di vapore per chilogrammo d’aria secca usa il rapporto di umidità nel [calcolatore del bulbo umido](../wet-bulb-calculator/).
