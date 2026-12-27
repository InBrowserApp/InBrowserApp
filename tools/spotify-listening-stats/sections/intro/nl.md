## Je Spotify luistergeschiedenis opvragen

Open de privacyinstellingen in je Spotify account en vraag een download van je gegevens aan. Accountgegevens bevatten recente streaminggeschiedenis. Kies uitgebreide streaminggeschiedenis voor oudere jaren. Open de ZIP hier zodra de download klaar is of selecteer de JSON-bestanden met muziek samen. Veelvoorkomende bestandsnamen zijn `StreamingHistory_music_0.json` en `Streaming_History_Audio_2023-2024_0.json`.

Gebruik één export tegelijk. Downloads met overlappende perioden kunnen dezelfde afspeelbeurt dubbel tellen. De bestanden kunnen IP-adressen en apparaatgegevens bevatten. Deze tool leest ze in je browser zonder verbinding te maken met je account.

## Bekijk je luistergedrag per jaar

Kies een jaar voor maandtotalen en maximaal tien artiesten en tien nummers gerangschikt op luistertijd. Selecteer alle jaren om jaartotalen te vergelijken. Kopieer een samenvatting van de gekozen periode om die buiten de browser te bewaren.

De tijd komt uit `msPlayed` of `ms_played`. Een nummer eerst 90 seconden en later 30 seconden afspelen levert twee afspeelbeurten en twee minuten op. Nummers worden gegroepeerd op artiest en titel. Opnames met dezelfde vermelding en titel delen dus één item.

## Waarom totalen kunnen afwijken van Spotify Wrapped

Elke afspeelbeurt met een positieve duur telt mee, ook een nummer dat je na enkele seconden oversloeg. De volledige duur wordt toegekend aan de maand waarin de afspeelbeurt in UTC eindigde. Een nummer dat net na middernacht op 1 januari UTC eindigt, telt mee voor het nieuwe jaar. Wrapped kan een andere periode en andere telregels gebruiken.

Het rapport sluit podcastafleveringen, luisterboeken en records zonder geldige datum, positieve duur, artiest of titel uit. Open voor een spreadsheet met afzonderlijke rijen een geschiedenisbestand in de [JSON naar CSV-converter](../json-to-csv-converter/). Gebruik de [M3U naar CSV-converter](../m3u-to-csv-converter/) om een opgeslagen playlist te bekijken.
