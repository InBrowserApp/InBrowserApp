## Een lcov.info-rapport lezen

Open het LCOV-tekstbestand van een lokale testrun of een CI-artefact. Een JavaScript-project met Istanbul kan het bijvoorbeeld schrijven naar `coverage/lcov.info`. De viewer leest het in je browser zonder bronbestanden op te halen. Zoek een pad of toon alleen bestanden met ongedekte regels. Kopieer de regelnummers naar een reviewopmerking en open de bijbehorende revisie in je editor.

## Wat telt als gedekte regel?

Een `SF:`-record begint een bronbestand. In `DA:5,0` is het eerste getal het regelnummer en het tweede het aantal uitvoeringen. Regel 5 is nooit geraakt. Een positief aantal dekt de regel één keer, ook als de test die duizenden keren uitvoerde. Een bereik als `5-6, 9` betekent dat regels 5, 6 en 9 zijn gemist.

Het voorbeeld dekt 3 van 6 regels, 3 van 4 en 2 van 2 in drie bestanden. De totale dekking is 8 ÷ 12 ≈ 66,67%. Elke gerapporteerde regel weegt even zwaar. Het gemiddelde van de drie bestandspercentages zou 75% geven en de dekking overschatten.

## Waarom kan het resultaat afwijken van CI?

Alleen regels in `DA:`-records tellen mee. Bestanden zonder zulke records worden weggelaten. Herhaalde vermeldingen voor hetzelfde pad en dezelfde regel tellen één keer; een treffer in een test maakt de regel gedekt. Verschillend geschreven paden blijven apart. Gebruik één bronrevisie. Een verschil in versie of controlesom stopt de berekening.

Deze weergave sluit functie- en takdekking uit. Een regel uitvoeren bewijst niet dat elke voorwaarde is getest of dat de tests zijn geslaagd. Open de bijbehorende testresultaten in de [JUnit XML-viewer](/nl/tools/junit-xml-viewer/) om mislukkingen en overgeslagen tests te bekijken.
