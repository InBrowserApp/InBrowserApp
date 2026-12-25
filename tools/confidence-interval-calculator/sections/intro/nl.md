## Een betrouwbaarheidsinterval voor een gemiddelde berekenen

Voer voor onafhankelijke metingen met onbekende populatiestandaardafwijking de steekproefomvang, het gemiddelde en de **steekproef**standaardafwijking in (berekend met `n − 1`). Gebruik voor individuele waarden eerst de [standaardafwijkingscalculator](../standard-deviation-percentile-calculator/).

Stel dat 25 leveringen gemiddeld 40 minuten duurden met een steekproefstandaardafwijking van 5 minuten. De standaardfout is `5 / √25 = 1` minuut. Bij 95% betrouwbaarheid en 24 vrijheidsgraden is de kritieke t-waarde ongeveer 2,064. Met de foutmarge geeft dat **37,94 tot 42,06 minuten** voor het populatiegemiddelde. Individuele leveringen kunnen veel langer duren. Bij kleine steekproeven veronderstelt de t-methode een ongeveer normale populatie. Sterke scheefheid of uitschieters kunnen het resultaat vertekenen.

## Een proportie uit aantallen schatten

Als 60 van 100 respondenten ja antwoorden, voer je 100 en 60 in. De waargenomen proportie is 60% en het 95%-Wilson-score-interval ongeveer **50,20% tot 69,06%**. Gebruik onafhankelijke waarnemingen met twee mogelijke uitkomsten en een gemeenschappelijke succeskans.

Wilson-grenzen blijven tussen 0% en 100%, ook bij kleine aantallen. Bij nul successen in 10 pogingen is de bovenste 95%-grens nog ongeveer 27,75%. Een eenvoudig symmetrisch interval rond de waargenomen proportie zou hier breedte nul hebben.

## Wat betekent 95% betrouwbaarheid?

Bij veel vergelijkbare willekeurige steekproeven zou onder de modelaannames ongeveer 95% van de zo berekende intervallen de werkelijke populatiewaarde bevatten. De werkelijke dekking kan variëren, vooral bij discrete aantallen. Het percentage beschrijft de procedure, niet het aandeel waarnemingen binnen het interval.

Meer betrouwbaarheid maakt het interval breder bij dezelfde gegevens. Grotere steekproeven maken het meestal smaller, maar herstellen geen selectiebias. Gebruik de [steekproefomvangcalculator](../survey-sample-size-calculator/) voor een enquête met gewenste foutmarge.
