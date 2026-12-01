## Obliczanie odchylenia standardowego i percentyli

Wklej listę obserwacji do pola **Zbiór danych**. Jeśli kopiujesz kolumnę z arkusza kalkulacyjnego, wklej po jednej wartości w wierszu, aby zachować separatory tysięcy. Wartości bez separatorów tysięcy oddziel spacjami lub średnikami. Przy wartościach ujemnych zachowaj znak minus. Wybierz **Próba** lub **Populacja**, a następnie wpisz percentyl od 0 do 100.

Wpisz na przykład pięć wartości `2`, `4`, `6`, `8` i `10`. Zarówno średnia, jak i mediana wynoszą `6`. Wariancja próby wynosi `10`, a odchylenie standardowe około `3,1623`. Po wybraniu opcji **Populacja** wariancja wynosi `8`, a odchylenie standardowe około `2,8284`. W obu przypadkach 90. percentyl wynosi `9,2`.

## Odchylenie standardowe próby i populacji

Odchylenie standardowe mierzy rozproszenie wokół średniej w tej samej jednostce co dane wejściowe. Wariancja to kwadrat odchylenia standardowego. Aby obliczyć wariancję populacji, podziel sumę kwadratów odchyleń przez liczbę wartości `n`. Aby oszacować wariancję populacji na podstawie próby, podziel tę sumę przez `n − 1`. Odchylenie standardowe to pierwiastek kwadratowy z wariancji. Odchylenie standardowe populacji z jedną obserwacją wynosi zero. Do obliczenia odchylenia standardowego próby potrzeba co najmniej dwóch obserwacji.

## Jak obliczany jest percentyl?

Kalkulator sortuje wartości i wyznacza pozycję `(n − 1) × p/100`, przy czym pierwsza pozycja ma numer 0, a `p` to wybrany percentyl. Jeśli pozycja wypada między dwiema wartościami, kalkulator używa interpolacji liniowej. W przykładzie 90. percentyl przypada na pozycję `3,6`, czyli w 60% odległości od `8` do `10`. Wynik to `9,2`. Minimum, mediana i maksimum to odpowiednio 0., 50. i 100. percentyl. Inne metody obliczania percentyli mogą dać inne wyniki, zwłaszcza dla małych zbiorów danych.
