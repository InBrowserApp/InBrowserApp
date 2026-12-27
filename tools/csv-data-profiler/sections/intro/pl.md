## Sprawdź CSV przed importem

Wklej komórki z arkusza lub otwórz plik CSV albo TSV w kodowaniu UTF-8. Potwierdź separator i wyłącz nagłówek, jeśli pierwszy wiersz zawiera dane. Profil obejmuje wszystkie zaakceptowane wiersze danych: do 256 KiB, 100 kolumn i 50 000 komórek wraz z nagłówkami. Puste linie są pomijane. Wiersz z separatorami, ale bez wartości, jest zliczany.

## Różne wartości a wartości występujące raz

Załóżmy, że kolumna zawiera `A7`, `B8`, `A7` i pustą komórkę. Pustych komórek jest **1 z 4 (25%)**. Są **2 różne wartości**, ponieważ A7 liczy się w tej sumie tylko raz. Tylko **1 wartość występuje raz**: B8. Rozwiń kolumnę, aby zobaczyć pięć najczęstszych niepustych wartości; przy tej samej liczbie wystąpień decyduje kolejność pierwszego pojawienia się.

Wartości są porównywane jako dokładny tekst. `01` różni się od `1`, podobnie jak wielkie i małe litery. Spacje są zachowywane, więc komórka zawierająca tylko spacje nie jest pusta. Dosłowne `NULL` i `N/A` też są liczone jako tekst.

## Czy ta kolumna może być kluczem?

Przed [łączeniem plików CSV](/pl/tools/join-csv-files/) sprawdź, czy liczba różnych wartości jest równa liczbie wierszy danych. Jeśli tak, każdy wiersz ma w tej kolumnie inną, niepustą wartość. Powtarzające się identyfikatory mogą być poprawne w historii zamówień. Sprawdź je w [edytorze CSV](/pl/tools/csv-editor/) przed [usunięciem duplikatów](/pl/tools/csv-duplicate-remover/).

Skopiuj lub pobierz podsumowanie, aby udostępnić liczby bez przykładowych wartości. Raport zawiera nazwy kolumn, więc przed udostępnieniem sprawdź, czy nie zawierają danych wrażliwych.
