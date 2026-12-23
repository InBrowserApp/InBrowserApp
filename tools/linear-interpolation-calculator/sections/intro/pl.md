## Jak interpolować między dwoma punktami

Wpisz dwie pary liczb lub wklej dwie kolumny arkusza bez nagłówków. Najpierw podaj X, potem Y. Wpisz szukaną wartość X. Kalkulator sortuje punkty według X i używa dwóch sąsiadów otaczających wartość docelową.

Na przykład czujnik wskazuje 24 po 10 sekundach i 42 po 20 sekundach. Po 15 sekundach, w połowie między pomiarami, oszacowanie wynosi 33. Każdy przedział może mieć inne nachylenie.

## Wzór interpolacji liniowej

`y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)`

Ułamek `(x − x₁) / (x₂ − x₁)` określa położenie w przedziale. Pomnóż go przez zmianę Y i dodaj początkowe Y. Każde X musi być unikalne. Jeśli X pasuje do wiersza, kalkulator zwraca jego Y bezpośrednio.

## Kiedy używać ekstrapolacji?

Poza tabelą kalkulator przedłuża pierwszy lub ostatni odcinek. Traktuj wynik jako oszacowanie. Czujnik może osiągnąć granicę lub trend może zmienić się poza zakresem pomiarów.

Do obliczenia tempa zmiany między punktami użyj [kalkulatora nachylenia](/pl/tools/slope-calculator/). Do dopasowania jednej linii trendu do zaszumionych pomiarów użyj [regresji liniowej](/pl/tools/linear-regression-calculator/).
