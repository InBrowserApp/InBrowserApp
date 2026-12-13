## PDF naar Markdown converteren

Open een PDF met selecteerbare tekst. De converter leest de pagina’s op je apparaat en toont de Markdown-bron. Controleer koppen en lijsten en kopieer het resultaat naar je notities of download een UTF-8-bestand `.md`. Je kunt de opmaak bekijken in de [Markdown-voorvertoning](../markdown-previewer/).

## Paginaverwijzingen in je notities bewaren

Schakel paginanummers in om vóór elke pagina opmerkingen zoals `<!-- page: 3 -->` in te voegen. Daarmee vind je een citaat in het origineel terug; in de meeste weergegeven Markdown blijven ze verborgen. Schakel de optie uit voor doorlopende notities. Dit verandert het voorbeeld, de klembordtekst en het gedownloade bestand.

## Welke PDF’s werken het best?

Rapporten, hand-outs en artikelen met één kolom en een tekstlaag werken het best. De converter schat koppen op basis van lettergrootte, voegt afgebroken regels samen en herkent eenvoudige opsommingstekens en genummerde lijsten. Hij escapt Markdown-leestekens in de bron, zodat letterlijke haakjes en sterretjes leesbaar blijven.

Kolommen kunnen door elkaar lopen, tabelcellen kunnen samenvloeien en kop- of voetteksten kunnen worden herhaald. Controleer dit met het origineel. Probeer [PDF-tabellen extraheren](../extract-pdf-tables/) voor bewerkbare rijen en kolommen. Afbeeldingen, grafieken, ingesloten bestanden en visuele opmaak worden weggelaten.

## Wat als een pagina ontbreekt?

Een scan kan alleen een afbeelding bevatten. Pagina’s zonder extraheerbare hoofdtekst worden gemarkeerd. Gebruik eerst [PDF OCR](../pdf-ocr/) om een doorzoekbare laag toe te voegen en open de resulterende PDF hier. Gebruik de [PDF-tekstextractor](../pdf-text-extractor/) voor platte tekst zonder Markdown-syntaxis.
