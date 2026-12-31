## Een Anki-deck openen in een spreadsheet

Kies een **Anki-deck (.apkg)** om een voorbeeld van de aantekeningen te bekijken. Download het CSV-bestand en importeer het in Excel, Google Spreadsheets of LibreOffice Calc. Kies UTF-8 als tekencodering en een komma als scheidingsteken. Stel de kolommen bij het importeren in als tekst om voorloopnullen te behouden en te voorkomen dat waarden automatisch in datums veranderen.

Standaard haalt de converter leesbare tekst uit de HTML. Zo wordt `<b>Paris</b>` gewoon **Paris**. Kies **Oorspronkelijke HTML behouden** om de opgeslagen HTML-code te bewaren. Bij beide opties blijven externe links ongeopend en worden er geen afbeeldingen gedownload.

## Waarom zijn er soms minder rijen dan kaarten?

Anki bewaart informatie in aantekeningen en maakt daar met sjablonen kaarten van. Eén aantekening met **Parijs** en **Frankrijk** kan twee kaarten opleveren om in beide richtingen te oefenen. In het CSV-bestand neemt die aantekening toch maar één rij in.

De kolommen heten `Field 1`, `Field 2` enzovoort en volgen de volgorde waarin de velden zijn opgeslagen. De laatste kolom heet `Tags`. De eerste twee velden zijn vaak de voor- en achterkant, maar aangepaste aantekeningstypen kunnen andere velden gebruiken. Kortere rijen worden aangevuld met lege cellen. Tussen de tags staan spaties. Cloze-markeringen blijven in de tekst staan. Als een spreadsheetprogramma de inhoud van een cel als formule zou kunnen lezen, zet de converter er een apostrof voor.

## Wat staat er in het CSV-bestand?

De converter leest zowel nieuwe als oudere Anki-deckpakketten. Mediabestanden, kaartsjablonen, de indeling in decks en de herhalingsgeschiedenis worden niet meegenomen. Verwijzingen naar media, zoals namen van geluidsbestanden, kunnen in de velden blijven staan. Bewaar het oorspronkelijke deck als reservekopie.

Het bestand mag maximaal 200 MiB groot zijn en 50.000 aantekeningen bevatten. De uitgepakte database mag maximaal 32 MiB groot zijn. Ook losse aantekeningen met veel inhoud of tabellen met heel veel kolommen kunnen de limiet overschrijden. Exporteer zo nodig steeds één kleiner deck zonder media.

Gebruik de [CSV-editor](../csv-editor/) om kolommen te hernoemen of [zet CSV om naar Anki](../csv-to-anki-converter/) om een nieuw deck met dubbelzijdige kaarten te maken.
