## Een Go-struct uit JSON genereren

Plak een JSON-object of array of open een lokaal bestand. Kies een geëxporteerde typenaam zoals `User`. Kopieer de declaratie naar je package of download een volledig Go-bronbestand en pas de packagenaam aan. De verwerking gebeurt in je browser.

Zo genereert `{"user_id":42,"active":true}` deze velden. De tags behouden de oorspronkelijke JSON-sleutels wanneer Go de gegevens leest.

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## Hoe worden arrays en ontbrekende velden behandeld?

De generator onderzoekt alle array-elementen en combineert objectvelden. Geneste objecten gebruiken inline structs. Een ontbrekend of soms null veld krijgt een pointer als het type bekend is. Ontbrekende velden krijgen ook `omitempty`. Bij decoderen naar een nieuwe struct kunnen ontbrekende en nullwaarden beide nil worden.

Getallen gebruiken `json.Number` om grote ID’s precies te houden. Importeer `encoding/json` en roep zo nodig `Int64()` of `Float64()` aan; controleer de fout. Strings, inclusief datums, blijven strings.

## Wat moet ik controleren?

Lege arrays, gemengde typen en voorbeelden met alleen null laten sommige typen onbekend, dus gebruikt de code `any` (Go 1.18 of later). Objecten met sleutels die niet als tags kunnen worden weergegeven, zoals sleutels met komma’s, gebruiken `map[string]any`. Gebruik voor getallen binnen `any` `Decoder.UseNumber()` om afronding te voorkomen.

Controleer de afgeleide typen tegen je API-contract. Een voorbeeld garandeert niet welke velden verplicht zijn. Gebruik de [JSON Schema-generator](/nl/tools/json-schema-generator/) om een schema te onderzoeken.
