## Jak utworzyć wykres bąbelkowy z arkusza kalkulacyjnego?

Wklej po jednej obserwacji w wierszu. Pierwsze dwie kolumny określają położenie w poziomie i w pionie. Trzecia określa pole koła. W opcjonalnej czwartej kolumnie możesz podać nazwę każdej obserwacji. Dodaj nagłówek z jednostkami, aby były widoczne na osiach i w legendzie rozmiarów. Jeśli pierwszy wiersz zawiera dane, wyłącz opcję nazw kolumn.

Przy liczbach z przecinkiem dziesiętnym oddzielaj kolumny tabulatorem lub średnikiem. Wartości X i Y mogą być ujemne. Rozmiary muszą być dodatnie, bo bąbelek o zerowym polu byłby niewidoczny. Jeśli masz dwa pomiary i kategorię, wypróbuj [generator wykresów punktowych](../scatter-plot-maker/).

## Jak wyznaczany jest rozmiar bąbelków?

W przykładzie produkt A ma 100 zamówień, a produkt B ma 400. Pole bąbelka B jest cztery razy większe niż pole A, a promień jest dwa razy większy. Czterokrotne zwiększenie promienia dałoby aż szesnastokrotne pole.

Największej wartości odpowiada maksymalny promień. Aby obliczyć pozostałe promienie, podziel daną wartość przez największą, wyciągnij pierwiastek kwadratowy z ilorazu i pomnóż wynik przez maksymalny promień. Zmiana maksymalnego promienia zachowuje proporcje pól. Legenda rozmiarów korzysta z tej samej skali.

## Jak odczytać nakładające się bąbelki?

Porównuj położenie środków kół. Duże bąbelki są rysowane jako pierwsze, żeby mniejsze pozostały widoczne. Bardzo małe wartości mogą być trudne do zauważenia, a bąbelki o tych samych współrzędnych mogą się zasłaniać. Wyróżnij wiersz, aby zobaczyć jego wartości i przenieść bąbelek na pierwszy plan. Dokładne liczby znajdziesz w tabeli.

Do prezentacji pobierz PNG, a do edycji SVG. Oba formaty zachowują bieżące wyróżnienie. Aby pobrać wykres bez wyróżnienia, wybierz „Wszystkie bąbelki”.
