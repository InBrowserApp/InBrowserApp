## Jak połączyć pliki tekstowe w kolejności

Wybierz co najmniej dwa pliki lub upuść je razem. W razie potrzeby dodaj kolejne i przesuwaj pojedyncze pliki w górę lub w dół. Sortuj według nazwy, aby umieścić `part2.txt` przed `part10.txt`. Sprawdź podgląd i pobierz jeden plik UTF-8. Oryginały pozostaną bez zmian.

## Który separator wybrać?

- **Nowy wiersz** rozpoczyna następny plik w nowym wierszu. Jeśli poprzedni tekst już kończy się podziałem wiersza, dodatkowy nie jest dodawany. To dobre rozwiązanie dla dzienników i list.
- **Pusty wiersz** pozostawia co najmniej jeden pusty wiersz między sekcjami. Użyj go do notatek lub rozdziałów Markdown.
- **Bez separatora** łączy tekst bezpośrednio. Na przykład pliki zawierające `sun` i `rise` utworzą `sunrise`.

Włącz nagłówki z nazwami plików, aby rozpoznać źródło każdej sekcji. Istniejące podziały wierszy zostają zachowane. Nowe używają LF. Po włączeniu nagłówków każdy zaczyna się w osobnym wierszu nawet bez separatora.

## Kodowanie tekstu i limity plików

Dodaj do 100 plików o łącznym rozmiarze 20 MiB. Użyj UTF-8 lub UTF-16 ze znacznikiem kolejności bajtów (BOM). Narzędzie usuwa początkowy BOM z każdego pliku i zapisuje UTF-8 bez BOM. Dla starszych kodowań użyj najpierw [konwertera kodowania tekstu](/pl/tools/text-encoding-converter/).

Narzędzie łączy zwykły tekst. Aby zachować jeden nagłówek przy dołączaniu tabel, użyj [łączenia plików CSV](/pl/tools/merge-csv-files/). Do ponownego połączenia numerowanych części binarnych użyj [dzielenia i łączenia plików](/pl/tools/file-splitter-joiner/).
