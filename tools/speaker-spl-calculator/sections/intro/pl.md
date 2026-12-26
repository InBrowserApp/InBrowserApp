## Jak głośno będzie w miejscu odsłuchu?

Znajdź czułość w danych technicznych głośnika i wybierz odpowiedni warunek pomiaru. Wpisz odległość od jednego głośnika do miejsca odsłuchu i moc dostarczaną do niego. Wynik szacuje poziom ciśnienia akustycznego (SPL) na osi głośnika. Wpisz docelowy SPL, aby sprawdzić moc potrzebną przy tej samej odległości.

Głośnik o czułości 90 dB przy 1 W i 1 m daje około **90 dB SPL przy 2 m i 4 W**. Podwojenie odległości obniża poziom o około 6 dB. Czterokrotne zwiększenie mocy przywraca poziom.

`L = S + 10 log₁₀(P) − 20 log₁₀(d)`

S to czułość przy 1 W i 1 m, P to moc w watach, a d to odległość w metrach. Aby uzyskać **80 dB SPL** przy 2 m, ten głośnik potrzebuje tylko **0,4 W**. Szczyt wyższy o 10 dB wymaga dziesięć razy większej mocy.

## Dlaczego wartość przy 2,83 V ma znaczenie?

Przy nominalnych 8 Ω napięcie 2,83 V odpowiada około 1 W, a przy 4 Ω około 2 W. Głośnik 4 Ω o czułości 90 dB przy 2,83 V ma czułość około **87 dB przy 1 W**. Kalkulator szacuje moc odniesienia na podstawie impedancji nominalnej.

`P = V² / R`

## Czego nie uwzględnia oszacowanie

Model zakłada pojedyncze źródło punktowe w polu swobodnym poza polem bliskim. Odbicia, ustawienie, częstotliwość i wiele głośników mogą zmienić wynik. Impedancja zależy od częstotliwości, a przesterowanie wzmacniacza lub kompresja głośnika mogą ograniczyć szczyty. Obliczona moc nie określa bezpiecznego poziomu odsłuchu ani dopuszczalnej mocy głośnika.

Użyj [kalkulatora decybeli](/pl/tools/decibel-calculator/) dla niezależnych źródeł dźwięku lub [kalkulatora mocy słuchawek](/pl/tools/headphone-power-calculator/) dla słuchawek o czułości w dB/mW lub dB/V.
