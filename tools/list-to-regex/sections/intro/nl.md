## Een tekstkolom omzetten naar een regex

Plak één waarde per regel uit een spreadsheet, trefwoordenlijst of rapport. De generator behandelt elke invoer als letterlijke tekst. Lege regels worden overgeslagen, exacte duplicaten verwijderd en verschillen in hoofdletters behouden. Schakel het verwijderen van spaties uit als spaties aan het begin of einde belangrijk zijn. De lijst blijft in je browser.

Gebruik dit om een rapport op meerdere landingspagina’s te filteren, product-ID’s uit een reeks te vinden of schrijfvarianten van een merk te groeperen. Gebruik voor één door komma’s gescheiden regel eerst de [lijstconverter](../comma-separated-list-converter/) om elke invoer op een eigen regel te zetten.

## Hoe het patroon werkt

Probeer het voorbeeld met `v1.2`, `C++` en `A|B`. Bij volledige waarden ontstaat `^(?:v1\.2|C\+\+|A\|B)$`. De niet-geëscapete verticale strepen scheiden alternatieven. De backslashes maken de punt, plustekens en de streep in `A|B` letterlijk. De niet-vastleggende groep zorgt dat beide ankers voor alle alternatieven gelden.

- **Volledige waarde** gebruikt `^` en `$`. Het patroon vindt `v1.2`, maar niet `v1x2` of `v1.20`.
- **Bevat** laat beide ankers weg, zodat een zoekopdracht `C++` in `Learn C++ today` kan vinden.
- **Begint met** behoudt alleen `^`. Gebruik dit voor padvoorvoegsels zoals `/shop/`.
- **Eindigt op** behoudt alleen `$`. Gebruik dit voor extensies zoals `.pdf`.

Langere invoer staat eerst, zodat een zoekopdracht naar `cat` en `catalog` heel `catalog` kan vinden. De patroonlengte telt UTF-16-code-eenheden, inclusief escapes en ankers.

## Waar je het resultaat plakt

Kopieer het patroon naar een regexveld of de [regextester](../regex-tester-replacer/). De uitvoer bevat geen omliggende schuine strepen of vlaggen. Kies voor het zoeken naar deeltekenreeksen een zoekbewerking in het doelprogramma. Een tool die altijd het hele veld vergelijkt, vereist nog steeds een volledige overeenkomst. Hoofdlettergevoeligheid en gedrag bij meerdere regels hangen af van het doelprogramma.

Volg de escaperegels van de taal als je het patroon in een tekenreeks tussen aanhalingstekens in broncode opneemt. Een letterlijke punt is bijvoorbeeld `\.` in een regexveld en `"\\."` in een JSON-tekenreeks. Sommige diensten beperken de patroonlengte; probeer een kleinere reeks als een lange lijst wordt afgewezen.
