## Generowanie struktury Go z JSON

Wklej obiekt lub tablicę JSON albo otwórz plik lokalny. Wybierz eksportowaną nazwę typu, np. `User`. Skopiuj deklarację do pakietu lub pobierz kompletny plik źródłowy Go i dostosuj nazwę pakietu. Przetwarzanie odbywa się w przeglądarce.

Na przykład `{"user_id":42,"active":true}` generuje te pola. Znaczniki zachowują oryginalne klucze JSON podczas odczytu danych przez Go.

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## Jak obsługiwane są tablice i brakujące pola?

Generator analizuje wszystkie elementy tablicy i łączy pola obiektów. Zagnieżdżone obiekty używają struktur wbudowanych. Pole brakujące lub czasem równe null otrzymuje wskaźnik, gdy typ jest znany. Brakujące pola otrzymują też `omitempty`. Podczas dekodowania do nowej struktury zarówno brakujące wartości, jak i null mogą stać się nil.

Liczby używają `json.Number`, aby zachować dokładność dużych identyfikatorów. Zaimportuj `encoding/json` i wywołaj `Int64()` lub `Float64()` w razie potrzeby, sprawdzając błąd. Ciągi znaków, w tym daty, pozostają ciągami.

## Co warto sprawdzić?

Puste tablice, mieszane typy i przykłady zawierające tylko null pozostawiają niektóre typy nieznane, więc kod używa `any` (Go 1.18 lub nowszego). Obiekty z kluczami, których nie da się przedstawić jako znaczników, np. zawierającymi przecinki, używają `map[string]any`. Dla liczb wewnątrz `any` użyj `Decoder.UseNumber()`, aby uniknąć zaokrąglania.

Porównaj wywnioskowane typy z kontraktem API. Przykład nie gwarantuje, które pola są wymagane. Użyj [generatora JSON Schema](/pl/tools/json-schema-generator/), aby zbadać schemat.
