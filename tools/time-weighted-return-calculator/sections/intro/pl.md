## Jak obliczyć stopę zwrotu ważoną czasem?

Stopa zwrotu ważona czasem (TWR lub TWRR) mierzy wyniki portfela niezależnie od wpłat i wypłat. Podziel czas inwestycji na okresy wyznaczone przez kolejne zewnętrzne przepływy pieniężne. W każdym okresie podziel wartość portfela tuż przed przepływem przez wartość początkową. Pomnóż uzyskane współczynniki wzrostu i odejmij 1. To geometryczne łączenie stóp zwrotu.

Wartość początkową wpisz osobno. Wklej dwie kolumny w kolejności chronologicznej, bez nagłówków i separatorów tysięcy. W pierwszej kolumnie wpisz wartość portfela **bezpośrednio przed** wpłatą lub wypłatą. W drugiej podaj kwotę przepływu. Wpłata ze znakiem dodatnim zwiększa wartość początkową kolejnego okresu, a wypłata ze znakiem ujemnym ją zmniejsza. Uwzględnij ostatnią wycenę. Jeśli na koniec nie ma wpłaty ani wypłaty, wpisz 0 w drugiej kolumnie.

## Przykład z wpłatą i wypłatą

Zacznij od kwoty **1000** i wpisz poniższe wiersze. Wszystkie kwoty podaj w jednej walucie.

```text
1100 900
1900 -400
1650 0
```

- Wartość portfela rośnie do 1100, co daje zwrot 10%. Po wpłacie 900 saldo wynosi 2000.
- Wartość spada do 1900, a stopa zwrotu wynosi −5%. Po wypłacie 400 zostaje 1500.
- Wartość końcowa to 1650. Stopa zwrotu w ostatnim okresie wynosi 10%.

Skumulowana stopa zwrotu wynosi `1,10 × 0,95 × 1,10 − 1 = 14,95%`. Wpłaty netto wynoszą 500. Zysk z inwestycji w jednostkach waluty to `1650 − 1000 − (900 − 400) = 150`. Kalkulator zaokrągla wynik dopiero po pomnożeniu współczynników.

## Którą stopę zwrotu porównać z benchmarkiem?

Porównaj TWR z wynikiem benchmarku za okres o tych samych datach początkowej i końcowej. W obu obliczeniach tak samo uwzględnij opłaty i dywidendy. Reinwestowane dywidendy i transakcje na rachunku są operacjami wewnętrznymi. Środki przekazane poza rachunek zapisz jako wypłatę i uwzględnij je jeszcze w wycenie tuż przed wypłatą.

Wynik dotyczy całego okresu bez przeliczenia na rok. Jeśli znasz tylko daty i kwoty przepływów oraz wartość końcową, użyj [kalkulatora XIRR](/pl/tools/xirr-calculator/), aby obliczyć roczną stopę zwrotu ważoną kapitałem. Same wyciągi miesięczne nie wystarczą do dokładnego obliczenia TWR, jeśli między wycenami występują wpłaty lub wypłaty. Gdy nie ma przepływów zewnętrznych, [kalkulator CAGR](/pl/tools/cagr-calculator/) pozwala przeliczyć wzrost między dwiema wartościami na średnie roczne tempo wzrostu.
