## Slik beregner du en korrelasjonsmatrise

Kopier kolonner fra et regneark med navnene i første rad. Hver rad skal være én observasjon, for eksempel salg og vær på samme dag. Utelat datoer, ID-er og andre etiketter. Uten overskrifter kan du slå av valget for første rad for å bruke A, B, C osv. Bruk tabulator eller semikolon mellom kolonnene ved desimalkomma.

Les av cellen der to variabler møtes. I eksemplet med seks dager er Pearson-korrelasjonen mellom temperatur og salg av kald drikke omtrent **0,951**. For varm drikke er den **−0,922**. Matrisen er symmetrisk, og diagonalen sammenligner hver kolonne med seg selv.

## Pearson eller Spearman?

**Pearsons r** måler lineær sammenheng. Summen av de parvise produktene av avvik fra gjennomsnittene deles på kvadratroten av produktet av de to summene av kvadrerte avvik. Én uteligger kan påvirke resultatet mye. Se et spredningsdiagram for et par i [kalkulatoren for lineær regresjon](../linear-regression-calculator/).

**Spearmans ρ** måler hvor konsekvent én variabel øker eller avtar når den andre øker. Pearsons formel brukes på rangene. Like verdier får gjennomsnittlig rang. Ved sammenligning med salg av kald drikke får de to dagene med 22 grader begge rang 4,5.

## Hva betyr fargene og utvalgsstørrelsene?

Verdier nær +1 viser en sterk positiv sammenheng, mens verdier nær −1 viser en sterk negativ sammenheng. Null kan skjule en krumlinjet sammenheng. Korrelasjon alene viser ikke årsak og virkning.

Hver celle bruker bare rader med begge verdiene. Rangene beregnes på nytt for disse radene. Ett manglende besøkstall gir fem observasjoner for parene som omfatter besøkende. Med kun to observasjoner der begge variablene varierer, er koeffisienten alltid +1 eller −1. Sjekk derfor **n**. Korrelasjon med en konstant kolonne er ikke definert.

Kopier koeffisientene til et regneark eller last ned en CSV-fil. Kolonnenavnene følger med, og udefinerte verdier står tomme. For å sammenligne spredningen kan du [lage et boksplott](../box-plot-maker/).
