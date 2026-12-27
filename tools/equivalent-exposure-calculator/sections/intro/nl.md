## Sluitertijd wijzigen zonder de foto donkerder te maken

Begin met een opname die er goed uitziet. Bij f/8, 1/125 s en ISO 100 kan een hardloper onscherp zijn. Kies ISO als te berekenen waarde, behoud f/8 en stel 1/500 s in. De kortere belichting laat een kwart zoveel licht binnen. ISO 400 geeft een vergelijkbare helderheid terug, maar kan ruis zichtbaarder maken.

Een alternatief is ISO 100 behouden en het diafragma openen naar f/4. Dit laat per seconde vier keer zoveel licht binnen en verkleint de scherptediepte. Bekijk met de [scherptedieptesimulator](../depth-of-field-simulator/) hoeveel van de scène scherp blijft.

## Hoe gelijkwaardige belichting wordt berekend

Bij een onveranderde scène houdt de calculator `t × ISO / N²` constant. Hier is `t` de sluitertijd in seconden en `N` het f-getal. ISO verandert hoe de camera het opgevangen licht weergeeft. Het verhoogt niet de hoeveelheid licht op de sensor.

De referentiebelichtingswaarde genormaliseerd naar ISO 100 is `EV₁₀₀ = log₂(N² / t) − log₂(ISO / 100)`. Eén stop verdubbelt of halveert de helderheid.

## Waarom wijkt de dichtstbijzijnde instelling af?

Cameraknoppen gebruiken afgeronde labels zoals f/5,6. De calculator gebruikt de getoonde getallen en kiest de dichtstbijzijnde gangbare instelling door stops te vergelijken. Een positief verschil betekent een lichtere foto en een negatief verschil een donkerdere. Camera en lens kunnen een kleiner bereik hebben.

Houd licht en filters gelijk. Gebruik voor een lange belichting met een nieuw grijsfilter de [ND-filtercalculator](../nd-filter-calculator/).
