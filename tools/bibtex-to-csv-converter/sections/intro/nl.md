## Een BibTeX-bestand openen in Excel of Google Sheets

Exporteer je bibliotheek vanuit Zotero of JabRef als een `.bib`-bestand in UTF-8 of gebruik de bibliografie van een LaTeX-project. Sleep het bestand hierheen, controleer het voorbeeld en download de CSV. Importeer die met een komma als scheidingsteken. Stel kolommen met identificatiecodes in als tekst om voorloopnullen te behouden.

Elk item wordt een rij in de oorspronkelijke volgorde. Herhaalde citatiesleutels blijven in aparte rijen staan. De converter werkt in je browser en accepteert bestanden tot 10 MiB en tabellen tot één miljoen cellen.

## Wat gebeurt er met de BibTeX-velden?

Bij een item dat begint met `@article{parks2024,` zijn de eerste twee kolommen `citation_key` met de waarde `parks2024` en `entry_type` met de waarde `article`. Veldnamen worden kolomkoppen in kleine letters. Een veld zoals `author = {Lee, Kim and Costa, Ana}` wordt één cel met **Lee, Kim and Costa, Ana**. Ontbrekende velden blijven leeg.

Buitenste accolades of aanhalingstekens van eenvoudige waarden worden verwijderd. Binnenste accolades, LaTeX-opdrachten, macronamen en expressies die met `#` zijn verbonden blijven als tekst behouden. De converter slaat commentaar, `@string`-definities en `@preamble`-blokken over. Hij werkt macro’s niet uit en neemt geen velden over uit andere items. Een apostrof aan het begin beschermt tekst die een spreadsheet als formule zou kunnen behandelen.

## Referenties beoordelen voor een literatuuronderzoek

Filter op jaar of trefwoorden, voeg een kolom toe voor selectiebeslissingen en gebruik de [CSV-duplicatenverwijderaar](../csv-duplicate-remover/) om herhaalde DOI’s te controleren. Controleer notities en paden naar bijlagen voordat je deelt. Bewaar de oorspronkelijke bibliografie voor citaties.

Gebruik de [RIS naar CSV-converter](../ris-to-csv-converter/) voor RIS-exports. Gebruik de [bibliografieconverter](../bibliography-converter/) om een opgemaakte referentielijst te maken.
