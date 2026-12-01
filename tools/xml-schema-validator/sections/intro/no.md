## Valider et XML-dokument mot et XSD-skjema

Lim inn XML-dokumentet og hovedskjemaet (XSD), eller åpne UTF-8-filer fra enheten din. Velg **Valider XML** for å sjekke at elementer, attributter, datatyper og navnerom samsvarer med skjemaet. Valideringen skjer i nettleseren.

## Les valideringsfeilene

Resultatene viser om XML-dokumentet har en syntaksfeil, om skjemaet ikke kunne lastes inn, eller om dokumentet bryter en regel i skjemaet. Bruk linjenummeret og XML-stien til å finne det aktuelle elementet når de vises. Last inn eksempelet og endre `49.50` til `unknown` for å se hva som skjer når skjemaet forventer et desimaltall.

## Inkluder og importer skjemaer

Validatoren støtter XSD 1.0. Hvis hovedskjemaet viser til en annen fil med `xs:include` eller `xs:import`, åpner du **Inkluderte eller importerte skjemaer** og legger til filene det vises til. Bruk relative filnavn for filer i samme mappe, for eksempel `types.xsd`. Validatoren finner de refererte filene blant filene du legger til.
