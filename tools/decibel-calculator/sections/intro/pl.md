## Jak dodawać decybele

Dwa niezależne wentylatory dające po 60 dB przy biurku dają razem około **63,01 dB**. Dziesięć takich wentylatorów daje 70 dB. Decybele korzystają ze skali logarytmicznej, więc podwojenie energii dźwięku zwiększa poziom o około 3 dB. Nie oznacza to, że dźwięk wydaje się dwa razy głośniejszy.

Wpisz poziom każdego źródła osobno w tym samym miejscu odsłuchu. Dodaj wiersze dla kolejnych źródeł. Kalkulator przelicza każdy poziom na stosunek liniowy, sumuje je i przelicza z powrotem na decybele.

`L = 10 log₁₀(Σ 10^(Lᵢ/10))`

Cichsze źródło może niewiele zmienić. Połączenie 70 dB i 60 dB daje około 70,41 dB, tylko o 0,41 dB więcej niż głośniejsze źródło.

## Jak odjąć hałas tła

Zmierz poziom całkowity przy włączonym urządzeniu, następnie je wyłącz i zmierz tło bez przesuwania miernika. Przy poziomie całkowitym 65 dB i tle 60 dB różnica wynosi 5 dB, ale samo urządzenie daje około **63,35 dB**.

`L_source = 10 log₁₀(10^(L_total/10) − 10^(L_background/10))`

Poziom całkowity musi przekraczać tło. Różnica poniżej 3 dB sprawia, że oszacowanie jest wrażliwe na błędy pomiaru. Spróbuj ponownie, gdy w pomieszczeniu będzie ciszej.

## Które pomiary można łączyć?

Używaj niezależnych, jednoczesnych źródeł o wspólnym poziomie odniesienia, korekcji częstotliwościowej i czasie uśredniania. Na przykład stosuj dB(A) we wszystkich pomiarach i interpretuj wynik w dB(A). Nie mieszaj pomiarów z korekcją A i C.

Sygnały związane fazowo mogą się wzmacniać lub wygaszać. Pomiary z kolejnych okresów wymagają uśredniania w czasie do obliczenia ekspozycji. Do pomiarów pomieszczeń użyj [kalkulatora czasu pogłosu](/pl/tools/reverberation-time-calculator/) i [kalkulatora modów pomieszczenia](/pl/tools/room-mode-calculator/).
