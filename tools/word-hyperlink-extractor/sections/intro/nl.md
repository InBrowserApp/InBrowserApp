## Hyperlinks uit een Word-document extraheren

Kies een onversleuteld `.docx`-bestand van maximaal 32 MiB. Zoek op domein, tekst of documentonderdeel. Kopieer één doel, alle overeenkomende doelen op aparte regels of download de overeenkomende rijen als CSV. Het origineel blijft ongewijzigd.

Een contract kan bijvoorbeeld **Voorwaarden bekijken** tonen terwijl het werkelijke doel `https://example.org/terms` is. Zoek op `example.org` om alle verwijzingen vóór publicatie te controleren. Herhaalde links blijven apart zodat je elke verwijzing kunt vinden.

## Een link vinden in Word

Het documentonderdeel is de interne bestandsnaam. De hoofdtekst staat meestal in `word/document.xml`. Een koptekst zoals `word/header1.xml` wordt eenmaal gelezen, ook als deze op meerdere pagina’s verschijnt. Alineanummers beginnen bij 1 per onderdeel en tellen lege alinea’s en tabelcellen mee. Ze beschrijven de opgeslagen structuur, geen afgedrukte paginanummers.

## Welke links zijn opgenomen?

De extractor leest standaard Word-hyperlinks in hoofdtekst, tabellen, kop- en voetteksten, voetnoten en eindnoten. Een doel zoals `#Appendix` verwijst naar een bladwijzer in hetzelfde document. E-maillinks behouden `mailto:` en relatieve paden blijven relatief.

Gewone tekst-URL’s, veldcodes, links rechtstreeks aan afbeeldingen of vormen en verwijderde tekst zijn uitgesloten. Plak zichtbare webadressen in de [URL-extractor](/nl/tools/url-extractor/). Gebruik voor revisienotities de [Word-opmerkingenextractor](/nl/tools/word-comment-extractor/).

De browser bezoekt of controleert doelen niet. Controleer ze vóór gebruik. CSV-export kan apostrofs toevoegen om uitvoering van spreadsheetformules te voorkomen. Kopieer een doel direct om de oorspronkelijke tekst te behouden.
