## Zaokrąglij rogi karty lub przycisku

Zacznij od ustawienia wstępnego, a następnie przesuń suwak albo ustaw na nim fokus i użyj strzałek. Rozłącz rogi, aby edytować je osobno. Podgląd używa tej samej wartości `border-radius`, którą kopiujesz. Wklej deklarację do reguły CSS elementu. Widoczne obramowanie jest opcjonalne.

Użyj `24px` dla stałego promienia. Dla przycisku w kształcie pigułki użyj promienia w pikselach wynoszącego co najmniej połowę wysokości przycisku. Gdy przycisk jest szerszy niż wyższy, przeglądarka zmniejsza zbyt duże promienie, aż końce utworzą półkola. Z kolei `50%` daje elipsę na prostokącie i koło na kwadracie.

## Jak czytać skrócony zapis border-radius

Cztery wartości biegną zgodnie z ruchem wskazówek zegara od lewego górnego rogu, niezależnie od kierunku tekstu. Generator skraca powtarzające się wartości, gdy to możliwe.

- `border-radius: 24px;` zaokrągla wszystkie cztery rogi jednakowo.
- `border-radius: 40px 0;` zaokrągla lewy górny i prawy dolny róg, a pozostałe dwa pozostawia proste.
- `border-radius: 8px 16px 24px;` używa 16 pikseli zarówno dla prawego górnego, jak i lewego dolnego rogu.

## Kiedy używać ukośnika?

Oddziel promienie poziome i pionowe, aby narysować eliptyczne rogi. W `border-radius: 30% / 15%;` każda krzywa obejmuje 30% szerokości i 15% wysokości pola. Po obu stronach ukośnika obowiązuje ta sama kolejność rogów. Zmiana jednostek zachowuje liczby, ale zmienia ich znaczenie.

Jeśli dwie krzywe nakładałyby się na krawędzi, przeglądarka zmniejsza wszystkie promienie o ten sam współczynnik. Sprawdź kształt przy rzeczywistych wymiarach elementu, zwłaszcza przy procentach. Do stylizacji tej samej karty użyj [generatora cienia CSS](/pl/tools/css-box-shadow-generator/) lub [generatora gradientu CSS](/pl/tools/css-gradient-generator/).
