## När används Friedmans test?

Använd Friedmans test när samma personer bedömer tre eller fler designer eller när du mäter samma objekt under flera villkor. Utfallet kan vara en ordnad bedömning eller en numerisk mätning. Raderna måste vara oberoende av varandra. Under nollhypotesen är villkorens etiketter utbytbara inom varje rad.

Klistra in ett rektangulärt område från ett kalkylblad. Behåll samma ordning på villkoren för varje person. Ta bort rubriker och ID-kolumner, använd ditt lokala decimaltecken och kontrollera saknade mätningar mot källan. Noll räknas som en mätning. Kalkylatorn körs lokalt och kräver fullständiga rader.

## Exempel med lika bedömningar

Läs in exemplet för att jämföra tre designer som bedömts av 12 personer. Den första personen gav poängen 2, 4 och 4. Det lägsta värdet får rang 1. De lika värdena delar rang 2 och 3 och får därför 2,5 vardera. Efter separat rangordning av varje rad är medelrangerna 1,125, 2,083 och 2,792.

Teststorheten korrigerad för lika värden är Q ≈ 17,522 med 2 frihetsgrader. Det approximativa p-värdet är 0,000157 och Kendalls W är ungefär 0,730. Den tredje designen tenderar att få högre betyg. Det övergripande testet visar inte ensamt vilka par som skiljer sig åt.

## Tolka resultaten

- Q mäter hur mycket rangsummorna avviker från lika summor. Det approximativa p-värdet kommer från den övre svansen av en chi-två-fördelning med en frihetsgrad mindre än antalet villkor.
- Kendalls W delar Q med produkten av antalet rader och frihetsgraderna. Värdet går från 0 vid lika rangsummor till 1 vid fullständig överensstämmelse i ordningen. Om alla värden är lika inom varje rad finns ingen ordning att testa.
- Vid få rader, få villkor eller många lika värden bör du kontrollera approximationen med ett permutationstest som blandar etiketterna inom raderna. Varningen följer [SciPys vägledning om stickprovsstorlek](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html).

För två parade villkor kan du överväga [Wilcoxons teckenrangtest](../wilcoxon-signed-rank-test-calculator/). Vid flera uppföljande jämförelser kan du korrigera för multipla tester med exempelvis Holms metod. För oberoende grupper använder du [Kruskal–Wallis-testet](../kruskal-wallis-test-calculator/).
