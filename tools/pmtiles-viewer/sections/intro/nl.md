## Een PMTiles-bestand openen

Kies een lokaal `.pmtiles`-bestand of sleep het naar de viewer om de kaart te openen. De kaart start bij het opgeslagen middelpunt of zoomt naar de grenzen van het archief. Verschuif de kaart en zoom in of uit om de tegels te bekijken. Kies **Hele dekkingsgebied tonen** om terug te keren naar het gebied in het bestand, of probeer het voorbeeld om te zien welke lagen en attributen je kunt bekijken.

## Wat je in de preview ziet

PMTiles v3 bewaart alle kaarttegels in één bestand. Je kunt rastertegels in PNG, JPEG, WebP en AVIF bekijken, evenals Mapbox Vector Tiles (MVT) en MapLibre Vector Tiles (MLT). De viewer gebruikt een eenvoudige stijl voor vectorgegevens. Zet lagen aan of uit om bepaalde objecten te bekijken en selecteer een object om de attributen te zien.

## Een archief controleren voordat je het publiceert

Controleer de opgeslagen grenzen, het tegelformaat en het zoombereik om na te gaan of het archief het gewenste gebied en detailniveau bevat. Het zoombereik geldt voor het archief als geheel. Gebieden kunnen leeg zijn of minder zoomniveaus hebben als de tegels daarvan bij het exporteren zijn weggelaten. Het archief kan ongecomprimeerde gegevens of gegevens met gzip-compressie bevatten.

## Tegels laden wanneer ze nodig zijn

De viewer leest de PMTiles-index en haalt tijdens het verschuiven of zoomen alleen de benodigde tegels uit het gekozen bestand. Daardoor kan de kaart verschijnen zonder het hele archief eerst in het geheugen te laden. Je bestand blijft in je browser en de preview gebruikt de tegels uit het bestand zonder een aparte basiskaart op te halen.
