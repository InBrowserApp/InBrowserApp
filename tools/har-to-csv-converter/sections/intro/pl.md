## Otwórz plik HAR w Excelu lub Arkuszach Google

Otwórz panel Sieć w narzędziach deweloperskich przeglądarki. Odśwież stronę lub powtórz czynność, którą chcesz zmierzyć, a następnie wyeksportuj zapis jako plik HAR. Jeśli dostępna jest opcja oczyszczonego eksportu, użyj jej. Upuść plik tutaj, sprawdź podgląd i pobierz CSV w kodowaniu UTF-8. Podczas importowania do arkusza wybierz przecinek jako separator.

HAR (HTTP Archive) przechowuje żądania sieciowe jako zagnieżdżony JSON. Każdy element `log.entries` staje się jednym wierszem CSV w pierwotnej kolejności. Powtarzające się żądania i przekierowania pozostają osobne. Limity wynoszą 20 MiB i 20000 żądań.

## Znajdź wolne lub duże żądania

Posortuj `duration_ms` malejąco, aby znaleźć najwolniejsze żądania. Aby porównać ruch, zsumuj dostępne wartości `transfer_bytes` dla każdej wartości `host`. Na przykład jeśli żądanie trwało 850 ms, a `wait_ms` wynosiło 700, większość czasu upłynęła w oczekiwaniu na początek odpowiedzi.

- **Czas**. Kolumny faz używają milisekund. Czas TLS w `ssl_ms` jest zawarty w `connect_ms`. Dodanie obu wartości liczy go dwukrotnie. Żądania mogą się nakładać, więc suma ich czasów może zawyżyć czas ładowania strony.
- **Rozmiar**. `body_bytes` oznacza zarejestrowany rozmiar treści odpowiedzi, a `content_bytes` jej rozmiar po dekodowaniu. `transfer_bytes` jest dostępne, jeśli przeglądarka zapisała `_transferSize`. Brakujące pomiary i ujemne wartości zastępcze są puste. Zero pozostaje zerem.
- **Status**. Status 0 oznacza brak zarejestrowanego statusu odpowiedzi HTTP. Użyj narzędzia [Analizator ruchu sieciowego HAR](../har-analyzer/), aby przeanalizować żądanie na wykresie kaskadowym.

## Czego nie zawiera CSV

Eksport pomija nagłówki, pliki cookie, treść żądań i odpowiedzi, dane logowania w adresach URL, parametry zapytania i fragmenty adresów. Host i ścieżka są wypełniane tylko dla prawidłowych adresów HTTP i HTTPS. Ścieżki mogą nadal zawierać nazwy lub identyfikatory kont. Sprawdź CSV przed udostępnieniem. Apostrof na początku chroni tekst, który arkusz mógłby zinterpretować jako formułę.

Aby udostępnić zapis w formacie HAR, użyj narzędzia [Usuwanie danych wrażliwych z HAR](../har-sanitizer/). Aby porównać dwa ładowania strony, użyj narzędzia [Porównaj pliki HAR](../har-compare/).
