## Generera C#-klasser från ett JSON-svar

Klistra in ett JSON-objekt eller en array, eller öppna en UTF-8 JSON-fil. Välj rotklassens namn och kopiera koden eller ladda ner `Models.cs`. Genereringen sker i webbläsaren. Egenskapsnamn syns i källkoden, så granska dem före delning.

Exempelvis ger `{"user_id":42,"isActive":true}` en `long`-egenskap med namnet `UserId` och en `bool`-egenskap med namnet `IsActive`. Attributen `JsonPropertyName` behåller de ursprungliga JSON-nycklarna även när C#-namn behöver ändras.

## Läs data med System.Text.Json

Lägg till den genererade filen i ett .NET 8-projekt. Med standardklassnamnet och en sträng med namnet `json` deserialiserar du så här:

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

En array på toppnivå genererar en samlingsklass. För `[{"id":1,"name":"Ada"},{"id":2}]` kontrollerar generatorn båda posterna och gör `Name` nullable eftersom den andra saknar det. En saknad egenskap och explicit null kan båda bli null i C#.

## Granska härledda typer

Strängar förblir strängar, inklusive datum och identifierare med inledande nollor. Vanliga heltal använder `long` och vanliga decimaltal `decimal`. Tomma arrayer, fält med bara null, oförenliga värden och tal utanför precisionen som stöds kan ge `JsonElement`. Kontrollera dessa fält mot API-dokumentationen.

Ett exempel kan inte fastställa alla obligatoriska fält eller framtida värden. Testa fler svar innan du förlitar dig på modellen. Använd [JSON Schema-generatorn](../json-schema-generator/) för en separat beskrivning eller [JSON till TypeScript](../json-to-typescript-zod/) för en webbklient.
