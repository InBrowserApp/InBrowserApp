## Een spanningsdeler berekenen

Kies de onbekende waarde. Vul de ingangsspanning en beide weerstanden in, of de gewenste uitgangsspanning en één weerstand. R1 verbindt de voeding met de uitgang en R2 verbindt de uitgang met massa. Kies Ω, kΩ of MΩ. Zonder belasting loopt dezelfde stroom door beide weerstanden en is de uitgangsspanning de spanning over R2.

`Vout = Vin × R2 / (R1 + R2)`

Bij 5 V en twee weerstanden van 10 kΩ is de uitkomst **2,5 V**. Kies R2 om met R1 = 15 kΩ van 5 V naar 2 V te gaan: nodig is **10 kΩ**.

## Waarom de spanning onder belasting daalt

Een belastingsweerstand RL tussen uitgang en massa staat parallel aan R2. Vervang R2 door `R2 × RL / (R2 + RL)`. Bij de twee weerstanden van 10 kΩ verlaagt een belasting van 10 kΩ de onderste tak tot 5 kΩ. De uitgang daalt tot ongeveer **1,667 V** en de ingangsstroom is ongeveer 0,333 mA. Voor R2 is de benodigde weerstand van de onderste tak `R1 × Vout / (Vin − Vout)`. Die moet kleiner zijn dan RL; anders kan geen eindige positieve R2 het doel bereiken.

## Praktische weerstanden kiezen

Dit model gaat uit van een ideale gelijkspanningsbron en vaste weerstanden. Gebruik een deler voor signalen of referenties; een wisselende stroom kan de spanning sterk veranderen. Controleer toleranties en ingangsgrenzen. Gebruik de [wet van Ohm](/tools/ohms-law-calculator/) voor het vermogen of het [DC Circuit Lab](/tools/dc-circuit-lab/) voor spanningsvallen.
