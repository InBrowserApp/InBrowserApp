## Generowanie klas C# z odpowiedzi JSON

Wklej obiekt lub tablicę JSON albo otwórz plik JSON UTF-8. Wybierz nazwę klasy głównej, skopiuj kod lub pobierz `Models.cs`. Generowanie odbywa się w przeglądarce. Nazwy właściwości pojawiają się w kodzie źródłowym, więc sprawdź je przed udostępnieniem.

Na przykład `{"user_id":42,"isActive":true}` tworzy właściwość `long` o nazwie `UserId` i właściwość `bool` o nazwie `IsActive`. Atrybuty `JsonPropertyName` zachowują oryginalne klucze JSON nawet wtedy, gdy nazwy C# muszą się zmienić.

## Odczyt danych przez System.Text.Json

Dodaj wygenerowany plik do projektu .NET 8. Przy domyślnej nazwie klasy i ciągu o nazwie `json` deserializuj tak:

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

Tablica najwyższego poziomu tworzy klasę kolekcji. Dla `[{"id":1,"name":"Ada"},{"id":2}]` generator sprawdza oba rekordy i dopuszcza null w `Name`, ponieważ drugi go pomija. Brakująca właściwość i jawne null mogą w C# stać się null.

## Sprawdź wywnioskowane typy

Ciągi pozostają ciągami, w tym daty i identyfikatory z zerami na początku. Zwykłe liczby całkowite używają `long`, a typowe liczby ułamkowe `decimal`. Puste tablice, pola tylko z null, niezgodne wartości i liczby poza obsługiwaną precyzją mogą dać `JsonElement`. Sprawdź te pola z dokumentacją API.

Przykład nie ustala wszystkich wymaganych pól ani przyszłych wartości. Przetestuj więcej odpowiedzi, zanim polegasz na modelu. Użyj [generatora JSON Schema](../json-schema-generator/) do osobnego opisu lub [JSON na TypeScript](../json-to-typescript-zod/) dla klienta WWW.
