## Spreadsheetcellen omzetten naar een HTML-tabel

Kopieer een bereik uit Excel of Google Sheets en plak het hier. Je kunt ook een UTF-8 CSV- of TSV-bestand openen. Spreadsheetcellen gebruiken meestal tabs. Als het voorbeeld een waarde verkeerd splitst, kies dan handmatig een scheidingsteken. Komma’s, tabs, puntkomma’s en verticale strepen worden ondersteund.

Het CSV-record `001,"Tea, green",4` heeft bijvoorbeeld drie velden. De aanhalingstekens behouden de komma in het tweede veld. De voorloopnullen in `001` blijven behouden. Gebruik twee dubbele aanhalingstekens voor een letterlijk aanhalingsteken binnen een aangehaald veld. Lege regels worden overgeslagen, maar lege cellen tellen mee. Elk record moet evenveel velden hebben. Gebruik de [CSV-editor](/nl/tools/csv-editor/) om een ontbrekend veld te herstellen.

## Maak koppen betekenisvol

Gebruik de eerste rij voor kolomnamen en de eerste kolom voor rijkoppen wanneer die de rest van elke rij identificeren. De converter voegt `scope="col"` of `scope="row"` toe aan de bijbehorende `<th>`-cellen. Een korte `<caption>` kan de tabel aanduiden voor gebruikers van schermlezers, bijvoorbeeld ‘Caféprijzen in euro’. Zie de [W3C-handleiding voor tabellen met twee koppen](https://www.w3.org/WAI/tutorials/tables/two-headers/).

## Code kopiëren of een pagina opslaan

**HTML kopiëren** kopieert alleen de tabel voor een website of CMS. **HTML downloaden** slaat een volledige UTF-8-pagina op. Het voorbeeld gebruikt de stijlen van deze site. De gegenereerde tabel heeft geen eigen opmaak en kan daarom de CSS van je pagina overnemen. Regeleinden binnen aanhalingstekens worden `<br>`; tekst zoals `<b>` wordt geëscapet en niet als opmaak geïnterpreteerd.

De conversie gebeurt in je browser. De invoerlimiet is 64 KiB, 2.000 cellen en 50 kolommen. Probeer voor een GitHub-README de [Markdown-tabeleditor](/nl/tools/markdown-table-editor/).
