## Jak utworzyć różę wiatrów z danych z arkusza?

Wklej po jednym pomiarze w wierszu. Najpierw podaj kierunek, potem prędkość. Wiersz `270;4` oznacza wiatr z zachodu o prędkości 4 w wybranej jednostce. Zarówno 0°, jak i 360° oznacza północ. Jeśli dane podają kierunek, w którym wieje wiatr, dodaj 180°. Gdy wynik wynosi co najmniej 360°, odejmij 360°.

Wybierz jednostkę z danych i podaj w niej progi. Zmiana opisu jednostki nie przelicza liczb. Jeśli procenty mają odzwierciedlać udział w czasie, użyj pomiarów w równych odstępach. Każdy wiersz ma tę samą wagę, więc okresy częstszych pomiarów mają większy wpływ na wynik.

## Jak odczytać kierunki i klasy prędkości?

Każde ramię wskazuje kierunek, z którego wiał wiatr. Długość ramienia pokazuje, jak często wiatr wiał z danego sektora. Kolorowe odcinki odpowiadają klasom prędkości. Najniższe prędkości są najbliżej środka. Odstępy między okręgami pomagają odczytać wartości procentowe.

Przy ośmiu sektorach północ obejmuje zakres od 337,5° do 360° oraz od 0° do 22,5° z wyłączeniem 22,5°. Dokładnie 22,5° należy już do sektora północno-wschodniego. Przy szesnastu sektorach każdy ma szerokość 22,5°, a pierwsza granica od północy zgodnie z ruchem wskazówek zegara wypada przy 11,25°.

## Jak cisze wpływają na wartości procentowe?

W przykładzie prędkość poniżej 1 m/s oznacza ciszę. Pierwsza klasa zaczyna się od 1 m/s, druga od 3 m/s, a trzecia od 6 m/s. Te przykładowe progi można zmienić. Pomiar równy progowi trafia do klasy, która zaczyna się od tego progu. Jeśli próg ciszy wynosi zero, tylko zerowa prędkość oznacza ciszę. Ciszom bez kierunku odpowiada zapis `;0`.

Przy ośmiu sektorach 5 z 20 pomiarów wskazuje wiatr z zachodu, więc zachodnie ramię sięga 25%. Dwa pomiary ciszy stanowią 10%. Wszystkie ramiona razem odpowiadają za pozostałe 90%. Pobierz CSV, aby sprawdzić liczbę pomiarów w każdej klasie prędkości i częstość każdego kierunku.
