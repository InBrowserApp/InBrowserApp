## Jak obliczyć oprocentowanie kredytu z miesięcznej raty

Sprzedawca może podać miesięczną ratę bez wskazania oprocentowania. Wpisz kwotę finansowania po odjęciu wpłaty własnej, część raty obejmującą kapitał i odsetki oraz liczbę rat. Dla kredytu na cztery lata wpisz 48 miesięcy.

Na przykład kredyt w wysokości 8 000 spłacany po 200 miesięcznie przez 48 miesięcy oznacza łączną spłatę 9 600, w tym 1 600 odsetek. Szacowana stopa miesięczna wynosi 0,7701%, nominalna roczna 9,2418%, a efektywna roczna 9,6435%. Podzielenie łącznych odsetek przez początkową kwotę kredytu, a następnie przez cztery daje tylko 5%, ponieważ pomija malejące saldo.

## Jak działa kalkulator

Kalkulator wyznacza miesięczną stopę `r`, dla której wartość bieżąca wszystkich rat jest równa kwocie kredytu. Dla raty `M` i `n` miesięcy równanie to `P = M × (1 − (1 + r)^(-n)) / r`, gdzie `P` oznacza kwotę kredytu. Gdy suma rat jest dokładnie równa kapitałowi, stopa wynosi zero.

Nominalna stopa roczna to `12 × r`. Efektywna stopa roczna wynosi `(1 + r)^12 − 1` i uwzględnia miesięczną kapitalizację. W powyższym przykładzie angielska formuła arkusza `=RATE(48,-200,8000)` zwraca stopę miesięczną.

## Dlaczego kredytodawca może podawać inną stopę?

Oszacowanie zakłada stałą stopę i równe raty miesięczne, począwszy od miesiąca po zaciągnięciu kredytu. Zaokrąglenie raty do najmniejszej jednostki waluty może nieznacznie zmienić wynik. Większa rata końcowa, rata płatna z góry lub przerwa w spłacie zmieniają obliczenie. Jeśli suma rat jest niższa od kwoty kredytu, żadna nieujemna stopa nie pasuje do tego harmonogramu.

Podana rzeczywista roczna stopa oprocentowania (RRSO, APR) może obejmować dodatkowe koszty kredytu zgodnie z lokalnymi przepisami. Użyj [kalkulatora porównania kredytów](../loan-comparison-calculator/), aby porównać opłaty początkowe, lub [kalkulatora harmonogramu spłaty](../loan-amortization-calculator/), aby zobaczyć, jak saldo maleje co miesiąc.
