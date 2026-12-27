## Zo bereken je de vervangingscapaciteit

Voer de waarde op elke condensator in en kies de eenheid. Voeg voor elk extra onderdeel een rij toe. Beide uitkomsten worden tegelijk bijgewerkt, zodat je de twee manieren om dezelfde onderdelen aan te sluiten kunt vergelijken. Staat er `104` op een keramische condensator, dan vertaalt de [condensatorcodecalculator](../capacitor-code-calculator/) dit naar 100 nF.

Zo zijn 100 nF en 0,1 µF gelijk omdat 1 µF gelijk is aan 1000 nF. Deze twee condensatoren leveren in serie **50 nF** op en parallel **200 nF**. Dit helpt bij de keuze van onderdelen voor een [RC-tijdschakeling](../rc-time-constant-calculator/).

## Welke formule geldt?

Gebruik bij handmatig rekenen voor alle waarden dezelfde eenheid.

- **In serie** vormen de condensatoren één pad zonder vertakkingen ertussen. Tel de omgekeerden op en neem het omgekeerde van de som. Voor twee condensatoren geldt `C = C1 × C2 / (C1 + C2)`. De uitkomst is kleiner dan de kleinste capaciteit.
- **Parallel** is elke condensator aangesloten op dezelfde twee knooppunten. De capaciteiten worden direct opgeteld, dus `C = C1 + C2 + …`. De uitkomst is groter dan de grootste capaciteit.

Vervang in een gemengde schakeling een groep die volledig in serie of parallel staat door de vervangingscapaciteit. Herhaal dit voor de overige groepen.

## Kan ik de nominale spanningen optellen?

Deze rekenmachine gebruikt ideale capaciteiten. Hij bepaalt geen veilige bedrijfsspanning. Parallel staat over elk onderdeel de volledige aangelegde spanning. In serie kan de spanning ongelijk verdeeld zijn door verschillen in capaciteit en lekstroom. Controleer de datasheets van de onderdelen voordat je een schakeling bouwt.
