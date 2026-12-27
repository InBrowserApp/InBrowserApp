## Twój rok w książkach

Na [stronie eksportu Goodreads](https://www.goodreads.com/review/import) wybierz **Export Library**. Gdy plik będzie gotowy, zapisz `goodreads_library_export.csv` i otwórz go tutaj. Użyj oryginalnego pliku, aby arkusz kalkulacyjny nie zmienił dat. Recenzje i prywatne notatki pozostają w przeglądarce.

Porównaj liczbę książek między latami, a następnie wybierz rok, aby zobaczyć wszystkie dwanaście miesięcy, także te bez ukończonych książek. Skopiuj podsumowanie do dziennika czytelniczego lub użyj [kalkulatora planu czytania](/pl/tools/reading-plan-calculator/), aby zaplanować kolejną książkę.

## Które książki są liczone?

Każdy wiersz z `read` w `Exclusive Shelf` liczy się raz, nawet gdy `Read Count` jest wyższe. Eksport nie zawiera osobnej daty każdego ponownego czytania. Książka bez `Date Read` lub z niepoprawną datą wlicza się do sumy i pojawia się w kategorii **Bez daty ukończenia**. Data dodania książki do biblioteki może być o lata wcześniejsza i nigdy nie jest używana zamiast niej.

Na przykład po ukończeniu dwóch książek w styczniu i jednej bez daty suma wynosi trzy, a styczeń pokazuje dwie. Jeśli rok wygląda na niepełny, sprawdź daty w [edytorze CSV](/pl/tools/csv-editor/).

## Jak liczone są strony, oceny i autorzy

Suma stron obejmuje dodatnie liczby całkowite z `Number of Pages`. Jeśli trzy książki mają 240, 310 i nieznaną liczbę stron, suma to **550 stron z dwóch książek**. Średnia korzysta z `My Rating` od 1 do 5. Oceny 5, 4 i 0 dają **4,5 na 5**, ponieważ zero oznacza brak oceny.

Lista pokazuje do pięciu nazwisk z `Author`, według liczby przeczytanych książek. Różne zapisy liczą się osobno. Współautorzy wymienieni wyłącznie w `Additional Authors` są pomijani.
