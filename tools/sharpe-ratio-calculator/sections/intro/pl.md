## Co mierzy wskaźnik Sharpe’a?

Wskaźnik Sharpe’a pokazuje, ile wyniosła stopa zwrotu z inwestycji ponad stopę wolną od ryzyka na jednostkę zmienności. Porównuj fundusze dla tych samych dat, waluty i stopy odniesienia wolnej od ryzyka. Gdy oba wskaźniki są dodatnie, wyższy oznacza większą nadwyżkową stopę zwrotu na jednostkę ryzyka.

## Obliczanie na podstawie danych rocznych

Odejmij roczną stopę wolną od ryzyka od średniej arytmetycznej rocznej stopy zwrotu i podziel przez roczne odchylenie standardowe stóp zwrotu. Dla funduszu o średniej stopie zwrotu 12%, zmienności 15% i stopie wolnej od ryzyka 3% wskaźnik wynosi `(12 − 3) / 15 = 0.60`. Wynik nie ma jednostki. [Skumulowana roczna stopa wzrostu](../cagr-calculator/) mierzy wzrost składany i może różnić się od średniej arytmetycznej.

## Obliczanie na podstawie miesięcznych stóp zwrotu

Wklej wartości procentowe z kolejnych miesięcy, po jednej w wierszu. Jednolicie uwzględniaj dywidendy i opłaty. Wpisz 0 za miesiąc bez zmian. Puste wiersze są pomijane, więc sprawdź liczbę miesięcy. Dla efektywnej rocznej stopy wolnej od ryzyka r w zapisie dziesiętnym stopa miesięczna wynosi `(1 + r)^(1/12) − 1`.

Od średniej arytmetycznej odejmij stopę miesięczną i podziel wynik przez odchylenie standardowe z próby (mianownik wariancji to n − 1). Jeśli miesięczne stopy zwrotu są niezależne i mają stabilny rozkład, pomnóż wynik przez √12, aby oszacować wskaźnik roczny.

Dla 1%, −1% i 3% średnia wynosi 1%, a odchylenie standardowe z próby 2%. Przy zerowej stopie odniesienia roczny wskaźnik wynosi około **1,7321**. Trzy miesiące ilustrują obliczenia, ale dają bardzo niepewne oszacowanie.

## Czy wskaźnik Sharpe’a może być ujemny?

Tak. Ujemny wskaźnik oznacza, że inwestycja przyniosła mniej niż stopa odniesienia wolna od ryzyka. Przy tej samej ujemnej nadwyżkowej stopie zwrotu większa zmienność zbliża wskaźnik do zera, dlatego porównuj osobno stopy zwrotu i ryzyko. Przy zerowej zmienności wskaźnik jest niezdefiniowany. Aby zmierzyć własną stopę zwrotu przy wpłatach i wypłatach w różnych terminach, użyj [kalkulatora XIRR](../xirr-calculator/).
