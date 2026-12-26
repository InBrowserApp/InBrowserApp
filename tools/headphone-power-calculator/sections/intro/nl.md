## Hoeveel vermogen heeft mijn hoofdtelefoon nodig?

Zoek de gevoeligheid en nominale impedantie van je bedrade hoofdtelefoon. Kies de eenheid uit de specificaties. **dB/mW** geeft het geluidsdrukniveau (SPL) bij 1 milliwatt. **dB/V** bij 1 volt RMS. De keuze bepaalt hoe de ingevoerde waarde wordt gelezen. Het resultaat toont de equivalente waarde in de andere eenheid. Staat er alleen dB, vraag dan aan de fabrikant of er bij 1 mW of 1 V is gemeten.

Vul het gewenste niveau en reserve voor korte pieken in. Bijvoorbeeld: 80 dB SPL met 20 dB reserve vraagt een uitgang die 100 dB SPL aankan. Dit is een voorbeeld voor versterkerkeuze. Langdurige blootstelling aan hoge niveaus kan het gehoor beschadigen.

## Van gevoeligheid naar milliwatt en volt

Bij 100 dB/mW en 32 Ω is voor 100 dB SPL **1 mW per kanaal** nodig, ongeveer 0,179 V RMS en 5,59 mA RMS. De equivalente gevoeligheid is 114,95 dB/V. Bij dezelfde impedantie vraagt 100 dB/V voor hetzelfde niveau 1 V RMS of 31,25 mW.

Neem R als impedantie in ohm en L als gewenst niveau plus reserve. Bereken voor gevoeligheid S in dB/mW het vermogen P in milliwatt. Trek bij dB/V eerst `10 × log₁₀(1000 / R)` af om S te krijgen.

`P = 10^((L − S) / 10)`

`V = √(P × R / 1000)`

`I (mA) = 1000 × V / R`

## Een DAC of hoofdtelefoonversterker vergelijken

Vergelijk het resultaat met het vermogen per kanaal van de versterker bij dezelfde impedantie. Een opgave bij 32 Ω vertelt niet hoeveel spanning beschikbaar is bij 300 Ω. Spanning en stroom zijn RMS-waarden voor het gekozen niveau. Momentane pieken kunnen hoger zijn.

De schatting behandelt de hoofdtelefoon als een resistieve belasting. Impedantie en gevoeligheid variëren met frequentie, pasvorm en meetmethode. Het resultaat meet geen werkelijke blootstelling en voorspelt geen volumestand. Gebruik de [wet van Ohm-calculator](/nl/tools/ohms-law-calculator/) voor elektrische waarden of de [decibelcalculator](/nl/tools/decibel-calculator/) voor onafhankelijke geluidsniveaus.
