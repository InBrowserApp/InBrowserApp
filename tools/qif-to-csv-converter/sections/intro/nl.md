## Een QIF-bestand openen in Excel

Kies een Quicken Interchange Format-bestand of probeer het voorbeeld. Controleer datums, begunstigden en bedragen en download de CSV. De conversie gebeurt in je browser; je hoeft niet bij je bank in te loggen.

Importeer in Excel via **Gegevens → Uit tekst/CSV**. Kies UTF-8 en een komma als scheidingsteken. Importeer datums als tekst als de volgorde onduidelijk is: `03/04/2025` kan 4 maart of 3 april betekenen. Gebruik voor bedragen het decimaalteken en scheidingsteken voor duizendtallen van de bronrekening. Een spreadsheet kan waarden wijzigen als je de CSV direct opent.

## Wat gebeurt er met gesplitste transacties?

Een QIF-record eindigt met `^`. De D-regel bevat de datum, P de begunstigde en T het totaalbedrag. Een aankoop van **−45,00**, verdeeld over boodschappen van −30,00 en huishoudelijke artikelen van −15,00, levert één CSV-rij met −45,00 in de bedragkolom op. De cel met splitsingsdetails bewaart categorie, notitie en bedrag samen. Bij het optellen telt de aankoop één keer mee.

## Ondersteunde rekeningen en limieten

Gebruik exports van bank-, contantgeld-, creditcard-, activa- of schuldenrekeningen. Rekeningnamen worden gelezen als ze aanwezig zijn; lijsten zoals categorieën worden overgeslagen. Exporteer beleggingen apart. Deze transactietabel is geen back-up van alle Quicken-instellingen; bewaar het originele bestand.

Een bestand mag maximaal 50.000 transacties en 8 MiB bevatten. UTF-8 wordt met of zonder bytevolgordemarkering (BOM) ondersteund; UTF-16 vereist een BOM. Controleer de Windows-1252-voorvertoning zorgvuldig als UTF-8-decodering mislukt. Tekst die op een spreadsheetformule lijkt, kan een apostrof vooraan krijgen. Gebruik voor andere rekeningoverzichten [OFX of QFX naar Excel](../ofx-to-excel/). Pas kolommen vóór het importeren aan in de [CSV-editor](../csv-editor/).
