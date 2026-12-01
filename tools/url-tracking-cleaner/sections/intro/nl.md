## Trackingparameters uit een link verwijderen

Plak een HTTP- of HTTPS-adres bij **Links om op te schonen**. Zet voor meerdere URL’s één link per regel. Het resultaat wordt tijdens het typen bijgewerkt en toont het aantal en de namen van verwijderde parameters. Kies **Resultaat kopiëren** om de lijst te kopiëren. De tool bewerkt tekst in je browser zonder de links te openen.

## Welke trackingparameters worden verwijderd?

De tool verwijdert veelgebruikte campagnetags zoals `utm_source` en `utm_campaign`, advertentieklik-ID’s zoals `fbclid` en `gclid` en sommige deel-ID’s van sites zoals YouTube, Instagram, Spotify en Bilibili. Zo wordt `https://example.com/search?q=coffee&utm_source=newsletter#results` bijvoorbeeld `https://example.com/search?q=coffee#results`. De zoekterm en het fragment verwijzen nog steeds naar dezelfde resultaten.

## Wat blijft behouden in een opgeschoonde URL?

De tool behoudt het pad, het fragment en de schrijfwijze, codering en volgorde van de overgebleven queryparameters. Dat geldt bijvoorbeeld voor YouTube-tijdstempels en onbekende siteparameters. URL’s met veelvoorkomende handtekeningvelden zoals `X-Amz-Signature` of `sig` blijven intact, omdat het wijzigen van de query de toegang kan verbreken. Niet-ondersteunde adressen en andere niet-lege regels blijven zoals ingevoerd.
