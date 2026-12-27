## Ile wody może przepuścić koryto?

Wybierz **Oblicz przepływ**, aby oszacować natężenie przepływu przy znanej głębokości wody. Wybierz **Oblicz głębokość**, aby oszacować głębokość normalną dla zadanego przepływu. Zmierz głębokość pionowo od dna do zwierciadła wody. Zmiana jednostek przelicza wymiary i przepływ.

- Dla kanału prostokątnego wpisz szerokość wewnętrzną i ustaw nachylenie skarp na 0.
- Dla rowu trapezowego o skarpach rozciągających się 2 m w poziomie na każdy 1 m wysokości wpisz 2. Użyj szerokości płaskiego dna bez skarp.
- Dla symetrycznego koryta w kształcie litery V ustaw szerokość dna na 0 i wpisz dodatnie nachylenie skarp.

Wpisz podłużny spadek dna w procentach. Spadek o 1 m na 1000 m wynosi 0,1%. Użyj [kalkulatora spadku](../slope-calculator/), jeśli znasz różnicę wysokości i odległość poziomą. Dobierz współczynnik Manninga n do rzeczywistego umocnienia i jego stanu. Roślinność i zanieczyszczenia zwiększają opór, więc wyższe n oznacza mniejszy przepływ przy tej samej głębokości.

## Przykład kanału prostokątnego

Przy szerokości dna 2 m, głębokości 1 m i pionowych ścianach pole przepływu wynosi 2 m². Dno i dwie zwilżone ściany dają obwód zwilżony 4 m. Swobodna powierzchnia nie jest uwzględniana. Promień hydrauliczny wynosi zatem 0,5 m. Przy spadku dna 0,1% i n równym 0,015 średnia prędkość wynosi około 1,328 m/s, a natężenie przepływu 2,656 m³/s.

## Wzór Manninga i głębokość normalna

Dla szerokości dna b, głębokości wody y i nachylenia skarp z pole wynosi `A = y(b + zy)`, a obwód zwilżony `P = b + 2y√(1 + z²)`. Promień hydrauliczny wynosi `R = A/P`. Gdy spadek S jest wyrażony jako liczba dziesiętna, równania metryczne mają postać `V = R^(2/3) × √S / n` oraz `Q = AV`. Wymiary w stopach są przeliczane na metry. Kalkulator znajduje głębokość normalną, zmieniając y aż obliczony przepływ będzie równy zadanemu.

Oszacowanie zakłada, że spadek energii jest równy spadkowi dna. Cofka, zakręty i zmiany przekroju mogą zmienić poziom wody. Przy porównywaniu głębokości z wysokością brzegów uwzględnij osobno zapas wysokości. Dla pełnej rury o znanej prędkości użyj [kalkulatora przepływu w rurze](../pipe-flow-rate-calculator/).
