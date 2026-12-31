## Jak otworzyć talię Anki w arkuszu kalkulacyjnym?

Wybierz **talię Anki (.apkg)**, aby zobaczyć podgląd notatek. Pobierz plik CSV i zaimportuj go do Excela, Arkuszy Google lub LibreOffice Calc. Wybierz kodowanie UTF-8 i przecinek jako separator. Przy imporcie ustaw format kolumn na tekstowy, aby zachować zera na początku wartości i uniknąć automatycznej zamiany danych na daty.

Domyślnie konwerter wyodrębnia z kodu HTML sam tekst. Na przykład z `<b>Paris</b>` zostanie **Paris**. Wybierz **Zachowaj oryginalny kod HTML**, aby pozostawić zapisane znaczniki. W żadnym z tych trybów konwerter nie otwiera linków zewnętrznych ani nie pobiera obrazów.

## Dlaczego wierszy może być mniej niż kart?

Anki przechowuje informacje w notatkach i tworzy z nich karty za pomocą szablonów. Z jednej notatki zawierającej słowa **Paryż** i **Francja** mogą powstać dwie karty do nauki w obu kierunkach. W pliku CSV ta notatka nadal zajmuje tylko jeden wiersz.

Kolumny mają nagłówki `Field 1`, `Field 2` i tak dalej, zgodnie z kolejnością zapisanych pól. Ostatnia kolumna to `Tags`. Pierwsze dwa pola często odpowiadają przodowi i tyłowi karty, ale własne typy notatek mogą mieć inne pola. Krótsze wiersze są uzupełniane pustymi komórkami. Tagi są oddzielone spacjami. Oznaczenia luk pozostają w tekście. Jeśli arkusz mógłby potraktować zawartość komórki jako formułę, konwerter dodaje na początku apostrof.

## Co zawiera plik CSV?

Konwerter odczytuje pakiety talii w obecnym i starszym formacie. Pomija pliki multimedialne, szablony kart, przypisanie kart do talii i historię powtórek. W polach mogą pozostać odwołania do multimediów, na przykład nazwy plików dźwiękowych. Zachowaj oryginalną talię jako kopię zapasową.

Plik może mieć do 200 MiB i zawierać do 50 000 notatek. Rozpakowana baza danych może mieć do 32 MiB. Także pojedyncze duże notatki i tabele z bardzo dużą liczbą kolumn mogą przekroczyć limity. W razie potrzeby eksportuj mniejsze talie pojedynczo, bez multimediów.

W [edytorze CSV](../csv-editor/) możesz zmienić nazwy kolumn. Możesz też [przekonwertować CSV na Anki](../csv-to-anki-converter/), aby utworzyć nową talię z dwustronnymi kartami.
