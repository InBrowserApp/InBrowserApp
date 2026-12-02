## Zbuduj i przetestuj cyfrowy układ logiczny

Ten internetowy symulator bramek logicznych pozwala zbudować układ kombinacyjny z przełączników wejściowych, bramek logicznych i wskaźników wyjścia. Działa w przeglądarce i pokazuje wynik po każdej zmianie wejścia lub połączenia.

1. Otwórz przykład lub wybierz **Pusty układ**. Za pomocą wyboru elementów dodaj przełącznik wejściowy, wskaźnik wyjścia lub bramkę.
2. Wybierz pin wyjściowy po prawej stronie elementu, a następnie pin wejściowy po lewej stronie innego elementu. Jedno wyjście może zasilać kilka wejść. Podłączenie nowego źródła do zajętego pinu zastępuje dotychczasowy przewód.
3. Przełączaj wejścia między `0` i `1`. Wartości na planszy zmienią się natychmiast. Aby usunąć przewód, wybierz podłączony pin wejściowy i kliknij **Rozłącz**. Użyj opcji **Cofnij**, aby przywrócić poprzedni układ elementów lub połączenie.

## Wypróbuj półsumator i sumator pełny

Półsumator dodaje dwa bity, `A` i `B`. Bramka XOR daje bit sumy `S`, a bramka AND daje bit przeniesienia `C`. W domyślnym przykładzie `A = 0` i `B = 1`, więc `S = 1` i `C = 0`. Ustaw oba wejścia na `1`, aby otrzymać wynik binarny `10`: bit sumy wyniesie `0`, a bit przeniesienia `1`.

Sumator pełny dodaje trzecie wejście: bit przeniesienia wejściowego `Cin`. Wybierz **Sumator pełny**, aby zobaczyć, jak dwie bramki XOR, dwie bramki AND i bramka OR łączą trzy wejścia, tworząc `S` i `Cout`. Ustaw wszystkie trzy wejścia na `1`, aby otrzymać wartość `1` zarówno na bicie sumy, jak i na wyjściu przeniesienia.

## Co oznaczają bramki i sygnały?

- **AND** daje `1`, gdy oba wejścia mają stan wysoki. **OR** daje `1`, gdy co najmniej jedno wejście ma stan wysoki.
- **XOR** daje `1`, gdy dwa wejścia mają różne wartości. **XNOR** daje `1`, gdy ich wartości są takie same.
- **NOT** odwraca wartość jednego wejścia. **NAND** odwraca wynik AND, a **NOR** odwraca wynik OR.

Półpauza (`–`) oznacza nieznany sygnał. Sprawdź, czy we wcześniejszej części układu nie ma niepodłączonego pinu wejściowego. Niektóre bramki mogą ustalić wynik na podstawie jednego wejścia, na przykład AND z wejściem o wartości `0`. Symulator oblicza układy kombinacyjne z natychmiastową propagacją sygnału. Pętle sprzężenia zwrotnego są blokowane, ponieważ mogą zależeć od poprzedniego stanu.
