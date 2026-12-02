## Skapa en sanningstabell och ett Karnaughdiagram

Välj två, tre eller fyra variabler. Välj ett utvärde i sanningstabellen eller Karnaughdiagrammet för att växla mellan `0`, `1` och `X`. En ändring visas i båda vyerna. De små talen i diagrammet är radindex från sanningstabellen. Cell `5` i diagrammet med fyra variabler motsvarar till exempel `A B C D = 0 1 0 1`.

Välj **SOP** eller **POS** för att se ett minimalt booleskt uttryck. Välj en grupp för att markera dess celler och använd **Kopiera uttryck** för att ta med dig resultatet. **Rensa** återställer den aktuella tabellen till `0`. Tabellen för varje antal variabler finns kvar när du växlar mellan dem. Med **Ångra** får du tillbaka den föregående tabellen efter att du ändrat ett värde, rensat tabellen eller laddat ett exempel.

## Prova en grupp som sträcker sig över diagrammets kanter

I standardexemplet med fyra variabler har cellerna `0, 2, 5, 7, 8, 10, 13, 15` värdet `1`. Rad- och kolumnrubrikerna följer Graykodens ordning `00, 01, 11, 10`. Därmed skiljer sig intilliggande celler i exakt en bit i indata. Vänster och höger kant gränsar till varandra, precis som den övre och den nedre kanten.

De fyra hörnen har `B = 0` och `D = 0` gemensamt, vilket ger termen `B'D'`. Cellerna `5, 7, 13, 15` har `B = 1` och `D = 1` gemensamt och ger termen `BD`. Tillsammans ger de `B'D' + BD`, som är sant när `B` och `D` har samma värde.

## Vad betyder SOP, POS och valfria värden?

En **summa av produkter (SOP)** grupperar celler med `1`. Varje grupp ger en OCH-term och ELLER förenar termerna. En **produkt av summor (POS)** grupperar celler med `0`. Varje grupp ger en ELLER-term och OCH förenar termerna. En apostrof markerar negation, så `B'` betyder ICKE B.

Sätt utvärdet till `X` när båda värdena är tillåtna för den indatakombinationen. En grupp kan använda sådana celler om uttrycket då behöver färre termer eller färre variabelförekomster. Verktyget minimerar först antalet termer och sedan antalet gånger variablerna förekommer. Flera olika uttryck kan nå samma minimum.
