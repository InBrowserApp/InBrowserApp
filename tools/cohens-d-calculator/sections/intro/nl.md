## Hoe ver liggen de groepen uiteen?

Cohens d drukt het verschil tussen twee gemiddelden uit in standaardafwijkings. Gebruik deze maat om onafhankelijke groepen op dezelfde schaal te vergelijken, bijvoorbeeld twee klassen die hetzelfde examen maken. Vul voor elke groep de steekproefgrootte, het gemiddelde en de steekproefstandaardafwijking in. Als een artikel de standaardfout van het gemiddelde vermeldt, vermenigvuldig die dan met de wortel van de steekproefgrootte om de standaardafwijking van een enkelvoudige aselecte steekproef terug te rekenen.

Stel dat 20 leerlingen in groep A gemiddeld 85 punten halen en 20 in groep B gemiddeld 80. Beide steekproefstandaardafwijkings zijn 10 punten. Het verschil van vijf punten geeft `d = (85 − 80) / 10 = 0.5` en Hedges’ g is ongeveer 0,4901. Wissel de groepen om beide tekens om te keren zonder de grootte te veranderen. Een positief effect hoeft niet wenselijk te zijn als lagere scores beter zijn.

## Berekening van Cohens d en Hedges’ g

De gepoolde standaardafwijking is de wortel van het gewogen gemiddelde van de steekproefvarianties. Het gewicht van elke groep is de steekproefgrootte min één. De calculator deelt het gemiddelde van A min dat van B door deze standaardafwijking. Als beide groepen geen spreiding hebben, is er geen schaal om door te delen.

Cohens d heeft bij kleine steekproeven de neiging de grootte van het populatie-effect te overschatten. Hedges’ g vermenigvuldigt d met de correctiefactor `J(ν) = Γ(ν/2) / (√(ν/2) × Γ((ν−1)/2))`, waarbij Γ de gammafunctie is en `ν = nA + nB − 2`. Naarmate de steekproeven groter worden, komen de schattingen dichter bij elkaar.

## De juiste vergelijking kiezen

Een gepoolde schaal is het eenvoudigst te interpreteren als de populaties een vergelijkbare spreiding hebben. Beoordeel het effect tegen verschillen die in uw vakgebied relevant zijn. Een effectgrootte op zichzelf toont geen statistische significantie aan. Gebruik de [Welch-t-toets](../two-sample-t-test-calculator/) voor een betrouwbaarheidsinterval en een toets van het verschil tussen de gemiddelden.

Bereken bij ruwe waarnemingen eerst de [steekproefstandaardafwijking](../standard-deviation-percentile-calculator/) van elke groep. Gebruik voor scores vóór en na bij dezelfde personen een [gepaarde t-toets](../paired-t-test-calculator/) om de veranderingen te beoordelen.
