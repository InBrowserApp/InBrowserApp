## Blu-ray-ondertitels in SUP of PGS met OCR omzetten naar SRT

1. Open een los `.sup`- of `.pgs`-bestand dat uit een Blu-ray-ondertitelspoor is geëxporteerd. De tool leest de afbeeldingen en tijdcodes op je apparaat.
2. Kies de taal van de ondertitels in de afbeeldingen en selecteer **Tekst herkennen**. Je browser laadt de OCR-engine en taalgegevens en verwerkt de afbeeldingen op je apparaat.
3. Gebruik **Vorige**, **Volgende** of **Naar ondertitel** om elke afbeelding te bekijken en de tekst te corrigeren. Kies **SRT downloaden** om de nagekeken ondertitels met hun oorspronkelijke timing op te slaan.

## Waarom is tekstherkenning nodig voor PGS-ondertitels?

PGS slaat elke ondertitel op als rasterafbeelding. De woorden zijn zichtbaar in de afbeelding. Om ze in een SRT-bestand te zetten, moeten de letters eerst uit de afbeelding worden gehaald. OCR leest de letters van elke afbeelding. Controleer de spelling, leestekens en regeleinden, vooral bij tekst in bijzondere lettertypen, op borden en in aftitelingen. Als OCR een ondertitel overslaat, kun je die zelf typen. Als je OCR opnieuw uitvoert, worden lege ondertitels ingevuld en blijft bestaande tekst behouden.

## Wat gebeurt er met de timing van de ondertitels?

De converter neemt de begin- en eindtijden uit het bronbestand over in het SRT-bestand, op de milliseconde nauwkeurig. Een afbeelding die verschijnt van `00:00:01,023` tot `00:00:03,017` houdt bijvoorbeeld precies die tijden in de SRT-uitvoer. Ondertitels zonder tekst of eindtijd worden overgeslagen. SRT bewaart tekst en tijdcodes, waardoor de positie op het scherm, kleuren en letterstijlen verloren gaan.
