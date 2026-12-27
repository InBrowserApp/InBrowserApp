## Trova il tuo quadrato Maidenhead

Inserisci prima la latitudine e poi la longitudine in gradi decimali. Ad esempio, `41.7148, -72.727` dà `FN31pr` con sei caratteri. Con le virgole decimali, separa le coordinate con un punto e virgola: `41,7148; -72,727`. Converti gradi, minuti e secondi con il [convertitore di coordinate](../dms-coordinate-converter/).

I radioamatori usano i locatori Maidenhead, detti anche locatori QTH, per scambiare posizioni approssimative nei collegamenti e nei log dei contest. Un locatore descrive un’area. Inserendo `fn31PR` si ottiene il centro dell’area, circa `41.7291667, -72.7083333`. Dal codice non si possono recuperare le coordinate originali della stazione.

## Quanto è preciso un locatore?

Ogni coppia codifica prima la longitudine e poi la latitudine. Più coppie restringono l’area e rendono la posizione più precisa. Scegli la precisione richiesta dal corrispondente o dal regolamento del contest.

- `FN` è un campo di 20° di longitudine per 10° di latitudine.
- `FN31` è un quadrato di 2° per 1°.
- `FN31pr` è un sottoquadrato di 5 per 2,5 primi d’arco.
- `FN31pr21` è un quadrato esteso di 30 per 15 secondi d’arco.

La larghezza in chilometri diminuisce verso i poli. Un punto su un confine interno appartiene alla cella a nord o a est. Per i limiti esterni +90° e +180° si usano l’ultima riga e colonna.

## Distanza e direzione tra quadrati

Inserisci un secondo locatore per stimare la distanza superficiale minima sull’ellissoide WGS 84. La direzione iniziale si misura in senso orario dal nord geografico, partendo dal centro del primo quadrato. Entrambi gli estremi sono centri dei quadrati, anche se hai inserito coordinate. Cambiare la lunghezza del locatore può quindi cambiare la stima.

Questa distanza non modella la propagazione radio. Per posizioni note delle stazioni usa la [distanza tra coordinate GPS](../latitude-longitude-distance-calculator/). Tutti i calcoli avvengono localmente senza richiedere la tua posizione.
