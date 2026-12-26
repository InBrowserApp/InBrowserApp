## Opeenvolgende getallen voor een spreadsheet genereren

Vul begin, einde en stapgrootte in. Gebruik **Nieuwe regel** om één getal per rij in een kolom te plakken. Kies **Tab** voor één rij verdeeld over meerdere kolommen. Komma voegt een komma en een spatie tussen items toe voor een lijst op één regel.

Vul voor serienummers `007` als begin, `012` als einde en `2` als stapgrootte in. Voeg `INV-` als voorvoegsel en `.txt` als achtervoegsel toe. De lijst bevat `INV-007.txt`, `INV-009.txt` en `INV-011.txt`. Elke naam is tekst. De download slaat ze op in één TXT-bestand.

## Waarom ontbreekt soms het laatste getal?

Het einde is een grens en verschijnt alleen als een stap erop uitkomt. Van 10 naar 1 met stapgrootte 2 krijg je `10, 8, 6, 4, 2`. Houd de stapgrootte in beide richtingen positief. Gelijke eindpunten leveren één item op.

## Voorloopnullen behouden bij het plakken

Voorloopnullen bij een van de eindpunten bepalen het minimale aantal cijfers. Gebruik `001` voor drie cijfers of `1` om zonder aanvulling te beginnen. Maak de doelcellen vóór het plakken op als tekst, zodat de spreadsheet de nullen behoudt.

Gebruik [Regelnummers toevoegen](/nl/tools/add-line-numbers/) om bestaande regels te nummeren. Gebruik de [generator voor willekeurige getallen](/nl/tools/random-number-generator/) voor willekeurige waarden.
