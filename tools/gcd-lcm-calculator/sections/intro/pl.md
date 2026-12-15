## Jak obliczyć NWD i NWW kilku liczb?

Wpisz co najmniej dwie liczby całkowite lub wklej kolumnę z arkusza kalkulacyjnego. Spacje, przecinki i znaki nowego wiersza oddzielają kolejne liczby, więc tysiąc dwieście zapisz jako `1200`. Kalkulator aktualizuje oba wyniki w trakcie wpisywania. Rozwiń sekcję **Kroki obliczeń**, aby zobaczyć, jak każda kolejna liczba wpływa na wyniki.

Wpisz na przykład `12, 18, 24`. Największy wspólny dzielnik (NWD) tych liczb to **6**, a najmniejsza wspólna wielokrotność (NWW) to **72**. W materiałach anglojęzycznych skróty GCD, GCF i HCF oznaczają NWD, a LCM oznacza NWW.

## Kiedy przydaje się NWD, a kiedy NWW?

**Podział na równe grupy.** Masz 12 ołówków, 18 naklejek i 24 karty. Jeśli wykorzystasz wszystkie przedmioty, przygotujesz najwyżej 6 identycznych zestawów. W każdym znajdą się 2 ołówki, 3 naklejki i 4 karty. NWD to największa liczba, przez którą można podzielić każdą z tych trzech liczb bez reszty.

**Kolejny wspólny odjazd.** Trzy autobusy odjeżdżają jednocześnie. Pierwszy kursuje co 12 minut, drugi co 18 minut, a trzeci co 24 minuty. Następnym razem odjadą razem po 72 minutach. Dla dodatnich liczb całkowitych NWW to najmniejsza dodatnia liczba podzielna przez każdą z nich. NWW mianowników to również najmniejszy wspólny mianownik ułamków, takich jak `1/12`, `1/18` i `1/24`. [Kalkulator ułamków](/pl/tools/fraction-calculator/) dodaje po dwa ułamki naraz. Najpierw dodaj dwa pierwsze, potem do ich sumy dodaj trzeci i w razie potrzeby skróć wynik.

## Jak przebiegają obliczenia?

Algorytm Euklidesa wyznacza NWD za pomocą kolejnych dzieleń z resztą. Dla 18 i 12 otrzymujemy `18 = 1 × 12 + 6`, a następnie `12 = 2 × 6 + 0`. Ostatnia niezerowa reszta wynosi 6. Aby obliczyć NWW, dzielimy jedną z liczb przez 6 i mnożymy wynik przez drugą. Otrzymujemy `12 ÷ 6 × 18 = 36`.

Po dopisaniu kolejnej liczby kontynuujemy oba obliczenia osobno. NWD liczb 6 i 24 nadal wynosi 6. Do wyznaczenia NWW bierzemy **36** i **24**. NWD tej pary wynosi 12, więc otrzymujemy `36 ÷ 12 × 24 = 72`.

## Co się stanie po wpisaniu liczb ujemnych lub zera?

Kalkulator używa wartości bezwzględnych, więc dla `-12, 18` wyniki to 6 i 36. Jeśli choć jedna liczba jest zerem, NWW wynosi 0. NWD liczb 0 i 18 wynosi 18. Gdy wszystkie liczby są zerami, kalkulator umownie zwraca 0 dla obu wyników. Obliczenia na liczbach całkowitych zachowują dokładność nawet dla dużych wartości. Przy kopiowaniu zachowujesz wszystkie cyfry.
