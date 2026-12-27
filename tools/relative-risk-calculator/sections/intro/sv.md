## Beräkna relativ risk från en 2×2-tabell

Jämför två oberoende grupper som observerats under samma period. Ange antalet händelser i första kolumnen och antalet utan händelsen i den andra. Räkna varje observation en gång. Grupp B är referensen. Du kan klistra in två rader från ett kalkylblad utan etiketter eller summor. Beräkningarna stannar i webbläsaren.

Anta till exempel att 20 av 100 beställningar från lager A kom för sent, jämfört med 10 av 100 från lager B. Ladda exemplet eller klistra in dessa antal.

```text
20 80
10 90
```

Risken för sen leverans är 20 % i A och 10 % i B. Den relativa risken är 2, så en sen leverans var dubbelt så sannolik i A. Den absoluta skillnaden är 10 procentenheter. Om raderna byter plats blir riskkvoten 0,5 och skillnaden −10 procentenheter.

## Riskkvot och oddskvot

Risken delar antalet händelser med gruppens totala antal. Oddset delar antalet händelser med antalet utan händelsen. I exemplet är oddskvoten `(20/80)/(10/90) = 2.25`. Oddset är 125 % högre, medan risken är 100 % högre. De två kvoterna kan skilja sig avsevärt för vanliga utfall.

Om observationerna valdes ut efter utfall, som i en fall-kontrollstudie, kan radandelarna i allmänhet inte uppskatta riskerna i populationen. Använd oddskvoten för den studiedesignen. För parade observationer av samma personer kan du överväga [McNemars test](../mcnemar-test-calculator/).

## Läs konfidensintervallen på 95 %

Kalkylatorn använder Katz logaritmiska metod för relativ risk och Woolfs logaritmiska metod för stickprovets oddskvot. Varje intervall beräknas på logaritmisk skala och transformeras tillbaka. I exemplet är de ungefärliga intervallen 0,987 till 4,05 för RR och 0,994 till 5,09 för OR. Båda innehåller 1, så trots punktskattningarna är data förenliga med ingen skillnad.

En cell med noll hindrar båda intervallen. Kalkylatorn behåller de ursprungliga antalen utan att lägga till 0,5. För små oberoende stickprov ger [Fishers exakta test](../fishers-exact-test-calculator/) ett exakt test av samband. Använd [konfidensintervallkalkylatorn](../confidence-interval-calculator/) för att skatta en enskild händelseandel.
