## Konwersja parametrów URL na JSON

Wklej ciąg zapytania, treść formularza zakodowaną jako `application/x-www-form-urlencoded` lub pełny adres HTTP albo HTTPS. Wynik aktualizuje się podczas pisania. Konwertowane jest tylko zapytanie; adres strony i fragment po `#` są pomijane. Konwersja odbywa się w przeglądarce, bez otwierania adresu ani wysyłania danych.

Na przykład `?q=C%2B%2B+guide&tag=web&tag=api&page=02` staje się `{"q":"C++ guide","tag":["web","api"],"page":"02"}`. Przydaje się to przy odtwarzaniu żądania API lub sprawdzaniu filtra przyjmującego wiele wartości.

- Znak plus oznacza spację. Użyj `%2B` dla dosłownego plusa, `%26` dla znaku ampersand wewnątrz wartości i `%23` dla znaku kratki. Wartości są dekodowane raz w UTF-8.
- Klucz bez wartości, taki jak `flag` lub `flag=`, daje pusty ciąg znaków. Liczby i wartości logiczne pozostają tekstem, więc identyfikatory takie jak `007` zachowują początkowe zera.
- Powtarzające się klucze tworzą tablice w kolejności występowania wartości. Nawiasy i kropki są częścią klucza. Na przykład `item[]=a&item[]=b` daje `{"item[]":["a","b"]}`.

## Konwersja JSON z powrotem na ciąg zapytania

Użyj opcji „Zmień kierunek”, aby przenieść wynik do pola wejściowego, lub zmień kierunek przed wklejeniem JSON. Wpisz płaski obiekt, np. `{"active":true,"id":[7,8]}`. Wynik to `active=true&id=7&id=8` bez początkowego znaku zapytania. Użyj [kreatora URL](../url-parser-builder/), aby połączyć go z adresem strony.

Tablice stają się powtarzającymi się parametrami. Zagnieżdżone obiekty, wartości null i puste tablice nie mają jednej standardowej reprezentacji w formularzu. Przed konwersją wybierz format oczekiwany przez API. Jeśli ciąg JSON ma być umieszczony w jednym parametrze, użyj [kodera składników URL](../url-component-encoder-decoder/).

## Co zmienia się po konwersji w obie strony?

Pojedyncza wartość staje się ciągiem znaków, nawet jeśli początkowo była liczbą lub jednoelementową tablicą. Wartości o tym samym kluczu są grupowane, a spacje zapisywane jako `+`. Zapis i kolejność parametrów mogą się zmienić. Zachowaj oryginalny URL, jeśli usługa wymaga dokładnej zgodności, na przykład dla podpisanego linku do pobrania.
