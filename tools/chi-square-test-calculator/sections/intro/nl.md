## Hoe toets je of twee variabelen samenhangen?

Gebruik één rij per groep en één kolom per mogelijk antwoord. Voer aantallen onafhankelijke waarnemingen in. Elke persoon of elk item mag slechts in één cel voorkomen. Laat percentages, koppen en totalen weg. Je kunt cellen rechtstreeks uit een spreadsheet plakken.

Stel dat twee winkels elk 60 verschillende klanten vragen naar hun favoriete bezorgoptie. De kolommen staan achtereenvolgens voor afhalen, standaardbezorging en expresbezorging.

```text
30  20  10
10  20  30
```

## Hoe bereken je verwachte aantallen en χ²?

Als winkel en voorkeur onafhankelijk zijn, is elk verwacht aantal gelijk aan het rijtotaal maal het kolomtotaal gedeeld door de steekproefgrootte. Hier is het verwachte aantal in elke cel 60 × 40 ÷ 120 = **20**. De tabel met verwachte aantallen volgt dezelfde volgorde als je invoer.

Deel voor elke cel het kwadraat van het verschil tussen het waargenomen en verwachte aantal door het verwachte aantal. De eerste cel draagt (30 − 20)² ÷ 20 = 5 bij. De som van alle zes bijdragen is **χ² = 20**. Het aantal vrijheidsgraden is (rijen − 1) × (kolommen − 1), dus **2**.

## Wat betekent de p-waarde?

Onder de aanname van onafhankelijkheid is de geschatte kans op een minstens zo grote toetsingsgrootheid **0,0000454**. Dit wijst op een verband, maar toont geen oorzaak aan. Cramérs V beschrijft de sterkte van het verband op een schaal van 0 tot 1. In dit voorbeeld is die ongeveer **0,408**.

De calculator gebruikt Pearsons toets zonder continuïteitscorrectie van Yates. Resultaten voor een 2 × 2-tabel kunnen daarom verschillen van software die deze correctie toepast. Kleine verwachte aantallen maken de benadering minder betrouwbaar. Overweeg bij een dun bezette 2 × 2-tabel de exacte toets van Fisher. Gebruik de [t-toets voor twee steekproeven](../two-sample-t-test-calculator/) om groepsgemiddelden in plaats van aantallen te vergelijken.
