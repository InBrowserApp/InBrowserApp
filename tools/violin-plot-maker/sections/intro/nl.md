## Hoe maak ik een vioolplot van een spreadsheet?

Zet elke groep in een eigen kolom. Vergelijk bijvoorbeeld de bezorgtijden van drie routes, allemaal in minuten. Waarnemingen op dezelfde rij hoeven niet bij elkaar te horen. Laat bij kleinere steekproeven de overige cellen leeg en behoud de scheidingstekens. Een nul telt mee als waarneming.

Plak de kolommen en vink de optie voor groepsnamen aan als je de koprij hebt meegekopieerd. Gebruik het decimaalteken van de paginataal, in het Nederlands een komma. Kies bij een kommagescheiden CSV-bestand zelf ‘Komma’. Gebruik tabs of puntkomma’s tussen de kolommen als de getallen decimale komma’s bevatten.

## Hoe lees ik de vorm van de vioolplot?

De twee kanten van de viool zijn spiegelbeelden van dezelfde afgevlakte dichtheidsschatting. Bredere delen geven aan waar meer waarden bij elkaar liggen. Alle groepen delen dezelfde verticale schaal. Elke curve wordt apart geschaald tot dezelfde maximale breedte. Vergelijk de steekproefomvang daarom aan de hand van de getallen onder de groepen.

De witte stip is de mediaan. De donkere balk loopt van het eerste tot het derde kwartiel. Net als bij de [boxplot](../box-plot-maker/) worden de kwartielen berekend met lineaire interpolatie tussen de gesorteerde waarnemingen. Voor de waarden 1, 2, 3 en 4 is de mediaan 2,5. Het eerste kwartiel is 1,75 en het derde 3,25.

## Hoeveel afvlakking moet ik gebruiken?

Voor elke waarneming gebruikt de grafiek een gaussische kern. Standaard geldt per groep de regel van Scott. De bandbreedte is de steekproefstandaardafwijking van de kolom gedeeld door de vijfde wortel van de steekproefomvang van die kolom. De curven stoppen bij de laagste en hoogste waargenomen waarde.

Halveer de bandbreedte voor meer detail of verdubbel die om kleine hobbels af te vlakken. Een piek die bij een kleine aanpassing verdwijnt, kan door de afvlakking zijn ontstaan. Toon bij kleine steekproeven de afzonderlijke waarnemingen. Als alle waarden van een groep gelijk zijn, zie je alleen een markering.
