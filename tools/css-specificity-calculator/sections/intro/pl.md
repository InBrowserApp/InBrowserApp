## Oblicz i porównaj specyficzność selektorów CSS

Wklej selektor lub listę rozdzieloną przecinkami i porównaj wagi. Wypróbuj `#app .link, nav a:hover`. Gdy porównujesz kilka selektorów, narzędzie oznacza najwyższą wagę. Jeśli kilka selektorów ma tę samą najwyższą wagę, oznacza je wszystkie.

## Odczytaj trzy składowe specyficzności

Pierwsza liczba obejmuje selektory identyfikatorów, druga selektory klas, atrybutów i pseudoklasy, a trzecia selektory typów i pseudoelementy. Porównuj liczby od lewej do prawej. Na przykład `(1, 0, 0)` ma wyższy priorytet niż `(0, 10, 0)`, ponieważ pierwsza liczba jest większa. Selektor uniwersalny `*` i kombinatory mają wagę zero.

## Uwzględnij pseudoklasy funkcyjne

`:where()` ma wagę zero, łącznie z całą zawartością. `:is()`, `:not()` i `:has()` używają najwyższej specyficzności selektora z listy argumentów. `:nth-child()` i `:nth-last-child()` liczą samą pseudoklasę i dodają najwyższą specyficzność z listy `of`, jeśli jest podana. W zagnieżdżonym selektorze, takim jak `& .link`, zastąp `&` listą selektorów reguły nadrzędnej ujętą w `:is()`. Na przykład dla reguły zagnieżdżonej pod `#app, .panel` użyj `:is(#app, .panel) .link`.

## Sprawdź, jak specyficzność wpływa na kaskadę

Specyficzność porównuje selektory pasujące do tego samego elementu, gdy deklaracje mają to samo pochodzenie, tę samą ważność i należą do tej samej warstwy kaskady. Przy remisie mogą zdecydować odległość od elementu głównego zakresu oraz kolejność w kodzie źródłowym. Użyj narzędzi deweloperskich przeglądarki, aby zobaczyć całą kaskadę dla elementu, w tym style wpisane bezpośrednio w znaczniku.
