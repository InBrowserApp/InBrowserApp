## Jak utworzyć wszystkie kombinacje?

Wklej każdą kolumnę do osobnej listy. Przycisk **Dodaj listę** pozwala użyć do sześciu list. Spacje na początku i końcu wierszy, puste wiersze i powtórzenia na jednej liście są pomijane. Wielkość liter ma znaczenie.

Dwa kolory koszuli (`BK`, `WH`) i trzy rozmiary (`S`, `M`, `L`) dają sześć wierszy z łącznikiem: `BK-S`, `BK-M`, `BK-L`, `WH-S`, `WH-M`, `WH-L`. Słowa kluczowe oddziel spacją, a jeśli chcesz skleić kody, zostaw puste pole separatora.

## Ile wierszy powstanie?

Każdy wiersz zawiera po jednym elemencie z każdej listy. Pomnóż liczby elementów na listach. Po dodaniu dwóch rodzajów tkanin otrzymasz **2 × 3 × 2 = 12** wariantów. Najszybciej zmienia się ostatnia lista. To iloczyn kartezjański, czyli złączenie krzyżowe. Liczbę wyborów z jednego zbioru obliczysz w [kalkulatorze wariacji i kombinacji](../permutation-combination-calculator/).

## Kopiowanie tekstu i pobieranie kolumn

Podgląd obejmuje pierwsze 100 wierszy. W granicach limitów możesz skopiować cały tekst lub pobrać wszystkie wiersze w CSV. Każda lista ma kolumnę z nagłówkiem. Wiersze pozostają osobne, nawet gdy połączony tekst jest identyczny. Nagłówki zmienisz w [edytorze CSV](../csv-editor/). Aby ograniczyć ryzyko uruchomienia formuł, eksport dodaje apostrof przed wartościami zaczynającymi się od `=`, `+`, `-`, `@`. Dane są przetwarzane w przeglądarce.

Podgląd skraca długie elementy wielokropkiem. Zabezpieczenie CSV działa też po średniku lub tabulatorze (`A;=B` → `A;'=B`). Skopiuj tekst, aby zachować pełne elementy bez dodatkowych apostrofów.
