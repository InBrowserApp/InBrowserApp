## Een SVG-pad meten

Kopieer de tekst in het `d`-attribuut van één `<path>`-element. Plak zonder de omringende aanhalingstekens. De browser schat de totale lengte in lokale SVG-gebruikerseenheden met `getTotalLength()`. Het voorbeeld schaalt passend zonder de metingen te wijzigen. De begrenzende rechthoek toont de geometrische grenzen vóór lijndikte, markeringen en transformaties.

Probeer `M0 0 H3 V4 Z`. De eerste twee zijden zijn 3 en 4 eenheden. De sluitopdracht `Z` voegt een diagonaal van 5 eenheden toe en geeft omtrek 12. Zonder `Z` daalt de lengte naar 7.

## Een punt op een curve vinden

Verplaats de schuifregelaar voor een markering op een percentage van de totale afstand. Bij 50% van de gesloten driehoek staat de markering 6 eenheden vanaf het begin op `(3, 3)`. Bij een Béziercurve kan halve afstand verschillen van het punt met parameter 0,5. De browser gebruikt `getPointAtLength()`. Een nieuwe verplaatsingsopdracht begint een afzonderlijk deelpad. De opening telt niet mee, waardoor de markering kan springen.

## De lengte gebruiken voor een lijnanimatie

Stel voor één doorlopend pad `stroke-dasharray` en `stroke-dashoffset` in op de gekopieerde lengte en animeer de offset naar nul met [CSS-keyframes](/nl/tools/css-animation-generator/). Gebruik waarden zonder eenheid. Als het element `pathLength` instelt, gebruik die schaal voor de streepwaarden. Elk deelpad begint het patroon opnieuw.

Hetzelfde pad kan groter of kleiner lijken door viewBox, CSS-grootte en transformaties. Een gebruikerseenheid hoeft geen schermpixel te zijn. Controleer het volledige ontwerp in de [SVG-viewer](/nl/tools/svg-viewer/). Curves en bogen kunnen per browser iets andere schattingen geven.
