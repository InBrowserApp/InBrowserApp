## Jak obliczyć ryzyko względne z tabeli 2×2

Porównaj dwie niezależne grupy obserwowane w tym samym okresie. W pierwszej kolumnie wpisz liczbę zdarzeń, a w drugiej liczbę przypadków bez zdarzenia. Każdą obserwację policz raz. Grupą odniesienia jest B. Możesz wkleić dwuwierszowy zakres z arkusza bez etykiet i sum. Obliczenia pozostają w przeglądarce.

Załóżmy na przykład, że 20 ze 100 zamówień z magazynu A dotarło z opóźnieniem, a z magazynu B było to 10 ze 100. Wczytaj przykład lub wklej te liczebności.

```text
20 80
10 90
```

Ryzyko opóźnienia wynosi 20% w A i 10% w B. Ryzyko względne wynosi 2, więc opóźnienie było dwukrotnie bardziej prawdopodobne w A. Różnica bezwzględna wynosi 10 punktów procentowych. Zamiana wierszy daje iloraz ryzyka 0.5 i różnicę −10 punktów procentowych.

## Iloraz ryzyka a iloraz szans

Ryzyko to liczba zdarzeń podzielona przez liczebność grupy. Szansa to liczba zdarzeń podzielona przez liczbę przypadków bez zdarzenia. W przykładzie iloraz szans wynosi `(20/80)/(10/90) = 2.25`. Szansa jest o 125% większa, a ryzyko o 100% większe. Te dwa ilorazy mogą znacznie się różnić, gdy wynik jest częsty.

Jeśli obserwacje wybrano na podstawie wyniku, jak w badaniu kliniczno-kontrolnym, proporcje w wierszach na ogół nie pozwalają oszacować ryzyka populacyjnego. W takim badaniu użyj ilorazu szans. Dla sparowanych obserwacji tych samych osób rozważ [test McNemara](../mcnemar-test-calculator/).

## Interpretacja 95% przedziałów ufności

Kalkulator stosuje logarytmiczną metodę Katza dla ryzyka względnego i logarytmiczną metodę Woolfa dla ilorazu szans w próbie. Każdy przedział jest obliczany w skali logarytmicznej i przekształcany z powrotem. W przykładzie przybliżone przedziały wynoszą od 0.987 do 4.05 dla RR oraz od 0.994 do 5.09 dla OR. Oba obejmują 1, więc mimo oszacowań punktowych dane są zgodne z brakiem różnicy.

Zero w komórce uniemożliwia wyświetlenie obu przedziałów. Kalkulator zachowuje pierwotne liczebności bez dodawania 0.5. Dla małych niezależnych prób [dokładny test Fishera](../fishers-exact-test-calculator/) zapewnia dokładny test związku. Aby oszacować częstość jednego zdarzenia, użyj [kalkulatora przedziału ufności](../confidence-interval-calculator/).
