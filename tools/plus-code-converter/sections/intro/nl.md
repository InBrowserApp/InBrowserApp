## Een Plus Code omzetten naar GPS-coördinaten

Een Plus Code, ook Open Location Code genoemd, duidt een rechthoekig gebied aan. Hij kan een bezorgingang of ontmoetingsplek zonder straatadres beschrijven. Plak een volledige code met plusteken voor het middelpunt en beide hoeken. Coördinaten blijven in je browser.

De code `8FVC2222+22` heeft bijvoorbeeld als middelpunt `47.0000625, 8.0000625`. Het eerste getal is de breedtegraad en het tweede de lengtegraad. Alle punten in de cel delen de code, dus de oorspronkelijke GPS-meting kan niet worden teruggevonden.

## Een korte Plus Code gebruiken

Een lokaal adres kan alleen `2222+22` met een plaatsnaam tonen. Vul alleen de code in en daarna een nabij punt zoals `47, 8` in dit voorbeeld. De converter herstelt het ontbrekende voorvoegsel met de dichtstbijzijnde overeenkomende cel. Hij zoekt geen plaatsnamen op.

Dezelfde korte code kan meerdere locaties aanduiden. Een ver referentiepunt kan een verkeerd resultaat geven. Controleer de coördinaten en deel de volledige code als de ontvanger elders is.

## Nauwkeurigheid kiezen

Vul breedte- en lengtegraad in decimale graden in om een code te maken. Gebruik voor graden, minuten en seconden eerst de [coördinatenconverter](/nl/tools/dms-coordinate-converter/). Met decimale komma’s voer je `47,0000625; 8,0000625` in.

De standaardlengte van 10 tekens is exclusief plusteken. De cel is bij de evenaar ongeveer 14 meter hoog en maximaal 14 meter breed. Een elfde teken verdeelt de cel in vijf rijen en vier kolommen. Meer cijfers verbeteren de nauwkeurigheid van een GPS-sensor niet. De [Open Location Code-specificatie](https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md) definieert maximaal 15 significante tekens. Gebruik de [Geohash-converter](/nl/tools/geohash-encoder-decoder/) voor een ander raster.
