## Jak utworzyć histogram?

Wklej serię pomiarów, wyników punktowych lub czasów. Każda liczba to jedna obserwacja, nawet jeśli ta sama wartość pojawia się wielokrotnie. Pomiń nagłówki i separatory tysięcy. Oddzielaj liczby spacjami, średnikami lub znakami nowego wiersza.

Histogram dzieli zakres od najmniejszej do największej wartości na przedziały o równej szerokości. Im wyższy słupek, tym więcej obserwacji mieści się w danym przedziale. Przerwy oznaczają puste przedziały. Na wykresie słupkowym można zmienić kolejność kategorii. Na histogramie kolejność i odległości na osi poziomej wynikają z wartości liczbowych.

## Do którego przedziału należy wartość graniczna?

Przykład zawiera 16 wyników od 50 do 100 punktów. Przy podziale na pięć przedziałów każdy ma szerokość 10 punktów. Wynik 60 należy do drugiego przedziału `[60; 70)`. Ostatni przedział `[90; 100]` obejmuje zarówno 90, jak i 100 punktów. Te dwa wyniki stanowią 2 z 16 obserwacji, czyli 12,5%.

Nawias kwadratowy oznacza, że wartość graniczna należy do przedziału, a okrągły, że leży poza nim. Generator zlicza obserwacje przed zaokrągleniem granic na potrzeby wyświetlania. Skopiuj tabelę liczebności do arkusza kalkulacyjnego lub pobierz histogram w skalowalnym formacie SVG do raportu.

## Ile przedziałów wybrać?

Opcja **Automatycznie** stosuje regułę Sturgesa. Wynik działania 1 + log₂(n) jest zaokrąglany w górę do liczby całkowitej, gdzie n oznacza liczbę obserwacji. Możesz też samodzielnie wybrać od 1 do 50 przedziałów. Zmniejsz ich liczbę, aby zobaczyć ogólny kształt rozkładu, lub zwiększ ją, aby rozróżnić poszczególne szczyty. Zbyt mało przedziałów może ukryć skupiska danych, a zbyt wiele może wyolbrzymić znaczenie przypadkowych wahań.

Jeśli rozkład ma długi ogon, wykres pudełkowy pomoże sprawdzić medianę, kwartyle i potencjalne wartości odstające.
