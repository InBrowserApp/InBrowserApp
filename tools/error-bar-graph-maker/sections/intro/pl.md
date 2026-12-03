## Utwórz wykres ze słupkami błędów na podstawie pomiarów

Wklej tabelę z arkusza kalkulacyjnego lub otwórz plik CSV albo TSV, aby przedstawić pomiary na wykresie ze słupkami błędów. Użyj powtarzanych pomiarów, aby obliczyć średnią i zmienność w każdej grupie, lub wprowadź wartości centralne i wielkości błędów, które masz już obliczone. Każdy punkt wskazuje zmierzoną lub obliczoną wartość centralną. Odcinek z poprzecznymi kreskami na końcach pokazuje zakres błędu.

## Przygotuj dane

### Powtarzane pomiary

Wybierz **Powtarzane pomiary** i użyj dwóch kolumn. Pierwsza zawiera nazwę grupy lub liczbową wartość X, a druga wynik jednego pomiaru. Aby przedstawić trzy pomiary z grupy A, wpisz nagłówek, na przykład `Group,Measurement`, a następnie wpisz `A,8`, `A,10` i `A,12` w osobnych wierszach. Średnia tych wyników wynosi 10, a odchylenie standardowe próby wynosi 2.

### Wartości z obliczonymi błędami

Wybierz **Wartości z błędami**, jeśli znasz już wartość centralną oraz wielkość błędów. Wiersz `A,10,2` wyznacza punkt na poziomie 10 i końce słupka na poziomach 8 i 12. Przy czterech kolumnach wiersz `A,10,1,3` wyznacza końce na poziomach 9 i 13. Podaj błędy jako odległości od wartości centralnej, w tej samej jednostce co pomiar. Użyj opcji **Pierwszy wiersz zawiera nazwy kolumn**, aby ustawić, czy narzędzie ma pominąć pierwszy wiersz przy odczytywaniu danych.

## Wybierz, co przedstawiają słupki błędów

W przypadku powtarzanych pomiarów **Odchylenie standardowe próby (SD)** opisuje rozproszenie poszczególnych pomiarów wokół ich średniej. **Błąd standardowy średniej (SEM)** pozwala oszacować precyzję średniej obliczonej z niezależnych pomiarów. Narzędzie oblicza SEM, dzieląc odchylenie standardowe próby przez pierwiastek kwadratowy z liczby pomiarów. Jeśli w grupie jest tylko jeden pomiar, wykres pokazuje punkt bez słupka błędu.

Jeśli podajesz błędy bezpośrednio, użyj opcji **Etykieta słupków błędów**, aby wskazać, co oznaczają w analizie, na przykład odchylenie standardowe lub 95-procentowy przedział ufności. W raporcie podaj definicję błędu i liczebność próby, aby czytelnicy mogli zinterpretować pokazane przedziały.

## Opisz osie, ustaw skalę i wyeksportuj wykres

Użyj opcji **Kategorie** dla grup, na przykład kontrolnych lub eksperymentalnych. Wybierz **Wartości liczbowe**, aby rozmieścić punkty czasowe, dawki lub inne wartości na osi X zgodnie z rzeczywistymi odstępami. Przed eksportem ustaw etykiety i jednostki osi. Na przykład dla osi X wpisz Time i min, aby wyświetlić Time (min).

Wybierz **Pobierz PNG**, aby wstawić wykres do raportu lub prezentacji, albo **Pobierz SVG**, aby zachować możliwość edycji punktów, osi i tekstu. Import, obliczenia i eksport odbywają się w przeglądarce.
