## Jakie jest prawdopodobieństwo wyrzucenia sumy 7 dwiema kośćmi?

Wybierz liczbę kości, liczbę ścian każdej kości i docelową sumę. Zapis `2d6` oznacza dwie sześcienne kości. Każda kość jest uczciwa, rzuty są niezależne, a ściany mają numery od 1 do liczby ścian.

Dwie sześcienne kości mają **36 jednakowo prawdopodobnych uporządkowanych wyników**. Sześć daje sumę 7: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2) i (6, 1). To **6 z 36**, czyli około **16,67%**. Sumę 12 daje tylko jeden wynik: (6, 6).

## Dokładnie, co najmniej czy co najwyżej?

- **Dokładnie 7** obejmuje tylko rzuty o sumie 7.
- **Co najmniej 7** obejmuje sumy od 7 do 12. Przydaje się, gdy gra wymaga minimalnego wyniku do osiągnięcia sukcesu.
- **Co najwyżej 7** obejmuje sumy od 2 do 7. Użyj tej opcji, gdy wynik nie może przekroczyć limitu.

Oba zakresy obejmują 7, więc każdy zawiera 21 korzystnych wyników z 36. Dodanie tych prawdopodobieństw liczy sumę 7 dwa razy.

## Jak obliczany jest rozkład

Kalkulator zaczyna od jednego sposobu wyrzucenia każdej ściany. Dla każdej kolejnej kości łączy każdą wcześniejszą sumę ze wszystkimi możliwymi ścianami i dodaje liczby wyników dla tych samych sum. Słupki porównują częstość każdej sumy z najczęstszą. Liczby wyników są dokładne, a procenty zaokrąglone.

Na przykład dla `4d6` sumę 22 można uzyskać na 10 sposobów spośród 1296 możliwych wyników, czyli z prawdopodobieństwem około 0,77%. Aby wykonać losowy rzut, użyj [symulatora rzutu kośćmi](/pl/tools/dice-roller/). Aby policzyć, jak często dana ściana pojawia się w kolejnych rzutach, użyj modelu dwumianowego w [kalkulatorze rozkładu prawdopodobieństwa](/pl/tools/probability-distribution-calculator/).
