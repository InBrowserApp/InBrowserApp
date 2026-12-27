## Een PCB-spoorbreedte kiezen

Vul de continue stroom, koperdikte en toegestane temperatuurstijging in. Vergelijk buiten- en binnenlagen voordat je een voedingsspoor routeert. Kies **Stroom berekenen** en vul de kleinste breedte in millimeter of mil in om een bestaand spoor te controleren. Eén mil is 0,001 inch of 0,0254 mm.

Trek de omgevingstemperatuur af van de gewenste spoortemperatuur. Vul 10 °C in bij een print van 40 °C en een gewenste spoortemperatuur van 50 °C. Het kopergewicht wordt aangegeven in ounces per vierkante voet. De voorinstellingen gebruiken 35 µm per oz/ft². Kies een aangepaste dikte als de fabrikant een andere afgewerkte waarde opgeeft.

## Voorbeeld voor een spoor van 2 A

Bij 35 µm koper en 10 °C stijging is de schatting **0,78144 mm** op een buitenlaag en **2,0329 mm** op een binnenlaag. Het model neemt aan dat sporen aan het oppervlak warmte gemakkelijker afvoeren. Rond de breedte naar boven af op een praktisch routeringsraster en controleer de smalste delen in de [Gerber-viewer](../gerber-viewer/).

## Formule en grenzen

De gebruikelijke IPC-2221-benadering is `I = k × ΔT^0.44 × A^0.725`. Stroom I is in ampère, ΔT in graden Celsius en koperdoorsnede A in vierkante mil. De coëfficiënt k is 0,048 voor buitenlagen en 0,024 voor binnenlagen. Bereken voor de breedte eerst de doorsnede en deel die door de koperdikte in mil.

De calculator markeert extrapolatie buiten 400 mil breedte, 35 A buiten of 17,5 A binnen, een stijging van 10–100 °C of koper van 0,5–3 oz/ft². Ook binnen deze bereiken kunnen nabijgelegen vlakken, luchtstroming, via’s en de printopbouw de temperatuur veranderen. Controleer kritieke ontwerpen met IPC-2152 en test de werkelijke print.

Deze thermische schatting bepaalt geen aanvaardbare spanningsval. Lange sporen kunnen meer koper vereisen. Gebruik de [wet van Ohm](../ohms-law-calculator/) om de spanningsval bij een bekende spoorweerstand te controleren.
