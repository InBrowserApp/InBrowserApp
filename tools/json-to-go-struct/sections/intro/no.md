## Generer en Go-struct fra JSON

Lim inn et JSON-objekt eller en array, eller åpne en lokal fil. Velg et eksportert typenavn som `User`. Kopier deklarasjonen til pakken din eller last ned en komplett Go-kildefil og tilpass pakkenavnet. Behandlingen skjer i nettleseren.

For eksempel genererer `{"user_id":42,"active":true}` disse feltene. Taggene beholder de opprinnelige JSON-nøklene når Go leser dataene.

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## Hvordan håndteres arrayer og manglende felt?

Generatoren undersøker alle arrayelementer og kombinerer objektfelter. Nestede objekter bruker innebygde structer. Et felt som mangler eller noen ganger er null, får en peker når typen er kjent. Manglende felt får også `omitempty`. Ved dekoding til en ny struct kan både manglende verdier og null bli nil.

Tall bruker `json.Number` for å bevare store ID-er nøyaktig. Importer `encoding/json` og kall `Int64()` eller `Float64()` etter behov, og sjekk feilen. Strenger, inkludert datoer, forblir strenger.

## Hva bør jeg kontrollere?

Tomme arrayer, blandede typer og eksempler med bare null gjør noen typer ukjente, så koden bruker `any` (Go 1.18 eller nyere). Objekter med nøkler som ikke kan representeres som tagger, for eksempel nøkler med komma, bruker `map[string]any`. For tall i `any`, bruk `Decoder.UseNumber()` for å unngå avrunding.

Kontroller de utledede typene mot API-kontrakten. Et eksempel kan ikke garantere hvilke felt som er påkrevd. Bruk [JSON Schema-generatoren](/no/tools/json-schema-generator/) for å utforske et skjema.
