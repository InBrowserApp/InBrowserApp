## Jak przeliczyć 4–20 mA na wartość procesową?

Wpisz wartości skonfigurowane dla 4 mA i 20 mA w liniowym przetworniku. Wybierz znaną wielkość i wpisz odczyt. Pozostałe dwie wartości aktualizują się natychmiast. Opcjonalna jednostka opisuje odczyt i pięć punktów kalibracyjnych. Zmiana etykiety nie przelicza jednostek.

Na przykład przetwornik temperatury ustawiony na −50 °C przy 4 mA i 150 °C przy 20 mA daje przy zmierzonych 12 mA środek zakresu. Temperatura wynosi 50 °C. Tutaj 4 mA oznacza początek zakresu, mimo że temperatura jest poniżej zera.

## Jak znaleźć oczekiwany prąd?

Rozpiętość prądu wynosi 16 mA. Jeśli `A` i `B` to wartości przy 4 i 20 mA, ułamek zakresu dla prądu w mA wynosi `f = (I − 4) / 16`. Wartość procesowa to `A + f × (B − A)`. Aby obliczyć odwrotnie z odczytu `x`, użyj `f = (x − A) / (B − A)` oraz `I = 4 + 16 × f`.

W przykładzie temperatury 100 °C to 75% zakresu, więc oczekiwany prąd wynosi 16 mA. Zakresy malejące też działają. Dla 10 bar przy 4 mA i 0 bar przy 20 mA wartość 8 mA daje 7,5 bar.

## Sprawdzanie przetwornika lub wejścia PLC

Skopiuj tabelę, aby porównać oczekiwane odczyty przy 4, 8, 12, 16 i 20 mA ze wskazaniem lub PLC. Jeśli mierzysz napięcie na znanym rezystorze, najpierw użyj [prawa Ohma](/pl/tools/ohms-law-calculator/). Na przykład 3 V na 250 Ω daje 12 mA.

Wartości poza skonfigurowanym zakresem są ekstrapolowane. Urządzenie może ograniczać wyjście lub sygnalizować błąd. Przed interpretacją takich odczytów sprawdź dokumentację. Obliczenie zakłada sygnał liniowy. Dla sygnału różnicy ciśnień wymagającego pierwiastkowania procent zakresu ciśnienia nie jest procentem przepływu. Dla innych zakresów liniowych użyj [interpolacji liniowej](/pl/tools/linear-interpolation-calculator/).
