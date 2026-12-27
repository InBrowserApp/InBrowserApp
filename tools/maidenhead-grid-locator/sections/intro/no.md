## Finn Maidenhead-ruten din

Skriv først inn breddegrad og deretter lengdegrad i desimalgrader. For eksempel gir `41.7148, -72.727` resultatet `FN31pr` med seks tegn. Ved desimalkomma skilles koordinatene med semikolon: `41,7148; -72,727`. Gjør om grader, minutter og sekunder med [koordinatomregneren](../dms-coordinate-converter/).

Radioamatører bruker Maidenhead-lokatorer, også kalt QTH-lokatorer, til å utveksle omtrentlige posisjoner ved kontakter og i konkurranselogger. En lokator beskriver et område. `fn31PR` gir områdets sentrum, omtrent `41.7291667, -72.7083333`. Stasjonens opprinnelige koordinater kan ikke hentes ut fra koden.

## Hvor nøyaktig er en lokator?

Hvert par koder først lengdegrad og deretter breddegrad. Flere par begrenser området og gir en mer nøyaktig posisjon. Velg presisjonen som motstasjonen eller konkurransereglene krever.

- `FN` er et felt på 20° lengdegrad og 10° breddegrad.
- `FN31` er en rute på 2° ganger 1°.
- `FN31pr` er en delrute på 5 ganger 2,5 bueminutter.
- `FN31pr21` er en utvidet rute på 30 ganger 15 buesekunder.

Bredden i kilometer avtar mot polene. Et punkt på en indre grense tilhører cellen nord eller øst for grensen. For yttergrensene +90° og +180° brukes siste rad og kolonne.

## Avstand og peiling mellom ruter

Skriv inn en lokator til for å anslå den korteste overflateavstanden på WGS 84-ellipsoiden. Startpeilingen måles med klokken fra geografisk nord, med utgangspunkt i sentrum av den første ruten. Begge endepunktene er rutenes sentre, selv om du skrev inn koordinater. Endret lokatorlengde kan derfor endre anslaget.

Avstanden modellerer ikke radiobølgeutbredelse. For kjente stasjonsposisjoner kan du bruke [avstand mellom GPS-koordinater](../latitude-longitude-distance-calculator/). Alle beregninger skjer lokalt uten at posisjonen din etterspørres.
