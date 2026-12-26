## Ile mocy potrzebują słuchawki?

Znajdź czułość i impedancję nominalną słuchawek przewodowych. Wybierz jednostkę czułości z danych technicznych. **dB/mW** oznacza poziom ciśnienia akustycznego (SPL) przy 1 miliwacie, a **dB/V** przy 1 wolcie RMS. Zmiana jednostki zmienia interpretację wpisanej liczby. Wynik podaje wartość równoważną w drugiej jednostce. Jeśli w specyfikacji podano tylko dB, zapytaj producenta, czy pomiar wykonano przy 1 mW czy przy 1 V.

Wpisz poziom docelowy i dodaj zapas na krótkie szczyty. Na przykład 80 dB SPL z zapasem 20 dB wymaga możliwości uzyskania 100 dB SPL. To przykład doboru wzmacniacza. Długotrwała ekspozycja na wysokie poziomy może uszkodzić słuch.

## Od czułości do miliwatów i woltów

Słuchawki o czułości 100 dB/mW i impedancji 32 Ω potrzebują **1 mW na kanał**, aby osiągnąć 100 dB SPL. Odpowiada to około 0,179 V RMS i 5,59 mA RMS. Równoważna czułość wynosi 114,95 dB/V. Przy tej samej impedancji słuchawki 100 dB/V wymagają 1 V RMS lub 31,25 mW dla tego samego poziomu.

Niech R oznacza impedancję w omach, a L docelowy SPL wraz z zapasem. Dla czułości S w dB/mW oblicz moc P w miliwatach. Dla wartości w dB/V najpierw odejmij `10 × log₁₀(1000 / R)`, aby otrzymać S.

`P = 10^((L − S) / 10)`

`V = √(P × R / 1000)`

`I (mA) = 1000 × V / R`

## Porównanie przetwornika DAC lub wzmacniacza słuchawkowego

Porównaj wynik z mocą wzmacniacza na kanał przy tej samej impedancji. Sama moc przy 32 Ω nie wskazuje napięcia wzmacniacza przy 300 Ω. Napięcie i prąd są wartościami RMS dla wybranego poziomu. Chwilowe szczyty przebiegu mogą być wyższe.

Oszacowanie traktuje słuchawki jako obciążenie rezystancyjne. Impedancja i czułość mogą zależeć od częstotliwości, dopasowania i metody pomiaru. Wynik nie mierzy rzeczywistej ekspozycji ani nie przewiduje położenia pokrętła głośności. Użyj [kalkulatora prawa Ohma](/pl/tools/ohms-law-calculator/) do sprawdzenia parametrów elektrycznych lub [kalkulatora decybeli](/pl/tools/decibel-calculator/) do sumowania niezależnych poziomów dźwięku.
