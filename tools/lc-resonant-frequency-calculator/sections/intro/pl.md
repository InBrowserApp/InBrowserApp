## Strojenie obwodu LC

Wybierz obliczaną wielkość i wpisz dwie znane wartości. Na przykład cewka 10 µH i kondensator 100 pF rezonują przy około **5,033 MHz**. Aby dostroić tę cewkę do **5 MHz**, wybierz pojemność i wpisz 5 MHz oraz 10 µH. Idealna wartość wynosi około **101,32 pF**. Użyj [kalkulatora połączeń kondensatorów](../series-parallel-capacitor-calculator/), aby sprawdzić dostępne wartości.

## Jak działa rezonans LC?

Energia przepływa między polem magnetycznym cewki a polem elektrycznym kondensatora. Przy rezonansie [wartości bezwzględne reaktancji](../reactance-calculator/) są równe. Impedancja idealnego szeregowego obwodu LC przy rezonansie wynosi zero, a idealnego równoległego obwodu LC jest nieskończona.

- Częstotliwość rezonansowa w hercach — `f = 1 / (2π√(LC))`
- Indukcyjność w henrach — `L = 1 / ((2πf)²C)`
- Pojemność w faradach — `C = 1 / ((2πf)²L)`

Podwojenie tylko jednego elementu zmniejsza częstotliwość √2 razy. Podwojenie obu zmniejsza ją o połowę.

## Jak tolerancje elementów zmieniają częstotliwość?

Wybierz symetryczną tolerancję każdego elementu albo ustaw 0%, aby zachować stałą wartość. Dla 10 µH ±5% i 100 pF ±10% najniższa częstotliwość wynosi około **4,683 MHz**, gdy obie wartości są maksymalne. Najwyższa wynosi około **5,443 MHz**, gdy obie są minimalne.

To granice najgorszego przypadku dla modelu idealnego. Przy obliczaniu elementu zakres wykorzystuje jego niezaokrągloną wartość. Pojemność pasożytnicza, straty cewki i obciążenie mogą zmienić zmierzoną charakterystykę. Aby zbadać wpływ rezystancji i szerokość pasma, użyj [wykresu Bodego RLC](../rc-rlc-bode-plot/).
