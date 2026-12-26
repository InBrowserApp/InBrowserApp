## Cosa significa 10S3P su un pacco batteria?

Il pacco ha **10 gruppi in serie** (10S), ciascuno con **3 celle in parallelo** (3P). Inserisci la tensione nominale e la capacità dichiarata di **una cella**. Usa la tensione nominale indicata sulla cella o nel datasheet. La tensione a carica completa è più alta.

Per una cella da 3,6 V e 3000 mAh (3 Ah), un pacco 10S3P ha:

- **30 celle** da 10 × 3.
- **36 V** di tensione nominale da 10 × 3,6 V.
- **9 Ah** di capacità da 3 × 3 Ah.
- **324 Wh** di energia nominale da 36 V × 9 Ah.

## Perché confrontare i wattora invece degli ampereora?

I gruppi in serie sommano le tensioni. Le celle in parallelo sommano le capacità in ampereora. Collegando le stesse 30 celle come **5S6P**, i valori diventano **18 V e 18 Ah**. L’energia nominale resta **324 Wh**. Il doppio degli ampereora a metà tensione dà la stessa energia. I pacchi non sono intercambiabili solo perché hanno la stessa energia.

## Quanto durerà il pacco?

Usa il [calcolatore dell’autonomia della batteria](../battery-runtime-calculator/) con i wattora del pacco e il carico medio in watt. L’energia utilizzabile dipende da temperatura, età, velocità di scarica, tensione di interruzione e perdite di conversione.

I calcoli presuppongono celle identiche e abbinate. I soli valori nominali non stabiliscono limiti di corrente sicuri, compatibilità del caricabatterie o requisiti di protezione.
