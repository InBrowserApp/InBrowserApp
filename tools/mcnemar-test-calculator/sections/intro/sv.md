## När används McNemars test?

Använd testet när varje person eller objekt har två ja/nej-utfall, till exempel svar på samma fråga före och efter en kurs. Paren ska vara oberoende av varandra. Ta bara med fullständiga par. Separata totalsummor för de två tillfällena visar inte hur många som ändrade sitt svar.

Du kan också jämföra två klassificerare på samma testmängd. Använd den första modellen för raderna och den andra för kolumnerna. Räkna en korrekt förutsägelse som ja och ett fel som nej. En separat [förväxlingsmatris](../confusion-matrix-calculator/) för varje modell visar inte om de missade samma fall.

## Så anger du en parad tabell

Klistra in dessa två rader i valfri cell eller ladda exemplet. Första raden innehåller dem som svarade ja före. Första kolumnen innehåller dem som svarade ja efteråt.

```text
18  2
12  18
```

Av 50 personer svarade 18 ja båda gångerna och 18 nej båda gångerna. Två ändrade från ja till nej och 12 från nej till ja. Andelen ja ökade från 40% till 60%, en ökning med 20 procentenheter.

## Så beräknas det exakta p-värdet

Låt `b` räkna ändringar från ja till nej och `c` ändringar från nej till ja. Under nollhypotesen om lika marginalandelar är båda riktningarna lika sannolika bland de par som ändrades. Med `X ~ Binomial(b + c, 0.5)` är det tvåsidiga p-värdet `min(1, 2 × P(X ≤ min(b, c)))`.

Här ändrades 14 par och det mindre antalet är 2, vilket ger `p ≈ 0.01294`. Det talar emot lika andelar. Det visar inte att kursen orsakade förändringen. När ingen ändrar sig visar kalkylatorn procentandelarna och lämnar p-värdet tomt.

Det exakta testet fungerar även med få diskordanta par. Programvara som använder en chi-två-approximation, med eller utan kontinuitetskorrektion, kan ge ett annat resultat. För två oberoende grupper med binära utfall, använd [Fishers exakta test](../fishers-exact-test-calculator/). För parade numeriska mätningar kan du överväga [parat t-test](../paired-t-test-calculator/).
