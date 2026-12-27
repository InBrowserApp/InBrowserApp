## När används Wilcoxons teckenrangtest?

Jämför två mätningar på samma personer eller objekt, till exempel resultat före och efter träning. Klistra in två kolumner utan rubriker och behåll varje par på samma rad. Om bara en kolumn sorteras förstörs parningen. För separata grupper används [Mann–Whitneys U-test](../mann-whitney-u-test-calculator/), även kallat Wilcoxons rangsummetest.

Testet använder förändringarnas tecken och relativa storlek. Det förutsätter oberoende par och en symmetrisk fördelning av skillnaderna. Under nollhypotesen är fördelningen centrerad kring noll. För att uppskatta **medelförändringen** och dess konfidensintervall kan du använda ett [parat t-test](../paired-t-test-calculator/).

## Så läser du rangsummorna

I exemplet ger det andra värdet minus det första 4, 2, −1, 5, 3, 1, 2 och 0. Ta bort nollan och rangordna de sju absoluta skillnaderna från minst till störst. De två förändringarna med storleken 1 delar rang 1 och 2 och får därför rang 1,5 vardera.

Den negativa förändringen bidrar med 1,5 till W−. Rangsumman för de positiva skillnaderna är W+ = 26,5. Den minsta summan är W = 1,5 och det exakta tvåsidiga p-värdet är 0,046875. Om kolumnerna byter plats byter W+ och W− värde, medan W och p-värdet är oförändrade.

## Varför p-värden kan skilja sig mellan kalkylatorer

För upp till 50 skillnader som inte är noll räknar kalkylatorn alla lika sannolika teckentilldelningar under nollhypotesen och behåller delade rangtal. I exemplet ger 6 av 128 tilldelningar en minsta rangsumma på högst 1,5. Med mycket få par kan även förändringar i samma riktning ge ett högt p-värde.

För större stickprov använder kalkylatorn en normalapproximation med varians justerad för lika rangtal och en kontinuitetskorrektion på 0,5 mot medelvärdet. Andra program kan behålla nollor vid rangordningen eller utelämna korrektionen. Ett lågt p-värde ger stöd mot nollhypotesen. Det mäter inte förändringens storlek eller praktiska betydelse.
