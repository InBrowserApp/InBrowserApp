## Jak przeliczyć poziome i pionowe FOV?

Pole widzenia (FOV) określa, jak dużą część świata gry widać na ekranie. Kąt poziomy obejmuje obraz od lewej do prawej krawędzi, a pionowy od górnej do dolnej. Wybierz kąt podany w grze, wpisz jego wartość w stopniach i ustaw proporcje okna gry. Drugiego kąta użyj w grze, która mierzy pole widzenia wzdłuż innej osi.

Przy proporcjach 16:9 kąt 90° w poziomie odpowiada około 58,72° w pionie. Przy rozdzielczości 3440 × 1440 te same 90° dają około 45,43° w pionie. Podaj rzeczywistą szerokość i wysokość, bo oznaczenie 21:9 jest tylko przybliżeniem.

## Ustawienia płaskiego monitora do simracingu

Wybierz opcję monitora i podaj przekątną widocznego obszaru w calach. W zwykłej pozycji za kierownicą zmierz odległość od oczu do środka ekranu. Monitor 27 cali o proporcjach 16:9 z odległości 60 cm zajmuje około 52,96° w poziomie i 31,30° w pionie. Im bliżej siedzisz, tym większe są oba kąty. Wymiary sprawdzisz za pomocą narzędzia [Kalkulator wymiarów ekranu i PPI](../screen-size-ppi-calculator/).

Wyniki dotyczą jednego płaskiego ekranu ustawionego na wprost. Zakrzywione ekrany, boczne monitory pod kątem i gry ze stałymi proporcjami odniesienia lub suwakiem bez stopni wymagają osobnych ustawień. FOV zmienia widoczny fragment gry. Do ustawienia myszy służy [Kalkulator eDPI](../edpi-calculator/).

## Jak obliczane są kąty?

Przy rzucie perspektywicznym i kwadratowych pikselach stosunek tangensów połówek kątów jest równy stosunkowi szerokości do wysokości. Dla kąta poziomego H i pionowego V zachodzi `tan(H / 2) = tan(V / 2) × width / height`. Aby obliczyć H, podziel połowę szerokości ekranu przez odległość od oczu i pomnóż arcus tangens wyniku przez dwa. Dla V użyj wysokości zamiast szerokości.
