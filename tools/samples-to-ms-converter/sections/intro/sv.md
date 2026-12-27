## Hur många millisekunder är en ljudsampling?

Vid 48 kHz varar en sampling cirka 0,020833 ms. Vid 44,1 kHz varar den cirka 0,022676 ms. Använd projektets samplingsfrekvens i hertz, exempelvis `48000`. För stereo räknar du samplingsramar. Vänster och höger sampling vid samma tidpunkt räknas som en ram.

För att omvandla samplingar till millisekunder multiplicerar du antalet med 1 000 och delar med frekvensen. Om ett insticksprogram anger 480 samplingars fördröjning vid 48 kHz är fördröjningen `480 × 1000 / 48000 = 10 ms`. Kontrollera om ljudprogrammet redan kompenserar innan du flyttar ett klipp.

## Omvandla millisekunder till samplingar

Multiplicera tiden i millisekunder med samplingsfrekvensen och dela med 1 000. För en redigering på 5 ms vid 44,1 kHz är resultatet `5 × 44100 / 1000 = 220.5` samplingar. En redigerare som flyttar klipp i hela samplingar behöver ett avrundat värde. Omvandlaren avrundar här halvvägs uppåt till 221 samplingar, cirka 5,011338 ms.

För ett tempobaserat delay använder du först [BPM till millisekunder-kalkylatorn](/sv/tools/bpm-to-ms-calculator/) och anger sedan tiden här.

## Hur mycket latens ger en ljudbuffert?

En buffert på 256 samplingar vid 48 kHz innehåller cirka 5,333 ms ljud. Halverad buffertstorlek halverar tiden och ger datorn mindre tid att behandla varje block. Prova en större buffert om du hör klick eller avbrott.

Tabellen visar en buffert. Inspelning och medhörning kan involvera in- och utbuffertar, omvandlare, drivrutiner och insticksprogram. Mät en loopback-inspelning för faktisk latens tur och retur. För inspelningsutrymme använder du [ljudfilstorlekskalkylatorn](/sv/tools/audio-file-size-calculator/).
