## Jak odczytać wykres Q-Q dla rozkładu normalnego?

Wklej kolumnę pomiarów lub reszt modelu do pola „Próba A”. Oś pionowa przedstawia uporządkowane obserwacje, a pozioma odpowiadające im kwantyle standardowego rozkładu normalnego. Jeśli punkty układają się w przybliżeniu na prostej, kształt rozkładu w próbie jest zbliżony do normalnego.

W przykładzie środkowej wartości 6 odpowiada teoretyczny kwantyl 0. Największa obserwacja, 15, leży powyżej prostej odniesienia. Jest większa, niż sugeruje rozrzut środkowej części danych. Zanim uznasz obserwację za nietypową, sprawdź oryginalny zapis i układ sąsiednich punktów. Sam wykres Q-Q nie wystarcza do potwierdzenia normalności rozkładu.

## Jak oblicza się kwantyle rozkładu normalnego i prostą odniesienia?

Dla rangi i wśród n uporządkowanych wartości prawdopodobieństwo użyte na wykresie wynosi `(i − a) / (n + 1 − 2a)`. Podobnie jak w funkcji `ppoints` w R, dla najwyżej 10 obserwacji a wynosi 3/8, a dla większych prób 1/2. Funkcja odwrotna do dystrybuanty standardowego rozkładu normalnego przekształca każde prawdopodobieństwo we współrzędną poziomą. Inne konwencje mogą nieco zmieniać położenie punktów w ogonach rozkładu.

Prosta przechodzi przez dwa punkty, które łączą pierwszy i trzeci kwartyl próby z odpowiadającymi im kwartylami teoretycznymi. W przykładzie kwartyle próby wynoszą 4 i 8. Oblicza się je przez interpolację liniową między wartościami o sąsiednich rangach. Powtórzenia pozostają w próbie i mogą tworzyć poziome stopnie. Gdy oba kwartyle są równe, prosta się nie pojawia.

## Jak porównać dwie próby o różnej liczebności?

Użyj tych samych jednostek w obu próbach. Próba A jest na osi poziomej, a B na pionowej. Każda lista jest sortowana osobno. Przy równej liczebności w pary łączą się najpierw najmniejsze wartości, potem kolejne. Jeśli liczebności się różnią, krótsza lista wyznacza liczbę par. Wartości dłuższej listy są interpolowane liniowo od minimum przy 0% do maksimum przy 100% z uwzględnieniem wszystkich rang pośrednich.

W przykładzie druga z sześciu par odpowiada pozycji 20%. Próba A daje 3,6, a B daje 4. Punkt leży powyżej prostej `y = x`, ponieważ wartość B jest tu większa. Przesunięcie w przybliżeniu równoległe do tej prostej sugeruje różnicę położenia rozkładów. Zmiana nachylenia sugeruje różnicę rozproszenia. CSV zawiera wszystkie pary, nawet gdy punkty się pokrywają.
