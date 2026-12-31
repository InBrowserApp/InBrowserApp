## Ile punktów Elo możesz zyskać lub stracić?

Podaj rankingi obu graczy przed partią i wybierz współczynnik K dla każdego z nich. Odczytaj wiersz odpowiadający wygranej gracza A, remisowi lub wygranej gracza B. Każda komórka z wynikiem pokazuje nowy ranking i zmianę w punktach. Zamień graczy miejscami, aby zobaczyć tę samą partię z perspektywy przeciwnika.

Jeśli gracz A ma 1600 punktów, a gracz B ma 1400, oczekiwany wynik gracza A wynosi około **75,97%**. Przy współczynniku K równym 20 dla obu graczy A zyskuje **4,81** punktu za wygraną, traci **5,19** za remis lub **15,19** za przegraną. Gdy współczynniki K są równe, ranking gracza B zmienia się o tyle samo punktów w przeciwnym kierunku.

## Oczekiwany wynik i wzór Elo

Dla rankingów A i B oczekiwany wynik gracza A wynosi `E = 1 / (1 + 10^((B − A) / 400))`. Dla gracza B jest to `1 − E`. Przy równych rankingach oczekiwany wynik każdego z graczy to pół punktu. Jeśli możliwy jest remis, oczekiwany wynik uwzględnia połowę prawdopodobieństwa remisu. Sam wynik oczekiwany nie wystarczy więc do ustalenia szans na wygraną.

Wynik partii (score) to 1 za wygraną, 0,5 za remis i 0 za przegraną. Zmiana rankingu wynosi `K × (score − E)`. Dodaj ją do rankingu sprzed partii. Im wyższy współczynnik K, tym większa zmiana przy tym samym wyniku. Przy różnych współczynnikach K jeden gracz może zyskać więcej lub mniej punktów, niż straci drugi.

## Jaki współczynnik K wybrać?

Użyj wartości ustalonej przez klub lub organizatora rozgrywek. W przykładzie wynosi ona 20. Kalkulator stosuje skalę 400 punktów bez ograniczania różnicy rankingów. Dopiero po obliczeniach zaokrągla wyświetlane wartości do dwóch miejsc po przecinku. Bardzo mała zmiana może się zaokrąglić do zera.

Oficjalne rankingi szachowe mogą uwzględniać tabele punktowe, limity i zbiorcze aktualizacje za dany okres rankingowy. Niektóre platformy internetowe korzystają z systemu Glicko lub innych metod. Na zawody klubowe możesz też przygotować [terminarz turnieju](../tournament-bracket-scheduler/) i skorzystać z [zegara szachowego](../online-chess-clock/).
