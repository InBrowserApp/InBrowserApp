## Een XML-document valideren met een XSD-schema

Plak het XML-document en het bijbehorende hoofdschema (XML Schema Definition of XSD) of open de UTF-8-bestanden op je apparaat. Kies **XML valideren** om te controleren of elementen, attributen, gegevenstypen en naamruimten aan het schema voldoen. De validatie gebeurt in je browser.

## Validatiefouten lezen

De resultaten maken onderscheid tussen een XML-document met een syntaxisfout, een schema dat niet kan worden geladen en een document dat een regel uit het schema schendt. Het regelnummer en XML-pad helpen je het betreffende element te vinden als die gegevens beschikbaar zijn. Laad het voorbeeld en vervang `49.50` door `unknown` om te zien wat er gebeurt als het schema een decimaal getal verwacht.

## Schema’s opnemen en importeren

De validator ondersteunt XSD 1.0. Als het hoofdschema via `xs:include` of `xs:import` naar een ander bestand verwijst, klap dan **Opgenomen of geïmporteerde schema’s** uit en voeg de opgegeven bestanden toe. Gebruik in het schema relatieve bestandsnamen zoals `types.xsd` om naar bestanden in dezelfde map te verwijzen. De validator volgt die verwijzingen aan de hand van de bestanden die je toevoegt.
