## Jämför flera gruppmedelvärden

En envägs variansanalys (ANOVA) jämför ett numeriskt utfall mellan oberoende grupper som definieras av en faktor. Jämför till exempel provresultat från tre klasser med olika undervisningsmetoder. Klistra in en grupp per kolumn utan rubrikrad. Varje grupp behöver minst två värden. Grupperna kan vara olika stora. Tomma kalkylbladsceller hoppas över i respektive kolumn.

## Läs ANOVA-tabellen

I exemplet är grupperna `1, 2, 3`, `3, 4, 5` och `5, 6, 7`. Deras medelvärden är 2, 4 och 6. Nollhypotesen är att alla populationsmedelvärden är lika.

Kvadratsumman (SS) mellan grupperna är 24 och inom grupperna 6. Dela var och en med dess frihetsgrader (df) för att få medelkvadraten (MS). Med tre grupper och nio observationer är frihetsgraderna 2 och 6. Kvoten mellan medelkvadraterna ger **F(2, 6) = 12** och ett **högersidigt p-värde på 0,008**.

Eta-kvadrat (η²) är SS mellan grupperna delad med total SS. Här är 24 / 30 = 0,8, så grupptillhörighet står för 80 % av den observerade variationen. Detta fastställer inte i sig ett orsakssamband.

## När är testet lämpligt?

Det klassiska F-testet förutsätter oberoende observationer, ungefär normalfördelade residualer och lika populationsvarianser. Jämför stickprovens standardavvikelser och kontrollera om det finns extremvärden, särskilt när grupperna är olika stora. För två oberoende grupper med olika varianser, använd [Welchs t-test för två stickprov](../two-sample-t-test-calculator/). För mätningar före och efter på samma personer, använd [parat t-test](../paired-t-test-calculator/).

Ett litet p-värde tyder på att minst ett medelvärde skiljer sig. Det visar inte vilka grupper som skiljer sig. Använd en metod för multipla jämförelser, som Tukeys test, för att undersöka enskilda par.
