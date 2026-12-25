## När används ett t-test för två stickprov?

Använd Welchs t-test för att jämföra medelvärden i två oberoende grupper, även om storlek eller varians skiljer sig. Jämför exempelvis provresultat från två studentgrupper. Om samma studenter gjorde båda proven, använd ett parat test. Observationerna måste också vara oberoende inom varje grupp. Vid små stickprov, undersök om fördelningarna är ungefär normala utan kraftiga extremvärden.

Ange storlek, medelvärde och **stickprovets standardavvikelse** för varje grupp (med `n − 1`). Har du enskilda resultat, beräkna sammanfattningarna separat med [standardavvikelsekalkylatorn](../standard-deviation-percentile-calculator/). Båda stickprovens standardavvikelser måste vara positiva här.

## Tolka p-värdet och konfidensintervallet

Anta att 30 studenter i A hade medelvärdet 85 poäng och standardavvikelsen 10. I B hade 25 studenter medelvärdet 79 och standardavvikelsen 12. Den observerade skillnaden är **6 poäng**. 95 % konfidensintervallet för skillnaden mellan populationsmedelvärdena sträcker sig från cirka −0,07 till 12,07 poäng.

Standardfelet är `SE = √(10²/30 + 12²/25)`. Sex delat med felet ger `t ≈ 1,99`. Welchs formel ger cirka 46,83 frihetsgrader. Vid lika populationsmedelvärden och under testets antaganden är sannolikheten för en minst lika extrem t-statistik i endera riktningen cirka **5,25 %**.

Vid 5 % signifikansnivå räcker resultatet inte för att förkasta lika medelvärden. Intervallet innehåller noll och tillåter även en betydande fördel för A. Testet fastställer inte ekvivalens. Använd [konfidensintervallskalkylatorn](../confidence-interval-calculator/) för ett enskilt populationsmedelvärde.
