## Wanneer gebruik je een t-toets voor twee steekproeven?

Gebruik Welch’s t-toets om gemiddelden van twee onafhankelijke groepen te vergelijken, ook bij verschillende omvang of variantie. Vergelijk bijvoorbeeld examenscores van twee groepen studenten. Legden dezelfde studenten beide toetsen af, gebruik dan een gepaarde toets. Ook binnen elke groep moeten waarnemingen onafhankelijk zijn. Kijk bij kleine steekproeven naar ongeveer normale verdelingen zonder sterke uitschieters.

Voer per groep omvang, gemiddelde en **steekproefstandaardafwijking** in (met `n − 1`). Bereken deze statistieken bij individuele scores apart met de [standaardafwijkingscalculator](../standard-deviation-percentile-calculator/). Beide steekproefafwijkingen moeten hier positief zijn.

## De p-waarde en het betrouwbaarheidsinterval lezen

Stel dat 30 studenten in A gemiddeld 85 punten haalden met standaardafwijking 10. In B haalden 25 studenten gemiddeld 79 met standaardafwijking 12. Het waargenomen verschil is **6 punten**. Het 95%-betrouwbaarheidsinterval voor het verschil tussen populatiegemiddelden loopt van ongeveer −0,07 tot 12,07 punten.

De standaardfout is `SE = √(10²/30 + 12²/25)`. Zes gedeeld door deze fout geeft `t ≈ 1,99`. Welch’s formule geeft ongeveer 46,83 vrijheidsgraden. Bij gelijke populatiegemiddelden en onder de toetsaannames is de kans op een minstens zo extreme t-statistiek in beide richtingen ongeveer **5,25%**.

Bij een significantieniveau van 5% is dit resultaat onvoldoende om gelijke gemiddelden te verwerpen. Het interval bevat nul en laat ook een aanzienlijk voordeel voor A toe. De toets bewijst geen gelijkwaardigheid. Gebruik de [betrouwbaarheidsintervalcalculator](../confidence-interval-calculator/) voor één populatiegemiddelde.
