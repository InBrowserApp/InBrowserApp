## Hoeveel uitvaltijd staat 99,9% beschikbaarheid toe?

Een service level agreement (SLA) kan 99,9% beschikbaarheid beloven. Bij een dienst die altijd draait, blijft 0,1% van de meetperiode over voor storingen. Dat komt neer op **43 minuten en 12 seconden** over 30 dagen en **44 minuten en 38,4 seconden** over 31 dagen. Gebruik het aantal dagen uit de overeenkomst, inclusief 366 dagen voor een schrikkeljaar.

## Vergelijk een incident met je doel

Kies een standaardwaarde of vul een percentage en het aantal dagen in. Tel voor de werkelijke beschikbaarheid de minuten op waarin de dienst niet beschikbaar was. Tel overlappende incidenten slechts één keer. Een storing van 45 minuten uitvaltijd in 30 dagen levert ongeveer 99,89583% beschikbaarheid op, **1 minuut en 48 seconden boven** de toegestane uitvaltijd bij 99,9%.

- Toegestane uitvaltijd in minuten = dagen × 1.440 × (1 − doelpercentage / 100).
- Werkelijke beschikbaarheid (%) = 100 × (1 − uitvaltijd in minuten / totaal aantal minuten).

Tel storingsduren op met de [tijdcalculator](../time-adder/). Deel seconden door 60 om minuten te krijgen. Laat het uitvaltijdveld leeg om doelen zonder incident te vergelijken.

## Wat telt als uitvaltijd?

Deze berekening gaat uit van een dienst die 24 uur per dag beschikbaar is. Controleer hoe je aanbieder gepland onderhoud, gedeeltelijke storingen en uitgesloten perioden behandelt. Voor een overeenkomst op basis van geslaagde verzoeken zijn aantallen verzoeken nodig. Gebruik voor een termijn die alleen tijdens kantooruren loopt de [calculator voor werktijden](../business-hours-calculator/).
