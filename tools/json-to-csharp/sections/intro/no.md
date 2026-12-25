## Generer C#-klasser fra et JSON-svar

Lim inn et JSON-objekt eller en array, eller åpne en UTF-8 JSON-fil. Velg navn på rotklassen og kopier koden eller last ned `Models.cs`. Genereringen skjer i nettleseren. Egenskapsnavn vises i kildekoden, så kontroller dem før deling.

For eksempel gir `{"user_id":42,"isActive":true}` en `long`-egenskap kalt `UserId` og en `bool`-egenskap kalt `IsActive`. Attributtene `JsonPropertyName` beholder de opprinnelige JSON-nøklene selv om C#-navn må endres.

## Les data med System.Text.Json

Legg den genererte filen til i et .NET 8-prosjekt. Med standard klassenavn og en streng kalt `json` deserialiserer du slik:

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

En array på toppnivå genererer en samlingsklasse. For `[{"id":1,"name":"Ada"},{"id":2}]` sjekker generatoren begge postene og gjør `Name` nullable fordi den andre utelater feltet. En manglende egenskap og eksplisitt null kan begge bli null i C#.

## Kontroller utledede typer

Strenger forblir strenger, inkludert datoer og identifikatorer med innledende nuller. Vanlige heltall bruker `long` og vanlige desimaltall `decimal`. Tomme arrayer, felt med bare null, uforenlige verdier og tall utenfor støttet presisjon kan gi `JsonElement`. Kontroller disse feltene mot API-dokumentasjonen.

Et eksempel kan ikke fastslå alle påkrevde felt eller fremtidige verdier. Test flere svar før du stoler på modellen. Bruk [JSON Schema-generatoren](../json-schema-generator/) for en separat beskrivelse eller [JSON til TypeScript](../json-to-typescript-zod/) for en nettklient.
