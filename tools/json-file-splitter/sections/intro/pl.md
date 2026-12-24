## Podziel plik JSON na mniejsze pliki

Wybierz **Liczba rekordów** dla importu wsadowego lub **Rozmiar pliku** dla limitów przesyłania. Wybierz plik, ustaw limit i pobierz ZIP. Rozpakuj go i zaimportuj ponumerowane części po kolei. Przetwarzanie odbywa się w przeglądarce. Każda część jest poprawna samodzielnie.

Plik JSON musi zawierać tablicę na najwyższym poziomie. Przy dwóch rekordach na plik `[1, 2, 3]` zmienia się w `[1,2]` i `[3]`. Dla 2 500 rekordów i limitu 1 000 trzy pliki zawierają **1 000**, **1 000** i **500** rekordów. Zagnieżdżone tablice i obiekty pozostają w rekordzie nadrzędnym. Duże identyfikatory, takie jak `9007199254740993`, zachowują wszystkie cyfry.

## Tablice JSON i JSON Lines

Dla tablicy użyj rozszerzenia `.json`. W `.jsonl` lub `.ndjson` umieść jedną pełną wartość JSON w każdym wierszu. Puste wiersze są pomijane. Każdy plik wyjściowy zachowuje format wejściowy. Aby najpierw zmienić format, użyj [konwertera JSON i JSONL](/pl/tools/json-jsonl-converter/).

## Jak działa limit rozmiaru

Jeden KB to 1 000 bajtów, a jeden MB to 1 000 000 bajtów. Limit obejmuje nawiasy i przecinki tablicy albo znak końca wiersza po każdym rekordzie JSON Lines. Dotyczy każdego rozpakowanego pliku. Znak może zajmować kilka bajtów UTF-8. Jeśli pojedynczy rekord się nie mieści, zwiększ limit.

Użyj pliku UTF-8 do **100 MiB**. Jeden ZIP może zawierać do **2 000 plików**. Aby uzyskać więcej części, zwiększ liczbę rekordów lub rozmiar na plik. Aby ponownie połączyć tablice, użyj [łączenia plików JSON](/pl/tools/merge-json-files/) w ramach jego limitów liczby i rozmiaru plików.
