## Oszacuj czas pogłosu w pomieszczeniu

RT60 to czas, w którym poziom dźwięku spada o 60 dB po wyłączeniu źródła. Wprowadź wymiary wewnętrzne prostokątnego pomieszczenia w polach **Długość**, **Szerokość** i **Wysokość**. Możesz użyć metrów lub stóp. W polach **Podłoga**, **Sufit** i **Ściany** wpisz współczynniki pochłaniania dźwięku. Szacunki i krzywe zaniku zmieniają się przy każdej zmianie ustawień.

## Dobierz współczynniki pochłaniania

Współczynnik 0 opisuje powierzchnię idealnie odbijającą dźwięk, a 1 oznacza całkowite pochłanianie. Korzystaj z danych produktów dla tego samego pasma oktawowego, na przykład 500 Hz. Pole ścian obejmuje wszystkie cztery ściany. W przypadku kilku materiałów oblicz średnią współczynników ważoną polem ich powierzchni. W pomieszczeniu o wymiarach 6 × 4 × 2,7 m, przy współczynnikach 0,15 dla podłogi, 0,10 dla sufitu i 0,20 dla ścian, równoważna powierzchnia pochłaniająca wynosi 16,8 m². Szacowany czas pogłosu to około 0,62 s ze wzoru Sabine’a i 0,57 s ze wzoru Eyringa.

## Porównaj wyniki wzorów Sabine’a i Eyringa

Wzór Sabine’a szacuje RT60 jako `0.161 × V / A`. `V` to objętość w metrach sześciennych, a `A` to suma iloczynów pola każdej powierzchni i jej współczynnika. Wzór Eyringa ma postać `0.161 × V / [−S × ln(1 − A/S)]`, gdzie `S` oznacza łączne pole powierzchni. Wyniki są zbliżone przy niskim średnim pochłanianiu i coraz bardziej się różnią wraz z jego wzrostem. Każda krzywa zaniku pokazuje poziom względny od wyłączenia źródła do chwili, w której poziom osiąga −60 dB.

## Co opisuje model pomieszczenia

Oba wzory zakładają, że dźwięk rozchodzi się po całym pomieszczeniu, a pochłanianie jest rozłożone na jego powierzchniach. Obliczenia uwzględniają pochłanianie przez powierzchnie w jednym paśmie częstotliwości i pomijają pochłanianie przez powietrze. W rzeczywistym pomieszczeniu dźwięk może zanikać w różnym tempie zależnie od częstotliwości i miejsca, szczególnie w pobliżu rezonansu niskoczęstotliwościowego. Porównaj warianty adaptacji akustycznej i sprawdź końcowy efekt pomiarem.
