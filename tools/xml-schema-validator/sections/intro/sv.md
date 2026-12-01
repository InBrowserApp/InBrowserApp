## Validera ett XML-dokument mot ett XSD-schema

Klistra in XML-dokumentet och dess huvudsakliga XML-schema (XSD), eller öppna UTF-8-filer från din enhet. Välj **Validera XML** för att kontrollera att element, attribut, datatyper och namnrymder följer schemat. Valideringen sker i webbläsaren.

## Läs valideringsfelen

Resultatet visar om XML-dokumentet innehåller syntaxfel, om schemat inte gick att läsa in eller om dokumentet bryter mot en regel i schemat. Använd radnumret och XML-sökvägen för att hitta det berörda elementet när de finns. Läs in exemplet och ändra `49.50` till `unknown` för att se vad som händer när schemat kräver ett decimaltal.

## Inkludera och importera scheman

Valideraren stöder XSD 1.0. Om huvudschemat hänvisar till en annan fil med `xs:include` eller `xs:import` öppnar du **Inkluderade eller importerade scheman** och lägger till de filer som anges där. Använd relativa filnamn för filer i samma mapp, till exempel `types.xsd`. Valideraren hittar de scheman som referenserna pekar på bland filerna du har lagt till.
