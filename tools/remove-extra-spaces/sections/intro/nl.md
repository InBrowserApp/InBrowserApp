## Spaties opschonen met behoud van regeleinden

Plak tekst van een webpagina, uit een pdf of uit een spreadsheet. Standaard verdwijnen spaties aan het begin en einde van elke regel en worden meerdere gewone spaties achter elkaar vervangen door één spatie. Zo wordt `Groene   thee` bijvoorbeeld `Groene thee`. De regelvolgorde, lege regels en het laatste regeleinde blijven behouden. Kopieer de uitkomst of download een UTF-8-tekstbestand. De verwerking gebeurt in je browser.

## Cellen opschonen zonder kolommen te verschuiven

Als je een bereik uit Excel of Google Spreadsheets kopieert, staan op het klembord meestal tabs tussen de cellen en regeleinden tussen de rijen. Laat het omzetten van tabs uit om elke cel apart op te schonen. Twee opeenvolgende tabs geven nog steeds een lege kolom aan. Je kunt de uitkomst dus in hetzelfde bereik terugplakken. Omdat de gegevens als platte tekst worden verwerkt, is het verstandig het voorbeeld te controleren als een cel zelf een tab of regeleinde bevat.

Voor gewone tekstregels zet je tabs om in spaties en laat je opeenvolgende spaties samenvoegen. Wil je alleen spaties aan de uiteinden weghalen, schakel dan zowel het samenvoegen als het vervangen van vaste spaties uit. Controleer in het voorbeeld de inspringing van code en de uitlijning van gegevens met vaste veldbreedtes.

## Waarom blijven er spaties staan na SPATIES.WISSEN?

De Excel-functie SPATIES.WISSEN (TRIM) werkt op gewone spaties (`U+0020`). Webpagina’s gebruiken vaak een vaste spatie (`U+00A0`) om een getal en de eenheid op dezelfde regel te houden. Deze tool kan die spatie en de smalle vaste spatie (`U+202F`) vooraf vervangen. Zet dit uit om deze afbreekregels te behouden.

Andere tekens, zoals spaties op volle breedte en markeringen zonder breedte, blijven staan. Gebruik [Unicode onzichtbare-tekenscontrole](../unicode-invisible-character-checker/) om verborgen tekens op te sporen of [Regeleinden verwijderen](../remove-line-breaks/) om afgebroken zinnen samen te voegen.
