## XPath-expressies testen op XML

Plak XML of open een UTF-8-bestand, voer een XPath-expressie in en kies **XPath uitvoeren**. Met de XPath 1.0-engine van je browser probeer je een selector uit voordat je die in een integratie, test of script gebruikt. De invoer en resultaten blijven in je browser.

## Het resultaat lezen en gebruiken

XPath kan knooppunten selecteren of een tekenreeks, getal of booleaanse waarde opleveren. Gevonden elementen worden als XML getoond. Bij attributen en tekstknooppunten zie je de waarde. Laad het voorbeeld en gebruik `//ns:book/@id` om boek-ID’s op te halen, of `count(//ns:book)` om de boeken te tellen. Kopieer het resultaat als je het ergens anders nodig hebt.

## XML met naamruimten doorzoeken

Gebruik de prefixen die op het hoofdelement van het XML-document zijn gedeclareerd of voeg je eigen prefixen toe onder **Naamruimteprefixen**. Met `b=urn:books` kun je bijvoorbeeld de zoekopdracht `//b:book` gebruiken. Als het hoofdelement een standaardnaamruimte declareert, wijst de tester een beschikbare prefix toe, zoals `ns`, en toont die bij het resultaat. Zet die prefix voor de elementnamen in je expressie, ook als de oorspronkelijke XML die niet gebruikt.
