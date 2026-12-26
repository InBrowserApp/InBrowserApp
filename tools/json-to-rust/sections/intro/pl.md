## Generowanie struktur Rust z JSON

Wklej odpowiedź API lub otwórz plik JSON w UTF-8. Wybierz nazwę typu głównego, a następnie skopiuj kod Rust lub pobierz plik `.rs`. Generator działa lokalnie. Przykładowe wartości nie trafiają do kodu, ale oryginalne klucze są uwzględniane.

Dla `{"userId":42,"active":true}` struktura ma pola `user_id: i64` i `active: bool`. Atrybut `#[serde(rename = "userId")]` zachowuje klucz JSON. Zagnieżdżone obiekty otrzymują własne struktury.

## Deserializacja odpowiedzi za pomocą Serde

W projekcie Cargo uruchom `cargo add serde --features derive` i `cargo add serde_json`. Przy domyślnej nazwie użyj `serde_json::from_str::<Response>(text)` do przetworzenia ciągu JSON. Obsłuż zwrócony `Result` w aplikacji.

Dla tablicy najwyższego poziomu `Response` jest aliasem typu dla `Vec`. W `[{"id":1,"name":"Ada"},{"id":2}]` drugi element nie ma nazwy. Pole staje się `Option<String>`. Brakujące wartości i null są deserializowane do `None`, które domyślnie serializuje się jako `null`.

## Sprawdź wywnioskowane typy

Liczby całkowite używają w miarę możliwości `i64` lub `u64`. Liczby zmiennoprzecinkowe używają `f64`, który może zaokrąglać wartości dziesiętne. Typy mieszane, puste tablice i pola występujące tylko jako null mogą wymagać `serde_json::Value`. Bardzo duże liczby mogą stracić precyzję lub przekroczyć zakres parsera. Sprawdź dodatkowe przykłady przed użyciem wygenerowanych typów. Jeśli JSON nie daje się przetworzyć, sprawdź go w [formaterze JSON](../json-formatter/).
