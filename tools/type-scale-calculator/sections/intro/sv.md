## Skapa en typografisk skala för webben

Utgå från brödtextens storlek. Prova faktorn 1,125 för en liten skillnad mellan etiketter och stycken eller 1,25 för tydligare skillnad mellan rubriker. Välj antal steg över och under grundstorleken. Skriv en riktig rubrik och jämför storlekarna med de typsnitt som finns i webbläsaren.

## Så fungerar skalfaktorn

För varje steg uppåt multiplicerar du storleken med faktorn. För varje steg nedåt dividerar du med den. Formeln är `size = base × ratio^step`. Med grundstorleken 16 px och faktorn 1,25 blir de två följande storlekarna 20 px och 25 px. Ett steg nedåt ger 12,8 px. Kontrollera att liten text går att läsa vid den tänkta zoomnivån.

## Använd CSS-variablerna

Teckenstorleken på rotelementet html kan skilja sig från brödtextens grundstorlek. Med 16 px på roten motsvarar 20 px `1.25rem`. Om du ändrar roten till 20 px motsvarar samma 20 px i stället `1rem`. Jämför enskilda värden med [Omvandlare för px, rem och em](../px-rem-em-converter/).

Klistra in blocket `:root` i stilmallen. Använd `font-size: var(--step-0);` för brödtext och `font-size: var(--step-2);` för en rubrik om steget finns. Negativa steg får namn som `--step--1`. Variablerna påverkar inte rotens teckenstorlek. Med [Kalkylator för CSS clamp()](../css-clamp-calculator/) kan du interpolera mellan två storlekar så att rubriken växer när visningsområdet blir bredare.
