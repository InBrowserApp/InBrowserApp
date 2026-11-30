## Wat zijn JSONL en NDJSON?

JSON Lines (JSONL) en newline-delimited JSON (NDJSON) bevatten één volledige JSON-waarde per regel. Toepassingen schrijven meestal één object per logbericht, gebeurtenis of geëxporteerde rij. Arrays, tekenreeksen, getallen, booleaanse waarden en `null` zijn ook geldig. Elke regel staat op zichzelf, waardoor programma's records één voor één kunnen lezen of toevoegen zodra ze binnenkomen. Daarom wordt dit formaat veel gebruikt voor gestructureerde logs, gebeurtenisstromen, database-exporten en datasets voor machine learning.

## Hoe open en doorzoek je een JSONL-bestand?

Open een lokaal `.jsonl`-, `.ndjson`-, `.log`- of tekstbestand, sleep het naar de viewer of plak de inhoud in het bronveld. De viewer controleert elke regel zodra de invoer beschikbaar is. Klap een record uit om de opgemaakte JSON te bekijken of de oorspronkelijke tekst te kopiëren. De zoekfunctie doorzoekt veldnamen en waarden zoals ze in de bron staan, zonder onderscheid tussen hoofdletters en kleine letters. De oorspronkelijke regelnummers blijven staan als je zoekt of van pagina wisselt.

De verwerking van bestanden en geplakte tekst gebeurt lokaal in je browser.

## Hoe vind en herstel je ongeldige NDJSON-regels?

Kies **Alleen fouten** om de ongeldige regels bij elkaar te zien. Klap een regel uit voor de foutmelding en de oorspronkelijke tekst. Aan de hand van het regelnummer vind je dezelfde plaats in je teksteditor. Geldige records blijven beschikbaar terwijl je de fouten uitzoekt.

Veelvoorkomende oorzaken zijn een onvolledig record, een sleutel zonder aanhalingstekens, een overtollige komma aan het einde of een record dat over meerdere regels is verdeeld. Gebruik UTF-8-tekst met één waarde per regel. Zowel LF als Windows-CRLF wordt ondersteund. Lege regels worden als fouten gemeld en het bestand mag eindigen met een regeleinde. De validator controleert elke regel op geldige JSON-syntaxis. Records mogen verschillende velden bevatten en hoeven niet aan een JSON Schema te voldoen.

## Wanneer gebruik je de JSON-formatter?

Gebruik de [JSON-formatter](../json-formatter/) voor één JSON-document, zoals een opgemaakte API-respons of een array met meerdere objecten. Gebruik deze viewer als elke regel een zelfstandig record bevat, zonder komma's tussen de regels of een array eromheen.
