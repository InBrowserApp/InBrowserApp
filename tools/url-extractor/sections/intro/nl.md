## Zo haal je links uit tekst

Plak een chatgesprek, een nieuwsbrief of notities in Markdown in het veld **Brontekst**. De lijst toont de webadressen in dezelfde volgorde als in de tekst, één per regel. De tool zoekt in je browser zonder de links te openen. Als je de brontekst aanpast, verandert de lijst meteen mee.

Kies **Voorbeeld laden** om het uit te proberen. Uit `Lees [de handleiding](https://example.org/guide).` haalt de tool `https://example.org/guide`. Hetzelfde adres aan het eind van het voorbeeld telt als een tweede treffer. Als **Dubbele links verwijderen** aanstaat, verschijnt elk adres alleen de eerste keer in de lijst. Zet de optie uit om alle vermeldingen te behouden, bijvoorbeeld als je wilt tellen hoe vaak een bron wordt genoemd.

## Welke adressen komen in de lijst?

De tool zoekt naar adressen die beginnen met `http://`, `https://` of `www.`. E-mailadressen, relatieve paden zoals `/guide` en losse domeinnamen zoals `example.org` worden overgeslagen. Kopieer je tekst van een webpagina, neem dan de adressen zelf mee. De linktekst ‘Lees meer’ bevat op zichzelf geen URL.

Leestekens rond een link en sluithaakjes zonder bijbehorend openingshaakje vallen meestal weg. Haakjes binnen een URL zoals `https://example.org/wiki/Paris_(Texas)` blijven staan. In platte tekst is soms onduidelijk waar een adres eindigt. Hoort een punt of vraagteken aan het eind bij de URL? Vergelijk het adres dan met de brontekst voordat je de lijst gebruikt.

## Links kopiëren of opslaan als tekstbestand

Met **Kopiëren** zet je de getoonde lijst op je klembord, zodat je die in een spreadsheet of document kunt plakken. Met **TXT opslaan** download je dezelfde lijst als tekstbestand in UTF-8. De brontekst blijft in beide gevallen ongewijzigd.

De schrijfwijze, queryparameters en fragmenten blijven behouden. Zo bevat `www.example.org/news?id=7#today` nog steeds de artikel-ID en de verwijzing naar de sectie. Verschillen in hoofdletters, parameters of een schuine streep aan het eind leveren afzonderlijke links op.

Met [Trackingparameters uit URL’s verwijderen](/nl/tools/url-tracking-cleaner/) verwijder je campagneparameters uit links die met `http://` of `https://` beginnen. Adressen die direct met `www.` beginnen, blijven daarbij ongewijzigd. Gebruik [URL Parser en Builder](/nl/tools/url-parser-builder/) om één volledige URL te bekijken.
