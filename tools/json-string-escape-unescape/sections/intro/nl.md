## Zo maak je van tekst een JSON-string

Typ of plak je tekst in het veld **Platte tekst**. Kies **Voorbeeld laden** om het uit te proberen. In **JSON-string** verschijnt de volledige waarde tussen dubbele aanhalingstekens. Je kunt die direct achter een sleutel zoals `"message":` plakken. Zo wordt `Ze zei "Hoi".` omgezet in `"Ze zei \"Hoi\"."`. Met **String kopiëren** kopieer je de waarde precies zoals je die ziet. De tekst blijft in dit tabblad van je browser.

Een dubbel aanhalingsteken wordt `\"`, een backslash wordt `\\`, een regeleinde wordt `\n` en een tab wordt `\t`. Het Windows-pad `C:\notes\plan.txt` wordt `"C:\\notes\\plan.txt"`. Door de backslashes te verdubbelen voorkom je dat de eerste `\n` in het pad als regeleinde wordt gelezen. Gewone letters en emoji’s kunnen in JSON ongewijzigd blijven.

## Zo zet je een JSON-string om in platte tekst

Plak een waarde uit een logbestand of een API-antwoord in **JSON-string**. Je kunt de buitenste dubbele aanhalingstekens meenemen of alleen de tekens ertussen plakken. Zowel `"first\nsecond"` als `first\nsecond` levert twee regels op. Met **Tekst kopiëren** kopieer je die regels zonder de buitenste aanhalingstekens.

De tool verwerkt één laag escapetekens per keer. Zo levert `"first\\nsecond"` één regel op, `first\nsecond`, met een letterlijke backslash en de letter `n`. Krijg je een foutmelding? Controleer of een escapereeks onvolledig is, of er een echt regeleinde in de string staat of dat er een backslash ontbreekt voor een dubbel aanhalingsteken. Een Unicode-escapereeks zoals `\u00E9` vereist vier hexadecimale cijfers.

## Zo neem je JSON als string op in een ander JSON-document

Sommige API’s verwachten een string met een volledig JSON-document. Plak `{"id":42}` in **Platte tekst** om `"{\"id\":42}"` te krijgen. De tool behandelt het document als tekst en behoudt spaties, regeleinden en de schrijfwijze van getallen. Het ingesloten JSON-document wordt niet gecontroleerd of opnieuw opgemaakt.

Met de [JSON-formatter](/nl/tools/json-formatter/) kun je een volledig object of een volledige array controleren en laten inspringen. Gebruik [Unicode-escapes coderen / decoderen](/nl/tools/unicode-escape-unescape/) om letters weer te geven als Unicode-codepunten zoals `U+00E9`.
