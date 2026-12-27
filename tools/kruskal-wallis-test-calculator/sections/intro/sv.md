## När används Kruskal–Wallis-testet?

Det här rangtestet jämför oberoende grupper utifrån ett ordnat utfall, till exempel kundnöjdhet i tre butiker eller väntetider på flera kliniker. Det passar för ordinala bedömningar och snedfördelade mätvärden. Varje observation måste vara oberoende. För upprepade mätningar på samma personer under minst tre förhållanden kan du i stället överväga Friedmans test.

Klistra in en grupp per kolumn från ett kalkylblad. Ta bort rubriker och använd decimaltecknet för ditt språk. Grupperna kan vara olika stora. Lämna saknade celler tomma med hjälp av tabbar så att efterföljande värden hamnar i rätt kolumn. Blanksteg skiljer värden åt men kan inte markera en saknad cell. Kalkylatorn kräver minst två observationer per kolumn och körs i webbläsaren.

## Exempel med lika värden

Ladda exemplet för att jämföra tre grupper med fem bedömningar vardera. Den första gruppen innehåller 1, 2, 2, 3 och 4. När alla 15 värden slås ihop upptar de två tvåorna rang 2 och 3 och får därför båda rang 2,5. Gruppernas medelranger är 3,4, 8,1 och 12,5.

Statistikan korrigerad för lika värden är H ≈ 10,5051 med 2 frihetsgrader. Det ungefärliga p-värdet är 0,00523. Vid signifikansnivån 5 % talar detta mot nollhypotesen att alla grupper har samma fördelning. En högre medelrang tyder på en tendens till högre värden.

## Så tolkar du H och p-värdet

H mäter hur långt varje grupps medelrang ligger från den totala medelrangen, viktat efter gruppstorlek. Kalkylatorn korrigerar för lika värden och använder den övre svansen av en chi-två-fördelning med en frihetsgrad mindre än antalet grupper. Om alla värden är lika finns ingen rangvariation att testa.

- Approximationen kan vara opålitlig om en grupp har färre än fem observationer eller om många värden är lika. Överväg ett permutationstest för små stickprov.
- Ett lågt p-värde visar inte vilka par som skiljer sig åt. För efterföljande jämförelser kan du överväga Dunns test med korrigering för multipla tester, till exempel Holms metod.
- En skillnad i rang kan spegla skillnader i spridning eller form. Tolka den som en förskjutning av medianer bara när fördelningarna har liknande form och spridning. Ett högt p-värde visar inte att grupperna är lika.

För två oberoende grupper ger [Mann–Whitneys U-test](../mann-whitney-u-test-calculator/) en jämförelse. För att jämföra medelvärden under de vanliga antagandena om normalfördelning och lika varians, använd [envägs-ANOVA](../one-way-anova-calculator/).
