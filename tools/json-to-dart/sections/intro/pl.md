## Generowanie modeli Dart dla Fluttera

Wklej odpowiedź API lub otwórz plik JSON w kodowaniu UTF-8. Ustaw nazwę typu głównego i skopiuj kod do projektu albo pobierz plik `.dart`. Generator działa lokalnie i zachowuje oryginalne klucze JSON w kodzie. Sprawdź klucze przed udostępnieniem kodu.

Dla `{"user_id":42,"active":true}` klasa ma pola finalne `int userId` i `bool active`. Fabryka `fromJson` odczytuje `user_id`, a `toJson` zapisuje ten sam klucz. Zagnieżdżone obiekty otrzymują własne klasy.

## Dekodowanie i kodowanie odpowiedzi

Wygenerowany kod Dart 3 używa `dart:convert`. Można go używać bez instalowania pakietów i etapu kompilacji. Przy domyślnej nazwie i ciągu JSON w `text` wywołaj w aplikacji:

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

Dla `[{"id":1,"name":"Ada"},{"id":2}]` typ `Response` jest aliasem `List<ResponseItem>`. Drugi element nie ma nazwy, więc `name` przyjmuje typ `String?`. Brakujące pole może zostać zapisane jako `null`.

## Sprawdzanie wywnioskowanych typów

Przykład nie określa wszystkich możliwych odpowiedzi API. Ciągi znaków pozostają ciągami, także w przypadku dat. Puste listy i niezgodne wartości mogą prowadzić do typu `Object?`. Sprawdź duże identyfikatory i kwoty dziesiętne, ponieważ dekodowanie JSON może powodować utratę precyzji, szczególnie w przeglądarce. Rozważ przesyłanie identyfikatorów jako ciągów.

Sprawdź więcej przykładów w [formaterze JSON](../json-formatter/) lub opisz oczekiwaną strukturę w [generatorze JSON Schema](../json-schema-generator/).
