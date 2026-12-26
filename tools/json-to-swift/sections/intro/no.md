## Generer Swift-strukturer fra JSON

Lim inn et JSON-objekt eller en array, eller åpne en UTF-8-fil. Angi navnet på rottypen og kopier koden til Xcode eller last ned `.swift`-filen. Generatoren kjører i nettleseren. Den inkluderer JSON-nøkler i koden, så kontroller dem før du deler.

For `{"user_id":42,"active":true}` inneholder den genererte strukturen `let userId: Int64` og `let active: Bool`. En `CodingKeys`-enum knytter `userId` til `"user_id"`. Bruk standardstrategien for dekoding av nøkler slik at disse tilordningene gjelder de opprinnelige nøklene.

## Dekod et API-svar

Med standardnavnet og JSON i en Foundation-`Data`-verdi kalt `data`, dekoder du det i en funksjon som kan kaste feil.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

For `[{"id":1,"name":"Ada"},{"id":2}]` er `Response` et typealias for en array. Den andre posten mangler navn, så elementstrukturen bruker `let name: String?`. Både en manglende nøkkel og en eksplisitt `null` dekodes til `nil`. Ved ny koding av modellen kan disse nøklene utelates.

## Kontroller de utledede typene

Et eksempel kan ikke bevise at et felt alltid finnes. Datoer forblir strenger. Fortegnede 64-bits heltall bruker `Int64`. Desimaltall kan avrundes ved dekoding som `Double`. Kontroller pengebeløp og store identifikatorer mot API-kontrakten. Tomme arrayer, blandede verdier og felt med bare null kan bruke den inkluderte typen `JSONValue`. Svært store tall kan overskride dekoderens grenser.

Bruk [JSON-skjemageneratoren](../json-schema-generator/) til å beskrive svaret separat, eller [generer Kotlin-dataklasser](../json-to-kotlin/) for en Android-klient.
