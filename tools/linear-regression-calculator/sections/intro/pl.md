## Dopasowanie prostej do par danych

Wklej dwie kolumny z arkusza kalkulacyjnego do pola **Dane X i Y**, najpierw X, potem Y. Umieść jedną parę w każdym wierszu. Oddziel wartości tabulatorem, spacją lub średnikiem. Pomiń nagłówki kolumn. X jest zmienną objaśniającą, a Y zmienną objaśnianą.

W przykładzie użyto par `(1, 3)`, `(2, 5)`, `(3, 7)` i `(4, 8)`. Metoda najmniejszych kwadratów daje prostą `ŷ = 1,7x + 1,5`. Współczynnik kierunkowy `1,7` oznacza, że przy wzroście X o jednostkę dopasowana wartość Y rośnie o 1,7 jednostki. Wyraz wolny `1,5` to dopasowana wartość Y dla `X = 0`.

## Interpretacja prostej regresji i wykresu punktowego

Klasyczna metoda najmniejszych kwadratów wybiera prostą, która minimalizuje sumę kwadratów odchyleń w pionie, czyli reszt. Reszta to obserwowana wartość Y pomniejszona o wartość wyznaczoną przez prostą. Wykres punktowy pokazuje obserwacje i prostą regresji w zakresie zaobserwowanych wartości X. Porównaj punkty z prostą, aby ocenić, jak blisko niej się znajdują.

Współczynnik determinacji R² określa, jaką część zaobserwowanej zmienności Y wyjaśnia prosta regresji z wyrazem wolnym. W przykładzie R² wynosi około `0,98`. Gdy wszystkie wartości Y są równe, prosta regresji jest pozioma, a R² jest nieokreślony. Gdy wszystkie wartości X są równe, nie ma jednej prostej regresji o tej postaci.

## Przewidywanie wartości Y

Wpisz **wartość X**, aby obliczyć odpowiadającą jej wartość na prostej regresji. Dla `X = 4` przykład daje przewidywaną wartość Y równą `8,3`. Obserwowana wartość to `8`, więc reszta wynosi `−0,3`. Przewidywanie poza zakresem zaobserwowanych wartości X to ekstrapolacja. Taki wynik może być mniej wiarygodny.
