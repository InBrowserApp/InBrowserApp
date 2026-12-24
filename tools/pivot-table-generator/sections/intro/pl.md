## Jak utworzyć tabelę przestawną z CSV

Wklej komórki z Excela lub Arkuszy Google wraz z wierszem nagłówka albo otwórz plik CSV lub TSV w UTF-8. Nadaj każdej kolumnie unikalną nazwę. Jeśli kolumny wyglądają niepoprawnie, wybierz separator ręcznie. Dla skoroszytu najpierw [wyeksportuj arkusz jako CSV](/pl/tools/spreadsheet-data-export/).

Dla raportu sprzedaży wybierz **Region** dla wierszy i **Produkt** dla kolumn. Wybierz **Suma** i użyj **Ilość** jako wartości. Jeśli region Północ ma dwa zamówienia herbaty na 2 i 5 sztuk oraz jedno zamówienie kawy na 3, jego wiersz pokazuje 7 dla herbaty, 3 dla kawy i 10 łącznie. Wybierz **Zlicz wiersze**, aby policzyć trzy zamówienia. Pozostaw kolumny niewybrane dla jednego wyniku na region.

## Sumy i puste komórki

Każda suma używa oryginalnych rekordów. Grupa z wartościami 2 i 4 oraz grupa z samą wartością 12 mają łączną średnią **6**, obliczoną jako `(2 + 4 + 12) / 3`. Średnia dwóch średnich grup dałaby błędnie 7,5.

Liczba wierszy obejmuje rekordy z pustymi wartościami. Suma, średnia, minimum i maksimum pomijają puste wartości. Pusty wynik oznacza brak rekordów uwzględnionych w obliczeniu. Zero jest wynikiem obliczonym. Puste etykiety tworzą osobną grupę. Wielkość liter ma znaczenie, a grupy pojawiają się w kolejności pierwszego wystąpienia.

## Kopiowanie lub pobieranie zestawienia

Wybierz kropkę lub przecinek dziesiętny używany w liczbach. Najpierw usuń separatory tysięcy, symbole walut i jednostki. Średnie są zaokrąglane do 12 cyfr znaczących. Skopiuj tabelę jako tekst rozdzielony tabulatorami lub pobierz CSV w UTF-8. Eksport zawiera wartości bez formuł. Etykiety mogące rozpoczynać formuły otrzymują apostrof na początku.

Dane pozostają w przeglądarce. Limit wejścia to 256 KiB, 100 kolumn i 50 000 komórek. Przy zbyt wielu grupach użyj mniej szczegółowego pola lub filtruj dane w [edytorze CSV](/pl/tools/csv-editor/).
