## Muisknoppen en dubbelklikken testen

Beweeg de aanwijzer naar het testgebied. Druk de linker-, rechter- en middelste muisknop in en laat ze los. Probeer daarna de zijknoppen Vorige en Volgende als je muis die heeft. Elke knop licht op zolang je die ingedrukt houdt en registreert één keer indrukken wanneer je erop drukt. Dubbelklik met de primaire knop om te controleren of de browser twee keer indrukken als een dubbelklik herkent.

## Het scrolwiel testen

Scrol omhoog en omlaag in het testgebied. Gebruik een kantelbaar wiel of een gebaar met twee vingers op een trackpad om horizontaal scrollen te testen. De laatste scrolbeweging toont beide assen en de eenheid die je browser meldt. Afhankelijk van je apparaat en instellingen kan dat pixels, regels of pagina’s zijn.

## Slepen en beweging van de aanwijzer controleren

Beweeg in een cirkel of teken langzaam een lijn om het recente spoor van de aanwijzer te bekijken. Houd een muisknop ingedrukt, beweeg en laat de knop los om slepen te testen. De afstand geeft in CSS-pixels aan hoe ver de aanwijzer tijdens het slepen van het beginpunt is bewogen. Gebruik **Opnieuw instellen** om het spoor en de tellers te wissen voor een nieuwe vergelijking.

## De pollingfrequentie van je muis schatten

Kies **Frequentietest starten** en beweeg de muis ongeveer drie seconden onafgebroken over het testvlak. Het resultaat toont het gemeten aantal updates per seconde in hertz (Hz). Langere pauzes tussen bewegingen tellen niet mee. Met **Opnieuw instellen** wis je de frequentie samen met de andere metingen.

De test gebruikt waar mogelijk ruwe aanwijzerupdates en anders bewegingsmeldingen van de aanwijzer. Als de browser afzonderlijke meetpunten in samengevoegde meldingen levert, telt de test die apart. De meting gaat over updates die deze pagina ontvangt. Het bundelen van meldingen door de browser, de taakplanning van het besturingssysteem en de vernieuwingsfrequentie van het scherm kunnen de uitkomst beïnvloeden.

## Waarom wordt een knop niet geregistreerd?

Muissoftware, toegankelijkheidsinstellingen, het besturingssysteem of je browser kunnen sommige knoppen een andere functie geven of reserveren. Of een dubbelklik wordt herkend, hangt af van het dubbelklik-interval van je systeem. De test toont de gebeurtenissen die deze pagina bereiken. Vergelijk de resultaten daarom ook met een andere muis of browser als een knop zich onverwacht gedraagt. Je kunt andere invoerapparaten controleren met de [Toetsenbordtester](../keyboard-tester/) en [Gamepadtester](../gamepad-tester/).
