## Så mäter du en SVG-bana

Kopiera texten i `d`-attributet för ett enda `<path>`-element. Klistra in utan de omgivande citattecknen. Webbläsaren uppskattar den totala längden i lokala SVG-användarenheter med `getTotalLength()`. Förhandsvisningen skalas för att passa utan att måtten ändras. Begränsningsrutan visar geometriska gränser före linjebredd, markörer och transformeringar.

Prova `M0 0 H3 V4 Z`. De två första sidorna är 3 och 4 enheter. Stängningskommandot `Z` lägger till en diagonal på 5 enheter och ger omkretsen 12. Utan `Z` blir längden 7.

## Hitta en punkt på en kurva

Flytta reglaget för att placera en markör vid en procentandel av den totala sträckan. Vid 50 % på den slutna triangeln är markören 6 enheter från början vid `(3, 3)`. På en Bézierkurva kan halva sträckan skilja sig från punkten med parameter 0,5. Webbläsaren använder `getPointAtLength()`. Ett nytt flyttkommando startar en separat delbana. Mellanrummet ger ingen längd och markören kan därför hoppa.

## Använd längden för en linjeanimation

För en sammanhängande bana, ange den kopierade längden för `stroke-dasharray` och `stroke-dashoffset` och animera förskjutningen till noll med [CSS-nyckelrutor](/sv/tools/css-animation-generator/). Använd enhetslösa värden. Om elementet anger `pathLength`, använd den skalan för streckvärdena. Varje delbana startar mönstret på nytt.

Samma bana kan se större eller mindre ut beroende på viewBox, CSS-storlek och transformeringar. En användarenhet behöver inte motsvara en skärmpixel. Kontrollera hela bilden i [SVG-visaren](/sv/tools/svg-viewer/). Kurvor och bågar kan ge något olika uppskattningar i olika webbläsare.
