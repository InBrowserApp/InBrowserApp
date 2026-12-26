## Meerdere groepsgemiddelden vergelijken

Met een eenwegvariantieanalyse (ANOVA) vergelijk je een numerieke uitkomst tussen onafhankelijke groepen die door één factor zijn bepaald. Vergelijk bijvoorbeeld examencijfers van drie klassen met verschillende lesmethoden. Plak één groep per kolom, zonder kopregel. Elke groep heeft minstens twee waarden nodig. Groepsgroottes mogen verschillen. Lege spreadsheetcellen worden in hun eigen kolom overgeslagen.

## De ANOVA-tabel lezen

In het voorbeeld zijn de groepen `1, 2, 3`, `3, 4, 5` en `5, 6, 7`. Hun gemiddelden zijn 2, 4 en 6. De nulhypothese stelt dat alle populatiegemiddelden gelijk zijn.

De kwadratensom (SS) tussen groepen is 24 en die binnen groepen is 6. Deel elk door het aantal vrijheidsgraden (df) voor het gemiddelde kwadraat (MS). Bij drie groepen en negen waarnemingen zijn de vrijheidsgraden 2 en 6. De verhouding van de gemiddelde kwadraten geeft **F(2, 6) = 12** en een **rechtszijdige p-waarde van 0,008**.

Eta-kwadraat (η²) is de SS tussen groepen gedeeld door de totale SS. Hier is 24 / 30 = 0,8: de groepsindeling verklaart dus 80% van de waargenomen variatie. Dit toont op zichzelf geen oorzakelijk verband aan.

## Wanneer is deze toets geschikt?

De klassieke F-toets veronderstelt onafhankelijke waarnemingen, ongeveer normaal verdeelde residuen en gelijke populatievarianties. Vergelijk de steekproefstandaarddeviaties en controleer op uitschieters, vooral bij verschillende groepsgroottes. Gebruik voor twee onafhankelijke groepen met ongelijke varianties de [Welch-t-toets voor twee steekproeven](../two-sample-t-test-calculator/). Gebruik voor metingen vóór en na bij dezelfde personen de [gepaarde t-toets](../paired-t-test-calculator/).

Een kleine p-waarde wijst erop dat minstens één gemiddelde verschilt. Ze geeft niet aan welke groepen verschillen. Gebruik een procedure voor meervoudige vergelijkingen zoals de Tukey-toets om afzonderlijke paren te onderzoeken.
