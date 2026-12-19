## Twee conversiepercentages vergelijken

Gebruik één rij gegevens per groep. Vul bij een inschrijftest per versie het aantal toegewezen unieke bezoekers in en hoeveel zich inschreven. Gebruik voor beide groepen hetzelfde observatievenster en dezelfde conversiedefinitie. Iemand die zich tweemaal inschrijft telt eenmaal.

In het voorbeeld converteren 100 van de 1000 bezoekers bij A en 120 van de 1000 bij B. De percentages zijn 10% en 12%.

- Het **absolute verschil** is B min A: een stijging van 2 procentpunten.
- De **relatieve verandering** deelt het verschil door A: een stijging van 20%. Als A nul is, is deze verhouding niet gedefinieerd; het verschil in punten blijft bruikbaar.

## Is het verschil statistisch significant?

De tweezijdige z-toets onderzoekt of de percentages in een van beide richtingen verschillen. Onder de hypothese van gelijke conversiekansen tel je conversies uit beide groepen op en deel je door het totale aantal bezoekers: dat geeft r. Voor groepsgroottes nA en nB is de standaardfout `√(r × (1 − r) × (1/nA + 1/nB))`. Deel het verschil tussen de proporties door deze fout voor z.

De p-waarde is onder die hypothese de kans op een minstens zo extreme toetsingsgrootheid in beide richtingen. In het voorbeeld is die ongeveer 0,153, boven de grens van 0,05. De gegevens tonen geen verschil aan, maar bewijzen niet dat de versies gelijk presteren. Een statistisch significante verandering kan ook te klein zijn om invoering te rechtvaardigen.

## Wanneer gebruik je deze toets?

Gebruik onafhankelijke, willekeurig toegewezen groepen en één vooraf geplande vergelijking. Herhaaldelijk kijken en stoppen zodra p onder 0,05 komt verhoogt het aantal fout-positieven. Meerdere varianten of meetwaarden vereisen ook aanpassingen.

Deze calculator voert geen z-toets uit als een groep minder dan 10 conversies of 10 niet-conversies heeft, waargenomen of verwacht bij gelijke conversiepercentages. Vermenigvuldig de grootte van elke groep met het gepoolde percentage r en met 1 − r voor de verwachte aantallen. Overweeg bij kleine aantallen Fishers exacte toets. Voor meer over staartkansen, bekijk de [kansverdelingscalculator](/nl/tools/probability-distribution-calculator/).
