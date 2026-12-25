## Zamiana liter kolumn Excel na numery i odwrotnie

Wpisz oznaczenie kolumny, np. `AA`, numer, np. `27`, lub odwołanie do komórki, np. `$AA$12`. Wszystkie trzy wskazują tę samą kolumnę. Wklej kilka wartości, aby przekształcić je po kolei. Skopiuj potrzebny wynik, aby wkleić do arkusza jedną wartość w każdym wierszu.

Na przykład `Z AA 52 $BC$7` daje litery **Z, AA, AZ, BC** i numery kolumn **26, 27, 52, 55**. Konwerter zachowuje duplikaty i pomija numer wiersza przy ustalaniu kolumny. Używaj pojedynczych odwołań bez nazw arkuszy i zakresów.

## Dlaczego po Z następuje AA?

Excel przypisuje literom od A do Z wartości od 1 do 26. Każda pozycja po lewej ma 26 razy większą wagę. Na przykład `BC = 2 × 26 + 3 = 55`. Aby przekształcić liczbę z powrotem, odejmij jeden przed obliczeniem reszty z dzielenia przez 26. Dzięki temu reszta zero oznacza A.

Współczesne arkusze Excel mają kolumny od **A do XFD** (od 1 do 16384) i maksymalnie 1048576 wierszy. W Excelu formuła `=NR.KOLUMNY(BC7)` zwraca 55.

## Numery kolumn i indeksy liczone od zera

Excel numeruje pierwszą kolumnę jako 1. W wielu językach programowania pierwszy element tablicy ma indeks 0, więc BC odpowiada indeksowi 54 w wierszu zaczynającym się od A. Jeśli zaznaczenie zaczyna się dalej, odejmij numer pierwszej kolumny zaznaczenia.

Użyj [przeglądarki Excel](/tools/xlsx-viewer/), aby sprawdzić skoroszyt, lub [edytora CSV](/tools/csv-editor/), aby sprawdzić kolejność pól w pliku danych.
