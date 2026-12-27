## Kiedy stosować test U Manna–Whitneya

Test U Manna–Whitneya, zwany też testem sumy rang Wilcoxona, porównuje dwie niezależne próby na podstawie kolejności obserwacji. Można na przykład porównać oceny zadowolenia dwóch grup klientów. Wprowadź każdą odpowiedź raz, także powtarzające się oceny. W obu grupach użyj tej samej skali.

Hipoteza zerowa zakłada, że obie grupy pochodzą z tego samego rozkładu. Test wykrywa tendencję do wyższych wartości w jednej grupie. Interpretacja różnicy jako przesunięcia median wymaga podobnych kształtów i rozproszenia rozkładów. Duża wartość p nie dowodzi równoważności grup.

## Interpretacja U i wielkości efektu

Wypróbuj A = `5 7 8 9 10` i B = `1 2 3 4 6`. Spośród 25 par złożonych z obserwacji z obu grup w 24 wartość A jest wyższa. Kalkulator podaje **U(A) = 24**, **U(B) = 1**, dwustronną wartość p około **0,01587** i korelację rangowo-dwuseryjną **0,92**.

Każdy remis daje po pół punktu obu grupom. Niektóre tabele podają tylko mniejszą wartość U. Tutaj znak `2 × U(A) / (nA × nB) − 1` wskazuje kierunek efektu. Wartość dodatnia wskazuje na wyższe wyniki w A. Hipotezę jednostronną wybierz przed analizą wyników.

## Jak obliczane są wartości p

Dla maksymalnie 40 obserwacji łącznie kalkulator łączy rangi, przypisuje średnie rangi wartościom równym i zlicza wszystkie możliwe przydziały do grup o pierwotnych liczebnościach. Dwustronna wartość p to podwojone mniejsze prawdopodobieństwo ogona wraz z obserwowaną wartością, ograniczone do 1. Inne programy mogą inaczej traktować remisy.

Dla większych prób stosuje przybliżenie normalne z poprawką na remisy i poprawką ciągłości 0,5. Zachowaj ostrożność, gdy jedna grupa jest mała lub wiele obserwacji ma tę samą rangę. Jeśli wszystkie obserwacje są równe, rangi nie wykazują zmienności.

Do porównania niezależnych średnich użyj [testu t dla dwóch prób](../two-sample-t-test-calculator/). Dla powtarzanych pomiarów tych samych osób rozważ [test t dla prób zależnych](../paired-t-test-calculator/), gdy różnice są w przybliżeniu normalne, lub test rangowanych znaków Wilcoxona dla symetrycznych różnic.
