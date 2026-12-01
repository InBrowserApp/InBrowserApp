## SVG-contouren naar DXF converteren

Open of sleep een vectorbestand met de extensie `.svg`, of probeer het voorbeeld met de montageplaat. Controleer de contouren en afmetingen in het voorbeeld, kies millimeters of inches en selecteer **DXF downloaden**. Het ASCII DXF-bestand bevat bewerkbare polylijnen. Je kunt het openen in CAD-software, bijvoorbeeld om een ontwerp voor een lasersnijder of CNC-frees voor te bereiden.

## Hoe blijft de SVG-schaal behouden?

De converter plaatst de geometrie aan de hand van het SVG-paginaformaat en de viewBox. Afmetingen in pixels worden omgerekend met 96 pixels per inch. Een contour van 96 pixels breed wordt bijvoorbeeld 25,4 mm of 1 inch breed. Als je van eenheid wisselt, veranderen de coördinaten en de eenheidsinstelling in het DXF-bestand. De fysieke afmetingen blijven gelijk. Controleer de afmetingen in je CAD- of snijsoftware voordat je begint met de bewerking.

## Wat wordt er geconverteerd?

Paden, rechthoeken, cirkels, ellipsen, lijnen en veelhoeken worden omgezet in polylijnen. Transformaties van groepen worden toegepast en gesloten contouren blijven gesloten. Krommen worden benaderd met korte rechte lijnstukken, zodat het bestand in programma’s met ondersteuning voor polylijnen kan worden geopend. Het voorbeeld toont de geometrie zonder kleuren, vullingen of lijndiktes uit het SVG-bestand.

Zet tekst en symbolen die via verwijzingen zijn ingevoegd om in paden in je vectoreditor voordat je het SVG-bestand opent. Rasterafbeeldingen, inhoud met een knippad of masker en geneste SVG-elementen worden overgeslagen. Gebruik de [DXF-viewer](../dxf-viewer/) om de geëxporteerde tekening te bekijken of probeer de [DXF naar SVG-converter](../dxf-to-svg-converter/) voor de omgekeerde conversie.
