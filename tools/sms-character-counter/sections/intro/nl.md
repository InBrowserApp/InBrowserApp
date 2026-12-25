## Hoeveel tekens passen in één sms?

Plak een concept om de codering en het geschatte aantal segmenten te zien. Een telefoon kan meerdere segmenten als één bericht tonen, terwijl je provider elk segment kan berekenen.

| Codering         | Eén sms | Elk segment van een langere sms |
| ---------------- | ------: | ------------------------------: |
| GSM-7            |     160 |                             153 |
| Unicode (UTF-16) |      70 |                              67 |

De limieten zijn uitgedrukt in gecodeerde eenheden. Een langer bericht heeft in elk segment een header nodig zodat de telefoon de delen kan samenvoegen. Zo nemen 161 eenvoudige Engelse letters twee segmenten in en blijven er 145 eenheden over in het tweede.

## Waarom een emoji of gekruld aanhalingsteken de telling verandert

De meeste Engelse letters, cijfers en spaties gebruiken één GSM-7-eenheid. Uitbreidingstekens zoals `€`, `^`, `{` en `}` gebruiken er twee. Na 159 keer de letter `A` zorgt `€` voor twee segmenten.

Eén teken buiten GSM-7 zet het hele concept om naar Unicode. Een rechte apostrof vervangen door `’` in een Engels bericht van 80 tekens kan één segment in twee veranderen. Elk Chinees teken in `你好` gebruikt één UTF-16-eenheid. De emoji 🙂 gebruikt er twee en een samengestelde emoji kan er meer gebruiken.

Selecteer een teken in de lijst om de eerste keer dat het voorkomt te vinden. De teller toont maximaal zes verschillende voorbeelden. Gebruik voor verborgen spaties de [Unicode onzichtbare-tekenscontrole](/nl/tools/unicode-invisible-character-checker/).

## Wat de schatting omvat

De teller houdt tekens van twee eenheden bijeen en telt elke regelafbreking in de editor één keer. Hij gebruikt het standaard GSM-alfabet en telt Unicode in UTF-16-eenheden, waarbij telkens één codepunt wordt ingedeeld. Providers kunnen samengestelde emoji anders behandelen, leestekens vervangen, afmeldtekst toevoegen of andere headers gebruiken. Controleer het definitieve bericht bij je provider vóór een bulkverzending.
