## Kiedy stosować test Friedmana

Użyj testu Friedmana, gdy te same osoby oceniają co najmniej trzy projekty lub gdy te same obiekty są mierzone w kilku warunkach. Wynik może być oceną porządkową lub pomiarem liczbowym. Wiersze muszą być od siebie niezależne. Przy hipotezie zerowej etykiety warunków można zamieniać w obrębie każdego wiersza.

Wklej prostokątny zakres z arkusza. Zachowaj tę samą kolejność warunków dla każdego badanego. Usuń nagłówki i kolumny identyfikatorów, użyj lokalnego separatora dziesiętnego i sprawdź brakujące pomiary w źródle. Zero jest pomiarem. Kalkulator działa lokalnie i wymaga kompletnych wierszy.

## Przykład z równymi ocenami

Wczytaj przykład, aby porównać trzy projekty ocenione przez 12 osób. Pierwsza osoba przyznała oceny 2, 4 i 4. Najniższa ocena otrzymuje rangę 1. Równe oceny dzielą rangi 2 i 3, więc każda otrzymuje 2,5. Po osobnym rangowaniu każdego wiersza średnie rangi wynoszą 1,125, 2,083 i 2,792.

Statystyka z korektą na rangi wiązane wynosi Q ≈ 17,522 przy 2 stopniach swobody. Przybliżona wartość p to 0,000157, a W Kendalla wynosi około 0,730. Trzeci projekt ma tendencję do otrzymywania wyższych ocen. Sam test ogólny nie wskazuje, które pary się różnią.

## Interpretacja wyników

- Q mierzy odchylenie sum rang od równych wartości. Przybliżona wartość p pochodzi z górnego ogona rozkładu chi-kwadrat o liczbie stopni swobody o jeden mniejszej niż liczba warunków.
- W Kendalla dzieli Q przez iloczyn liczby wierszy i stopni swobody. Wynosi od 0 przy równych sumach rang do 1 przy pełnej zgodności kolejności. Jeśli w każdym wierszu wszystkie wartości są równe, nie ma kolejności do zbadania.
- Przy małej liczbie wierszy lub warunków albo wielu remisach sprawdź przybliżenie testem permutacyjnym, który przestawia etykiety w wierszach. Ostrzeżenie opiera się na [wskazówkach SciPy dotyczących wielkości próby](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html).

Dla dwóch warunków sparowanych rozważ [test rangowanych znaków Wilcoxona](../wilcoxon-signed-rank-test-calculator/). Przy wielu porównaniach post hoc zastosuj korektę na wielokrotne testowanie, np. metodę Holma. Dla grup niezależnych użyj [testu Kruskala–Wallisa](../kruskal-wallis-test-calculator/).
