## Generowanie klas Java z odpowiedzi API

Wklej obiekt lub tablicę JSON albo otwórz plik UTF-8. Ustaw nazwę klasy publicznej, a następnie skopiuj kod lub pobierz odpowiedni plik `.java`. Przetwarzanie odbywa się w przeglądarce. Kod zawiera nazwy właściwości i wywnioskowane typy, więc sprawdź nazwy przed udostępnieniem.

Na przykład `{"user_id":42,"active":true}` tworzy publiczne pola `Long userId` i `Boolean active`. Adnotacja Jackson `@JsonProperty("user_id")` mapuje pierwotny klucz na pole Java. Zagnieżdżone obiekty stają się klasami statycznymi w tym samym pliku.

## Odczyt JSON za pomocą Jackson

Dodaj Jackson Databind 2.x do projektu. Przy domyślnej nazwie klasy i ciągu znaków `json` użyj poniższego kodu w metodzie obsługującej `IOException`.

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

Tablica najwyższego poziomu generuje podklasę `ArrayList`. Dla `[{"id":1,"name":"Ada"},{"id":2}]` oba rekordy wpływają na klasę elementu. Pole `name` drugiego elementu ma wartość null. Brakujące pola i jawne wartości null mogą mieć tę samą wartość w Javie.

## Sprawdź wywnioskowane typy

Ciągi pozostają ciągami, także daty i identyfikatory z zerami na początku. Liczby całkowite używają `Long` lub `BigInteger`, a dziesiętne `BigDecimal`. Puste tablice, pola zawierające tylko null i mieszane typy mogą wymagać `JsonNode`. Porównaj je z dokumentacją API. Puste nazwy właściwości nie są obsługiwane.

Przykład nie dowodzi, które pola są wymagane. Użyj [generatora JSON Schema](../json-schema-generator/), aby osobno opisać strukturę, lub [wygeneruj typy TypeScript](../json-to-typescript-zod/) dla klienta internetowego.
