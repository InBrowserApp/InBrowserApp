## Który tryb układu 555 wybrać?

Wybierz tryb **astabilny** dla powtarzającego się sygnału, np. migającej diody LED lub generatora tonu, a **monostabilny** dla jednego impulsu po wyzwoleniu. Wpisz rezystancje i pojemność kondensatora czasowego oraz wybierz jednostki. Wykres pokazuje idealny sygnał na wyprowadzeniu 3. Wypełnienie to procent okresu, przez który wyjście jest w stanie wysokim.

## Częstotliwość i wypełnienie w trybie astabilnym

W klasycznym oscylatorze NE555 RA łączy dodatnie zasilanie z wyprowadzeniem rozładowania 7. RB łączy wyprowadzenie 7 z połączonymi wyprowadzeniami 2 i 6. Kondensator łączy ten węzeł z masą. Ładuje się przez oba rezystory od jednej trzeciej do dwóch trzecich napięcia zasilania i rozładowuje przez RB.

Przy rezystancji w omach i pojemności w faradach czasy są w sekundach. Czas stanu wysokiego wynosi `ln(2) × (RA + RB) × C`, a niskiego `ln(2) × RB × C`. Ich suma to okres, a jego odwrotność to częstotliwość. Czas stanu wysokiego podzielony przez okres daje współczynnik wypełnienia.

Dla **10 kΩ, 47 kΩ i 10 µF** stan wysoki trwa około 395.1 ms, a niski 325.8 ms. Częstotliwość wynosi **1.387 Hz**, a wypełnienie **54.81%**. Przy dodatnich rezystancjach wypełnienie zawsze przekracza 50%, ponieważ ładowanie trwa dłużej niż rozładowanie.

## Szerokość impulsu w trybie monostabilnym

W trybie pojedynczego impulsu rezystor łączy zasilanie z wyprowadzeniami 6 i 7, a kondensator łączy ten węzeł z masą. Krótki stan niski na wyprowadzeniu 2 rozpoczyna odliczanie. Kondensator ładuje się od zera do dwóch trzecich napięcia zasilania. Impuls trwa `ln(3) × R × C`, często zaokrąglane do `1.1 × R × C`. Dla 10 kΩ i 10 µF jest to około **109.86 ms**.

Obliczenia zakładają idealne progi i standardowy układ bez diod sterujących. Tolerancje elementów, upływność kondensatora i opóźnienia przełączania wpływają na rzeczywisty czas. Sprawdź kartę katalogową układu. Użyj [kalkulatora stałej czasowej RC](../rc-time-constant-calculator/), aby zbadać napięcie kondensatora, lub [kalkulatora rezystora LED](../led-resistor-calculator/), aby dobrać rezystor ograniczający prąd.
