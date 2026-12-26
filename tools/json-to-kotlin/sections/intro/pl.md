## Generowanie klas danych Kotlin z JSON

Wklej obiekt lub tablicę JSON albo otwórz plik UTF-8. Wybierz nazwę typu głównego, a następnie skopiuj kod Kotlin lub pobierz plik `.kt`. Generator działa w przeglądarce. Kod zawiera nazwy właściwości, więc sprawdź je przed udostępnieniem.

Dla `{"user_id":42,"active":true}` generator tworzy klasę danych z `@Serializable` oraz `val userId: Long` i `val active: Boolean`. Adnotacja `@SerialName("user_id")` zachowuje klucz JSON. Zagnieżdżone obiekty otrzymują własne klasy.

## Dekodowanie odpowiedzi API

Włącz wtyczkę kompilatora Kotlin serialization i dodaj bibliotekę `kotlinx-serialization-json`. Dla domyślnej nazwy typu i tekstu JSON w `text` użyj wyrażenia:

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

Dla tablicy na najwyższym poziomie `Response` jest aliasem typu listy. W `[{"id":1,"name":"Ada"},{"id":2}]` drugi rekord nie zawiera nazwy, więc klasa elementu używa `val name: String? = null`. Jeśli klucz występuje we wszystkich rekordach, lecz niektóre wartości to null, właściwość dopuszcza null bez wartości domyślnej.

## Sprawdzanie wywnioskowanych typów

Przykład nie dowodzi, które pola są wymagane. Ciągi pozostają ciągami, także daty. Liczby całkowite mieszczące się w 64-bitowym zakresie ze znakiem używają `Long`. Wartości dziesiętne mogą używać `Double`, który może zaokrąglać liczby. Sprawdź precyzję dla kwot pieniężnych. Puste tablice, mieszane typy i liczby poza obsługiwanym zakresem mogą wymagać `JsonElement`.

Użyj [generatora JSON Schema](../json-schema-generator/), aby osobno opisać dane, lub [wygeneruj klasy Java](../json-to-java/) dla Jacksona.
