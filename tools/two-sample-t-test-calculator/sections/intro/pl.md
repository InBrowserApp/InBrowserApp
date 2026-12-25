## Kiedy użyć testu t dla dwóch prób?

Użyj testu t Welcha do porównania średnich dwóch niezależnych grup, także przy różnych liczebnościach lub wariancjach. Można na przykład porównać wyniki egzaminu dwóch grup studentów. Jeśli ci sami studenci pisali oba testy, użyj testu dla prób zależnych. Obserwacje muszą być niezależne także w każdej grupie. Przy małych próbach sprawdź, czy rozkłady są w przybliżeniu normalne bez silnych wartości odstających.

Wpisz liczebność, średnią i **odchylenie standardowe próby** dla każdej grupy (z `n − 1`). Dla pojedynczych wyników oblicz podsumowania osobno w [kalkulatorze odchylenia standardowego](../standard-deviation-percentile-calculator/). Oba odchylenia próby muszą być tutaj dodatnie.

## Interpretacja wartości p i przedziału ufności

Załóżmy, że 30 studentów w A uzyskało średnio 85 punktów przy odchyleniu 10. W B 25 studentów uzyskało średnio 79 przy odchyleniu 12. Obserwowana różnica to **6 punktów**. 95% przedział ufności dla różnicy średnich populacji rozciąga się od około −0,07 do 12,07 punktu.

Błąd standardowy to `SE = √(10²/30 + 12²/25)`. Dzielenie 6 przez ten błąd daje `t ≈ 1,99`. Wzór Welcha daje około 46,83 stopnia swobody. Przy równych średnich populacji i założeniach testu prawdopodobieństwo otrzymania statystyki t co najmniej tak skrajnej w dowolnym kierunku wynosi około **5,25%**.

Przy poziomie istotności 5% wynik nie wystarcza do odrzucenia równości średnich. Przedział zawiera zero, ale dopuszcza też znaczną przewagę A. Test nie dowodzi równoważności. Do oszacowania jednej średniej populacji użyj [kalkulatora przedziału ufności](../confidence-interval-calculator/).
