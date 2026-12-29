## Co mierzy wskaźnik Sharpe’a?

Wskaźnik Sharpe’a pokazuje, ile wyniosła stopa zwrotu z inwestycji ponad stopę wolną od ryzyka na jednostkę zmienności. Porównuj fundusze dla tych samych dat, waluty i stopy odniesienia wolnej od ryzyka. Gdy oba wskaźniki są dodatnie, wyższy oznacza większą nadwyżkową stopę zwrotu na jednostkę ryzyka.

## Obliczanie na podstawie danych rocznych

Odejmij roczną stopę wolną od ryzyka od średniej arytmetycznej rocznej stopy zwrotu i podziel przez roczne odchylenie standardowe stóp zwrotu. Dla funduszu o średniej stopie zwrotu 12%, zmienności 15% i stopie wolnej od ryzyka 3% wskaźnik wynosi `(12 − 3) / 15 = 0.60`. Wynik nie ma jednostki. [Skumulowana roczna stopa wzrostu](../cagr-calculator/) mierzy wzrost składany i może różnić się od średniej arytmetycznej.

## Obliczanie na podstawie miesięcznych stóp zwrotu

Wklej jedną kolumnę procentowych stóp zwrotu z kolejnych miesięcy, uwzględniając straty i miesiące z zerową stopą zwrotu. Użyj całkowitych stóp zwrotu z reinwestowanymi wypłatami, a nie cen ani sald rachunku. Puste wiersze są pomijane, więc sprawdź, czy nie brakuje miesięcy. Wszystkie obliczenia odbywają się w przeglądarce.

Kalkulator przelicza stałą efektywną roczną stopę wolną od ryzyka na odpowiednik miesięczny: wyciąga pierwiastek dwunastego stopnia z jedności powiększonej o stopę w zapisie dziesiętnym, a następnie odejmuje jeden. Odejmuje tę miesięczną stopę od średniej miesięcznej stopy zwrotu, dzieli przez odchylenie standardowe z próby (z użyciem `n − 1`) i mnoży przez `√12`, aby uzyskać wynik roczny.

Dla miesięcznych stóp zwrotu 3%, −1% i 1% oraz zerowej stopy wolnej od ryzyka średnia wynosi 1%, a odchylenie standardowe z próby 2%. Wskaźnik roczny wynosi około 1,732. Trzy miesiące ilustrują obliczenia, ale dają bardzo niepewny szacunek. Skalowanie pierwiastkiem kwadratowym zakłada brak korelacji miesięcznych stóp zwrotu i stałą wariancję.

## Czy wskaźnik Sharpe’a może być ujemny?

Tak. Ujemny wskaźnik oznacza, że inwestycja przyniosła mniej niż stopa odniesienia wolna od ryzyka. Przy tej samej ujemnej nadwyżkowej stopie zwrotu większa zmienność zbliża wskaźnik do zera, dlatego porównuj osobno stopy zwrotu i ryzyko. Przy zerowej zmienności wskaźnik jest niezdefiniowany. Aby zmierzyć własną stopę zwrotu przy wpłatach i wypłatach w różnych terminach, użyj [kalkulatora XIRR](../xirr-calculator/).
