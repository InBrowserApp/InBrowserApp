## Jak długo ładuje się kondensator?

Wpisz rezystancję i pojemność, a następnie wybierz ładowanie lub rozładowanie. Ustaw czas, aby sprawdzić napięcie kondensatora w danej chwili. Wpisz napięcie docelowe, aby znaleźć czas do przekroczenia progu. Te dwa odczyty są niezależne.

Stała czasowa RC to `τ = R × C`. Omy i farady dają sekundy. Dla **10 kΩ i 100 µF** stała wynosi **1 s**. Podwojenie dowolnej z tych wartości podwaja czas osiągnięcia tej samej części zmiany napięcia.

- **Ładowanie** od zera do stałego napięcia zasilania opisuje `V(t) = Vs × (1 − exp(−t/τ))`. Przy 5 V kondensator osiąga około 3,161 V po 1 s i przekracza 3,3 V po około 1,079 s.
- **Rozładowanie** przez rezystor opisuje `V(t) = V₀ × exp(−t/τ)`. Począwszy od 5 V, po 1 s pozostaje około 1,839 V. W obu kierunkach połowa zmiany trwa w tym przykładzie około 0,693 s.

## Dlaczego pięć stałych czasowych?

Po jednej stałej czasowej zachodzi około 63,2% zmiany napięcia, a po pięciu około 99,33%. Idealna krzywa zbliża się asymptotycznie do napięcia końcowego, więc wybierz cel ściśle między zerem a pełnym napięciem.

Dla opóźnienia RC użyj progu przełączania wejścia z karty katalogowej. Model zakłada stałą rezystancję i pojemność bez upływu ani dodatkowego obciążenia. Tolerancje i obciążenie mogą zmienić opóźnienie. Dla częstotliwości granicznej i fazy zobacz [wykres Bodego RC i RLC](../rc-rlc-bode-plot/).
