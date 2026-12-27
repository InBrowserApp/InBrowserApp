## Hoe waarschijnlijk is een echt defect na een melding?

Stel dat 1% van de onderdelen defect is. Een scanner meldt 90% van de defecte en 5% van de goede onderdelen. Van 10.000 onderdelen verwacht je 90 terechte meldingen bij 100 defecte en 495 foutmeldingen bij 9.900 goede onderdelen. Slechts 90 van de 585 gemelde onderdelen zijn defect, ongeveer 15,38%. Zelfs een klein foutpositief percentage telt mee als goede onderdelen veel vaker voorkomen.

## De drie kansen invullen

Gebruik het basispercentage in de geteste populatie als a-priorikans. Het terecht-positieve percentage heet ook sensitiviteit. Trek de specificiteit, indien bekend, af van 100% voor het foutpositieve percentage. Zo betekent 95% specificiteit 5% foutpositieve meldingen bij goede onderdelen.

## Stelling van Bayes

Laat `A` een defect betekenen en `B` een melding. De kans op een melding is `P(B) = P(A) × P(B|A) + (1 − P(A)) × P(B|¬A)`. Deel de kans op een defect en een melding door dit totaal voor de a-posteriorikans: `P(A|B) = P(A) × P(B|A) / P(B)`.

Als een melding onmogelijk is, is de a-posteriorikans niet gedefinieerd. Verwachte aantallen kunnen gebroken zijn. Gebruik de binomiale optie in de [kansverdelingscalculator](../probability-distribution-calculator/) om de kans op een aantal meldingen bij onafhankelijke controles met dezelfde meldingskans te schatten.
