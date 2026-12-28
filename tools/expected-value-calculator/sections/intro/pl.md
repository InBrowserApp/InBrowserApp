## Jak obliczyć wartość oczekiwaną rozkładu prawdopodobieństwa?

W każdym wierszu wpisz jeden możliwy wynik i jego prawdopodobieństwo. Możesz wkleić dwie kolumny z arkusza kalkulacyjnego bez nagłówków i separatorów tysięcy. Stratę oznacz znakiem minus. Prawdopodobieństwo `1/4` możesz też zapisać jako `0,25` lub `25%`. Przy zapisie procentowym pamiętaj o znaku procentu.

Wartość oczekiwana **E(X) = Σ x · P(x)** to średnia w długiej serii prób. Pomnóż każdy wynik przez jego prawdopodobieństwo i dodaj otrzymane iloczyny. W pojedynczej próbie uzyskujesz jeden wynik, więc średnia nie musi być żadnym z możliwych wyników.

## Przykład z jednym brakującym prawdopodobieństwem

Na małym stoisku w dzień o małym ruchu strata wynosi 20, w zwykły dzień zysk wynosi 10, a w ruchliwy dzień 60. Wpisz poniższe trzy wiersze. Znakiem `?` oznacz prawdopodobieństwo ruchliwego dnia.

```text
-20 25%
10 1/2
60 ?
```

Znane prawdopodobieństwa sumują się do 0,75. Brakujące prawdopodobieństwo wynosi **0,25**, więc wkłady w średnią to −5, 5 i 15. Oczekiwany dzienny zysk wynosi **15**, choć w żadnym dniu stoisko nie przynosi dokładnie 15 zysku.

## Co mówią wariancja i odchylenie standardowe?

Wariancja to średnia kwadratów odchyleń od E(X) ważona prawdopodobieństwami. W tym przykładzie **Var(X) = 825**. Pierwiastek kwadratowy z wariancji to odchylenie standardowe, które wynosi około **28,72** w tych samych jednostkach co zysk. Dwa warianty o identycznej wartości oczekiwanej mogą mieć bardzo różny rozrzut wyników.

Przed zaokrągleniem wyświetlanych wyników kalkulator sprawdza sumę na dokładnych ułamkach. Dla trzech jednakowo prawdopodobnych wyników wpisz trzy razy `1/3`. Trzy wartości `0,333` dają w sumie tylko 0,999. Jeśli masz wagi względne lub liczebności, użyj [kalkulatora średniej ważonej](../weighted-average-calculator/). Do obliczania prawdopodobieństw dla rozkładu normalnego, dwumianowego lub Poissona służy [kalkulator rozkładów prawdopodobieństwa](../probability-distribution-calculator/).
