## Hoe vind ik het kritieke pad van een project?

Vul per regel één taak in met de velden **naam, duur, voorgangers** in die volgorde. Scheid de velden met een puntkomma of tab. Zo betekent `Bouw;3;Ontwerp,Redactie` dat Bouw drie tijdseenheden duurt en pas kan beginnen als Ontwerp en Redactie allebei klaar zijn. Plak rijen uit een spreadsheet zonder kopregel. Namen moeten exact overeenkomen, maar de volgorde van de regels maakt niet uit.

Gebruik steeds dezelfde eenheid, bijvoorbeeld uren of werkdagen. Geef een mijlpaal de duur 0. Alle tijden worden gerekend vanaf de projectstart. Een taak van twee dagen die op 0 begint, eindigt op 2. Dan kan de volgende taak starten. De berekening gaat uit van beschikbare mensen en middelen, zonder kalenderonderbrekingen of extra wachttijd tussen taken.

In het voorbeeld duurt Planning 2 dagen, Ontwerp 4 en Bouw 3. De mijlpaal Lancering kost geen tijd. Dit pad duurt **9 dagen**. Tekst schrijven en Redactie duren samen 3 dagen en lopen parallel aan Ontwerp. Als je alle taakduren optelt, kom je dus te hoog uit.

## Wat is het verschil tussen totale en vrije speling?

De totale speling geeft aan hoeveel een taak mag uitlopen zonder de einddatum van het project te verschuiven. De vrije speling is de uitloop die mogelijk is zonder de vroegste start van een directe opvolger te verschuiven. Voor alle taken zonder opvolgers geldt het einde van het project als uiterste einddatum.

Tekst schrijven eindigt op 4 en Redactie kan meteen beginnen. Tekst schrijven heeft **1 dag totale speling** en geen vrije speling. Bij één dag vertraging begint Redactie op dag 5 en kan Bouw nog steeds op 6 starten. Tekst schrijven en Redactie delen die ene dag. Als beide taken die dag gebruiken, schuift de lancering op.

## Hoe gaat de kritieke-padmethode (CPM) om met even lange paden?

Bij de voorwaartse berekening neem je de hoogste van de vroegste eindtijden van de voorgangers als vroegste start en tel je de duur erbij op. Bij de achterwaartse berekening neem je de laagste van de laatste starttijden van de opvolgers als laatste eindtijd en trek je de duur ervan af. De laatste start min de vroegste start geeft de totale speling.

Verleng Redactie van 1 naar 2 dagen. Beide takken eindigen nu op 6 en het project duurt nog steeds 9 dagen. Gebruik de navigatieknoppen om beide kritieke paden te bekijken. Als je maar één tak inkort, blijft de andere even lang.
