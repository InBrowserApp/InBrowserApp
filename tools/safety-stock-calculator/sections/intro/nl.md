## Hoeveel veiligheidsvoorraad heb je nodig?

Veiligheidsvoorraad is extra voorraad van één artikel voor als de vraag stijgt of de levering langer duurt. Gebruik overal dezelfde eenheden en dezelfde tijdsbasis voor vraag en levertijd, bijvoorbeeld kalenderdagen. Tel ook dagen zonder vraag mee. Verkopen tijdens een voorraadtekort kunnen de werkelijke vraag onderschatten.

## Methode met maximum en gemiddelde

Trek de verwachte vraag tijdens de levertijd af van de hoeveelheid die nodig is als de maximale dagelijkse vraag de hele langste levertijd aanhoudt.

`Veiligheidsvoorraad = maximale dagelijkse vraag × maximale levertijd − gemiddelde dagelijkse vraag × gemiddelde levertijd`

Voorbeeld: een winkel verkoopt gemiddeld 40 eenheden per dag, met een piek van 60. Leveringen duren gemiddeld 9 en maximaal 12 dagen. De reserve is `60 × 12 − 40 × 9 = 360` eenheden. Met 360 eenheden verwachte vraag erbij is het bestelpunt 720. Deze methode kan de buffer overschatten als de pieken zelden samenvallen. Ze garandeert geen serviceniveau.

## Veiligheidsvoorraad op basis van serviceniveau

Een serviceniveau per cyclus van 95% streeft naar ongeveer 95 van de 100 aanvulcycli zonder voorraadtekort. De uitleveringsgraad meet daarentegen het aandeel eenheden dat direct wordt geleverd. De calculator gebruikt een eenzijdige normale benadering.

`Veiligheidsvoorraad = z × √(L × σD² + D² × σL²)`

`D` is de gemiddelde dagelijkse vraag en `L` de gemiddelde levertijd in dagen. Gebruik de [standaardafwijkingcalculator](../standard-deviation-percentile-calculator/) voor de dagelijkse vraag om `σD` te berekenen en voor de levertijden om `σL` te berekenen. Bij een vaste levertijd van 9 dagen, een standaardafwijking van de dagelijkse vraag van 8 en een doel van 95% is de reserve ongeveer `1.645 × 8 × √9`, naar boven afgerond 40 eenheden.

Het model gaat uit van onafhankelijke dagelijkse vraag met stabiele gemiddelden en een levertijd die onafhankelijk is van de vraag. Controleer de uitkomst aan de hand van werkelijke tekorten, vooral bij seizoensartikelen of artikelen die weinig worden verkocht. Vergelijk bij voortdurende controle je voorraadpositie met het [bestelpunt](../reorder-point-calculator/). Gebruik de [EOQ-calculator](../eoq-calculator/) om de bestelhoeveelheid te bepalen.
