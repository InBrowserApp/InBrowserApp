## När du kan använda ett parat t-test

Använd ett parat t-test för att jämföra två resultat från samma elev, avläsningar från två instrument på samma objekt eller mätningar från medvetet matchade par. Varje rad måste avse samma par. Om kolumnerna sorteras var för sig förstörs sambandet. För oberoende grupper använder du [t-testet för två oberoende stickprov](../two-sample-t-test-calculator/).

Klistra in två numeriska kolumner utan rubrik. Varje rad innehåller först värdet före och sedan värdet efter. Om en mätning saknas, kontrollera källdata. Flytta aldrig upp återstående värden för att fylla en lucka. Testet använder bara fullständiga par.

## Exempel med resultat före och efter

I exemplet ändras det första resultatet från 68 till 72, en skillnad på +4. De åtta skillnaderna är 4, 2, −1, 5, 3, 1, 2 och 0. Den genomsnittliga ökningen är 2 poäng, med ett 95 % konfidensintervall på ungefär 0,33 till 3,67 poäng.

Testet ger `t = 2.828` med 7 frihetsgrader och ett tvåsidigt p-värde på cirka 0,0255. Om kolumnerna byter plats ändras tecknen på medelskillnaden och t-värdet. Intervallet blir ungefär −3,67 till −0,33 och p-värdet är oförändrat.

## Formel och tolkning

För varje rad subtraherar du den första mätningen från den andra. Låt `n` vara antalet par, `d` medelvärdet av skillnaderna och `s` deras stickprovsstandardavvikelse. Standardfelet är `s / √n`. Dividera medelskillnaden med standardfelet för att få `t`. Intervallet på 95 % sträcker sig på vardera sidan om medelvärdet med ett kritiskt t-värde gånger standardfelet, med `n − 1` frihetsgrader.

Testet förutsätter oberoende par. Vid små stickprov bör du kontrollera att **skillnaderna** är ungefär normalfördelade utan kraftiga avvikare. Om alla skillnader är identiska är standardfelet noll och testet kan inte beräknas.

Under dessa antaganden och med en medelskillnad på noll i populationen är p-värdet sannolikheten för ett t-värde som ligger minst lika långt från noll i endera riktningen. Använd den uppskattade förändringen och dess [konfidensintervall](../confidence-interval-calculator/) för att bedöma effektens storlek och osäkerhet. Ett litet p-värde ensamt kan inte fastställa orsakssamband.
