## Jak wypełnić szablon Word danymi z pliku CSV

W dokumencie Word wpisz symbol zastępczy, na przykład `{{Name}}`, w miejscu, w którym ma się pojawić wartość. Użyj nagłówka kolumny `Name` w pliku CSV i wpisz wartość dla każdego odbiorcy w osobnym wierszu. Wskaż pliki w polach **Szablon Word** i **Dane CSV**, a następnie wybierz **Utwórz pliki Word** i **Pobierz ZIP**.

Wpisz na przykład `Gratulacje, {{Name}}!` w szablonie dyplomu. Plik CSV z nagłówkiem `Name` i osobnymi wierszami dla osób o imionach `Alex` i `Mina` da dwa pliki Word z wpisanymi imionami. Pliki są numerowane w kolejności wierszy w pliku CSV.

## Przygotuj szablon i dane

Zapisz szablon jako niezaszyfrowany plik DOCX. Symbole zastępcze tekstu można umieszczać w akapitach, tabelach, nagłówkach i stopkach. Wstawiony tekst przejmuje formatowanie symbolu zastępczego, więc możesz wcześniej sformatować pola w programie Word.

W pierwszym wierszu pliku CSV umieść unikatowe nazwy kolumn. W nazwach zachowaj wielkość liter i spacje dokładnie tak, jak w symbolu zastępczym, na przykład `{{First name}}`. Dodatkowe kolumny mogą pozostać w pliku CSV. Puste komórki wstawiają pusty tekst. Zapisz arkusz jako plik CSV w kodowaniu UTF-8, aby zachować znaki diakrytyczne i znaki z innych systemów pisma. Wartości tekstowe takie jak `00123` zachowują zera wiodące.

## Otwórz i sprawdź wypełnione pliki Word

Rozpakuj archiwum ZIP i sprawdź jeden z utworzonych plików DOCX, zanim wyślesz pozostałe. Szablon, dane i utworzone pliki pozostają w przeglądarce. Dokument możesz otworzyć w [przeglądarce Microsoft Word](../microsoft-word-viewer/), a tekst dwóch plików sprawdzić za pomocą narzędzia [Porównaj dokumenty Word](../compare-word-documents/).
