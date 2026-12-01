## JSON Lines naar CSV converteren

Plak JSON Lines (JSONL of NDJSON) of open een UTF-8-bestand op je apparaat. Zet één JSON-object op elke regel. Kies een scheidingsteken, klik op **Omzetten naar CSV** en kopieer of download het resultaat voor Excel, Google Spreadsheets of een ander gegevensprogramma. Het omzetten gebeurt in je browser.

## Hoe records rijen worden

Elk object wordt één rij. Alle sleutels worden kolomkoppen in de volgorde waarin ze voor het eerst voorkomen. Velden die pas op een latere regel verschijnen, krijgen dus ook een eigen kolom. Ontbrekende velden en JSON-waarden `null` leveren lege cellen op. Lege regels worden overgeslagen. Geneste objecten en arrays blijven als JSON in één cel staan, zodat je ze opnieuw als gestructureerde gegevens kunt inlezen.

Als het eerste record `id` en `status` bevat en het tweede `id` en `tags`, krijg je de kolommen `id`, `status` en `tags` in die volgorde. In de eerste rij is de cel `tags` leeg. In de tweede rij is de cel `status` leeg en kan de cel `tags` de volledige array `["beta","mobile"]` bevatten.

## De CSV openen in een spreadsheet

Gebruik een komma voor standaard-CSV, een puntkomma als je importinstellingen dat vragen, of een tab voor tabgescheiden waarden. Laat **Formules als tekst behandelen** aanstaan wanneer je gegevens uit een onbekende bron in een spreadsheet opent. De optie zet een apostrof vóór de tekstcellen en kolomkoppen die het spreadsheetprogramma als formule zou kunnen lezen. Zet de optie uit als het ontvangende systeem de oorspronkelijke tekst nodig heeft.
