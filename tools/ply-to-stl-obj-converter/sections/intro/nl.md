## PLY naar STL of OBJ converteren

Kies **PLY-bestand openen** of sleep een ASCII- of binair `.ply`-bestand naar de converter. Kies STL of OBJ bij **Uitvoerformaat** en download het geconverteerde bestand. Kies **Voorbeeld proberen** om een kleine helling van veelhoekige vlakken te converteren. Verander desgewenst het uitvoerformaat met hetzelfde bronbestand. De conversie gebeurt lokaal in je browser.

## Het juiste uitvoerformaat kiezen

Gebruik STL voor een polygoonnet dat je in een slicer wilt openen. De converter verdeelt veelhoekige vlakken in driehoeken en schrijft een binair STL-bestand. Heb je een puntenwolk zonder vlakken? Gebruik OBJ om de punten te behouden en open het bestand in een OBJ-viewer die punten ondersteunt. Wil je van een puntenwolk een printbaar net maken, reconstrueer dan eerst het oppervlak met een daarvoor geschikt programma.

## Wat gebeurt er met schaal, normaalvectoren en kleuren?

Beide uitvoerformaten behouden de assen en coördinaateenheden van het bronbestand. Gebruikt het PLY-bestand millimeters, kies dan bij het importeren van het resultaat ook millimeters. STL gebruikt coördinaten met enkele precisie en bewaart de vlakken en hun normaalvectoren. OBJ bewaart de oppervlaktegeometrie en eventuele normaalvectoren van hoekpunten uit het PLY-bestand. Beide exports bevatten geometrie. In de [PLY-viewer](../ply-viewer/) kun je de kleuren van het oorspronkelijke bestand bekijken.
