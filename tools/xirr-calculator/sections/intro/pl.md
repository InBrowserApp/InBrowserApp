## Jak obliczyć XIRR na podstawie dat wpłat i wypłat?

XIRR to roczna stopa zwrotu ważona przepływami pieniężnymi. Uwzględnia kwoty i daty wpłat oraz wypłat. Pieniądze wpłacone w lipcu mają mniej czasu na wypracowanie zysku niż te wpłacone w styczniu tego samego roku.

Wklej dwie kolumny z arkusza bez nagłówków. W pierwszej umieść daty, w drugiej kwoty w jednej walucie. Zakupy i prowizje wpisz ze znakiem minus. Wypłaty z rachunku i otrzymane środki wpisz jako kwoty dodatnie. Jeśli nadal masz aktywa, dodaj ich wartość rynkową na dzień wyceny jako kwotę dodatnią. Pomiń reinwestowane dywidendy, które pozostały na rachunku.

## Przykład z dodatkową wpłatą

```text
2025-01-01 -1000
2025-07-01 -500
2026-01-01 1650
```

Suma wpłat wynosi 1500, a wartość końcowa 1650. Zysk w wysokości 150 stanowi 10% wpłaconej kwoty. XIRR wynosi około **12,0487%**, ponieważ druga wpłata pracowała tylko przez 184 dni. Aby sprawdzić wynik w Excelu lub Arkuszach Google z polskimi ustawieniami regionalnymi, wpisz daty w A1:A3, kwoty w B1:B3 i użyj formuły `=XIRR(B1:B3;A1:A3)`.

## Jak daty wpływają na wynik?

XIRR wyznacza roczną stopę `r`, dla której suma wartości `amount / (1 + r)^(days / 365)` jest równa zeru. Zmienna `amount` oznacza kwotę ze znakiem, a `days` liczbę dni od pierwszego przepływu. Obliczenia uwzględniają 29 lutego, ale mianownik zawsze wynosi 365. Przy krótkim okresie inwestycji stopa zwrotu w skali roku może być bardzo wysoka.

Wiersze są sortowane według daty. Sumy wpłat i wpływów uwzględniają poszczególne transakcje. Do obliczenia stopy i liczby dni służą tylko daty, dla których suma przepływów jest różna od zera. Kalkulator wymaga, aby wszystkie ujemne przepływy dzienne poprzedzały dodatnie. Przy kilku zmianach znaku może istnieć wiele rozwiązań lub żadnego.

Dla przepływów w równych odstępach czasu użyj [kalkulatora IRR](/tools/irr-calculator/). Jeśli znasz tylko wartość początkową i końcową, wypróbuj [kalkulator CAGR](/tools/cagr-calculator/). Wszystkie obliczenia odbywają się w przeglądarce.
