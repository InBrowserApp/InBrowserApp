## Spłaszcz JSON do ścieżek kluczy

Wklej odpowiedź API lub otwórz plik UTF-8. **Spłaszcz** zamienia zagnieżdżone pola w jeden obiekt JSON. Na przykład `{"user":{"name":"Maya"},"tags":["web","app"]}` zmienia się w `{"user.name":"Maya","tags[0]":"web","tags[1]":"app"}`. Ułatwia to porównanie pól lub edycję kluczy tłumaczeń. Aby umieścić rekordy w kolumnach arkusza, użyj [konwertera JSON na CSV](/pl/tools/json-to-csv-converter/).

## Odtwarzanie obiektów i tablic

Wybierz **Odtwórz**, aby zbudować zagnieżdżony JSON z płaskiego obiektu, lub użyj wyniku jako wejścia do odwrotnej konwersji. Kropka oddziela klucze obiektu. Indeksy tablicy zaczynają się od zera i znajdują się w nawiasach kwadratowych. Tablica najwyższego poziomu używa ścieżek takich jak `[0].name`. Ścieżka `items.0` wskazuje klucz obiektu o nazwie `0`, a `items[0]` element tablicy.

Dla dosłownej kropki, nawiasu lub pustej nazwy użyj klucza w cudzysłowie i nawiasach kwadratowych. Ścieżka `["a.b"]` oznacza jeden klucz. W JSON cudzysłowy wymagają znaków ucieczki, jak w `{"[\"a.b\"]":1}`. Duże liczby, wartości null, puste obiekty i tablice są zachowane. Pusta tablica główna pozostaje `[]`.

## Dlaczego konwersja może się nie udać?

Każda płaska wartość musi być skalarem, pustym obiektem lub pustą tablicą. Powtórzone klucze, brakujące indeksy tablicy i konflikty, takie jak `a` razem z `a.b`, są odrzucane, aby uniknąć utraty danych. Sprawdź wejście w [formatterze JSON](/pl/tools/json-formatter/). Przetwarzanie odbywa się w przeglądarce. Wejście i wyjście mają limit po 1 MiB, 64 poziomów i 50 000 węzłów.
