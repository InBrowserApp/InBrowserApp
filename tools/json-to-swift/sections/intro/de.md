## Swift-Structs aus JSON erzeugen

Füge ein JSON-Objekt oder Array ein oder öffne eine UTF-8-Datei. Lege den Namen des Wurzeltyps fest und kopiere den Code nach Xcode oder lade die `.swift`-Datei herunter. Der Generator läuft im Browser. Er übernimmt JSON-Schlüssel in den Code; prüfe sie daher vor dem Teilen.

Für `{"user_id":42,"active":true}` enthält das erzeugte Struct `let userId: Int64` und `let active: Bool`. Ein `CodingKeys`-Enum ordnet `userId` dem Schlüssel `"user_id"` zu. Verwende die standardmäßige Schlüssel-Dekodierungsstrategie, damit diese Zuordnungen für die ursprünglichen Schlüssel gelten.

## Eine API-Antwort dekodieren

Dekodiere mit dem Standardnamen und deinem JSON in einem Foundation-`Data`-Wert namens `data` innerhalb einer Funktion, die Fehler ausgeben kann.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

Bei `[{"id":1,"name":"Ada"},{"id":2}]` ist `Response` ein Typalias für ein Array. Der zweite Datensatz hat keinen Namen, daher verwendet das Element-Struct `let name: String?`. Sowohl ein fehlender Schlüssel als auch ein explizites `null` werden zu `nil` dekodiert. Beim erneuten Kodieren des Modells können diese Schlüssel entfallen.

## Die abgeleiteten Typen prüfen

Ein Beispiel kann nicht beweisen, dass ein Feld immer vorhanden ist. Datumswerte bleiben Strings. Vorzeichenbehaftete 64-Bit-Ganzzahlen verwenden `Int64`. Dezimalzahlen können beim Dekodieren als `Double` gerundet werden. Prüfe Geldbeträge und große Kennungen anhand des API-Vertrags. Leere Arrays, gemischte Werte und Felder mit ausschließlich Nullwerten können den enthaltenen Typ `JSONValue` verwenden. Sehr große Zahlen können die Grenzen des Dekoders überschreiten.

Beschreibe die Antwort separat mit dem [JSON-Schema-Generator](../json-schema-generator/) oder [erzeuge Kotlin-Datenklassen](../json-to-kotlin/) für einen Android-Client.
