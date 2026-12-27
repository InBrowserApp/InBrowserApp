## Hoeveel water kan een kanaal afvoeren?

Kies **Debiet berekenen** om het debiet bij een bekende waterdiepte te schatten. Kies **Diepte berekenen** om de normale waterdiepte voor een gewenst debiet te schatten. Meet de diepte verticaal van de bodem tot het wateroppervlak. Bij het wisselen van eenheden worden de afmetingen en het debiet omgerekend.

- Vul voor een rechthoekige goot de binnenbreedte in en stel de taludhelling in op 0.
- Vul voor een trapeziumvormige sloot waarvan de zijden per 1 m hoogte 2 m horizontaal uitlopen de waarde 2 in. Gebruik de breedte van de vlakke bodem zonder de taluds.
- Stel voor een symmetrisch V-vormig kanaal de bodembreedte in op 0 en vul een positieve taludhelling in.

Vul de bodemhelling in de lengterichting in als percentage. Een verval van 1 m over 1.000 m is 0,1%. Gebruik de [hellingcalculator](../slope-calculator/) als je het verval en de horizontale afstand kent. Kies Mannings n op basis van de werkelijke bekleding en de toestand daarvan. Begroeiing en vuil verhogen de weerstand, zodat een hogere n bij dezelfde diepte minder debiet geeft.

## Voorbeeld van een rechthoekige goot

Bij een bodembreedte van 2 m, een diepte van 1 m en verticale wanden is het doorstroomoppervlak 2 m². De bodem en beide natte wanden geven een natte omtrek van 4 m. Het vrije oppervlak telt niet mee. De hydraulische straal is dus 0,5 m. Bij een bodemhelling van 0,1% en een n van 0,015 is de gemiddelde snelheid ongeveer 1,328 m/s en het debiet 2,656 m³/s.

## Formule van Manning en normale waterdiepte

Voor bodembreedte b, waterdiepte y en taludhelling z is het oppervlak `A = y(b + zy)` en de natte omtrek `P = b + 2y√(1 + z²)`. De hydraulische straal is `R = A/P`. Met helling S als decimaal zijn de metrische vergelijkingen `V = R^(2/3) × √S / n` en `Q = AV`. Maten in voet worden voor de berekening naar meters omgerekend. De rekentool past y aan tot het berekende debiet overeenkomt met het gewenste debiet.

Deze schatting gaat ervan uit dat de helling van de energielijn gelijk is aan de bodemhelling. Opstuwing, bochten en veranderingen in de doorsnede kunnen het waterpeil beïnvloeden. Houd apart rekening met de waakhoogte bij het vergelijken van de diepte met de oeverhoogte. Gebruik voor een volle leiding met bekende snelheid de [rekentool voor leidingdebiet](../pipe-flow-rate-calculator/).
