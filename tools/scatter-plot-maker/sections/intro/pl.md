## Jak utworzyć wykres punktowy z danych z Excela lub CSV?

Skopiuj z arkusza dwie kolumny, najpierw X, potem Y. Każdy wiersz wyznacza jeden punkt. Nazwy z pierwszego wiersza opiszą osie, więc w razie potrzeby dodaj jednostki. Jeśli pierwszy wiersz zawiera pomiary, wyłącz opcję **Pierwszy wiersz zawiera nazwy kolumn**. Przy przecinku dziesiętnym oddziel kolumny tabulatorami lub średnikami.

Wpisz `Odległość (km),Czas (min)`, a w osobnych wierszach `1,6`, `2,8` i `5,15`. Ostatni punkt oznacza pokonanie 5 km w 15 minut. Odległość w poziomie między drugim a trzecim punktem jest trzykrotnie większa niż między pierwszym a drugim.

## Porównywanie grup i odczytywanie zależności

Dodaj trzecią kolumnę z nazwą grupy w każdym wierszu. W przykładzie dwie trasy mają różne symbole i kolory. Porównaj czasy przejazdu na podobnych odcinkach. Wartości X mogą się powtarzać. Punkty o takich samych współrzędnych nakładają się na siebie, więc widocznych znaczników może być mniej niż punktów.

Układ rosnący sugeruje, że większym wartościom X często towarzyszą większe wartości Y. Nie dowodzi to związku przyczynowego. Prostą regresji, jej nachylenie i R² wyznaczy [Kalkulator regresji liniowej](../linear-regression-calculator/). Jeśli na osi poziomej znajdują się kategorie w równych odstępach, wypróbuj [Generator wykresów liniowych](../line-graph-maker/).

## Eksport wykresu

Uwzględnij zero na obu osiach, aby zobaczyć odległości od początku układu współrzędnych. Wyłącz tę opcję, by podkreślić różnice w zakresie pomiarów. Pobierz PNG do prezentacji lub SVG do skalowania i edycji. Wykres powstaje w przeglądarce, a dane pozostają na urządzeniu.
