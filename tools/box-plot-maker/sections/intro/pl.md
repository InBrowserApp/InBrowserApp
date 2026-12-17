## Jak utworzyć wykres pudełkowy z listy liczb?

Wklej kolumnę z arkusza kalkulacyjnego lub wpisz liczby oddzielone spacjami, średnikami albo znakami nowego wiersza. W polskiej wersji używaj przecinka dziesiętnego i pomijaj separatory tysięcy. Wykres aktualizuje się na bieżąco. Pobierz plik SVG, aby zachować ostrość przy zmianie rozmiaru wykresu, lub skopiuj statystyki do raportu.

Wypróbuj dane `1 2 3 4 5 6 7 8 20`. Minimum wynosi 1, pierwszy kwartyl 3, mediana 5, trzeci kwartyl 7, a maksimum 20. Te pięć liczb opisuje rozkład danych.

## Jak odczytać pudełko, wąsy i wartości odstające?

Pudełko rozciąga się od Q1 do Q3 i obejmuje środkową połowę uporządkowanych danych. Jego szerokość to rozstęp międzykwartylowy `IQR = Q3 − Q1`. Mediana dzieli uporządkowaną próbę na dwie połowy. Jeśli kwartyle są równe, pudełko przybiera postać linii.

Wąsy kończą się na najmniejszej i największej obserwacji mieszczącej się w przedziale od `Q1 − 1.5 × IQR` do `Q3 + 1.5 × IQR` włącznie. W przykładzie IQR wynosi 4. Po zastosowaniu mnożnika 1,5 granice wynoszą −3 i 13. Wąsy kończą się na 1 i 8. Liczba 20 jest wartością odstającą i jednocześnie maksimum.

Powtarzające się wartości odstające mają wspólne oznaczenie na wykresie, ale każda z nich jest liczona osobno. Wartość odstająca może być prawidłową obserwacją. Sprawdź źródło danych, zanim ją usuniesz.

## Skąd różnice w wartościach kwartyli?

Kalkulator sortuje dane i stosuje interpolację liniową na pozycji `(n − 1) × p`. Numeracja zaczyna się od 0, a `p` przyjmuje wartość 0,25, 0,5 lub 0,75. Dla danych `1 2 3 4` pierwszy kwartyl wynosi 1,75. Tak samo działa funkcja QUARTILE.INC w programie Excel. Wyznaczenie median dolnej i górnej połowy danych może dać inne wyniki, zwłaszcza w małych próbach.
