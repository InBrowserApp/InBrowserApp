## Wanneer gebruik je de Mann–Whitney-U-toets

De Mann–Whitney-U-toets, ook de Wilcoxon-rangsomtoets genoemd, vergelijkt twee onafhankelijke steekproeven aan de hand van de volgorde van de waarnemingen. Vergelijk bijvoorbeeld tevredenheidsscores van twee klantgroepen. Voer elk antwoord eenmaal in, ook herhaalde scores. Gebruik voor beide groepen dezelfde schaal.

De nulhypothese is dat beide groepen uit dezelfde verdeling komen. De toets is gevoelig voor een neiging van één groep om hogere waarden te hebben. Een verschil als verschuiving van de medianen interpreteren vereist vergelijkbare vormen en spreidingen van de verdelingen. Een hoge p-waarde bewijst niet dat de groepen gelijkwaardig zijn.

## U en de effectgrootte aflezen

Probeer A = `5 7 8 9 10` en B = `1 2 3 4 6`. Van de 25 paren met één waarneming uit elke groep is A in 24 gevallen hoger. De calculator geeft **U(A) = 24**, **U(B) = 1**, een tweezijdige p-waarde van ongeveer **0.01587** en een rang-biseriële correlatie van **0.92**.

Elke gelijke waarde draagt een half punt bij aan elke groep. Sommige tabellen vermelden alleen de kleinste U. Hier geeft het teken van `2 × U(A) / (nA × nB) − 1` de richting van het effect aan. Positieve waarden duiden op hogere scores in A. Kies een eenzijdige hypothese voordat je de resultaten bekijkt.

## Hoe p-waarden worden berekend

Bij maximaal 40 waarnemingen in totaal voegt de calculator de rangen samen, geeft gelijke waarden gemiddelde rangen en telt alle mogelijke groepsindelingen met de oorspronkelijke groepsgroottes. De tweezijdige p-waarde is tweemaal de kleinste inclusieve staartkans, begrensd op 1. Andere software kan gelijke waarden anders behandelen.

Voor grotere steekproeven gebruikt de calculator een normale benadering met een correctie voor gelijke waarden en een continuïteitscorrectie van 0,5. Wees voorzichtig als een groep klein is of veel waarnemingen een rang delen. Als alle waarnemingen gelijk zijn, variëren de rangen niet.

Zie de [t-toets voor twee steekproeven](../two-sample-t-test-calculator/) voor een vergelijking van onafhankelijke gemiddelden. Overweeg bij herhaalde metingen bij dezelfde personen de [gepaarde t-toets](../paired-t-test-calculator/) als de verschillen bij benadering normaal verdeeld zijn, of de Wilcoxon-toets voor getekende rangen bij symmetrische verschillen.
