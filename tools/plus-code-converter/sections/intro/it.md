## Convertire un Plus Code in coordinate GPS

Un Plus Code, detto anche Open Location Code, identifica un’area rettangolare. Può descrivere un ingresso per consegne o un punto d’incontro senza indirizzo stradale. Incolla un codice completo con il segno più per ottenere centro e due angoli. Le coordinate restano nel browser.

Per esempio, `8FVC2222+22` ha centro in `47.0000625, 8.0000625`. Il primo numero è la latitudine e il secondo la longitudine. Tutti i punti della cella condividono il codice, quindi la decodifica non recupera la lettura GPS originale.

## Come usare un Plus Code breve

Un indirizzo locale può mostrare solo `2222+22` seguito dal nome di un luogo. Inserisci solo il codice e un punto vicino come `47, 8` in questo esempio. Il convertitore ripristina il prefisso mancante trovando la cella corrispondente più vicina. Non cerca i nomi dei luoghi.

Lo stesso codice breve può riferirsi a molti luoghi. Un riferimento lontano può dare un risultato errato. Verifica le coordinate e condividi il codice completo se il destinatario si trova altrove.

## Scegliere la precisione

Per generare un codice inserisci latitudine e longitudine in gradi decimali. Per gradi, minuti e secondi usa prima il [convertitore di coordinate](/it/tools/dms-coordinate-converter/). Con virgole decimali inserisci `47,0000625; 8,0000625`.

I 10 caratteri predefiniti escludono il segno più. La cella è alta circa 14 metri e larga fino a 14 metri all’equatore. Un undicesimo carattere la divide in cinque righe e quattro colonne. Più cifre non migliorano la precisione del sensore GPS. La [specifica Open Location Code](https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md) definisce fino a 15 caratteri significativi. Per un’altra griglia usa il [convertitore Geohash](/it/tools/geohash-encoder-decoder/).
