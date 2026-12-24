## Jak daleko poleci rzucona piłka?

Wpisz prędkość początkową, kąt wyrzutu w stopniach i wysokość początkową nad powierzchnią lądowania. Użyj 0° dla rzutu poziomego i 90° dla rzutu pionowo w górę. Z podwyższenia użyj kąta ujemnego dla rzutu w dół.

Piłka rzucona z ziemi z prędkością **20 m/s** pod kątem **45°** pozostaje w powietrzu około **2,88 s**. Pokonuje poziomo **40,77 m** i osiąga **10,19 m** nad ziemią. Przesuń suwak czasu, aby odczytać odległość i wysokość w dowolnym momencie. Wykres skaluje osie osobno, więc odczytuj kąt z danych wejściowych, nie mierząc go na wykresie.

## Równania ruchu pocisku

Dla prędkości początkowej `v` i kąta `θ` prędkość pozioma to `vx = v cos θ`, a początkowa pionowa to `vy = v sin θ`. Przy dodatnim kierunku w górę, wysokości `h` i przyspieszeniu `g = 9.81 m/s²`, położenie po `t` sekundach wynosi:

- Odległość pozioma: `x = vx t`.
- Wysokość nad ziemią: `y = h + vy t − g t² / 2`.

Lot kończy się, gdy piłka dociera do ziemi. Czas lotu to `T = (vy + √(vy² + 2gh)) / g`. Pomnóż go przez prędkość poziomą, aby uzyskać zasięg. Dla rzutu w górę maksymalna wysokość wynosi `h + vy² / (2g)`. W przeciwnym razie najwyższy jest punkt startu.

## Czy 45° zawsze daje największy zasięg?

Przy stałej prędkości 45° daje największy zasięg, gdy piłka ląduje na wysokości startu, a opór powietrza jest pomijalny. Z wyższego punktu startu najlepszy kąt jest mniejszy. Zmień wysokość i porównaj pobliskie kąty.

Model zakłada płaski grunt i pomija wiatr, opór powietrza oraz obrót. Prędkość lądowania wynika z zasady zachowania energii: `√(v² + 2gh)`. Użyj [kalkulatora energii kinetycznej](/pl/tools/kinetic-energy-calculator/), aby zobaczyć wpływ masy i prędkości na energię.
