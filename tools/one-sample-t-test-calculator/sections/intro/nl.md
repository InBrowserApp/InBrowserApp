## Een steekproefgemiddelde met een doelwaarde vergelijken

Een t-toets voor één steekproef onderzoekt of het gemiddelde van een populatie afwijkt van een opgegeven waarde als de populatiestandaardafwijking onbekend is. Plak de waarnemingen of voer de steekproefgrootte, het gemiddelde en de steekproefstandaardafwijking in. Gebruik de standaardafwijking waarbij de variantie met `n − 1` in de noemer is berekend. Alle berekeningen gebeuren in de browser.

Een bezorgteam wil een doel van 30 minuten toetsen. Acht bezorgtijden in minuten zijn `29 30 31 32 32 33 34 35`. Het gemiddelde is 32 en de steekproefstandaardafwijking 2. Het verschil is **2 minuten**. Bij 7 vrijheidsgraden is de t-waarde ongeveer 2,828 en de tweezijdige p-waarde ongeveer 0,0255. Het tweezijdige 95%-betrouwbaarheidsinterval voor het populatiegemiddelde loopt ongeveer van 30,33 tot 33,67 minuten.

## Eenzijdig of tweezijdig?

Kies de alternatieve hypothese voordat je de gegevens bekijkt. Gebruik de tweezijdige toets als een verschil in beide richtingen relevant is. Als de oorspronkelijke vraag is of het gemiddelde hoger is dan 30 minuten, is de eenzijdige p-waarde aan de bovenkant ongeveer 0,0127. Voor een gemiddelde onder 30 is die ongeveer 0,9873. De alternatieve hypothese bepaalt de p-waarde. Het getoonde interval is altijd tweezijdig.

De standaardfout is `s / √n`. Deel het steekproefgemiddelde min de doelwaarde door deze standaardfout om t te krijgen. Onder de nulhypothese en de aannames van de toets meet de p-waarde hoe vaak een minstens zo extreme statistiek in de gekozen richting voorkomt. Een hoge p-waarde bewijst geen gelijkheid.

## Wanneer een andere toets gebruiken

Waarnemingen moeten onafhankelijk zijn. Controleer bij kleine steekproeven op sterke scheefheid en uitschieters en gebruik de toets alleen als de populatie bij benadering normaal verdeeld is. Gebruik voor twee onafhankelijke groepen [Welchs t-toets](../two-sample-t-test-calculator/). Gebruik voor twee metingen aan dezelfde eenheden de [gepaarde t-toets](../paired-t-test-calculator/). Gebruik de [betrouwbaarheidsintervalcalculator](../confidence-interval-calculator/) om een gemiddelde te schatten zonder een doelwaarde te toetsen.
