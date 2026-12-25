## Come calcolare un partitore di tensione

Scegli l’incognita. Inserisci la tensione di ingresso e entrambe le resistenze, oppure la tensione di uscita desiderata e una resistenza. R1 collega l’alimentazione all’uscita e R2 collega l’uscita a massa. Scegli Ω, kΩ o MΩ. Senza carico la stessa corrente attraversa entrambe le resistenze e l’uscita è la tensione ai capi di R2.

`Vout = Vin × R2 / (R1 + R2)`

Con 5 V e due resistenze da 10 kΩ si ottengono **2,5 V**. Per ottenere 2 V da 5 V con R1 = 15 kΩ, seleziona R2: servono **10 kΩ**.

## Perché la tensione cala sotto carico

Un carico resistivo RL tra uscita e massa è in parallelo a R2. Sostituisci R2 con `R2 × RL / (R2 + RL)`. Con le due resistenze da 10 kΩ, un carico da 10 kΩ riduce il ramo inferiore a 5 kΩ. L’uscita scende a circa **1,667 V** e la corrente di ingresso è circa 0,333 mA. Per calcolare R2, la resistenza richiesta nel ramo inferiore è `R1 × Vout / (Vin − Vout)`. Deve essere minore di RL; altrimenti nessun valore positivo finito di R2 raggiunge l’obiettivo.

## Scegliere resistenze pratiche

Il modello assume una sorgente continua ideale e resistenze fisse. Usa il partitore per segnali o riferimenti; una corrente variabile può modificare molto la tensione. Controlla tolleranze e limiti di ingresso. Usa la [legge di Ohm](/tools/ohms-law-calculator/) per la potenza dissipata o il [DC Circuit Lab](/tools/dc-circuit-lab/) per le cadute di tensione.
