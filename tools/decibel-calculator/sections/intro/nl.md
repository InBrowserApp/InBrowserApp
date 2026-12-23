## Decibellen optellen

Twee onafhankelijke ventilatoren die elk 60 dB bij je bureau produceren, geven samen ongeveer **63,01 dB**. Tien daarvan geven 70 dB. Decibellen gebruiken een logaritmische schaal: een verdubbeling van geluidsenergie voegt ongeveer 3 dB toe. Dat betekent niet dat het geluid tweemaal zo luid klinkt.

Vul het niveau van elke bron afzonderlijk op dezelfde luisterplek in. Voeg rijen toe voor meer bronnen. De calculator zet elk niveau om naar een lineaire verhouding, telt die op en rekent terug naar decibellen.

`L = 10 log₁₀(Σ 10^(Lᵢ/10))`

Een stillere bron kan weinig verschil maken. Samen geven 70 dB en 60 dB ongeveer 70,41 dB, slechts 0,41 dB boven de luidste bron.

## Achtergrondgeluid aftrekken

Meet het totaal met de apparatuur aan, schakel die uit en meet de achtergrond zonder de meter te verplaatsen. Bij 65 dB totaal en 60 dB achtergrond is het verschil 5 dB, maar de apparatuur alleen draagt ongeveer **63,35 dB** bij.

`L_source = 10 log₁₀(10^(L_total/10) − 10^(L_background/10))`

Het totaal moet hoger zijn dan de achtergrond. Een verschil onder 3 dB maakt de schatting gevoelig voor meetfouten. Probeer opnieuw wanneer de ruimte stiller is.

## Welke metingen kun je combineren?

Gebruik onafhankelijke, gelijktijdige bronnen met dezelfde referentie, frequentieweging en middelingstijd. Houd bijvoorbeeld alle metingen in dB(A) en interpreteer ook het resultaat in dB(A). Meng geen A- en C-gewogen metingen.

Fasegekoppelde signalen kunnen elkaar versterken of uitdoven. Metingen over opeenvolgende perioden vereisen tijdmiddeling voor blootstellingsberekeningen. Bekijk voor ruimtemetingen de [nagalmtijdcalculator](/nl/tools/reverberation-time-calculator/) en [kamermoduscalculator](/nl/tools/room-mode-calculator/).
