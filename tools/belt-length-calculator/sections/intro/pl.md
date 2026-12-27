## Pomiar przekładni pasowej z dwoma kołami

Aby wymienić pas, zmierz odległość między osiami wałów i sprawdź średnicę podziałową każdego koła. Średnice można wpisać w dowolnej kolejności. Jeśli mocowanie silnika jest regulowane, wybierz **Rozstaw osi** i wpisz długość podziałową standardowego pasa, aby wyznaczyć wymagany rozstaw.

Sprawdź wymiary podane przez producenta. Linia podziałowa biegnie wewnątrz pasa, więc pomiar po jego zewnętrznej powierzchni daje inną długość. W przypadku pasa zębatego pomnóż liczbę zębów przez podziałkę. Pas o 260 zębach i podziałce 5 mm ma długość podziałową 1300 mm. W przypadku pasa klinowego sprawdź, czy katalog podaje długość wewnętrzną, zewnętrzną czy podziałową.

## Jak obliczana jest długość pasa

Pas otwarty biegnie po dwóch prostych stycznych i dwóch łukach okręgów. Każdy kąt opasania określa zakres styku pasa z kołem. Gdy średnice są różne, kąt styku na mniejszym kole jest mniejszy niż 180°.

Dla promieni R i r, gdzie R ≥ r, oraz rozstawu osi C przyjmijmy `α = asin((R − r) / C)` w radianach. Każdy odcinek prosty ma długość `C × cos(α)`. Suma obu odcinków i łuków styku daje długość podziałową.

`L = 2C × cos(α) + R × (π + 2α) + r × (π − 2α)`

Dla kół o średnicach 100 mm i 200 mm oraz rozstawie osi 400 mm każdy odcinek prosty ma około 396,86 mm. Długość pasa wynosi około **1277,50 mm**. Przy dwóch równych średnicach D wzór upraszcza się do `L = 2C + πD`.

## Przed zamówieniem pasa

Sprawdź dostępne miejsce, minimalny kąt opasania i zakres regulacji potrzebny do założenia i napięcia pasa. Rysunek zakłada napięty pas bez rozciągania, skrzyżowania i dodatkowych kół. Użyj [konwertera jednostek](../unit-converter/), jeśli na rysunkach i w katalogu podano różne jednostki.
