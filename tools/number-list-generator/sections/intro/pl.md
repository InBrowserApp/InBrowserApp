## Generowanie kolejnych liczb do arkusza

Wpisz początek, koniec i krok. Pozostaw **Nowy wiersz**, aby wkleić po jednej liczbie do każdego wiersza kolumny arkusza. Wybierz **Tabulator**, aby umieścić liczby w jednym wierszu w kolejnych kolumnach. Przecinek dodaje między elementami przecinek i spację.

Aby utworzyć numery seryjne, wpisz `007` jako początek, `012` jako koniec i `2` jako krok. Dodaj prefiks `INV-` i sufiks `.txt`. Lista zawiera `INV-007.txt`, `INV-009.txt` i `INV-011.txt`. Każda nazwa jest tekstem. Pobieranie zapisuje je w jednym pliku TXT.

## Dlaczego ostatniej liczby czasem brakuje?

Koniec jest granicą. Pojawia się tylko wtedy, gdy krok dokładnie na niego trafi. Od 10 do 1 z krokiem 2 otrzymasz `10, 8, 6, 4, 2`. Krok pozostaje dodatni w obu kierunkach. Równe granice dają jeden element.

## Zachowanie zer początkowych przy wklejaniu

Zera początkowe na dowolnym końcu zakresu określają minimalną liczbę cyfr. Użyj `001` dla trzech cyfr lub `1`, aby zacząć bez dopełniania zerami. Przed wklejeniem ustaw format komórek docelowych na tekstowy, aby arkusz zachował zera.

Aby ponumerować istniejące wiersze, użyj [dodawania numerów wierszy](/pl/tools/add-line-numbers/). Do losowania wartości użyj [generatora liczb losowych](/pl/tools/random-number-generator/).
