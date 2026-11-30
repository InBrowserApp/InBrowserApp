## Czym są JSONL i NDJSON?

JSON Lines (JSONL) i JSON rozdzielany znakami nowego wiersza (NDJSON) przechowują jedną pełną wartość JSON w każdym wierszu. Aplikacje zwykle zapisują jeden obiekt dla każdego wpisu w dzienniku, zdarzenia lub eksportowanego wiersza. Poprawne są też tablice, ciągi znaków, liczby, wartości logiczne i `null`. Każdy wiersz stanowi całość, więc programy mogą odczytywać i dopisywać rekordy na bieżąco. Format jest popularny w dziennikach strukturalnych, strumieniach zdarzeń, eksportach baz danych i zbiorach danych do uczenia maszynowego.

## Jak otworzyć i przeszukać plik JSONL

Otwórz lub upuść lokalny plik `.jsonl`, `.ndjson`, `.log` lub plik tekstowy albo wklej zawartość w polu źródłowym. Przeglądarka sprawdza każdy wiersz, gdy tylko dane są dostępne. Wybierz rekord, aby zobaczyć sformatowany JSON, lub skopiuj oryginalny tekst. Wyszukiwanie obejmuje nazwy i wartości pól w postaci zapisanej w źródle, bez rozróżniania wielkości liter. Numery wierszy odpowiadają oryginalnemu plikowi także podczas wyszukiwania i zmiany stron.

Pliki i wklejony tekst są przetwarzane lokalnie w przeglądarce.

## Jak znaleźć i poprawić niepoprawne wiersze NDJSON

Wybierz **Tylko błędy**, aby zobaczyć wszystkie wiersze z błędami. Rozwiń dany wiersz, aby odczytać komunikat parsera i oryginalny tekst. Numer wiersza pozwala odnaleźć go w edytorze. W trakcie poprawiania błędów możesz nadal przeglądać poprawne rekordy.

Częste przyczyny to niekompletne rekordy, klucze bez cudzysłowów, zbędne przecinki na końcu oraz rekordy podzielone na kilka wierszy. Używaj tekstu UTF-8 z jedną wartością na wiersz. Obsługiwane są zakończenia wierszy LF i Windows CRLF. Puste wiersze są zgłaszane jako błędy, a końcowy znak nowego wiersza jest dozwolony. Walidator sprawdza składnię JSON w każdym wierszu. Rekordy mogą mieć różne pola, a narzędzie nie sprawdza ich zgodności z JSON Schema.

## Kiedy użyć Formattera JSON

Użyj narzędzia [Formatter JSON](../json-formatter/) do pojedynczego dokumentu JSON, na przykład odpowiedzi API z wcięciami lub tablicy zawierającej kilka obiektów. Użyj tej przeglądarki, gdy każdy wiersz pliku to osobny rekord, bez przecinków między wierszami i bez otaczającej je tablicy.
