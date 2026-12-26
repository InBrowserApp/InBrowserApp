## Od wygiętego wspornika do płaskiego wykroju

Kalkulator służy do obliczenia jednego gięcia o stałym promieniu wewnętrznym. Podaj grubość blachy i końcowy promień wewnętrzny w tej samej jednostce. Kąt gięcia oznacza obrót blachy względem położenia płaskiego. Jeśli na rysunku podano kąt wewnętrzny, odejmij go od 180°.

Aby obliczyć długość rozwinięcia, przedłuż obie powierzchnie zewnętrzne do ich wyimaginowanego punktu przecięcia. Zmierz A i B od tego narożnika do obu końców. Jeśli znasz już długości prostych odcinków do punktów styczności, dodaj do nich bezpośrednio naddatek na gięcie.

## Naddatek i skrócenie przy gięciu

Oś obojętna to warstwa, która zachowuje swoją długość podczas gięcia. Współczynnik K to odległość tej warstwy od powierzchni wewnętrznej podzielona przez grubość blachy. Dla grubości T, promienia wewnętrznego R i kąta gięcia θ w radianach długość łuku tej warstwy to **naddatek na gięcie**.

- Naddatek na gięcie `BA = θ × (R + K × T)`
- Odsunięcie zewnętrzne na każdym ramieniu `S = (R + T) × tan(θ / 2)`
- Skrócenie przy gięciu `BD = 2 × S − BA`
- Długość rozwinięcia `L = A + B − BD`

Dla gięcia 90° blachy o grubości 2 mm, promieniu wewnętrznym 3 mm i K = 0,4 naddatek wynosi 5,969 mm, a każde odsunięcie 5 mm. Od sumy ramion zewnętrznych 50 mm i 30 mm odejmij raz skrócenie 4,031 mm. Długość wykroju wynosi 75,969 mm.

## Wybór współczynnika K

Początkowa wartość 0,4 jest przykładowa. Materiał, oprzyrządowanie i metoda formowania wpływają na wynik. Przed wycięciem serii skorzystaj z warsztatowej tabeli gięcia lub sprawdź próbkę. Ramię krótsze niż odsunięcie nie może sięgać punktu styczności. Użyte narzędzia mogą wymagać dłuższego kołnierza.

Model nie obejmuje zawinięć krawędzi ani wielu gięć. Znając długość wykroju, oszacuj [masę metalu](../metal-weight-calculator/) lub zaplanuj powtarzalne cięcia za pomocą [optymalizatora rozkroju liniowego](../linear-cut-list-optimizer/).
