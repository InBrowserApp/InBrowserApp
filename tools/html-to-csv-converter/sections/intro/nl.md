## Een tabel uit een webpagina halen

Kopieer de tabel in je browser en plak deze in het bronvak. Bevat het klembord HTML, dan gebruikt de converter die opmaak. Zie je alleen platte tekst, kopieer dan het `<table>`-element uit de paginabron of open een opgeslagen UTF-8 HTML-bestand. Een webadres alleen laadt de pagina niet.

Kies een tabel als er meerdere zijn. Het voorbeeld toont maximaal 10 rijen. Kopieer of download de volledige geselecteerde tabel, inclusief koprijen. De download bevat een UTF-8-bytevolgordemarkering zodat spreadsheetprogramma’s anderstalige tekst herkennen.

## Van tabelcellen naar CSV-velden

Elke `<tr>` wordt een rij. Een cel met `Tea, green` gevolgd door de hoeveelheid `2` wordt `"Tea, green","2"`. Dubbele aanhalingstekens binnen een waarde worden verdubbeld. Regelafbrekingen door `<br>` blijven binnen het aangehaalde veld. Gebruik de [CSV-editor](/nl/tools/csv-editor/) om afzonderlijke waarden te controleren of te wijzigen.

Een samengevoegde cel behoudt de tekst linksboven. Andere posities die door `rowspan` of `colspan` worden bedekt blijven leeg. Korte rijen worden aangevuld met lege velden. Geneste tabellen staan apart en hun tekst wordt niet in de bovenliggende tabel opgenomen.

## Wat wordt geëxporteerd?

De converter leest de HTML-structuur lokaal. Hij voert geen scripts uit, haalt geen afbeeldingen op en past geen CSS toe. Elementen met het attribuut `hidden` worden overgeslagen. Van links wordt de tekst meegenomen. Kleuren, formules en interactieve bedieningselementen worden niet overgenomen.

Waarden die op spreadsheetformules lijken krijgen een apostrof vooraan. Controleer niet-vertrouwde gegevens voordat je ze opent en importeer identificaties als tekst om voorloopnullen te behouden. Gebruik voor de omgekeerde conversie [CSV naar HTML-tabel](/nl/tools/csv-to-html-table-converter/).
