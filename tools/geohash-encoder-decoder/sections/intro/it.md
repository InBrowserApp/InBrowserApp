## Convertire coordinate in Geohash

Inserisci prima la latitudine e poi la longitudine in gradi decimali. Per esempio, `42.6, -5.6` produce `ezs42` a cinque caratteri. Se usi la virgola decimale, inserisci `42,6; -5,6`. Per coordinate in gradi, primi e secondi, usa prima il [convertitore di latitudine e longitudine](/it/tools/dms-coordinate-converter/).

Per decodificare un Geohash, incolla il codice e copia il centro o uno degli angoli. Le coppie di coordinate sono sempre nell’ordine **latitudine, longitudine**. GeoJSON usa l’ordine inverso. Tutte le conversioni avvengono nel browser senza inviare coordinate a un servizio di mappe.

## Perché il punto decodificato è diverso?

Un Geohash identifica una cella rettangolare di una griglia. Decodificando `ezs42` si ottiene il centro `42.60498046875, -5.60302734375`. Tutti i punti nella cella condividono lo stesso codice, quindi il punto originale non può essere ricavato dal solo codice. Gli angoli sud-ovest e nord-est descrivono il rettangolo di delimitazione.

## Come influisce la lunghezza sulla precisione?

Geohash divide alternativamente longitudine e latitudine, iniziando dalla longitudine. Ogni carattere codifica cinque decisioni e divide la cella precedente in 32 celle più piccole. Un codice più corto indica una cella superiore più grande. La dimensione mostrata stima la larghezza alla latitudine del centro e l’altezza lungo un meridiano usando un modello sferico della Terra. Le celle si restringono verso i poli.

Punti vicini possono trovarsi su lati opposti di un confine della griglia e avere prefissi molto diversi. Per misurare una distanza, usa il [calcolatore di distanza GPS](/it/tools/latitude-longitude-distance-calculator/) con le coordinate originali.
