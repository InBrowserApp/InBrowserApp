## Generera en Go-struct från JSON

Klistra in ett JSON-objekt eller en array, eller öppna en lokal fil. Välj ett exporterat typnamn som `User`. Kopiera deklarationen till ditt paket eller ladda ner en komplett Go-källfil och anpassa paketnamnet. Bearbetningen sker i webbläsaren.

Till exempel genererar `{"user_id":42,"active":true}` dessa fält. Taggarna behåller de ursprungliga JSON-nycklarna när Go läser data.

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## Hur hanteras arrayer och saknade fält?

Generatorn granskar alla arrayelement och kombinerar objektfält. Nästlade objekt använder inbäddade structar. Ett fält som saknas eller ibland är null får en pekare när typen är känd. Saknade fält får även `omitempty`. Vid avkodning till en ny struct kan både saknade värden och null bli nil.

Tal använder `json.Number` för att bevara stora ID:n exakt. Importera `encoding/json` och anropa `Int64()` eller `Float64()` vid behov och kontrollera felet. Strängar, inklusive datum, förblir strängar.

## Vad bör jag granska?

Tomma arrayer, blandade typer och exempel med bara null lämnar vissa typer okända, så koden använder `any` (Go 1.18 eller senare). Objekt med nycklar som inte kan representeras som taggar, till exempel nycklar med kommatecken, använder `map[string]any`. För tal inom `any`, använd `Decoder.UseNumber()` för att undvika avrundning.

Granska de härledda typerna mot ditt API-kontrakt. Ett exempel kan inte garantera vilka fält som krävs. Använd [JSON Schema-generatorn](/sv/tools/json-schema-generator/) för att utforska ett schema.
