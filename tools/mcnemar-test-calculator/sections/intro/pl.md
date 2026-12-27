## Kiedy stosować test McNemara

Test służy do porównania dwóch wyników tak/nie dla każdej osoby lub obiektu, na przykład odpowiedzi na to samo pytanie przed warsztatem i po nim. Pary powinny być od siebie niezależne; uwzględniaj tylko kompletne pary. Osobne sumy dla obu terminów nie pokazują, ile osób zmieniło odpowiedź.

Można też porównać dwa klasyfikatory na tym samym zbiorze testowym. Pierwszy model przypisz do wierszy, a drugi do kolumn. Poprawne przewidywanie licz jako tak, a błąd jako nie. Osobna [macierz pomyłek](../confusion-matrix-calculator/) dla każdego modelu nie pokazuje, czy pomyliły się w tych samych przypadkach.

## Jak wprowadzić tabelę par

Wklej te dwa wiersze do dowolnego pola lub wczytaj przykład. Pierwszy wiersz zawiera osoby, które odpowiedziały tak przed, a pierwsza kolumna osoby, które odpowiedziały tak po.

```text
18  2
12  18
```

Spośród 50 osób 18 odpowiedziało tak w obu terminach, a 18 nie w obu. Dwie zmieniły odpowiedź z tak na nie, a 12 z nie na tak. Odsetek odpowiedzi tak wzrósł z 40% do 60%, czyli o 20 punktów procentowych.

## Jak obliczana jest dokładna wartość p

Niech `b` oznacza liczbę zmian z tak na nie, a `c` z nie na tak. Przy hipotezie zerowej o równych proporcjach brzegowych oba kierunki są jednakowo prawdopodobne wśród par ze zmianą. Dla `X ~ Binomial(b + c, 0.5)` dwustronna wartość p wynosi `min(1, 2 × P(X ≤ min(b, c)))`.

Tutaj zmieniło się 14 par, a mniejsza liczba to 2, co daje `p ≈ 0.01294`. To dowód przeciw równości proporcji, ale nie dowodzi, że warsztat spowodował zmianę. Gdy nikt nie zmieni odpowiedzi, kalkulator pokazuje odsetki i pozostawia wartość p pustą.

Test dokładny działa także przy niewielu parach niezgodnych. Programy stosujące przybliżenie chi-kwadrat, z poprawką na ciągłość lub bez niej, mogą podać inny wynik. Dla dwóch niezależnych grup z wynikami binarnymi użyj [dokładnego testu Fishera](../fishers-exact-test-calculator/). Dla sparowanych pomiarów liczbowych rozważ [test t dla prób zależnych](../paired-t-test-calculator/).
