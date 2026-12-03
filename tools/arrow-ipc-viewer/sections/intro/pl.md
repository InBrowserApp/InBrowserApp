## Otwórz plik Arrow lub Feather

Wybierz **Otwórz plik danych** lub upuść plik `.arrow` albo `.feather` w obszarze podglądu. Obsługiwane są pliki i strumienie Apache Arrow IPC. Feather v2 używa tego samego formatu plików Arrow IPC. Przeglądarka odczytuje dane nieskompresowane oraz skompresowane przy użyciu LZ4 i Zstandard. Jeśli masz plik Feather v1, zapisz go jako Feather v2 w programie, w którym został utworzony.

## Przeglądaj wiersze i schemat

W zakładce **Dane** używaj przycisków nawigacji po stronach, aby przeglądać rekordy. Wybierz komórkę, aby zobaczyć jej pełną wartość, w tym długi tekst, listy i zagnieżdżone rekordy. Brakujące wartości są wyświetlane w tabeli jako `null`. W zakładce **Schemat** sprawdzisz typ danych każdej kolumny, zagnieżdżone pola oznaczone wcięciami oraz to, czy pole może zawierać wartości null.

## Sprawdzaj liczby i znaczniki czasu lokalnie

Przeglądarka zachowuje wszystkie cyfry 64-bitowych liczb całkowitych i dziesiętnych. Znaczniki czasu ze strefą czasową są wyświetlane w UTC, a pierwotna strefa czasowa i precyzja są podane w schemacie. Plik jest dekodowany w wątku roboczym przeglądarki na Twoim urządzeniu. Maksymalny rozmiar pliku zależy od pamięci dostępnej dla przeglądarki.
