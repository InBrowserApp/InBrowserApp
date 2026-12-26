## Zaokrąglanie kolumny liczb

Wklej jedną liczbę w wierszu i wybierz liczbę miejsc po przecinku. Zero miejsc daje liczby całkowite. Przy dwóch miejscach `7,5` staje się `7,50`. Skopiuj wyniki do arkusza w tej samej kolejności. Puste wiersze pozostają na miejscu.

## Zaokrąglanie do wielokrotności

Wybierz krok `10`, aby zaokrąglać do dziesiątek, lub `0,05` dla cen co pięć groszy. Według domyślnej reguły `2,975` leży dokładnie między `2,95` a `3,00` i zaokrągla się do `3,00`. Kalkulator porównuje wartości dziesiętne dokładnie, więc przybliżenia zmiennoprzecinkowe nie zmieniają wyboru przy połowie kroku.

## Co dzieje się przy połowie kroku lub poniżej zera?

Przy dwóch miejscach zaokrąglanie połówek od zera daje `1,01` dla `1,005` oraz `-1,01` dla `-1,005`. Zaokrąglanie połówek do parzystej wybiera parzystą wielokrotność kroku i daje tutaj `1,00` oraz `-1,00`.

Zaokrąglając `-2,7` do liczby całkowitej, w górę otrzymujemy `-2`, a w dół `-3`. Zaokrąglanie w kierunku zera odrzuca część ułamkową dla obu znaków.

Dla pomiarów, których precyzja zależy od pierwszej niezerowej cyfry, użyj [kalkulatora cyfr znaczących](../significant-figures-calculator/). Potęgi dziesięciu przelicz na zwykłe liczby dziesiętne za pomocą [konwertera notacji naukowej](../scientific-notation-converter/).
