## Hoeveel bezoekers heeft een A/B-test nodig?

Gebruik voor A een recent conversiepercentage. Vul voor B het percentage in dat overeenkomt met de kleinste verandering die u wilt detecteren. Als 10% van de bezoekers zich aanmeldt en een relatieve stijging van 20% een uitrol rechtvaardigt, vul dan 10 en 12 in. Het minimaal detecteerbare effect (MDE) is **2 procentpunten**. Een lagere doelwaarde kan ook.

Bij 5% significantie en 80% onderscheidingsvermogen zijn voor dit voorbeeld ongeveer **3.841 bezoekers per variant** nodig, ofwel 7.682 in totaal. Reken bij 1.000 nieuwe geschikte bezoekers per dag voor beide varianten samen op minstens 8 dagen inclusie. Tel elke bezoeker eenmaal. Laat dagelijks verkeer leeg als u alleen de steekproefgrootte nodig hebt.

## Wat onderscheidingsvermogen en significantie betekenen

Bij 80% onderscheidingsvermogen zouden ongeveer 80 van de 100 vergelijkbare tests een verschil detecteren als de werkelijke percentages overeenkomen met de invoer. Een significantieniveau van 5% betekent ongeveer 5 fout-positieve resultaten per 100 tests wanneer de percentages gelijk zijn. Meer onderscheidingsvermogen, een lager significantieniveau of een kleinere te detecteren verandering vereist meer verkeer.

De schatting gaat uit van één binaire uitkomst per onafhankelijke bezoeker, willekeurige toewijzing in gelijke verhoudingen en een vaste steekproefgrootte. Geef bezoekers na inclusie tijd om te converteren en houd rekening met wekelijkse verkeerspatronen. Herhaaldelijk resultaten controleren en stoppen bij de eerste kleine p-waarde verhoogt het aantal fout-positieve resultaten. Gebruik na het verzamelen van de geplande waarnemingen de [significantiecalculator voor A/B-tests](../ab-test-significance-calculator/).

## Steekproefformule voor twee proporties

Neem `a` en `b` als de twee percentages uitgedrukt als proporties en `m = (a + b) / 2`. Rond de volgende uitdrukking voor elke variant naar boven af op een heel aantal bezoekers.

`n = ((z₁ √(2m(1−m)) + z₂ √(a(1−a) + b(1−b))) / (b−a))²`

De standaardnormale kwantielen worden genomen bij `1 − α/2` voor z₁ en bij het gewenste onderscheidingsvermogen voor z₂. Deze tweezijdige normale benadering gebruikt geen continuïteitscorrectie. Als in een groep minder dan 10 conversies of niet-conversies worden verwacht, wordt de schatting niet getoond. Gebruik voor de nauwkeurigheid van één enquêteproportie de [steekproefcalculator voor enquêtes](../survey-sample-size-calculator/).
