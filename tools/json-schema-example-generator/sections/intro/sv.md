## Skapa ett JSON-exempel från ett schema

Klistra in ett JSON Schema eller öppna en JSON-fil i UTF-8. Klicka sedan på **Generera exempel**. Verktyget skapar ett exempel och kontrollerar det mot schemat innan det visas. Kopiera eller ladda ner JSON-resultatet för API-dokumentation, testdata eller utveckling. Både generering och validering sker i webbläsaren.

## Så väljer generatorn värden

Generatorn tar hänsyn till egenskaper och villkor som obligatoriska fält, tillåtna värden från `enum`, element i arrayer och vanliga strängformat. Den provar värden från `examples` eller `default` när de finns och kan generera alternativ om värdena inte går igenom valideringen. Om `role` till exempel bara tillåter `"admin"` och `"member"` använder resultatet en av de rollerna. Generera på nytt om du vill prova en annan kombination.

## Schemaversioner och referenser

Använd JSON Schema Draft 7 eller 2020-12. Ett schema utan `$schema` tolkas som 2020-12. Använd en lokal JSON Pointer för att referera till definitioner i samma fil, som i `"$ref": "#/$defs/user"`. Om verktyget inte hittar något exempel som följer schemat kan du prova ett enklare schema. Generatorn kan gå bet på att hitta ett värde även för ett giltigt schema.
