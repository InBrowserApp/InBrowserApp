## Oblicz wewnętrzną stopę zwrotu

Wpisz inwestycję początkową jako kwotę dodatnią. Kalkulator traktuje ją jako wydatek w chwili zero. Wklej kolejne przepływy pieniężne netto w kolejności, po jednej kwocie w wierszu, w tej samej walucie. Użyj minusa dla dodatkowego wydatku i `0` dla okresu bez płatności. Usunięcie zera przesuwa późniejsze płatności na wcześniejsze okresy i zmienia stopę zwrotu.

Każdy wiersz oznacza koniec okresu o równej długości. Płatności roczne dają roczną IRR, a miesięczne miesięczną IRR. Aby przeliczyć stopę miesięczną na roczną, użyj `(1 + r)^12 − 1`, gdzie r to stopa miesięczna jako liczba dziesiętna. Dla nieregularnych dat użyj funkcji XIRR w arkuszu.

## Wzór IRR i przykład

IRR to stopa dyskontowa, przy której wartość bieżąca netto wynosi zero. Dla inwestycji 1 000 i kolejnych rocznych wpływów 300, 400 i 528 roczna IRR wynosi **10%**.

`−1000 + 300 / 1.1 + 400 / 1.1² + 528 / 1.1³ = 0`

Suma wpływów wynosi 1 228, co daje niezdyskontowany zysk 228. W Excelu wpisz `-1000`, `300`, `400` i `528` w komórkach od A1 do A4 i użyj `=IRR(A1:A4)`. Wynik może być ujemny. Inwestycja 1 000 i otrzymanie tylko 900 po roku daje −10%.

## Kiedy IRR jest jednoznaczna?

Kalkulator przyjmuje jedną zmianę znaku z wydatków na wpływy, pomijając zera. Kolejne zmiany mogą dać więcej niż jedną IRR. Na przykład przepływy `-100, 230, -132` mają dwie stopy: 10% i 20%. Użyj [kalkulatora NPV](/pl/tools/npv-calculator/), aby porównać projekty przy wybranej stopie dyskontowej, szczególnie gdy różnią się wielkością.

Jeśli masz tylko wartości początkową i końcową bez płatności pośrednich, wypróbuj [kalkulator CAGR](/pl/tools/cagr-calculator/).
