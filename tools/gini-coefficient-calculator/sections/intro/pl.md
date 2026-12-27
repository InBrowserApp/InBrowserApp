## Jak obliczyć współczynnik Giniego z listy wartości?

Wpisz każdą nieujemną obserwację raz, uwzględniając również zera. Jeśli w arkuszu masz już liczbę wystąpień każdej wartości, wybierz „Wartości i liczebności”. Wiersz `10;2` oznacza dwie obserwacje o wartości 10 każda. Liczebność 0 nie dodaje żadnej obserwacji. W pierwszej kolumnie podaj wartość pojedynczej obserwacji, pomijając sumę dla grupy.

W przykładzie pięć wartości 0, 10, 10, 20 i 60 daje sumę 100. **Współczynnik Giniego wynosi 0,52** w skali od 0 do 1, a indeks Giniego w skali od 0 do 100 wynosi 52. Pomnożenie wszystkich wartości przez tę samą liczbę dodatnią nie zmienia żadnego z tych wyników.

## Jak odczytać krzywą Lorenza i udziały grup decylowych?

Oś pozioma pokazuje skumulowany udział obserwacji uporządkowanych od najmniejszej do największej. Oś pionowa pokazuje ich udział w sumie wartości. W przykładzie na dolne 40% obserwacji przypada 10% sumy, a na górne 20% przypada 60%. Im dalej poniżej przekątnej przebiega krzywa, tym większa jest koncentracja wartości.

Każda grupa decylowa obejmuje jedną dziesiątą obserwacji. Przy pięciu obserwacjach granica połowy zbioru wypada w środku trzeciej obserwacji. Dolna połowa odpowiada więc za **15%** sumy po uwzględnieniu połowy trzeciej wartości. Plik CSV zawiera początek układu współrzędnych i kolejne punkty krzywej dla każdej odrębnej wartości.

## Dlaczego współczynnik Giniego jest mniejszy od 1, gdy jedna osoba ma wszystko?

Kalkulator stosuje wzór dla populacji. Od 1 odejmuje dwukrotność pola pod krzywą Lorenza. Dla skończonego zbioru n obserwacji o jednakowych wagach maksimum wynosi `(n − 1) / n`. Przy pięciu obserwacjach cztery zera i jedna wartość dodatnia dają 0,8. Kalkulator nie stosuje poprawki dla małych prób.

Jednakowe dodatnie wartości dają wynik 0. Gdy wszystkie wartości są zerowe, udziały są nieokreślone. Wzór w tej postaci nie obejmuje wartości ujemnych, a dodanie stałej w celu ich wyeliminowania zmienia wynik. Przy porównywaniu dochodów stosuj ten sam okres, tę samą populację i tę samą definicję dochodu.
