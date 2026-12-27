## Jak odczytać wykres Blanda–Altmana?

Zmierz tę samą wielkość dwiema metodami w tych samych jednostkach. Wklej po jednej niezależnej parze w wierszu, zaczynając od metody A. Oś pozioma przedstawia średnią każdej pary, a pionowa różnicę z uwzględnieniem znaku. Dodatnia różnica `A − B` oznacza, że metoda A daje wyższy wynik.

Pierwsza para w przykładzie to 21 i 20. Jej punkt odpowiada średniej 20,5 i różnicy 1. Po zmianie kolejności na `B − A` różnica wynosi −1, a średnia się nie zmienia. W pliku CSV zachowane są numery wierszy z danych wejściowych, dzięki czemu można odnaleźć pomiary odpowiadające danemu punktowi.

## Jak oblicza się granice zgodności 95%?

Obciążenie systematyczne to średnia różnic. Oblicz odchylenie standardowe różnic w próbie, stosując w mianowniku `n − 1`. Aby uzyskać dolną granicę, odejmij od średniej różnic 1,96 odchylenia standardowego. Aby uzyskać górną granicę, dodaj tę samą wartość.

Dla 10 przykładowych par obciążenie wynosi 1, a odchylenie standardowe 2. Granice zgodności to −2,92 i 4,92. W ostatniej parze różnica wynosi 6, czyli przekracza górną granicę. Przed wykluczeniem pary sprawdź pierwotne odczyty i sposób wykonania pomiarów.

## Czy obie metody można stosować zamiennie?

Nawet silnie skorelowane wyniki mogą się różnić o stałą wartość. Przed obejrzeniem wykresu ustal, jakie różnice są dopuszczalne w danym zastosowaniu. Porównaj tę tolerancję z obiema granicami. Małe obciążenie może maskować duże różnice w poszczególnych parach.

Granice zgodności wyznaczają szacowany zakres około 95% pojedynczych różnic, jeśli ich rozkład jest zbliżony do normalnego, a średnia i rozrzut są stabilne w całym zakresie pomiarów. Przedział ufności dla obciążenia opisuje inną wielkość. Przy małych próbach oszacowania mogą być nieprecyzyjne. Wyraźny trend lub wachlarzowaty układ punktów wymaga dokładniejszej analizy. Przy powtarzanych pomiarach tego samego obiektu trzeba uwzględnić ich zależność.
