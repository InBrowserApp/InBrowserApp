## Hoeveel stapimpulsen verplaatsen een as 1 mm?

Gebruik het aantal volle stappen van de motor, de microstapinstelling van de driver en de afstand die de wagen per motoromwenteling aflegt. Deel de impulsen per omwenteling door die afstand voor het aantal **stappen per millimeter**.

Een motor van 1,8° maakt `360 / 1.8 = 200` volle stappen per omwenteling. Bij 1/16 microstappen stuurt de besturing `200 × 16 = 3200` impulsen per omwenteling. Gebruik de onderverdeling die voor de stapingang van de driver is ingesteld. Interne interpolatie naar een hogere resolutie verandert dit aantal niet.

## Tandriemen en spindels

Vermenigvuldig bij een riemas de afstand tussen de riemtanden met het aantal tanden van de **aandrijfpoelie**. Bij een steek van 2 mm en 20 tanden verplaatst één omwenteling de riem 40 mm. De instelling is `3200 / 40 = 80` stappen/mm. Eén impuls vertegenwoordigt een nominale verplaatsing van 0,0125 mm of 12,5 µm.

Voer bij een spindelas de **spoed** direct in als de specificatie de verplaatsing per omwenteling vermeldt. Vermenigvuldig anders de draadsteek met het aantal gangen. De steek is de axiale afstand tussen aangrenzende draadgangen. Tel de onafhankelijke draadbeginnen aan het uiteinde van de spindel. Een steek van 2 mm met vier gangen geeft `2 × 4 = 8 mm` per omwenteling en `3200 / 8 = 400` stappen/mm. Met 2 mm als spoed zou de instelling viermaal te hoog zijn.

## Welke waarde hoort in de besturing?

Marlin en GRBL gebruiken stappen per millimeter voor lineaire assen. Klipper gebruikt `rotation_distance` in millimeters en stelt het aantal motorstappen en de microstappen afzonderlijk in. In de voorbeelden is die afstand 40 voor de riem en 8 voor de spindel. Een andere microstapinstelling verandert het aantal impulsen, maar niet de mechanische verplaatsing per omwenteling.

De berekeningen gaan uit van een direct gekoppelde poelie of spindel en een gelijke verplaatsing van de wagen en de riem of moer. Voor reducties en systemen met bewegende poelies zijn de werkelijke overbrengingsverhoudingen nodig. Speling, doorbuiging en motorbelasting kunnen de positioneernauwkeurigheid beperken. Controleer de opstelling met een korte, langzame beweging waarbij de as ruimte heeft. Gebruik voor gemeten filamenttoevoer de [extruderkalibratiecalculator](/nl/tools/extruder-calibration-calculator/).
