## E-mailadressen uit tekst halen

Plak de ontvangersregel van een bericht, vergadernotities of cellen uit een spreadsheet. De lijst wordt tijdens het typen bijgewerkt. Namen, punthaken en omliggende leestekens worden weggelaten. Kopieer de adressen of download een tekstbestand met één adres per regel.

Bijvoorbeeld: `Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` bevat drie treffers. Met **Duplicaten verwijderen** ingeschakeld bevat de lijst twee adressen in hun oorspronkelijke volgorde.

- `Ana@example.org`
- `sam+team@events.example.com`

## Welke adressen tellen als duplicaat?

Bij domeinnamen maakt hoofdlettergebruik niet uit, dus de eerste schrijfwijze van `Ana@example.org` blijft behouden. Het deel vóór het @-teken kan hoofdlettergevoelig zijn. De extractor houdt `Ana@example.org`, `ana@example.org` en `Ana+work@example.org` apart. Providerspecifieke regels voor punten of plustags worden niet toegepast. Schakel duplicaten verwijderen uit om elke vermelding te behouden.

## Wat herkent de extractor?

Hij zoekt naar veelvoorkomende ASCII-e-mailadressen met een domein met punt, inclusief subdomeinen en plustags. Lokale delen tussen aanhalingstekens, niet-ASCII-adressen en verhulde vormen zoals `name [at] example.com` vallen buiten het bereik. Controleer de lijst vóór gebruik, vooral als de bron code of URL’s bevat.

De tekst blijft in je browser. De tool opent geen links en neemt geen contact op met mailservers. Het vinden van een adres bewijst niet dat de mailbox bestaat. Gebruik de [e-mailvalidator](/nl/tools/email-validator/) om de syntaxis van één adres te controleren.
