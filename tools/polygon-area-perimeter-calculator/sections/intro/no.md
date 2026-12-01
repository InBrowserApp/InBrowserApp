## Beregn areal og omkrets fra koordinater

Åpne en GeoJSON-fil, lim inn GeoJSON eller skriv ett par med breddegrad og lengdegrad per linje i desimalgrader. I en tekstliste skriver du breddegrad først, for eksempel `51.503, -0.127`. I GeoJSON er rekkefølgen lengdegrad, breddegrad. Velg **Beregn** for å se begge målene. En koordinatliste lukkes automatisk ved at det siste punktet kobles til det første.

## Slik måles hull og flere polygoner

Kantene følger de korteste geodetiske linjene på ellipsoiden WGS 84. Høydeverdier ignoreres. Arealet til et polygon er den minste av de to flatene ytterringen avgrenser, minus arealet av eventuelle hull. Omkretsen omfatter både ytterkanten og kantene rundt hullene. Hvis det finnes flere polygoner, summerer verktøyet målene for hvert polygon. Overlappende områder regnes med for hvert polygon som inneholder dem.

## Se polygonet på kartet og velg enheter

Kartet viser polygonene som brukes i beregningen, også omrisset av polygoner som krysser antimeridianen ved 180° lengde. Velg kvadratmeter, kvadratkilometer, hektar eller acre for arealet og meter, kilometer, fot eller engelske mil for omkretsen. Filer og koordinater blir værende i nettleseren.
