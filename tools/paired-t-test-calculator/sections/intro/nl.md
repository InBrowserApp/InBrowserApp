## Wanneer gebruik je een gepaarde t-toets

Gebruik een gepaarde t-toets om twee scores van dezelfde leerling, metingen van twee instrumenten op dezelfde objecten of metingen van bewust gevormde paren te vergelijken. Elke regel moet bij hetzelfde paar horen. Door de kolommen afzonderlijk te sorteren gaat die samenhang verloren. Gebruik voor onafhankelijke groepen de [t-toets voor twee onafhankelijke steekproeven](../two-sample-t-test-calculator/).

Plak twee numerieke kolommen zonder kopregel. Elke regel bevat eerst de waarde voor en daarna de waarde na. Controleer de brongegevens als een meting ontbreekt. Schuif de resterende waarden nooit omhoog om een gat te vullen. De toets gebruikt alleen volledige paren.

## Voorbeeld met scores voor en na

In het voorbeeld verandert de eerste score van 68 naar 72, een verschil van +4. De acht verschillen zijn 4, 2, −1, 5, 3, 1, 2 en 0. De gemiddelde toename is 2 punten, met een 95%-betrouwbaarheidsinterval van ongeveer 0,33 tot 3,67 punten.

De toets geeft `t = 2,828` met 7 vrijheidsgraden en een tweezijdige p-waarde van ongeveer 0,0255. Als je de kolommen omwisselt, veranderen de tekens van het gemiddelde verschil en de t-waarde. Het interval wordt ongeveer −3,67 tot −0,33 en de p-waarde blijft gelijk.

## Formule en interpretatie

Trek voor elke regel de eerste meting af van de tweede. Laat `n` het aantal paren zijn, `d` het gemiddelde van de verschillen en `s` hun steekproefstandaardafwijking. De standaardfout is `s / √n`. Deel het gemiddelde verschil door deze standaardfout om `t` te krijgen. Het 95%-interval strekt zich aan weerszijden van het gemiddelde uit over één kritieke t-waarde maal de standaardfout, met `n − 1` vrijheidsgraden.

De toets veronderstelt onafhankelijke paren. Controleer bij kleine steekproeven of de **verschillen** ongeveer normaal verdeeld zijn zonder sterke uitschieters. Als alle verschillen gelijk zijn, is de standaardfout nul en kan de toets niet worden berekend.

Onder deze aannames en bij een gemiddeld verschil van nul in de populatie is de p-waarde de kans op een t-waarde die in beide richtingen minstens zo ver van nul ligt. Gebruik de geschatte verandering en het [betrouwbaarheidsinterval](../confidence-interval-calculator/) om de omvang en onzekerheid van het effect te beoordelen. Een kleine p-waarde alleen bewijst geen oorzakelijk verband.
