## Kiedy używać testu Wilcoxona dla par obserwacji

Porównaj dwa pomiary tych samych osób lub obiektów, na przykład wyniki przed szkoleniem i po nim. Wklej dwie kolumny bez nagłówków, umieszczając każdą parę w jednym wierszu. Sortowanie tylko jednej kolumny niszczy parowanie. Dla osobnych grup użyj [testu U Manna–Whitneya](../mann-whitney-u-test-calculator/), nazywanego też testem sumy rang Wilcoxona.

Test wykorzystuje znaki i względne wielkości zmian. Zakłada niezależność par oraz symetryczny rozkład różnic. W hipotezie zerowej rozkład ten jest wyśrodkowany na zerze. Aby oszacować **średnią zmianę** i jej przedział ufności, rozważ [test t dla prób zależnych](../paired-t-test-calculator/).

## Jak odczytać sumy rang

W przykładzie odjęcie pierwszego wyniku od drugiego daje 4, 2, −1, 5, 3, 1, 2 i 0. Odrzuć zero i uszereguj siedem wartości bezwzględnych różnic rosnąco. Dwie zmiany o wartości bezwzględnej 1 zajmują rangi 1 i 2, więc każda otrzymuje rangę 1,5.

Zmiana ujemna wnosi 1,5 do W−. Suma rang dodatnich wynosi W+ = 26,5. Mniejsza suma to W = 1,5, a dokładna dwustronna wartość p wynosi 0,046875. Zamiana kolumn miejscami zamienia W+ z W−, ale nie zmienia W ani wartości p.

## Dlaczego wartości p mogą się różnić między kalkulatorami

Dla maksymalnie 50 niezerowych różnic kalkulator zlicza wszystkie jednakowo prawdopodobne przypisania znaków przy hipotezie zerowej, zachowując rangi wiązane. W przykładzie 6 ze 128 przypisań daje mniejszą sumę rang równą co najwyżej 1,5. Przy bardzo małej liczbie par nawet zmiany w jednym kierunku mogą dać dużą wartość p.

Dla większych prób kalkulator stosuje przybliżenie normalne z wariancją skorygowaną o wiązania i poprawką ciągłości 0,5 w kierunku średniej. Inne programy mogą uwzględniać zera przy rangowaniu lub pomijać poprawkę. Mała wartość p stanowi dowód przeciw hipotezie zerowej. Nie mierzy wielkości ani praktycznego znaczenia zmiany.
