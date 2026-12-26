## Swift-structs genereren uit JSON

Plak een JSON-object of array, of open een UTF-8-bestand. Stel de naam van het hoofdtype in en kopieer de code naar Xcode of download het `.swift`-bestand. De generator werkt in je browser. JSON-sleutels komen in de code terecht, dus controleer ze voordat je die deelt.

Voor `{"user_id":42,"active":true}` bevat de gegenereerde struct `let userId: Int64` en `let active: Bool`. Een `CodingKeys`-enum koppelt `userId` aan `"user_id"`. Gebruik de standaardstrategie voor het decoderen van sleutels zodat deze koppelingen op de oorspronkelijke sleutels worden toegepast.

## Een API-antwoord decoderen

Decodeer met de standaardnaam en je JSON in een Foundation-`Data`-waarde met de naam `data` in een functie die fouten kan doorgeven.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

Voor `[{"id":1,"name":"Ada"},{"id":2}]` is `Response` een typealias voor een array. Het tweede record heeft geen naam, dus gebruikt de elementstruct `let name: String?`. Zowel een ontbrekende sleutel als een expliciete `null` wordt gedecodeerd als `nil`. Bij opnieuw coderen van het model kunnen die sleutels worden weggelaten.

## De afgeleide typen controleren

Een voorbeeld kan niet bewijzen dat een veld altijd aanwezig is. Datums blijven strings. Voor 64-bits gehele getallen met teken wordt `Int64` gebruikt. Decimale getallen kunnen bij het decoderen als `Double` worden afgerond. Controleer geldbedragen en grote identificaties aan de hand van het API-contract. Lege arrays, gemengde waarden en velden met alleen null kunnen het meegeleverde type `JSONValue` gebruiken. Zeer grote getallen kunnen de limieten van de decoder overschrijden.

Gebruik de [JSON-schema-generator](../json-schema-generator/) om het antwoord apart te beschrijven of [genereer Kotlin-dataklassen](../json-to-kotlin/) voor een Android-client.
