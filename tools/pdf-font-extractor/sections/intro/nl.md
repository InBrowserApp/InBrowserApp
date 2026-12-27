## Lettertypen uit een PDF halen

Kies een PDF om ingesloten lettertypeprogramma’s in paginabronnen en geneste formulieren te vinden. Download één bestand of sla meerdere bestanden samen op als ZIP. De tool leest de PDF lokaal zonder de lettertypen te installeren of weer te geven. Extraheer of hergebruik een lettertype alleen als de licentie en je toestemming dat toelaten.

Twee pagina’s kunnen bijvoorbeeld naar hetzelfde ingesloten lettertype verwijzen. Je krijgt één bestand voor die gedeelde stream. Afzonderlijke streams met dezelfde lettertypenaam krijgen verschillende genummerde bestandsnamen, zodat ze elkaar in de ZIP niet overschrijven.

## Wat betekent een subsetprefix?

Een naam als `ABCDEF+ExampleSans` duidt mogelijk op een subset. Bij het exporteren zijn wellicht alleen de glyphs opgeslagen die nodig zijn om het document weer te geven. Extractie herstelt geen ontbrekende letters en bouwt de oorspronkelijke tekentoewijzing niet opnieuw op. Ook een bestand zonder prefix kan onvolledig zijn.

- **TrueType en OpenType** gebruiken `.ttf` of `.otf`. Een PDF kan tabellen weglaten die desktoptoepassingen nodig hebben. Bekijk een vertrouwd bestand met de [lettertypebestandsviewer](../font-file-viewer/).
- **CFF- en Type 1**-programma’s worden als ruwe `.cff`- en `.type1`-gegevens opgeslagen voor gespecialiseerde tools. Ze worden niet naar OpenType geconverteerd of als PFB-bestanden verpakt.

## Waarom ontbreken sommige lettertypen?

Een PDF kan verwijzen naar lettertypen op het apparaat van de lezer, letters als paden tekenen of een scan bevatten. Type 3-lettertypen definiëren glyphs met PDF-tekenopdrachten en hebben geen apart lettertypebestand. Controleer paginaverwijzingen en insluiting met de [PDF-lettertypecontrole](../pdf-font-checker/). Gebruik de [PDF-tekstextractor](../pdf-text-extractor/) om woorden te kopiëren.

De extractor ondersteunt ongecomprimeerde en met Flate gecomprimeerde lettertypestreams. Niet-ondersteunde coderingen worden overgeslagen en versleutelde PDF’s worden niet geopend. De limieten zijn 32 MiB per PDF, 2.000 pagina’s, 200 verschillende lettertypestreams en in totaal 64 MiB gedecodeerde lettertypegegevens.
