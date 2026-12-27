## Hoeveel blootstelling aan lawaai levert 100% op?

Vier uur bij **85 dBA** draagt **50%** bij aan de aanbevolen dagelijkse dosis. Eén uur bij **91 dBA** voegt nog eens **50%** toe. Samen bereiken die vijf uur **100%**, gelijk aan **85 dBA gedurende acht uur** volgens de 3 dB-regel van NIOSH.

Voer voor elke opeenvolgende taak het representatieve A-gewogen geluidsniveau en de duur in. Voer voor 90 minuten 1 uur en 30 minuten in. Laat een ongebruikt tijdveld leeg. Voeg maximaal 20 perioden toe met een totale duur van maximaal 24 uur. Gebruik bij machines die tegelijk draaien het gecombineerde niveau op de plaats van de werknemer voor die periode. De [decibelcalculator](../decibel-calculator/) kan onafhankelijke gelijktijdige bronnen combineren.

## Hoe wordt de dagelijkse geluidsdosis berekend?

De [aanbevolen blootstellingsgrens van NIOSH](https://www.cdc.gov/niosh/noise/about/index.html) is 85 dBA gedurende acht uur. Elke stijging van 3 dB halveert de tijd die dezelfde dosis oplevert. Zo dragen twee uur bij 88 dBA evenveel bij als vier uur bij 85 dBA.

Voor een niveau L in dBA is de referentietijd in uren `T = 8 × 2^((85 − L) / 3)`. Deel elke duur in uren door de bijbehorende referentietijd en tel de breuken op tot D. De dagelijkse dosis is `100 × D` procent. Het tijdgewogen gemiddelde over acht uur in dBA is `85 + 3 × log₂(D)`. Alleen weergegeven resultaten worden afgerond.

## Welke metingen moet ik gebruiken?

Gebruik gekalibreerde metingen op oorhoogte. De [dosimeterinstellingen van NIOSH](https://www.cdc.gov/niosh/noise/prevent/understand.html) hanteren een drempel van 80 dBA. Laat perioden met een constant niveau onder 80 dBA weg. Gebruik bij wisselend geluid, vooral rond deze drempel, een persoonlijke dosimeter. Een enkele momentmeting kan luide perioden missen.

Deze schatting omvat alleen de ingevoerde perioden. Ze kan impulsgeluid niet beoordelen, geen rekening houden met de pasvorm van gehoorbescherming en niet vaststellen of aan arbeidsvoorschriften wordt voldaan. Een dosis onder 100% garandeert geen bescherming tegen gehoorverlies. Andere normen kunnen een andere drempel of uitwisselingsfactor gebruiken.
