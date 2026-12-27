## Hoeveel kunststof extrudeert de printer per seconde?

Neem de lijnbreedte uit je slicer. Die kan afwijken van de diameter van de nozzle. Vul de laaghoogte en de snelheid tijdens het printen van een lijn in mm/s in. Verplaatsingen zonder extrusie tellen niet mee. De volumestroom in mm³/s is het volume gesmolten kunststof dat per seconde uit de nozzle komt. Bij een extrusiefactor van 100% gebruikt de slicer het nominale volume. Een ander percentage verandert de hoeveelheid kunststof.

Bij een rechthoekige doorsnede is de oppervlakte gelijk aan de breedte maal de hoogte. Vermenigvuldig de oppervlakte met de snelheid voor de volumestroom. Bij 0,45 mm breedte, 0,2 mm hoogte en 100 mm/s krijg je 0,09 mm² en 9 mm³/s.

## Hoe snel kan je hotend printen?

Deel de gemeten maximale volumestroom door de oppervlakte. Bij dezelfde afmetingen geeft 12 mm³/s ongeveer 133,33 mm/s. Verdubbel je alleen de laaghoogte, dan halveert de snelheid in het rechthoekige model. Controleer bredere vullijnen en dikkere eerste lagen apart.

De limiet is een voorbeeld. Test met je eigen nozzle, filament en temperatuur en houd een marge aan voor gelijkmatige extrusie. Versnelling, koeling en korte trajecten kunnen de werkelijke snelheid beperken. Bekijk de printbanen in de [G-code-viewer](../gcode-viewer/) of controleer je spoel met [Resterend filament berekenen](../remaining-filament-calculator/).

## Wanneer kies je afgeronde uiteinden?

Sommige slicers benaderen de doorsnede van een lijn die op de vorige laag wordt gedrukt als een rechthoek met aan beide kanten een halve cirkel. Bij breedte w en hoogte h is de oppervlakte `(w − h) × h + π × h² / 4`. In het voorbeeld geeft dat ongeveer 8,14 mm³/s. Kies het model van je slicer. Een vrij hangende draad bij een overbrugging heeft een andere vorm.
