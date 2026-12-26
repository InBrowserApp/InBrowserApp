## Generera Swift-strukturer från JSON

Klistra in ett JSON-objekt eller en array, eller öppna en UTF-8-fil. Ange rottypens namn och kopiera koden till Xcode eller ladda ner `.swift`-filen. Generatorn körs i webbläsaren. Den inkluderar JSON-nycklar i koden, så granska dem innan du delar den.

För `{"user_id":42,"active":true}` innehåller den genererade strukturen `let userId: Int64` och `let active: Bool`. En `CodingKeys`-enum kopplar `userId` till `"user_id"`. Använd standardstrategin för avkodning av nycklar så att kopplingarna gäller de ursprungliga nycklarna.

## Avkoda ett API-svar

Med standardnamnet och din JSON i ett Foundation-`Data`-värde som heter `data` avkodar du det i en funktion som kan kasta fel.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

För `[{"id":1,"name":"Ada"},{"id":2}]` är `Response` ett typalias för en array. Den andra posten saknar namn, så elementets struktur använder `let name: String?`. Både en saknad nyckel och ett uttryckligt `null` avkodas till `nil`. När modellen kodas igen kan dessa nycklar utelämnas.

## Granska de härledda typerna

Ett exempel kan inte bevisa att ett fält alltid finns. Datum förblir strängar. Heltal med tecken på 64 bitar använder `Int64`. Decimaltal kan avrundas vid avkodning som `Double`. Kontrollera belopp och stora identifierare mot API-kontraktet. Tomma arrayer, blandade värden och fält med enbart null kan använda den medföljande typen `JSONValue`. Mycket stora tal kan överskrida avkodarens gränser.

Använd [JSON-schemageneratorn](../json-schema-generator/) för att beskriva svaret separat eller [generera Kotlin-dataklasser](../json-to-kotlin/) för en Android-klient.
