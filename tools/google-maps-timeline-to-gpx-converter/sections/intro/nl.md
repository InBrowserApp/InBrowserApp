## Google Maps-tijdlijn omzetten naar GPX

Gebruik de Tijdlijn-export op je telefoon. Zoek op Android Tijdlijn onder Locatie in Instellingen.

**iPhone** · Google Maps → Instellingen → Locatie en privacy / Persoonlijke content

Menunamen verschillen per versie. Open hier het bestand `Timeline.json` of `location-history.json`. De converter leest het lokaal zonder een kaart op te vragen.

Laat de datums leeg voor het hele bestand, of kies een begin- of einddatum en pas het bereik toe. Beide datums zijn inclusief en gebruiken UTC. Controleer het tijdbereik en download de GPX 1.1-track. Bekijk hem in de [GPX-viewer](/nl/tools/gpx-viewer/) of [converteer hem naar CSV](/nl/tools/gpx-to-csv-converter/) voor een spreadsheet.

## Welke posities en tijden zijn inbegrepen?

De converter leest `timelinePath`-punten uit `semanticSegments` of een lijst met items op het hoogste niveau. Sommige exports bewaren een punt zoals `35.68°, 139.76°` met een eigen tijd. Andere gebruiken `geo:35.68,139.76` en een offset in minuten vanaf het begin van dat segment.

Een segment dat begint op `2024-03-01T00:55:00+01:00` begint bijvoorbeeld om 23:55 UTC op 29 februari. Een punt tien minuten later valt op 1 maart om 00:05 UTC. Een filter voor 1 maart bevat alleen het latere punt.

## Waarom zitten er gaten in mijn track?

Elk pad blijft afzonderlijk. Een ongeldig of gefilterd punt begint ook een onderbreking. Bezoeken, activiteitsoverzichten en oude Takeout-gegevens `Records.json` zijn uitgesloten. De converter raadt geen ontbrekende posities en reconstrueert geen wegen tussen punten.

Het gedownloade bestand kan je woon- of werkplek onthullen. Gebruik de [GPX-trackinkorter](/nl/tools/gpx-track-trimmer/) om gevoelige uiteinden vóór het delen te verwijderen.
