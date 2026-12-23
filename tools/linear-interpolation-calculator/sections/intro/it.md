## Come interpolare tra due punti

Inserisci due coppie di numeri o incolla due colonne di un foglio di calcolo senza intestazioni. Metti prima X e poi Y. Inserisci il valore X desiderato. Il calcolatore ordina i punti per X e usa i due vicini che racchiudono il valore richiesto.

Ad esempio, un sensore legge 24 a 10 secondi e 42 a 20 secondi. A 15 secondi, a metà tra le letture, la stima è 33. Ogni intervallo può avere una pendenza diversa.

## Formula di interpolazione lineare

`y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)`

La frazione `(x − x₁) / (x₂ − x₁)` indica la posizione nell’intervallo. Moltiplicala per la variazione di Y e aggiungi la Y iniziale. Ogni X deve essere univoca. Se X coincide con una riga, il calcolatore restituisce direttamente la sua Y.

## Quando usare l’estrapolazione

Fuori dalla tabella, il calcolatore prolunga il primo o l’ultimo segmento. Considera il risultato una stima. Un sensore può raggiungere il proprio limite o una tendenza può cambiare oltre l’intervallo misurato.

Per il tasso di variazione tra due punti, usa il [calcolatore della pendenza](/it/tools/slope-calculator/). Per adattare una sola linea di tendenza a misure rumorose, usa la [regressione lineare](/it/tools/linear-regression-calculator/).
