## Hoeveel kan verdamping de lucht afkoelen?

De gewone luchttemperatuur is de **drogeboltemperatuur**. Als water in onverzadigde lucht verdampt, neemt het warmte op. De thermodynamische natteboltemperatuur schat waar die afkoeling stopt als de lucht verzadigd raakt zonder warmte met de omgeving uit te wisselen.

Bij **30 °C, 50% relatieve luchtvochtigheid en 1013,25 hPa** is de natteboltemperatuur ongeveer **22,0 °C (71,6 °F)**. Het verschil van 8,0 °C heet de natteboldepressie en geeft een ideale grens voor directe verdampingskoeling. Echte koelers koelen meestal minder. Bij 100% relatieve luchtvochtigheid zijn de temperaturen gelijk.

## Welke druk moet ik invoeren?

Gebruik de stationsdruk op de meetlocatie. Veel weerapps tonen druk die is omgerekend naar zeeniveau; die kan op hoogte te hoog zijn. Eén millibar is gelijk aan één hectopascal (hPa). Vermenigvuldig kilopascal met 10 voor hPa. Bij dezelfde 30 °C en 50% luchtvochtigheid daalt de schatting bij 850 hPa tot ongeveer 21,6 °C.

## Hoe de berekening werkt

De calculator gebruikt psychrometrische vergelijkingen van ASHRAE. De relatieve luchtvochtigheid als fractie maal de verzadigingsdampdruk geeft de dampdruk `e`. Met de totale druk `P` in dezelfde eenheid is het vochtgehalte `W = 0.621945 × e / (P − e)` in kilogram waterdamp per kilogram droge lucht. De weergave gebruikt gram per kilogram.

Voor temperatuur `T` in °C is de enthalpie van vochtige lucht `1.006T + W(2501 + 1.86T)` in kJ per kilogram droge lucht. De berekening verkleint het temperatuurinterval totdat de energiebalans bij verzadiging overeenkomt met het ingevoerde vochtgehalte. Onder het vriespunt gebruikt zij ijs voor het natte oppervlak. Als zowel ijs als water rond het vriespunt een oplossing opleveren, gebruikt de calculator het resultaat voor vloeibaar water. Een vloeibare lont kan rond het vriespunt een andere waarde geven.

## Natte bol, dauwpunt en hittestress

Het [dauwpunt](/nl/tools/dew-point-calculator/) is de temperatuur waarbij afkoelende lucht zonder toevoeging van vocht verzadigd raakt. De [hitte-index](/nl/tools/heat-index-calculator/) schat hoe heet vochtige lucht in de schaduw aanvoelt. Voor beoordeling van hittestress met WBGT zijn aanvullende metingen nodig, waaronder stralingswarmte. Deze berekening bepaalt geen veilige blootstellingsduur.
