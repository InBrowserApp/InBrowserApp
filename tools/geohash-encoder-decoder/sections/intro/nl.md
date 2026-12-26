## Coördinaten omzetten naar een Geohash

Voer eerst de breedtegraad en daarna de lengtegraad in decimale graden in. Bijvoorbeeld: `42.6, -5.6` geeft bij vijf tekens `ezs42`. Gebruik je decimale komma’s, voer dan `42,6; -5,6` in. Gebruik voor coördinaten in graden, minuten en seconden eerst de [converter voor breedte- en lengtegraad](/nl/tools/dms-coordinate-converter/).

Plak de code om een Geohash te decoderen en kopieer het middelpunt of een van de hoeken. Coördinatenparen staan altijd in de volgorde **breedtegraad, lengtegraad**. GeoJSON gebruikt de omgekeerde volgorde. Alle omzettingen gebeuren in je browser zonder coördinaten naar een kaartdienst te sturen.

## Waarom verschilt het gedecodeerde punt?

Een Geohash duidt een rechthoekige rastercel aan. Decodering van `ezs42` geeft als middelpunt `42.60498046875, -5.60302734375`. Alle punten binnen de cel hebben dezelfde code, dus het oorspronkelijke punt is niet uit alleen de code te herleiden. De zuidwest- en noordoosthoek beschrijven de begrenzende rechthoek.

## Hoe beïnvloedt de lengte de nauwkeurigheid?

Geohash splitst afwisselend lengtegraad en breedtegraad, te beginnen met de lengtegraad. Elk teken codeert vijf beslissingen en verdeelt de vorige cel in 32 kleinere cellen. Een kortere code geeft een grotere bovenliggende cel. De getoonde afmeting schat de breedte op de breedtegraad van het middelpunt en de hoogte langs een meridiaan met een bolvormig aardmodel. Cellen worden smaller naar de polen toe.

Punten dicht bij elkaar kunnen aan weerszijden van een rastergrens liggen en heel verschillende voorvoegsels hebben. Gebruik voor een afstand de [GPS-afstandscalculator](/nl/tools/latitude-longitude-distance-calculator/) met de oorspronkelijke coördinaten.
