## Kiedy używać testu t dla prób zależnych

Test t dla prób zależnych służy do porównania dwóch wyników tego samego ucznia, odczytów dwóch przyrządów dla tych samych obiektów lub pomiarów celowo dobranych par. Każdy wiersz musi dotyczyć tej samej pary. Osobne sortowanie kolumn niszczy tę zależność. Dla niezależnych grup użyj [testu t dla dwóch prób niezależnych](../two-sample-t-test-calculator/).

Wklej dwie kolumny liczb bez nagłówka. Każdy wiersz zawiera wartość przed, a następnie wartość po. Jeśli brakuje pomiaru, sprawdź dane źródłowe. Nie przesuwaj pozostałych wartości w górę, aby wypełnić lukę. Test wykorzystuje tylko pełne pary.

## Przykład wyników przed i po

W przykładzie pierwszy wynik zmienia się z 68 na 72, a różnica wynosi +4. Osiem różnic to 4, 2, −1, 5, 3, 1, 2 i 0. Średni wzrost wynosi 2 punkty, a 95% przedział ufności około 0.33 do 3.67 punktu.

Test daje `t = 2.828` przy 7 stopniach swobody i dwustronnej wartości p około 0.0255. Zamiana kolumn zmienia znaki średniej różnicy i statystyki t. Przedział wynosi wtedy około −3.67 do −0.33, a wartość p pozostaje taka sama.

## Wzór i interpretacja

W każdym wierszu odejmij pierwszy pomiar od drugiego. Niech `n` oznacza liczbę par, `d` średnią różnic, a `s` ich odchylenie standardowe z próby. Błąd standardowy wynosi `s / √n`. Podziel średnią różnicę przez błąd standardowy, aby otrzymać `t`. Przedział 95% rozciąga się po obu stronach średniej o iloczyn wartości krytycznej t i błędu standardowego, przy `n − 1` stopniach swobody.

Test zakłada niezależność par. Przy małych próbach sprawdź, czy **różnice** mają w przybliżeniu rozkład normalny bez silnych wartości odstających. Jeśli wszystkie różnice są identyczne, błąd standardowy wynosi zero i testu nie da się obliczyć.

Przy tych założeniach i zerowej średniej różnicy w populacji wartość p jest prawdopodobieństwem uzyskania statystyki t oddalonej od zera co najmniej tak bardzo w dowolnym kierunku. Użyj oszacowanej zmiany i jej [przedziału ufności](../confidence-interval-calculator/), aby ocenić wielkość efektu i jego niepewność. Sama mała wartość p nie dowodzi związku przyczynowego.
