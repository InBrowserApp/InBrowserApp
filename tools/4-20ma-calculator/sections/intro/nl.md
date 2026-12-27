## Hoe reken ik 4–20 mA om naar een proceswaarde?

Vul de ingestelde waarden bij 4 mA en 20 mA van een lineaire transmitter in. Kies de bekende grootheid en vul de meting in. De andere twee waarden worden direct bijgewerkt. De optionele eenheid labelt de meting en vijf kalibratiepunten. Een ander label rekent geen eenheden om.

Bij een temperatuurtransmitter met −50 °C bij 4 mA en 150 °C bij 20 mA ligt een meting van 12 mA halverwege de span. De temperatuur is 50 °C. Hier is 4 mA het begin van het bereik, ook al is de temperatuur daar onder nul.

## Hoe vind ik de verwachte stroom?

De stroomspan is 16 mA. Met `A` en `B` als waarden bij 4 en 20 mA is de spanfractie `f = (I − 4) / 16` voor stroom in mA. De proceswaarde is `A + f × (B − A)`. Reken terug vanuit `x` met `f = (x − A) / (B − A)` en `I = 4 + 16 × f`.

In het voorbeeld is 100 °C 75% van de span, dus verwacht je 16 mA. Dalende bereiken werken ook. Bij 10 bar op 4 mA en 0 bar op 20 mA geeft 8 mA 7,5 bar.

## Een transmitter of PLC-ingang controleren

Kopieer de tabel om verwachte waarden bij 4, 8, 12, 16 en 20 mA te vergelijken met het scherm of de PLC. Meet je spanning over een bekende weerstand, gebruik dan eerst de [wet van Ohm](/nl/tools/ohms-law-calculator/). Zo geeft 3 V over 250 Ω 12 mA.

Waarden buiten het bereik worden geëxtrapoleerd. Een apparaat kan de uitgang begrenzen of een fout melden. Controleer de documentatie vóór interpretatie. Deze berekening gaat uit van een lineair signaal. Bij een verschildruksignaal waarvoor nog worteltrekking nodig is, is het drukpercentage niet het debietpercentage. Gebruik voor andere lineaire bereiken [lineaire interpolatie](/nl/tools/linear-interpolation-calculator/).
