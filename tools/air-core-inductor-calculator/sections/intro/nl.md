## Een luchtspoel opmeten

Gebruik een cilindrische spoel zonder magnetische kern, met één laag gelijkmatig verdeelde windingen. Meet de gemiddelde diameter **D** van hart tot hart van de draad aan weerszijden van de spoel. Ligt de draad strak om een spoelvorm van 24,4 mm doorsnee en is de draaddiameter inclusief isolatie 1 mm, dan is de gemiddelde diameter **25,4 mm**. De wikkellengte **ℓ** meet je langs de as van de spoel, zonder de aansluitdraden. Dit is iets anders dan de totale lengte van de gewikkelde draad.

Kies voor beide maten dezelfde lengte-eenheid. Kies voor een bestaande spoel ‘Zelfinductie’ en tel de volledige windingen. Kies voor een nieuw ontwerp ‘Aantal windingen’ en vul de gewenste zelfinductie in nH, µH of mH in.

## Formule van Wheeler voor enkellaagse spoelen

Met de gemiddelde straal `r = D / 2` en de wikkellengte `ℓ`, beide in inch, bereken je de zelfinductie in microhenry bij benadering met `L = r² × N² / (9r + 10ℓ)`. De rekenmachine gebruikt 25,4 mm per inch om metrische maten om te rekenen.

Voor een spoel met een diameter van 1 inch, een lengte van 1 inch en 20 windingen krijg je `L = 0.5² × 20² / (9 × 0.5 + 10 × 1)`, oftewel ongeveer **6,90 µH**. Verdubbel je het aantal windingen bij gelijke diameter en lengte, dan wordt de geschatte zelfinductie vier keer zo groot.

## Hoeveel windingen heb je nodig voor 10 µH?

Los je de formule bij dezelfde maten op voor N, dan krijg je ongeveer **24,08 windingen**. Bij een vaste wikkellengte geven 24 windingen ongeveer 9,93 µH en 25 windingen ongeveer 10,78 µH. Pas de afstand tussen de windingen aan om de wikkellengte gelijk te houden. Past de draad niet, wijzig dan de maten en reken opnieuw. De [AWG-omrekentool](/nl/tools/awg-wire-size-converter/) geeft de diameter van de blanke draad. Houd extra ruimte vrij voor de isolatie.

## Wanneer moet je de werkelijke zelfinductie meten?

De benadering werkt het best als de wikkellengte groter is dan 0,4 keer de diameter. Heel weinig windingen, grote tussenruimten, metaal in de buurt en parasitaire capaciteit kunnen de uitkomst beïnvloeden. Ferrietkernen, meerlaagse wikkelingen en platte spiralen vragen om andere modellen. Meet voor de afstemming de zelfinductie van de afgewerkte spoel met een meter en gebruik de meetwaarde om de [LC-resonantiefrequentie te berekenen](/nl/tools/lc-resonant-frequency-calculator/).
