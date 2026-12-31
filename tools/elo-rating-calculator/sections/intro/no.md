## Hvor mange Elo-poeng kan du vinne eller tape?

Oppgi ratingtallene før partiet og velg en K-faktor for hver spiller. Les av raden for seier til A, remis eller seier til B. Hver resultatcelle viser ny rating og endringen i poeng. Bytt om spillerne for å se det samme oppgjøret fra motstanderens side.

Hvis A for eksempel har 1600 poeng og B har 1400, er forventet poengsum for A omtrent **75,97 %**. Med en K-faktor på 20 for begge får A **4,81** poeng ved seier, mister **5,19** ved remis og mister **15,19** ved tap. Når K-faktorene er like, endres ratingen til B med like mange poeng i motsatt retning.

## Forventet poengsum og Elo-formelen

Med ratingtallene A og B er forventet poengsum for A `E = 1 / (1 + 10^((B − A) / 400))`. For B er den `1 − E`. Ved lik rating er forventet poengsum et halvt poeng for hver spiller. Hvis partiet kan ende remis, inngår halve sannsynligheten for remis i forventet poengsum. Den viser derfor ikke alene hvor stor sjansen for seier er.

Poengsummen i partiet (score) er 1 ved seier, 0,5 ved remis og 0 ved tap. Ratingendringen er `K × (score − E)`. Legg den til ratingen før partiet. Jo høyere K er, desto mer endres ratingen ved samme resultat. Med ulike K-faktorer kan den ene spilleren vinne flere eller færre poeng enn den andre taper.

## Hvilken K-faktor bør du bruke?

Bruk verdien som klubben eller turneringsledelsen har fastsatt. I eksemplet er den 20. Kalkulatoren bruker en skala på 400 poeng uten å sette noen øvre grense for ratingforskjellen. Verdiene som vises, rundes av til to desimaler etter beregningen. En svært liten endring kan bli avrundet til null.

Offisielle sjakkratinger kan bygge på poengtabeller, øvre grenser og samlede oppdateringer for en ratingperiode. Noen nettplattformer bruker Glicko eller andre systemer. Til en klubbturnering kan du også lage et [kampoppsett](../tournament-bracket-scheduler/) og bruke [sjakkuret](../online-chess-clock/).
