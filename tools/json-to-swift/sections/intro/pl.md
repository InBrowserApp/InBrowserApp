## Generowanie struktur Swift z JSON

Wklej obiekt lub tablicę JSON albo otwórz plik UTF-8. Ustaw nazwę typu głównego i skopiuj kod do Xcode lub pobierz plik `.swift`. Generator działa w przeglądarce. Kod zawiera klucze JSON, więc sprawdź je przed udostępnieniem.

Dla `{"user_id":42,"active":true}` wygenerowana struktura zawiera `let userId: Int64` i `let active: Bool`. Typ wyliczeniowy `CodingKeys` mapuje `userId` na `"user_id"`. Użyj domyślnej strategii dekodowania kluczy, aby zastosować te mapowania do oryginalnych kluczy.

## Dekodowanie odpowiedzi API

Przy domyślnej nazwie i danych JSON w wartości Foundation typu `Data` o nazwie `data` zdekoduj je w funkcji, która może zgłaszać błędy.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

Dla `[{"id":1,"name":"Ada"},{"id":2}]` typ `Response` jest aliasem tablicy. Drugi rekord nie ma nazwy, więc struktura elementu używa `let name: String?`. Zarówno brakujący klucz, jak i jawna wartość `null` są dekodowane jako `nil`. Ponowne zakodowanie modelu może pominąć te klucze.

## Sprawdzenie wywnioskowanych typów

Przykład nie dowodzi, że pole występuje zawsze. Daty pozostają ciągami znaków. 64-bitowe liczby całkowite ze znakiem używają `Int64`. Liczby dziesiętne mogą zostać zaokrąglone podczas dekodowania jako `Double`. Kwoty i duże identyfikatory sprawdź z kontraktem API. Puste tablice, mieszane wartości i pola zawierające wyłącznie null mogą używać dołączonego typu `JSONValue`. Bardzo duże liczby mogą przekroczyć limity dekodera.

Użyj [generatora JSON Schema](../json-schema-generator/), aby osobno opisać odpowiedź, lub [wygeneruj klasy danych Kotlin](../json-to-kotlin/) dla klienta Android.
